import { expect, type Locator, type Page } from '@playwright/test';
import { SidebarMenuComponent } from '../components/sidebar-menu.component';
import { BasePage } from './base.page';

/**
 * Configuration landing page (`/Configuration/Index`) with its accordion sidebar.
 * Locators: qa/exploration/retailer-module-pages.locators.md → "Accordion sidebar".
 */
export class ConfigurationPage extends BasePage {
  static readonly TITLE = 'Pomodo Configuration';
  static readonly TECH_CONTROL_SECTION = 'Tech Control';
  static readonly TECH_CONTROL_LINKS = [
    'Tech User Config Options',
    'Product Import',
    'Product Pricing Import',
    'Product Markup Import',
    'Vendor Import',
    'Customer Import',
  ] as const;

  readonly path = '/Configuration/Index';

  readonly heading: Locator;
  readonly sidebar: SidebarMenuComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Pomodo Configuration', level: 3 });
    this.sidebar = new SidebarMenuComponent(page);
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(ConfigurationPage.TITLE, { timeout: 30_000 });
    await expect(this.heading).toBeVisible();
    await expect(this.sidebar.sectionButtons.first()).toBeVisible();
  }

  /** Route a side-list link points to; its section must be expanded. */
  async linkRoute(link: string): Promise<string> {
    const href = await this.sidebar.link(link).getAttribute('href');
    return new URL(href ?? '', this.page.url()).pathname;
  }

  /** Expands a section and opens one of its links, e.g. ('Product & Inventory Control', 'R2R Copy Products'). */
  async openLink(section: string, link: string): Promise<void> {
    await this.sidebar.expand(section);
    // The click also waits for the navigation it starts, which can exceed the 10 s action timeout on a slow QA server.
    await this.sidebar.link(link).click({ timeout: 30_000 });
  }
}
