import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage, submitForResult, type ServiceResult } from './base.page';
import { TOGGLE_OFF, switchActiveOff } from './product-edit.page';

/**
 * Vendor form: `/Inventory/Vendor/0` (Add) and `/Inventory/Vendor/<id>` (record), title "Vendor". Tests save only
 * `QA-AUTO-` vendors at Cake & Wedding Cottage; vendors cannot be deleted, so cleanup is `deactivate()`.
 * Locators: qa/exploration/inventory.locators.md → "Vendor" (2027-01-01).
 */
export class VendorEditPage extends BasePage {
  static readonly TITLE = 'Vendor';
  static readonly SAVE_REQUEST = '/Inventory/SaveVendorData';

  readonly path = '/Inventory/Vendor/0';

  /** h3 "Vendor:" on the Add form, "Vendor: <name>" on a record. */
  readonly heading: Locator;
  readonly nameInput: Locator;
  readonly codeInput: Locator;
  readonly activeToggle: Locator;
  readonly saveAction: Locator;
  readonly saveAndContinueAction: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: /^Vendor:/, level: 3 });
    this.nameInput = page.getByRole('textbox', { name: 'Vendor Name' });
    this.codeInput = page.getByRole('textbox', { name: 'Vendor Code' });
    // CSS `a` justified: Active, Save and Save & Continue are `<a>` without href, so they have no role, and the hint
    // text repeats the same words (inventory.locators.md → "Vendor").
    // eslint-disable-next-line playwright/no-raw-locators
    const actions = page.getByRole('tabpanel').locator('a');
    this.activeToggle = actions.filter({ hasText: /^\W*Active$/ });
    this.saveAction = actions.filter({ hasText: /^Save$/ });
    this.saveAndContinueAction = actions.filter({ hasText: /^Save & Continue$/ });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(VendorEditPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible({ timeout: 30_000 });
    await this.waitForIdle();
  }

  async fill(name: string, code: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.codeInput.fill(code);
  }

  /** Clicks Save; null when the form sent no save request. A successful save returns to the Vendors list. */
  async save(): Promise<ServiceResult | null> {
    return submitForResult(this.page, VendorEditPage.SAVE_REQUEST, () => this.saveAction.click());
  }

  private async openVendor(id: number, name: string): Promise<void> {
    await this.page.goto(`/Inventory/Vendor/${id}`);
    await this.expectLoaded();
    await expect(this.nameInput).toHaveValue(name, { timeout: 30_000 });
  }

  /** Cleanup: opens a record, switches Active off, saves, and checks the stored state on a fresh load. */
  async deactivate(id: number, name: string): Promise<void> {
    await this.openVendor(id, name);
    await switchActiveOff(this.activeToggle);
    const result = await submitForResult(this.page, VendorEditPage.SAVE_REQUEST, () =>
      this.saveAndContinueAction.click(),
    );
    expect(result?.success, `deactivate ${name}: ${result?.message ?? 'not sent'}`).toBe(true);
    await this.waitForIdle();
    await this.openVendor(id, name);
    await expect(this.activeToggle).toHaveClass(TOGGLE_OFF);
  }
}
