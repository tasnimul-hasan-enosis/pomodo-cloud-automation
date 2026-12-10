import { expect, type Locator, type Page } from '@playwright/test';
import { glyphName } from '../components/sidebar-menu.component';
import { BasePage } from './base.page';

/**
 * Customers landing page (`/Customers/Index`, title "My Customers"); sub-modules are plain sidebar links.
 * Locators: qa/exploration/retailer-module-pages.locators.md → "Customers".
 */
export class CustomersPage extends BasePage {
  static readonly TITLE = 'My Customers';
  readonly path = '/Customers/Index';

  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'My Customers', level: 3 });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(CustomersPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }

  /** Sub-module link, e.g. "Customer List" (name ends with a glyph). */
  subModule(name: string): Locator {
    return this.page.getByRole('link', { name: glyphName(name) });
  }
}
