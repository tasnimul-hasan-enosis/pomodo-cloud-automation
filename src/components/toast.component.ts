import { expect, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Toast / snackbar / alert notifications. Most libraries expose these with
 * role="status" (polite) or role="alert" (assertive).
 */
export class ToastComponent extends BaseComponent {
  constructor(page: Page) {
    super(page, page.getByRole('alert').or(page.getByRole('status')).first());
  }

  async expectMessage(text: string | RegExp): Promise<void> {
    await expect(this.root).toContainText(text);
  }
}
