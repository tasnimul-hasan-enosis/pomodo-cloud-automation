import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from './data-grid.component';
import { ModalComponent } from './modal.component';

/**
 * "Select Customer" dialog of the order editor (GRID-ORD-03). Lists active customers only.
 * Locators: qa/exploration/orders.locators.md → "Automation-stage verification 2026-12-29".
 */
export class SelectCustomerDialogComponent extends ModalComponent {
  static readonly NO_MATCH = 'There are no customers matching your search.';
  static readonly SEARCH_REQUEST = '/Customers/CustomersData';
  static readonly SEARCH_TIMEOUT = 60_000;

  readonly nameInput: Locator;
  readonly searchButton: Locator;
  readonly grid: DataGridComponent;
  readonly noMatchMessage: Locator;

  constructor(page: Page) {
    super(
      page,
      undefined,
      page
        .getByRole('dialog')
        .filter({ has: page.getByRole('heading', { name: 'Select Customer', level: 4 }) }),
    );
    this.nameInput = this.root.getByRole('textbox', { name: 'Name', exact: true });
    // The name starts with an icon glyph.
    this.searchButton = this.root.getByRole('button', { name: /^\W*Search$/ });
    this.grid = new DataGridComponent(
      page,
      this.root.getByRole('table'),
      /^There are no customers (matching your search|in the system yet)\.$/,
    );
    this.noMatchMessage = this.root.getByRole('cell', {
      name: SelectCustomerDialogComponent.NO_MATCH,
    });
  }

  /** Closes the dialog without choosing a customer. */
  async cancelSelection(): Promise<void> {
    await this.root.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(this.root).toBeHidden();
  }

  /** Searches by company / last name and waits for the answer. */
  async searchByName(name: string): Promise<void> {
    await this.nameInput.fill(name);
    const response = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === SelectCustomerDialogComponent.SEARCH_REQUEST,
      { timeout: SelectCustomerDialogComponent.SEARCH_TIMEOUT },
    );
    await this.searchButton.click();
    await (await response).finished();
    await this.grid.waitUntilIdle();
  }

  /** Cell with this exact Account #. */
  accountCell(account: string): Locator {
    return this.root.getByRole('cell', { name: account, exact: true });
  }

  /** Clicks the customer's row, which selects it and closes the dialog. */
  async pick(account: string): Promise<void> {
    await this.accountCell(account).click();
    await expect(this.root).toBeHidden({ timeout: 30_000 });
  }
}
