import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Report & Receipt Control → Receipt Control (`/Configuration/Receipts`).
 * Read-only: no setting is clicked. Locators: qa/exploration/product-catalogue.locators.md.
 */
export class ReceiptControlPage extends BasePage {
  static readonly TITLE = 'Receipt Control';
  readonly path = '/Configuration/Receipts';

  readonly heading: Locator;
  readonly ordersTab: Locator;
  // Orders tab
  readonly lineItemDiscountNameToggle: Locator;
  readonly lineItemDollarAmountsToggle: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Receipt Control', level: 3 });
    this.ordersTab = page.getByRole('tab', { name: 'Orders', exact: true });
    this.lineItemDiscountNameToggle = page.getByRole('button', {
      name: 'Print the Line-item Discount Name on Receipts',
    });
    this.lineItemDollarAmountsToggle = page.getByRole('button', {
      name: 'Print Line-item Dollar Amounts on Receipts',
    });
  }

  async openOrdersTab(): Promise<void> {
    await this.waitForIdle();
    await this.ordersTab.click();
    await expect(this.ordersTab).toHaveAttribute('aria-expanded', 'true');
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(ReceiptControlPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
