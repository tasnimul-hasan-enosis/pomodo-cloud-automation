import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { env } from '../../../src/config/env';
import { getRole } from '../../../src/config/roles';
import {
  AUTH_COOKIE_NAME,
  documentCookieNames,
  findAuthCookie,
  trackDialogs,
} from '../../../src/fixtures/network';
import { CustomersPage } from '../../../src/pages/customers.page';
import { HomePage } from '../../../src/pages/home.page';
import { LoginPage } from '../../../src/pages/login.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { WelcomePage } from '../../../src/pages/welcome.page';
import {
  CUSTOMERS_ROUTE_VARIANTS,
  EDGE_ROUTES,
  EXTERNAL_RETURN_URLS,
} from './home-navigation.data';

/**
 * qa/test-cases/home-navigation.test-cases.md — corner cases found by the 2026-12-21 exploration:
 * 01-HOME-SIN-20, 02-HOME-NAV-22 … 02-HOME-NAV-27. All read-only (GET requests, sign-in/out only).
 * 02-HOME-NAV-22 and 02-HOME-NAV-23 assert the requirement and stay failing while BUG-DRAFT-023 and
 * BUG-DRAFT-022 exist — no test.fail(), no weakened assertion. Tracing is off: the tests that sign in
 * with fresh contexts handle the sign-in cookie.
 */
test.use({ trace: 'off' });

const APPLICATION_HOST = new URL(env.baseUrl).host;

test.describe('Group 01 - Sign-in page', { tag: ['@regression', '@home'] }, () => {
  test.use(useAnonymous());

  test(
    '01-HOME-SIN-20: External sign-in return address is ignored',
    { tag: ['@security'], annotation: { type: 'tc', description: '01-HOME-SIN-20' } },
    async ({ newAnonymousPage }) => {
      for (const { label, query } of EXTERNAL_RETURN_URLS) {
        await test.step(`Return address: ${label}`, async () => {
          const page = await newAnonymousPage();
          const hostsContacted = new Set<string>();
          page.on('request', (request) => hostsContacted.add(new URL(request.url()).host));
          const loginPage = new LoginPage(page);
          await loginPage.gotoWithQuery(query);
          expect(await loginPage.signIn(getRole('tech_user')), 'sign-in result').toBe('signed-in');
          await new HomePage(page).expectLoaded();
          expect(new URL(page.url()).host, 'browser stays on the application host').toBe(
            APPLICATION_HOST,
          );
          expect(
            [...hostsContacted],
            'page navigations never reach the external host',
          ).not.toContain('evil.example');
        });
      }
    },
  );
});

