import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Forgot password (`/Account/ForgotPassword`). **Email Link** is never clicked (sends a real e-mail).
 * Locators: qa/exploration/login.locators.md → "Forgot password".
 */
export class ForgotPasswordPage extends BasePage {
  readonly path = '/Account/ForgotPassword';

  readonly heading: Locator;
  readonly emailInput: Locator;
  readonly emailLinkButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Forgot your password?', level: 1 });
    this.emailInput = page.getByRole('textbox', { name: 'Email', exact: true });
    this.emailLinkButton = page.getByRole('button', { name: 'Email Link' });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Account\/ForgotPassword/, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
