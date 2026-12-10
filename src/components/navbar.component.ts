import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';
import { UserMenuComponent } from './user-menu.component';

/**
 * Top navigation bar of every signed-in page (retailer app and Super User portal).
 * Locators: qa/exploration/app-shell.locators.md, super-user-company-listing.locators.md.
 *
 * The root is the navigation landmark that holds the "Home" link: Super User pages also contain
 * letter-bar navigations (All, 0-9, A–Z), so a bare `getByRole('navigation')` is ambiguous there.
 * The Home link is matched with `includeHidden` so the root also resolves while the navbar is
 * collapsed behind **Toggle navigation** (768 px / 375 px, Q-HOME-015).
 *
 * Navbar entries are configured per company by the Super User (QA decision 2026-12-10): callers check
 * "for each entry shown" (`isShown`), never a fixed list.
 */
export class NavbarComponent extends BaseComponent {
  /** Class of the active module link (no aria-current, OBS-018); Home itself is never marked. */
  static readonly ACTIVE_CLASS = /\bselected-header-menu\b/;

  readonly userMenu: UserMenuComponent;
  /** Hamburger shown at narrow viewports instead of the entries. */
  readonly toggleNavigationButton: Locator;

  constructor(page: Page, root?: Locator) {
    super(
      page,
      root ??
        page.getByRole('navigation').filter({
          has: page.getByRole('link', { name: 'Home', exact: true, includeHidden: true }),
        }),
    );
    this.userMenu = new UserMenuComponent(page, this.root);
    this.toggleNavigationButton = this.root.getByRole('button', { name: 'Toggle navigation' });
  }

  link(name: string | RegExp, exact = true): Locator {
    return this.root.getByRole('link', { name, exact });
  }

  async goTo(name: string | RegExp): Promise<void> {
    await this.link(name).click();
  }

  /**
   * True when the top-level entry is shown for the signed-in company (waits for the navbar first).
   * At narrow viewports expand the menu (`expandCollapsed`) before asking.
   */
  async isShown(name: string): Promise<boolean> {
    await expect(this.root).toBeVisible({ timeout: 30_000 });
    return (await this.link(name).count()) > 0;
  }

  /** True when the entry is a dropdown toggle (href "#", e.g. CWC "Orders") rather than a plain link. */
  async isDropdown(name: string): Promise<boolean> {
    return (await this.link(name).first().getAttribute('href')) === '#';
  }

  /**
   * Link inside an expanded navbar dropdown (e.g. Orders → Orders). Dropdown items live in a nested
   * list, which keeps them apart from the top-level toggle with the same name.
   */
  dropdownItem(name: string): Locator {
    return this.root
      .getByRole('listitem')
      .getByRole('list')
      .getByRole('link', { name, exact: true });
  }

  /**
   * Expands a navbar dropdown such as "Orders" (the toggle is a link with href "#"). `.first()`: once
   * open, the child "Orders" link has the same name; the toggle precedes it in DOM order.
   */
  async openDropdown(name: string): Promise<void> {
    const toggle = this.link(name).first();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  }

  /** Opens a dropdown and clicks one of its items, e.g. ('Orders', 'Virtual Terminal'). */
  async openDropdownItem(dropdown: string, item: string): Promise<void> {
    await this.openDropdown(dropdown);
    await this.dropdownItem(item).click();
  }

  /** The subset of `names` shown for the signed-in company, in the given order. */
  async shownEntries(names: readonly string[]): Promise<string[]> {
    const shown: string[] = [];
    for (const name of names) if (await this.isShown(name)) shown.push(name);
    return shown;
  }

  /** Opens the dropdown and tells whether it lists `item` (e.g. Orders → Virtual Terminal). */
  async dropdownHasItem(dropdown: string, item: string): Promise<boolean> {
    await this.openDropdown(dropdown);
    return (await this.dropdownItem(item).count()) > 0;
  }

  /** At a narrow viewport: clicks **Toggle navigation** and waits until the entries are listed. */
  async expandCollapsed(): Promise<void> {
    await this.toggleNavigationButton.click();
    await expect(this.link('Home')).toBeVisible();
  }

  /** Select / list controls inside the navbar (a company switcher would be one); none exist today. */
  switchers(): Locator {
    return this.root.getByRole('combobox').or(this.root.getByRole('listbox'));
  }

  /** Opens the user/account menu. */
  async openUserMenu(): Promise<void> {
    await this.userMenu.open();
  }
}
