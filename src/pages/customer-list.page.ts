import { readFile } from 'node:fs/promises';
import { expect, type Download, type Locator, type Page } from '@playwright/test';
import { DataGridComponent, cleanText } from '../components/data-grid.component';
import { DatePickerComponent, type CalendarDay } from '../components/date-picker.component';
import { LetterBarComponent } from '../components/letter-bar.component';
import { glyphName } from '../components/sidebar-menu.component';
import { CustomerEditPage } from './customer-edit.page';
import { InventoryModulePage, oneOfTexts } from './inventory-module.page';

/** Filter values of the customer search panel; an omitted key leaves that filter as it is. */
export interface CustomerFilters {
  account?: string;
  /** "Company or Last Name" (or "Company or First/Last Name" when the First Name search option is on). */
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
  status?: 'Active' | 'Inactive' | 'Both';
  priceLevel?: string;
  /** Distribu-HQ only (suspected defect CUS-D2: no accessible name). */
  state?: string;
  /** Distribu-HQ / Evolve only: a company code (dishq, dismn, diswh). */
  createdAtLocation?: string;
}

/** A downloaded CSV: file name suggested by the browser and its parsed records (blank lines dropped). */
export interface CsvFile {
  fileName: string;
  records: string[][];
}

/** Minimal RFC 4180 parser: quoted fields may hold commas, doubled quotes and line breaks. */
export function parseCsv(text: string): string[][] {
  const records: string[][] = [];
  let record: string[] = [];
  let field = '';
  let quoted = false;
  const source = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') {
        field += '"';
        i += 1;
      } else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ',') {
      record.push(field);
      field = '';
    } else if (char === '\n' || char === '\r') {
      if (char === '\r' && source[i + 1] === '\n') i += 1;
      record.push(field);
      records.push(record);
      record = [];
      field = '';
    } else field += char;
  }
  if (field !== '' || record.length > 0) {
    record.push(field);
    records.push(record);
  }
  return records.filter((r) => r.some((value) => value.trim() !== ''));
}

/**
 * Shared customer search component of Customer List (`/Customers/CustomerList`, GRID-CUS-01) and Prospect List
 * (`/Customers/ProspectList`, GRID-CUS-02): filter panel with Name Search Options, Add / Search / Reset /
 * Export Grid, the inline "Customer Search Grid Options" panel, two letter bars and the Knockout grid.
 *
 * The grid stays empty until Search or a letter; every search, sort, letter or page change is one
 * `POST /Customers/CustomersData` (≈0.8 s), and intents wait for it (the sort icon flips before the rows arrive).
 * The visible columns follow the saved Grid Options (`GetCustomerListGridShowHideOptions`), so `goto()` waits for
 * that response and `expectLoaded()` waits until the options are applied (`waitForGridOptionsApplied`) before
 * headers are read or the grid is exported.
 *
 * Locators: qa/exploration/customers.locators.md ("Customer List", "Customer Search Grid Options", "Data grid",
 * "master_retailer", "sub_retailer_1", "Other Customers sub-module grids", "Automation-stage verification").
 */
export abstract class CustomerSearchPage extends InventoryModulePage {
  static readonly BEFORE_SEARCH = 'Click search or select a letter to find the matching customers.';
  static readonly NO_MATCH = 'There are no customers matching your search.';
  static readonly INVALID_INPUT = 'Input is not valid';
  static readonly GRID_REQUEST = '/Customers/CustomersData';
  static readonly GRID_OPTIONS_REQUEST = 'GetCustomerListGridShowHideOptions';
  /** Class of a Grid Options / Name Search Options toggle that is on (no aria-pressed). */
  static readonly TOGGLE_ON = /\btoggle-active\b/;

  readonly addLink: Locator;
  readonly accountInput: Locator;
  readonly nameInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly customerSinceInput: Locator;
  readonly addressInput: Locator;
  readonly statusSelect: Locator;
  /** Regex name: at Distribu-HQ the State label also points at this select ("Price Level State", CUS-D2). */
  readonly priceLevelSelect: Locator;
  /**
   * Distribu-HQ only. No accessible name and the same id as Price Level (suspected defect CUS-D2), so it is found by
   * one of its options (customers.locators.md → "State").
   */
  readonly stateSelect: Locator;
  readonly createdAtLocationSelect: Locator;
  override readonly exportGridButton: Locator;

