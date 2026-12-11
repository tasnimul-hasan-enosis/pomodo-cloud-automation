import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';
import { ProductsPage } from './products.page';

/**
 * Inventory → Product Quick Add (`/Inventory/ProductQuickAdd`): barcode lookup, Pick Product Style + Next
 * (a `tab`), and the collapsible Full Product Search with the Search Results grid (GRID-INV-02).
 * Nothing is saved by this page object.
 *
 * Locators: qa/exploration/inventory.locators.md → "Product Quick Add" and "Automation-stage verification".
 */
export class ProductQuickAddPage extends InventoryModulePage {
  static readonly BARCODE_HINT = 'Scan Barcode or Enter Item Code followed by "Enter"';
  static readonly PRODUCT_STYLES = ['Select Style', 'Multiple PK Type', 'Copy Product'] as const;

  readonly path = '/Inventory/ProductQuickAdd';

  readonly barcodeHint: Locator;
  readonly barcodeInput: Locator;
  readonly productStyleSelect: Locator;
  /** Step navigation "Next" — a `tab`, disabled until a style is picked. */
  readonly nextTab: Locator;
  readonly clearButton: Locator;
  readonly fullProductSearchToggle: Locator;
  readonly grid: DataGridComponent;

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
