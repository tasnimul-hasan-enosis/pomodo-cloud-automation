import type { Locator, Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Primary navigation bar.
 * STARTER COMPONENT — adapt the root locator to your app using the locator map
 * produced by the explore-live-app skill (qa/exploration/*.locators.md).
 */
export class NavbarComponent extends BaseComponent {
  constructor(page: Page, root: Locator = page.getByRole('navigation').first()) {
    super(page, root);
  }

  link(name: string | RegExp): Locator {
    return this.root.getByRole('link', { name });
  }

  async goTo(name: string | RegExp): Promise<void> {
    await this.link(name).click();
  }

  /** Opens the user/account menu if your app has one (e.g. "Account", "Profile"). */
  async openUserMenu(name: string | RegExp = /account|profile|user menu/i): Promise<void> {
    await this.root.getByRole('button', { name }).click();
  }
}
