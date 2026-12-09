import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Retailer Home / dashboard (`/`, signed in). The page has no visible heading; the document title
 * "My Pomodo Dashboard" is the marker. Locators: qa/exploration/app-shell.locators.md → "Home".
 */
export class HomePage extends BasePage {
  static readonly TITLE = 'My Pomodo Dashboard';
  readonly path = '/';

  constructor(page: Page) {
    super(page);
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(HomePage.TITLE);
    await expect(this.navbar.link('Home')).toBeVisible();
  }

  /** Home tile link, e.g. "Dashboard", "New Order" (names start with an icon glyph → substring match). */
  tile(name: string): Locator {
    return this.page.getByRole('link', { name });
  }
}
