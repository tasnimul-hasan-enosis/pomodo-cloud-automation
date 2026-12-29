import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Product record (`/Inventory/Product/<id>`, title "Product"). Opened read-only by the tests: never save here.
 * Locators: qa/exploration/inventory.locators.md → "Product record by ID (2026-12-29)".
 */
export class ProductEditPage extends BasePage {
  static readonly TITLE = 'Product';
  static readonly REQUEST_TIMEOUT = 60_000;

  /** Base route; records are opened with `openProduct(id)`. */
  readonly path = '/Inventory/Product';

  /** h2 "Item: <code> | <description> | (<package>:<qty>)"; without a record "Item: | | (:1)". */
  readonly recordHeading: Locator;
  readonly itemCodeInput: Locator;
  readonly descriptionInput: Locator;
  readonly extendedDescriptionInput: Locator;
  readonly notFoundToast: Locator;

  constructor(page: Page) {
    super(page);
    this.recordHeading = page.getByRole('heading', { name: /^Item:/, level: 2 });
    this.itemCodeInput = page.getByRole('textbox', { name: 'Item Code*', exact: true });
    this.descriptionInput = page.getByRole('textbox', { name: 'Item Description', exact: true });
    this.extendedDescriptionInput = page.getByRole('textbox', {
      name: 'Extended Description',
      exact: true,
    });
    this.notFoundToast = page.getByRole('alert').getByText('Failed to find product by ID');
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(ProductEditPage.TITLE, { timeout: 30_000 });
    await expect(this.recordHeading).toBeVisible({ timeout: 30_000 });
  }

  /**
   * Opens a product by ID and waits until its data request has been answered. Does not wait for the loading overlay:
   * it stays forever when the ID has no record for the company, so callers wait for a value or `notFoundToast`.
   */
  async openProduct(id: number): Promise<void> {
    const answer = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === `/Inventory/ProductData/${id}`,
      { timeout: ProductEditPage.REQUEST_TIMEOUT },
    );
    await this.page.goto(`${this.path}/${id}`);
    await (await answer).finished();
    await this.expectLoaded();
  }
}
