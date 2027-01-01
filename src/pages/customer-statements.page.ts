import type { Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Customers → Customer Statements (`/Customers/CustomerStatements`, GRID-CUS-05). Same retailer-module shape as the
 * Inventory pages, so it reuses `InventoryModulePage`. Read-only: Print / Email Statements are never clicked.
 *
 * Locators: qa/exploration/customers.locators.md → "Auto Apply AR Credits and Customer Statements".
 */
export class CustomerStatementsPage extends InventoryModulePage {
  readonly path = '/Customers/CustomerStatements';

  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Customer Statements',
      heading: 'Customer Statements',
      gridRequest: '/Customers/GetCustomerStatements',
      requestTimeout: 60_000,
      buttonsInFilterGroup: true,
    });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Total Due' }) }),
      /^There are no /,
    );
  }
}