test.describe('Group 02 - Navbar and user menu', { tag: ['@regression', '@home'] }, () => {
  test.describe('Tech User (stored session)', () => {
    test.use(useRole('tech_user'));

    test(
      '02-HOME-NAV-22: Invalid record ID shows a friendly error, not a server exception',
      {
        tag: ['@security'],
        annotation: [
          { type: 'tc', description: '02-HOME-NAV-22' },
          {
            type: 'bug',
            description:
              'BUG-DRAFT-023 — fails while the defect exists (HTTP 500 with stack trace)',
          },
        ],
      },
      async ({ page }) => {
        const invalidIds = [EDGE_ROUTES.badRecordId, EDGE_ROUTES.hugeRecordId];
        for (const path of invalidIds) {
          await test.step(`Open ${path}`, async () => {
            const route = new RestrictedRoutePage(page, path);
            expect([400, 404], `HTTP status of ${path}`).toContain(await route.visitForStatus());
            await expect(route.stackTraceText).toHaveCount(0);
            await expect(route.internalNamesText).toHaveCount(0);
          });
        }
      },
    );

    test(
      '02-HOME-NAV-23: Markup in the page address does not cause a server error',
      {
        tag: ['@security'],
        annotation: [
          { type: 'tc', description: '02-HOME-NAV-23' },
          {
            type: 'bug',
            description:
              'BUG-DRAFT-022 — fails while the defect exists (HTTP 500 request validation)',
          },
        ],
      },
      async ({ page, newAnonymousPage }) => {
        // Step 1: signed in, tags in the query text of a module address.
        const dialogs = trackDialogs(page);
        const route = new RestrictedRoutePage(page, EDGE_ROUTES.markupQuery);
        expect(await route.visitForStatus(), 'signed in: HTTP status').not.toBe(500);
        await expect(route.exceptionDetailsText).toHaveCount(0);
        await expect(route.stackTraceText).toHaveCount(0);
        expect(dialogs, 'signed in: no dialog opened').toEqual([]);

        // Step 2: signed out (isolated context), script tag in the sign-in ReturnUrl.
        const anonymous = await newAnonymousPage();
        const anonymousDialogs = trackDialogs(anonymous);
        const loginPage = new LoginPage(anonymous);
        const response = await anonymous.goto(`${loginPage.path}${EDGE_ROUTES.scriptReturnUrl}`);
        expect(response?.status(), 'signed out: HTTP status').not.toBe(500);
        await loginPage.expectLoaded();
        await expect(loginPage.heading).toBeVisible();
        expect(anonymousDialogs, 'signed out: no dialog opened').toEqual([]);
      },
    );

    test(
      '02-HOME-NAV-25: Route case, trailing slash and double slash open the same page',
      { annotation: { type: 'tc', description: '02-HOME-NAV-25' } },
      async ({ page, customersPage }) => {
        for (const variant of CUSTOMERS_ROUTE_VARIANTS) {
          await test.step(`Open ${variant}`, async () => {
            // A leading "//" would be read as a host by a relative goto, so the base URL is prefixed.
            const response = await page.goto(`${env.baseUrl}${variant}`);
            expect(response?.status(), `HTTP status of ${variant}`).toBe(200);
            await customersPage.expectLoaded();
          });
        }
      },
    );

    test(
      '02-HOME-NAV-26: Every link on Home returns a working page',
      { annotation: { type: 'tc', description: '02-HOME-NAV-26' } },
      async ({ page, homePage }) => {
        await homePage.goto();
        const targets = await homePage.sameSiteLinkTargets();
        expect(targets.length, 'same-site links found on Home').toBeGreaterThan(0);
        test
          .info()
          .annotations.push({ type: 'step', description: `links checked: ${targets.length}` });
        for (const target of targets) {
          const response = await page.request.get(target, { maxRedirects: 0 });
          expect(response.status(), `HTTP status of ${target}`).toBeLessThan(400);
        }
      },
    );
  });

  test.describe('Fresh sign-in', () => {
    test.use(useAnonymous());

    test(
      '02-HOME-NAV-24: A stale tab is sent to sign-in after sign out in another tab',
      { tag: ['@security'], annotation: { type: 'tc', description: '02-HOME-NAV-24' } },
      async ({ signInAs }) => {
        const tabA = await signInAs('tech_user');
        await new CustomersPage(tabA).goto();

        // Step 1: tab B of the same context signs out.
        const tabB = await tabA.context().newPage();
        const homeB = new HomePage(tabB);
        await homeB.goto();
        await homeB.navbar.userMenu.signOut();
        await new WelcomePage(tabB).expectLoaded();

        // Step 2: F5 in the stale tab A → sign-in page with the ReturnUrl, no application page.
        await new CustomersPage(tabA).reload();
        await new LoginPage(tabA).expectShownFor('/Customers/Index');
        await expect(tabA).toHaveURL(/ReturnUrl=%2FCustomers%2FIndex/);
      },
    );

    test(
      '02-HOME-NAV-27: Sign-in cookie is HttpOnly and Secure',
      { tag: ['@security'], annotation: { type: 'tc', description: '02-HOME-NAV-27' } },
      async ({ signInAs }) => {
        const page = await signInAs('tech_user');
        await new HomePage(page).expectLoaded();

        // Step 1: flags only — the cookie value is never read into an assertion message.
        const cookie = await findAuthCookie(page.context());
        expect(cookie !== undefined, 'sign-in cookie present').toBe(true);
        expect(cookie?.httpOnly, 'sign-in cookie is HttpOnly').toBe(true);
        expect(cookie?.secure, 'sign-in cookie is Secure').toBe(true);

        // Step 2: script on the page cannot read it.
        expect(await documentCookieNames(page), 'cookies readable by page script').not.toContain(
          AUTH_COOKIE_NAME,
        );
      },
    );
  });
});
