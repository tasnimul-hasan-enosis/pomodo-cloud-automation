import { expect, type Locator, type Page, type Response } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { glyphName } from '../components/sidebar-menu.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';
import { readServiceResult, type ServiceResult } from './base.page';
import type { NewProduct } from './product-edit.page';
import { ProductsPage } from './products.page';

/**
 * Inventory → Product Quick Add (`/Inventory/ProductQuickAdd`): barcode lookup, Pick Product Style + Next
 * (a `tab`), and the collapsible Full Product Search with the Search Results grid (GRID-INV-02).
 * `saveProducts…()` creates a product: use `QA-AUTO-` codes at Cake & Wedding Cottage only.
 *
 * Locators: qa/exploration/inventory.locators.md → "Product Quick Add" and "Automation-stage verification".
 */
export class ProductQuickAddPage extends InventoryModulePage {
  static readonly BARCODE_HINT = 'Scan Barcode or Enter Item Code followed by "Enter"';
  static readonly PRODUCT_STYLES = ['Select Style', 'Multiple PK Type', 'Copy Product'] as const;

  static readonly SAVE_REQUEST = '/Inventory/SaveQuickAddProductData';
  static readonly LINK_VENDOR_REQUEST = '/Inventory/AddQuickAddProductsToVendor';

  readonly path = '/Inventory/ProductQuickAdd';

  readonly barcodeHint: Locator;
  readonly barcodeInput: Locator;
  readonly productStyleSelect: Locator;
  /** Step navigation "Next" — a `tab`, disabled until a style is picked. */
  readonly nextTab: Locator;
  readonly clearButton: Locator;
  readonly fullProductSearchToggle: Locator;
  readonly grid: DataGridComponent;

  // "Multiple PK Type" step 2 (product information) and step 3 (products to create).
  readonly newItemCodeInput: Locator;
  readonly newDescriptionInput: Locator;
  readonly newDepartmentSelect: Locator;
  readonly newCategorySelect: Locator;
  readonly informationNextButton: Locator;
  readonly newProductRow: Locator;
  readonly saveProductsButton: Locator;

  constructor(page: Page) {
    super(page, {
      title: 'Product Quick Add',
      heading: 'Product Quick Add',
      gridRequest: ProductsPage.GRID_REQUEST,
      requestTimeout: ProductsPage.REQUEST_TIMEOUT,
    });
    // Only the visible copy: the hidden Product Information step repeats the same label
    // (inventory.locators.md → "Product Quick Add", triage RUN-20261211T131159).
    this.barcodeHint = page.getByText(ProductQuickAddPage.BARCODE_HINT).filter({ visible: true });
    this.barcodeInput = page.getByRole('textbox', { name: 'Bar Code / Item Code' });
    this.productStyleSelect = page.getByRole('combobox', { name: 'Pick Product Style' });
    this.nextTab = page.getByRole('tab', { name: /Next/ });
    this.clearButton = page.getByRole('button', { name: 'Clear', exact: true });
    this.fullProductSearchToggle = page.getByRole('button', { name: /Full Product Search/ });
    this.newItemCodeInput = page.getByRole('textbox', { name: 'Item Code* (Bar Code)' });
    this.newDescriptionInput = page.getByRole('textbox', { name: 'Item Description', exact: true });
    // Department and Category have no accessible name: found by their placeholder option.
    const selectWith = (placeholder: string): Locator =>
      page
        .getByRole('combobox')
        .filter({ has: page.getByRole('option', { name: placeholder }) })
        .filter({ visible: true });
    this.newDepartmentSelect = selectWith('Select Department');
    this.newCategorySelect = selectWith('Select Category');
    this.informationNextButton = page.getByRole('button', { name: glyphName('Next') });
    this.newProductRow = page
      .getByRole('table')
      .filter({ has: page.getByRole('columnheader', { name: 'Base Price' }) })
      .getByRole('row')
      .filter({ has: page.getByRole('cell') });
    this.saveProductsButton = page.getByRole('button', { name: 'Save Products' });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Item Code/ }) }),
      oneOfTexts(ProductsPage.BEFORE_SEARCH, ProductsPage.NO_MATCH),
    );
  }

  async pickProductStyle(
    style: (typeof ProductQuickAddPage.PRODUCT_STYLES)[number],
  ): Promise<void> {
    await this.productStyleSelect.selectOption({ label: style });
  }

  /**
   * Types an Item Code key by key and presses Enter: the input is bound on key events, so `fill()` would send
   * the lookup without the code (inventory.locators.md → "Item Code entry is bound on key events").
   */
  async lookUp(itemCode: string): Promise<void> {
    await this.refreshGrid(async () => {
      await this.barcodeInput.pressSequentially(itemCode);
      await this.barcodeInput.press('Enter');
    });
  }

  /** Pick Product Style → Multiple PK Type → Next: opens the product information step. */
  async startMultiplePkType(): Promise<void> {
    await this.pickProductStyle('Multiple PK Type');
    await this.nextTab.click();
    await expect(this.newItemCodeInput).toBeVisible();
    await expect(this.newDepartmentSelect.getByRole('option').nth(1)).toBeAttached({
      timeout: 30_000,
    });
  }

  /** Fills the product information step. */
  async fillProductInformation(product: NewProduct): Promise<void> {
    await this.newItemCodeInput.fill(product.itemCode);
    await this.newDescriptionInput.fill(product.description);
    await this.newDepartmentSelect.selectOption({ label: product.department });
    await this.newCategorySelect.selectOption({ label: product.category });
  }

  /** Next → the single product row; picks its (required) vendor and vendor cost. Nothing is saved yet. */
  async continueToProducts(vendor: string, vendorCost: string): Promise<void> {
    await this.informationNextButton.click();
    await expect(this.newProductRow).toHaveCount(1, { timeout: 30_000 });
    await this.waitForIdle();
    await this.newProductRow.getByRole('combobox').selectOption({ label: vendor });
    // The row's inputs have no names: Base Price and Vendor Cost are its two number inputs, in this order.
    await this.newProductRow.getByRole('spinbutton').last().fill(vendorCost);
  }

  /** Clicks (or double-clicks) Save Products and returns the server's verdict once the vendor link is stored too. */
  async saveProducts(options: { doubleClick?: boolean } = {}): Promise<ServiceResult> {
    const post = (path: string): Promise<Response> =>
      this.page.waitForResponse((r) => new URL(r.url()).pathname === path, { timeout: 60_000 });
    const saved = post(ProductQuickAddPage.SAVE_REQUEST);
    const linked = post(ProductQuickAddPage.LINK_VENDOR_REQUEST);
    linked.catch(() => undefined); // not sent when the save is refused
    if (options.doubleClick) await this.saveProductsButton.dblclick();
    else await this.saveProductsButton.click();
    const result = await readServiceResult(await saved);
    if (result.success) await (await linked).finished();
    await this.waitForIdle();
    return result;
  }

  /** Expands Full Product Search (collapsed on load); its Search button is hidden until then. */
  async expandFullProductSearch(): Promise<void> {
    if ((await this.fullProductSearchToggle.getAttribute('aria-expanded')) !== 'true') {
      // Waits out the loading overlay of a slow page-open request (QA server under parallel load).
      await this.fullProductSearchToggle.click({ timeout: 30_000 });
    }
    await expect(this.fullProductSearchToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(this.searchButton).toBeVisible();
  }
}
