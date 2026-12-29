import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Tax Groups → one tax group (`/Configuration/TaxGroup/{id}`). Read-only: Save is never clicked.
 * Locators: qa/exploration/configuration.locators.md → "Automation-stage verification 2026-12-29".
 */
export class TaxGroupPage extends BasePage {
  static readonly TITLE = 'Configure Tax Group';
  static readonly UNEXPECTED_ERROR = 'An unexpected error occurred.';

  readonly path = '/Configuration/TaxGroup';

  readonly nameField: Locator;

  constructor(page: Page) {
    super(page);
    this.nameField = page.getByRole('textbox', { name: 'Name', exact: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(TaxGroupPage.TITLE, { timeout: 30_000 });
  }

  /** Opens the address of one tax group and returns the HTTP status of the page. */
  async openById(id: number): Promise<number> {
    const response = await this.page.goto(`${this.path}/${id}`);
    await this.expectLoaded();
    return response?.status() ?? 0;
  }
}