  readonly gridOptionsToggle: Locator;
  readonly gridOptionsGroup: Locator;
  readonly gridOptionsSaveButton: Locator;
  /** Buttons of the Grid Options panel, also while it is collapsed (hidden): readiness check only. */
  readonly gridOptionsButtonsHidden: Locator;

  readonly invalidInputToast: Locator;
  readonly toastCloseButton: Locator;

  readonly grid: DataGridComponent;
  /** Letter bar above the grid. */
  readonly letterBar: LetterBarComponent;
  /** Identical letter bar below the grid. */
  readonly bottomLetterBar: LetterBarComponent;
  readonly datePicker: DatePickerComponent;

  protected constructor(page: Page, title: string) {
    super(page, {
      title,
      heading: title,
      gridRequest: CustomerSearchPage.GRID_REQUEST,
      buttonsInFilterGroup: true,
    });
    const filters = this.filterGroup;
    this.addLink = page.getByRole('link', { name: glyphName('Add') });
    this.accountInput = filters.getByRole('textbox', { name: 'Account #' });
    this.nameInput = filters.getByRole('textbox', { name: /^Company or/ });
    this.phoneInput = filters.getByRole('textbox', { name: 'Phone Number' });
    this.emailInput = filters.getByRole('textbox', { name: 'Email', exact: true });
    this.customerSinceInput = filters.getByRole('textbox', { name: 'Customer Since' });
    this.addressInput = filters.getByRole('textbox', { name: 'Address' });
    this.statusSelect = filters.getByRole('combobox', { name: 'Status' });
    this.priceLevelSelect = filters.getByRole('combobox', { name: /^Price Level/ });
    this.stateSelect = filters
      .getByRole('combobox')
      .filter({ has: page.getByRole('option', { name: 'WY', exact: true }) });
    this.createdAtLocationSelect = filters.getByRole('combobox', { name: 'Created At Location' });
    this.exportGridButton = filters.getByRole('button', { name: glyphName('Export Grid') });

    this.gridOptionsToggle = page.getByRole('button', { name: 'Customer Search Grid Options' });
    this.gridOptionsGroup = page.getByRole('group', { name: /^Default Options/ });
    this.gridOptionsSaveButton = this.gridOptionsGroup.getByRole('button', {
      name: glyphName('Save'),
    });
    this.gridOptionsButtonsHidden = page
      .getByRole('group', { name: /^Default Options/, includeHidden: true })
      .getByRole('button', { includeHidden: true });

    this.invalidInputToast = page
      .getByRole('alert')
      .getByText(CustomerSearchPage.INVALID_INPUT)
      .first();
    this.toastCloseButton = page.getByRole('alert').getByRole('button', { name: '×' }).first();

    this.grid = new DataGridComponent(
      page,
      page.getByRole('table').filter({ has: page.getByRole('columnheader', { name: /^Company/ }) }),
      oneOfTexts(CustomerSearchPage.BEFORE_SEARCH, CustomerSearchPage.NO_MATCH),
    );
    this.letterBar = new LetterBarComponent(page, page, 'top');
    this.bottomLetterBar = new LetterBarComponent(page, page, 'bottom');
    this.datePicker = new DatePickerComponent(page);
  }

  /** Opens the page and waits until the saved Grid Options have been applied to the grid header. */
  override async goto(): Promise<this> {
    const optionsLoaded = this.page.waitForResponse(
      (response) => response.url().includes(CustomerSearchPage.GRID_OPTIONS_REQUEST),
      { timeout: 30_000 },
    );
    await this.page.goto(this.path);
    await (await optionsLoaded).finished();
    await this.expectLoaded();
    return this;
  }

  /** F5: reloads the page and waits for the saved Grid Options again. */
  override async reload(): Promise<void> {
    const optionsLoaded = this.page.waitForResponse(
      (response) => response.url().includes(CustomerSearchPage.GRID_OPTIONS_REQUEST),
      { timeout: 30_000 },
    );
    await this.page.reload();
    await (await optionsLoaded).finished();
    await this.expectLoaded();
  }

  override async expectLoaded(): Promise<void> {
    await super.expectLoaded();
    await expect(this.searchButton).toBeVisible({ timeout: 30_000 });
    await this.waitForGridOptionsApplied();
  }

