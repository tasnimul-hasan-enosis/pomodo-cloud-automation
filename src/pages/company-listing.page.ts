import { expect, type Locator, type Page, type Route } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { LetterBarComponent } from '../components/letter-bar.component';
import { BasePage } from './base.page';
import { CompanyDetailPage, countCredentials, type CredentialCounts } from './company-detail.page';

export type ActiveFilter = 'Active' | 'Inactive' | 'Both';

export interface CompanyFilters {
  id?: string;
  name?: string;
  accountNumber?: string;
  companyCode?: string;
  active?: ActiveFilter;
}

/**
 * Super User portal home — System Administration / Company Listing (`/Admin/Index`).
 * Locators: qa/exploration/super-user-company-listing.locators.md.
 *
 * Every grid refresh (Search, Reset, letter bar, paging, sorting) posts `/Admin/IndexData`; intents
 * wait for that response so follow-up reads do not race the Knockout re-render.
 */
export class CompanyListingPage extends BasePage {
  static readonly TITLE = 'System Administration';
  static readonly EMPTY_STATE = 'There are no retailers matching your search.';
  static readonly COLUMNS = [
    'Name',
    'Account Number',
    'Type',
    'Company Code',
    'Available Registers',
    'POS Version(s) Used',
    'Last Sync Date',
    'POS TriPOS Version(s)',
    'POS PIN Pad and Firmware Version(s)',
    'POS Standalone PIN Pad',
    '# of Users Allotted',
    'Purchased Space (GB)',
  ] as const;

  readonly path = '/Admin/Index';

  readonly idInput: Locator;
  readonly nameInput: Locator;
  readonly accountNumberInput: Locator;
  readonly companyCodeInput: Locator;
  readonly activeSelect: Locator;
  readonly groupNamesList: Locator;
  readonly selectGroupNamesButton: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly addLink: Locator;
  readonly resetCacheButton: Locator;
  readonly caption: Locator;
  /** Any alert saying that something failed; the app shows none today (BUG-DRAFT-039), so the wording is open. */
  readonly searchErrorMessage: Locator;
  readonly letterBar: LetterBarComponent;
  readonly grid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    this.idInput = page.getByRole('spinbutton', { name: 'Id' });
    this.nameInput = page.getByRole('textbox', { name: 'Name' });
    this.accountNumberInput = page.getByRole('textbox', { name: 'Account Number' });
    this.companyCodeInput = page.getByRole('textbox', { name: 'Company Code' });
    this.activeSelect = page.getByRole('combobox', { name: 'Active?' });
    this.groupNamesList = page.getByRole('listbox', { name: 'Group Names' });
    this.selectGroupNamesButton = page.getByRole('button', { name: 'Select Group Names' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    // Name carries an icon glyph (" Reset"), so exact matching fails; the anchored RegExp still
    // excludes "Reset Cache".
    this.resetButton = page.getByRole('button', { name: /^\W*Reset$/ });
    this.addLink = page.getByRole('link', { name: 'Add' });
    this.resetCacheButton = page.getByRole('button', { name: 'Reset Cache' });
    this.caption = page.getByText('Company Listing', { exact: true });
    this.searchErrorMessage = page
      .getByRole('alert')
      .getByText(/fail|error|unable|could not|couldn't|went wrong/i)
      .first();
    this.letterBar = new LetterBarComponent(page);
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Company Code' }) }),
      CompanyListingPage.EMPTY_STATE,
    );
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Admin\/Index/);
    await expect(this.page).toHaveTitle(CompanyListingPage.TITLE);
    await expect(this.caption).toBeVisible();
    await expect(this.grid.rangeLabel.or(this.grid.emptyState)).toBeVisible({ timeout: 30_000 });
  }

  /** Selected option of the Active? filter (options: Active, Inactive, Both). */
  activeOption(label: ActiveFilter): Locator {
    return this.activeSelect.getByRole('option', { name: label, exact: true, selected: true });
  }

  companyLink(name: string): Locator {
    return this.grid.root.getByRole('link', { name, exact: true });
  }

  /** Runs a grid-refreshing action and waits for the listing data request to complete. */
  private async refreshing(action: () => Promise<void>): Promise<void> {
    const response = this.page.waitForResponse(
      (r) => r.url().includes('/Admin/IndexData') && r.request().method() === 'POST',
    );
    await action();
    await (await response).finished();
  }

  /** Fills the given filters (others untouched) and clicks Search. */
  async search(filters: CompanyFilters): Promise<void> {
    await this.fillFilters(filters);
    await this.refreshing(() => this.searchButton.click());
  }

