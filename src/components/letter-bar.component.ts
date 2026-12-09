import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * A–Z letter bar (navigation with buttons All, 0-9, A…Z) used by the Super User Company Listing and the
 * Inventory "Select Categories" modal. Locators: super-user-company-listing.locators.md.
 *
 * The Company Listing renders the bar twice (above and below the grid); `.first()` picks the one
 * above the grid — both are identical, so this is not a fragile positional choice.
 */
export class LetterBarComponent extends BaseComponent {
  constructor(page: Page, scope: Page | Locator = page) {
    super(
      page,
      scope
        .getByRole('navigation')
        .filter({ has: page.getByRole('button', { name: '0-9' }) })
        .first(),
    );
  }

  button(label: string): Locator {
    return this.root.getByRole('button', { name: label, exact: true });
  }

  async select(label: string): Promise<void> {
    await this.button(label).click();
  }
}