  /**
   * Waits until the saved Grid Options have been applied to the grid. The page first renders **every** column and
   * hides the unsaved ones only after three requests have all finished (`GetCustomFieldsForCustomerGrid`,
   * `GetCustomerListGridShowHideOptions`, `GetCustomFieldsForCustomerSearch`; the last two took > 5 s under load in
   * triage RUN-20261214T072956). Until then every toggle is `toggle-inactive`, headers include hidden columns
   * (Price Level, Created At Location, …) and Export Grid sends empty `Show…` flags (a CSV without columns). The
   * first `toggle-active` toggle is the earliest point at which the options are applied (customers.locators.md →
   * "Grid Options applied").
   */
  async waitForGridOptionsApplied(): Promise<void> {
    const activePattern = CustomerSearchPage.TOGGLE_ON.source;
    await expect
      .poll(
        () =>
          this.gridOptionsButtonsHidden.evaluateAll(
            (buttons, pattern) =>
              buttons.filter((button) => new RegExp(pattern).test(button.className)).length,
            activePattern,
          ),
        { message: 'saved Grid Options applied to the grid', timeout: 30_000 },
      )
      .toBeGreaterThan(0);
  }

  /** Clicks Add (a link to `/Customers/Edit/0?customerType=1`). */
  async openAddForm(): Promise<void> {
    await this.addLink.click();
  }

  // ---- Filters ---------------------------------------------------------------------------------

  /** Puts the keyboard focus on a filter control (keyboard-only flows). */
  async focusField(control: Locator): Promise<void> {
    await control.focus();
  }

  /** Fills the given filters; omitted ones keep their value. */
  async fillFilters(filters: CustomerFilters): Promise<void> {
    if (filters.account !== undefined) await this.accountInput.fill(filters.account);
    if (filters.name !== undefined) await this.nameInput.fill(filters.name);
    if (filters.phone !== undefined) await this.phoneInput.fill(filters.phone);
    if (filters.email !== undefined) await this.emailInput.fill(filters.email);
    if (filters.address !== undefined) await this.addressInput.fill(filters.address);
    if (filters.status !== undefined)
      await this.statusSelect.selectOption({ label: filters.status });
    if (filters.priceLevel !== undefined)
      await this.priceLevelSelect.selectOption({ label: filters.priceLevel });
    if (filters.state !== undefined) await this.stateSelect.selectOption({ label: filters.state });
    if (filters.createdAtLocation !== undefined)
      await this.createdAtLocationSelect.selectOption({ label: filters.createdAtLocation });
  }

  /** Fills the given filters and clicks Search (waits for the grid request). */
  async searchWith(filters: CustomerFilters): Promise<void> {
    await this.fillFilters(filters);
    await this.search();
  }

  /** Clicks Search twice in quick succession (waits for the first grid request). */
  async searchWithDoubleClick(): Promise<void> {
    await this.refreshGrid(() => this.searchButton.dblclick());
  }

  /** Reset clears every filter and re-runs the unfiltered search (current sort kept). */
  override async reset(): Promise<void> {
    await this.refreshGrid(() => this.resetButton.click());
  }

  /**
   * Runs a grid action and waits until the grid has rendered its result: the request has finished and the Knockout
   * `activelyFetching` flag is cleared again (it disables Search and the letter buttons, customers.locators.md →
   * "Letter bar selected letter"). Reading totals or rows right after the response could otherwise see stale values.
   */
  protected override async refreshGrid(action: () => Promise<void>): Promise<void> {
    await super.refreshGrid(action);
    await this.waitForGridIdle();
  }

  /** Waits until no grid request is running (Search is enabled again). */
  async waitForGridIdle(): Promise<void> {
    await expect(this.searchButton, 'grid request finished').toBeEnabled({
      timeout: this.requestTimeout,
    });
  }

  /** Picks a day in the Customer Since calendar (typed text is discarded by this input, OBS-034). */
  async pickCustomerSince(date: CalendarDay): Promise<void> {
    await this.datePicker.pick(this.customerSinceInput, date);
    await expect(this.customerSinceInput).toHaveValue(DatePickerComponent.format(date));
    // Close the calendar so it cannot cover the buttons below the filters.
    await this.heading.click();
    await expect(this.datePicker.root).toBeHidden();
  }

  /**
   * Types into Customer Since key by key, as a user does, and leaves the field with Tab (02-CUS-FLT-14). Do not use
   * `fill()` here: setting the whole value at once hides what the key handler does (BUG-044).
   */
  async typeCustomerSince(text: string): Promise<void> {
    await this.customerSinceInput.click();
    await this.customerSinceInput.press('Control+a');
    await this.customerSinceInput.pressSequentially(text, { delay: 100 });
    await this.customerSinceInput.press('Tab');
  }

