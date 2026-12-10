import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Configuration → Company Control → Company Details (`/Configuration/Details`) of the selected company.
 * Read-only use. Locators: qa/exploration/hq-sub-retailer-controls.locators.md.
 */
export class RetailerCompanyDetailsPage extends BasePage {
  static readonly TABS = ['Contact Info', 'Data Usage', 'Time Zone', 'Barcode Printing'] as const;
  readonly path = '/Configuration/Details';

  readonly activePanel: Locator;

  constructor(page: Page) {
    super(page);
    this.activePanel = page.getByRole('tabpanel');
  }

  heading(companyName: string): Locator {
    return this.page.getByRole('heading', { name: companyName, level: 3 });
  }

  tab(name: string): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  /** Controls in the visible tab panel whose name points at a status / sub-retailer switch. */
  statusControls(): Locator {
    const name = /enabled?|activ|status|sub.?retailer/i;
    return this.activePanel
      .getByRole('button', { name })
      .or(this.activePanel.getByRole('checkbox', { name }))
      .or(this.activePanel.getByRole('switch', { name }));
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Configuration\/Details/);
    await expect(this.tab('Contact Info')).toBeVisible({ timeout: 30_000 });
  }

  async openTab(name: string): Promise<void> {
    await this.waitForIdle();
    await this.tab(name).click();
    await expect(this.activePanel.first()).toBeVisible();
  }
}
