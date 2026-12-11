import { type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';

/**
 * Inventory → Vendors (`/Inventory/Vendors`, CWC only): filters and the Vendor Search grid (GRID-INV-07), loaded
 * on page open (`POST /Inventory/VendorsData`); columns follow the saved Vendors Grid Options.
 *
 * Locators: qa/exploration/inventory.locators.md → "Vendors".
 */
export class VendorsPage extends InventoryModulePage {
  static readonly NO_MATCH = 'There are no vendors matching your search.';
  static readonly NONE_YET = 'There are no vendors in the system yet.';

  readonly path = '/Inventory/Vendors';

  readonly nameInput: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, { title: 'Vendors', heading: 'Vendors', gridRequest: '/Inventory/VendorsData' });
    this.nameInput = page.getByRole('textbox', { name: 'Name', exact: true });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Account Number/ }) }),
      oneOfTexts(VendorsPage.NO_MATCH, VendorsPage.NONE_YET),
    );
  }

  async searchByName(name: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.search();
  }
}
