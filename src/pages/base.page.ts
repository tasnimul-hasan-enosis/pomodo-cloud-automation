import {
  expect,
  type APIResponse,
  type Locator,
  type Page,
  type Response,
  type Route,
} from '@playwright/test';
import { env } from '../config/env';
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

/**
 * Outcome of an access check. Holds no header, body text or field value, so it is safe in assertion
 * messages even when the answer contains personal or credential data.
 */
export interface AccessResult {
  status: number;
  /** Redirect to the login page, 401 or 403. */
  denied: boolean;
  /** `Success` of the JSON envelope; null when the answer is not such an envelope. */
  success: boolean | null;
  /** Records (objects held in lists) in the answer. */
  records: number;
  /** Body size in bytes. */
  bytes: number;
}

/** Sends an access-check request (use `maxRedirects: 0`) and reduces the answer to an `AccessResult`. */
export async function checkAccess(send: () => Promise<APIResponse>): Promise<AccessResult> {
  // A Playwright request error lists the request headers (cookies included), so it is not passed on.
  const response = await send().catch(() => null);
  if (response === null) throw new Error('Access check: no answer (details withheld)');
  const status = response.status();
  const location = response.headers()['location'];
  const toLogin =
    location !== undefined &&
    new URL(location, response.url()).pathname.toLowerCase() === env.loginPath.toLowerCase();
  const body = await response.body();
  const json = parseJson(body.toString('utf8'));
  const success = (json as { Success?: unknown } | null)?.Success;
  return {
    status,
    denied: status === 401 || status === 403 || (status >= 300 && status < 400 && toLogin),
    success: typeof success === 'boolean' ? success : null,
    records: countRecords(json),
    bytes: body.length,
  };
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return null;
  }
}

/** Objects in the outermost lists of a JSON value (lists nested inside a record are not counted). */
function countRecords(node: unknown): number {
  if (node === null || typeof node !== 'object') return 0;
  if (Array.isArray(node))
    return node.filter((item) => item !== null && typeof item === 'object').length;
  return Object.values(node).reduce<number>((sum, value) => sum + countRecords(value), 0);
}

/**
 * Clicks a save action and returns the verdict of the `POST` it sends, or null when no request was sent within 10 s
 * (client-side validation).
 *
 * The body is read with `route.fetch()` before the page receives it: a successful save navigates at once, after which
 * `response.json()` fails ("navigated away"). The answer is passed on unchanged.
 */
export async function submitForResult(
  page: Page,
  pathPrefix: string,
  action: () => Promise<void>,
  timeout = 60_000,
): Promise<ServiceResult | null> {
  const isSave = (url: URL): boolean => url.pathname.startsWith(pathPrefix);
  const results: Promise<ServiceResult>[] = [];
  const handler = async (route: Route): Promise<void> => {
    const fetched = route.fetch({ timeout });
    const result = fetched.then(readServiceResult);
    result.catch(() => undefined); // reported by the caller through `results`
    results.push(result);
    try {
      await route.fulfill({ response: await fetched });
    } catch {
      await route.abort().catch(() => undefined);
    }
  };
  await page.route(isSave, handler);
  try {
    const request = page
      .waitForRequest((r) => isSave(new URL(r.url())), { timeout: 10_000 })
      .catch(() => null);
    await action();
    if ((await request) === null) return null;
    await expect.poll(() => results.length).toBeGreaterThan(0);
    return await results[0];
  } finally {
    await page.unroute(isSave, handler);
  }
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
