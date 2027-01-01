import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage, submitForResult, type ServiceResult } from './base.page';

/** Values of the Add Product form (Department and Category are required). */
export interface NewProduct {
  itemCode: string;
  description: string;
  department: string;
  category: string;
}

/**
 * Product form: `/Inventory/Product/0` (Add) and `/Inventory/Product/<id>` (record), title "Product". Tests save only
 * `QA-AUTO-` products at Cake & Wedding Cottage; products cannot be deleted, so cleanup is `deactivate()`.
 * Locators: qa/exploration/inventory.locators.md → "Product record by ID (2026-12-29)" and "Add Product" (2027-01-01);
 * Pricing tab: qa/exploration/product-catalogue.locators.md.
 */
export class ProductEditPage extends BasePage {
  static readonly TITLE = 'Product';
  static readonly REQUEST_TIMEOUT = 60_000;
  static readonly SAVE_REQUEST = '/Inventory/SaveProductData';
  /** Sent by the first click on the Pricing tab (CD-19, Q-INV-034). */
  static readonly VOLUME_DISCOUNT_REQUEST = '/Inventory/ApplyVolumeDiscountToPriceLevel';
  /** Observed baseline at CWC (Q-INV-002); the wording may change with PM row 93. */
  static readonly MESSAGES = {
    itemCodeRequired: 'Product Item Code required.',
    itemCodeInUse:
      'This item code is already in use by another product. Please enter a unique item code.',
    inputNotValid: 'Input is not valid',
  } as const;

  /** Base route; records are opened with `openProduct(id)`. */
  readonly path = '/Inventory/Product';

  /** h2 "Item: <code> | <description> | (<package>:<qty>)"; without a record "Item: | | (:1)". */
  readonly recordHeading: Locator;
  readonly itemCodeInput: Locator;
  readonly descriptionInput: Locator;
  readonly extendedDescriptionInput: Locator;
  readonly notFoundToast: Locator;
  readonly departmentSelect: Locator;
  /** Accessible name is polluted: "Category Tax Group". */
  readonly categorySelect: Locator;
  readonly activeToggle: Locator;
  readonly saveAction: Locator;
  readonly saveAndContinueAction: Locator;
  readonly cancelAction: Locator;
  // Pricing tab
  readonly pricingTab: Locator;
  readonly changeAutomaticDiscountButton: Locator;
  readonly removeAutomaticDiscountButton: Locator;
  /** An `<a class="btn">` without href, so it has no button role. */
  readonly editMarkupSettingsAction: Locator;
  readonly productSpecificMarkupCheckbox: Locator;
  readonly applyDiscountsToPriceLevelsButton: Locator;
  readonly addVolumeDiscountButton: Locator;

