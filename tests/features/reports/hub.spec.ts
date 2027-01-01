import type { Page } from '@playwright/test';
import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { LoginPage } from '../../../src/pages/login.page';
import { ReportsPage } from '../../../src/pages/reports.page';
import { pathIs } from '../home-navigation/navigation-helpers';
import { CATEGORIES, HUB_CATALOGUES, HUB_ROLES, HUB_TITLE, ROUTES } from './reports.data';

/** The hub page for a role: `tech_user` keeps the test's own page, other roles get their own session. */
async function hubPageFor(
  role: (typeof HUB_ROLES)[number],
  ownPage: ReportsPage,
  asRole: (role: (typeof HUB_ROLES)[number]) => Promise<Page>,
): Promise<ReportsPage> {
  return role === 'tech_user' ? ownPage : new ReportsPage(await asRole(role));
}

/**
 * qa/test-cases/reports.test-cases.md — Group 01 - Reports hub navigation.
 * Read-only: only the navbar, the category accordion and report links are used; no report is run.
 */
test.describe('Group 01 - Reports hub navigation', { tag: ['@regression', '@rpt'] }, () => {
  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test(
      '01-RPT-HUB-01: Reports in the navbar opens the Pomodo Reports hub',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '01-RPT-HUB-01' } },
      async ({ homePage, asRole }) => {
        // tech_user on this test's page; precondition: repeat for non_tech_user and master_retailer.
        const runs: [string, ReportsPage][] = [
          ['tech_user', new ReportsPage(homePage.page)],
          ...(await Promise.all(
            HUB_ROLES.slice(1).map(
              async (role) => [role, new ReportsPage(await asRole(role))] as [string, ReportsPage],
            ),
          )),
        ];

        for (const [role, reports] of runs) {
          // Step 1: click Reports in the navbar → /MyHub/Index.
          await reports.page.goto('/');
          await reports.navbar.goTo('Reports');
          await expect(reports.page, `${role}: URL`).toHaveURL(pathIs(ROUTES.hub));

          // Step 2: the title is "Pomodo Reports".
          await expect(reports.page, `${role}: title`).toHaveTitle(HUB_TITLE);
        }
      },
    );

    test(
      '01-RPT-HUB-03: Switch between all report categories',
      { annotation: { type: 'tc', description: '01-RPT-HUB-03' } },
      async ({ reportsPage, asRole }) => {
        test.setTimeout(180_000);

        // Precondition: run for all three roles; tech_user on this test's page.
        for (const role of HUB_ROLES) {
          const reports = await hubPageFor(role, reportsPage, asRole);
          await reports.goto();

          // Step 1: each category in turn → its own report list, no error page; the other categories stay listed.
          for (const category of CATEGORIES) {
            await reports.expectCategoryReports(category, HUB_CATALOGUES[role][category]);
            await reports.categories.collapse(category);
          }
          expect(await reports.categoryNames(), role).toEqual([...CATEGORIES]);
          await expect(reports.serverErrorPage, role).toHaveCount(0);
        }
      },
    );

    test(
      '01-RPT-HUB-07: Refresh and Back/Forward on the Reports hub',
      { annotation: { type: 'tc', description: '01-RPT-HUB-07' } },
      async ({ page, reportsPage }) => {
        // Step 1: switch category, open a report, then Back and Forward.
        await reportsPage.goto();
        await reportsPage.categories.open('Customer Reports', 'Customer List');
        await expect(page).toHaveURL(pathIs('/MyHub/CustomerList'));

        await reportsPage.goBack();
        await reportsPage.expectLoaded();
        await expect(page).toHaveURL(pathIs(ROUTES.hub));
        await expect(reportsPage.categories.sectionButtons).toHaveCount(CATEGORIES.length);
        await expect(reportsPage.serverErrorPage).toHaveCount(0);

        await reportsPage.goForward();
        await expect(page).toHaveURL(pathIs('/MyHub/CustomerList'));
        await expect(reportsPage.serverErrorPage).toHaveCount(0);

        // Step 2: refresh the hub → loads with the title "Pomodo Reports".
        await reportsPage.goto();
        await reportsPage.reload();
        await reportsPage.expectLoaded();
        await expect(page).toHaveTitle(HUB_TITLE);
      },
    );
  });

  test.describe('Signed out', () => {
    test.use(useAnonymous());

    test(
      '01-RPT-HUB-06: Anonymous access to the Reports pages redirects to login',
      { annotation: { type: 'tc', description: '01-RPT-HUB-06' } },
      async ({ page, reportsPage }) => {
        const loginPage = new LoginPage(page);

        // Step 1: /MyHub/Index without a session → login page, no report content.
        await reportsPage.visitPath(ROUTES.hub);
        await loginPage.expectLoaded();
        await expect(page).toHaveURL(/\/Account\/Login/);
        await expect(reportsPage.heading).toBeHidden();

        // Step 2: /MyHub/ZReports without a session → login page.
        await reportsPage.visitPath(ROUTES.zReports);
        await loginPage.expectLoaded();
        await expect(page).toHaveURL(/\/Account\/Login/);
        await expect(reportsPage.heading).toBeHidden();
      },
    );
  });

  test.describe('Sub Retailer 1 - Evolve (stored session, after SETUP-02)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '01-RPT-HUB-08: sub_retailer_1 opens the Reports hub after SETUP-02',
      { annotation: { type: 'tc', description: '01-RPT-HUB-08' } },
      async ({ homePage, reportsPage }) => {
        // Step 1: Reports is present in the navbar.
        await homePage.goto();
        await expect(homePage.navbar.link('Reports')).toBeVisible();

        // Step 2: Reports → /MyHub/Index, title "Pomodo Reports", the nine categories, no HTTP 500 / stack trace.
        await homePage.navbar.goTo('Reports');
        await reportsPage.expectLoaded();
        await expect(homePage.page).toHaveURL(pathIs(ROUTES.hub));
        expect(await reportsPage.categoryNames()).toEqual([...CATEGORIES]);
        await expect(reportsPage.serverErrorPage).toHaveCount(0);
        await expect(reportsPage.stackTraceText).toHaveCount(0);
      },
    );
  });
});