  /** Label of the selected option of a select filter. */
  async selectedOption(select: Locator): Promise<string> {
    return select.evaluate(
      (element) => (element as HTMLSelectElement).selectedOptions[0]?.textContent?.trim() ?? '',
    );
  }

  /** Closes the "Input is not valid" toast and waits until it has faded out. */
  async closeInvalidInputToast(): Promise<void> {
    await this.toastCloseButton.click();
    await expect(this.invalidInputToast).toBeHidden();
  }

  // ---- Name Search Options -------------------------------------------------------------------

  /** Name Search Options toggle in the filter bar: "Company Name", "First Name" or "Last Name". */
  nameSearchOption(name: string): Locator {
    return this.filterGroup.getByRole('button', { name: glyphName(name) });
  }

  async isNameSearchOptionOn(name: string): Promise<boolean> {
    const classes = (await this.nameSearchOption(name).getAttribute('class')) ?? '';
    return CustomerSearchPage.TOGGLE_ON.test(classes);
  }

  /** Switches a Name Search Option on or off (not persisted: no request, lost on reload). */
  async setNameSearchOption(name: string, on: boolean): Promise<void> {
    if ((await this.isNameSearchOptionOn(name)) !== on) await this.nameSearchOption(name).click();
    const toggle = this.nameSearchOption(name);
    if (on) await expect(toggle).toHaveClass(CustomerSearchPage.TOGGLE_ON);
    else await expect(toggle).not.toHaveClass(CustomerSearchPage.TOGGLE_ON);
  }

  // ---- Grid Options --------------------------------------------------------------------------

