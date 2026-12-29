import { expect, type Locator, type Page, type Request } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { UserDialogComponent } from '../components/user-dialog.component';
import { BasePage, checkAccess, type AccessResult } from './base.page';

export type YesNoBoth = 'Yes' | 'No' | 'Both';
export type ActiveFilter = 'Active' | 'Inactive' | 'Both';

export interface UserFilters {
  firstName?: string;
  webLogin?: YesNoBoth;
  posLogin?: YesNoBoth;
  active?: ActiveFilter;
}

/**
 * Configuration → User Control → Users (`/Configuration/Employees`).
 * Locators: qa/exploration/cwc-users-permissions.locators.md (+ retailer-module-pages.locators.md →
 * "Users page additions"). Grid refreshes post `/Retailer/GetEmployees/<id>`
 * (q-su-017-sub-retailer-1-permissions.md); intents wait for it.
 */
export class UsersPage extends BasePage {
  static readonly TITLE = 'Users';
  static readonly COLUMNS = [
    'Last Name',
    'First Name',
    'User Name',
    'User Number',
    'Active',
    'Web Login Enabled',
    'POS Login Enabled',
    'Last Activity Time(Web)',
  ] as const;
  static readonly EMPTY_STATE = 'There are no users matching your search.';

  readonly path = '/Configuration/Employees';

  readonly heading: Locator;
  readonly addUserLink: Locator;
  readonly allottedUsers: Locator;
  readonly filterGroup: Locator;
  readonly firstNameFilter: Locator;
  readonly lastNameFilter: Locator;
  readonly userNameFilter: Locator;
  readonly userNumberFilter: Locator;
  readonly webLoginFilter: Locator;
  readonly posLoginFilter: Locator;
  readonly activeFilter: Locator;
  /** Roles filter exists only in the Super User Users tab — used for absence checks at CWC. */
  readonly rolesFilter: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly grid: DataGridComponent;
  readonly dialog: UserDialogComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Users', level: 3 });
    this.addUserLink = page.getByRole('link', { name: 'Add User' });
    // Raw text has whitespace/newlines before the number (same as the grid range label).
    this.allottedUsers = page.getByText(/Number of Allotted Users:\s*\d+/);
    this.filterGroup = page.getByRole('group', { name: 'Enter filter data then click "Search"' });
    this.firstNameFilter = this.filterGroup.getByRole('textbox', { name: 'First Name' });
    this.lastNameFilter = this.filterGroup.getByRole('textbox', { name: 'Last Name' });
    this.userNameFilter = this.filterGroup.getByRole('textbox', { name: 'User Name' });
    this.userNumberFilter = this.filterGroup.getByRole('spinbutton', { name: 'User Number' });
    // The accessible name concatenates three labels (label collision, OBS-015).
    this.webLoginFilter = this.filterGroup.getByRole('combobox', { name: /^Web Login Enabled/ });
    this.posLoginFilter = this.unnamedFilter('POS Login Enabled');
    this.activeFilter = this.unnamedFilter('Active');
    // Visible only: the DOM keeps a hidden "Roles" label of the shared Super User filter template.
    this.rolesFilter = this.filterGroup
      .getByRole('listbox', { name: 'Roles' })
      .or(this.filterGroup.getByText('Roles', { exact: true }))
      .filter({ visible: true });
    this.searchButton = this.filterGroup.getByRole('button', { name: 'Search' });
    this.resetButton = this.filterGroup.getByRole('button', { name: 'Reset' });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'User Number' }) }),
      UsersPage.EMPTY_STATE,
    );
    this.dialog = new UserDialogComponent(page);
  }

  /**
   * Filter combobox without an accessible name (label not associated, OBS-015), scoped through the
   * innermost wrapper that holds its visible label (cwc-users-permissions.locators.md).
   */
  private unnamedFilter(label: string): Locator {
    // CSS justified: the wrapper <div> of label + select has no role; `.last()` = innermost match.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.filterGroup
      .locator('div', { has: this.page.getByText(label, { exact: true }) })
      .filter({ has: this.page.getByRole('combobox') })
      .last()
      .getByRole('combobox');
  }

  /** Selected option of a filter combobox. */
  selectedOption(filter: Locator, label: string): Locator {
    return filter.getByRole('option', { name: label, exact: true, selected: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(UsersPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await expect(this.grid.rangeLabel.or(this.grid.emptyState)).toBeVisible({ timeout: 30_000 });
  }

  /** Opens the page and returns the user-list request the grid sent for the own company (keep it in memory only). */
  async openAndCaptureUsersRequest(): Promise<Request> {
    const request = this.page.waitForRequest(
      (r) => r.method() === 'POST' && r.url().includes('/Retailer/GetEmployees/'),
      { timeout: 60_000 },
    );
    await this.goto();
    return request;
  }

  /** Repeats a captured user-list request (read only), optionally with another company's ID in its address. */
  async repeatUsersRequest(captured: Request, companyId?: number): Promise<AccessResult> {
    const url = new URL(captured.url());
    if (companyId !== undefined) url.pathname = `/Retailer/GetEmployees/${companyId}`;
    return checkAccess(() =>
      this.page.request.post(url.href, {
        headers: {
          'Content-Type': captured.headers()['content-type'] ?? 'application/x-www-form-urlencoded',
          'X-Requested-With': 'XMLHttpRequest',
        },
        data: captured.postData() ?? '',
        maxRedirects: 0,
      }),
    );
  }

  private async refreshing(action: () => Promise<void>): Promise<void> {
    const response = this.page.waitForResponse(
      (r) => r.request().method() === 'POST' && r.url().includes('/Retailer/GetEmployees/'),
    );
    await action();
    await (await response).finished();
    await this.waitForIdle();
  }

  /** Sets the given filters (others untouched) and clicks Search. */
  async search(filters: UserFilters): Promise<void> {
    if (filters.firstName !== undefined) await this.firstNameFilter.fill(filters.firstName);
    if (filters.webLogin) await this.webLoginFilter.selectOption({ label: filters.webLogin });
    if (filters.posLogin) await this.posLoginFilter.selectOption({ label: filters.posLogin });
    if (filters.active) await this.activeFilter.selectOption({ label: filters.active });
    await this.refreshing(() => this.searchButton.click());
  }

  async reset(): Promise<void> {
    await this.refreshing(() => this.resetButton.click());
  }

  userRow(firstName: string): Locator {
    return this.grid.rows.filter({
      has: this.page.getByRole('cell', { name: firstName, exact: true }),
    });
  }

  /** Opens a user's dialog by clicking the First Name cell of the row. */
  async openUser(firstName: string): Promise<UserDialogComponent> {
    await this.userRow(firstName).getByRole('cell', { name: firstName, exact: true }).click();
    await this.dialog.expectOpen();
    return this.dialog;
  }
}
