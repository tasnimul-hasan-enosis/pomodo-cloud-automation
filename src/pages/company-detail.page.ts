import { expect, type Locator, type Page, type Response, type Route } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { ModulesTabComponent } from '../components/modules-tab.component';
import { R2RCopyProductTabComponent } from '../components/r2r-copy-product-tab.component';
import { SubRetailersComponent } from '../components/sub-retailers.component';
import { BasePage, checkAccess, type AccessResult } from './base.page';

/** Number of records in a company-data answer whose credential field is filled. Never holds a value. */
export interface CredentialCounts {
  /** The answer is a successful company-data answer. */
  received: boolean;
  passwordHash: number;
  securityStamp: number;
  pointOfSalePassword: number;
}

/** Counts the filled credential fields anywhere in a `/Admin/RetailerData/<id>` answer. */
export async function countCredentials(response: Response): Promise<CredentialCounts> {
  const body = (await response.json().catch(() => null)) as { Success?: boolean } | null;
  const filled = (node: unknown, field: string): number => {
    if (node === null || typeof node !== 'object') return 0;
    return Object.entries(node).reduce(
      (sum, [key, value]) => sum + (key === field && value ? 1 : 0) + filled(value, field),
      0,
    );
  };
  return {
    received: response.ok() && body?.Success === true,
    passwordHash: filled(body, 'PasswordHash'),
    securityStamp: filled(body, 'SecurityStamp'),
    pointOfSalePassword: filled(body, 'PointOfSalePassword'),
  };
}

/**
 * Super User company detail (`/Admin/Details/<id>`, `0` = Add form).
 * Locators: qa/exploration/super-user-company-detail.locators.md.
 */
export class CompanyDetailPage extends BasePage {
  static readonly TABS = [
    'Details',
    'Contact Info',
    'Users',
    'Modules',
    'Currency',
    'Accounting',
    'Misc Config',
    'Sync Account',
    'Registers',
    'Imports',
    'Credit Cards',
    'R2R Copy Product',
    'Messages',
  ] as const;

  readonly path: string;
  readonly companyId?: number | string;

  readonly tablist: Locator;
  readonly tabs: Locator;
  readonly activePanel: Locator;
  // Details tab — General Information
  readonly generalInformationHeading: Locator;
  readonly accountNumberInput: Locator;
  readonly nameInput: Locator;
  readonly companyCodeInput: Locator;
  readonly descriptionInput: Locator;
  readonly companyTypeSelect: Locator;
  readonly retailerGroupNamesList: Locator;
  readonly selectGroupNamesButton: Locator;
  readonly enabledButton: Locator;
  readonly activeButton: Locator;
  readonly infoButton: Locator;
  readonly companyImageHeading: Locator;
  readonly chooseFileButton: Locator;
  // Details tab — Sub Retailers (HQ only) and the Save action below it
  readonly subRetailers: SubRetailersComponent;
  readonly detailsSaveButton: Locator;
  // Modules tab
  readonly modules: ModulesTabComponent;
  // R2R Copy Product tab
  readonly r2rCopyProduct: R2RCopyProductTabComponent;
  /** Users tab grid (Last Name, First Name, User Name, User Number, Roles). */
  readonly usersGrid: DataGridComponent;
  readonly notFoundToast: Locator;
  /** A Windows path such as `D:\inetpub\…` on the page. */
  readonly serverPathText: Locator;

