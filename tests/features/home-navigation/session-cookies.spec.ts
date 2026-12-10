import { test, expect, useAnonymous } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';
import { findAuthCookie, replayCookie } from '../../../src/fixtures/network';
import { CustomersPage } from '../../../src/pages/customers.page';
import { HomePage } from '../../../src/pages/home.page';
import { LoginPage } from '../../../src/pages/login.page';
import { WelcomePage } from '../../../src/pages/welcome.page';
import { COOKIE_EXPIRY_TOLERANCE_MINUTES, KEEP_LOGGED_IN_HOURS } from './home-navigation.data';

/**
 * qa/test-cases/home-navigation.test-cases.md — the two tests that read the sign-in cookie
 * (`.AspNet.ApplicationCookie`) of their own fresh contexts. The cookie is a credential: it stays in
 * memory, is never logged or attached, and tracing is off for this file (a trace would record it;
 * `trace` is a worker option, so it can only be set at file level).
 * 02-HOME-NAV-21 asserts that sign-out invalidates the sign-in cookie (QA decision Q-HOME-008) and stays
 * failing while BUG-002 exists (logged from OBS-017) — no test.fail(), no weakened assertion.
 */
test.use({ trace: 'off' });

test.describe('Group 01 - Sign-in page', { tag: ['@regression', '@home'] }, () => {
  test.use(useAnonymous());

  test(
    '01-HOME-SIN-11: Keep me logged in changes session lifetime',
    { annotation: { type: 'tc', description: '01-HOME-SIN-11' } },
    async ({ page, loginPage, homePage, newAnonymousPage }) => {
      const { username, password } = getRole('tech_user');

      // Step 1: unchecked → `.AspNet.ApplicationCookie` is a session cookie (expires = -1).
      await loginPage.goto();
      await loginPage.login(username, password, { keepMeLoggedIn: false });
      await homePage.expectLoaded();
      const sessionCookie = await findAuthCookie(page.context());
      expect(sessionCookie !== undefined, 'sign-in cookie present (unchecked)').toBe(true);
      expect(sessionCookie?.expires, 'unchecked: session cookie (no expiry)').toBe(-1);

      // Step 2: new context, checked → persistent cookie expiring ~48 h after sign-in.
      const persistentPage = await newAnonymousPage();
      const persistentLogin = new LoginPage(persistentPage);
      await persistentLogin.goto();
      const signedInAtSeconds = Date.now() / 1000;
      await persistentLogin.login(username, password, { keepMeLoggedIn: true });
      await new HomePage(persistentPage).expectLoaded();
      const persistentCookie = await findAuthCookie(persistentPage.context());
      expect(persistentCookie !== undefined, 'sign-in cookie present (checked)').toBe(true);
      const expectedExpiry = signedInAtSeconds + KEEP_LOGGED_IN_HOURS * 3600;
      const offsetMinutes = Math.abs((persistentCookie?.expires ?? 0) - expectedExpiry) / 60;
      expect(
        offsetMinutes,
        `checked: expiry within ±${COOKIE_EXPIRY_TOLERANCE_MINUTES} min of sign-in + ${KEEP_LOGGED_IN_HOURS} h`,
      ).toBeLessThanOrEqual(COOKIE_EXPIRY_TOLERANCE_MINUTES);
    },
  );
});

test.describe('Group 02 - Navbar and user menu', { tag: ['@regression', '@home'] }, () => {
  test(
    '02-HOME-NAV-21: Sign-in cookie is not accepted after sign out',
    {
      tag: ['@security'],
      annotation: [
        { type: 'tc', description: '02-HOME-NAV-21' },
        {
          type: 'bug',
          description:
            'BUG-002 — fails while the defect exists (sign-in cookie still accepted after Sign out)',
        },
      ],
    },
    async ({ signInAs }) => {
      // Precondition: fresh isolated context signed in via the UI (not the shared session).
      const page = await signInAs('tech_user');
      const context = page.context();
      const home = new HomePage(page);
      await home.expectLoaded();

      // Step 1: keep the cookie in memory, Sign out → Welcome page, cookie gone from the context.
      const savedCookie = await findAuthCookie(context);
      expect(savedCookie !== undefined, 'sign-in cookie present before sign out').toBe(true);
      await home.navbar.userMenu.signOut();
      await new WelcomePage(page).expectLoaded();
      expect(
        (await findAuthCookie(context)) === undefined,
        'sign-in cookie removed by Sign out',
      ).toBe(true);

      // Step 2: put the saved cookie back, open `/Customers/Index` → LOGIN_PATH with ReturnUrl;
      // no application page (Select a Company, module page) is served.
      await replayCookie(context, savedCookie!);
      const customers = new CustomersPage(page);
      await customers.visit();
      await new LoginPage(page).expectShownFor(customers.path);
      await expect(page).not.toHaveTitle('Select a Company');
      await expect(customers.heading).toHaveCount(0);
    },
  );
});
