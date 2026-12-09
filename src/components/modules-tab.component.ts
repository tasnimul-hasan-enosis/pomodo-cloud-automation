import { expect, type Locator, type Page } from '@playwright/test';
import { escapeRegExp } from '../pages/base.page';
import { BaseComponent } from './base.component';

/**
 * Super User company detail → Modules tab. Locators: super-user-company-detail.locators.md.
 *
 * Module items are `<a class="btn toggle-active|toggle-inactive">` without href: no role, not focusable,
 * state only in the `active` class (suspected defect D4). They are located by tag + exact text inside
 * their section, because the same label exists in several sections (e.g. Reports → "Orders*").
 */
export class ModulesTabComponent extends BaseComponent {
  static readonly BANNER =
    'For testing purposes, the system is configured to allow access to all modules. You can still save changes here, but no matter what is set, the company can access all modules.';

  static readonly SECTIONS = [
    'Reports',
    'Core Modules',
    'Inventory',
    'Products & Inventory',
    'Company Control',
    'User Control',
    'Order/Sales Control',
    'Customer Control',
    'Shipping & Delivery Control',
    'Desktop Pos',
    'Business Monitor',
    'Warehouse',
    'Support',
    'Package Types',
    'Cloud Credit Cards',
    'Age Verification',
    'E-Commerce',
  ] as const;

  readonly banner: Locator;
  readonly legend: Locator;
  readonly saveButton: Locator;
  /** Items whose label ends with "*" (= module not yet available). */
  readonly starredItems: Locator;
  /** Every selected item in the tab (state is only exposed as a CSS class). */
  readonly selectedItems: Locator;

  constructor(page: Page) {
    super(page, page.getByRole('tabpanel'));
    this.banner = this.root.getByText(
      'For testing purposes, the system is configured to allow access to all modules.',
    );
    this.legend = this.root.getByText('* = Module not yet available');
    // Not a button role: <a class="btn" data-bind="click: SaveModules"> without href.
    this.saveButton = page.getByText('Save Modules', { exact: true });
    // CSS justified: module items have no role/name of their own (see class comment).
    // eslint-disable-next-line playwright/no-raw-locators
    this.starredItems = this.root.locator('a', { hasText: /\*\s*$/ });
    // CSS justified: the selected state exists only as the `toggle-active` class.
    // eslint-disable-next-line playwright/no-raw-locators
    this.selectedItems = this.root.locator('a.toggle-active');
  }

  sectionHeading(name: string): Locator {
    return this.root.getByRole('heading', { name, exact: true, level: 4 });
  }

  /** Innermost box that contains the section heading (verified unique per section). */
  section(name: string): Locator {
    // CSS justified: sections are plain <div> boxes identified only by their h4 heading.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.root
      .locator('div', {
        // `has` is evaluated relative to each div, so the inner locator must start from the page.
        has: this.page.getByRole('heading', { name, exact: true, level: 4 }),
      })
      .last();
  }

  item(section: string, label: string): Locator {
    // CSS justified: module items are <a> without href → no role (see class comment).
    // eslint-disable-next-line playwright/no-raw-locators
    return this.section(section).locator('a', {
      hasText: new RegExp(`^\\s*${escapeRegExp(label)}\\s*$`),
    });
  }

  /**
   * What an accessible module toggle would expose (checkbox or switch with a checked state). Used by
   * 04-SU-MOD-06 to assert the a11y contract; today the items have no such role (D4).
   */
  accessibleToggle(section: string, label: string): Locator {
    const scope = this.section(section);
    return scope
      .getByRole('checkbox', { name: label, exact: true })
      .or(scope.getByRole('switch', { name: label, exact: true }));
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.saveButton).toBeVisible();
    await expect(this.sectionHeading('Core Modules')).toBeVisible();
    await expect(this.item('Core Modules', 'Orders')).toBeVisible({ timeout: 30_000 });
  }

  /** Selected items inside one section (state is only exposed as the `toggle-active` class). */
  selectedInSection(section: string): Locator {
    // CSS justified: the selected state exists only as the `toggle-active` class.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.section(section).locator('a.toggle-active');
  }

  async isSelected(section: string, label: string): Promise<boolean> {
    const classes = (await this.item(section, label).getAttribute('class')) ?? '';
    return /\btoggle-active\b/.test(classes);
  }

  async expectSelected(section: string, label: string, selected = true): Promise<void> {
    const item = this.item(section, label);
    if (selected) await expect(item).toHaveClass(/\btoggle-active\b/);
    else await expect(item).toHaveClass(/\btoggle-inactive\b/);
  }

  async toggle(section: string, label: string): Promise<void> {
    await this.item(section, label).click();
  }

  /** Labels of all selected items (sorted) — a comparable snapshot of the whole selection. */
  async selectionSnapshot(): Promise<string[]> {
    return (await this.selectedItems.allInnerTexts())
      .map((t) => t.replace(/\s+/g, ' ').trim())
      .sort();
  }

  /** Clicks Save Modules; the app redirects to the Company Listing without a message. */
  async save(): Promise<void> {
    await this.saveButton.click();
    await expect(this.page).toHaveURL(/\/Admin\/Index/, { timeout: 30_000 });
  }

  /** Double-clicks Save Modules (04-SU-MOD-05) and waits for the redirect to the listing. */
  async doubleClickSave(): Promise<void> {
    await this.saveButton.dblclick();
    await expect(this.page).toHaveURL(/\/Admin\/Index/, { timeout: 30_000 });
  }

  /**
   * Counts Save Modules requests (`POST /Admin/SaveRetailerModules/<id>`, recorded 2026-12-09 in
   * super-user-company-detail.locators.md) from now on.
   */
  trackSaveRequests(): { count: () => number } {
    let saves = 0;
    this.page.on('request', (request) => {
      if (request.method() === 'POST' && /\/Admin\/SaveRetailerModules\//.test(request.url())) {
        saves += 1;
      }
    });
    return { count: () => saves };
  }
}
