import { expect, type APIResponse, type Locator, type Page, type Response } from '@playwright/test';
import { NavbarComponent } from '../components/navbar.component';
import {
  ConnectionIssueComponent,
  InactivityWarningComponent,
} from '../components/session-overlays.component';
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
  /** Global session overlays rendered into every signed-in page (overlays.locators.md). */
  readonly inactivityWarning: InactivityWarningComponent;
  readonly connectionModal: ConnectionIssueComponent;

  /** Route relative to BASE_URL, e.g. "/login". */
  abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
    this.navbar = new NavbarComponent(page);
    this.toast = new ToastComponent(page);
    this.inactivityWarning = new InactivityWarningComponent(page);
    this.connectionModal = new ConnectionIssueComponent(page);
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
    // The `.loading` spinner inside the panel can be visible while the panel itself has no box (Location Quantities,
    // triage RUN-20261215T121442), so both are checked.
    // eslint-disable-next-line playwright/no-raw-locators
    const visibleLoaders = this.page
      .locator('.ajax-loader, .ajax-loader .loading')
      .filter({ visible: true });
    await expect(visibleLoaders).toHaveCount(0, { timeout });
  }

  /** Opens the route without asserting that it rendered (e.g. to check a redirect). */
  async visit(): Promise<void> {
    await this.page.goto(this.path);
  }

  /** Opens the route and returns the HTTP status of the final document response (0 when none). */
  async visitForStatus(): Promise<number> {
    const response = await this.page.goto(this.path);
    return response?.status() ?? 0;
  }

  async reload(): Promise<void> {
    await this.page.reload();
  }

  /** Browser Back button. */
  async goBack(): Promise<void> {
    await this.page.goBack();
  }

  /** Browser Forward button. */
  async goForward(): Promise<void> {
    await this.page.goForward();
  }

  /** Presses a key on the focused element (keyboard-only flows). */
  async pressKey(key: string): Promise<void> {
    await this.page.keyboard.press(key);
  }

  /**
   * Keyboard-only navigation: presses Tab until `target` has focus (at most `maxPresses` times) and
   * returns the number of presses used, or -1 when the target was never reached. Assert the focus with
   * `toBeFocused()` in the spec.
   */
  async tabUntilFocused(target: Locator, maxPresses = 40): Promise<number> {
    for (let presses = 0; presses <= maxPresses; presses++) {
      if (await target.evaluate((el) => el === el.ownerDocument.activeElement).catch(() => false))
        return presses;
      if (presses < maxPresses) await this.page.keyboard.press('Tab');
    }
    return -1;
  }

  /** Types text into the focused element (keyboard-only flows). */
  async typeText(text: string): Promise<void> {
    await this.page.keyboard.type(text);
  }

  /** Installs Playwright's fake clock; call before the page is opened (session timers, Q-HOME-003). */
  async installFakeClock(): Promise<void> {
    await this.page.clock.install();
  }

  /**
   * ASP.NET "Server Error in '/' Application." page (yellow screen) — absent on a working page.
   * Locator: login.locators.md → unknown route / RestrictedRoutePage.SERVER_ERROR.
   */
  get serverErrorPage(): Locator {
    return this.page.getByText(/Server Error in '\/' Application/);
  }

  /** "Stack Trace" text of a detailed ASP.NET error page — must never be shown (02-HOME-NAV-16). */
  get stackTraceText(): Locator {
    return this.page.getByText('Stack Trace');
  }

  /**
   * A server answered with an unspecific failure, e.g. "Unexpected error while fetching product data." (toast,
   * inventory.locators.md / orders.locators.md → "Automation-stage verification").
   */
  get serverFailureToast(): Locator {
    return this.page.getByRole('alert').getByText(/Unexpected error/i);
  }

  /** Validation toast for a value the server refuses, e.g. text with `<` (customers.locators.md). */
  get refusedInputToast(): Locator {
    return this.page.getByRole('alert').getByText('Input is not valid');
  }

  /** Override to assert a landmark that proves this page has rendered. */
  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(escapeRegExp(this.path)));
  }

  async title(): Promise<string> {
    return this.page.title();
  }

  /** Document width vs viewport width: the page overflows horizontally when scrollWidth > clientWidth. */
  async horizontalOverflow(): Promise<{ scrollWidth: number; clientWidth: number }> {
    return this.page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
  }
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Envelope of the app's JSON answers (`{ Entity, Message, Success, … }`), plus the HTTP status. */
export interface ServiceResult {
  status: number;
  /** `Success` of the envelope; false when the answer is not JSON (error or login page). */
  success: boolean;
  /** Returned record or settings; null when nothing was returned. */
  entity: unknown;
  message: string | null;
}

export async function readServiceResult(response: Response | APIResponse): Promise<ServiceResult> {
  const body = (await response.json().catch(() => null)) as {
    Success?: boolean;
    Entity?: unknown;
    Message?: string | null;
  } | null;
  return {
    status: response.status(),
    success: body?.Success ?? false,
    entity: body?.Entity ?? null,
    message: body?.Message ?? null,
  };
}
