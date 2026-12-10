import { expect, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Orders list (`/Orders/Index`, title "Orders"). Only the landing is verified (URL + title):
 * qa/exploration/retailer-module-pages.locators.md → "Slice 4 re-check".
 */
export class OrdersPage extends BasePage {
  static readonly TITLE = 'Orders';
  readonly path = '/Orders/Index';

  constructor(page: Page) {
    super(page);
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Orders\/Index/, { timeout: 30_000 });
    await expect(this.page).toHaveTitle(OrdersPage.TITLE, { timeout: 30_000 });
  }
}
