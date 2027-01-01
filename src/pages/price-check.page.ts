import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { ModalComponent } from '../components/modal.component';
import { glyphName } from '../components/sidebar-menu.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';
import { ProductsPage } from './products.page';

/**
 * Inventory → Price Check/Change (`/Inventory/PriceCheck`, heading "Price Check/Price Change"): quick barcode
 * search, the collapsible Full Product Search panel and the Search Results grid (GRID-INV-03). Not valid for HQ.
 * The grid request was not recorded, so waits use web-first assertions on the grid.
 *
 * Locators: qa/exploration/inventory.locators.md → "Price Check/Change" and "Automation-stage verification".
 */
export class PriceCheckPage extends InventoryModulePage {
  static readonly BEFORE_SEARCH = 'Please click the Search button to search.';

  readonly path = '/Inventory/PriceCheck';

  readonly fullProductSearchToggle: Locator;
  readonly itemCodeInput: Locator;
  readonly descriptionInput: Locator;
  readonly departmentSelect: Locator;
  readonly categorySelect: Locator;
  readonly packageTypeSelect: Locator;
  readonly productTypeSelect: Locator;
  readonly activeSelect: Locator;
  readonly vendorReorderInput: Locator;
  /** Toggle button, ON by default (state = class `toggle-active`). */
  readonly onlySellableToggle: Locator;
  readonly includePackageFamilyToggle: Locator;
  readonly multiCategoryButton: Locator;
  readonly grid: DataGridComponent;
  /** Price dialog of a row (Edit). */
  readonly priceDialog: ModalComponent;
  readonly basePriceInput: Locator;
  /** Not a button role in this dialog (inventory.locators.md → "Dialog footer"). */
  readonly savePriceAction: Locator;
  readonly savedToast: Locator;
  /** Any message other than the success toast; the wording is not specified (Q-INV-009). */
  readonly rejectionToast: Locator;

  constructor(page: Page) {
    super(page, { title: 'Price Check/Price Change', heading: 'Price Check/Price Change' });
    this.fullProductSearchToggle = page.getByRole('button', { name: /Full Product Search/ });
    // `exact`: the Quick Search box "Bar Code / Item Code" also contains "Item Code".
    this.itemCodeInput = page.getByRole('textbox', { name: 'Item Code', exact: true });
    this.descriptionInput = page.getByRole('textbox', { name: 'Description', exact: true });
    this.departmentSelect = page.getByRole('combobox', { name: 'Department', exact: true });
    this.categorySelect = page.getByRole('combobox', { name: 'Category', exact: true });
    this.packageTypeSelect = page.getByRole('combobox', { name: 'Package Type', exact: true });
    this.productTypeSelect = page.getByRole('combobox', { name: 'Product Type', exact: true });
    this.activeSelect = page.getByRole('combobox', { name: 'Active?', exact: true });
    this.vendorReorderInput = page.getByRole('textbox', { name: 'Vendor Reorder #' });
    this.onlySellableToggle = page.getByRole('button', {
      name: glyphName('Only Show Sellable Products'),
    });
    this.includePackageFamilyToggle = page.getByRole('button', {
      name: glyphName('Include All Products in Package Family'),
    });
    this.multiCategoryButton = page.getByRole('button', { name: glyphName('Multi-Category') });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Base Price/ }) }),
      oneOfTexts(PriceCheckPage.BEFORE_SEARCH, ProductsPage.NO_MATCH),
    );
    this.priceDialog = ModalComponent.withHeading(page, 'Price Check/Change');
    this.basePriceInput = this.priceDialog.root.getByRole('spinbutton', { name: 'Base Price' });
    this.savePriceAction = this.priceDialog.root.getByText('Save', { exact: true });
    const toasts = page.getByRole('alert').filter({ hasText: /\w/ });
    this.savedToast = toasts.filter({ hasText: 'Successfully updated information.' });
    this.rejectionToast = toasts.filter({ hasNotText: 'Successfully updated information.' });
  }

  /** Expands Full Product Search (collapsed on load: filters and grid are hidden until then). */
  async expandFullProductSearch(): Promise<void> {
    if ((await this.fullProductSearchToggle.getAttribute('aria-expanded')) !== 'true') {
      // Waits out the loading overlay of a slow page-open request (QA server under parallel load).
      await this.fullProductSearchToggle.click({ timeout: 30_000 });
    }
    await expect(this.fullProductSearchToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(this.searchButton).toBeVisible();
  }

  /** Clicks Search and waits until the grid shows a result (rows or the no-match message). */
  override async search(): Promise<void> {
    await this.searchButton.click();
    await expect(
      this.grid.rangeLabel.or(this.grid.root.getByRole('cell', { name: ProductsPage.NO_MATCH })),
    ).toBeVisible({ timeout: this.requestTimeout });
  }

  async enterDescription(text: string): Promise<void> {
    await this.descriptionInput.fill(text);
  }

  async searchByItemCode(itemCode: string): Promise<void> {
    await this.itemCodeInput.fill(itemCode);
    await this.search();
  }

  /** Opens the page afresh and searches one item, sellable or not. */
  async openAndFind(itemCode: string): Promise<Locator> {
    await this.goto();
    await this.expandFullProductSearch();
    if (await this.isToggleOn(this.onlySellableToggle)) await this.onlySellableToggle.click();
    await this.searchByItemCode(itemCode);
    const row = this.grid.rowContaining(itemCode);
    await expect(row, `product ${itemCode}`).toHaveCount(1, { timeout: this.requestTimeout });
    return row;
  }

  /** Base Price of one item as the grid shows it on a fresh load, e.g. "$5.00". */
  async readBasePrice(itemCode: string): Promise<string> {
    await this.openAndFind(itemCode);
    return (await this.grid.columnValues('Base Price'))[0] ?? '';
  }

  /** Opens the price dialog of one item on a fresh load (so no earlier toast is left). */
  async openPriceDialog(itemCode: string): Promise<void> {
    const row = await this.openAndFind(itemCode);
    // The dialog can show before its data: text typed earlier would be overwritten.
    const data = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname.startsWith('/Inventory/GetPriceCheckInfo'),
      { timeout: this.requestTimeout },
    );
    await row.getByText('Edit', { exact: true }).click();
    await (await data).finished();
    await this.waitForIdle();
    await expect(this.basePriceInput).toBeVisible({ timeout: this.requestTimeout });
  }

  /** Replaces the Base Price by typing (`fill()` refuses letters in a number input) and clicks Save. */
  async typeBasePriceAndSave(text: string): Promise<void> {
    await this.basePriceInput.press('ControlOrMeta+a');
    await this.basePriceInput.pressSequentially(text);
    await this.savePriceAction.click();
  }

  /** Whether a toggle button is on (class `toggle-active`, inventory.locators.md → "Only Show Sellable Products"). */
  async isToggleOn(toggle: Locator): Promise<boolean> {
    return /\btoggle-active\b/.test((await toggle.getAttribute('class')) ?? '');
  }
}
