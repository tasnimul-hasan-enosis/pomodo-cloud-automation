import { type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { glyphName } from '../components/sidebar-menu.component';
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
  readonly codeInput: Locator;
  readonly activeSelect: Locator;
  readonly addLink: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Manufacturers',
      heading: 'Manufacturers',
      gridRequest: '/Inventory/ManufacturersData',
    });
    this.nameInput = page.getByRole('textbox', { name: 'Name', exact: true });
    this.codeInput = page.getByRole('textbox', { name: 'Code', exact: true });
    this.activeSelect = page.getByRole('combobox', { name: 'Active?' });
    this.addLink = page.getByRole('link', { name: glyphName('Add') });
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

  async searchByCode(code: string): Promise<void> {
    await this.codeInput.fill(code);
    await this.search();
  }

  async searchByActive(active: 'Active' | 'Inactive' | 'Both'): Promise<void> {
    await this.activeSelect.selectOption({ label: active });
    await this.search();
  }

  /** Label of the option currently selected in Active?. */
  async selectedActive(): Promise<string> {
    return this.activeSelect.evaluate(
      (select) => (select as HTMLSelectElement).selectedOptions[0]?.textContent?.trim() ?? '',
    );
  }
}
