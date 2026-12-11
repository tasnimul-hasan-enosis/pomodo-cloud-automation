import { type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';

/**
 * Inventory → Purchase Orders (`/Inventory/PurchaseOrders`): filters in the group "Filter" and the purchase-order
 * grid (GRID-INV-04), which loads on page open (`POST /Inventory/PurchaseOrdersData`). The text "There are no
 * purchase orders in the system yet." flashes before the rows arrive (OBS-032).
 *
 * Locators: qa/exploration/inventory.locators.md → "Purchase Orders".
 */
export class PurchaseOrdersPage extends InventoryModulePage {
  static readonly NO_MATCH = 'There are no purchase orders matching your search.';
  static readonly NONE_YET = 'There are no purchase orders in the system yet.';

  readonly path = '/Inventory/PurchaseOrders';

  readonly poNumberInput: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Purchase Orders',
      heading: 'Purchase Orders',
      gridRequest: '/Inventory/PurchaseOrdersData',
    });
    this.poNumberInput = page.getByRole('textbox', { name: 'PO #', exact: true });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Requisitioner Name/ }) }),
      oneOfTexts(PurchaseOrdersPage.NO_MATCH, PurchaseOrdersPage.NONE_YET),
    );
  }

  async searchByPoNumber(poNumber: string): Promise<void> {
    await this.poNumberInput.fill(poNumber);
    await this.search();
  }
}
