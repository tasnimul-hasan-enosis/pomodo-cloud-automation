import type { Page } from '@playwright/test';
import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { env } from '../../../src/config/env';
import { getRole } from '../../../src/config/roles';
import { blockMiniProfiler, trackServerErrors } from '../../../src/fixtures/network';
import { AccountDetailsPage } from '../../../src/pages/account-details.page';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { CompanyListingPage } from '../../../src/pages/company-listing.page';
import { ConfigurationPage } from '../../../src/pages/configuration.page';
import { HomePage } from '../../../src/pages/home.page';
import { LoginPage } from '../../../src/pages/login.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { RetailerCompanyDetailsPage } from '../../../src/pages/retailer-company-details.page';
import {
  houstonStatus,
  houstonToggle,
  restoreHoustonActive,
  restoreLinked,
  useTemporaryHoustonDeactivation,
} from './houston-state';
import {
  COMPANIES,
  DIS_CODE,
  HQ_SELECTABLE_CODES,
  INACTIVE_ACCOUNT_MESSAGE,
  STATUS_CONTROL_PATTERN,
  techSupportLabel,
} from './multi-retailer.data';

const { distribuHq, distribuHouston, evolve, cakeAndWeddingCottage } = COMPANIES;

/**
 * qa/test-cases/multi-retailer.test-cases.md — Group 01 - Sub-retailer activation.
 * QA decision Q-RTL-016 (2026-12-10): activation = Distribu-Houston's own Status → Active + Enabled
 * (`/Admin/Details/283`); linking = Distribu-HQ's Sub Retailers toggle (`/Admin/Details/282`).
 * Not automated (callout "Clarification needed"): 01-RTL-ENA-08 (Q-RTL-006).
 */
