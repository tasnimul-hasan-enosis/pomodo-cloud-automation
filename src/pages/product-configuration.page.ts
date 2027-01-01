import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Product & Inventory Control → Additional Product Config Options (`/Configuration/Products`).
 * Read-only: no toggle is clicked and nothing is saved. Locators: qa/exploration/product-catalogue.locators.md.
 */
export class ProductConfigurationPage extends BasePage {
  static readonly TITLE = 'Product Configuration';
  readonly path = '/Configuration/Products';

  readonly heading: Locator;
  readonly kitFeatureToggle: Locator;
  readonly assemblyFeatureToggle: Locator;
  /** An `<a class="btn">` without href, so it has no button role (unlike the Kit and Assembly toggles). */
  readonly modifierGroupsToggle: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Product Configuration', level: 3 });
    this.kitFeatureToggle = page.getByRole('button', { name: 'Enable Kit Feature' });
    this.assemblyFeatureToggle = page.getByRole('button', { name: 'Enable Assembly Feature' });
    this.modifierGroupsToggle = page.getByText('Enable Modifier Groups/Shared Bar Codes', {
      exact: true,
    });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(ProductConfigurationPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
