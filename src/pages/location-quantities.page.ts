import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage } from './base.page';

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

  readonly path = '/Inventory/LocationQuantities';

  readonly heading: Locator;
  readonly grid: DataGridComponent;
  readonly searchButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Location Quantities', level: 3 });
    // Name carries an icon glyph; the regexp keeps "Product Search Grid Options" out.
    this.searchButton = page.getByRole('button', { name: /^\W*Search$/ });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Item Code' }) }),
      'Click search to find the matching products.',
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
    await this.searchButton.click();
    await (await response).finished();
    await expect(this.grid.rangeLabel).toBeVisible({
      timeout: LocationQuantitiesPage.REFRESH_TIMEOUT,
    });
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
