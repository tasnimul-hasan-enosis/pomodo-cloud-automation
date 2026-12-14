import type { Locator, Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';

/**
 * Customers → Customer Payments (`/Customers/CustomerPayments`, title and h3 "Customer Payments", GRID-CUS-03).
 * Same retailer-module shape as the Inventory pages (h3, filter group, Search, one Knockout grid), so it reuses
 * `InventoryModulePage`. Read-only: Add is never clicked. Search and every sort post `/Customers/GetAllCustomerPayments`.
 *
 * Locators: qa/exploration/customers.locators.md → "Other Customers sub-module grids", "Automation-stage verification",
 * "Automation-stage verification, CRUD pass".
 */
export class CustomerPaymentsPage extends InventoryModulePage {
  /** On-open text; wrong reason when payments exist (suspected defect BUG-012). */
  static readonly NONE_YET = 'There are no payments in the system yet.';
  static readonly NO_MATCH = 'There are no payments matching your search.';
  static readonly GRID_REQUEST = '/Customers/GetAllCustomerPayments';
  readonly path = '/Customers/CustomerPayments';

  readonly paymentNumberInput: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Customer Payments',
      heading: 'Customer Payments',
      gridRequest: CustomerPaymentsPage.GRID_REQUEST,
      buttonsInFilterGroup: true,
    });
    this.paymentNumberInput = this.filterGroup.getByRole('textbox', { name: 'Payment #' });
    this.grid = new DataGridComponent(
      page,
      // The sorted header's name gains a glyph ("Payment # "), so the anchor header is matched by its prefix.
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Payment #/ }) }),
      oneOfTexts(CustomerPaymentsPage.NONE_YET, CustomerPaymentsPage.NO_MATCH),
    );
  }

  /** Types a Payment # and clicks Search (waits for the grid request). */
  async searchPaymentNumber(paymentNumber: string): Promise<void> {
    await this.paymentNumberInput.fill(paymentNumber);
    await this.search();
  }

  /** Named column headers in order (the three trailing action columns have no caption). */
  async namedColumns(): Promise<string[]> {
    return (await this.grid.headerNames()).filter(Boolean);
  }
}
