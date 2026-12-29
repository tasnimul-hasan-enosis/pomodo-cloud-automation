import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage } from './base.page';

/**
 * Configuration → Company Control → Payment Types & Credit Cards (`/Configuration/TenderTypes`), Payment Types tab.
 * Read-only: tenders are never opened, added or changed, so no such intent is offered here.
 * Locators: qa/exploration/configuration.locators.md → "Automation-stage verification 2026-12-29".
 */
export class TenderTypesPage extends BasePage {
  static readonly TITLE = 'Payment Types & Credit Cards';
  /** Request sent by every header click (`SortToggleOptions.gridRequest`). */
  static readonly GRID_REQUEST = '/Configuration/GetTenders';

  readonly path = '/Configuration/TenderTypes';

  readonly heading: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Payment Types & Credit Cards', level: 3 });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Opens Drawer' }) }),
      // The empty-state wording is not observed: CWC always has rows (GRID-CFG-17).
      /^There are no /,
    );
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(TenderTypesPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await expect(this.grid.rangeLabel).toBeVisible({ timeout: 30_000 });
  }
}
