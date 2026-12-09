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

  async resume(): Promise<void> {
    await this.resumeButton.click();
    await this.page.clock.runFor(1_000); // let the Bootstrap fade-out timers run on the fake clock
  }

  async logOut(): Promise<void> {
    await this.logOutButton.click();
  }
}

/**
 * Connection Issue (`#health-warning-modal`). Locators are DOM-evidenced in overlays.locators.md but were
 * not yet confirmed in an accessibility snapshot (the simulated failure closed before a snapshot).
 */
export class ConnectionIssueComponent extends BaseComponent {
  readonly title: Locator;
  readonly waitButton: Locator;
  readonly logOutButton: Locator;

  constructor(page: Page) {
    // CSS justified: same aria-hidden / no-role pattern as the inactivity modal.
    // eslint-disable-next-line playwright/no-raw-locators
    super(page, page.locator('#health-warning-modal'));
    this.title = this.root.getByText(
      /^(Connection Issue|Connection Problem|Request Taking Too Long|Signing out\.\.\.)$/,
    );
    this.waitButton = this.root.getByRole('button', { name: 'Wait', includeHidden: true });
    this.logOutButton = this.root.getByRole('button', { name: 'Log Out', includeHidden: true });
  }

  async wait(): Promise<void> {
    await this.waitButton.click();
  }
}
