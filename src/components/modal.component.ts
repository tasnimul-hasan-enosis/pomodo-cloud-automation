import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Generic dialog / modal. Uses the ARIA `dialog` role so it works for most
 * UI libraries (MUI, Bootstrap, Headless UI, Radix, native <dialog>...).
 *
 * Pomodo's Bootstrap dialogs have no accessible name (no aria-labelledby), so they are identified by
 * their h4 title instead — use `ModalComponent.withHeading()` (inventory-products.locators.md,
 * super-user-options-global-settings.locators.md).
 */
export class ModalComponent extends BaseComponent {
  constructor(page: Page, name?: string | RegExp, root?: Locator) {
    super(page, root ?? page.getByRole('dialog', name ? { name } : undefined));
  }

  /** Dialog without an accessible name, identified by the heading it contains. */
  static withHeading(page: Page, heading: string | RegExp): ModalComponent {
    return new ModalComponent(
      page,
      undefined,
      page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: heading }) }),
    );
  }

  get title(): Locator {
    return this.root.getByRole('heading').first();
  }

  button(name: string | RegExp, exact = false): Locator {
    return this.root.getByRole('button', { name, exact });
  }

  textbox(name: string | RegExp): Locator {
    return this.root.getByRole('textbox', { name });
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
