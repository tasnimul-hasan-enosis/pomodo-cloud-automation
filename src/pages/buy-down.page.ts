import { type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { glyphName } from '../components/sidebar-menu.component';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';
import { ProductsPage } from './products.page';

/**
 * Inventory → Buy Down/Price Changes (`/Inventory/BuyDown`): Bulk Edit panel, filters and the Product Search
 * grid (GRID-INV-06), empty until Search (`POST /Inventory/GetBuyDownProductsData`). Nothing is created or removed.
 *
 * Locators: qa/exploration/inventory.locators.md → "Buy Down/Price Changes".
 */
export class BuyDownPage extends InventoryModulePage {
  readonly path = '/Inventory/BuyDown';

  /** Toggle button, off by default. */
  readonly onlyCurrentBuyDownsToggle: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page, {
      title: 'Buy Down/Price Changes',
      heading: 'Buy Down/Price Changes',
      gridRequest: '/Inventory/GetBuyDownProductsData',
    });
    this.onlyCurrentBuyDownsToggle = page.getByRole('button', {
      name: glyphName('Only Show Current Buy Downs'),
    });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: /^Saved Base Price/ }) }),
      oneOfTexts(ProductsPage.BEFORE_SEARCH, ProductsPage.NO_MATCH),
    );
  }

  /** Turns on "Only Show Current Buy Downs" and searches. */
  async searchCurrentBuyDowns(): Promise<void> {
    await this.onlyCurrentBuyDownsToggle.click();
    await this.search();
  }
}