  /** Same as `search`, but the listing request is aborted (simulated network failure); then the network is restored. */
  async searchWithNetworkFailure(filters: CompanyFilters): Promise<void> {
    await this.fillFilters(filters);
    const isListing = (url: URL): boolean => url.pathname === '/Admin/IndexData';
    const abort = (route: Route): Promise<void> => route.abort('failed');
    await this.page.route(isListing, abort);
    try {
      const failed = this.page.waitForEvent('requestfailed', (r) => isListing(new URL(r.url())));
      await this.searchButton.click();
      await failed;
    } finally {
      await this.page.unroute(isListing, abort);
    }
  }

  private async fillFilters(filters: CompanyFilters): Promise<void> {
    if (filters.id !== undefined) await this.idInput.fill(filters.id);
    if (filters.name !== undefined) await this.nameInput.fill(filters.name);
    if (filters.accountNumber !== undefined)
      await this.accountNumberInput.fill(filters.accountNumber);
    if (filters.companyCode !== undefined) await this.companyCodeInput.fill(filters.companyCode);
    if (filters.active !== undefined)
      await this.activeSelect.selectOption({ label: filters.active });
  }

  async reset(): Promise<void> {
    await this.refreshing(() => this.resetButton.click());
  }

  async filterByLetter(label: string): Promise<void> {
    await this.refreshing(() => this.letterBar.select(label));
  }

  async goToPage(pageNumber: number): Promise<void> {
    await this.refreshing(() => this.grid.numberLink(pageNumber).click());
  }

  async goToNextPage(): Promise<void> {
    await this.refreshing(() => this.grid.nextPageLink.click());
  }

  async goToPreviousPage(): Promise<void> {
    await this.refreshing(() => this.grid.previousPageLink.click());
  }

  async goToFirstPage(): Promise<void> {
    await this.refreshing(() => this.grid.firstPageLink.click());
  }

  async goToLastPage(): Promise<void> {
    await this.refreshing(() => this.grid.lastPageLink.click());
  }

  /**
   * State of the "previous page" control on the current page: the app removes it on page 1
   * (Knockout `if`), but a disabled control would be acceptable too (02-SU-LST-02).
   */
  async previousPageControlState(): Promise<'absent' | 'disabled' | 'enabled'> {
    if ((await this.grid.previousPageLink.count()) === 0) return 'absent';
    const classes = (await this.grid.previousPageLink.getAttribute('class')) ?? '';
    const ariaDisabled = await this.grid.previousPageLink.getAttribute('aria-disabled');
    return /\bdisabled\b/.test(classes) || ariaDisabled === 'true' ? 'disabled' : 'enabled';
  }

  async companyNames(): Promise<string[]> {
    return this.grid.columnValues('Name');
  }

  /** Company names across every page of the current result (pages forward from the current page). */
  async companyNamesOnAllPages(maxPages = 50): Promise<string[]> {
    const names = await this.companyNames();
    for (let i = 1; i < maxPages && (await this.grid.nextPageLink.count()) > 0; i++) {
      const before = await this.grid.range();
      await this.goToNextPage();
      if (before)
        await this.grid.expectRange(before.to + 1, Math.min(before.to + 10, before.total));
      names.push(...(await this.companyNames()));
    }
    return names;
  }

  /** Searches by Name and opens the company's detail page from the listing. */
  async openCompanyByName(name: string): Promise<CompanyDetailPage> {
    await this.search({ name });
    return this.openCompany(name);
  }

  /** Clicks a company name in the grid. */
  async openCompany(name: string): Promise<CompanyDetailPage> {
    await this.companyLink(name).click();
    const detail = new CompanyDetailPage(this.page);
    await detail.expectLoaded();
    return detail;
  }

  /**
   * Opens a company from the grid and counts the credential fields in the company data the page receives.
   * Leaves the page afterwards, so that no company data is on screen for failure artifacts.
   */
  async openCompanyAndCountCredentials(name: string): Promise<CredentialCounts> {
    const received = this.page.waitForResponse(
      (r) => r.request().method() === 'POST' && r.url().includes('/Admin/RetailerData/'),
      { timeout: 30_000 },
    );
    await this.companyLink(name).click();
    const counts = await countCredentials(await received);
    await this.page.goto('about:blank');
    return counts;
  }

  async openAdd(): Promise<CompanyDetailPage> {
    await this.addLink.click();
    const detail = new CompanyDetailPage(this.page, 0);
    await detail.expectLoaded();
    return detail;
  }
}
