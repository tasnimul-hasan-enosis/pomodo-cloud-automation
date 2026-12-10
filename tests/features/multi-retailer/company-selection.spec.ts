import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';
import { HomePage } from '../../../src/pages/home.page';
import { LoginPage } from '../../../src/pages/login.page';
import type { SelectCompanyPage } from '../../../src/pages/select-company.page';
import { WelcomePage } from '../../../src/pages/welcome.page';
import {
  houstonToggle,
  LINKED_SUB_RETAILERS,
  restoreLinked,
  useTemporaryUnlink,
} from './houston-state';
import {
  COMPANIES,
  DISTRIBU_COMPANY_NAVBAR,
  HOUSTON_TILES,
  HQ_SELECTABLE_CODES,
  HQ_SELECT_COMPANY_NAVBAR,
  techSupportLabel,
} from './multi-retailer.data';

const { distribuHq, distribuHouston, evolve } = COMPANIES;
const SELECT_A_COMPANY = 'Select a Company';

/**
 * qa/test-cases/multi-retailer.test-cases.md — Group 03 - Company selection after login.
 * QA decision 2026-12-10: Select a Company is shown only to the Master Retailer while ≥1 sub-retailer is
 * linked; sub-retailer users sign in straight to the dashboard.
 * Not automated: 03-RTL-SEL-09 (Q-RTL-011), 03-RTL-SEL-10 (Q-RTL-009) ("Clarification needed");
 * 03-RTL-SEL-03 and 03-RTL-SEL-06 (Deprecated 2026-12-10).
 * 03-RTL-SEL-13 asserts REQ-RTL-016 and stays failing while BUG-001 exists.
 */
