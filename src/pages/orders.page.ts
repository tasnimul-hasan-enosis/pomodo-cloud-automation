import { expect, type Locator, type Page } from '@playwright/test';
import { cleanText } from '../components/data-grid.component';
import { SelectCustomerDialogComponent } from '../components/select-customer-dialog.component';
import { BasePage, escapeRegExp, readServiceResult, type ServiceResult } from './base.page';

/**
 * Orders list (`/Orders/Index`, title "Orders"). Locators: qa/exploration/orders.locators.md (verified 2026-12-21).
 *
 * The saved Grid Options hide eight columns **and** their filters once the column configuration has loaded
 * (~12 s after navigation). `showAllColumns()` shows them for the page view only (no Save).
 */
export class OrdersPage extends BasePage {
  static readonly TITLE = 'Orders';
  static readonly SEARCH_REQUEST = '/Orders/SearchOrders';
  static readonly EMPTY_MESSAGE = 'There are no orders in this queue.';
  static readonly COLUMN_CONFIG_REQUEST = '/Configuration/GetOrderGridsColumnConfiguration';
  /** Slow QA page: first render + configuration take about 12 s. */
  static readonly LOAD_TIMEOUT = 60_000;
  readonly path = '/Orders/Index';

  readonly heading: Locator;
  readonly filterPanel: Locator;
  readonly customerInput: Locator;
  readonly orderSourceSelect: Locator;
  readonly orderNumberInput: Locator;
  readonly orderDateSelect: Locator;
  readonly refInput: Locator;
  readonly shippingCarrierSelect: Locator;
  readonly shippingMethodSelect: Locator;
  readonly customerNoteInput: Locator;
  readonly itemCodeInput: Locator;
  readonly itemDescriptionInput: Locator;
  readonly searchButton: Locator;
  readonly clearButton: Locator;
  readonly searchAllTabsButton: Locator;
  readonly customerPopUpButton: Locator;
  /** Replaces the Customer textbox while "Use Customer Selection Pop Up" is on. */
  readonly selectCustomerButton: Locator;
  readonly selectCustomerDialog: SelectCustomerDialogComponent;
  readonly gridOptionsButton: Locator;
  readonly showAllColumnsButton: Locator;
  /** Shown with the shipping modules on. Never click: the click creates a permanent shipment (`POST /Orders/CreateOrder`). */
  readonly addShipmentButton: Locator;
  readonly queueTabs: Locator;
  readonly activeGrid: Locator;
  readonly columnHeaders: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: OrdersPage.TITLE, level: 3 });
    this.filterPanel = page.getByRole('group', { name: 'Enter filter data then click "Search"' });
    this.customerInput = page.getByRole('textbox', { name: 'Customer:' });
    this.orderSourceSelect = page.getByRole('combobox', { name: 'Order Source' });
    this.orderNumberInput = page.getByRole('spinbutton', { name: 'Order Number' });
    this.orderDateSelect = page.getByRole('combobox', { name: 'Order Date' });
    this.refInput = page.getByRole('textbox', { name: 'Ref' });
    this.shippingCarrierSelect = page.getByRole('combobox', { name: 'Shipping Carrier' });
    this.shippingMethodSelect = page.getByRole('combobox', { name: 'Shipping Method' });
    this.customerNoteInput = page.getByRole('textbox', { name: 'Customer Note' });
    this.itemCodeInput = page.getByRole('textbox', { name: 'Item Code' });
    this.itemDescriptionInput = page.getByRole('textbox', { name: 'Item Description' });
    // Button names start with an icon glyph → regex; "Search" must not match "Search All Tabs".
    this.searchButton = page.getByRole('button', { name: /^\W*Search$/ });
    this.clearButton = page.getByRole('button', { name: /^\W*Clear$/ });
    this.searchAllTabsButton = page.getByRole('button', { name: 'Search All Tabs' });
    this.customerPopUpButton = page.getByRole('button', {
      name: 'Use Customer Selection Pop Up',
    });
    this.selectCustomerButton = page.getByRole('button', { name: 'Select Customer', exact: true });
    this.selectCustomerDialog = new SelectCustomerDialogComponent(page);
    this.gridOptionsButton = page.getByRole('button', { name: /Grid Options for Open Orders/ });
    this.showAllColumnsButton = page.getByRole('button', { name: 'Show All Columns' });
    // `<a>` without href: no button or link role (orders.locators.md → "Shipment entry points").
    this.addShipmentButton = page.getByText('Add Shipment', { exact: true });
    this.queueTabs = page.getByRole('tab');
    this.activeGrid = page.getByRole('tabpanel').getByRole('table');
    this.columnHeaders = page.getByRole('tabpanel').getByRole('columnheader');
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Orders\/Index/, { timeout: 30_000 });
    await expect(this.page).toHaveTitle(OrdersPage.TITLE, { timeout: 30_000 });
  }

  /** Opens the list and waits until the tabs and the saved grid configuration have loaded. */
  override async goto(): Promise<this> {
    const configuration = this.page.waitForResponse(
      (response) => new URL(response.url()).pathname === OrdersPage.COLUMN_CONFIG_REQUEST,
      { timeout: OrdersPage.LOAD_TIMEOUT },
    );
    await this.page.goto(this.path);
    await this.expectLoaded();
    await this.expectTabsLoaded();
    await configuration;
    await this.waitForIdle(OrdersPage.LOAD_TIMEOUT);
    return this;
  }

  /** Queue tab by name ("Open Orders", "Complete", "Quotes", "Deleted") with its "(n)" count. */
  queueTab(name: string): Locator {
    return this.page.getByRole('tab', { name: new RegExp(`^${escapeRegExp(name)} \\(\\d+\\)$`) });
  }

  async expectTabsLoaded(): Promise<void> {
    await expect(this.queueTabs.first()).toBeVisible({ timeout: OrdersPage.LOAD_TIMEOUT });
  }

  /** Texts of the queue tabs, e.g. `["Open Orders (0)", …]`. */
  async queueTabTexts(): Promise<string[]> {
    return (await this.queueTabs.allTextContents()).map(cleanText);
  }

  /** The `.form-group` of one filter, found through its label text (labels are not linked to every control). */
  filterGroup(label: string): Locator {
    // CSS justified: the label is not associated with the Date/amount controls; the Bootstrap column wrapper
    // `.form-group` is the smallest container holding label + control (orders.locators.md → "Filter panel").
    // eslint-disable-next-line playwright/no-raw-locators
    return this.filterPanel.locator('.form-group').filter({
      has: this.page.getByText(new RegExp(`^${escapeRegExp(label)}:?\\s*$`)),
    });
  }

  /** Operator dropdown of Total Order Price / QTY of Items / QTY Back Ordered. */
  comparisonSelect(label: string): Locator {
    return this.filterGroup(label).getByRole('combobox');
  }

  /** Visible option labels of a `<select>`. */
  async optionTexts(select: Locator): Promise<string[]> {
    return (await select.getByRole('option').allTextContents()).map(cleanText);
  }

  /** Selected option label of a `<select>`. */
  async selectedOption(select: Locator): Promise<string> {
    return cleanText(
      await select.evaluate((el) => {
        const s = el as HTMLSelectElement;
        return s.selectedOptions[0]?.textContent ?? '';
      }),
    );
  }

  /**
   * Grid Options → Show All Columns for this page view only (never Save): shows the hidden columns and filters.
   * Waits until the Date Created filter is visible.
   */
  async showAllColumns(): Promise<void> {
    if (!(await this.showAllColumnsButton.isVisible())) await this.gridOptionsButton.click();
    await this.showAllColumnsButton.click();
    await expect(this.filterGroup('Date Created')).toBeVisible();
  }

  /** Clean header names of the active queue's grid. */
  async headerNames(): Promise<string[]> {
    return (await this.columnHeaders.allTextContents())
      .map(cleanText)
      .filter((name) => name !== '');
  }

  /** Fills the three free-text filters used by the script-injection check. */
  async fillTextFilters(value: string): Promise<void> {
    await this.refInput.fill(value);
    await this.customerNoteInput.fill(value);
    await this.itemDescriptionInput.fill(value);
  }

  /** Every visible input / dropdown of one filter (some have no accessible name). */
  filterControls(label: string): Locator {
    const group = this.filterGroup(label);
    return group
      .getByRole('textbox')
      .or(group.getByRole('combobox'))
      .or(group.getByRole('spinbutton'));
  }

  /** Switches the Customer filter to the pop-up mode and opens the customer picker. */
  async openCustomerPopUp(): Promise<SelectCustomerDialogComponent> {
    await this.customerPopUpButton.click();
    await this.selectCustomerButton.click();
    await expect(this.selectCustomerDialog.root).toBeVisible();
    return this.selectCustomerDialog;
  }

  /** Number in a queue tab's caption, e.g. 73 for "Deleted (73)". */
  async queueCount(name: string): Promise<number> {
    return Number(/\((\d+)\)/.exec(cleanText(await this.queueTab(name).innerText()))?.[1]);
  }

  /** Clicks Search, waits for the search response and returns the server's verdict. */
  async search(): Promise<ServiceResult> {
    const response = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === OrdersPage.SEARCH_REQUEST,
      { timeout: 30_000 },
    );
    await this.searchButton.click();
    return readServiceResult(await response);
  }

  /** Searches the active queue by Ref; resolves once the answer is shown. */
  async searchByRef(ref: string): Promise<ServiceResult> {
    await this.refInput.fill(ref);
    const result = await this.search();
    await this.waitForIdle();
    return result;
  }

  /** Message row of an empty queue. */
  get emptyMessage(): Locator {
    return this.activeGrid.getByRole('cell', { name: OrdersPage.EMPTY_MESSAGE });
  }

  /** Data row of the active queue that contains this text. */
  orderRow(text: string): Locator {
    return this.activeGrid.getByRole('row').filter({ hasText: text });
  }

  /**
   * Opens a queue tab and searches it by customer name. The search is needed: a tab's grid stays empty until Search
   * is clicked (orders.locators.md → "Automation-stage verification 2026-12-29").
   */
  async searchQueueByCustomer(queue: string, customer: string): Promise<void> {
    await this.queueTab(queue).click();
    await this.customerInput.fill(customer);
    await this.search();
    await this.waitForIdle();
  }

  /** Double-clicks Search; returns once the first response arrived (callers count the requests). */
  async searchWithDoubleClick(): Promise<void> {
    const response = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === OrdersPage.SEARCH_REQUEST,
      { timeout: 30_000 },
    );
    await this.searchButton.dblclick();
    await response;
    await this.waitForIdle();
  }

  /** Double-clicks Search All Tabs. */
  async searchAllTabsWithDoubleClick(): Promise<void> {
    await this.searchAllTabsButton.dblclick();
    await this.waitForIdle();
  }
}
