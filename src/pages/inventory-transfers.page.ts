import { type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Inventory → Inventory Transfer In/Out (`/Inventory/AllTransfers`, heading "Inventory Transfers"): filters and
 * the transfers grid (GRID-INV-05), loaded on page open (`POST /Inventory/TransfersData`). CWC has no transfers;
 * Distribu-HQ has 4 (all "Out To Evolve" on 2026-12-11).
 *
 * Locators: qa/exploration/inventory.locators.md → "Inventory Transfers" and "Inventory Transfers (HQ …)".
 */
export class InventoryTransfersPage extends InventoryModulePage {
  static readonly NONE_YET = 'There are no transfers in the system yet.';

  readonly path = '/Inventory/AllTransfers';

  readonly itemCodeInput: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Inventory Transfers',
      heading: 'Inventory Transfers',
      gridRequest: '/Inventory/TransfersData',
    });
    // `exact`: "Item Description" sits next to it.
    this.itemCodeInput = page.getByRole('textbox', { name: 'Item Code', exact: true });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Transferring To/From' }) }),
      InventoryTransfersPage.NONE_YET,
    );
  }

  async searchByItemCode(itemCode: string): Promise<void> {
    await this.itemCodeInput.fill(itemCode);
    await this.search();
  }
}
