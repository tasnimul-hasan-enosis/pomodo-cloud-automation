import { expect, type Locator, type Page } from '@playwright/test';
import { ModulesTabComponent } from '../components/modules-tab.component';
import { BasePage } from './base.page';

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
  // Modules tab
  readonly modules: ModulesTabComponent;

  constructor(page: Page, companyId?: number | string) {
    super(page);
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
    this.modules = new ModulesTabComponent(page);
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Admin\/Details\/\d+/);
    await expect(this.tablist).toBeVisible({ timeout: 30_000 });
    // Company data loads behind the global AJAX loader, which intercepts tab clicks until it hides.
    await this.waitForIdle();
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
