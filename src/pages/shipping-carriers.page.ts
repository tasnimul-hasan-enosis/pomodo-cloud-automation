import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage, readServiceResult, type ServiceResult } from './base.page';

/**
 * Configuration → Shipping & Delivery Control → Shipping Carriers & Methods (`/Configuration/ShippingCarriers`).
 * Read-only: Add is never clicked.
 * Locators: qa/exploration/configuration.locators.md → "Automation-stage verification 2026-12-29".
 */
export class ShippingCarriersPage extends BasePage {
  static readonly TITLE = 'Shipping Carriers and Methods';
  static readonly GRID_REQUEST = '/Configuration/GetShippingCarriers';
  static readonly EMPTY_STATE = 'There are no shipping carriers in the system yet.';

  readonly path = '/Configuration/ShippingCarriers';

  readonly heading: Locator;
  readonly carrierFilter: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly unexpectedErrorToast: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Shipping Carriers and Methods', level: 3 });
    this.carrierFilter = page.getByRole('textbox', { name: 'Carrier' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.unexpectedErrorToast = page.getByRole('alert').getByText(/An unexpected error occurred/);
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Method Count' }) }),
      ShippingCarriersPage.EMPTY_STATE,
    );
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(ShippingCarriersPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await this.grid.waitUntilIdle();
    await expect(this.grid.rangeLabel.or(this.grid.emptyState)).toBeVisible({ timeout: 30_000 });
  }

  /** Types into Carrier, clicks Search and returns the answer of the grid request. */
  async searchCarrier(carrier: string): Promise<ServiceResult> {
    await this.carrierFilter.fill(carrier);
    return this.reloadingGrid(() => this.searchButton.click());
  }

  /** Clicks Reset, which clears the filters and reloads the grid. */
  async reset(): Promise<ServiceResult> {
    return this.reloadingGrid(() => this.resetButton.click());
  }

  /** Text that is an element's whole content: finds `x` of `<b>x</b>` only when the markup was rendered. */
  renderedText(text: string): Locator {
    return this.page.getByText(text, { exact: true });
  }

  private async reloadingGrid(action: () => Promise<void>): Promise<ServiceResult> {
    const response = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === ShippingCarriersPage.GRID_REQUEST,
    );
    await action();
    const result = await readServiceResult(await response);
    await this.grid.waitUntilIdle();
    return result;
  }
}