  constructor(page: Page) {
    super(page);
    this.recordHeading = page.getByRole('heading', { name: /^Item:/, level: 2 });
    this.itemCodeInput = page.getByRole('textbox', { name: 'Item Code*', exact: true });
    this.descriptionInput = page.getByRole('textbox', { name: 'Item Description', exact: true });
    this.extendedDescriptionInput = page.getByRole('textbox', {
      name: 'Extended Description',
      exact: true,
    });
    this.departmentSelect = page.getByRole('combobox', { name: 'Department', exact: true });
    this.categorySelect = page.getByRole('combobox', { name: /^Category/ });
    const panel = page.getByRole('tabpanel');
    this.activeToggle = panel.getByRole('button', { name: /Active$/ });
    // CSS `a` justified: Save / Save & Continue / Cancel are `<a>` without href (no role) and the hint text repeats
    // the same words (inventory.locators.md → "Add Product").
    // eslint-disable-next-line playwright/no-raw-locators
    const actions = panel.locator('a');
    this.saveAction = actions.filter({ hasText: /^Save$/ });
    this.saveAndContinueAction = actions.filter({ hasText: /^Save & Continue$/ });
    this.cancelAction = actions.filter({ hasText: /^Cancel$/ });
    this.pricingTab = page.getByRole('tab', { name: 'Pricing', exact: true });
    this.changeAutomaticDiscountButton = panel.getByRole('button', {
      name: 'Change Automatic Discount',
    });
    this.removeAutomaticDiscountButton = panel.getByRole('button', {
      name: 'Remove Automatic Discount',
    });
    this.editMarkupSettingsAction = panel.getByText('Edit Markup Settings', { exact: true });
    this.productSpecificMarkupCheckbox = panel.getByRole('checkbox', {
      name: 'Use Product Specific Markup',
    });
    this.applyDiscountsToPriceLevelsButton = panel.getByRole('button', {
      name: 'Apply Discounts to Price Levels',
    });
    this.addVolumeDiscountButton = panel.getByRole('button', { name: 'Add Volume Discount' });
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

  /** Waits until the Add form can be filled (the Department options arrive late). */
  async expectAddFormReady(): Promise<void> {
    await expect(this.page).toHaveTitle(ProductEditPage.TITLE, { timeout: 30_000 });
    await expect(this.itemCodeInput).toBeVisible({ timeout: 30_000 });
    await expect(this.departmentSelect.getByRole('option').nth(1)).toBeAttached({
      timeout: 30_000,
    });
    await this.waitForIdle();
  }

  /**
   * Answers the request the Pricing tab sends on opening (CD-19, Q-INV-034) with a success, so it never reaches the
   * server. Call before `openPricingTab()`. The returned array grows with every request answered here.
   */
  async stubVolumeDiscountSave(): Promise<string[]> {
    const answered: string[] = [];
    await this.page.route(
      (url) => url.pathname === ProductEditPage.VOLUME_DISCOUNT_REQUEST,
      async (route) => {
        answered.push(route.request().method());
        await route.fulfill({ status: 200, json: { Success: true } });
      },
    );
    return answered;
  }

  /** Opens the Pricing tab of a record. Call `stubVolumeDiscountSave()` first: opening it sends a save request. */
  async openPricingTab(): Promise<void> {
    await this.waitForIdle();
    await this.pricingTab.click();
    await expect(this.changeAutomaticDiscountButton).toBeVisible({ timeout: 30_000 });
  }

  async fillNewProduct(product: NewProduct): Promise<void> {
    await this.itemCodeInput.fill(product.itemCode);
    await this.descriptionInput.fill(product.description);
    await this.departmentSelect.selectOption({ label: product.department });
    await this.categorySelect.selectOption({ label: product.category });
  }

  /** Clicks Save; null when the form sent no save request. A successful save returns to the Products list. */
  async save(): Promise<ServiceResult | null> {
    return submitForResult(this.page, ProductEditPage.SAVE_REQUEST, () => this.saveAction.click());
  }

  async cancel(): Promise<void> {
    await this.cancelAction.click();
  }

  /** Toast with this text. */
  toastMessage(text: string): Locator {
    return this.page.getByRole('alert').getByText(text);
  }

  /** Cleanup: opens a record, switches Active off, saves, and checks the stored state on a fresh load. */
  async deactivate(id: number, itemCode: string): Promise<void> {
    await this.openProduct(id);
    await expect(this.itemCodeInput).toHaveValue(itemCode, { timeout: 30_000 });
    await this.waitForIdle();
    await switchActiveOff(this.activeToggle);
    const result = await submitForResult(this.page, ProductEditPage.SAVE_REQUEST, () =>
      this.saveAndContinueAction.click(),
    );
    expect(result?.success, `deactivate ${itemCode}: ${result?.message ?? 'not sent'}`).toBe(true);
    await this.waitForIdle();
    await this.openProduct(id);
    await expect(this.itemCodeInput).toHaveValue(itemCode, { timeout: 30_000 });
    await expect(this.activeToggle).toHaveClass(TOGGLE_OFF);
  }
}

/** Class of an Active toggle that is off (no aria-pressed; inventory.locators.md → "Add Product"). */
export const TOGGLE_OFF = /\btoggle-inactive\b/;

/** Switches a Product / Vendor Active toggle off (stored only after a save). */
export async function switchActiveOff(toggle: Locator): Promise<void> {
  const classes = (await toggle.getAttribute('class')) ?? '';
  if (!TOGGLE_OFF.test(classes)) await toggle.click();
  await expect(toggle).toHaveClass(TOGGLE_OFF);
}
