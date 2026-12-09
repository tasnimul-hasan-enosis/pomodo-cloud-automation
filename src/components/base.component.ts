import { expect, type Locator, type Page } from '@playwright/test';

/**
 * BaseComponent — a reusable piece of UI that appears on many pages
 * (navbar, modal, data table, toast...).
 *
 * Every component is scoped to a `root` locator so its child locators never
 * leak outside it. Pages COMPOSE components; components never know which
 * page they live on.
 */
export abstract class BaseComponent {
  protected readonly page: Page;
  readonly root: Locator;

  protected constructor(page: Page, root: Locator) {
    this.page = page;
    this.root = root;
  }

  async expectVisible(): Promise<void> {
    await expect(this.root).toBeVisible();
  }

  async expectHidden(): Promise<void> {
    await expect(this.root).toBeHidden();
  }

  async isVisible(): Promise<boolean> {
    return this.root.isVisible();
  }
}
