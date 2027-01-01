import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Product & Inventory Control → Discount Pricing (`/Configuration/DiscountPricing`).
 * Read-only: no wizard is started. Locators: qa/exploration/product-catalogue.locators.md.
 */
export class DiscountPricingPage extends BasePage {
  static readonly TITLE = 'Discount Pricing';
  static readonly TABS = ['Automatic Discounts', 'Volume Discounts'] as const;
  readonly path = '/Configuration/DiscountPricing';

  readonly heading: Locator;
  /** "Wizard Action" select of the shown tab (hidden tabs are not exposed to role queries). */
  readonly wizardActionSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Discount Pricing', level: 3 });
    this.wizardActionSelect = page.getByRole('combobox', { name: 'Wizard Action', exact: true });
  }

  get wizardActionOptions(): Locator {
    return this.wizardActionSelect.getByRole('option');
  }

  tab(name: (typeof DiscountPricingPage.TABS)[number]): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  async openTab(name: (typeof DiscountPricingPage.TABS)[number]): Promise<void> {
    await this.waitForIdle();
    await this.tab(name).click();
    await expect(this.tab(name)).toHaveAttribute('aria-expanded', 'true');
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(DiscountPricingPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
