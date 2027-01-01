import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Product & Inventory Control → Markups (`/Configuration/Markups`). Read-only.
 * Locators: qa/exploration/product-catalogue.locators.md.
 */
export class MarkupsPage extends BasePage {
  static readonly TITLE = 'Markups from Cost';
  readonly path = '/Configuration/Markups';

  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Markups from Cost', level: 3 });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(MarkupsPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
