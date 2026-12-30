import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { ModalComponent } from '../components/modal.component';
import { SidebarMenuComponent } from '../components/sidebar-menu.component';
import { BasePage, checkAccess, type AccessResult } from './base.page';

export interface AccountFilters {
  companyCode?: string;
  companyName?: string;
}

/**
 * Configuration → Company Control → Your Pomodo Account Details (`/Configuration/Locations`).
 * Locators: qa/exploration/hq-sub-retailer-controls.locators.md, retailer-module-pages.locators.md.
 *
 * Every Search posts `/Configuration/LocationsData`; intents wait for it so reads do not lag a search.
 */
export class AccountDetailsPage extends BasePage {
  static readonly TITLE = 'Your Pomodo Account Details';
  static readonly COLUMNS = ['Code', 'Name', 'Address', 'City', 'State', '# of Registers'] as const;
  static readonly EMPTY_STATE = 'There are no locations matching your search.';
  /** Error toast when the server rejects a filter value (e.g. HTML-like text, OBS-024). */
  static readonly INVALID_INPUT = 'Input is not valid';
  /** Fields of the Update Company dialog (hq-sub-retailer-controls.locators.md). */
  static readonly UPDATE_COMPANY_TEXTBOXES = [
    'Billing Address Attention',
    'Billing Address',
    'Billing Address Line 2',
    'City',
    'State',
    'Zip',
    'Phone Number',
    'Fax',
    'Email',
    'Notes',
  ] as const;

  readonly path = '/Configuration/Locations';

  readonly heading: Locator;
  readonly companyCodeFilter: Locator;
  readonly companyNameFilter: Locator;
  readonly searchButton: Locator;
  readonly resetButton: Locator;
  readonly invalidInputToast: Locator;
  /** Configuration side list repeated on the sub-page (configuration.locators.md). */
  readonly sidebar: SidebarMenuComponent;
  readonly grid: DataGridComponent;
  readonly updateCompanyDialog: ModalComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Your Pomodo Account Details', level: 3 });
    this.companyCodeFilter = page.getByRole('textbox', { name: 'Company Code' });
    this.companyNameFilter = page.getByRole('textbox', { name: 'Company Name' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resetButton = page.getByRole('button', { name: 'Reset' });
    this.invalidInputToast = page
      .getByRole('alert')
      .getByText(AccountDetailsPage.INVALID_INPUT)
      .first();
    this.sidebar = new SidebarMenuComponent(page);
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: '# of Registers' }) }),
      AccountDetailsPage.EMPTY_STATE,
    );
    this.updateCompanyDialog = ModalComponent.withHeading(page, 'Update Company');
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(AccountDetailsPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await expect(this.grid.rangeLabel.or(this.grid.emptyState)).toBeVisible({ timeout: 30_000 });
  }

  /** Fills the given filters (others cleared) and clicks Search. */
  async search(filters: AccountFilters): Promise<void> {
    await this.companyCodeFilter.fill(filters.companyCode ?? '');
    await this.companyNameFilter.fill(filters.companyName ?? '');
    const response = this.page.waitForResponse(
      (r) => r.request().method() === 'POST' && r.url().includes('/Configuration/LocationsData'),
    );
    await this.searchButton.click();
    await (await response).finished();
    await this.waitForIdle();
  }

  /** Sends the grid's data request with this page's session (or none), without following redirects. */
  async requestGridData(): Promise<AccessResult> {
    return checkAccess(() =>
      this.page.request.post('/Configuration/LocationsData', {
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
        form: { PageSize: 10, PageNumber: 0 },
        maxRedirects: 0,
      }),
    );
  }

  /** Clicks Reset, which clears both filters and reloads the grid. */
  async reset(): Promise<void> {
    const response = this.page.waitForResponse(
      (r) => r.request().method() === 'POST' && r.url().includes('/Configuration/LocationsData'),
    );
    await this.resetButton.click();
    await (await response).finished();
    await this.waitForIdle();
  }

  async companyCodes(): Promise<string[]> {
    return this.grid.columnValues('Code');
  }

  async companyNames(): Promise<string[]> {
    return this.grid.columnValues('Name');
  }

  /** Clicks the company's row, which opens the read-only-by-default "Update Company" dialog. */
  async openCompany(name: string): Promise<ModalComponent> {
    await this.grid.rows
      .filter({ has: this.page.getByRole('cell', { name, exact: true }) })
      .getByRole('cell', { name, exact: true })
      .click();
    await this.updateCompanyDialog.expectVisible();
    return this.updateCompanyDialog;
  }

  /** Update Company textbox by its exact label ("Billing Address" ⊂ "Billing Address Line 2"). */
  updateCompanyField(name: string): Locator {
    return this.updateCompanyDialog.root.getByRole('textbox', { name, exact: true });
  }

  /** Read-only label/text in the Update Company dialog, e.g. "Company Code". */
  updateCompanyText(text: string): Locator {
    return this.updateCompanyDialog.root.getByText(text, { exact: true });
  }

  /** Controls in the Update Company dialog whose name points at a status / enablement switch. */
  updateCompanyStatusControls(): Locator {
    const name = /enabled?|activ|status|sub.?retailer/i;
    const root = this.updateCompanyDialog.root;
    return root
      .getByRole('button', { name })
      .or(root.getByRole('checkbox', { name }))
      .or(root.getByRole('switch', { name }))
      .or(root.getByRole('combobox', { name }));
  }

  async closeCompanyDialog(): Promise<void> {
    await this.updateCompanyDialog.button('Close', true).click();
    await this.updateCompanyDialog.expectHidden();
  }
}
