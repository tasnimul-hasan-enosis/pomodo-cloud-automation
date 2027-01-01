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
  static readonly INVALID_LOGIN = 'Invalid login attempt.';
  static readonly EMAIL_REQUIRED = 'The Email field is required.';
  static readonly PASSWORD_REQUIRED = 'The Password field is required.';
  static readonly EMAIL_INVALID = 'The Email field is not a valid e-mail address.';

  readonly path = env.loginPath;

  readonly heading: Locator;
  readonly subHeading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  /** Show-password icon button next to Password. */
  readonly showPasswordButton: Locator;
  readonly keepMeLoggedInCheckbox: Locator;
  readonly submitButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly contactSupportLink: Locator;
  /** Client-side validation messages. */
  readonly emailRequiredMessage: Locator;
  readonly passwordRequiredMessage: Locator;
  readonly emailInvalidMessage: Locator;
  /** Server-side validation summary ("Invalid login attempt.", inactive company …). */
  readonly errorMessage: Locator;
  /** "Invalid login attempt." — same text for an unknown e-mail and a wrong password. */
  readonly invalidLoginError: Locator;
  readonly inactiveCompanyError: Locator;
  /** Every message of the validation summary, whatever its wording. */
  readonly summaryMessages: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Welcome back', level: 2 });
    this.subHeading = page.getByText('Log in to your Pomodo Cloud account');
    this.usernameInput = page.getByRole('textbox', { name: 'Email Address' });
    this.passwordInput = page.getByRole('textbox', { name: 'Password' });
    // CSS justified: the icon button has no accessible name and tabindex=-1 (OBS-001, login.locators.md).
    // eslint-disable-next-line playwright/no-raw-locators
    this.showPasswordButton = page.locator('#togglePassword');
    this.keepMeLoggedInCheckbox = page.getByRole('checkbox', { name: 'Keep me logged in' });
    this.submitButton = page.getByRole('button', { name: 'Log in' });
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot password?' });
    this.contactSupportLink = page.getByRole('link', { name: 'Contact support' });
    this.emailRequiredMessage = page.getByText(LoginPage.EMAIL_REQUIRED);
    this.passwordRequiredMessage = page.getByText(LoginPage.PASSWORD_REQUIRED);
    this.emailInvalidMessage = page.getByText(LoginPage.EMAIL_INVALID);
    this.inactiveCompanyError = page
      .getByRole('listitem')
      .filter({ hasText: "Your company's account is inactive." });
    this.errorMessage = page
      .getByRole('listitem')
      .filter({ hasText: /Invalid login attempt\.|Your company's account is inactive\./ });
    this.summaryMessages = page.getByRole('form').getByRole('listitem').filter({ hasText: /\w/ });
    this.invalidLoginError = page
      .getByRole('form')
      .getByRole('listitem')
      .filter({ hasText: LoginPage.INVALID_LOGIN });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(escapeRegExp(this.path)));
    await expect(this.passwordInput).toBeVisible();
  }

  /** Opens the sign-in form with a raw query string, e.g. `?ReturnUrl=%2F%2Fevil.example%2Fx` (02-HOME-NAV-23, 01-HOME-SIN-20). */
  async gotoWithQuery(query: string): Promise<void> {
    await this.page.goto(`${this.path}${query}`);
    await this.expectLoaded();
  }

  /**
   * Asserts the sign-in form shown after a protected route redirected here:
   * `LOGIN_PATH?ReturnUrl=<encoded returnPath>` (e.g. `%2FInventory%2FIndex`).
   */
  async expectShownFor(returnPath: string): Promise<void> {
    const returnUrl = escapeRegExp(`ReturnUrl=${encodeURIComponent(returnPath)}`);
    await expect(this.page).toHaveURL(
      new RegExp(`${escapeRegExp(this.path)}\\?(.*&)?${returnUrl}(&|$)`),
      { timeout: 30_000 },
    );
    await expect(this.passwordInput).toBeVisible();
  }

  /** Types the credentials without submitting (an empty string leaves the field empty). */
  async fillCredentials(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
  }

  /** Clicks Log in once. Sign-in can take > 10 s on QA; the click waits for the navigation it starts. */
  async submit(): Promise<void> {
    await this.submitButton.click({ timeout: 30_000 });
  }

  /** Double-clicks Log in (duplicate-submission check). */
  async submitWithDoubleClick(): Promise<void> {
    await this.submitButton.dblclick({ timeout: 30_000 });
  }

  /** Empties both fields. */
  async clearForm(): Promise<void> {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }

  async setKeepMeLoggedIn(checked: boolean): Promise<void> {
    await this.keepMeLoggedInCheckbox.setChecked(checked);
  }

  /** Clicks the show-password icon button (toggles the Password input type password ↔ text). */
  async toggleShowPassword(): Promise<void> {
    await this.showPasswordButton.click();
  }

  async openForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.click();
  }

  /** `href` of the Contact support link (never followed: third-party site). */
  async contactSupportHref(): Promise<string> {
    return (await this.contactSupportLink.getAttribute('href')) ?? '';
  }

  async login(
    username: string,
    password: string,
    options: { keepMeLoggedIn?: boolean } = {},
  ): Promise<void> {
    await this.fillCredentials(username, password);
    if (options.keepMeLoggedIn !== undefined) await this.setKeepMeLoggedIn(options.keepMeLoggedIn);
    await this.submit();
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
