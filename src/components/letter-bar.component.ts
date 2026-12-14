import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * A–Z letter bar (navigation with buttons All, 0-9, A…Z) used by the Super User Company Listing, the
 * Inventory "Select Categories" modal and the Customer List / Prospects grids. Locators:
 * super-user-company-listing.locators.md, customers.locators.md ("Letter bar").
 *
 * These pages render the bar twice (above and below the grid). Both are identical, so `top` (`.first()`) and
 * `bottom` (`.last()`) are not fragile positional choices: they name the two copies.
 */
export class LetterBarComponent extends BaseComponent {
  /** Class of the selected letter (no aria-pressed / aria-current; customers.locators.md → "Automation-stage verification"). */
  static readonly SELECTED_CLASS = /\bactive\b/;

  constructor(page: Page, scope: Page | Locator = page, position: 'top' | 'bottom' = 'top') {
    const bars = scope
      .getByRole('navigation')
      .filter({ has: page.getByRole('button', { name: '0-9' }) });
    super(page, position === 'top' ? bars.first() : bars.last());
  }

  button(label: string): Locator {
    return this.root.getByRole('button', { name: label, exact: true });
  }

  async select(label: string): Promise<void> {
    await this.button(label).click();
  }

  /** The letter is highlighted as the current filter (class `active`). */
  async expectSelected(label: string): Promise<void> {
    await expect(this.button(label), `letter "${label}" is highlighted`).toHaveClass(
      LetterBarComponent.SELECTED_CLASS,
    );
  }
}
