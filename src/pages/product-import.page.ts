import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Tech Control → Product Import (`/Configuration/ProductImport`). Read-only use: no
 * import is ever started. Locators: qa/exploration/configuration.locators.md → "Product Import".
 *
 * First Pass / Second Pass / Import Local File are located page-wide (their names are unique) so the
 * same locators prove their absence on the denied page of a non-tech user.
 */
export class ProductImportPage extends BasePage {
  static readonly TITLE = 'Product Import';
  readonly path = '/Configuration/ProductImport';

  readonly heading: Locator;
  readonly firstPassButton: Locator;
  readonly secondPassButton: Locator;
  readonly updateDepartmentsButton: Locator;
  readonly updateWeightedAvgCostButton: Locator;
  readonly importLocalFileButton: Locator;
  /** "Cancel" of the file-upload group is a generic without a button role. */
  readonly cancelAction: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Product Import', level: 3 });
    this.firstPassButton = page.getByRole('button', { name: 'First Pass' });
    this.secondPassButton = page.getByRole('button', { name: 'Second Pass' });
    const existingProducts = page.getByRole('group', { name: 'Existing Product Options' });
    this.updateDepartmentsButton = existingProducts.getByRole('button', {
      name: 'Update Departments & Categories',
    });
    this.updateWeightedAvgCostButton = existingProducts.getByRole('button', {
      name: 'Update Weighted Avg. Cost',
    });
    this.importLocalFileButton = page.getByRole('button', { name: 'Import Local File' });
    this.cancelAction = page
      .getByRole('group', { name: 'Microsoft Excel File Upload' })
      .getByText('Cancel', { exact: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(ProductImportPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
