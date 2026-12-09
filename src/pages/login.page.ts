import { expect, type Locator, type Page } from '@playwright/test';
import { env } from '../config/env';
import { BasePage } from './base.page';

/**
 * Login page.
 *
 * STARTER PAGE OBJECT — the default locators target the most common
 * accessible login form (labelled username/email + password fields and a
 * "Sign in"/"Log in" button). After running the explore-live-app skill,
 * replace them with the verified locators from qa/exploration/login.locators.md.
 */
export class LoginPage extends BasePage {
  readonly path = env.loginPath;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page
      .getByLabel(/user ?name|e-?mail/i)
      .or(page.getByPlaceholder(/user ?name|e-?mail/i))
      .first();
    this.passwordInput = page
      .getByLabel(/password/i)
      .or(page.getByPlaceholder(/password/i))
      .first();
    this.submitButton = page.getByRole('button', { name: /sign in|log ?in|continue/i }).first();
    this.errorMessage = page
      .getByRole('alert')
      .or(page.getByText(/invalid|incorrect|do not match/i))
      .first();
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.passwordInput).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async expectLoginError(text?: string | RegExp): Promise<void> {
    await expect(this.errorMessage).toBeVisible();
    if (text) await expect(this.errorMessage).toContainText(text);
  }
}
