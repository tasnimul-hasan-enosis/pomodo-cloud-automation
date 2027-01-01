import { expect, type Locator, type Page, type Route } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { SelectCategoriesDialogComponent } from '../components/select-categories-dialog.component';
import { glyphName } from '../components/sidebar-menu.component';
import { readServiceResult, type ServiceResult } from './base.page';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';

/** Stock figures of one product row. */
export interface StockLevel {
  onHand: number;
  committed: number;
}

/**
 * Inventory → Products (`/Inventory/Products`): filter panel, Product Search Grid Options panel and the
 * product grid (GRID-INV-01). The grid stays empty until Search; every search / sort is a
 * `POST /Inventory/ProductsData` of ≈11 s at CWC, and at Distribu-HQ it fails after ≈30 s (INV-D1).
 *
 * Locators: qa/exploration/inventory-products.locators.md (filters, Grid Options, modal) and
 * inventory.locators.md → "Products", "master_retailer (Distribu-HQ) — Products", "Automation-stage verification".
 */
export class ProductsPage extends InventoryModulePage {
  static readonly BEFORE_SEARCH = 'Click search to find the matching products.';
  static readonly NO_MATCH = 'There are no products matching your search.';
  static readonly SEARCH_ERROR = 'Unexpected error while fetching product data.';
  static readonly GRID_REQUEST = '/Inventory/ProductsData';
  /** Each search / sort takes ≈11 s at CWC; allow head-room for a slow QA server. */
  static readonly REQUEST_TIMEOUT = 90_000;

  /** Optional grid columns and the Product Search Grid Options toggle that shows each one (02-INV-PRD-07). */
  static readonly OPTIONAL_COLUMNS = [
    { column: 'Primary Vendor', toggle: 'Show Vendor' },
    { column: 'Vendor Re-order Number', toggle: 'Show Vendor Re-order Number' },
    { column: 'Sub Type', toggle: 'Show Sub Type' },
    { column: 'Qty Available', toggle: 'Show Qty Available' },
    { column: 'Weighted Average Cost', toggle: 'Show Weighted Average Cost' },
    { column: 'Email Low Stock', toggle: 'Show Email Low Stock' },
  ] as const;

  readonly path = '/Inventory/Products';

  // Filter panel (scoped to the filter group).
  readonly itemCodeInput: Locator;
  readonly descriptionInput: Locator;
  /** Accessible name is polluted ("Department Tax Group" at CWC, "Department Manufacturer" at HQ). */
  readonly departmentSelect: Locator;
  readonly categorySelect: Locator;
  /** Multi-Category picker button ("Categories:" + "Select Categories" / "Selected n"). */
  readonly categoriesButton: Locator;
  readonly subCategorySelect: Locator;
  readonly productTypeSelect: Locator;
  readonly packageTypeSelect: Locator;
  readonly activeSelect: Locator;
  readonly qtyOnHandInput: Locator;
  readonly qtyCommittedInput: Locator;
  readonly qtyOnOrderInput: Locator;
  readonly priceInput: Locator;
  readonly taxGroupSelect: Locator;
  readonly automaticDiscountSelect: Locator;
  readonly vendorReorderInput: Locator;
  readonly manufacturerSelect: Locator;

  // Buttons.
  readonly addLink: Locator;
  readonly clearFilterButton: Locator;
  readonly multiCategoryButton: Locator;
  readonly gridOptionsToggle: Locator;
  readonly gridOptionsGroup: Locator;
  readonly gridOptionsSaveButton: Locator;

