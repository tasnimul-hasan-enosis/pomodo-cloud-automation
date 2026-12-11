import { test, expect, useRole } from '../../../src/fixtures/test';
import {
  LINKS,
  ROUTES,
  SECTIONS,
  USER_CONTROL_LINKS,
  hrefOf,
  linkTexts,
} from './configuration.data';

const USER_CONFIGURATION_TILE = 'User Configuration';

/**
 * qa/test-cases/configuration.test-cases.md — Group 03 - User Control. Read-only.
 */
test.describe('Group 03 - User Control', { tag: ['@regression', '@cfg'] }, () => {
  test.describe('Tech User', () => {
    test.use(useRole('tech_user'));

    test(
      '03-CFG-USR-01: User Control links',
      { annotation: { type: 'tc', description: '03-CFG-USR-01' } },
      async ({ configurationPage }) => {
        const { sidebar } = configurationPage;
        await configurationPage.goto();
        await sidebar.expand(SECTIONS.user);
        await expect(sidebar.links).toHaveText(linkTexts(USER_CONTROL_LINKS));
        await expect(sidebar.link(LINKS.users)).toHaveAttribute('href', hrefOf(ROUTES.users));
      },
    );

    test(
      '03-CFG-USR-02: Users link and User Configuration tile agree',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '03-CFG-USR-02' } },
      async ({ page, homePage, configurationPage, usersPage }) => {
        // Step 1: Configuration → User Control → Users lists users.
        await configurationPage.goto();
        await configurationPage.openLink(SECTIONS.user, LINKS.users);
        await expect(page).toHaveURL(new RegExp(ROUTES.users));
        await usersPage.expectLoaded();
        await expect(usersPage.grid.rows.first()).toBeVisible();

        // Step 2: Home → User Configuration tile opens the same page.
        await usersPage.navbar.goTo('Home');
        await homePage.expectLoaded();
        await expect(homePage.tile(USER_CONFIGURATION_TILE)).toBeVisible();
        await homePage.openTile(USER_CONFIGURATION_TILE);
        await expect(page).toHaveURL(new RegExp(ROUTES.users));
        await usersPage.expectLoaded();
      },
    );
  });

  test.describe('Non-Tech User', () => {
    test.use(useRole('non_tech_user'));

    test(
      '03-CFG-USR-03: Non-Tech User opens Users',
      { annotation: { type: 'tc', description: '03-CFG-USR-03' } },
      async ({ page, homePage, usersPage }) => {
        await homePage.goto();
        await expect(homePage.tile(USER_CONFIGURATION_TILE)).toBeVisible();
        await homePage.openTile(USER_CONFIGURATION_TILE);
        await expect(page).toHaveURL(new RegExp(ROUTES.users));
        await usersPage.expectLoaded();
      },
    );
  });
});
