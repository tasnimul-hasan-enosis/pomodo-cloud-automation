import type { Page } from '@playwright/test';
import { test, expect, useAnonymous } from '../../../src/fixtures/test';
import { env } from '../../../src/config/env';
import { getRole } from '../../../src/config/roles';
import { trackRequests } from '../../../src/fixtures/network';
import { HomePage } from '../../../src/pages/home.page';
import { InventoryPage } from '../../../src/pages/inventory.page';
import { LoginPage } from '../../../src/pages/login.page';
import { ReportsPage } from '../../../src/pages/reports.page';
import { WelcomePage } from '../../../src/pages/welcome.page';
import { pathIs } from './navigation-helpers';

/**
 * qa/test-cases/home-navigation.test-cases.md — Group 06 - Session behaviour.
 * Session timers are driven with Playwright's fake clock (installed before `/` is opened) and health
 * failures with client-side `page.route` aborts — no real waiting, nothing changed on the server.
 * Every test uses its own fresh sign-in (signInAs), so a logout never touches the stored `.auth` sessions.
 */
test.describe('Group 06 - Session behaviour', { tag: ['@regression', '@home'] }, () => {
  /** Fresh signed-in page → `/` opened again with the fake clock installed before navigation. */
  async function homeWithFakeClock(page: Page): Promise<HomePage> {
    const home = new HomePage(page);
    await home.installFakeClock();
    await home.goto();
    return home;
  }

  test(
    '06-HOME-SES-01: Resume on the Inactivity Warning keeps the session',
    { annotation: { type: 'tc', description: '06-HOME-SES-01' } },
    async ({ signInAs }) => {
      const home = await homeWithFakeClock(await signInAs('tech_user'));
      const warning = home.inactivityWarning;

      // Step 1: 3 h 59 min idle (+ fade-in) → Inactivity Warning with message, Resume and Log Out.
      await warning.fastForwardToWarning();
      await warning.expectShown();

      // Step 2: Resume → the dialog closes, the session continues on the same page.
      const urlBefore = home.page.url();
      await warning.resume();
      await expect(warning.title).toBeHidden();
      await expect(home.page).toHaveURL(urlBefore);
      await home.expectLoaded();
      await expect(home.navbar.userMenu.toggle).toBeVisible();
    },
  );

  test(
    '06-HOME-SES-02: Log Out on the Inactivity Warning signs out',
    { annotation: { type: 'tc', description: '06-HOME-SES-02' } },
    async ({ signInAs }) => {
      const home = await homeWithFakeClock(await signInAs('tech_user'));

      // Step 1: 3 h 59 min idle → Log Out in the warning → signed-out Welcome page.
      await home.inactivityWarning.fastForwardToWarning();
      await home.inactivityWarning.expectShown();
      await home.inactivityWarning.logOut();
      await new WelcomePage(home.page).expectLoaded();
      await expect(home.navbar.userMenu.toggle).toHaveCount(0);
    },
  );

  test(
    '06-HOME-SES-03: Automatic logout after the countdown ends',
    { annotation: { type: 'tc', description: '06-HOME-SES-03' } },
    async ({ signInAs }) => {
      const home = await homeWithFakeClock(await signInAs('tech_user'));

      // Step 1: 4 h idle without clicking → logged out to the Welcome page; `/Inventory/Index` then
      // redirects to LOGIN_PATH.
      await home.inactivityWarning.fastForwardToAutoLogout();
      await new WelcomePage(home.page).expectLoaded();
      await expect(home.navbar.userMenu.toggle).toHaveCount(0);
      const inventory = new InventoryPage(home.page);
      await inventory.visit();
      await new LoginPage(home.page).expectShownFor(inventory.path);
    },
  );

  test(
    '06-HOME-SES-04: Concurrent sessions are allowed',
    { annotation: { type: 'tc', description: '06-HOME-SES-04' } },
    async ({ signInAs }) => {
      // Step 1: context A signs in as tech_user → My Pomodo Dashboard.
      const homeA = new HomePage(await signInAs('tech_user'));
      await homeA.expectLoaded();

      // Step 2: context B signs in as the same user → My Pomodo Dashboard.
      const homeB = new HomePage(await signInAs('tech_user'));
      await homeB.expectLoaded();

      // Step 3: context A → Reports: still signed in, `/MyHub/Index` opens.
      await homeA.navbar.goTo('Reports');
      await expect(homeA.page).toHaveURL(pathIs('/MyHub/Index'));
      await new ReportsPage(homeA.page).expectLoaded();
    },
  );

  test.describe('Signed out at start', () => {
    test.use(useAnonymous());

    test(
      '06-HOME-SES-05: Slow sign-in shows no duplicate submission',
      { annotation: { type: 'tc', description: '06-HOME-SES-05' } },
      async ({ page, loginPage, companyListingPage, serverErrors }) => {
        test.slow();
        const loginPosts = trackRequests(page, 'POST', env.loginPath);
        const { username, password } = getRole('super_user');

        // Step 1: super_user signs in (extended navigation timeout) → System Administration; one
        // submission, no error.
        await loginPage.goto();
        await loginPage.login(username, password);
        await expect(page).toHaveURL(/\/Admin\/Index/, { timeout: 60_000 });
        await companyListingPage.expectLoaded();
        await expect(loginPage.errorMessage).toBeHidden();
        expect(loginPosts, 'a single POST /Account/Login').toHaveLength(1);
        expect(serverErrors, 'no HTTP 5xx').toEqual([]);
      },
    );
  });

  test(
    '06-HOME-SES-06: Request Taking Too Long overlay offers Wait and keeps the session',
    { annotation: { type: 'tc', description: '06-HOME-SES-06' } },
    async ({ signInAs }) => {
      const page = await signInAs('tech_user');
      const home = new HomePage(page);
      const modal = home.connectionModal;
      // Precondition: GET /Account/SessionHealthCheck fails for this page only (Ping still succeeds).
      await modal.failSessionHealthCheck();
      await home.installFakeClock();
      await home.goto();
      const urlBefore = page.url();

      // Step 1: loader kept visible + 2 min 5 s → Request Taking Too Long with Wait and Log Out.
      await modal.simulateLongRunningRequest();
      await expect(modal.requestTakingTooLongTitle).toBeVisible({ timeout: 30_000 });
      await expect(modal.takingLongerText).toBeVisible();
      await expect(modal.waitButton).toBeVisible();
      await expect(modal.logOutButton).toBeVisible();

      // Step 2: Wait → the modal closes; still signed in on the same page.
      await modal.wait();
      await expect(modal.requestTakingTooLongTitle).toBeHidden();
      await expect(page).toHaveURL(urlBefore);
      await expect(home.navbar.userMenu.toggle).toBeVisible();
    },
  );

  test(
    '06-HOME-SES-07: Connection Problem overlay explains recovery and closes',
    { annotation: { type: 'tc', description: '06-HOME-SES-07' } },
    async ({ signInAs }) => {
      const page = await signInAs('tech_user');
      const home = new HomePage(page);
      const modal = home.connectionModal;
      // Precondition: GET /Health/Ping fails for this page only.
      await modal.failHealthPing();
      await home.installFakeClock();
      await home.goto();
      const urlBefore = page.url();

      // Step 1: loader kept visible + 2 min 5 s → Connection Problem, recovery text, Close only.
      await modal.simulateLongRunningRequest();
      await expect(modal.connectionProblemTitle).toBeVisible({ timeout: 30_000 });
      await expect(modal.cannotReachServerText).toBeVisible();
      await expect(modal.recoveryText).toBeVisible();
      await expect(modal.closeButton).toBeVisible();
      await expect(modal.logOutButton).toBeHidden();
      await expect(modal.waitButton).toBeHidden();

      // Step 2: Close → the modal closes; the page is unchanged.
      await modal.close();
      await expect(modal.connectionProblemTitle).toBeHidden();
      await expect(page).toHaveURL(urlBefore);
      await expect(home.navbar.userMenu.toggle).toBeVisible();
    },
  );
});