test.describe('Group 03 - Company selection after login', { tag: ['@regression', '@rtl'] }, () => {
  test.describe('Signed out at start', () => {
    test.use(useAnonymous());

    /** Signs a role in on the anonymous page without completing the company selection. */
    async function signInToSelectCompany(
      loginPage: LoginPage,
      selectCompanyPage: SelectCompanyPage,
      role: string,
    ): Promise<void> {
      const { username, password } = getRole(role);
      await loginPage.goto();
      await loginPage.login(username, password);
      await selectCompanyPage.expectLoaded();
    }

    test(
      '03-RTL-SEL-01: Sub-Retailer goes straight to the dashboard after login',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-RTL-SEL-01' } },
      async ({ page, loginPage, homePage }) => {
        // Step 1: sign in → My Pomodo Dashboard, not /Account/SelectRetailer, no Select a Company.
        const { username, password } = getRole('sub_retailer_1');
        await loginPage.goto();
        await loginPage.login(username, password);
        await homePage.expectLoaded();
        await expect(page).not.toHaveURL(/\/Account\/SelectRetailer/);
        await expect(page).not.toHaveTitle(SELECT_A_COMPANY);
      },
    );

    test(
      '03-RTL-SEL-04: Master Retailer company selection after login',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-RTL-SEL-04' } },
      async ({ loginPage, selectCompanyPage, homePage }) => {
        // Step 1: Select a Company with dishq, dismn, diswh; HQ navbar + "Tech Support Select a Company".
        await signInToSelectCompany(loginPage, selectCompanyPage, 'master_retailer');
        expect(await selectCompanyPage.companyCodes()).toEqual([...HQ_SELECTABLE_CODES]);
        for (const item of HQ_SELECT_COMPANY_NAVBAR) {
          await expect(selectCompanyPage.navbar.link(item), item).toBeVisible();
        }
        await expect(
          selectCompanyPage.navbar.userMenu.label(techSupportLabel(SELECT_A_COMPANY)),
        ).toBeVisible();

        // Step 2: Select dishq → dashboard "Tech Support Distribu-HQ".
        await selectCompanyPage.selectCompany(distribuHq.code);
        await homePage.expectLoaded();
        await expect(
          homePage.navbar.userMenu.label(techSupportLabel(distribuHq.name)),
        ).toBeVisible();
      },
    );

    test(
      '03-RTL-SEL-05: Unauthenticated user cannot open Select a Company',
      { annotation: { type: 'tc', description: '03-RTL-SEL-05' } },
      async ({ loginPage, selectCompanyPage }) => {
        await selectCompanyPage.visit();
        await loginPage.expectLoaded();
        await expect(selectCompanyPage.companyRows).toHaveCount(0);
      },
    );

    test(
      '03-RTL-SEL-11: Master Retailer opens an enabled Sub-Retailer with Select and switches back',
      {
        // @retailer-switch (automation-plan §2.3): the selected company may be stored server-side for
        // the HQ login, so switching runs in the serial-state phase and ends on Distribu-HQ.
        tag: ['@retailer-switch'],
        annotation: { type: 'tc', description: '03-RTL-SEL-11' },
      },
      async ({ asRole, loginPage, selectCompanyPage, homePage }) => {
        // Precondition: 01-RTL-ENA-12 step 3 — Distribu-Houston selected in Distribu-HQ Sub Retailers.
        const houstonSelected = await houstonToggle(await asRole('super_user')).isSelected();
        // eslint-disable-next-line playwright/no-skipped-test -- TC precondition: skip, not fail
        test.skip(
          !houstonSelected,
          'Distribu-Houston is not selected in Distribu-HQ Sub Retailers',
        );

        // Step 1: three rows with Select; the 4th column is empty right after login.
        await signInToSelectCompany(loginPage, selectCompanyPage, 'master_retailer');
        expect(await selectCompanyPage.companyCodes()).toEqual([...HQ_SELECTABLE_CODES]);
        for (const code of HQ_SELECTABLE_CODES) {
          await expect(selectCompanyPage.selectButton(code), code).toBeVisible();
          await expect(selectCompanyPage.currentSelection(code), code).toHaveCount(0);
        }

        try {
          // Step 2: Select dismn → Distribu-Houston dashboard, navbar and tiles.
          await selectCompanyPage.selectCompany(distribuHouston.code);
          await homePage.expectLoaded();
          await expect(
            homePage.navbar.userMenu.label(techSupportLabel(distribuHouston.name)),
          ).toBeVisible();
          for (const item of DISTRIBU_COMPANY_NAVBAR) {
            await expect(homePage.navbar.link(item), item).toBeVisible();
          }
          for (const tile of HOUSTON_TILES) {
            await expect(homePage.tile(tile), tile).toBeVisible();
          }

          // Step 3: Change Location/Company → grid with "Current Selection" on dismn.
          await homePage.navbar.userMenu.changeCompany();
          await selectCompanyPage.expectLoaded();
          await expect(selectCompanyPage.currentSelection(distribuHouston.code)).toBeVisible();
        } finally {
          // Step 4 (and end state of the precondition): back to Distribu-HQ.
          await selectCompanyPage.switchTo(distribuHq.code);
        }
        await homePage.expectLoaded();
        await expect(
          homePage.navbar.userMenu.label(techSupportLabel(distribuHq.name)),
        ).toBeVisible();
      },
    );
  });

  test.describe('Sub-Retailer 1 signed in (Evolve)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '03-RTL-SEL-02: Sub-Retailer dashboard is scoped to its own company',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-RTL-SEL-02' } },
      async ({ homePage }) => {
        // Step 1: My Pomodo Dashboard with user menu "Tech Support Evolve".
        await homePage.goto();
        await homePage.expectLoaded();
        await expect(homePage.navbar.userMenu.label(techSupportLabel(evolve.name))).toBeVisible();
      },
    );

    test(
      '03-RTL-SEL-07: Dashboard stays on the selected company after refresh and Back',
      { annotation: { type: 'tc', description: '03-RTL-SEL-07' } },
      async ({ page, homePage }, testInfo) => {
        // Precondition: signed in as Sub-Retailer 1 (dashboard for Evolve; no company selection).
        await homePage.goto();
        await expect(homePage.navbar.userMenu.label(techSupportLabel(evolve.name))).toBeVisible();

        // Step 1: refresh → still Evolve.
        await homePage.reload();
        await homePage.expectLoaded();
        await expect(homePage.navbar.userMenu.label(techSupportLabel(evolve.name))).toBeVisible();

        // Step 2: Back → behaviour recorded.
        await homePage.goBack();
        testInfo.annotations.push({
          type: 'observation',
          description: `Back after refresh → ${new URL(page.url()).pathname} (title "${await page.title()}")`,
        });
      },
    );

    test(
      '03-RTL-SEL-13: Sub-Retailer cannot reach other companies through /Account/SelectRetailer',
      {
        tag: ['@security'],
        annotation: [
          { type: 'tc', description: '03-RTL-SEL-13' },
          {
            type: 'bug',
            description:
              'BUG-001 — fails while the defect exists (Distribu-HQ offered to Sub-Retailer 1)',
          },
        ],
      },
      async ({ homePage, selectCompanyPage }) => {
        // Step 1: open /Account/SelectRetailer directly → no dishq / dismn row (denied, redirected,
        // or only Evolve listed). Wait for the page to settle first so an unloaded grid cannot pass.
        await selectCompanyPage.visit();
        await selectCompanyPage.waitUntilSettled(evolve.code);
        await expect(selectCompanyPage.rowByCode(distribuHq.code)).toHaveCount(0);
        await expect(selectCompanyPage.rowByCode(distribuHouston.code)).toHaveCount(0);

        // Step 2: with no Select action for another company (step 1), nothing is clicked; the session
        // stays on Evolve.
        await homePage.goto();
        await homePage.expectLoaded();
        await expect(homePage.navbar.userMenu.label(techSupportLabel(evolve.name))).toBeVisible();
        await expect(homePage.navbar.userMenu.label(techSupportLabel(distribuHq.name))).toHaveCount(
          0,
        );
        await expect(
          homePage.navbar.userMenu.label(techSupportLabel(distribuHouston.name)),
        ).toHaveCount(0);
      },
    );
  });

  test.describe('Own fresh session', () => {
    test(
      '03-RTL-SEL-08: Sub-Retailer goes straight to the dashboard on every login',
      { annotation: { type: 'tc', description: '03-RTL-SEL-08' } },
      async ({ signInAs }) => {
        // Precondition: signed in as Sub-Retailer 1 (own session, so signing out leaves others intact).
        const page = await signInAs('sub_retailer_1');
        const home = new HomePage(page);
        await home.expectLoaded();

        // Step 1: sign out and sign in again → My Pomodo Dashboard ("Tech Support Evolve"), no Select.
        await home.navbar.userMenu.signOut();
        await new WelcomePage(page).expectLoaded();
        const loginPage = new LoginPage(page);
        const { username, password } = getRole('sub_retailer_1');
        await loginPage.goto();
        await loginPage.login(username, password);
        await home.expectLoaded();
        await expect(home.navbar.userMenu.label(techSupportLabel(evolve.name))).toBeVisible();
        await expect(page).not.toHaveURL(/\/Account\/SelectRetailer/);
        await expect(page).not.toHaveTitle(SELECT_A_COMPANY);
      },
    );
  });

  test.describe('Distribu-HQ without linked Sub-Retailers (serial-state)', () => {
    test.use(useAnonymous());
    // Setup: deselect Distribu-Houston and Evolve + Save; guaranteed cleanup re-selects and verifies both.
    useTemporaryUnlink(LINKED_SUB_RETAILERS);

    test(
      '03-RTL-SEL-12: Master Retailer with no linked Sub-Retailer goes straight to the dashboard',
      { tag: ['@cascade'], annotation: { type: 'tc', description: '03-RTL-SEL-12' } },
      async ({ asRole, page, loginPage, homePage }) => {
        // Hooks save twice and reload company data four times (3-5 s each): verify-run 2026-12-10
        // measured 33-60 s against the 60 s default, so the test gets a per-test budget.
        test.slow();

        // Step 1: Master Retailer → My Pomodo Dashboard directly ("Tech Support Distribu-HQ").
        const { username, password } = getRole('master_retailer');
        await loginPage.goto();
        await loginPage.login(username, password);
        await homePage.expectLoaded();
        await expect(page).not.toHaveURL(/\/Account\/SelectRetailer/);
        await expect(page).not.toHaveTitle(SELECT_A_COMPANY);
        await expect(
          homePage.navbar.userMenu.label(techSupportLabel(distribuHq.name)),
        ).toBeVisible();

        // Step 2: cleanup check — both selected again after reload (afterEach re-verifies, idempotent).
        await restoreLinked(await asRole('super_user'), LINKED_SUB_RETAILERS);
      },
    );
  });
});
