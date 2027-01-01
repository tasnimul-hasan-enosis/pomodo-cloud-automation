import type { Locator, Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Customers → Auto Apply AR Credits (`/Customers/AutoApplyARCredits`, GRID-CUS-06). Same retailer-module shape as the
 * Inventory pages, so it reuses `InventoryModulePage`. Read-only: "Apply AR Credits" is never clicked.
 *
 * Locators: qa/exploration/customers.locators.md → "Auto Apply AR Credits and Customer Statements".
 */
export class AutoApplyArCreditsPage extends InventoryModulePage {
  readonly path = '/Customers/AutoApplyARCredits';

  /** Matched by its first words: the rest is misspelled ("Customeres", BUG-047). */
  readonly uncheckAllButton: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Auto Apply AR Credits',
      heading: 'Auto Apply AR Credits',
      gridRequest: '/Customers/GetCustomersForAutoApplyARCredits',
      requestTimeout: 60_000,
      buttonsInFilterGroup: true,
    });
    this.uncheckAllButton = page.getByRole('button', { name: /^Uncheck All/ });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Total Credits' }) }),
      /^There are no /,
    );
  }
}
