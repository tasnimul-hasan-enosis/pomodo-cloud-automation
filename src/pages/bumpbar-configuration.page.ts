import { expect, type Locator, type Page } from '@playwright/test';
import { SidebarMenuComponent } from '../components/sidebar-menu.component';
import { BasePage } from './base.page';
import { RestrictedRoutePage } from './restricted-route.page';

/**
 * Configuration → Shipping & Delivery Control → Bumpbar Configuration (`/Configuration/BumpbarConfigure`).
 * A single retailer (CWC) sees the heading "Bumpbar, Delivery Bumpbar"; an HQ sees only
 * "This option is not valid for HQ". Bumpbar content is owned by the Bumpbar test cases.
 * Locators: qa/exploration/configuration.locators.md → "Bumpbar Configuration" / "master_retailer".
 */
export class BumpbarConfigurationPage extends BasePage {
  static readonly TITLE = 'Bumpbar Configuration';
  static readonly HEADING = 'Bumpbar, Delivery Bumpbar';
  readonly path = '/Configuration/BumpbarConfigure';

  readonly heading: Locator;
  readonly notValidForHq: Locator;
  /** Configuration side list (Shipping & Delivery Control opens automatically here). */
  readonly sidebar: SidebarMenuComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: BumpbarConfigurationPage.HEADING, level: 2 });
    this.notValidForHq = page.getByRole('heading', {
      name: RestrictedRoutePage.NOT_VALID_FOR_HQ,
      level: 2,
    });
    this.sidebar = new SidebarMenuComponent(page);
  }

  /** The route renders either the bumpbar heading or the HQ denial (the title differs per company). */
  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Configuration\/BumpbarConfigure/, { timeout: 30_000 });
    await expect(this.heading.or(this.notValidForHq)).toBeVisible({ timeout: 30_000 });
  }
}
