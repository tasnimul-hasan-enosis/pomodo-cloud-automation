import { expect, type Locator, type Page } from '@playwright/test';
import { env } from '../config/env';
import type { Role } from '../config/roles';
import { BasePage, escapeRegExp } from './base.page';
import { SelectCompanyPage } from './select-company.page';

export type SignInResult = 'signed-in' | 'company-inactive';

/**
 * Login page (`LOGIN_PATH` = /Account/Login). Locators: qa/exploration/login.locators.md.
 * The same form serves the retailer app and the Super User portal.
 */
export class LoginPage extends BasePage {
  readonly path = env.loginPath;

  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  /** Server-side validation summary ("Invalid login attempt.", inactive company …). */
  readonly errorMessage: Locator;
  readonly inactiveCompanyError: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Welcome back', level: 2 });
    this.usernameInput = page.getByRole('textbox', { name: 'Email Address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    this.submitButton = page.getByRole('button', { name: 'Log in' });
    this.inactiveCompanyError = page
      .getByRole('listitem')
      .filter({ hasText: "Your company's account is inactive." });
    this.errorMessage = page
      .getByRole('listitem')
      .filter({ hasText: /Invalid login attempt\.|Your company's account is inactive\./ });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(escapeRegExp(this.path)));
    await expect(this.passwordInput).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    // Sign-in can take > 10 s on QA; the click waits for the navigation it starts.
    await this.submitButton.click({ timeout: 30_000 });
  }

  /**
   * Signs a role in on the already opened login form and completes the post-login company selection
   * (`/Account/SelectRetailer`) when the app asks for it. Sign-in can take > 5 s on QA.
   * Returns 'company-inactive' when the app refuses the login because the role's company is inactive.
   */
  async signIn(role: Role): Promise<SignInResult> {
    await this.login(role.username, role.password);
    const signedInNavbar = this.navbar.link('Home');
    await expect(this.errorMessage.or(signedInNavbar)).toBeVisible({ timeout: 30_000 });
    if (await this.inactiveCompanyError.isVisible()) return 'company-inactive';
    await expect(this.errorMessage).toBeHidden();

    const selectCompany = new SelectCompanyPage(this.page);
    if (await selectCompany.isCurrent()) await selectCompany.selectCompany(role.companyCode);
    return 'signed-in';
  }

  async expectLoginError(text?: string | RegExp): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    if (text) await expect(this.errorMessage).toContainText(text);
  }
}
