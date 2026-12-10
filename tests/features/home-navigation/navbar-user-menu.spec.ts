import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';
import { escapeRegExp } from '../../../src/pages/base.page';
import { HomePage } from '../../../src/pages/home.page';
import { InventoryPage } from '../../../src/pages/inventory.page';
import { LoginPage } from '../../../src/pages/login.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { WelcomePage } from '../../../src/pages/welcome.page';
import {
  NAVBAR_ENTRIES,
  PHONE_VIEWPORT,
  TABLET_VIEWPORT,
  TECH_USER_NAME,
  UNKNOWN_ROUTE,
  USER_MENU_LABELS,
} from './home-navigation.data';
import {
  openNavbarRoute,
  openVirtualTerminalIfShown,
  pathIs,
  shownNavbarRoutes,
} from './navigation-helpers';

/**
 * qa/test-cases/home-navigation.test-cases.md — Group 02 - Navbar and user menu.
 * Not automated: 02-HOME-NAV-20 ("Clarification needed" Q-HOME-020: no long-name test data yet).
 * 02-HOME-NAV-21 (sign-in cookie replay) lives in session-cookies.spec.ts: tracing must be off there.
 * Tests that sign out use their own fresh sign-in (signInAs), never the stored `.auth` sessions.
 */
test.describe('Group 02 - Navbar and user menu', { tag: ['@regression', '@home'] }, () => {
  test.describe('Tech User (stored session)', () => {
    test.use(useRole('tech_user'));

    test(
      '02-HOME-NAV-06: Navbar links open the mapped routes',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '02-HOME-NAV-06' } },
      async ({ page, homePage }) => {
        await homePage.goto();

        // Steps 1-5: Reports, Customers, Inventory, Orders → Virtual Terminal, Configuration — each
        // entry shown for the company opens its mapped route without an error page.
        const routes = await shownNavbarRoutes(homePage.navbar);
        expect(routes.length, 'at least one module entry is shown').toBeGreaterThan(0);
        for (const route of routes) await openNavbarRoute(homePage, route);

        // Step 6: Home → `/`.
        await homePage.navbar.goTo('Home');
        await expect(page).toHaveURL(pathIs('/'));
        await homePage.expectLoaded();
      },
    );

    test(
      '02-HOME-NAV-09: User menu for Tech User',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '02-HOME-NAV-09' } },
      async ({ homePage }) => {
        // Step 1: Tech Support / Cake & Wedding Cottage, e-mail, Profile, Sign out.
        const { userMenu } = homePage.navbar;
        await homePage.goto();
        await userMenu.open();
        await expect(userMenu.label(USER_MENU_LABELS.tech_user)).toBeVisible();
        await expect(userMenu.emailLink(getRole('tech_user').username)).toBeVisible();
        await expect(userMenu.profileLink).toBeVisible();
        await expect(userMenu.signOutLink).toBeVisible();
      },
    );

    test(
      '02-HOME-NAV-12: Profile opens My Profile',
      { annotation: { type: 'tc', description: '02-HOME-NAV-12' } },
      async ({ homePage, profilePage }) => {
        // Step 1: user menu → Profile → `/Manage/Index` (My Profile).
        await homePage.goto();
        await homePage.navbar.userMenu.openProfile();
        await profilePage.expectLoaded();

        // Step 2: heading, side links and read-only values (nothing is edited).
        await expect(profilePage.heading).toBeVisible();
        await expect(profilePage.personalInformationLink).toBeVisible();
        await expect(profilePage.changePasswordLink).toHaveAttribute(
          'href',
          /\/Manage\/ChangePassword$/,
        );
        await expect(profilePage.valueRow('First Name')).toContainText(TECH_USER_NAME.first);
        await expect(profilePage.valueRow('Last Name')).toContainText(TECH_USER_NAME.last);
        await expect(profilePage.valueRow('Phone')).toBeVisible();
        await expect(profilePage.valueRow('Email')).toContainText(
          new RegExp(escapeRegExp(getRole('tech_user').username), 'i'),
        );
      },
    );

    test(
      '02-HOME-NAV-16: Unknown route shows a non-working-page response',
      { annotation: { type: 'tc', description: '02-HOME-NAV-16' } },
      async ({ page }) => {
        // Step 1: `/DoesNotExist` → HTTP 404, "The resource cannot be found.", no navbar, no stack trace.
        const unknownRoute = new RestrictedRoutePage(page, UNKNOWN_ROUTE);
        expect(await unknownRoute.visitForStatus(), 'HTTP status').toBe(404);
        await expect(unknownRoute.resourceNotFoundHeading).toBeVisible();
        await expect(unknownRoute.navbar.root).toHaveCount(0);
        await expect(unknownRoute.stackTraceText).toHaveCount(0);
      },
    );

    test(
      '02-HOME-NAV-17: Refresh and Back/Forward keep the session',
      { annotation: { type: 'tc', description: '02-HOME-NAV-17' } },
      async ({ page, homePage, inventoryPage, customersPage, virtualTerminalPage }) => {
        const { navbar } = homePage;

        // Step 1: F5 on Home, Inventory and the Virtual Terminal (Orders dropdown, when shown).
        await homePage.goto();
        await homePage.reload();
        await homePage.expectLoaded();
        await navbar.goTo('Inventory');
        await inventoryPage.expectLoaded();
        await inventoryPage.reload();
        await inventoryPage.expectLoaded();
        await expect(navbar.userMenu.toggle).toBeVisible();
        const terminalShown = await openVirtualTerminalIfShown(inventoryPage);
        test.info().annotations.push({
          type: 'step',
          description: `Virtual Terminal refresh checked: ${terminalShown}`,
        });
        const beforeRefresh = page.url();
        await virtualTerminalPage.reload();
        await expect(page).toHaveURL(beforeRefresh);
        await expect(navbar.userMenu.toggle).toBeVisible();

        // Step 2: Home → Inventory → Customers, then Back / Back / Forward / Forward.
        await navbar.goTo('Home');
        await homePage.expectLoaded();
        await navbar.goTo('Inventory');
        await inventoryPage.expectLoaded();
        await navbar.goTo('Customers');
        await customersPage.expectLoaded();
        await expect(navbar.link('Customers')).toHaveClass(/selected-header-menu/);

        await customersPage.goBack();
        await expect(page).toHaveURL(pathIs(inventoryPage.path));
        await inventoryPage.expectLoaded();
        await expect(navbar.link('Inventory')).toHaveClass(/selected-header-menu/);

        await inventoryPage.goBack();
        await expect(page).toHaveURL(pathIs('/'));
        await homePage.expectLoaded();

        await homePage.goForward();
        await expect(page).toHaveURL(pathIs(inventoryPage.path));
        await inventoryPage.expectLoaded();
        await expect(navbar.link('Inventory')).toHaveClass(/selected-header-menu/);

        await inventoryPage.goForward();
        await expect(page).toHaveURL(pathIs(customersPage.path));
        await customersPage.expectLoaded();
        await expect(navbar.link('Customers')).toHaveClass(/selected-header-menu/);
      },
    );

    test(
      '02-HOME-NAV-19: Navbar usable at narrow viewport',
      { annotation: { type: 'tc', description: '02-HOME-NAV-19' } },
      async ({ homePage, virtualTerminalPage }) => {
        const { navbar } = homePage;
        const desktopViewport = homePage.viewport();
        await homePage.goto();
        const desktopEntries = await navbar.shownEntries(NAVBAR_ENTRIES);

        try {
          // Step 1: 768 × 1024 → Toggle navigation instead of the entries; no horizontal scroll.
          // (`visit`, not `goto`: Home's landmark — the Home link — is collapsed at this width.)
          await homePage.resize(TABLET_VIEWPORT);
          await homePage.visit();
          await expect(homePage.page).toHaveTitle(HomePage.TITLE);
          await expect(navbar.toggleNavigationButton).toBeVisible();
          await expect(navbar.link('Home')).toBeHidden();
          expect(await homePage.hasHorizontalScroll(), 'horizontal scroll at 768 px').toBe(false);

          // Step 2: Toggle navigation → every desktop entry and the user menu are listed.
          await navbar.expandCollapsed();
          for (const entry of desktopEntries) {
            await expect(navbar.link(entry).first(), entry).toBeVisible();
          }
          await expect(navbar.userMenu.toggle).toBeVisible();

          // Step 3: Orders → Virtual Terminal (when shown) opens its route.
          const terminalShown = await openVirtualTerminalIfShown(homePage);
          test.info().annotations.push({
            type: 'step',
            description: `Virtual Terminal opened at 768 px: ${terminalShown}`,
          });
          await expect(virtualTerminalPage.serverErrorPage).toHaveCount(0);

          // Step 4: 375 × 812 → Toggle navigation → user menu: Profile and Sign out reachable.
          await homePage.resize(PHONE_VIEWPORT);
          await homePage.visit();
          await expect(homePage.page).toHaveTitle(HomePage.TITLE);
          await navbar.expandCollapsed();
          await navbar.userMenu.open();
          await navbar.userMenu.scrollItemsIntoView();
          await expect(navbar.userMenu.profileLink).toBeInViewport();
          await expect(navbar.userMenu.signOutLink).toBeInViewport();
          expect(await homePage.hasHorizontalScroll(), 'horizontal scroll at 375 px').toBe(false);
        } finally {
          // Precondition restore: back to the desktop viewport of the chromium project.
          await homePage.resize(desktopViewport);
        }
      },
    );
  });

  test.describe('Non-Tech User (stored session)', () => {
    test.use(useRole('non_tech_user'));

    test(
      '02-HOME-NAV-10: User menu for Non-Tech User',
      { annotation: { type: 'tc', description: '02-HOME-NAV-10' } },
      async ({ homePage }) => {
        // Step 1: Cathy C / Cake & Wedding Cottage, e-mail, Profile, Sign out.
        const { userMenu } = homePage.navbar;
        await homePage.goto();
        await userMenu.open();
        await expect(userMenu.label(USER_MENU_LABELS.non_tech_user)).toBeVisible();
        await expect(userMenu.emailLink(getRole('non_tech_user').username)).toBeVisible();
        await expect(userMenu.profileLink).toBeVisible();
        await expect(userMenu.signOutLink).toBeVisible();
      },
    );
  });

  test.describe('Master Retailer, Distribu-HQ selected (stored session)', () => {
    test.use(useRole('master_retailer'));

    test(
      '02-HOME-NAV-07: Orders link opens the Orders list',
      { annotation: { type: 'tc', description: '02-HOME-NAV-07' } },
      async ({ homePage, ordersPage }) => {
        // Step 1: Orders (plain link for Distribu-HQ) → `/Orders/Index`, title "Orders".
        await homePage.goto();
        await expect(
          homePage.navbar.userMenu.label(USER_MENU_LABELS.master_retailer),
        ).toBeVisible();
        expect(await homePage.navbar.isDropdown('Orders'), 'Orders is a plain link').toBe(false);
        await homePage.navbar.goTo('Orders');
        await ordersPage.expectLoaded();
      },
    );

    test(
      '02-HOME-NAV-11: User menu for Master Retailer',
      { annotation: { type: 'tc', description: '02-HOME-NAV-11' } },
      async ({ homePage }) => {
        // Step 1: Tech Support / Distribu-HQ, e-mail, Profile, Change Location/Company, Sign out.
        const { userMenu } = homePage.navbar;
        await homePage.goto();
        await userMenu.open();
        await expect(userMenu.label(USER_MENU_LABELS.master_retailer)).toBeVisible();
        await expect(userMenu.emailLink(getRole('master_retailer').username)).toBeVisible();
        await expect(userMenu.profileLink).toBeVisible();
        await expect(userMenu.changeCompanyLink).toBeVisible();
        await expect(userMenu.changeCompanyLink).toHaveAttribute(
          'href',
          /\/Account\/SelectRetailer$/,
        );
        await expect(userMenu.signOutLink).toBeVisible();
      },
    );
  });

  test.describe('Own fresh session (signs out)', () => {
    test(
      '02-HOME-NAV-13: Sign out ends the session',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '02-HOME-NAV-13' } },
      async ({ signInAs }) => {
        // Precondition: fresh tech_user session (not the shared stored session).
        const page = await signInAs('tech_user');
        const home = new HomePage(page);
        await home.expectLoaded();

        // Step 1: Sign out → Welcome page with heading and Login link; the user menu is gone.
        await home.navbar.userMenu.signOut();
        const welcome = new WelcomePage(page);
        await welcome.expectLoaded();
        await expect(welcome.loginLink).toBeVisible();
        await expect(home.navbar.userMenu.toggle).toHaveCount(0);

        // Step 2: Login → the sign-in page (LOGIN_PATH, "Welcome back").
        await welcome.openLogin();
        const loginPage = new LoginPage(page);
        await loginPage.expectLoaded();
        await expect(loginPage.heading).toBeVisible();
      },
    );

    test(
      '02-HOME-NAV-14: Protected pages are not reachable after sign out',
      { annotation: { type: 'tc', description: '02-HOME-NAV-14' } },
      async ({ signInAs }) => {
        // Precondition: fresh tech_user session on `/Inventory/Index`.
        const page = await signInAs('tech_user');
        const inventory = new InventoryPage(page);
        await inventory.goto();
        const loginPage = new LoginPage(page);
        const welcome = new WelcomePage(page);

        // Step 1: Sign out, then Back → LOGIN_PATH?ReturnUrl=%2FInventory%2FIndex, no user menu/data.
        await inventory.navbar.userMenu.signOut();
        await welcome.expectLoaded();
        await welcome.goBack();
        await loginPage.expectShownFor(inventory.path);
        await expect(loginPage.heading).toBeVisible();
        await expect(inventory.navbar.userMenu.toggle).toHaveCount(0);
        await expect(inventory.heading).toHaveCount(0);

        // Step 2: `/` → the signed-out Welcome page, not the dashboard.
        await welcome.goto();
        await expect(page).not.toHaveTitle(HomePage.TITLE);

        // Step 3: `/Inventory/Index` → redirect to LOGIN_PATH with a ReturnUrl.
        await inventory.visit();
        await loginPage.expectShownFor(inventory.path);
      },
    );
  });

  test.describe('Signed out at start', () => {
    test.use(useAnonymous());

    test(
      '02-HOME-NAV-15: Unauthenticated direct URL redirects to sign-in',
      { annotation: { type: 'tc', description: '02-HOME-NAV-15' } },
      async ({ page, loginPage, customersPage, configurationPage }) => {
        // Step 1: `/Customers/Index` → LOGIN_PATH?ReturnUrl=%2FCustomers%2FIndex.
        await customersPage.visit();
        await loginPage.expectShownFor(customersPage.path);
        await expect(customersPage.heading).toHaveCount(0);

        // Step 2: `/Configuration/Index` → LOGIN_PATH?ReturnUrl=%2FConfiguration%2FIndex.
        await configurationPage.visit();
        await loginPage.expectShownFor(configurationPage.path);
        await expect(configurationPage.heading).toHaveCount(0);

        // Step 3: sign in there → lands on `/Configuration/Index` (Pomodo Configuration).
        const { username, password } = getRole('tech_user');
        await loginPage.login(username, password);
        await expect(page).toHaveURL(pathIs(configurationPage.path), { timeout: 30_000 });
        await configurationPage.expectLoaded();
      },
    );

    test(
      '02-HOME-NAV-18: Navbar and sign-in operable by keyboard',
      { annotation: { type: 'tc', description: '02-HOME-NAV-18' } },
      async ({ page, loginPage, homePage }) => {
        const { username, password } = getRole('tech_user');
        const { navbar } = homePage;
        const { userMenu } = navbar;

        // Step 1: keyboard only — Email Address → Tab → Password → Tab → Log in → Enter.
        // The fields are reached by their programmatic labels (role + accessible name).
        await loginPage.goto();
        expect(await loginPage.tabUntilFocused(loginPage.usernameInput), 'Email reached').not.toBe(
          -1,
        );
        await expect(loginPage.usernameInput).toBeFocused();
        await loginPage.typeText(username);
        await loginPage.pressKey('Tab');
        await expect(loginPage.passwordInput).toBeFocused();
        await loginPage.typeText(password);
        await loginPage.pressKey('Tab');
        await expect(loginPage.submitButton).toBeFocused();
        await loginPage.pressKey('Enter');
        await expect(page).toHaveURL(pathIs('/'), { timeout: 30_000 });
        await homePage.expectLoaded();

        // Step 2a: user menu — Tab to the toggle, Enter opens, ArrowDown walks the items, Escape closes.
        expect(await homePage.tabUntilFocused(userMenu.toggle), 'user menu reached').not.toBe(-1);
        await expect(userMenu.toggle).toBeFocused();
        await homePage.pressKey('Enter');
        await expect(userMenu.signOutLink).toBeVisible();
        await homePage.pressKey('ArrowDown');
        await expect(userMenu.emailLink(username)).toBeFocused();
        await homePage.pressKey('ArrowDown');
        await expect(userMenu.profileLink).toBeFocused();
        await homePage.pressKey('Escape');
        await expect(userMenu.signOutLink).toBeHidden();

        // Step 2b: a module entry shown in the navbar — F5 resets the focus, Tab to it, Enter opens it.
        const [route] = (await shownNavbarRoutes(navbar)).filter((r) => r.entry !== 'Orders');
        expect(route, 'a plain module entry is shown').toBeDefined();
        await homePage.reload();
        await homePage.expectLoaded();
        expect(await homePage.tabUntilFocused(navbar.link(route.entry)), route.entry).not.toBe(-1);
        await expect(navbar.link(route.entry)).toBeFocused();
        await homePage.pressKey('Enter');
        await expect(page).toHaveURL(pathIs(route.path), { timeout: 30_000 });
      },
    );
  });
});
