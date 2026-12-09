import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Super User → Global Settings (`/Admin/GlobalSettings`). View only — the gift card toggle is never
 * clicked (Q-SU-011). Locators: qa/exploration/super-user-options-global-settings.locators.md.
 */
export class GlobalSettingsPage extends BasePage {
  readonly path = '/Admin/GlobalSettings';

  readonly heading: Locator;
  readonly giftCardGroup: Locator;
  readonly giftCardPortalToggle: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Global Settings', level: 3 });
    this.giftCardGroup = page.getByRole('group', { name: 'Gift Card Settings' });
    this.giftCardPortalToggle = page.getByRole('button', {
      name: 'Enable Gift Card Check Balance Portal',
    });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Admin\/GlobalSettings/);
    await expect(this.heading).toBeVisible();
  }
}
