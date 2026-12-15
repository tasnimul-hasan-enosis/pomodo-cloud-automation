import { test, expect, useRole } from '../../../src/fixtures/test';
import { glyphName } from '../../../src/components/sidebar-menu.component';
import { ReportsPage } from '../../../src/pages/reports.page';
import { DELIVERY_BUMPBAR_CATEGORY, DELIVERY_BUMPBAR_REPORTS } from './bumpbar.data';

/**
 * qa/test-cases/bumpbar.test-cases.md — Group 02 - Delivery Bumpbar reports.
 * Read-only: the category is expanded, no report is opened or run.
 * Not automated ("Clarification needed"): 02-BMP-DLV-02 (Q-BMP-002 / Q-RPT-001).
 */
test.describe('Group 02 - Delivery Bumpbar reports', { tag: ['@regression', '@bmp'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '02-BMP-DLV-01: Delivery Bumpbar category lists its three reports',
    { annotation: { type: 'tc', description: '02-BMP-DLV-01' } },
    async ({ reportsPage, asRole }) => {
      // tech_user on this test's page; precondition: repeat for non_tech_user.
      const runs: [string, ReportsPage][] = [
        ['tech_user', reportsPage],
        ['non_tech_user', new ReportsPage(await asRole('non_tech_user'))],
      ];

      for (const [role, reports] of runs) {
        // Step 1: Reports → Delivery Bumpbar opens.
        await reports.goto();
        await reports.categories.expand(DELIVERY_BUMPBAR_CATEGORY);
        await expect(
          reports.categories.section(DELIVERY_BUMPBAR_CATEGORY),
          `${role}: Delivery Bumpbar expanded`,
        ).toHaveAttribute('aria-expanded', 'true');

        // Step 2: My Trips, Activity Log, Status Report are listed.
        await expect(reports.categories.links, `${role}: Delivery Bumpbar reports`).toHaveText(
          DELIVERY_BUMPBAR_REPORTS.map(glyphName),
        );
      }
    },
  );
});
