import { expect, type Locator, type Page } from '@playwright/test';
import { escapeRegExp } from '../pages/base.page';
import { BaseComponent } from './base.component';

/**
 * Super User → HQ company (`/Admin/Details/<id>`) → Details tab → right-hand "Sub Retailers" section.
 * Locators: qa/exploration/su-hq-sub-retailers.locators.md.
 *
 * Items are `<a class="btn toggle-active|toggle-inactive" data-bind="toggle: Selected">` without href:
 * no role, not focusable, state only in the class (same pattern as the Modules tab, OBS-014). Before the
 * company data has loaded every item renders `toggle-inactive` — read the state only after
 * `CompanyDetailPage.openWithSubRetailers()` (retailer-module-pages.locators.md).
 */
export class SubRetailersComponent extends BaseComponent {
  readonly heading: Locator;

  constructor(page: Page) {
    // CSS justified: the section is a plain <div> identified only by its h4 heading; `.last()` is the
    // innermost div that contains it (same pattern as the Modules sections).
    // eslint-disable-next-line playwright/no-raw-locators
    const section = page
      .getByRole('tabpanel')
      .locator('div', {
        has: page.getByRole('heading', { name: 'Sub Retailers', level: 4 }),
      })
      .last();
    super(page, section);
    this.heading = page
      .getByRole('tabpanel')
      .getByRole('heading', { name: 'Sub Retailers', level: 4 });
  }

  item(name: string): Locator {
    // CSS justified: toggle items are <a> without href → no role (see class comment).
    // eslint-disable-next-line playwright/no-raw-locators
    return this.root.locator('a', { hasText: new RegExp(`^\\s*${escapeRegExp(name)}\\s*$`) });
  }

  async isSelected(name: string): Promise<boolean> {
    const classes = (await this.item(name).getAttribute('class')) ?? '';
    return /\btoggle-active\b/.test(classes);
  }

  async expectSelected(name: string, selected = true): Promise<void> {
    await expect(this.item(name)).toHaveClass(
      selected ? /\btoggle-active\b/ : /\btoggle-inactive\b/,
    );
  }

  /** Class-based state for reports: 'toggle-active' | 'toggle-inactive'. */
  async state(name: string): Promise<string> {
    const classes = (await this.item(name).getAttribute('class')) ?? '';
    return /\btoggle-active\b/.test(classes) ? 'toggle-active' : 'toggle-inactive';
  }

  async toggle(name: string): Promise<void> {
    await this.item(name).click();
  }
}
