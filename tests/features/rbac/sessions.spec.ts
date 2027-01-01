import type { Page } from '@playwright/test';
import { test, expect } from '../../../src/fixtures/test';
import { AdminOptionsPage } from '../../../src/pages/admin-options.page';
import { CompanyListingPage } from '../../../src/pages/company-listing.page';
import { HomePage } from '../../../src/pages/home.page';
import { InventoryPage } from '../../../src/pages/inventory.page';
import { LoginPage } from '../../../src/pages/login.page';
import { WelcomePage } from '../../../src/pages/welcome.page';

/** Opens Home with the fake clock and idles for 239 minutes, until the Inactivity Warning is shown. */
async function idleUntilWarning(page: Page): Promise<HomePage> {
  const home = new HomePage(page);
  await home.installFakeClock();
  await home.goto();
  await home.inactivityWarning.fastForwardToWarning();
  await home.inactivityWarning.expectShown();
  return home;
}

/** A protected page redirects to the login form: the session has ended on the server. */
async function expectSessionEnded(page: Page): Promise<void> {
  const inventory = new InventoryPage(page);
  await inventory.visit();
  await new LoginPage(page).expectShownFor(inventory.path);
}

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 06 - Sessions and dialogs.
 * The idle and health timers run on Playwright's fake clock and health failures are client-side route aborts. Every test
 * signs in afresh, so a logout never ends a stored `.auth` session.
 * Not automated ("Clarification needed" Q-RBAC-013): 06-RBAC-SES-02.
 */
test.describe('Group 06 - Sessions and dialogs', { tag: ['@regression', '@rbac'] }, () => {
  test(
    '06-RBAC-SES-01: Concurrent Super User sessions both stay valid',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '06-RBAC-SES-01' } },
    async ({ signInAs }) => {
      // Step 1: sign in as Super User in two isolated contexts.
      const listingA = new CompanyListingPage(await signInAs('super_user'));
      await listingA.expectLoaded();
      const listingB = new CompanyListingPage(await signInAs('super_user'));
      await listingB.expectLoaded();

      // Step 2: context A opens /Admin/Options; both sessions are still valid.
      const options = new AdminOptionsPage(listingA.page);
      await options.goto();
      await expect(options.heading).toBeVisible();
      await listingA.goto();
      await expect(listingA.caption).toBeVisible();
      await listingB.goto();
      await expect(listingB.caption).toBeVisible();
    },
  );

  test(
    '06-RBAC-SES-03: Inactivity Warning Resume keeps the session',
    { annotation: { type: 'tc', description: '06-RBAC-SES-03' } },
    async ({ signInAs }) => {
      // Step 1: idle until the warning, Resume → the dialog closes.
      const home = await idleUntilWarning(await signInAs('tech_user'));
      await home.inactivityWarning.resume();
      await expect(home.inactivityWarning.title).toBeHidden();

      // The session stays valid: a protected page still opens.
      const inventory = new InventoryPage(home.page);
      await inventory.goto();
      await expect(inventory.navbar.userMenu.toggle).toBeVisible();
    },
  );

  // eslint-disable-next-line playwright/expect-expect -- asserted in expectLoaded() and expectSessionEnded()
  test(
    '06-RBAC-SES-04: Inactivity Warning Log Out ends the session',
    { annotation: { type: 'tc', description: '06-RBAC-SES-04' } },
    async ({ signInAs }) => {
      // Step 1: idle until the warning, Log Out → signed out. The app lands on its signed-out Welcome page; the login
      // form is shown as soon as a protected page is opened.
      const home = await idleUntilWarning(await signInAs('tech_user'));
      await home.inactivityWarning.logOut();
      await new WelcomePage(home.page).expectLoaded();
      await expectSessionEnded(home.page);
    },
  );

  test(
    '06-RBAC-SES-05: Inactivity Warning dialog is keyboard accessible',
    { annotation: { type: 'tc', description: '06-RBAC-SES-05' } },
    async ({ signInAs }) => {
      const home = await idleUntilWarning(await signInAs('tech_user'));
      const warning = home.inactivityWarning;

      // Step 1: Tab, then Shift+Tab repeatedly → the focus only lands on the dialog, its buttons or the document body,
      // never on a control behind the dialog. Both buttons are reachable (checked below and before Resume).
      const focus: string[] = [];
      for (const key of ['Tab', 'Shift+Tab']) {
        for (let press = 0; press < 10; press++) {
          await home.pressKey(key);
          focus.push(await warning.focusLocation());
        }
      }
      const allowed = ['inside', 'body'];
      expect
        .soft(
          focus.filter((location) => !allowed.includes(location)),
          'controls behind the dialog that received focus',
        )
        .toEqual([]);
      await home.tabUntilFocused(warning.logOutButton, 6);
      await expect.soft(warning.logOutButton).toBeFocused();

      // Step 2: Esc → only recorded (the TC sets no expected behaviour); it must not sign the user out.
      await home.pressKey('Escape');
      await home.page.clock.runFor(1_000);
      const open = await warning.title.isVisible();
      test.info().annotations.push({
        type: 'recorded',
        description: `Esc ${open ? 'leaves the Inactivity Warning open' : 'closes the Inactivity Warning'}`,
      });
      await expect(home.navbar.userMenu.toggle).toBeVisible();

      // Resume is operated with the keyboard.
      await home.tabUntilFocused(warning.resumeButton, 6);
      await expect(warning.resumeButton).toBeFocused();
      await home.pressKey('Enter');
      await home.page.clock.runFor(1_000);
      await expect(warning.title).toBeHidden();
    },
  );

  test(
    '06-RBAC-SES-06: Connection Issue dialog offers Wait and Log Out',
    { annotation: { type: 'tc', description: '06-RBAC-SES-06' } },
    async ({ signInAs }) => {
      const page = await signInAs('tech_user');
      const home = new HomePage(page);
      const modal = home.connectionModal;
      // Precondition: /Health/Ping succeeds, /Account/SessionHealthCheck fails (this page only).
      const requests: string[] = [];
      const record = (outcome: string, url: string): void => {
        requests.push(`${outcome} ${new URL(url).pathname}`);
      };
      const healthCalls = (): string[] =>
        requests.filter((call) => / \/(Health\/Ping|Account\/SessionHealthCheck)$/.test(call));
      page.on('requestfailed', (r) => record('failed', r.url()));
      page.on('response', (r) => record(String(r.status()), r.url()));
      await modal.failSessionHealthCheck();
      await home.installFakeClock();
      await home.goto();
      await expect(modal.requestTakingTooLongTitle).toBeHidden();
      expect(healthCalls(), 'no health check before the loader has been visible for 120 s').toEqual(
        [],
      );

      // Step 1: the loader stays visible for 120 s → "Request Taking Too Long" with Wait and Log Out.
      await modal.simulateLongRunningRequest();
      await expect(modal.requestTakingTooLongTitle).toBeVisible({ timeout: 30_000 });
      await expect(modal.waitButton).toBeVisible();
      await expect(modal.logOutButton).toBeVisible();
      await expect(modal.visibleLoader).toBeVisible();
      // The dialog came from the page's own health checks: the ping succeeded, then the session check failed.
      expect(healthCalls().slice(0, 2)).toEqual([
        '200 /Health/Ping',
        'failed /Account/SessionHealthCheck',
      ]);

      // Step 2: Log Out → the session ends on the server.
      await modal.logOut();
      await expect(page).toHaveURL((url) => url.pathname !== home.path, { timeout: 30_000 });
      await expectSessionEnded(page);
    },
  );
});
