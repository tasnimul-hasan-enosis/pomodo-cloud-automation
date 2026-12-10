import { expect, type Locator, type Page } from '@playwright/test';
import { HomePage } from './home.page';

/**
 * Widget dashboard (`/Home/Dashboard`) opened from the Home **Dashboard** tile. Same title, clock and
 * greeting as Home, but widget panels instead of the Quick Links tiles; the widget set depends on the
 * user's Home Widgets settings. Locators: qa/exploration/app-shell.locators.md → "Dashboard".
 */
export class DashboardPage extends HomePage {
  static readonly WIDGETS = [
    "Today's Sales Total",
    "Today's Audit Info",
    'Register Info',
    "Today's Top Sellers",
  ] as const;

  override readonly path: string = '/Home/Dashboard';

  /** Any of the known widget headings (level 3). */
  readonly widgetHeadings: Locator;

  constructor(page: Page) {
    super(page);
    this.widgetHeadings = page.getByRole('heading', {
      level: 3,
      name: new RegExp(`^(${DashboardPage.WIDGETS.join('|')})$`),
    });
  }

  widgetHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, level: 3 });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Home\/Dashboard$/, { timeout: 30_000 });
    await expect(this.page).toHaveTitle(HomePage.TITLE);
  }
}
