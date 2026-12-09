import { test, expect, useAnonymous } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';

/**
 * qa/test-cases/super-user-portal.test-cases.md — Group 06 - Portal access control.
 * 06-SU-ACC-01..03 are "Clarification needed" (Q-SU-001) and not automated yet.
 */
test.describe('Group 06 - Portal access control', { tag: ['@regression', '@su'] }, () => {
  // Precondition: not signed in. The test signs in and out with its own fresh session.
  test.use(useAnonymous());

  test(
    '06-SU-ACC-04: Unauthenticated user cannot open the portal',
    { annotation: { type: 'tc', description: '06-SU-ACC-04' } },
    async ({ page, loginPage, companyListingPage, welcomePage }) => {
      // Step 1: /Admin/Index while signed out → login page, no portal data.
      await companyListingPage.visit();
      await loginPage.expectLoaded();
      await expect(page).toHaveURL(/ReturnUrl=%2FAdmin%2FIndex/);
      await expect(companyListingPage.caption).toBeHidden();

      // Step 2: sign in, sign out, browser Back → still no portal data; the login page is shown.
      expect(await loginPage.signIn(getRole('super_user'))).toBe('signed-in');
      await companyListingPage.expectLoaded();
      await companyListingPage.navbar.userMenu.signOut();
      await welcomePage.expectLoaded();
      await welcomePage.goBack();
      await expect(companyListingPage.caption).toBeHidden();
      await expect(companyListingPage.grid.rows).toHaveCount(0);
      await loginPage.expectLoaded();
    },
  );
});
