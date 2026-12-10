import { expect, type Locator, type Page } from '@playwright/test';
import { glyphName } from '../components/sidebar-menu.component';
import { BasePage } from './base.page';

/**
 * Inventory landing page (`/Inventory/Index`).
 * Locators: qa/exploration/app-shell.locators.md → "Inventory landing" (verified 2026-12-10, sub_retailer_1).
 */
export class InventoryPage extends BasePage {
  static readonly TITLE = 'Inventory';
  readonly path = '/Inventory/Index';

  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Inventory', exact: true, level: 3 });
  }

  /**
   * Sub-module link of the Inventory sidebar (plain links, names end with a glyph), e.g. "Products",
   * "Location Quantities" (retailer-module-pages.locators.md → "Inventory sidebar").
   */
  sidebarLink(name: string): Locator {
    return this.page.getByRole('link', { name: glyphName(name) });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(InventoryPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
