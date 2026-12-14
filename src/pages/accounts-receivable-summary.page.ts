import type { Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Customers → Accounts Receivable Summary (`/Customers/AccountsReceivableSummary`, title and h3 "Accounts Receivable
 * Summary", GRID-CUS-04). Same retailer-module shape as the Inventory pages, so it reuses `InventoryModulePage`.
 * Search posts `/Customers/GetAccountsReceivableSummary` (≈2.9 s at Evolve). Read-only: Print / Export are not used.
 *
 * Suspected defect CUS-D4: before the first search the grid says "There are no customers in the system yet." although
 * the company has customers (empty-state TC blocked; grid-register GRID-CUS-04).
 *
 * Locators: qa/exploration/customers.locators.md → "Other Customers sub-module grids", "Automation-stage verification".
 */
export class AccountsReceivableSummaryPage extends InventoryModulePage {
  static readonly NONE_YET = 'There are no customers in the system yet.';
  static readonly REQUEST_TIMEOUT = 60_000;
  readonly path = '/Customers/AccountsReceivableSummary';

  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Accounts Receivable Summary',
      heading: 'Accounts Receivable Summary',
      gridRequest: '/Customers/GetAccountsReceivableSummary',
      requestTimeout: AccountsReceivableSummaryPage.REQUEST_TIMEOUT,
      buttonsInFilterGroup: true,
    });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Total Balance' }) }),
      AccountsReceivableSummaryPage.NONE_YET,
    );
  }
}
