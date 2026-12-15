import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Pomodo Virtual Credit Card Terminal (`/VirtualTerminal/ProcessCCTransaction`), reached through the
 * CWC **Orders** dropdown. The page starts on the invoice step (05-HOME-VTM-01). **Process** and **Close**
 * are never clicked (real payment gateway). Locators: qa/exploration/virtual-terminal.locators.md.
 */
export class VirtualTerminalPage extends BasePage {
  static readonly TITLE = 'Pomodo Virtual Credit Card Terminal';
  readonly path = '/VirtualTerminal/ProcessCCTransaction';

  /** Role locator on purpose: a hidden h3 with the same text precedes it in the DOM. */
  readonly heading: Locator;
  readonly transactionInformation: Locator;
  readonly transactionType: Locator;
  readonly saleOption: Locator;
  readonly dollarAmount: Locator;
  readonly otherChargeRate: Locator;
  /**
   * Display-row label "Other Charge". `.last()`: the first visible match is the `CustomChargeName` span
   * inside the "Other Charge Rate (%)" label (verified 2026-12-15, virtual-terminal.locators.md).
   */
  readonly otherChargeLabel: Locator;
  readonly totalAmountLabel: Locator;
  /** The two read-only display values (Other Charge, Total Amount), both `$0.00` on load. */
  readonly zeroDisplayValues: Locator;
  readonly processButton: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: VirtualTerminalPage.TITLE, level: 3 });
    this.transactionInformation = page.getByRole('group', { name: 'Transaction Information' });
    this.transactionType = this.transactionInformation.getByRole('combobox', {
      name: '* Transaction Type',
    });
    this.saleOption = this.transactionType.getByRole('option', { name: 'Sale' });
    this.dollarAmount = this.transactionInformation.getByRole('spinbutton', {
      name: '* Dollar Amount',
    });
    this.otherChargeRate = this.transactionInformation.getByRole('spinbutton', {
      name: 'Other Charge Rate (%)',
    });
    this.otherChargeLabel = this.transactionInformation
      .getByText('Other Charge', { exact: true })
      .last();
    this.totalAmountLabel = this.transactionInformation.getByText('Total Amount', { exact: true });
    this.zeroDisplayValues = this.transactionInformation.getByText('$0.00', { exact: true });
    this.processButton = page.getByRole('button', { name: 'Process' });
    this.closeButton = page.getByRole('button', { name: 'Close' });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/VirtualTerminal\/ProcessCCTransaction/, {
      timeout: 30_000,
    });
    await expect(this.page).toHaveTitle(VirtualTerminalPage.TITLE);
    await expect(this.heading).toBeVisible();
  }

  /** Picks a Transaction Type (client-side state only; never submits). */
  async selectTransactionType(label: string): Promise<void> {
    await this.transactionType.selectOption({ label });
  }
}
