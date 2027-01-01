import { expect, type Locator, type Page } from '@playwright/test';
import { cleanText, DataGridComponent } from '../components/data-grid.component';
import { SelectCustomerDialogComponent } from '../components/select-customer-dialog.component';
import {
  BasePage,
  escapeRegExp,
  readServiceResult,
  submitForResult,
  type ServiceResult,
} from './base.page';

/** Files and export requests caused by one user action on Export Grid. */
export interface ExportOutcome {
  requests: number;
  fileNames: string[];
}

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
  /** Any empty state of a queue: unfiltered ("no orders") or filtered ("no matching orders"). */
  static readonly ANY_EMPTY_MESSAGE = /^There are no (matching )?orders in this queue\.$/;
  static readonly EXPORT_REQUEST = '/Orders/ExportOrdersQueue';
  static readonly COPY_REQUEST = '/Orders/CopyOrder';
  /** An Item Code search at Distribu-HQ answers (with an error) only after about 34 s. */
  static readonly SEARCH_TIMEOUT = 60_000;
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
  /** The reference filter of companies that call it "PO #" (Evolve). */
  readonly poNumberInput: Locator;
  readonly shippingCarrierSelect: Locator;
  readonly shippingMethodSelect: Locator;
  readonly customerNoteInput: Locator;
  readonly itemCodeInput: Locator;
  readonly itemDescriptionInput: Locator;
  readonly searchButton: Locator;
  readonly clearButton: Locator;
  readonly searchAllTabsButton: Locator;
  readonly exportGridButton: Locator;
  /** On/off toggle that adds address columns to Export Grid. */
  readonly exportBillToButton: Locator;
  readonly printButton: Locator;
  readonly copyOrderButton: Locator;
  readonly copyTypeSelect: Locator;
  /** Not offered on the Deleted tab. Gains a " (n)" suffix while rows are selected. */
  readonly selectAllButton: Locator;
  readonly uncheckSelectedButton: Locator;
  /** "Select orders from all pages?", asked by Select All when the queue has more than one page. */
  readonly selectAllScopeDialog: Locator;
  readonly customerPopUpButton: Locator;
  /** Replaces the Customer textbox while "Use Customer Selection Pop Up" is on. */
  readonly selectCustomerButton: Locator;
  readonly selectCustomerDialog: SelectCustomerDialogComponent;
  readonly gridOptionsButton: Locator;
  readonly showAllColumnsButton: Locator;
  /** Shown with the shipping modules on. Never click: the click creates a permanent shipment (`POST /Orders/CreateOrder`). */
  readonly addShipmentButton: Locator;
  /** Never click: creates a quote on click (`POST /Orders/CreateOrder`, type 2). */
  readonly addQuoteButton: Locator;
  /** Never click: creates a return on click (`POST /Orders/CreateOrder`, type 3). */
  readonly addReturnButton: Locator;
  readonly queueTabs: Locator;
  readonly activeGrid: Locator;
  /** Active queue as a data grid (rows, pager, empty state). */
  readonly grid: DataGridComponent;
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
    this.poNumberInput = page.getByRole('textbox', { name: 'PO #' });
    this.shippingCarrierSelect = page.getByRole('combobox', { name: 'Shipping Carrier' });
    this.shippingMethodSelect = page.getByRole('combobox', { name: 'Shipping Method' });
    this.customerNoteInput = page.getByRole('textbox', { name: 'Customer Note' });
    this.itemCodeInput = page.getByRole('textbox', { name: 'Item Code' });
    this.itemDescriptionInput = page.getByRole('textbox', { name: 'Item Description' });
    // Button names start with an icon glyph → regex; "Search" must not match "Search All Tabs".
    this.searchButton = page.getByRole('button', { name: /^\W*Search$/ });
    this.clearButton = page.getByRole('button', { name: /^\W*Clear$/ });
    this.searchAllTabsButton = page.getByRole('button', { name: 'Search All Tabs' });
    this.exportGridButton = page.getByRole('button', { name: 'Export Grid' });
    this.exportBillToButton = page.getByRole('button', { name: 'Export Order Bill to Address' });
    const selectedOrders = page.getByRole('group', { name: 'Selected Order(s)', exact: true });
    // The caption gains a " (n)" suffix while rows are selected.
    this.printButton = selectedOrders.getByRole('button', { name: /^\W*Print( \(\d+\))?$/ });
    this.copyOrderButton = selectedOrders.getByRole('button', { name: 'Copy Order' });
    this.copyTypeSelect = selectedOrders.getByRole('combobox');
    this.selectAllButton = page.getByRole('tabpanel').getByRole('button', { name: 'Select All' });
    this.uncheckSelectedButton = page
      .getByRole('tabpanel')
      .getByRole('button', { name: 'Uncheck Selected Items' });
    // Located with includeHidden, like the other dialogs of this app that keep aria-hidden while shown.
    this.selectAllScopeDialog = page
      .getByRole('dialog', { includeHidden: true })
      .filter({ hasText: 'Select orders from' });
    this.customerPopUpButton = page.getByRole('button', {
      name: 'Use Customer Selection Pop Up',
    });
    this.selectCustomerButton = page.getByRole('button', { name: 'Select Customer', exact: true });
    this.selectCustomerDialog = new SelectCustomerDialogComponent(page);
    this.gridOptionsButton = page.getByRole('button', { name: /Grid Options for/ });
    this.showAllColumnsButton = page.getByRole('button', { name: 'Show All Columns' });
    // `<a>` without href: no button or link role (orders.locators.md → "Shipment entry points").
    this.addShipmentButton = page.getByText('Add Shipment', { exact: true });
    // Also an `<a>` without href.
    this.addQuoteButton = page.getByText('Add Quote', { exact: true });
    // Also an `<a>` without href.
    this.addReturnButton = page.getByText('Add Return', { exact: true });
    this.queueTabs = page.getByRole('tab');
    this.activeGrid = page.getByRole('tabpanel').getByRole('table');
    this.grid = new DataGridComponent(page, this.activeGrid, OrdersPage.ANY_EMPTY_MESSAGE);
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
      { timeout: OrdersPage.SEARCH_TIMEOUT },
    );
    await this.searchButton.click();
    return readServiceResult(await response);
  }

  /**
   * Opens another queue tab (its grid stays empty until Search is clicked). Not for the tab that is already active: a
   * click on it changes nothing, and Open Orders has no `aria-expanded` until the first tab change.
   */
  async openQueue(name: string): Promise<void> {
    await this.queueTab(name).click();
    await expect(this.queueTab(name)).toHaveAttribute('aria-expanded', 'true');
  }

  /** Like `search()`, and waits until the grid has taken over the answer. */
  async searchAndSettle(): Promise<ServiceResult> {
    const result = await this.search();
    await this.grid.waitUntilIdle();
    await this.waitForIdle();
    return result;
  }

  /** Resets every filter; the grid keeps its rows until the next Search. */
  async clearFilters(): Promise<void> {
    await this.clearButton.click();
    await this.waitForIdle();
  }

  /** Value box of Total Order Price / QTY of Items / QTY Back Ordered. */
  amountInput(label: string): Locator {
    return this.filterGroup(label).getByRole('spinbutton');
  }

  async filterByAmount(label: string, operator: string, value: string): Promise<void> {
    await this.comparisonSelect(label).selectOption(operator);
    await this.amountInput(label).fill(value);
  }

  /** Types key by key, as number inputs drop characters they do not accept (`fill()` would throw). */
  async typeInto(input: Locator, text: string): Promise<void> {
    await input.clear();
    await input.pressSequentially(text);
  }

  /** Waits until a searched queue shows rows, or its empty message when it holds no order. */
  async expectQueueShown(count: number): Promise<void> {
    if (count === 0) await this.grid.expectEmptyMessage();
    else await expect(this.grid.rows.first()).toBeVisible();
  }

  /** Counts the rows of the searched queue on every page; each page must hold the rows its range label announces. */
  async countRowsOnAllPages(): Promise<number> {
    const next = this.grid.nextPageLink.filter({ visible: true });
    let rows = 0;
    for (;;) {
      const range = await this.grid.range();
      if (range === null) return rows + (await this.grid.rows.count());
      const size = range.to - range.from + 1;
      await expect(this.grid.rows, `rows ${range.from} - ${range.to}`).toHaveCount(size);
      rows += size;
      if ((await next.count()) === 0) return rows;
      const response = this.page.waitForResponse(
        (r) => new URL(r.url()).pathname === OrdersPage.SEARCH_REQUEST,
        { timeout: OrdersPage.SEARCH_TIMEOUT },
      );
      await next.click();
      await (await response).finished();
      await this.grid.waitUntilIdle();
    }
  }

  /**
   * Double-clicks Export Grid (read-only `GET`, opened with `window.open`) and returns the export requests and files,
   * once every request has produced its file.
   */
  async exportGridWithDoubleClick(): Promise<ExportOutcome> {
    const context = this.page.context();
    const outcome: ExportOutcome = { requests: 0, fileNames: [] };
    const watchDownloads = (page: Page): void => {
      page.on('download', (download) => outcome.fileNames.push(download.suggestedFilename()));
    };
    watchDownloads(this.page);
    context.on('page', watchDownloads);
    context.on('request', (request) => {
      if (new URL(request.url()).pathname === OrdersPage.EXPORT_REQUEST) outcome.requests++;
    });
    await this.exportGridButton.dblclick();
    await expect
      .poll(() => outcome.requests > 0 && outcome.fileNames.length >= outcome.requests, {
        message: 'every export request produces a file',
        timeout: OrdersPage.SEARCH_TIMEOUT,
      })
      .toBe(true);
    return outcome;
  }

  /**
   * STATE-CHANGING: copies the one selected order and returns the new order's ID, read from the answer because the app
   * navigates to the copy at once. The caller must delete the copy.
   */
  async copySelectedOrder(type: 'Order' | 'Quote' | 'Return'): Promise<number> {
    await this.copyTypeSelect.selectOption(type);
    const result = await submitForResult(this.page, OrdersPage.COPY_REQUEST, () =>
      this.copyOrderButton.click(),
    );
    const id = (result?.entity as { Id?: unknown } | null | undefined)?.Id;
    if (typeof id !== 'number')
      throw new Error(`Copy as ${type} returned no order: ${result?.message ?? 'no answer'}`);
    return id;
  }

  /** Select All on a queue with more than one page: `all` answers YES, `page` answers NO (current page only). */
  async selectAll(scope: 'all' | 'page'): Promise<void> {
    await this.selectAllButton.click();
    await this.selectAllScopeDialog
      .getByRole('button', { name: scope === 'all' ? 'YES' : 'NO', includeHidden: true })
      .click();
    await expect(this.selectAllScopeDialog).toBeHidden();
  }

  /** Sorts the active queue by a column header; resolves once the answer is shown. */
  async sortBy(column: string): Promise<ServiceResult> {
    return this.reloadGrid(() => this.grid.columnHeader(column).getByRole('link').click());
  }

  /** Opens the next page of the active queue; resolves once the answer is shown. */
  async goToNextPage(): Promise<ServiceResult> {
    return this.reloadGrid(() => this.grid.nextPageLink.filter({ visible: true }).click());
  }

  private async reloadGrid(action: () => Promise<void>): Promise<ServiceResult> {
    const response = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === OrdersPage.SEARCH_REQUEST,
      { timeout: OrdersPage.SEARCH_TIMEOUT },
    );
    await action();
    const result = await readServiceResult(await response);
    await this.grid.waitUntilIdle();
    await this.waitForIdle();
    return result;
  }

  /** Opens the record of a grid row (the row is clickable; any data cell does). */
  async openRow(row: Locator): Promise<void> {
    await this.grid.waitUntilIdle();
    await row.getByRole('cell').first().click({ timeout: OrdersPage.LOAD_TIMEOUT });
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
