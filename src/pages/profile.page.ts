import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * My Profile (`/Manage/Index`) — read only: profile data and the password are never changed (shared
 * accounts). Locators: qa/exploration/app-shell.locators.md → "My Profile".
 */
export class ProfilePage extends BasePage {
  static readonly TITLE = 'My Profile';
  readonly path = '/Manage/Index';

  readonly heading: Locator;
  readonly personalInformationLink: Locator;
  readonly changePasswordLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Personal Information', level: 2 });
    this.personalInformationLink = page.getByRole('link', { name: 'Personal Information' });
    this.changePasswordLink = page.getByRole('link', { name: 'Change Password' });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Manage\/Index/, { timeout: 30_000 });
    await expect(this.page).toHaveTitle(ProfilePage.TITLE);
  }

  /**
   * Read-only value row "<label> <value>", e.g. ('First Name') → "First Name Tech".
   * CSS justified: label and value are plain generics without a role tying them together
   * (app-shell.locators.md → "Value row").
   */
  valueRow(label: string): Locator {
    // eslint-disable-next-line playwright/no-raw-locators
    return this.page.locator('.form-group').filter({
      has: this.page.getByText(label, { exact: true }),
    });
  }
}
