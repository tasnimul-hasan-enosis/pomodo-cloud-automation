import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage } from './base.page';

/**
 * Configuration → Pomodo POS Control → POS Registers & Sync Options (`/Configuration/PosStations`).
 * Read-only: registers and sync options are never opened or changed.
 * Locators: qa/exploration/configuration.locators.md → "Automation-stage verification 2026-12-29".
 */
export class PosStationsPage extends BasePage {
  static readonly TITLE = 'POS Registers & Sync Options';
  /** Request sent by every header click (`SortToggleOptions.gridRequest`). */
  static readonly GRID_REQUEST = '/Configuration/RegisterGridData';

  readonly path = '/Configuration/PosStations';

  readonly heading: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'POS Registers & Sync Options', level: 3 });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Register Code' }) }),
      // The empty-state wording is not observed: CWC always has rows (GRID-CFG-12).
      /^There are no /,
    );
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(PosStationsPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await expect(this.grid.rangeLabel).toBeVisible({ timeout: 30_000 });
  }
}
