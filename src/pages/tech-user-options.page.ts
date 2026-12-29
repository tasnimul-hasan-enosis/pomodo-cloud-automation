import { expect, type Locator, type Page } from '@playwright/test';
import { SidebarMenuComponent } from '../components/sidebar-menu.component';
import { BasePage, readServiceResult, type ServiceResult } from './base.page';

/**
 * Configuration → Tech Control → Tech User Config Options (`/Configuration/TechUserOptions`), tabbed
 * layout (Inventory, Payment Types & Credit Cards, File Uploads, PO Import, API).
 * Locators: qa/exploration/configuration.locators.md → "Tech User Config Options".
 *
 * Toggles expose their state only through the class (`toggle-active` / `toggle-inactive`), not via
 * `aria-pressed`. Tender / credit-card settings are never changed.
 */
export class TechUserOptionsPage extends BasePage {
  static readonly TITLE = 'Tech User Options';
  static readonly TABS = [
    'Inventory',
    'Payment Types & Credit Cards',
    'File Uploads',
    'PO Import',
    'API',
  ] as const;
  /** Class of a toggle that is switched on. */
  static readonly ON_CLASS = /\btoggle-active\b/;
  /** Request sent by Save & Continue on the PO Import tab (verified 2026-12-11). */
  static readonly SAVE_PO_IMPORT_PATH = '/Configuration/SavePOImportTechConfigOptions';
  /** Any save request of the page (`/Configuration/Save…`). */
  static readonly SAVE_PATH_PATTERN = /^\/Configuration\/Save/;
  /** Request that loads the stored options of all tabs. */
  static readonly OPTIONS_PATH = '/Configuration/GetTechUserConfigOptions';
  /** Harmless toggle used by the Save/Cancel test cases (PO Import tab). */
  static readonly GENERIC_UPLOAD = 'Enable Generic Upload';

  readonly path = '/Configuration/TechUserOptions';

  readonly heading: Locator;
  readonly sidebar: SidebarMenuComponent;
  /** The visible tab panel (hidden panels are not in the accessibility tree). */
  readonly activePanel: Locator;
  readonly saveAndContinueButton: Locator;
  readonly cancelButton: Locator;
  readonly addPartnerButton: Locator;
  readonly partnerApiDocsLink: Locator;
  readonly storageTierSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Tech User Config Options', level: 3 });
    this.sidebar = new SidebarMenuComponent(page);
    this.activePanel = page.getByRole('tabpanel');
    this.saveAndContinueButton = this.activePanel.getByRole('button', { name: 'Save & Continue' });
    this.cancelButton = this.activePanel.getByRole('button', { name: 'Cancel' });
    this.addPartnerButton = page.getByRole('button', { name: 'Add Partner' });
    this.partnerApiDocsLink = page.getByRole('link', {
      name: 'View the Partner API documentation',
    });
    this.storageTierSelect = page.getByRole('combobox', { name: 'Storage Tier' });
  }

  tab(name: string): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  /** Toggle button by its label, e.g. "Enable Generic Upload". */
  toggle(name: string): Locator {
    return this.page.getByRole('button', { name });
  }

  /** Text-only option of the Inventory tab (rendered as a generic, not a button). */
  inventoryOption(name: string): Locator {
    return this.page.getByText(name, { exact: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(TechUserOptionsPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }

  /** Opens the page and waits until the stored options have been loaded into the toggles. */
  async open(): Promise<void> {
    const loaded = this.page.waitForResponse((r) =>
      r.url().includes(TechUserOptionsPage.OPTIONS_PATH),
    );
    await this.goto();
    await (await loaded).finished();
    await this.waitForIdle();
  }

  /** Sends the page's read-only settings request with the session of the signed-in user (access check). */
  async requestOptions(): Promise<ServiceResult> {
    const response = await this.page.request.post(TechUserOptionsPage.OPTIONS_PATH, {
      headers: { 'X-Requested-With': 'XMLHttpRequest' },
    });
    return readServiceResult(response);
  }

  /**
   * Shows a tab. Its content is in the DOM already (hidden), so role locators of that content wait
   * until the panel is visible; callers assert the content they need.
   */
  async openTab(name: string): Promise<void> {
    await this.tab(name).click();
  }

  async isOn(toggle: Locator): Promise<boolean> {
    return TechUserOptionsPage.ON_CLASS.test((await toggle.getAttribute('class')) ?? '');
  }

  async expectToggle(toggle: Locator, on: boolean): Promise<void> {
    if (on) await expect(toggle).toHaveClass(TechUserOptionsPage.ON_CLASS);
    else await expect(toggle).not.toHaveClass(TechUserOptionsPage.ON_CLASS);
  }

  /** Clicks a toggle once (no save) and waits until its state has flipped. */
  async flip(toggle: Locator): Promise<void> {
    const wasOn = await this.isOn(toggle);
    await toggle.click();
    await this.expectToggle(toggle, !wasOn);
  }

  /** Cancel of the visible tab: leaves to `/Configuration/Index` without saving. */
  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await expect(this.page).toHaveURL(/\/Configuration\/Index/, { timeout: 30_000 });
  }

  /** Clicks Save & Continue on the PO Import tab and waits for the save response. */
  async savePoImport(): Promise<void> {
    await this.savingPoImport(() => this.saveAndContinueButton.click());
  }

  /** Double-clicks Save & Continue on the PO Import tab and waits for the (first) save response. */
  async savePoImportWithDoubleClick(): Promise<void> {
    await this.savingPoImport(() => this.saveAndContinueButton.dblclick());
  }

  /**
   * Restore helper: makes the stored state of a PO Import toggle equal `on` (saves only when it
   * differs) and verifies it after reopening the page.
   */
  async ensurePoImportToggleStored(name: string, on: boolean): Promise<void> {
    const toggle = this.toggle(name);
    await this.open();
    await this.openTab('PO Import');
    if ((await this.isOn(toggle)) !== on) {
      await this.flip(toggle);
      await this.savePoImport();
      await this.open();
      await this.openTab('PO Import');
    }
    await this.expectToggle(toggle, on);
  }

  private async savingPoImport(action: () => Promise<void>): Promise<void> {
    const saved = this.page.waitForResponse(
      (r) =>
        r.request().method() === 'POST' &&
        new URL(r.url()).pathname === TechUserOptionsPage.SAVE_PO_IMPORT_PATH,
    );
    await action();
    await (await saved).finished();
    await this.waitForIdle();
  }
}
