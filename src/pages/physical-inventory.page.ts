import { type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Inventory → Physical Inventory (`/Inventory/PhysicalInventories`, CWC / sub-retailers; not activated for HQ):
 * filters and the physical-inventory grid (GRID-INV-11), loaded on page open
 * (`POST /Inventory/GetPhysicalInventories`). Add / Edit / Commit / Export are never clicked.
 *
 * Locators: qa/exploration/inventory.locators.md → "Physical Inventory".
 */
export class PhysicalInventoryPage extends InventoryModulePage {
  static readonly NONE_YET = 'There are no physical inventory in the system yet.';

  readonly path = '/Inventory/PhysicalInventories';

  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Physical Inventory',
      heading: 'Physical Inventory',
      gridRequest: '/Inventory/GetPhysicalInventories',
    });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Physical Inventory #/ }) }),
      PhysicalInventoryPage.NONE_YET,
    );
  }
}
