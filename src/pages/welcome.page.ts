import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Signed-out Welcome page (`/` without a session) — where Sign out and the inactivity Log Out land.
 * Locators: qa/exploration/app-shell.locators.md → "Signed-out Welcome".
 */
export class WelcomePage extends BasePage {
  readonly path = '/';

  readonly heading: Locator;
  readonly loginLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Welcome to Your Pomodo Cloud!', level: 1 });
    this.loginLink = page.getByRole('link', { name: 'Login' });
  }

  /** Clicks **Login** (→ `LOGIN_PATH`). */
  async openLogin(): Promise<void> {
    await this.loginLink.click();
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout: 30_000 });
    await expect(this.page).toHaveURL((url) => url.pathname === '/');
  }
}
