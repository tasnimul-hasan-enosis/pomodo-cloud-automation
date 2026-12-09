import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Generic dialog / modal. Uses the ARIA `dialog` role so it works for most
 * UI libraries (MUI, Bootstrap, Headless UI, Radix, native <dialog>...).
 */
export class ModalComponent extends BaseComponent {
  constructor(page: Page, name?: string | RegExp) {
    super(page, page.getByRole('dialog', name ? { name } : undefined));
  }

  get title(): Locator {
    return this.root.getByRole('heading').first();
  }

  button(name: string | RegExp): Locator {
    return this.root.getByRole('button', { name });
  }

  async confirm(name: string | RegExp = /confirm|ok|yes|save|submit|delete/i): Promise<void> {
    await this.button(name).click();
  }

  async cancel(name: string | RegExp = /cancel|close|no/i): Promise<void> {
    await this.button(name).first().click();
  }

  async expectTitle(text: string | RegExp): Promise<void> {
    await expect(this.title).toHaveText(text);
  }
}