  constructor(page: Page, companyId?: number | string) {
    super(page);
    this.companyId = companyId;
    this.path = `/Admin/Details/${companyId ?? ''}`;
    this.tablist = page.getByRole('tablist');
    this.tabs = this.tablist.getByRole('tab');
    this.activePanel = page.getByRole('tabpanel');
    this.generalInformationHeading = page.getByRole('heading', {
      name: 'General Information',
      level: 4,
    });
    this.accountNumberInput = page.getByRole('textbox', { name: 'Account #' });
    // The required asterisk is part of the accessible name.
    this.nameInput = page.getByRole('textbox', { name: 'Name *' });
    this.companyCodeInput = page.getByRole('textbox', { name: 'Company Code *' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Description' });
    this.companyTypeSelect = page.getByRole('combobox', { name: /^Company Type \*/ });
    this.retailerGroupNamesList = page.getByRole('listbox', { name: 'Retailer Group Names' });
    this.selectGroupNamesButton = page.getByRole('button', { name: 'Select Group Names' });
    this.enabledButton = this.activePanel.getByRole('button', { name: 'Enabled' });
    // Name carries an icon glyph (" Active "), so exact matching finds nothing; scope to the panel.
    this.activeButton = this.activePanel.getByRole('button', { name: 'Active' });
    this.infoButton = this.activePanel.getByRole('button', { name: 'Info' });
    this.companyImageHeading = page.getByRole('heading', {
      name: 'Company Image (Displayed only on receipts)',
    });
    this.chooseFileButton = page.getByRole('button', { name: 'Choose File' });
    this.subRetailers = new SubRetailersComponent(page);
    // Not a button role: <a class="btn" data-bind="click: SaveChanges"> without href
    // (su-hq-sub-retailers.locators.md). Exact text excludes "Save & Continue".
    this.detailsSaveButton = this.activePanel.getByText('Save', { exact: true });
    this.modules = new ModulesTabComponent(page);
    this.r2rCopyProduct = new R2RCopyProductTabComponent(page);
    // Only the shown tab's table is exposed to role queries.
    this.usersGrid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'User Number' }) }),
      'There are no users matching your search.',
    );
    this.notFoundToast = page.getByRole('alert').getByText('Could not find company with given id');
    this.serverPathText = page.getByText(/[A-Z]:\\\w+\\/);
  }

  /** Validation message of an empty required field, e.g. "Company Name is required." (Q-SU-009). */
  requiredMessage(field: 'Company Name' | 'Company Code' | 'Company Type'): Locator {
    return this.page.getByText(`${field} is required.`);
  }

  /** Sends a read-only portal data request with the session of this page and without following redirects. */
  private async requestData(
    path: string,
    form: Record<string, string | number> = {},
  ): Promise<AccessResult> {
    return checkAccess(() =>
      this.page.request.post(path, {
        headers: { 'X-Requested-With': 'XMLHttpRequest' },
        form,
        maxRedirects: 0,
      }),
    );
  }

  private get requiredCompanyId(): number | string {
    if (this.companyId === undefined) throw new Error('This request needs a company id');
    return this.companyId;
  }

  /** Registers tab request: registers of this company. */
  async requestRegisters(): Promise<AccessResult> {
    return this.requestData('/Configuration/SearchRegistersSuperAdmin', {
      PageSize: 10,
      PageNumber: 0,
      PrimarySort: 'Name',
      RetailerId: this.requiredCompanyId,
    });
  }

  /** Accounting tab request: accounting department settings of this company. */
  async requestAccountingDepartments(): Promise<AccessResult> {
    return this.requestData('/Admin/GetAccountingConfigurationsDepartmentData', {
      id: this.requiredCompanyId,
    });
  }

  /** The portal's own data requests: listing, company data, module groups and accounting. */
  async requestPortalData(): Promise<Record<string, AccessResult>> {
    const id = this.requiredCompanyId;
    return {
      listing: await this.requestData('/Admin/IndexData', { PageSize: 10, PageNumber: 0 }),
      'company data': await this.requestData(`/Admin/RetailerData/${id}`),
      'module groups': await this.requestData(`/Admin/GetModuleGroups/${id}`),
      accounting: await this.requestData('/Admin/LoadAccounting', { id }),
    };
  }

  /** Requests a portal page without following redirects. */
  async requestPortalPage(path: string): Promise<AccessResult> {
    return checkAccess(() => this.page.request.get(path, { maxRedirects: 0 }));
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Admin\/Details\/\d+/);
    await expect(this.tablist).toBeVisible({ timeout: 30_000 });
    // Company data loads behind the global AJAX loader, which intercepts tab clicks until it hides.
    await this.waitForIdle();
  }

  /**
   * Opens the company and waits until its Details data is applied: the Sub Retailers toggles are set
   * only after `POST /Admin/RetailerData/<id>` and both `POST /Admin/RetailerListByType` calls (master and
   * sub list) have finished (`$.when(getData, getMaster, getSub)`, retailer-module-pages.locators.md).
   * Reading the toggles earlier returns a false `toggle-inactive`. Requires a company id.
   */
  async openWithSubRetailers(): Promise<SubRetailersComponent> {
    await this.openWithCompanyData();
    await expect(this.subRetailers.heading).toBeVisible();
    return this.subRetailers;
  }

  /**
   * Opens the company and waits for its data (`RetailerData`) and both retailer lists; afterwards the
   * Status buttons and Sub Retailers toggles show the saved state. Requires a company id.
   */
  async openWithCompanyData(): Promise<void> {
    if (this.companyId === undefined) throw new Error('openWithCompanyData() needs a company id');
    const dataPath = `/Admin/RetailerData/${this.companyId}`;
    const isPost = (response: Response, pathname: string): boolean =>
      response.request().method() === 'POST' && new URL(response.url()).pathname === pathname;
    // Web-first wait on the real responses (registered before the navigation starts) instead of polling
    // an event counter: resolves as soon as RetailerData and both RetailerListByType calls answered.
    let lists = 0;
    const dataLoaded = this.page.waitForResponse((r) => isPost(r, dataPath), { timeout: 30_000 });
    const listsLoaded = this.page.waitForResponse(
      (r) => {
        if (isPost(r, '/Admin/RetailerListByType')) lists += 1;
        return lists >= 2;
      },
      { timeout: 30_000 },
    );
    await Promise.all([dataLoaded, listsLoaded, this.goto()]);
    await this.waitForIdle();
  }

  /**
   * Details tab → **Status** → **Enabled** and **Active** (Q-RTL-016 activation control). Idempotently
   * brings both buttons to `on`: clicks only the differing ones, saves once, reopens the company and
   * verifies the class after the data reload. Returns true when something was saved. Requires a company
   * id. Locators: qa/exploration/distribu-houston-status.locators.md.
   */
  async setStatusOn(on: boolean): Promise<boolean> {
    await this.openWithCompanyData();
    // "Enabled" is disabled while "Active" is off (`enable: RetailerEnabledButtonEnabled`, verified via
    // MCP 2026-12-10): switch on Active → Enabled, switch off Enabled → Active.
    const buttons = on
      ? [this.activeButton, this.enabledButton]
      : [this.enabledButton, this.activeButton];
    const differing: Locator[] = [];
    for (const button of buttons) {
      if (((await this.statusState(button)) === 'toggle-active') !== on) differing.push(button);
    }
    if (differing.length === 0) return false;
    for (const button of differing) {
      await expect(button).toBeEnabled();
      await button.click();
      await this.expectStatus(button, on);
    }
    await this.saveDetails();
    await this.openWithCompanyData();
    for (const button of buttons) await this.expectStatus(button, on);
    return true;
  }

  async expectStatus(button: Locator, on: boolean): Promise<void> {
    await expect(button).toHaveClass(on ? /\btoggle-active\b/ : /\btoggle-inactive\b/);
  }

  /** True when both Status buttons (Enabled, Active) are on — read after `openWithCompanyData()`. */
  async isStatusOn(): Promise<boolean> {
    return (
      (await this.statusState(this.enabledButton)) === 'toggle-active' &&
      (await this.statusState(this.activeButton)) === 'toggle-active'
    );
  }

  /**
   * Details tab **Save** → `POST /Admin/SaveRetailer` (success toast "Account successfully updated")
   * → redirect to the Company Listing (`goBackToList`). Fails when the save response is not a success.
   */
  async saveDetails(): Promise<void> {
    // SaveRetailer is followed by a redirect to /Admin/Index, after which the browser drops the
    // response body. The request is passed through a route so the JSON is read before the redirect.
    const isSave = (url: URL): boolean => url.pathname === '/Admin/SaveRetailer';
    let status = 0;
    let body: { Success?: boolean; Message?: string } | undefined;
    const passThrough = async (route: Route): Promise<void> => {
      const response = await route.fetch();
      body = (await response.json().catch(() => undefined)) as typeof body;
      status = response.status();
      await route.fulfill({ response });
    };
    await this.page.route(isSave, passThrough);
    try {
      await this.detailsSaveButton.click();
      await expect.poll(() => status, { timeout: 30_000 }).not.toBe(0);
    } finally {
      await this.page.unroute(isSave, passThrough);
    }
    expect(status, 'POST /Admin/SaveRetailer status').toBeLessThan(400);
    expect(body?.Success, `SaveRetailer: ${body?.Message ?? ''}`).toBe(true);
    await expect(this.page).toHaveURL(/\/Admin\/Index/, { timeout: 30_000 });
  }

  /**
   * Idempotently brings one Sub Retailers toggle of this HQ to the wanted state: saves only when it
   * differs, then reopens the company and verifies the class after the data reload.
   * Returns true when something was saved.
   */
  async setSubRetailerSelected(name: string, selected: boolean): Promise<boolean> {
    return this.setSubRetailersSelected({ [name]: selected });
  }

  /**
   * Same as `setSubRetailerSelected` for several Sub Retailers toggles with one Save
   * (e.g. `{ 'Distribu-Houston': false, Evolve: false }`). Returns true when something was saved.
   */
  async setSubRetailersSelected(wanted: Readonly<Record<string, boolean>>): Promise<boolean> {
    const subRetailers = await this.openWithSubRetailers();
    const entries = Object.entries(wanted);
    let changed = false;
    for (const [name, selected] of entries) {
      if ((await subRetailers.isSelected(name)) === selected) continue;
      await subRetailers.toggle(name);
      await subRetailers.expectSelected(name, selected);
      changed = true;
    }
    if (!changed) return false;
    await this.saveDetails();
    await this.openWithSubRetailers();
    for (const [name, selected] of entries) await subRetailers.expectSelected(name, selected);
    return true;
  }

  /** Class-based state of a Details-tab Status button ("Enabled" / "Active"). */
  async statusState(button: Locator): Promise<'toggle-active' | 'toggle-inactive'> {
    const classes = (await button.getAttribute('class')) ?? '';
    return /\btoggle-active\b/.test(classes) ? 'toggle-active' : 'toggle-inactive';
  }

  /** Company name heading (an empty h2 precedes it on every SU page, so always pass the name). */
  heading(companyName: string): Locator {
    return this.page.getByRole('heading', { name: companyName, level: 2 });
  }

  /** Company data loads asynchronously and can take > 10 s on QA under parallel load. */
  async expectCompany(companyName: string): Promise<void> {
    await expect(this.heading(companyName)).toBeVisible({ timeout: 30_000 });
  }

  tab(name: string): Locator {
    return this.tablist.getByRole('tab', { name, exact: true });
  }

  async tabNames(): Promise<string[]> {
    return (await this.tabs.allInnerTexts()).map((t) => t.trim());
  }

  /** Selected option of the Company Type select. */
  companyTypeOption(label: string): Locator {
    return this.companyTypeSelect.getByRole('option', { name: label, exact: true, selected: true });
  }

  /** Opens a tab; Bootstrap marks the shown tab with aria-expanded="true". */
  async openTab(name: string): Promise<void> {
    await this.waitForIdle();
    // Generous timeout: the loader can re-appear while company data is still loading.
    await this.tab(name).click({ timeout: 30_000 });
    await expect(this.tab(name)).toHaveAttribute('aria-expanded', 'true');
    await expect(this.activePanel.first()).toBeVisible();
  }

  async openModulesTab(): Promise<ModulesTabComponent> {
    await this.openTab('Modules');
    await this.modules.waitUntilLoaded();
    return this.modules;
  }

  /**
   * Idempotently brings one module item to the wanted state: opens this company's Modules tab and,
   * only if the state differs, toggles the item, clicks Save Modules and reopens the tab to verify.
   * Requires the page object to be built with a company id. Returns true when something was saved.
   */
  /**
   * Idempotently selects several module items: opens this company's Modules tab once, toggles only
   * the items that are not selected, saves once and reopens the tab to verify. Requires a company id.
   * Returns the items that were saved (empty when everything was already selected).
   */
  async ensureModulesSelected(
    items: ReadonlyArray<{ section: string; item: string }>,
  ): Promise<string[]> {
    await this.goto();
    const modules = await this.openModulesTab();
    const missing: Array<{ section: string; item: string }> = [];
    for (const entry of items) {
      if (!(await modules.isSelected(entry.section, entry.item))) missing.push(entry);
    }
    if (missing.length > 0) {
      for (const { section, item } of missing) {
        await modules.toggle(section, item);
        await modules.expectSelected(section, item, true);
      }
      await modules.save();
      await this.goto();
      await this.openModulesTab();
    }
    for (const { section, item } of items) await modules.expectSelected(section, item, true);
    return missing.map(({ section, item }) => `${section} → ${item}`);
  }

  async setModuleSelected(section: string, item: string, selected: boolean): Promise<boolean> {
    await this.goto();
    const modules = await this.openModulesTab();
    if ((await modules.isSelected(section, item)) === selected) return false;
    await modules.toggle(section, item);
    await modules.expectSelected(section, item, selected);
    await modules.save();
    await this.goto();
    await this.openModulesTab();
    await modules.expectSelected(section, item, selected);
    return true;
  }
}
