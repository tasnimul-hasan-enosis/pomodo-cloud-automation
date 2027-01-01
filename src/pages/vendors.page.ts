import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { glyphName } from '../components/sidebar-menu.component';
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

  readonly codeInput: Locator;
  readonly nameInput: Locator;
  /** A number input although account numbers hold letters. */
  readonly accountNumberInput: Locator;
  readonly activeSelect: Locator;
  readonly addLink: Locator;
  readonly clearFilterButton: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, { title: 'Vendors', heading: 'Vendors', gridRequest: '/Inventory/VendorsData' });
    this.codeInput = page.getByRole('textbox', { name: 'Code', exact: true });
    this.accountNumberInput = page.getByRole('spinbutton', { name: 'Account #' });
    this.activeSelect = page.getByRole('combobox', { name: 'Active?' });
    this.addLink = page.getByRole('link', { name: glyphName('Add') });
    this.clearFilterButton = page.getByRole('button', { name: glyphName('Clear Filter') });
    this.nameInput = page.getByRole('textbox', { name: 'Name', exact: true });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Account Number/ }) }),
      oneOfTexts(VendorsPage.NO_MATCH, VendorsPage.NONE_YET),
    );
  }

  /** Clicks Add, which opens `/Inventory/Vendor/0`. */
  async openAddForm(): Promise<void> {
    await this.addLink.click();
    await expect(this.page).toHaveURL((url) => url.pathname === '/Inventory/Vendor/0', {
      timeout: 30_000,
    });
  }

  async selectActive(label: 'Active' | 'Inactive' | 'Both'): Promise<void> {
    await this.activeSelect.selectOption({ label });
  }

  async clearFilter(): Promise<void> {
    await this.clearFilterButton.click();
  }

  /** Record IDs of every vendor (active or not) with exactly this name. */
  async findVendorIds(name: string): Promise<number[]> {
    await this.goto();
    await this.selectActive('Both');
    await this.nameInput.fill(name);
    return this.findRecordIds(this.grid, name);
  }

  async searchByName(name: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.search();
  }
}
