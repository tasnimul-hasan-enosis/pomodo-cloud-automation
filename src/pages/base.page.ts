import { expect, type Page } from '@playwright/test';
import { NavbarComponent } from '../components/navbar.component';
import { ToastComponent } from '../components/toast.component';

/**
 * BasePage — shared behaviour for every full page object.
 *
 * Rules for page objects (see docs/ARCHITECTURE.md):
 *  - One class per page/route. File name: <name>.page.ts
 *  - Expose user INTENTS as methods (login(), addToCart()), not raw clicks.
 *  - Locators come from qa/exploration/*.locators.md (verified via Playwright MCP).
 *  - Reusable widgets are COMPONENTS (src/components), composed here.
 *  - Keep assertions to page-state checks (expectLoaded); business assertions live in specs.
 */
export abstract class BasePage {
  readonly page: Page;
  readonly navbar: NavbarComponent;
  readonly toast: ToastComponent;

  /** Route relative to BASE_URL, e.g. "/login". */
  abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
    this.navbar = new NavbarComponent(page);
    this.toast = new ToastComponent(page);
  }

  async goto(): Promise<this> {
    await this.page.goto(this.path);
    await this.expectLoaded();
    return this;
  }

  /**
   * Waits until no global AJAX loader overlay is visible. The loader (`.ajax-loader`, class `hidden`
   * when idle) covers the page while data loads and intercepts clicks (overlays.locators.md).
   */
  async waitForIdle(timeout = 30_000): Promise<void> {
    // CSS justified: the loader has no role or text (overlays.locators.md → "Reusable components seen").
    // eslint-disable-next-line playwright/no-raw-locators
    const visibleLoaders = this.page.locator('.ajax-loader').filter({ visible: true });
    await expect(visibleLoaders).toHaveCount(0, { timeout });
  }

  /** Opens the route without asserting that it rendered (e.g. to check a redirect). */
  async visit(): Promise<void> {
    await this.page.goto(this.path);
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  /** Browser Back button. */
  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  /** Override to assert a landmark that proves this page has rendered. */
  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(escapeRegExp(this.path)));
  }

  async title(): Promise<string> {
    return this.page.title();
  }
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
