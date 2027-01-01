import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { HomePage } from '../../../src/pages/home.page';
import { COMPANIES, QUEUE_TABS, SETUP_01_MODULE } from './orders.data';

const { cakeAndWeddingCottage: cwc } = COMPANIES;

/**
 * qa/test-cases/orders.test-cases.md — Group 01 - Availability and access.
 * Read-only TCs only look at the navbar, the Home tiles and the Orders landing ("New Order" is never clicked, OBS-019).
 * 01-ORD-ADD-03 is the only state-changing TC: it disables Orders for Cake & Wedding Cottage (@writes-cwc → serial-state)
 * and restores it, also in `afterEach` when an assertion stops it early.
 */
test.describe('Group 01 - Availability and access', { tag: ['@regression', '@ord'] }, () => {
  test.describe('Master Retailer (Distribu-HQ)', () => {
    test.use(useRole('master_retailer'));

    test(
      '01-ORD-ADD-01: Orders item and New Order tile are available',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-ORD-ADD-01' } },
      async ({ homePage }) => {
        await homePage.goto();

        // Step 1: Orders in the navbar and the New Order tile on Home.
        await expect(homePage.navbar.link('Orders')).toBeVisible();
        expect(await homePage.isTileShown('New Order'), 'New Order tile on Home').toBe(true);
      },
    );
  });

  test.describe('Signed out', () => {
    test.use(useAnonymous());

    test(
      '01-ORD-ADD-06: Unauthenticated direct URL redirects to sign-in',
      { annotation: { type: 'tc', description: '01-ORD-ADD-06' } },
      async ({ loginPage, ordersPage }) => {
        // Step 1: open /Orders/Index without a session → sign-in page, no Orders content.
        await ordersPage.visit();
        await loginPage.expectLoaded();
        await expect(ordersPage.heading).toBeHidden();
        await expect(ordersPage.filterPanel).toBeHidden();
      },
    );
  });

  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '01-ORD-ADD-10: Orders is available for the CWC Tech User after SETUP-01',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-ORD-ADD-10' } },
      async ({ homePage, ordersPage }) => {
        await homePage.goto();

        // Step 1: Orders is shown (a dropdown at CWC since SETUP-01).
        await expect(homePage.navbar.link('Orders').first()).toBeVisible();

        // Step 2: Orders → Orders opens /Orders/Index with the four queue tabs.
        await homePage.navbar.openDropdownItem('Orders', 'Orders');
        await ordersPage.expectLoaded();
        await expect(ordersPage.heading).toBeVisible({ timeout: 60_000 });
        await ordersPage.expectTabsLoaded();
        for (const tab of QUEUE_TABS) await expect(ordersPage.queueTab(tab), tab).toBeVisible();
      },
    );
  });

  test.describe('Sub Retailer 1 (Evolve)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '01-ORD-ADD-11: Orders is available for Sub Retailer 1 after SETUP-02',
      { annotation: { type: 'tc', description: '01-ORD-ADD-11' } },
      async ({ homePage, ordersPage, serverErrors }) => {
        await homePage.goto();

        // Step 1: Orders is shown.
        await expect(homePage.navbar.link('Orders')).toBeVisible();

        // Step 2: Orders → /Orders/Index with the four queue tabs, no HTTP 500.
        await homePage.navbar.goTo('Orders');
        await ordersPage.expectLoaded();
        await ordersPage.expectTabsLoaded();
        for (const tab of QUEUE_TABS) await expect(ordersPage.queueTab(tab), tab).toBeVisible();
        await expect(ordersPage.serverErrorPage).toBeHidden();
        expect(serverErrors).toEqual([]);
      },
    );
  });

  test.describe('Orders disabled for Cake & Wedding Cottage (state-changing)', () => {
    test.use(useRole('super_user'));
    let restorePending = false;

    test.afterEach(async ({ page }) => {
      // Restore safety net if the test stopped before its own restore step.
      if (!restorePending) return;
      await new CompanyDetailPage(page, cwc.id).setModuleSelected(
        SETUP_01_MODULE.section,
        SETUP_01_MODULE.item,
        true,
      );
      restorePending = false;
    });

    test(
      '01-ORD-ADD-03: Orders is absent for CWC users',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '01-ORD-ADD-03' } },
      async ({ page, signInAs }) => {
        const homeOf = async (role: string): Promise<HomePage> => {
          const home = new HomePage(await signInAs(role));
          await home.expectLoaded();
          return home;
        };
        const detail = new CompanyDetailPage(page, cwc.id);

        // Precondition: SETUP-01 applied; Super User de-selects Orders for CWC and saves.
        restorePending = true;
        expect(
          await detail.setModuleSelected(SETUP_01_MODULE.section, SETUP_01_MODULE.item, false),
          'Orders was selected (SETUP-01)',
        ).toBe(true);

        // Steps 1-2: Tech User, then Non-Tech User (fresh sessions) → neither Orders nor New Order.
        for (const role of ['tech_user', 'non_tech_user']) {
          const home = await homeOf(role);
          expect(await home.navbar.isShown('Orders'), `${role}: Orders in the navbar`).toBe(false);
          expect(await home.isTileShown('New Order'), `${role}: New Order tile`).toBe(false);
        }

        // Step 3: restore Orders and sign in again as the Tech User → Orders is back.
        await detail.setModuleSelected(SETUP_01_MODULE.section, SETUP_01_MODULE.item, true);
        restorePending = false;
        const home = await homeOf('tech_user');
        await expect(home.navbar.link('Orders').first()).toBeVisible();
      },
    );
  });
});
