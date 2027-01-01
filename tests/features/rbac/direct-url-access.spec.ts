import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { LoginPage } from '../../../src/pages/login.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { UsersPage } from '../../../src/pages/users.page';
import { WelcomePage } from '../../../src/pages/welcome.page';
import { IMPORT_PAGES, TECH_USER_OPTIONS_TABS } from './rbac.data';

/**
 * qa/test-cases/rbac-cascade.test-cases.md — Group 03 - Direct URL denial and access.
 * Routes are opened by typing the URL; denials must render without the page controls.
 * Not automated: 03-RBAC-DEN-05, -08, -11, -12 ("Clarification needed").
 */
test.describe('Group 03 - Direct URL denial and access', { tag: ['@regression', '@rbac'] }, () => {
  test.describe('Non-Tech User', () => {
    test.use(useRole('non_tech_user'));

    test(
      '03-RBAC-DEN-01: Non-Tech User opens Tech User Config Options by URL',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-RBAC-DEN-01' } },
      async ({ page }) => {
        const route = new RestrictedRoutePage(page, '/Configuration/TechUserOptions');
        await route.goto();
        await expect(route.notValidForUser).toBeVisible();
        for (const tab of TECH_USER_OPTIONS_TABS) await expect(route.tab(tab), tab).toHaveCount(0);
        await expect(route.formControls).toHaveCount(0);
      },
    );

    test(
      '03-RBAC-DEN-02: Non-Tech User opens Product Import by URL',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-RBAC-DEN-02' } },
      async ({ page }) => {
        const route = new RestrictedRoutePage(page, '/Configuration/ProductImport');
        await route.goto();
        await expect(route.notValidForUser).toBeVisible();
        await expect(route.importControls()).toHaveCount(0);
        await expect(route.formControls).toHaveCount(0);
      },
    );

    test(
      '03-RBAC-DEN-03: Non-Tech User opens the remaining Tech Control and R2R routes by URL',
      { annotation: { type: 'tc', description: '03-RBAC-DEN-03' } },
      async ({ page, r2rCopyProductsPage }) => {
        // Step 1: each route → "This option is not valid for current user." and no controls.
        for (const path of [...Object.values(IMPORT_PAGES), r2rCopyProductsPage.path]) {
          const route = new RestrictedRoutePage(page, path);
          await route.goto();
          await expect(route.notValidForUser, path).toBeVisible();
          await expect(route.importControls(), path).toHaveCount(0);
          await expect(route.formControls, path).toHaveCount(0);
          await expect(route.tables, path).toHaveCount(0);
        }
      },
    );
  });

  test.describe('Master Retailer (HQ)', () => {
    test.use(useRole('master_retailer'));

    test(
      '03-RBAC-DEN-04: Master Retailer opens HQ-invalid routes',
      { annotation: { type: 'tc', description: '03-RBAC-DEN-04' } },
      async ({ page }) => {
        // Step 1: Price Check/Change; Step 2: Bumpbar Configuration.
        for (const path of ['/Inventory/PriceCheck', '/Configuration/BumpbarConfigure']) {
          const route = new RestrictedRoutePage(page, path);
          await route.goto();
          await expect(route.notValidForHq, path).toBeVisible();
          await expect(route.formControls, path).toHaveCount(0);
        }
      },
    );
  });

  test.describe('Signed out', () => {
    test.use(useAnonymous());

    test(
      '03-RBAC-DEN-06: Unauthenticated user cannot open Configuration > Users',
      { annotation: { type: 'tc', description: '03-RBAC-DEN-06' } },
      async ({ loginPage, usersPage }) => {
        await usersPage.visit();
        await loginPage.expectLoaded();
        await expect(usersPage.heading).toBeHidden();
        await expect(usersPage.grid.rows).toHaveCount(0);
      },
    );
  });

  test.describe('Own fresh session', () => {
    test(
      '03-RBAC-DEN-07: Sign out then Back does not reveal a protected page',
      { annotation: { type: 'tc', description: '03-RBAC-DEN-07' } },
      async ({ signInAs }) => {
        // Precondition: Tech User on a protected page (own session, so signing out leaves others intact).
        const page = await signInAs('tech_user');
        const users = new UsersPage(page);
        const loginPage = new LoginPage(page);
        await users.goto();

        const welcome = new WelcomePage(page);

        // Step 1: Sign out → signed-out Welcome page at `/` with the Login link top-right.
        await users.navbar.userMenu.signOut();
        await welcome.expectLoaded();
        await expect(welcome.loginLink).toBeVisible();

        // Step 2: Back → protected page not revealed; a signed-out page (Welcome or login) is shown.
        await users.goBack();
        await expect(welcome.heading.or(loginPage.passwordInput)).toBeVisible();
        await expect(users.heading).toBeHidden();
        await expect(users.grid.rows).toHaveCount(0);
      },
    );
  });

  test.describe('Sub-Retailer 1 (Evolve)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '03-RBAC-DEN-09: Sub-Retailer 1 opens Inventory without a server error',
      { annotation: { type: 'tc', description: '03-RBAC-DEN-09' } },
      async ({ page, homePage, inventoryPage, serverErrors }) => {
        const route = new RestrictedRoutePage(page, inventoryPage.path);

        // Direct URL.
        await inventoryPage.goto();
        await expect(inventoryPage.sidebarLink('Products')).toBeVisible();
        await expect(inventoryPage.sidebarLink('Location Quantities')).toBeVisible();
        await expect(route.serverErrorText).toBeHidden();

        // From the Inventory navbar entry.
        await homePage.goto();
        await homePage.navbar.goTo('Inventory');
        await inventoryPage.expectLoaded();
        await expect(inventoryPage.sidebarLink('Products')).toBeVisible();
        await expect(route.serverErrorText).toBeHidden();
        expect(serverErrors).toEqual([]);
      },
    );
  });
});
