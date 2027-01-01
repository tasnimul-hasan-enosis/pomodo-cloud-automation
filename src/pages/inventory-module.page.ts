import {
  expect,
  type Download,
  type Locator,
  type Page,
  type Response,
  type Route,
} from '@playwright/test';
import type { DataGridComponent } from '../components/data-grid.component';
import { glyphName } from '../components/sidebar-menu.component';
import { BasePage, escapeRegExp, readServiceResult } from './base.page';

export interface InventoryModuleOptions {
  /** Document title of the page. */
  title: string;
  /** Text of the h3 page heading (may differ from the menu entry, e.g. "Price Check/Price Change"). */
  heading: string;
  /** Path of the POST request that (re)loads the page's grid, e.g. `/Inventory/VendorsData`. */
  gridRequest?: string;
  /** How long a grid request may take (Products: ≈11 s at CWC). */
  requestTimeout?: number;
  /**
   * Look for Search / Reset inside the filter group only: on Products and Location Quantities the unscoped
   * name also matches "Product Search Grid Options" (inventory.locators.md → HQ Products "Search").
   */
  buttonsInFilterGroup?: boolean;
}

/** Empty-state matcher for grids that show one of several messages (before search / no match / flash). */
export function oneOfTexts(...texts: string[]): RegExp {
  return new RegExp(`^(${texts.map(escapeRegExp).join('|')})$`);
}

/**
 * Shared shape of the Inventory sub-module pages (`/Inventory/*`): an h3 heading, the Inventory side list,
 * a filter panel with Search / Reset buttons and one Knockout data grid refreshed by a POST request.
 *
 * Locators: qa/exploration/inventory.locators.md (verified 2026-12-11). Button names carry an icon glyph
 * (" Search"), and other buttons contain the same word ("Full Product Search", "Product Search Grid
 * Options"), so the names are anchored with `glyphName()`.
 */
export abstract class InventoryModulePage extends BasePage {
  readonly heading: Locator;
  /** Filter panel group used by most Inventory pages. */
  readonly filterGroup: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  /** Products, Transfers and Vendors (Departments calls it "Export Data"). */
  readonly exportGridButton: Locator;
  /** Any error message shown as a toast; the wording is not specified (Q-CUS-011). */
  readonly errorToast: Locator;

  protected readonly options: InventoryModuleOptions;

  protected constructor(page: Page, options: InventoryModuleOptions) {
    super(page);
    this.options = options;
    this.heading = page.getByRole('heading', { name: options.heading, level: 3 });
    this.filterGroup = page.getByRole('group', { name: 'Enter filter data then click "Search"' });
    const buttons = options.buttonsInFilterGroup ? this.filterGroup : page;
    this.searchButton = buttons.getByRole('button', { name: glyphName('Search') });
    this.resetButton = buttons.getByRole('button', { name: glyphName('Reset') });
    this.exportGridButton = page.getByRole('button', { name: glyphName('Export Grid') });
    this.errorToast = page
      .getByRole('alert')
      .filter({ hasText: /error|fail|unable|could not|try again/i });
  }

  get requestTimeout(): number {
    return this.options.requestTimeout ?? 30_000;
  }

  /** Link of the Inventory side list, e.g. "Inventory Snapshot". */
  sidebarLink(name: string): Locator {
    return this.page.getByRole('link', { name: glyphName(name) });
  }

  /** Option texts of a select filter, in order (e.g. Product Type → Select Item Type, Standard, …). */
  async optionLabels(select: Locator): Promise<string[]> {
    return (await select.getByRole('option').allTextContents()).map((text) => text.trim());
  }

  /** Resolves with the next grid request's response (start waiting before the action that triggers it). */
  protected waitForGridResponse(): Promise<Response> {
    const path = this.options.gridRequest;
    if (!path) throw new Error(`${this.constructor.name} has no grid request configured.`);
    return this.page.waitForResponse(
      (response) =>
        response.request().method() === 'POST' && new URL(response.url()).pathname === path,
      { timeout: this.requestTimeout },
    );
  }

  /** Runs `action` and waits until the grid request it triggers has finished. */
  protected async refreshGrid(action: () => Promise<void>): Promise<void> {
    if (!this.options.gridRequest) {
      await action();
      return;
    }
    const response = this.waitForGridResponse();
    await action();
    await (await response).finished();
  }

  /**
   * Opens the page and waits for the grid request the page sends on load (Purchase Orders, Vendors,
   * Departments, Inventory Snapshot, …). An empty-state text flashes before it (OBS-032), so empty-state and
   * row checks must come after this.
   */
  async gotoAndWaitForGrid(): Promise<this> {
    await this.refreshGrid(async () => {
      await this.page.goto(this.path);
    });
    await this.expectLoaded();
    return this;
  }

  /** Clicks Search and waits for the grid request to finish. */
  async search(): Promise<void> {
    await this.refreshGrid(() => this.searchButton.click({ timeout: this.requestTimeout }));
  }

  /** Same as `search`, but the grid request is aborted (simulated network failure); then the network is restored. */
  async searchWithNetworkFailure(): Promise<void> {
    const isGridRequest = (url: URL): boolean => url.pathname === this.options.gridRequest;
    const abort = (route: Route): Promise<void> => route.abort('failed');
    await this.page.route(isGridRequest, abort);
    try {
      const failed = this.page.waitForEvent('requestfailed', (r) =>
        isGridRequest(new URL(r.url())),
      );
      await this.searchButton.click({ timeout: this.requestTimeout });
      await failed;
    } finally {
      await this.page.unroute(isGridRequest, abort);
    }
  }

  /** Clicks Search and returns the IDs behind the row links named exactly `name` (`/Inventory/…/<id>`). */
  protected async findRecordIds(grid: DataGridComponent, name: string): Promise<number[]> {
    const answer = this.waitForGridResponse();
    await this.searchButton.click({ timeout: this.requestTimeout });
    const response = await answer;
    const result = await readServiceResult(response);
    expect(result.success, `search for ${name}: ${result.message ?? ''}`).toBe(true);
    if (!(await response.text()).includes(JSON.stringify(name))) return [];
    const links = grid.rows.getByRole('link', { name, exact: true });
    await expect(links.first(), `row of ${name}`).toBeVisible({ timeout: this.requestTimeout });
    const hrefs = await links.evaluateAll((all) => all.map((a) => a.getAttribute('href') ?? ''));
    return hrefs.map((href) => Number(href.split('/').pop()));
  }

  /** Clicks Export Grid and returns the download (delete it after reading). */
  async exportGrid(timeout = 120_000): Promise<Download> {
    const download = this.page.waitForEvent('download', { timeout });
    await this.exportGridButton.click({ timeout: this.requestTimeout });
    return download;
  }

  /** Label of the selected option of a filter. */
  async selectedLabel(select: Locator): Promise<string> {
    return select.evaluate(
      (el) => (el as HTMLSelectElement).selectedOptions[0]?.textContent?.trim() ?? '',
    );
  }

  async reset(): Promise<void> {
    await this.resetButton.click();
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(this.options.title, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
