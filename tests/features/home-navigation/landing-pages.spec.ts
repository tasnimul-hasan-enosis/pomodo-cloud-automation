import { test, expect, useRole } from '../../../src/fixtures/test';
import { NAVBAR_ROUTES } from './home-navigation.data';
import { openNavbarRoute, shownNavbarRoutes, whenShown } from './navigation-helpers';

/** Landing pages of 04-HOME-LND-02 (in TC order). */
const MASTER_LANDINGS = ['Inventory', 'Customers', 'Configuration', 'Reports'];
/** Landing pages of 04-HOME-LND-03 step 2 (in TC order). */
const SUB_RETAILER_LANDINGS = ['Customers', 'Orders', 'Configuration', 'Reports'];

const routesFor = (entries: readonly string[]) =>
  entries.flatMap((entry) => NAVBAR_ROUTES.filter((r) => r.entry === entry));

/**
 * qa/test-cases/home-navigation.test-cases.md — Group 04 - Module landing pages.
 * Navbar entries are configured per company by the Super User: each landing page is opened when its
 * entry is shown (QA decision 2026-12-10). Page contents are covered by the INV/CUS/CFG/RPT test cases.
 */
test.describe('Group 04 - Module landing pages', { tag: ['@regression', '@home'] }, () => {
  test.describe('Tech User (stored session)', () => {
    test.use(useRole('tech_user'));

    test(
      '04-HOME-LND-01: Landing pages open for Tech User',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '04-HOME-LND-01' } },
      async ({ homePage, inventoryPage, customersPage, configurationPage, reportsPage }) => {
        const { navbar } = homePage;
        await homePage.goto();
        const opened: boolean[] = [];

        // Step 1: Inventory → `/Inventory/Index` listing inventory sub-modules as links.
        opened.push(
          await whenShown(navbar, 'Inventory', async () => {
            await navbar.goTo('Inventory');
            await inventoryPage.expectLoaded();
            await expect(inventoryPage.sidebarLink('Products')).toBeVisible();
          }),
        );

        // Step 2: Customers → `/Customers/Index`, title My Customers.
        opened.push(
          await whenShown(navbar, 'Customers', async () => {
            await navbar.goTo('Customers');
            await customersPage.expectLoaded();
          }),
        );

        // Step 3: Configuration → `/Configuration/Index` with collapsible sections.
        opened.push(
          await whenShown(navbar, 'Configuration', async () => {
            await navbar.goTo('Configuration');
            await configurationPage.expectLoaded();
            await expect(configurationPage.sidebar.sectionButtons.first()).toHaveAttribute(
              'aria-expanded',
              'false',
            );
          }),
        );

        // Step 4: Reports → `/MyHub/Index` showing report categories.
        opened.push(
          await whenShown(navbar, 'Reports', async () => {
            await navbar.goTo('Reports');
            await reportsPage.expectLoaded();
            expect((await reportsPage.categoryNames()).length).toBeGreaterThan(0);
          }),
        );

        expect(opened, 'at least one landing page is shown').toContain(true);
      },
    );
  });

  test.describe('Master Retailer, Distribu-HQ selected (stored session)', () => {
    test.use(useRole('master_retailer'));

    test(
      '04-HOME-LND-02: Landing pages open for Master Retailer',
      { annotation: { type: 'tc', description: '04-HOME-LND-02' } },
      async ({ homePage }) => {
        // Step 1: Inventory, Customers, Configuration, Reports (each when shown) open at their routes
        // with their page titles and no error page.
        await homePage.goto();
        const routes = await shownNavbarRoutes(homePage.navbar, routesFor(MASTER_LANDINGS));
        expect(routes.length, 'at least one landing page is shown').toBeGreaterThan(0);
        for (const route of routes) await openNavbarRoute(homePage, route, { withTitle: true });
      },
    );
  });

  test.describe('Sub Retailer 1 - Evolve (stored session)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '04-HOME-LND-03: Sub Retailer direct URL to Inventory',
      { annotation: { type: 'tc', description: '04-HOME-LND-03' } },
      async ({ inventoryPage }) => {
        // Step 1: `/Inventory/Index` directly → renders; no HTTP 500, no stack trace.
        const status = await inventoryPage.visitForStatus();
        expect(status, 'HTTP status of /Inventory/Index').toBeLessThan(500);
        await inventoryPage.expectLoaded();
        await expect(inventoryPage.serverErrorPage).toHaveCount(0);
        await expect(inventoryPage.stackTraceText).toHaveCount(0);

        // Step 2: Customers, Orders, Configuration, Reports (each when shown) open at their routes.
        const routes = await shownNavbarRoutes(
          inventoryPage.navbar,
          routesFor(SUB_RETAILER_LANDINGS),
        );
        expect(routes.length, 'at least one landing page is shown').toBeGreaterThan(0);
        for (const route of routes)
          await openNavbarRoute(inventoryPage, route, { withTitle: true });
      },
    );
  });
});
