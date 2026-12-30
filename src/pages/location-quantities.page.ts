import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import {
  BasePage,
  checkAccess,
  readServiceResult,
  type AccessResult,
  type ServiceResult,
} from './base.page';
import { oneOfTexts } from './inventory-module.page';

/**
 * Inventory → Location Quantities (`/Inventory/LocationQuantities`): product grid with three quantity
 * columns per linked company. Locators: qa/exploration/hq-sub-retailer-controls.locators.md,
 * retailer-module-pages.locators.md → "Location Quantities additions".
 */
export class LocationQuantitiesPage extends BasePage {
  static readonly TITLE = 'Location Quantities';
  static readonly BASE_COLUMNS = [
    'Item Code',
    'Description',
    'Department',
    'Category',
    'Sub Category',
    'Manufacturer',
    'Product Type',
    'Pkg Type',
    'Sub Type',
  ] as const;
  static readonly QUANTITY_KINDS = ['Qty on Hand', 'Qty Committed', 'Qty Available'] as const;
  static readonly BEFORE_SEARCH = 'Click search to find the matching products.';
  static readonly NO_MATCH = 'There are no products matching your search.';
  static readonly SEARCH_ERROR =
    'An unexpected error occurred while fetching the location quantities products grid data.';

  readonly path = '/Inventory/LocationQuantities';

  readonly heading: Locator;
  readonly grid: DataGridComponent;
  readonly descriptionFilter: Locator;
  readonly itemCodeFilter: Locator;
  readonly searchButton: Locator;
  /** Error toast when the grid request fails (suspected defect INV-D2, inventory.locators.md). */
  readonly searchErrorText: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Location Quantities', level: 3 });
    this.descriptionFilter = page.getByRole('textbox', { name: 'Description' });
    this.itemCodeFilter = page.getByRole('textbox', { name: 'Item Code', exact: true });
    // Name carries an icon glyph; the regexp keeps "Product Search Grid Options" out.
    this.searchButton = page.getByRole('button', { name: /^\W*Search$/ });
    this.searchErrorText = page.getByText(LocationQuantitiesPage.SEARCH_ERROR);
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Item Code' }) }),
      oneOfTexts(LocationQuantitiesPage.BEFORE_SEARCH, LocationQuantitiesPage.NO_MATCH),
    );
  }

  /** The three quantity column names of one company, e.g. "Evolve Qty on Hand". */
  static quantityColumns(company: string): string[] {
    return LocationQuantitiesPage.QUANTITY_KINDS.map((kind) => `${company} ${kind}`);
  }

  /**
   * Every search or sort request takes about 20–25 s in QA (observed 2026-12-11): waits use the response of
   * `POST /Inventory/LocationQuantitiesProductsGridData`, with a generous timeout.
   */
  static readonly REFRESH_TIMEOUT = 120_000;

  async search(): Promise<void> {
    const response = this.page.waitForResponse(
      (r) =>
        r.url().includes('/Inventory/LocationQuantitiesProductsGridData') &&
        r.request().method() === 'POST',
      { timeout: LocationQuantitiesPage.REFRESH_TIMEOUT },
    );
    // The page's global AJAX loader (`.ajax-loader`) covers Search while the page data loads (triage RUN-20261215T121442).
    await this.waitForIdle(60_000);
    await this.searchButton.click();
    await (await response).finished();
    await expect(this.grid.rangeLabel).toBeVisible({
      timeout: LocationQuantitiesPage.REFRESH_TIMEOUT,
    });
  }

  /**
   * Clicks Search and waits only for the grid request to finish (not for rows), so a failed request can be
   * asserted by the caller (12-INV-LQT-01). Returns the server's answer.
   */
  async submitSearch(): Promise<ServiceResult> {
    const response = this.page.waitForResponse(
      (r) =>
        r.url().includes('/Inventory/LocationQuantitiesProductsGridData') &&
        r.request().method() === 'POST',
      { timeout: LocationQuantitiesPage.REFRESH_TIMEOUT },
    );
    // The page's global AJAX loader (`.ajax-loader`) covers Search while the page data loads (triage RUN-20261215T121442).
    await this.waitForIdle(60_000);
    await this.searchButton.click();
    const answer = await response;
    await answer.finished();
    return readServiceResult(answer);
  }

  /** Types a Description filter, clicks Search and waits for the grid request to finish. */
  async submitDescriptionSearch(description: string): Promise<ServiceResult> {
    await this.waitForIdle(60_000);
    await this.descriptionFilter.fill(description);
    return this.submitSearch();
  }

  /** Types an Item Code filter, clicks Search and waits for the grid request to finish. */
  async submitItemCodeSearch(itemCode: string): Promise<ServiceResult> {
    await this.waitForIdle(60_000);
    await this.itemCodeFilter.fill(itemCode);
    return this.submitSearch();
  }

  /**
   * Waits for the visible outcome of a finished search and names it. Read in one go because the error toast
   * fades out: a retrying "toast is hidden" assertion would pass once it has disappeared.
   */
  async searchOutcome(): Promise<'error' | 'results' | 'no match'> {
    const noMatch = this.grid.root.getByRole('cell', { name: LocationQuantitiesPage.NO_MATCH });
    await expect(
      this.searchErrorText.or(noMatch).or(this.grid.rows).first(),
      'search shows products, the no-match message or an error',
    ).toBeVisible({ timeout: 30_000 });
    if (await this.searchErrorText.first().isVisible()) return 'error';
    return (await noMatch.isVisible()) ? 'no match' : 'results';
  }

  /** Sends the grid's data request with this page's session (or none), without following redirects. */
  async requestGridData(): Promise<AccessResult> {
    return checkAccess(() =>
      this.page.request.post('/Inventory/LocationQuantitiesProductsGridData', {
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
        form: { PageSize: 10, PageNumber: 0 },
        maxRedirects: 0,
      }),
    );
  }

  columnHeader(name: string): Locator {
    return this.grid.root.getByRole('columnheader', { name, exact: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(LocationQuantitiesPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await expect(this.columnHeader('Item Code')).toBeVisible({ timeout: 30_000 });
  }
}
