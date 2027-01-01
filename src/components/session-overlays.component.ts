import { expect, type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './base.component';

/**
 * Global session overlays rendered into every signed-in page.
 * Locators: qa/exploration/overlays.locators.md.
 *
 * Both modals have no `role="dialog"` and keep `aria-hidden="true"` while shown (OBS-007), so role
 * locators cannot see them by default: the roots are CSS ids and buttons use `includeHidden`.
 */

/** Inactivity Warning (`#inactive-warning-modal`): shown after 239 idle minutes, logout at 240. */
export class InactivityWarningComponent extends BaseComponent {
  static readonly MESSAGE =
    'You will be logged out in 1 minute due to inactivity. Any unsaved data will be lost.';

  readonly title: Locator;
  readonly message: Locator;
  readonly resumeButton: Locator;
  readonly logOutButton: Locator;

  constructor(page: Page) {
    // CSS justified: no dialog role and aria-hidden="true" while visible (overlays.locators.md).
    // eslint-disable-next-line playwright/no-raw-locators
    super(page, page.locator('#inactive-warning-modal'));
    this.title = this.root.getByText('Inactivity Warning', { exact: true });
    this.message = this.root.getByText('You will be logged out in');
    this.resumeButton = this.root.getByRole('button', { name: 'Resume', includeHidden: true });
    this.logOutButton = this.root.getByRole('button', { name: 'Log Out', includeHidden: true });
  }

  /**
   * Moves the page's fake clock to the warning (239 min idle) plus 5 s for the Bootstrap fade-in.
   * Requires `page.clock.install()` before the page was opened.
   */
  async fastForwardToWarning(): Promise<void> {
    await this.page.clock.runFor('03:59:00');
    await this.page.clock.runFor(5_000);
  }

  async expectShown(): Promise<void> {
    await expect(this.title).toBeVisible();
    await expect(this.message).toHaveText(InactivityWarningComponent.MESSAGE);
    await expect(this.resumeButton).toBeVisible();
    await expect(this.logOutButton).toBeVisible();
  }

  /** Where the keyboard focus is: `inside` the dialog, `body`, or a description of the focused element behind it. */
  async focusLocation(): Promise<string> {
    return this.root.evaluate((el) => {
      const active = el.ownerDocument.activeElement;
      if (el.contains(active)) return 'inside';
      if (active === el.ownerDocument.body) return 'body';
      const text = (active?.textContent ?? '').trim().replace(/\s+/g, ' ').slice(0, 40);
      return `outside: ${active?.tagName.toLowerCase()}${active?.id ? `#${active.id}` : ''} "${text}"`;
    });
  }

  async resume(): Promise<void> {
    await this.resumeButton.click();
    await this.page.clock.runFor(1_000); // let the Bootstrap fade-out timers run on the fake clock
  }

  async logOut(): Promise<void> {
    await this.logOutButton.click();
  }

  /**
   * Moves the fake clock past the automatic logout (warning at 239 idle minutes, logout tick at 240)
   * without touching the page. Requires `page.clock.install()` before the page was opened.
   */
  async fastForwardToAutoLogout(): Promise<void> {
    await this.page.clock.runFor('04:00:00');
    await this.page.clock.runFor(5_000);
  }
}

/**
 * Connection modal (`#health-warning-modal`), confirmed in an accessibility snapshot 2026-12-10
 * (overlays.locators.md → "Re-verification 2026-12-10"). It opens when the global AJAX loader has been
 * visible for 120 s and a health request fails:
 *  - `GET /Health/Ping` fails → **Connection Problem** (SERVER_UNREACHABLE), button **Close** only;
 *  - Ping OK but `GET /Account/SessionHealthCheck` fails → **Request Taking Too Long** (SESSION_BLOCKED),
 *    buttons **Wait** and **Log Out**.
 * The title heading has no accessible name (aria-hidden), so titles are located by text in the root.
 */
export class ConnectionIssueComponent extends BaseComponent {
  /** Loader delay before the health ping (`healthPingStartDelayMs` = 120 s) plus 5 s for the request + fade. */
  static readonly TRIGGER_DELAY = '02:05';
  static readonly HEALTH_PING_ROUTE = '**/Health/Ping**';
  static readonly SESSION_HEALTH_CHECK_ROUTE = '**/Account/SessionHealthCheck**';
  /** Never-fulfilled stand-in for a data-intensive request (intercepted, never sent). */
  static readonly LONG_REQUEST_PATH = '/qa-auto-long-running-request';
  static readonly LONG_REQUEST_ROUTE = '**/qa-auto-long-running-request**';

  readonly title: Locator;
  readonly requestTakingTooLongTitle: Locator;
  readonly connectionProblemTitle: Locator;
  readonly takingLongerText: Locator;
  readonly cannotReachServerText: Locator;
  /** The global AJAX loader while it is shown; the page hides it together with this dialog. */
  readonly visibleLoader: Locator;
  readonly recoveryText: Locator;
  readonly waitButton: Locator;
  /** Same element as Wait, relabelled "Close" in the Connection Problem state. */
  readonly closeButton: Locator;
  readonly logOutButton: Locator;

  constructor(page: Page) {
    // CSS justified: same aria-hidden / no-role pattern as the inactivity modal.
    // eslint-disable-next-line playwright/no-raw-locators
    super(page, page.locator('#health-warning-modal'));
    this.title = this.root.getByText(
      /^(Connection Issue|Connection Problem|Request Taking Too Long|Signing out\.\.\.)$/,
    );
    this.requestTakingTooLongTitle = this.root.getByText('Request Taking Too Long', {
      exact: true,
    });
    this.connectionProblemTitle = this.root.getByText('Connection Problem', { exact: true });
    this.takingLongerText = this.root.getByText('Your request is taking longer than expected.');
    this.cannotReachServerText = this.root.getByText(
      'PomodoCloud cannot reach the server right now.',
    );
    // CSS justified: the loader has no role or text; its panel has no height, the spinner fills the page (overlays.locators.md).
    // eslint-disable-next-line playwright/no-raw-locators
    this.visibleLoader = page.locator('.ajax-loader .loading').filter({ visible: true });
    this.recoveryText = this.root.getByText(
      'To recover: clear PomodoCloud site cookies and sign in again.',
    );
    this.waitButton = this.root.getByRole('button', { name: 'Wait', includeHidden: true });
    this.closeButton = this.root.getByRole('button', { name: 'Close', includeHidden: true });
    this.logOutButton = this.root.getByRole('button', { name: 'Log Out', includeHidden: true });
  }

  /** Client-side only: `GET /Health/Ping` fails for this page (→ Connection Problem). */
  async failHealthPing(): Promise<void> {
    await this.page.route(ConnectionIssueComponent.HEALTH_PING_ROUTE, (route) => route.abort());
  }

  /** Client-side only: `GET /Account/SessionHealthCheck` fails for this page (→ Request Taking Too Long). */
  async failSessionHealthCheck(): Promise<void> {
    await this.page.route(ConnectionIssueComponent.SESSION_HEALTH_CHECK_ROUTE, (route) =>
      route.abort(),
    );
  }

  /**
   * Simulates a long-running request: keeps the global loader visible (`ajaxLoaderStart()`, page script)
   * and starts a jQuery request that never completes, then moves the fake clock past the 120 s
   * health-ping delay. Requires `page.clock.install()` before the page was opened.
   *
   * The pending request is what keeps the modal open: the page hides the loader *and* the modal on
   * `$(document).ajaxStop` (fires when no jQuery request is pending), and the health requests themselves
   * are jQuery requests (page script, verified via MCP 2026-12-10). The request is held by `page.route`
   * and never fulfilled, so it never reaches the server (client-side only).
   */
  async simulateLongRunningRequest(): Promise<void> {
    await this.page.route(ConnectionIssueComponent.LONG_REQUEST_ROUTE, () => undefined);
    await this.page.evaluate((url) => {
      const w = window as unknown as {
        ajaxLoaderStart: () => void;
        $: { ajax: (options: { url: string; cache: boolean }) => unknown };
      };
      w.ajaxLoaderStart();
      w.$.ajax({ url, cache: false });
    }, ConnectionIssueComponent.LONG_REQUEST_PATH);
    await this.page.clock.runFor(ConnectionIssueComponent.TRIGGER_DELAY);
  }

  async wait(): Promise<void> {
    await this.waitButton.click();
  }

  /** Log Out (Request Taking Too Long only): `POST /Health/LogOff`, then the page moves to `/Health`. */
  async logOut(): Promise<void> {
    const loggedOff = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === '/Health/LogOff' && r.request().method() === 'POST',
      { timeout: 30_000 },
    );
    await this.logOutButton.click();
    await loggedOff;
  }

  async close(): Promise<void> {
    await this.closeButton.click();
  }
}