  /** Expands "Customer Search Grid Options" and waits until the panel has stopped animating. */
  async openGridOptions(): Promise<void> {
    if ((await this.gridOptionsToggle.getAttribute('aria-expanded')) !== 'true') {
      await this.gridOptionsToggle.click();
    }
    await expect(this.gridOptionsToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(this.gridOptionsGroup).toBeVisible();
    // CSS justified: clicks on a toggle while Bootstrap animates the panel are ignored (customers.locators.md →
    // "Grid Options toggle timing"); the animation state is only exposed by the `collapsing` class.
    // eslint-disable-next-line playwright/no-raw-locators
    await expect(this.page.locator('.collapsing')).toHaveCount(0);
  }

  /** A "Show …" toggle of the Grid Options panel, e.g. "Show Phone Number". */
  gridOptionToggle(name: string): Locator {
    return this.gridOptionsGroup.getByRole('button', { name: glyphName(name) });
  }

  async isGridOptionOn(name: string): Promise<boolean> {
    const classes = (await this.gridOptionToggle(name).getAttribute('class')) ?? '';
    return CustomerSearchPage.TOGGLE_ON.test(classes);
  }

  /**
   * Shows a hidden column for this page view only: switches its "Show …" toggle on **without Save** (the column
   * appears immediately; the saved Grid Options are unchanged and come back on reload). Read-only.
   */
  async showColumnWithoutSaving(toggle: string): Promise<void> {
    await this.openGridOptions();
    if (!(await this.isGridOptionOn(toggle))) await this.gridOptionToggle(toggle).click();
    await expect(this.gridOptionToggle(toggle)).toHaveClass(CustomerSearchPage.TOGGLE_ON);
  }

  // ---- Grid ----------------------------------------------------------------------------------

  /** Page-number link of the pager (customers.locators.md → "Pager"). */
  pagerLink(pageNumber: number): Locator {
    return this.page.getByRole('link', { name: String(pageNumber), exact: true });
  }

  async goToPage(pageNumber: number): Promise<void> {
    const link = this.pagerLink(pageNumber);
    await this.refreshGrid(() => link.click());
  }

  /** Clicks a letter of the bar above the grid (waits for the grid request). */
  async selectLetter(letter: string): Promise<void> {
    await this.waitForGridIdle();
    await this.refreshGrid(() => this.letterBar.select(letter));
  }

  /**
   * Precondition helper (not a REQ-GRID-001 check): clicks a column header until the grid is sorted descending by
   * it, waiting for the grid request after each click.
   */
  async sortDescending(column: string): Promise<void> {
    for (let clicks = 0; clicks < 2; clicks += 1) {
      if ((await this.grid.sortIndicator(column)) === 'desc') break;
      await this.grid.clickHeader(column, { gridRequest: CustomerSearchPage.GRID_REQUEST });
      await this.waitForGridIdle();
    }
    await expect.poll(() => this.grid.sortIndicator(column)).toBe('desc');
  }

  /** Waits until the grid shows rows or the no-match message and tells which one. */
  async searchOutcome(): Promise<'rows' | 'no-match'> {
    const noMatch = this.grid.root.getByRole('cell', { name: CustomerSearchPage.NO_MATCH });
    await expect(this.grid.rows.first().or(noMatch)).toBeVisible();
    return (await noMatch.count()) > 0 ? 'no-match' : 'rows';
  }

  /**
   * Test-data discovery: searches the name filter with each candidate in turn and returns the first one that gives
   * the no-match message (undefined when every candidate returns rows). Leaves that search on screen.
   */
  async findNameWithoutMatch(candidates: readonly string[]): Promise<string | undefined> {
    for (const candidate of candidates) {
      await this.searchWith({ name: candidate });
      if ((await this.searchOutcome()) === 'no-match') return candidate;
    }
    return undefined;
  }

  /** First non-blank value of a column on the current grid page ('' when every value is blank). */
  async firstValue(column: string): Promise<string> {
    return (await this.grid.columnValues(column)).find((value) => value !== '') ?? '';
  }

  /** Display name of each row as the letter bar uses it: Company, else Last Name. */
  async displayNames(): Promise<string[]> {
    const [companies, lastNames] = await Promise.all([
      this.grid.columnValues('Company'),
      this.grid.columnValues('Last Name'),
    ]);
    return companies.map((company, index) => company || (lastNames[index] ?? ''));
  }

  /** Account # link of a row (opens the record in a new tab, `target=_blank`). */
  accountLink(account: string): Locator {
    return this.grid.rows.getByRole('link', { name: account, exact: true });
  }

  /**
   * Pages through the current result (pager "next" link, one grid request per page) until a row with this Account #
   * is shown; false when the last page is reached without it. Leaves the grid on the page that holds the row.
   */
  async findAccountInPages(account: string, maxPages = 100): Promise<boolean> {
    for (let pageIndex = 0; pageIndex < maxPages; pageIndex += 1) {
      await expect(this.grid.rows.first().or(this.grid.emptyState)).toBeVisible();
      if ((await this.accountLink(account).count()) > 0) return true;
      if ((await this.grid.nextPageLink.count()) === 0) return false;
      await this.refreshGrid(() => this.grid.nextPageLink.click());
    }
    return false;
  }

  /** Clicks a row's Account # link and returns the new tab once it has loaded. */
  async openAccountInNewTab(account: string): Promise<Page> {
    const opened = this.page.context().waitForEvent('page');
    await this.accountLink(account).click();
    const tab = await opened;
    await tab.waitForLoadState();
    return tab;
  }

  // ---- Export Grid ---------------------------------------------------------------------------

  /** Clicks Export Grid and returns the download. Delete it after reading (customer data). */
  override async exportGrid(): Promise<Download> {
    const download = this.page.waitForEvent('download', { timeout: 60_000 });
    await this.exportGridButton.click();
    return download;
  }

  /**
   * Double-clicks Export Grid. Returns every download the page started, read after the first one has been saved;
   * delete them all after the test (customer data).
   */
  async exportGridWithDoubleClick(): Promise<Download[]> {
    const downloads: Download[] = [];
    const collect = (download: Download): void => {
      downloads.push(download);
    };
    this.page.on('download', collect);
    const first = this.page.waitForEvent('download', { timeout: 60_000 });
    await this.exportGridButton.dblclick();
    await (await first).path();
    await Promise.all(downloads.map((download) => download.path()));
    this.page.off('download', collect);
    return [...downloads];
  }

  /** Reads a downloaded CSV. */
  async readCsv(download: Download): Promise<CsvFile> {
    const text = await readFile(await download.path(), 'utf8');
    return { fileName: download.suggestedFilename(), records: parseCsv(text) };
  }

  /** Header captions as the CSV should repeat them (visible columns, glyphs removed). */
  async visibleColumns(): Promise<string[]> {
    return (await this.grid.headerNames()).map(cleanText).filter(Boolean);
  }
}

/** Outcome of `CustomerListPage.deactivateCustomer()`. */
export type DeactivationOutcome = 'deactivated' | 'already-inactive' | 'not-found';

/**
 * Customers → Customer List (`/Customers/CustomerList`, title and h3 "Customers", GRID-CUS-01).
 * Also the cleanup entry point for the `QA-AUTO-` customers that the CRUD tests create (`deactivateCustomer()`).
 */
export class CustomerListPage extends CustomerSearchPage {
  /** Prefix of every customer a test may create or change (user-approved isolated data, 2026-12-14). */
  static readonly QA_PREFIX = 'QA-AUTO-';
  readonly path = '/Customers/CustomerList';

