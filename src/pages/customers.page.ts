import { expect, type Locator, type Page } from '@playwright/test';
import { cleanText } from '../components/data-grid.component';
import { BasePage, escapeRegExp } from './base.page';

/**
 * Customers landing page (`/Customers/Index`, title "My Customers"); sub-modules are plain sidebar links.
 * Locators: qa/exploration/retailer-module-pages.locators.md → "Customers", customers.locators.md →
 * "Customers landing" and "Automation-stage verification".
 */
export class CustomersPage extends BasePage {
  static readonly TITLE = 'My Customers';
  readonly path = '/Customers/Index';

  readonly heading: Locator;
  /** Every sub-module link, in sidebar order. */
  readonly subModuleLinks: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'My Customers', level: 3 });
    // CSS justified: the container of the sub-module links is a generic without role or name; it is reached as the
    // parent of the Customer List link (customers.locators.md → "Sub-module list (scope)"). Every company lists
    // Customer List.
    // eslint-disable-next-line playwright/no-raw-locators
    this.subModuleLinks = page
      .getByRole('link', { name: /Customer List/ })
      .locator('..')
      .getByRole('link');
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(CustomersPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }

  /** Sub-module link, e.g. "Customer List" (name ends with a glyph, and may carry a live count such as "(0)"). */
  subModule(name: string): Locator {
    return this.page.getByRole('link', {
      name: new RegExp(`^\\W*${escapeRegExp(name)}(\\s*\\(\\d+\\))?\\W*$`),
    });
  }

  /**
   * Sub-module captions in sidebar order, without glyphs and without a trailing live count such as
   * "Pending Shipment Invoices (0)" (the count is never asserted, customers.locators.md).
   */
  async subModuleNames(): Promise<string[]> {
    await expect(this.subModuleLinks.first()).toBeVisible({ timeout: 30_000 });
    return (await this.subModuleLinks.allInnerTexts())
      .map((text) => cleanText(text).replace(/\s*\(\d+\)$/, ''))
      .filter(Boolean);
  }

  /** Clicks a sub-module link, e.g. "Prospect List". */
  async openSubModule(name: string): Promise<void> {
    await this.subModule(name).click();
  }
}
