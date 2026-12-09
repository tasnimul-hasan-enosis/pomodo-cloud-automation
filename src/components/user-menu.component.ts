import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Signed-in user menu in the top navbar (retailer app and Super User portal).
 * Locators: qa/exploration/app-shell.locators.md → "User menu"; super-user-company-listing.locators.md.
 */
export class UserMenuComponent extends BaseComponent {
  /** Toggle link — accessible name is "User Image " + "<First Last> <Company>". */
  readonly toggle: Locator;
  readonly profileLink: Locator;
  readonly signOutLink: Locator;

  /** @param navbar the navbar root the menu lives in */
  constructor(page: Page, navbar: Locator) {
    super(page, navbar);
    this.toggle = navbar.getByRole('link', { name: /^User Image / });
    this.profileLink = navbar.getByRole('link', { name: 'Profile' });
    this.signOutLink = navbar.getByRole('link', { name: 'Sign out' });
  }

  /** Visible label text of the toggle, e.g. "Super User PomodoTech". */
  label(text: string): Locator {
    return this.toggle.getByText(text, { exact: true });
  }

  async open(): Promise<void> {
    await this.toggle.click();
    await expect(this.signOutLink).toBeVisible();
  }

  /** Signs out through the menu; the app lands on the signed-out Welcome page (`/`). */
  async signOut(): Promise<void> {
    await this.open();
    await this.signOutLink.click();
  }
}
