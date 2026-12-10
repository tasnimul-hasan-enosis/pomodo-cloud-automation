import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';
import { UserMenuComponent } from './user-menu.component';

/**
 * Top navigation bar of every signed-in page (retailer app and Super User portal).
 * Locators: qa/exploration/app-shell.locators.md, super-user-company-listing.locators.md.
 *
 * The root is the navigation landmark that holds the "Home" link: Super User pages also contain
 * letter-bar navigations (All, 0-9, A–Z), so a bare `getByRole('navigation')` is ambiguous there.
 */
export class NavbarComponent extends BaseComponent {
  readonly userMenu: UserMenuComponent;

  constructor(page: Page, root?: Locator) {
    super(
      page,
      root ??
        page
          .getByRole('navigation')
          .filter({ has: page.getByRole('link', { name: 'Home', exact: true }) }),
    );
    this.userMenu = new UserMenuComponent(page, this.root);
  }

  link(name: string | RegExp, exact = true): Locator {
    return this.root.getByRole('link', { name, exact });
  }

  async goTo(name: string | RegExp): Promise<void> {
    await this.link(name).click();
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

  /** Expands a navbar dropdown such as "Orders" (the toggle is a link with href "#"). */
  async openDropdown(name: string): Promise<void> {
    await this.link(name).click();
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
