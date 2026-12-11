import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { BasePage } from './base.page';

/**
 * Configuration → Customer Control → Customer Loyalty (`/Configuration/CustomerLoyaltyConfiguration`).
 * Read-only use: Save is never clicked. Locators: qa/exploration/configuration.locators.md →
 * "Customer Loyalty".
 */
export class CustomerLoyaltyPage extends BasePage {
  static readonly TITLE = 'Customer Loyalty';
  static readonly TABS = ['Configuration', 'Products'] as const;
  static readonly EMPTY_STATE = 'There are no reward levels in the system yet.';
  readonly path = '/Configuration/CustomerLoyaltyConfiguration';

  readonly heading: Locator;
  readonly loyaltyOptions: Locator;
  readonly rewardLevels: Locator;
  /**
   * "Points Earned" label of the Sign Up row (the Purchase Products row repeats it). The labels are not
   * associated with their spinbuttons (OBS-025), so the text itself is the check.
   */
  readonly pointsEarnedLabel: Locator;
  readonly rewardNameFilter: Locator;
  readonly rewardPointsFilter: Locator;
  /** Reward levels grid (columns Reward Name, Points, Status, two unnamed action columns). */
  readonly rewardsGrid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Customer Loyalty', level: 3 });
    this.loyaltyOptions = page.getByRole('group', { name: 'Loyalty Options' });
    this.rewardLevels = page.getByRole('group', { name: 'Reward Levels' });
    this.pointsEarnedLabel = page.getByText('Points Earned', { exact: true }).first();
    this.rewardNameFilter = page.getByRole('textbox', { name: 'Reward Name' });
    this.rewardPointsFilter = page.getByRole('spinbutton', { name: 'Reward Points' });
    this.rewardsGrid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Reward Name' }) }),
      CustomerLoyaltyPage.EMPTY_STATE,
    );
  }

  tab(name: string): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  /** Option toggle, e.g. "Active at POS", "Round-Down" (buttons without aria-pressed). */
  option(name: string): Locator {
    return this.page.getByRole('button', { name });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(CustomerLoyaltyPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }
}
