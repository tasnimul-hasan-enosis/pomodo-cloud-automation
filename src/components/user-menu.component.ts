import { expect, type Locator, type Page } from '@playwright/test';
import { escapeRegExp } from '../pages/base.page';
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
  /** Company switcher for HQ users (hq-select-a-company.locators.md) → `/Account/SelectRetailer`. */
  readonly changeCompanyLink: Locator;

  /** @param navbar the navbar root the menu lives in */
  constructor(page: Page, navbar: Locator) {
    super(page, navbar);
    this.toggle = navbar.getByRole('link', { name: /^User Image / });
    this.profileLink = navbar.getByRole('link', { name: 'Profile' });
    this.signOutLink = navbar.getByRole('link', { name: 'Sign out' });
    this.changeCompanyLink = navbar.getByRole('link', { name: 'Change Location/Company' });
  }

  /** Signed-in e-mail link; the app shows the stored casing, so match case-insensitively. */
  emailLink(username: string): Locator {
    return this.root.getByRole('link', { name: new RegExp(`^${escapeRegExp(username)}$`, 'i') });
  }

  /** Opens the menu and clicks Change Location/Company. */
  async changeCompany(): Promise<void> {
    await this.open();
    await this.changeCompanyLink.click();
  }

  /** Visible label text of the toggle, e.g. "Super User PomodoTech". */
  label(text: string): Locator {
    return this.toggle.getByText(text, { exact: true });
  }

  async open(): Promise<void> {
    await this.toggle.click();
    await expect(this.signOutLink).toBeVisible();
  }

  /** Opens the menu and clicks Profile (→ My Profile, `/Manage/Index`). */
  async openProfile(): Promise<void> {
    await this.open();
    await this.profileLink.click();
  }

  /**
   * In the collapsed 375 px menu the user sub-menu sits below the fold of the panel's own scroll area:
   * scrolls Profile and Sign out into view (app-shell.locators.md → "Viewports").
   */
  async scrollItemsIntoView(): Promise<void> {
    await this.profileLink.scrollIntoViewIfNeeded();
    await this.signOutLink.scrollIntoViewIfNeeded();
  }

  /** Signs out through the menu; the app lands on the signed-out Welcome page (`/`). */
  async signOut(): Promise<void> {
    await this.open();
    await this.signOutLink.click();
  }
}
