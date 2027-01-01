import { expect, type Locator, type Page } from '@playwright/test';
import { cleanText } from '../components/data-grid.component';
import { SelectCustomerDialogComponent } from '../components/select-customer-dialog.component';
import { BasePage, escapeRegExp } from './base.page';

/** Values typed into "Quick add New Products". */
export interface QuickAddItem {
  itemCode: string;
  quantity: number;
  price: number;
}

export type OrderField =
  'Order Type' | 'Order Number' | 'Account Number' | 'Reference Number' | 'Customer Name';

/** Parses `$1,234.50`, `-$5.00` and `($5.00)`. */
export function parseMoney(text: string): number {
  const digits = Number(text.replace(/[^\d.]/g, ''));
  if (!/\d/.test(text) || Number.isNaN(digits)) throw new Error(`Not an amount: "${text}"`);
  return /^\s*\(|-/.test(text) ? -digits : digits;
}

/**
 * Order editor (`/Orders/Edit/<id>`, title "Modify Order"). An order exists as soon as **New Order** is clicked
 * (`HomePage.startNewOrder()`), and every quick-added line is saved at once, so callers must delete what they create.
 *
 * Locators: qa/exploration/orders.locators.md → "Order editor" and "Automation-stage verification 2026-12-29".
 */
export class OrderEditPage extends BasePage {
  static readonly TITLE = 'Modify Order';
  static readonly RECORD_PATH = /\/Orders\/Edit\/(\d+)$/;
  static readonly EMPTY_MESSAGE = 'There are no products on this order.';
  static readonly ITEM_ADDED = 'Successfully added item';
  static readonly DELETE_QUESTION = 'Are you sure you want to delete this order?';
  static readonly REQUEST_TIMEOUT = 60_000;

  /** Base route; records are opened with `openOrder(id)`. */
  readonly path = '/Orders/Edit';

  readonly setCustomerButton: Locator;
  readonly customerDialog: SelectCustomerDialogComponent;
  readonly linesTable: Locator;
  readonly emptyLinesMessage: Locator;
  readonly quantityInput: Locator;
  readonly priceInput: Locator;
  readonly itemCodeInput: Locator;
  readonly totalsGroup: Locator;
  readonly shippingInput: Locator;
  readonly saveAndContinueButton: Locator;
  readonly deleteButton: Locator;
  readonly confirmDeleteButton: Locator;
  readonly alerts: Locator;
  /** Quote actions. Never click Convert to Order: it converts at once, without a confirmation. */
  readonly convertToOrderButton: Locator;
  readonly printButton: Locator;
  readonly emailButton: Locator;
  /** "Email Report"; opened client-side. Never click its Send. */
  readonly emailDialog: Locator;
  readonly emailSubject: Locator;
  readonly emailMessage: Locator;
  readonly emailAttachment: Locator;
  readonly emailCancel: Locator;
  /** Lines of the return editor, which has "Qty Returned" instead of the order columns. */
  readonly returnLinesTable: Locator;
  readonly emptyReturnLinesMessage: Locator;
  /** Quick add of the return editor. Never press Enter there: the line is saved at once. */
  readonly quantityReturnedInput: Locator;

  constructor(page: Page) {
    super(page);
    this.setCustomerButton = page.getByRole('button', { name: 'Set Customer', exact: true });
    this.customerDialog = new SelectCustomerDialogComponent(page);
    this.linesTable = page
      .getByRole('table')
      .filter({ has: page.getByRole('columnheader', { name: /^Qty Ordered/ }) });
    this.emptyLinesMessage = this.linesTable.getByText(OrderEditPage.EMPTY_MESSAGE);
    this.quantityInput = this.linesTable.getByRole('spinbutton', { name: 'Quantity Ordered' });
    this.priceInput = this.linesTable.getByRole('spinbutton', { name: 'Price' });
    this.itemCodeInput = this.linesTable.getByRole('textbox', { name: 'Item Code' });
    this.totalsGroup = page
      .getByRole('group')
      .filter({ has: page.getByText('Subtotal', { exact: true }) });
    // No accessible name; the only spinbutton of the totals block.
    this.shippingInput = this.totalsGroup.getByRole('spinbutton');
    this.saveAndContinueButton = page.getByRole('button', { name: 'Save & Continue', exact: true });
    this.deleteButton = page.getByRole('button', { name: 'Delete', exact: true });
    // The confirmation keeps aria-hidden="true" while it is shown.
    this.confirmDeleteButton = page
      .getByRole('dialog', { includeHidden: true })
      .filter({ hasText: OrderEditPage.DELETE_QUESTION })
      .getByRole('button', { name: 'YES', includeHidden: true });
    this.alerts = page.getByRole('alert');
    this.convertToOrderButton = page.getByRole('button', { name: 'Convert to Order', exact: true });
    this.printButton = page.getByRole('button', { name: 'Print', exact: true });
    this.emailButton = page.getByRole('button', { name: /Email$/ });
    this.emailDialog = page
      .getByRole('dialog', { includeHidden: true })
      .filter({ hasText: 'Attachment File:' });
    this.emailSubject = this.emailDialog.getByRole('textbox', {
      name: 'Subject',
      includeHidden: true,
    });
    this.emailMessage = this.emailDialog.getByRole('textbox', {
      name: 'Message',
      includeHidden: true,
    });
    this.emailAttachment = this.emailDialog.getByText(/Attachment File:/);
    this.emailCancel = this.emailDialog.getByText('Cancel', { exact: true });
    this.returnLinesTable = page
      .getByRole('table')
      .filter({ has: page.getByRole('columnheader', { name: /^Qty Returned/ }) });
    this.emptyReturnLinesMessage = this.returnLinesTable.getByText(OrderEditPage.EMPTY_MESSAGE);
    this.quantityReturnedInput = this.returnLinesTable.getByRole('spinbutton', {
      name: 'Quantity Returned',
    });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(OrderEditPage.TITLE, { timeout: 30_000 });
    await this.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
  }

  /** Opens an order by ID and waits until its lines have been requested. */
  async openOrder(id: number): Promise<void> {
    await this.loadLines(id, () => this.page.goto(`${this.path}/${id}`));
  }

  /** Opens the "Email Report" dialog and waits until it is filled in. Nothing is sent. */
  async openEmail(): Promise<void> {
    await this.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
    await this.emailButton.click({ timeout: OrderEditPage.REQUEST_TIMEOUT });
    await expect(this.emailSubject).toHaveValue(/\S/);
  }

  /** Opens a return order, which has its own route. */
  // Route and Delete button seen live with an unknown ID (orders.locators.md → "Returns"); no real return has been opened.
  async openReturn(id: number): Promise<void> {
    await this.page.goto(`/Orders/Return/${id}`);
    await expect(this.deleteButton).toBeVisible({ timeout: OrderEditPage.REQUEST_TIMEOUT });
    await this.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
  }

  /**
   * Opens the return route and waits until the lines have been requested. Read-only; also works for an ID that does not
   * exist. A record of another type is sent on to `/Orders/Edit/<id>`.
   */
  async visitReturn(id: number): Promise<void> {
    await this.loadLines(id, () => this.page.goto(`/Orders/Return/${id}`));
  }

  /** Header textbox of the return editor, which has no tab panel around its header. */
  returnField(label: OrderField): Locator {
    // CSS justified: as in `labelledGroup`, the Bootstrap wrapper is all that ties a label to its textbox. The
    // editor's hidden dialogs repeat some labels, hence the visibility filter.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.page
      .locator('.form-group')
      .filter({ has: this.page.getByText(new RegExp(`^\\s*${escapeRegExp(label)}\\s*$`)) })
      .filter({ visible: true })
      .getByRole('textbox');
  }

  /** Column names of the return lines, without the two unnamed columns. */
  async returnColumnNames(): Promise<string[]> {
    const headers = await this.returnLinesTable.getByRole('columnheader').allInnerTexts();
    return headers.map(cleanText).filter((name) => name !== '');
  }

  /** Reloads the saved order (an unsaved change is dropped). */
  async reloadOrder(): Promise<void> {
    await this.loadLines(this.orderId(), () => this.page.reload());
  }

  private async loadLines(id: number, navigate: () => Promise<unknown>): Promise<void> {
    const lines = this.waitForPost(`/Orders/GetOrderProducts/${id}`);
    await navigate();
    await lines;
    await this.expectLoaded();
  }

  private async waitForPost(path: string): Promise<void> {
    const response = await this.page.waitForResponse(
      (r) => r.request().method() === 'POST' && new URL(r.url()).pathname === path,
      { timeout: OrderEditPage.REQUEST_TIMEOUT },
    );
    await response.finished();
  }

  /** ID in the address (`/Orders/Edit/<id>`). */
  orderId(): number {
    const match = OrderEditPage.RECORD_PATH.exec(new URL(this.page.url()).pathname);
    if (!match) throw new Error(`Not an order address: ${this.page.url()}`);
    return Number(match[1]);
  }

  /** Textbox of the order header, found through its label. */
  field(label: OrderField): Locator {
    return this.labelledGroup(this.page.getByRole('tabpanel'), label).getByRole('textbox');
  }

  private labelledGroup(scope: Locator, label: string): Locator {
    // CSS justified: the labels are not linked to their controls (or share one id), so the Bootstrap wrapper is the
    // only container that ties them together (orders.locators.md → "Automation-stage verification 2026-12-29").
    // eslint-disable-next-line playwright/no-raw-locators
    return scope.locator('.form-group').filter({
      has: this.page.getByText(new RegExp(`^\\s*${escapeRegExp(label)}\\s*$`)),
    });
  }

  // ---- Customer --------------------------------------------------------------------------------

  /** Set Customer → searches the dialog by name (the dialog stays open). */
  async searchCustomer(name: string): Promise<void> {
    await this.waitForIdle();
    await this.setCustomerButton.click();
    await this.customerDialog.expectVisible();
    await this.customerDialog.searchByName(name);
  }

  /** Sets the order's customer; the app saves the order right away. */
  async setCustomer(name: string, account: string): Promise<void> {
    await this.searchCustomer(name);
    const saved = this.waitForPost('/Orders/SaveOrder');
    await this.customerDialog.pick(account);
    await saved;
    await expect(this.field('Account Number')).toHaveValue(account, { timeout: 30_000 });
    await this.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
  }

  // ---- Lines -----------------------------------------------------------------------------------

  /** Order line with this exact item code. */
  line(itemCode: string): Locator {
    return this.linesTable
      .getByRole('row')
      .filter({ has: this.page.getByRole('cell', { name: itemCode, exact: true }) });
  }

  /** Text of one column of an order line. */
  async lineValue(itemCode: string, column: string): Promise<string> {
    const headers = await this.linesTable.getByRole('columnheader').allInnerTexts();
    const index = headers.map(cleanText).indexOf(column);
    if (index < 0) throw new Error(`Column "${column}" not found: ${headers.join(' | ')}`);
    const cells = await this.line(itemCode).getByRole('cell').allInnerTexts();
    return cleanText(cells[index] ?? '');
  }

  /** Qty Ordered of a saved line; null when the order has no line for the item. */
  async savedQuantity(itemCode: string): Promise<number | null> {
    await expect(this.line(itemCode).or(this.emptyLinesMessage)).toBeVisible({ timeout: 30_000 });
    if ((await this.line(itemCode).count()) === 0) return null;
    return Number(await this.lineValue(itemCode, 'Qty Ordered'));
  }

  /**
   * Quick-adds an item and returns the message the app answers with. Does not assume that the item is accepted;
   * use `addItem()` when it must be.
   */
  async submitQuickAdd(item: QuickAddItem): Promise<string> {
    await this.waitForIdle();
    await expect(this.alerts, 'no earlier message left').toHaveCount(0, { timeout: 30_000 });
    await this.quantityInput.fill(String(item.quantity));
    await this.priceInput.fill(String(item.price));
    await this.itemCodeInput.fill(item.itemCode);
    // The keypress handler can hold the page while the slow server answers.
    await this.itemCodeInput.press('Enter', { timeout: OrderEditPage.REQUEST_TIMEOUT });
    await expect(this.alerts.first()).toBeVisible({ timeout: OrderEditPage.REQUEST_TIMEOUT });
    const message = cleanText(await this.alerts.first().innerText());
    await this.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
    return message;
  }

  /** Quick-adds an item that must be accepted; resolves once its line is shown. */
  async addItem(item: QuickAddItem): Promise<void> {
    await this.waitForIdle();
    const added = this.waitForPost(`/Orders/AddProductToOrder/${this.orderId()}`);
    await this.quantityInput.fill(String(item.quantity));
    await this.priceInput.fill(String(item.price));
    await this.itemCodeInput.fill(item.itemCode);
    // The keypress handler can hold the page while the slow server answers.
    await this.itemCodeInput.press('Enter', { timeout: OrderEditPage.REQUEST_TIMEOUT });
    await added;
    await expect(this.line(item.itemCode)).toBeVisible({ timeout: OrderEditPage.REQUEST_TIMEOUT });
    await this.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
  }

  get itemAddedToast(): Locator {
    return this.alerts.getByText(OrderEditPage.ITEM_ADDED);
  }

  // ---- Totals ----------------------------------------------------------------------------------

  /** Displayed amount of the totals block. */
  totalText(label: 'Subtotal' | 'Tax' | 'Total'): Locator {
    return this.labelledGroup(this.totalsGroup, label).getByRole('paragraph');
  }

  async amount(label: 'Subtotal' | 'Tax' | 'Total'): Promise<number> {
    return parseMoney(await this.totalText(label).innerText());
  }

  async shippingAmount(): Promise<number> {
    return Number(await this.shippingInput.inputValue());
  }

  /** Types a shipping charge and leaves the field, which recalculates Total (not saved yet). */
  async enterShipping(amount: number): Promise<void> {
    await this.shippingInput.fill(String(amount));
    await this.shippingInput.press('Tab');
  }

  /** Save & Continue; resolves when the app shows its answer (success or validation message). */
  async submitSave(): Promise<void> {
    await expect(this.alerts).toHaveCount(0, { timeout: 30_000 });
    await this.saveAndContinueButton.click();
    await expect(this.alerts.first()).toBeVisible({ timeout: OrderEditPage.REQUEST_TIMEOUT });
    await this.waitForIdle(OrderEditPage.REQUEST_TIMEOUT);
  }

  /** Reloads the page, declines the browser's leave prompt and returns the dialog type (`beforeunload`). */
  async reloadAndStay(): Promise<string> {
    const prompt = this.page.waitForEvent('dialog', { timeout: 15_000 });
    // Started from the page: page.reload() would never settle once the prompt is declined.
    await this.page.evaluate(() => {
      setTimeout(() => window.location.reload(), 0);
    });
    const dialog = await prompt;
    await dialog.dismiss();
    return dialog.type();
  }

  // ---- Delete ----------------------------------------------------------------------------------

  /** Delete → YES; the app returns to the Orders list. The order moves to the Deleted queue and stock is released. */
  async deleteOrder(): Promise<void> {
    await this.waitForIdle();
    await this.deleteButton.click();
    await this.confirmDeleteButton.click();
    await expect(this.page).toHaveURL(/\/Orders\/Index/, {
      timeout: OrderEditPage.REQUEST_TIMEOUT,
    });
  }
}