  constructor(page: Page) {
    super(page, 'Customers');
  }

  /** Href of a row's Account # link (`/Customers/Edit/<id>`). */
  async accountHref(account: string): Promise<string> {
    const href = await this.accountLink(account).getAttribute('href');
    if (!href) throw new Error(`Account # link of ${account} has no href.`);
    return href;
  }

  /**
   * Number of data rows after a search. A 0-row search shows either the no-match text or, when it is the first
   * search after page load, still the before-search text (suspected defect CUS-D8 / BUG-010), so both count as
   * "no rows" here.
   */
  async rowCount(): Promise<number> {
    await expect(this.grid.rows.first().or(this.grid.emptyState)).toBeVisible();
    return this.grid.rows.count();
  }

  /** Searches one Account # with the given Status (other filters reset first). */
  async searchAccount(account: string, status: 'Active' | 'Inactive' | 'Both'): Promise<void> {
    await this.fillFilters({
      account,
      name: '',
      phone: '',
      email: '',
      address: '',
      status,
    });
    await this.search();
  }

  /**
   * Cleanup of a `QA-AUTO-` customer (there is no Delete): finds it with Status Both, opens its record, switches
   * Active off and saves with Save & Continue, then verifies that a Status Inactive search returns it. Idempotent: an
   * already inactive record is only verified; an account that was never created is reported as `not-found`.
   * Refuses any account without the `QA-AUTO-` prefix, so it can never touch real customers.
   */
  async deactivateCustomer(account: string): Promise<DeactivationOutcome> {
    if (!account.startsWith(CustomerListPage.QA_PREFIX)) {
      throw new Error(
        `Refusing to deactivate "${account}": not a ${CustomerListPage.QA_PREFIX} customer.`,
      );
    }
    await this.goto();
    await this.searchAccount(account, 'Both');
    if ((await this.rowCount()) === 0 || (await this.accountLink(account).count()) === 0) {
      return 'not-found';
    }
    const record = new CustomerEditPage(this.page);
    await record.openRecord(await this.accountHref(account));
    await record.waitForRecord(account);
    let outcome: DeactivationOutcome = 'already-inactive';
    if (await record.isActive()) {
      await record.deactivate();
      outcome = 'deactivated';
    }
    await this.goto();
    await this.searchAccount(account, 'Inactive');
    await expect(this.accountLink(account), `${account} is Inactive`).toBeVisible();
    return outcome;
  }

  /**
   * Grid table width vs the narrowest element that contains it (below `body`), measured for 01-CUS-LST-12: the table
   * overflows its container when `tableWidth > containerWidth` (customers.locators.md → "Layout measurements").
   */
  async gridLayout(): Promise<{ tableWidth: number; containerWidth: number }> {
    return this.grid.root.evaluate((table) => {
      let containerWidth = Number.POSITIVE_INFINITY;
      for (
        let element = table.parentElement;
        element && element !== document.body;
        element = element.parentElement
      ) {
        if (element.clientWidth > 0) containerWidth = Math.min(containerWidth, element.clientWidth);
      }
      return { tableWidth: Math.round(table.getBoundingClientRect().width), containerWidth };
    });
  }

  /** Rendered line count and word count of one cell of the row with this Account # (one word per line = squeezed). */
  async cellTextLayout(account: string, column: string): Promise<{ lines: number; words: number }> {
    const index = (await this.grid.headerNames()).indexOf(column);
    if (index < 0) throw new Error(`Column "${column}" not found in the grid header.`);
    // `has` is evaluated relative to each row, so the inner locator starts from the page.
    const row = this.grid.rows.filter({
      has: this.page.getByRole('link', { name: account, exact: true }),
    });
    return row
      .getByRole('cell')
      .nth(index)
      .evaluate((cell) => {
        const range = document.createRange();
        range.selectNodeContents(cell);
        const tops = new Set(
          [...range.getClientRects()].filter((r) => r.width > 0).map((r) => Math.round(r.top)),
        );
        const words = (cell as HTMLElement).innerText.trim().split(/\s+/).filter(Boolean).length;
        return { lines: tops.size, words };
      });
  }
}
