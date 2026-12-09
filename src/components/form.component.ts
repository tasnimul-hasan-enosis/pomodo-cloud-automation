import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Generic form helper — fills fields by their accessible LABEL, which is how a
 * real user (and a screen reader) identifies them.
 */
export class FormComponent extends BaseComponent {
  // A <form> only gets the ARIA role "form" when it has an accessible name, so fall back to the tag.
  // eslint-disable-next-line playwright/no-raw-locators
  constructor(page: Page, root: Locator = page.locator('form').first()) {
    super(page, root);
  }

  field(label: string | RegExp): Locator {
    return this.root.getByLabel(label);
  }

  async fill(values: Record<string, string>): Promise<void> {
    for (const [label, value] of Object.entries(values)) {
      await this.field(label).fill(value);
    }
  }

  async submit(name: string | RegExp = /submit|save|continue|sign in|log in/i): Promise<void> {
    await this.root.getByRole('button', { name }).click();
  }

  /** Asserts a validation message is shown (form-validation checklist item). */
  async expectValidationMessage(text: string | RegExp): Promise<void> {
    await expect(this.root.getByText(text)).toBeVisible();
  }

  async expectFieldInvalid(label: string | RegExp): Promise<void> {
    await expect(this.field(label)).toHaveAttribute('aria-invalid', 'true');
  }
}