  readonly searchErrorText: Locator;
  readonly selectCategoriesDialog: SelectCategoriesDialogComponent;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Products',
      heading: 'Products',
      gridRequest: ProductsPage.GRID_REQUEST,
      requestTimeout: ProductsPage.REQUEST_TIMEOUT,
      buttonsInFilterGroup: true,
    });
    const filters = this.filterGroup;
    this.itemCodeInput = filters.getByRole('textbox', { name: 'Item Code', exact: true });
    this.descriptionInput = filters.getByRole('textbox', { name: 'Description', exact: true });
    this.departmentSelect = filters.getByRole('combobox', { name: /^Department/ });
    this.categorySelect = filters.getByRole('combobox', { name: 'Category', exact: true });
    this.categoriesButton = filters.getByRole('button', { name: 'Categories:' });
    this.subCategorySelect = filters.getByRole('combobox', { name: 'Sub Category' });
    this.productTypeSelect = filters.getByRole('combobox', { name: 'Product Type' });
    this.packageTypeSelect = filters.getByRole('combobox', { name: 'Package Type' });
    this.activeSelect = filters.getByRole('combobox', { name: 'Active?' });
    this.qtyOnHandInput = filters.getByRole('spinbutton', { name: /^Qty on Hand/ });
    // CSS justified: the Qty Committed label points at no element, so the input has no accessible name
    // (inventory-products.locators.md → "Qty Committed").
    // eslint-disable-next-line playwright/no-raw-locators
    this.qtyCommittedInput = filters.locator('#qty-committed-filter');
    // CSS justified: its label `for` points at the Qty on Hand input → no accessible name of its own.
    // eslint-disable-next-line playwright/no-raw-locators
    this.qtyOnOrderInput = filters.locator('#qty-on-order-filter');
    this.priceInput = filters.getByRole('spinbutton', { name: 'Price', exact: true });
    // No accessible name (its label points at Department): found by its placeholder option.
    this.taxGroupSelect = filters
      .getByRole('combobox')
      .filter({ has: page.getByRole('option', { name: 'Select Tax' }) });
    this.automaticDiscountSelect = filters.getByRole('combobox', { name: 'Automatic Discount' });
    this.vendorReorderInput = filters.getByRole('textbox', { name: 'Vendor Reorder #' });
    // HQ only; no accessible name (label not associated): found by its placeholder option.
    this.manufacturerSelect = filters
      .getByRole('combobox')
      .filter({ has: page.getByRole('option', { name: 'Select Manufacturer' }) });

    this.addLink = page.getByRole('link', { name: glyphName('Add') });
    this.clearFilterButton = page.getByRole('button', { name: glyphName('Clear Filter') });
    this.multiCategoryButton = page.getByRole('button', { name: glyphName('Multi-Category') });
    this.gridOptionsToggle = page.getByRole('button', { name: 'Product Search Grid Options' });
    this.gridOptionsGroup = page.getByRole('group', {
      name: 'Default Options (Click "Save" to remember the settings for future)',
    });
    this.gridOptionsSaveButton = this.gridOptionsGroup.getByRole('button', {
      name: glyphName('Save'),
    });

    this.searchErrorText = page.getByText(ProductsPage.SEARCH_ERROR);
    this.selectCategoriesDialog = new SelectCategoriesDialogComponent(page);
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Item Code/ }) }),
      oneOfTexts(ProductsPage.BEFORE_SEARCH, ProductsPage.NO_MATCH),
    );
  }

  /**
   * Opens the page and waits until the saved Grid Options have been applied to the header
   * (`GetProductGridShowHideOptions`) and the filters have loaded (Active? is the last one).
   */
  override async goto(): Promise<this> {
    const optionsLoaded = this.page.waitForResponse(
      (response) => response.url().includes('GetProductGridShowHideOptions'),
      { timeout: 30_000 },
    );
    await this.page.goto(this.path);
    await (await optionsLoaded).finished();
    await this.expectLoaded();
    return this;
  }

  override async expectLoaded(): Promise<void> {
    await super.expectLoaded();
    await expect(this.activeSelect).toBeVisible({ timeout: 30_000 });
  }

  /** Enters an Item Code and clicks Search. */
  async searchByItemCode(itemCode: string): Promise<void> {
    await this.itemCodeInput.fill(itemCode);
    await this.search();
  }

  /** Clicks Clear Filter (the grid keeps its last result). */
  async clearFilter(): Promise<void> {
    await this.clearFilterButton.click({ timeout: this.requestTimeout });
  }

  /** Clicks Add, which opens `/Inventory/Product/0`. The loader of the filter lists covers the button at first. */
  async openAddForm(): Promise<void> {
    await this.grid.waitUntilIdle(this.requestTimeout);
    await this.addLink.click({ timeout: this.requestTimeout });
    await expect(this.page).toHaveURL((url) => url.pathname === '/Inventory/Product/0', {
      timeout: 30_000,
    });
  }

  /**
   * Record IDs of every product (active or not) whose Item Code is exactly `itemCode`. Whether rows must appear is
   * decided from the server's answer, because the grid renders them a moment after the response.
   */
  async findProductIds(itemCode: string): Promise<number[]> {
    await this.goto();
    await this.activeSelect.selectOption({ label: 'Both' });
    await this.itemCodeInput.fill(itemCode);
    return this.findRecordIds(this.grid, itemCode);
  }

  /** Opens the page, searches one item and returns its grid row as column caption → cell text. */
  async readProductRow(itemCode: string): Promise<Record<string, string>> {
    await this.goto();
    await this.searchByItemCode(itemCode);
    const row = this.grid.rows.filter({
      has: this.page.getByRole('link', { name: itemCode, exact: true }),
    });
    await this.grid.waitUntilIdle(this.requestTimeout);
    // The rows render after the response; a slow QA server needs more than the default timeout.
    await expect(row, `product ${itemCode}`).toHaveCount(1, { timeout: this.requestTimeout });
    const headers = await this.grid.headerNames();
    const cells = await row.getByRole('cell').allInnerTexts();
    return Object.fromEntries(headers.map((name, i) => [name, cells[i]?.trim() ?? '']));
  }

  /** Opens the page and reads On Hand / Committed of one item from the grid. */
  async readStock(itemCode: string): Promise<StockLevel> {
    const row = await this.readProductRow(itemCode);
    const quantity = (column: string): number => {
      const value = Number(row[column]?.replace(/,/g, '').trim() || Number.NaN);
      if (Number.isNaN(value)) throw new Error(`No "${column}" value for ${itemCode}`);
      return value;
    };
    return { onHand: quantity('Qty on Hand'), committed: quantity('Qty Committed') };
  }

  /** Enters a Description and clicks Search. */
  async searchByDescription(description: string): Promise<void> {
    await this.descriptionInput.fill(description);
    await this.search();
  }

  /** Message row of a search without results. */
  get noMatchMessage(): Locator {
    return this.grid.root.getByRole('cell', { name: ProductsPage.NO_MATCH });
  }

  /** Like `searchByDescription()`, but returns the server's verdict on the search. */
  async trySearchByDescription(description: string): Promise<ServiceResult> {
    await this.descriptionInput.fill(description);
    const response = this.waitForGridResponse();
    await this.searchButton.click({ timeout: this.requestTimeout });
    const result = await readServiceResult(await response);
    await this.grid.waitUntilIdle();
    return result;
  }

  /** Selects an Active? option (Active / Inactive / Both) and clicks Search. */
  async searchByActive(label: 'Active' | 'Inactive' | 'Both'): Promise<void> {
    await this.activeSelect.selectOption({ label });
    await this.search();
  }

  /** Clicks Search without waiting for the grid request (e.g. while the request is aborted). */
  async clickSearch(): Promise<void> {
    await this.searchButton.click({ timeout: this.requestTimeout });
  }

  private readonly abortGridRequest = (route: Route): Promise<void> => route.abort('failed');

  /** Simulates a network failure: every `ProductsData` request is aborted until `restoreSearchRequests()`. */
  async abortSearchRequests(): Promise<void> {
    await this.page.route(`**${ProductsPage.GRID_REQUEST}`, this.abortGridRequest);
  }

  /** Removes the route installed by `abortSearchRequests()` (call it in a `finally`). */
  async restoreSearchRequests(): Promise<void> {
    await this.page.unroute(`**${ProductsPage.GRID_REQUEST}`, this.abortGridRequest);
  }

  async selectDepartment(label: string): Promise<void> {
    await this.departmentSelect.selectOption({ label });
  }

  /** Switches the Category filter to the Multi-Category picker. */
  async useMultiCategory(): Promise<void> {
    // A running grid request (page-open load) covers the filters with its loading overlay.
    await this.grid.waitUntilIdle();
    // Auto-waits until the overlay no longer intercepts the click (slow QA server under parallel load).
    await this.multiCategoryButton.click({ timeout: 30_000 });
    await expect(this.categoriesButton).toBeVisible();
  }

  /** Opens the Select Categories modal from the Multi-Category "Categories:" button. */
  async openSelectCategories(): Promise<SelectCategoriesDialogComponent> {
    await this.categoriesButton.click();
    await expect(this.selectCategoriesDialog.root).toBeVisible();
    return this.selectCategoriesDialog;
  }

  /** Expands the Product Search Grid Options panel (inline, not a modal). */
  async openGridOptions(): Promise<void> {
    if ((await this.gridOptionsToggle.getAttribute('aria-expanded')) !== 'true') {
      await this.gridOptionsToggle.click();
    }
    await expect(this.gridOptionsGroup).toBeVisible();
  }

  /** A "Show …" toggle of the Grid Options panel. */
  gridOptionToggle(name: string): Locator {
    return this.gridOptionsGroup.getByRole('button', { name: glyphName(name) });
  }

  /**
   * Whether a Grid Options toggle is on. The state is only exposed as the class `toggle-active` /
   * `toggle-inactive` (OBS-011, inventory.locators.md → "Grid Options toggle state").
   */
  async isGridOptionOn(name: string): Promise<boolean> {
    const classes = (await this.gridOptionToggle(name).getAttribute('class')) ?? '';
    return /\btoggle-active\b/.test(classes);
  }
}
