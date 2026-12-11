import { type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage } from './inventory-module.page';

/**
 * Inventory → Manufacturers (`/Inventory/Manufacturers`, HQ only): filters and the Manufacturer Search grid
 * (GRID-INV-12), loaded on page open (`POST /Inventory/ManufacturersData`). Not activated for CWC.
 *
 * Locators: qa/exploration/inventory.locators.md → "Manufacturers (… HQ)".
 */
export class ManufacturersPage extends InventoryModulePage {
  static readonly NO_MATCH = 'There are no Manufacturers matching your search.';

  readonly path = '/Inventory/Manufacturers';

  readonly nameInput: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Manufacturers',
      heading: 'Manufacturers',
      gridRequest: '/Inventory/ManufacturersData',
    });
    this.nameInput = page.getByRole('textbox', { name: 'Name', exact: true });
    this.grid = new DataGridComponent(
      page,
      page.getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Code/ }) }),
      ManufacturersPage.NO_MATCH,
    );
  }

  async searchByName(name: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.search();
  }
}
