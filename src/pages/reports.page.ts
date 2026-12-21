import { expect, type Locator, type Page } from '@playwright/test';
import { SidebarMenuComponent, glyphName } from '../components/sidebar-menu.component';
import { BasePage } from './base.page';

/**
 * Reports landing page (`/MyHub/Index`, title "Pomodo Reports"): report categories are the sections of
 * the accordion sidebar. Locators: qa/exploration/retailer-module-pages.locators.md.
 */
export class ReportsPage extends BasePage {
  static readonly TITLE = 'Pomodo Reports';
  readonly path = '/MyHub/Index';

  readonly heading: Locator;
  readonly categories: SidebarMenuComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Pomodo Reports', level: 3 });
    this.categories = new SidebarMenuComponent(page);
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(ReportsPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
  }

  async categoryNames(): Promise<string[]> {
    return this.categories.sectionNames();
  }

  /** Opens a route of the Reports area by URL without asserting that it rendered (anonymous redirects). */
  async visitPath(path: string): Promise<void> {
    await this.page.goto(path);
  }

  /** Expands one category and asserts its report links (names without glyphs, in order). */
  async expectCategoryReports(category: string, reports: readonly string[]): Promise<void> {
    await this.categories.expand(category);
    await expect(this.categories.links, `${category} reports`).toHaveText(reports.map(glyphName));
  }
}
