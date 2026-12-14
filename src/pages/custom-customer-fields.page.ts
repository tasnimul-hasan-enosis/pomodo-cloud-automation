import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage } from './base.page';

/**
 * Configuration → Customer Control → Custom Fields for Customer (`/Configuration/CustomCustomerFields`, document
 * title "Configuration", h3 "Custom Fields for Customer", GRID-CFG-05). No filters and no Search button; the grid
 * loads on open. Read-only: Add Field is never clicked.
 *
 * Locators: qa/exploration/customers.locators.md → "Customer-related Configuration grids", "Automation-stage verification".
 */
export class CustomCustomerFieldsPage extends BasePage {
  static readonly TITLE = 'Configuration';
  static readonly NONE_YET = 'There are no custom fields yet.';
  readonly path = '/Configuration/CustomCustomerFields';

  readonly heading: Locator;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Custom Fields for Customer', level: 3 });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'FieldType' }) }),
      CustomCustomerFieldsPage.NONE_YET,
    );
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(CustomCustomerFieldsPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