test.describe('Group 01 - Sub-retailer activation', { tag: ['@regression', '@rtl'] }, () => {
  test.describe('Distribu-Houston temporarily deactivated (serial-state)', () => {
    // Logins happen on the anonymous `page`; Super User steps use asRole('super_user').
    test.use(useAnonymous());
    useTemporaryHoustonDeactivation();

    test(
      '01-RTL-ENA-01: Super User activates Sub-Retailer, Sub-Retailer logs in',
      {
        tag: ['@smoke', '@houston-mutation'],
        annotation: { type: 'tc', description: '01-RTL-ENA-01' },
      },
      async ({ asRole, page, loginPage, homePage, selectCompanyPage, welcomePage }) => {
        // Five steps with four logins and two Super User saves (each 3-5 s on QA): per-test budget.
        test.slow();
        const superUserPage = await asRole('super_user');
        const status = houstonStatus(superUserPage);
        // Precondition (TC): Distribu-Houston stays linked in Distribu-HQ's Sub Retailers (baseline).
        await restoreLinked(superUserPage);

        // Step 1: Sub-Retailer 2 is refused while inactive; still on the login page.
        const subRetailer2 = getRole('sub_retailer_2');
        await loginPage.goto();
        await loginPage.login(subRetailer2.username, subRetailer2.password);
        await expect(loginPage.inactiveCompanyError).toBeVisible({ timeout: 30_000 });
        await expect(loginPage.inactiveCompanyError).toHaveText(INACTIVE_ACCOUNT_MESSAGE);
        await loginPage.expectLoaded();

        // Step 2: Super User switches Active + Enabled on and saves → toggle-active after reopening.
        expect(
          await status.set(true),
          'Status Active + Enabled were switched on by this step',
        ).toBe(true);
        await status.houston.openWithCompanyData();
        await status.houston.expectStatus(status.houston.enabledButton, true);
        await status.houston.expectStatus(status.houston.activeButton, true);

        // Step 3: Sub-Retailer 2 signs in straight to the dashboard (no Select a Company).
        await loginPage.goto();
        await loginPage.login(subRetailer2.username, subRetailer2.password);
        await homePage.expectLoaded();
        await expect(page).not.toHaveURL(/\/Account\/SelectRetailer/);
        await expect(loginPage.inactiveCompanyError).toBeHidden();
        await expect(
          homePage.navbar.userMenu.label(techSupportLabel(distribuHouston.name)),
        ).toBeVisible();

        // Step 4: Master Retailer → Select a Company lists dishq, dismn, diswh; Select dismn.
        await homePage.navbar.userMenu.signOut();
        // Sign out redirects to the Welcome page; wait for it so the next goto is not aborted by that redirect.
        await welcomePage.expectLoaded();
        const master = getRole('master_retailer');
        await loginPage.goto();
        await loginPage.login(master.username, master.password);
        await selectCompanyPage.expectLoaded();
        expect(await selectCompanyPage.companyCodes()).toEqual([...HQ_SELECTABLE_CODES]);
        for (const code of HQ_SELECTABLE_CODES) {
          await expect(selectCompanyPage.selectButton(code), code).toBeVisible();
        }
        try {
          await selectCompanyPage.selectCompany(distribuHouston.code);
          await homePage.expectLoaded();
          await expect(
            homePage.navbar.userMenu.label(techSupportLabel(distribuHouston.name)),
          ).toBeVisible();
        } finally {
          // The selected company may be stored server-side for the HQ login: end on Distribu-HQ.
          await selectCompanyPage.switchTo(distribuHq.code);
        }

        // Step 5: cleanup check — Active + Enabled on, Distribu-Houston selected in Sub Retailers.
        await status.houston.openWithCompanyData();
        await status.houston.expectStatus(status.houston.enabledButton, true);
        await status.houston.expectStatus(status.houston.activeButton, true);
        await (
          await houstonToggle(superUserPage).hq.openWithSubRetailers()
        ).expectSelected(distribuHouston.name, true);
      },
    );

    test(
      '01-RTL-ENA-02: Inactive Sub-Retailer user cannot sign in',
      {
        tag: ['@smoke', '@houston-mutation'],
        annotation: { type: 'tc', description: '01-RTL-ENA-02' },
      },
      async ({ page, loginPage }) => {
        const subRetailer2 = getRole('sub_retailer_2');

        // Step 1: Sub-Retailer 2 credentials → inactive-account message.
        await loginPage.goto();
        await loginPage.login(subRetailer2.username, subRetailer2.password);
        await expect(loginPage.inactiveCompanyError).toBeVisible({ timeout: 30_000 });
        await expect(loginPage.inactiveCompanyError).toHaveText(INACTIVE_ACCOUNT_MESSAGE);

        // Step 2: still on the login page, no dashboard.
        await loginPage.expectLoaded();
        await expect(page).not.toHaveTitle(HomePage.TITLE);
      },
    );

    test(
      '01-RTL-ENA-04: Refused inactive login leaves no session',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-04' } },
      async ({ loginPage, welcomePage }) => {
        const subRetailer2 = getRole('sub_retailer_2');

        // Step 1: refusal.
        await loginPage.goto();
        await loginPage.login(subRetailer2.username, subRetailer2.password);
        await expect(loginPage.inactiveCompanyError).toBeVisible({ timeout: 30_000 });

        // Step 2: `/` shows the signed-out Welcome page.
        await welcomePage.goto();
        await expect(welcomePage.heading).toBeVisible();
        await expect(welcomePage.loginLink).toBeVisible();
      },
    );
  });

  test.describe('Wrong password while Distribu-Houston is deactivated (serial-state)', () => {
    // Lockout safety (Q-HOME-005): one wrong attempt for the real account per run, never retried.
    test.describe.configure({ retries: 0 });
    test.use(useAnonymous());
    useTemporaryHoustonDeactivation();

    test(
      '01-RTL-ENA-03: Inactive-account message does not appear for a wrong password',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-03' } },
      async ({ loginPage }, testInfo) => {
        const record = (step: string, text: string) =>
          testInfo.annotations.push({ type: 'outcome', description: `${step}: ${text}` });

        // Step 1: Sub-Retailer 2 e-mail + wrong password → a clear message, not the inactive-account one.
        await loginPage.goto();
        await loginPage.login(getRole('sub_retailer_2').username, `QA-wrong-${Date.now()}`);
        await expect(loginPage.summaryMessages.first()).toBeVisible({ timeout: 30_000 });
        await expect(loginPage.inactiveCompanyError).toHaveCount(0);
        await loginPage.expectLoaded();
        record('wrong password', (await loginPage.summaryMessages.allInnerTexts()).join(' | '));

        // Step 2: unknown e-mail → "Invalid login attempt."; both outcomes are recorded for comparison.
        await loginPage.goto();
        await loginPage.login(`qa-auto-${Date.now()}@example.com`, `QA-wrong-${Date.now()}`);
        await expect(loginPage.invalidLoginError).toBeVisible({ timeout: 30_000 });
        await expect(loginPage.inactiveCompanyError).toHaveCount(0);
        record('unknown e-mail', (await loginPage.summaryMessages.allInnerTexts()).join(' | '));
      },
    );
  });

  test.describe('Distribu-Houston Status toggled by the test (serial-state)', () => {
    test.use(useAnonymous());

    // Guaranteed cleanup (TC precondition): Active + Enabled on again, saved, verified after reload.
    test.afterEach(async ({ asRole }) => {
      await restoreHoustonActive(await asRole('super_user'));
      test.info().annotations.push({
        type: 'cleanup',
        description: 'Distribu-Houston Status Active + Enabled on again (toggle-active verified)',
      });
    });

    test(
      '01-RTL-ENA-05: Disabling Distribu-Houston again blocks login',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-05' } },
      async ({ asRole, loginPage }) => {
        // Two Super User saves + reloads, a login and the afterEach restore (save + reload): verify-run
        // 2026-12-10 measured 53-55 s against the 60 s default, so the test gets a per-test budget.
        test.slow();
        const status = houstonStatus(await asRole('super_user'));
        const { houston } = status;

        // Step 1: Active + Enabled on (saved only if needed) → toggle-active after reload.
        await status.set(true);
        await houston.openWithCompanyData();
        await houston.expectStatus(houston.enabledButton, true);
        await houston.expectStatus(houston.activeButton, true);

        // Step 2: switch both off and Save → toggle-inactive after reload.
        expect(await status.set(false), 'Status Active + Enabled were switched off').toBe(true);
        await houston.openWithCompanyData();
        await houston.expectStatus(houston.enabledButton, false);
        await houston.expectStatus(houston.activeButton, false);

        // Step 3: Sub-Retailer 2 is refused with the inactive-account message.
        const subRetailer2 = getRole('sub_retailer_2');
        await loginPage.goto();
        await loginPage.login(subRetailer2.username, subRetailer2.password);
        await expect(loginPage.inactiveCompanyError).toBeVisible({ timeout: 30_000 });
        await expect(loginPage.inactiveCompanyError).toHaveText(INACTIVE_ACCOUNT_MESSAGE);
      },
    );

    test(
      '01-RTL-ENA-07: Enabling is reflected in the Super User Company Listing',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-07' } },
      async ({ asRole }) => {
        // Two Super User saves + reloads and three listing searches: verify-run 2026-12-10 measured
        // 50-57 s against the 60 s default, so the test gets a per-test budget.
        test.slow();
        const superUserPage = await asRole('super_user');
        const status = houstonStatus(superUserPage);
        const { houston } = status;
        const listing = new CompanyListingPage(superUserPage);

        // Step 1: temporary deactivation → toggle-inactive after reload.
        await status.set(false);
        await houston.openWithCompanyData();
        await houston.expectStatus(houston.enabledButton, false);
        await houston.expectStatus(houston.activeButton, false);

        // Step 2: `dis` + Active? default → Distribu-HQ and Evolve, not Houston; Inactive → Houston.
        await listing.goto();
        await expect(listing.activeOption('Active')).toBeAttached();
        await listing.search({ companyCode: DIS_CODE });
        const active = await listing.companyNames();
        expect(active).toEqual(expect.arrayContaining([distribuHq.name, evolve.name]));
        expect(active).not.toContain(distribuHouston.name);
        await listing.search({ active: 'Inactive' });
        expect(await listing.companyNames()).toContain(distribuHouston.name);

        // Step 3: Active + Enabled on again, Save; `dis` with the default filter lists all three.
        await restoreHoustonActive(superUserPage);
        await listing.goto();
        await listing.search({ companyCode: DIS_CODE });
        expect(await listing.companyNames()).toEqual(
          expect.arrayContaining([distribuHouston.name, distribuHq.name, evolve.name]),
        );
      },
    );

    test(
      '01-RTL-ENA-09: Sub-Retailer 2 session is created after activation',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-09' } },
      async ({ asRole, browser, loginPage, homePage, page }, testInfo) => {
        const status = houstonStatus(await asRole('super_user'));
        const recorded = await status.isOn();
        testInfo.annotations.push({
          type: 'state',
          description: `Distribu-Houston Status Active + Enabled on before the test: ${recorded}`,
        });

        try {
          // Step 1: activate when inactive — set() saves only on a change and verifies toggle-active.
          await status.set(true);

          // Step 2: normal login as Sub-Retailer 2, save the session and reuse it.
          await loginPage.goto();
          expect(await loginPage.signIn(getRole('sub_retailer_2'))).toBe('signed-in');
          await homePage.expectLoaded();
          await expect(
            homePage.navbar.userMenu.label(techSupportLabel(distribuHouston.name)),
          ).toBeVisible();

          const sessionFile = testInfo.outputPath('sub_retailer_2.session.json');
          await page.context().storageState({ path: sessionFile });
          const reusedContext = await browser.newContext({
            storageState: sessionFile,
            baseURL: env.baseUrl,
            ignoreHTTPSErrors: true,
          });
          try {
            await blockMiniProfiler(reusedContext);
            const reused = new HomePage(await reusedContext.newPage());
            await reused.goto();
            await expect(
              reused.navbar.userMenu.label(techSupportLabel(distribuHouston.name)),
            ).toBeVisible();
          } finally {
            await reusedContext.close();
          }
        } finally {
          // Step 3: back to the recorded state (the afterEach then re-verifies the active baseline).
          await status.set(recorded);
        }
        expect(await status.isOn()).toBe(recorded);
      },
    );
  });

  test.describe('Distribu-HQ Sub Retailers link (serial-state)', () => {
    test.use(useAnonymous());

    test(
      '01-RTL-ENA-06: Enabling an already enabled Sub-Retailer is harmless',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-06' } },
      async ({ asRole, loginPage, selectCompanyPage }, testInfo) => {
        // Up to two Super User saves, four company-data reloads (3-5 s each) and a login: verify-run
        // 2026-12-10 measured 29-53 s against the 60 s default, so the test gets a per-test budget.
        test.slow();
        const superUserPage = await asRole('super_user');
        const serverErrors = trackServerErrors(superUserPage);
        const { hq, set, isSelected } = houstonToggle(superUserPage);
        const recorded = await isSelected();
        testInfo.annotations.push({
          type: 'state',
          description: `Distribu-Houston selected in Distribu-HQ Sub Retailers before the test: ${recorded}`,
        });

        try {
          // Step 1: make sure Distribu-Houston is selected and saved; reopen and Save again unchanged.
          await set(true);
          await hq.openWithSubRetailers();
          await hq.saveDetails();
          const subRetailers = await hq.openWithSubRetailers();
          await subRetailers.expectSelected(distribuHouston.name, true);
          await expect(subRetailers.item(distribuHouston.name)).toHaveCount(1);
          expect(serverErrors).toEqual([]);

          // Step 2: Master Retailer → Select a Company lists dismn in exactly one row.
          const master = getRole('master_retailer');
          await loginPage.goto();
          await loginPage.login(master.username, master.password);
          await selectCompanyPage.expectLoaded();
          await expect(selectCompanyPage.rowByCode(distribuHq.code)).toBeVisible({
            timeout: 30_000,
          });
          await expect(selectCompanyPage.rowByCode(distribuHouston.code)).toHaveCount(1);
        } finally {
          // Guaranteed cleanup: restore the recorded link state (saves only on a change).
          await set(recorded);
        }

        // Step 3: cleanup check — the toggle matches the recorded (baseline) state after reload.
        await (await hq.openWithSubRetailers()).expectSelected(distribuHouston.name, recorded);
      },
    );

    test.describe('Distribu-Houston unlinked by the test', () => {
      // Guaranteed cleanup (TC precondition): Distribu-Houston selected again, saved, verified.
      test.afterEach(async ({ asRole }) => {
        await restoreLinked(await asRole('super_user'));
        test.info().annotations.push({
          type: 'cleanup',
          description:
            'Distribu-Houston selected again in Distribu-HQ Sub Retailers (toggle-active verified)',
        });
      });

      test(
        "01-RTL-ENA-13: Unlinking a Sub-Retailer only removes it from the Master Retailer's Select a Company",
        { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-13' } },
        async ({ asRole, signInAs, page, loginPage, selectCompanyPage, welcomePage }) => {
          // Five steps with three logins and two Super User saves (each 3-5 s on QA): per-test budget.
          test.slow();
          const superUserPage = await asRole('super_user');
          const { hq, set } = houstonToggle(superUserPage);
          const master = getRole('master_retailer');

          // Step 1: deselect Distribu-Houston in Sub Retailers and save → toggle-inactive after reload.
          await set(false);
          await (await hq.openWithSubRetailers()).expectSelected(distribuHouston.name, false);

          // Step 2: Master Retailer → Select a Company lists dishq and diswh, not dismn.
          await loginPage.goto();
          await loginPage.login(master.username, master.password);
          await selectCompanyPage.expectLoaded();
          expect(await selectCompanyPage.companyCodes()).toEqual([distribuHq.code, evolve.code]);
          await expect(selectCompanyPage.rowByCode(distribuHouston.code)).toHaveCount(0);

          // Step 3: Distribu-Houston stays active → listed with the default Active? filter.
          const listing = new CompanyListingPage(superUserPage);
          await listing.goto();
          await listing.search({ companyCode: DIS_CODE });
          expect(await listing.companyNames()).toContain(distribuHouston.name);

          // Step 4: Sub-Retailer 2 still signs in to the dashboard (fresh session).
          const houstonHome = new HomePage(await signInAs('sub_retailer_2'));
          await houstonHome.expectLoaded();
          await expect(
            houstonHome.navbar.userMenu.label(techSupportLabel(distribuHouston.name)),
          ).toBeVisible();

          // Step 5: select Distribu-Houston again → toggle-active; Select a Company lists dismn again.
          await restoreLinked(superUserPage);
          await selectCompanyPage.navbar.userMenu.signOut();
          await welcomePage.expectLoaded();
          await loginPage.goto();
          await loginPage.login(master.username, master.password);
          await selectCompanyPage.expectLoaded();
          await expect(selectCompanyPage.rowByCode(distribuHouston.code)).toBeVisible({
            timeout: 30_000,
          });
          await expect(page).toHaveTitle('Select a Company');
        },
      );
    });
  });

  test.describe('Master Retailer UI (read only)', () => {
    test.use(useRole('master_retailer'));

    test(
      '01-RTL-ENA-11: Distribu-HQ offers no sub-retailer enable or disable control',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-11' } },
      async ({ configurationPage, accountDetailsPage, retailerCompanyDetailsPage }) => {
        // Step 1: every Configuration section — no link about sub-retailers, activation or status.
        await configurationPage.goto();
        expect(await configurationPage.sidebar.sectionNames()).toContain(
          ConfigurationPage.TECH_CONTROL_SECTION,
        );
        await configurationPage.sidebar.expandAll();
        const links = await configurationPage.sidebar.linkNames();
        expect(links.length).toBeGreaterThan(0);
        expect(links.filter((name) => STATUS_CONTROL_PATTERN.test(name))).toEqual([]);

        // Step 2: Update Company of Distribu-Houston — address/contact fields only, Close + Save.
        await accountDetailsPage.goto();
        const dialog = await accountDetailsPage.openCompany(distribuHouston.name);
        await expect(accountDetailsPage.updateCompanyText('Company Code')).toBeVisible();
        await expect(accountDetailsPage.updateCompanyText('Company Name')).toBeVisible();
        for (const field of AccountDetailsPage.UPDATE_COMPANY_TEXTBOXES) {
          await expect(accountDetailsPage.updateCompanyField(field), field).toBeVisible();
        }
        await expect(dialog.button('Close', true)).toBeVisible();
        await expect(dialog.button('Save', true)).toBeVisible();
        await expect(accountDetailsPage.updateCompanyStatusControls()).toHaveCount(0);
        await accountDetailsPage.closeCompanyDialog();

        // Step 3: Company Details tabs — no sub-retailer or status control.
        await retailerCompanyDetailsPage.goto();
        await expect(retailerCompanyDetailsPage.heading(distribuHq.name)).toBeVisible();
        for (const tab of RetailerCompanyDetailsPage.TABS) {
          await retailerCompanyDetailsPage.openTab(tab);
          await expect(retailerCompanyDetailsPage.statusControls(), tab).toHaveCount(0);
        }
      },
    );
  });

  test.describe('Other retailer roles (read only)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '01-RTL-ENA-10: Sub-Retailer cannot enable companies',
      { annotation: { type: 'tc', description: '01-RTL-ENA-10' } },
      async ({ page, asRole }) => {
        // Sub-Retailer 1 (Evolve) on the fixture page, then the CWC Tech User in its own session.
        // Locators: configuration.locators.md (re-check 2026-12-21), super-user-company-detail.locators.md.
        const roles: ReadonlyArray<[Page, string]> = [
          [page, evolve.name],
          [await asRole('tech_user'), cakeAndWeddingCottage.name],
        ];
        for (const [rolePage, ownCompany] of roles) {
          // Step 1: Update Company of the own company — address/contact fields only, no status control.
          const accountDetails = new AccountDetailsPage(rolePage);
          await accountDetails.goto();
          const dialog = await accountDetails.openCompany(ownCompany);
          for (const field of AccountDetailsPage.UPDATE_COMPANY_TEXTBOXES) {
            await expect(accountDetails.updateCompanyField(field), field).toBeVisible();
          }
          await expect(dialog.button('Close', true)).toBeVisible();
          await expect(accountDetails.updateCompanyStatusControls(), ownCompany).toHaveCount(0);
          await accountDetails.closeCompanyDialog();

          // Step 2: /Admin/Details/283 and /282 — portal not rendered (login redirect or denial).
          for (const { id } of [distribuHouston, distribuHq]) {
            const portal = new CompanyDetailPage(rolePage, id);
            const denial = new RestrictedRoutePage(rolePage, portal.path);
            await portal.visit();
            // Anchor on the settled outcome before checking absences: login form or a denial page.
            await expect(
              new LoginPage(rolePage).passwordInput
                .or(denial.notValidForUser)
                .or(denial.resourceNotFoundHeading),
              `${ownCompany} ${portal.path}`,
            ).toBeVisible({ timeout: 30_000 });
            await expect(portal.tablist, portal.path).toBeHidden();
            await expect(portal.enabledButton, portal.path).toBeHidden();
            await expect(portal.activeButton, portal.path).toBeHidden();
            await expect(portal.subRetailers.heading, portal.path).toBeHidden();
          }
        }
      },
    );
  });

  test.describe('State probe (read only)', () => {
    test.use(useRole('super_user'));

    test(
      '01-RTL-ENA-12: Distribu-Houston state probe (pre-check for the group)',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '01-RTL-ENA-12' } },
      async ({ page, companyListingPage }, testInfo) => {
        const record = (description: string): void => {
          testInfo.annotations.push({ type: 'state', description });
        };

        // Step 1: Distribu-Houston Status → Enabled and Active (class toggle-active = on).
        const houston = new CompanyDetailPage(page, distribuHouston.id);
        await houston.openWithCompanyData();
        await houston.expectCompany(distribuHouston.name);
        for (const [label, button] of [
          ['Enabled', houston.enabledButton],
          ['Active', houston.activeButton],
        ] as const) {
          await expect(button, label).toHaveClass(/\btoggle-(active|inactive)\b/);
          record(`Distribu-Houston Status ${label}: ${await houston.statusState(button)}`);
        }

        // Step 2: listing `dis` + Active? Inactive → Houston listed (inactive) or empty (active).
        await companyListingPage.goto();
        await companyListingPage.search({ companyCode: DIS_CODE, active: 'Inactive' });
        const houstonLink = companyListingPage.companyLink(distribuHouston.name);
        await expect(houstonLink.or(companyListingPage.grid.emptyState)).toBeVisible();
        record(
          (await houstonLink.count()) > 0
            ? 'Listing dis + Inactive: Distribu-Houston listed (inactive start)'
            : 'Listing dis + Inactive: empty (active start)',
        );

        // Step 3: Distribu-HQ Sub Retailers → Distribu-Houston and Evolve toggles.
        const hq = new CompanyDetailPage(page, distribuHq.id);
        const subRetailers = await hq.openWithSubRetailers();
        for (const name of [distribuHouston.name, evolve.name]) {
          await expect(subRetailers.item(name), name).toHaveClass(/\btoggle-(active|inactive)\b/);
          record(`Distribu-HQ Sub Retailers ${name}: ${await subRetailers.state(name)}`);
        }
      },
    );
  });
});
