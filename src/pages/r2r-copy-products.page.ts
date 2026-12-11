import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Product & Inventory Control → R2R Copy Products (`/Configuration/R2RCopyProducts`).
 * Opened read-only: no copy is started. Locators: qa/exploration/retailer-module-pages.locators.md.
 */
export class R2RCopyProductsPage extends BasePage {
  static readonly TITLE = 'R2R Copy Products';
  static readonly TABS = ['Copy Products', 'History', 'Package Type Mapping'] as const;
  readonly path = '/Configuration/R2RCopyProducts';

  readonly heading: Locator;
  readonly selectRetailerLabel: Locator;
  /** Accessible name collides with other labels: "Select Retailer to Copy From From Retailer …". */
  readonly retailerSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'R2R Copy Products', level: 3 });
    // Scoped to the visible tab panel: the hidden Package Type Mapping panel repeats the label.
    this.selectRetailerLabel = page
      .getByRole('tabpanel')
      .getByText('Select Retailer to Copy From', { exact: true });
    this.retailerSelect = page.getByRole('combobox', { name: /^Select Retailer to Copy From/ });
  }

  /** Placeholder option "Select Retailer" (the only option at CWC and Distribu-HQ, Q-CFG-018). */
  get retailerPlaceholder(): Locator {
    return this.retailerSelect.getByRole('option', { name: 'Select Retailer', exact: true });
  }

  tab(name: string): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(R2RCopyProductsPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
