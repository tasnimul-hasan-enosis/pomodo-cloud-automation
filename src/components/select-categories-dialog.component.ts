import { expect, type Locator, type Page } from '@playwright/test';
import { escapeRegExp } from '../pages/base.page';
import { BaseComponent } from './base.component';

/**
 * "Select Categories" Bootstrap modal opened from the Multi-Category "Categories:" filter (Inventory Products
 * and the other Inventory product filters). The dialog has no accessible name, so it is found by its heading.
 * Escape does not close it (OBS-006).
 *
 * Locators: qa/exploration/inventory-products.locators.md → "Modal: Select Categories".
 */
export class SelectCategoriesDialogComponent extends BaseComponent {
  readonly heading: Locator;
  /** "Showing X - Y of N" of the category grid inside the dialog. */
  readonly rangeLabel: Locator;
  readonly addSelectedButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    super(
      page,
      page
        .getByRole('dialog')
        .filter({ has: page.getByRole('heading', { name: 'Select Categories' }) }),
    );
    this.heading = this.root.getByRole('heading', { name: 'Select Categories' });
    this.rangeLabel = this.root.getByText(/Showing\s+\d+\s+-\s+\d+\s+of\s+\d+/);
    this.addSelectedButton = this.root.getByRole('button', {
      name: /^Add Selected Categories \(\d+\)$/,
    });
    this.closeButton = this.root.getByRole('button', { name: 'Close' });
  }

  /** Row of a category in the dialog grid, e.g. "Baking Cups". */
  row(category: string): Locator {
    // Row name = "<category> Select"; anchored so "Baking" does not match "Baking Cups".
    return this.root.getByRole('row', { name: new RegExp(`^${escapeRegExp(category)} Select$`) });
  }

  /** Clicks Select in the category rows (the confirm button counts them). */
  async select(...categories: string[]): Promise<void> {
    for (const category of categories) {
      await this.row(category).getByRole('button', { name: 'Select' }).click();
    }
    await expect(this.addSelectedButton).toHaveAccessibleName(
      `Add Selected Categories (${categories.length})`,
    );
  }

  /** Confirms the selection; the dialog closes. */
  async addSelected(): Promise<void> {
    await this.addSelectedButton.click();
    await expect(this.root).toBeHidden();
  }
}
