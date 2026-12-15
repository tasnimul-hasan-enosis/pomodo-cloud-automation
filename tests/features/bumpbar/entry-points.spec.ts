import { test, expect, useRole } from '../../../src/fixtures/test';
import { HomePage } from '../../../src/pages/home.page';
import {
  BUMPBAR_NAVBAR_ENTRY,
  BUMPBAR_NAVBAR_HREF,
  ROLES_WITHOUT_BUMPBAR,
  ROLES_WITH_BUMPBAR,
} from './bumpbar.data';

/**
 * qa/test-cases/bumpbar.test-cases.md — Group 03 - Bumpbar entry points.
 * Read-only navbar inspection. Not automated ("Clarification needed"): 03-BMP-NAV-02 (Q-BMP-002).
 */
test.describe('Group 03 - Bumpbar entry points', { tag: ['@regression', '@bmp'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '03-BMP-NAV-01: Bumpbar navbar entry is shown only for roles with Bumpbar access',
    { annotation: { type: 'tc', description: '03-BMP-NAV-01' } },
    async ({ homePage, asRole }) => {
      // Step 1: tech_user (this test's page) → "Bumpbar" link to /Bumpbar/ShippingBumpBar.
      await homePage.goto();
      const entry = homePage.navbar.link(BUMPBAR_NAVBAR_ENTRY);
      await expect(entry, 'tech_user: "Bumpbar" navbar link').toBeVisible();
      await expect(entry).toHaveAttribute('href', BUMPBAR_NAVBAR_HREF);

      // Step 2: the other role of the same company sees the same link.
      for (const role of ROLES_WITH_BUMPBAR.slice(1)) {
        const home = new HomePage(await asRole(role));
        await home.goto();
        const link = home.navbar.link(BUMPBAR_NAVBAR_ENTRY);
        await expect.soft(link, `${role}: "Bumpbar" navbar link`).toBeVisible();
        await expect.soft(link).toHaveAttribute('href', BUMPBAR_NAVBAR_HREF);
      }

      // Step 3: companies without Bumpbar access → no entry.
      for (const role of ROLES_WITHOUT_BUMPBAR) {
        const home = new HomePage(await asRole(role));
        await home.goto();
        await expect(home.navbar.root).toBeVisible();
        await expect
          .soft(home.navbar.link(BUMPBAR_NAVBAR_ENTRY), `${role}: no "Bumpbar" navbar entry`)
          .toHaveCount(0);
      }
    },
  );
});
