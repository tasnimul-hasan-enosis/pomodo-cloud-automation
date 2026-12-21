import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { AccountDetailsPage } from '../../../src/pages/account-details.page';
import { BumpbarConfigurationPage } from '../../../src/pages/bumpbar-configuration.page';
import { ConfigurationPage } from '../../../src/pages/configuration.page';
import { UsersPage } from '../../../src/pages/users.page';
import { CONFIGURATION_SECTIONS_TECH, LINKS, ROUTES, SECTIONS } from './configuration.data';

/**
 * qa/test-cases/configuration.test-cases.md — Group 01 - Configuration page and accordions.
 * Read-only. Not automated ("Clarification needed"): 01-CFG-PAG-03 (Q-CFG-004), 01-CFG-PAG-09 (Q-CFG-003).
 */
test.describe(
  'Group 01 - Configuration page and accordions',
  { tag: ['@regression', '@cfg'] },
  () => {
    test.describe('Tech User', () => {
      test.use(useRole('tech_user'));

      test(
        '01-CFG-PAG-01: Open Configuration as Tech User',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '01-CFG-PAG-01' } },
        async ({ page, homePage, configurationPage }) => {
          // Step 1: navbar Configuration → `/Configuration/Index`, title "Pomodo Configuration".
          await homePage.goto();
          await homePage.navbar.goTo('Configuration');
          await expect(page).toHaveURL(/\/Configuration\/Index/);
          await configurationPage.expectLoaded();
          await expect(page).toHaveTitle(ConfigurationPage.TITLE);

          // Step 2: the settings are listed as collapsible sections.
          expect(await configurationPage.sidebar.sectionNames()).toEqual([
            ...CONFIGURATION_SECTIONS_TECH,
          ]);
          for (const section of CONFIGURATION_SECTIONS_TECH) {
            await expect(configurationPage.sidebar.section(section), section).toHaveAttribute(
              'aria-expanded',
              'false',
            );
          }
        },
      );

      test(
        '01-CFG-PAG-04: Side section list on a sub-page',
        { annotation: { type: 'tc', description: '01-CFG-PAG-04' } },
        async ({ page, configurationPage, accountDetailsPage, usersPage }) => {
          // Step 1: Your Pomodo Account Details from Company Control repeats the section list.
          await configurationPage.goto();
          await configurationPage.openLink(SECTIONS.company, LINKS.accountDetails);
          await accountDetailsPage.expectLoaded();
          expect(await accountDetailsPage.sidebar.sectionNames()).toEqual([
            ...CONFIGURATION_SECTIONS_TECH,
          ]);

          // Step 2: side list → User Control → Users opens `/Configuration/Employees`.
          await accountDetailsPage.sidebar.open(SECTIONS.user, LINKS.users);
          await expect(page).toHaveURL(new RegExp(ROUTES.users));
          await usersPage.expectLoaded();
        },
      );

      test(
        '01-CFG-PAG-07: Refresh and Back/Forward after expanding a section',
        { annotation: { type: 'tc', description: '01-CFG-PAG-07' } },
        async ({ configurationPage, usersPage }) => {
          const { sidebar } = configurationPage;

          // Step 1: expand Company Control, F5 → page re-renders, all sections collapsed.
          await configurationPage.goto();
          await sidebar.expand(SECTIONS.company);
          await configurationPage.reload();
          await configurationPage.expectLoaded();
          await expect(configurationPage.serverErrorPage).toHaveCount(0);
          await expect(sidebar.sectionButtons).toHaveCount(CONFIGURATION_SECTIONS_TECH.length);
          for (const section of CONFIGURATION_SECTIONS_TECH) {
            await expect(sidebar.section(section), section).toHaveAttribute(
              'aria-expanded',
              'false',
            );
          }

          // Step 2: open Users, then Back and Forward — pages render, the session stays valid.
          await configurationPage.openLink(SECTIONS.user, LINKS.users);
          await usersPage.expectLoaded();
          await configurationPage.goBack();
          await configurationPage.expectLoaded();
          await configurationPage.goForward();
          await usersPage.expectLoaded();
          await expect(usersPage.serverErrorPage).toHaveCount(0);
        },
      );

      test(
        '01-CFG-PAG-08: Accordions operable by keyboard',
        { annotation: { type: 'tc', description: '01-CFG-PAG-08' } },
        async ({ configurationPage }) => {
          const companyControl = configurationPage.sidebar.section(SECTIONS.company);

          // Step 1: Tab to Company Control, Enter → expanded, links shown.
          await configurationPage.goto();
          expect(await configurationPage.tabUntilFocused(companyControl)).toBeGreaterThanOrEqual(0);
          await expect(companyControl).toBeFocused();
          await configurationPage.pressKey('Enter');
          await expect(companyControl).toHaveAttribute('aria-expanded', 'true');
          await expect(configurationPage.sidebar.link(LINKS.accountDetails)).toBeVisible();

          // Step 2: Enter again → collapsed (after the opening animation; Bootstrap ignores toggles
          // during it).
          await configurationPage.sidebar.waitForTransition();
          await expect(companyControl).toBeFocused();
          await configurationPage.pressKey('Enter');
          await expect(companyControl).toHaveAttribute('aria-expanded', 'false');
        },
      );

      test(
        '01-CFG-PAG-10: Sub-page titles and headings',
        { annotation: { type: 'tc', description: '01-CFG-PAG-10' } },
        async ({
          page,
          configurationPage,
          bumpbarConfigurationPage,
          usersPage,
          accountDetailsPage,
        }) => {
          // Bumpbar Configuration → h1 "Bumpbar Configuration" with the settings form (module on since OBS-040).
          await configurationPage.goto();
          await configurationPage.openLink(SECTIONS.shipping, LINKS.bumpbar);
          await expect(page).toHaveTitle(BumpbarConfigurationPage.TITLE);
          await bumpbarConfigurationPage.expectModuleOn();

          // Users.
          await bumpbarConfigurationPage.sidebar.open(SECTIONS.user, LINKS.users);
          await usersPage.expectLoaded();
          await expect(page).toHaveTitle(UsersPage.TITLE);
          await expect(usersPage.heading).toBeVisible();

          // Your Pomodo Account Details.
          await configurationPage.goto();
          await configurationPage.openLink(SECTIONS.company, LINKS.accountDetails);
          await accountDetailsPage.expectLoaded();
          await expect(page).toHaveTitle(AccountDetailsPage.TITLE);
          await expect(accountDetailsPage.heading).toBeVisible();
        },
      );
    });

    test.describe('Master Retailer (Distribu-HQ selected)', () => {
      test.use(useRole('master_retailer'));

      test(
        '01-CFG-PAG-02: Open Configuration as Master Retailer',
        { annotation: { type: 'tc', description: '01-CFG-PAG-02' } },
        async ({ homePage, configurationPage }) => {
          // Step 1: navbar Configuration → title "Pomodo Configuration".
          await homePage.goto();
          await homePage.navbar.goTo('Configuration');
          await configurationPage.expectLoaded();

          // Step 2: nine sections including Tech Control.
          expect(await configurationPage.sidebar.sectionNames()).toEqual([
            ...CONFIGURATION_SECTIONS_TECH,
          ]);
          await expect(configurationPage.sidebar.section(SECTIONS.tech)).toBeVisible();
        },
      );
    });

    test.describe('Sub Retailer 1 (Evolve)', () => {
      test.use(useRole('sub_retailer_1'));

      test(
        '01-CFG-PAG-06: Direct URL as Sub Retailer 1 (Evolve)',
        { annotation: { type: 'tc', description: '01-CFG-PAG-06' } },
        async ({ homePage, configurationPage }) => {
          // Configuration is in the navbar, then `/Configuration/Index` opens directly.
          await homePage.goto();
          await expect(homePage.navbar.link('Configuration')).toBeVisible();
          expect(await configurationPage.visitForStatus()).toBeLessThan(500);
          await configurationPage.expectLoaded();
          expect(await configurationPage.sidebar.sectionNames()).toEqual([
            ...CONFIGURATION_SECTIONS_TECH,
          ]);
          await expect(configurationPage.serverErrorPage).toHaveCount(0);
          await expect(configurationPage.stackTraceText).toHaveCount(0);
        },
      );
    });

    test.describe('Signed out', () => {
      test.use(useAnonymous());

      test(
        '01-CFG-PAG-05: Unauthenticated direct URL redirects to sign-in',
        { annotation: { type: 'tc', description: '01-CFG-PAG-05' } },
        async ({ loginPage, configurationPage }) => {
          await configurationPage.visit();
          await loginPage.expectShownFor(configurationPage.path);
          await expect(configurationPage.heading).toHaveCount(0);
        },
      );
    });
  },
);
