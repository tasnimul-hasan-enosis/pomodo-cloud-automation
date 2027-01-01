import { test, expect, useRole } from '../../../src/fixtures/test';
import { useTemporaryHoustonDeactivation } from './houston-state';
import { COMPANIES, DIS_CODE } from './multi-retailer.data';

const { distribuHq, distribuHouston, evolve } = COMPANIES;

/**
 * qa/test-cases/multi-retailer.test-cases.md — Group 02 - Company hierarchy and state in Super User portal.
 * 02-RTL-HIE-01 deactivates Distribu-Houston through its own Status → Active + Enabled (Q-RTL-016).
 * Not automated: 02-RTL-HIE-02 (callout "Clarification needed", Q-RTL-005); 02-RTL-HIE-03 (precondition
 * "Distribu-Houston inactive" contradicts the active baseline and would need a Status write outside the
 * approved sandbox companies — awaiting a QA decision, 2026-12-21).
 */
test.describe(
  'Group 02 - Company hierarchy and state in Super User portal',
  { tag: ['@regression', '@rtl'] },
  () => {
    test.use(useRole('super_user'));

    test.describe('Distribu-Houston temporarily deactivated (serial-state)', () => {
      useTemporaryHoustonDeactivation();

      test(
        '02-RTL-HIE-01: Listing shows inactive Sub-Retailer only with Inactive or Both',
        {
          tag: ['@smoke', '@houston-mutation'],
          annotation: { type: 'tc', description: '02-RTL-HIE-01' },
        },
        async ({ companyListingPage }) => {
          await companyListingPage.goto();

          // Step 1: `dis` + Active? default (Active) → Distribu-HQ and Evolve, not Distribu-Houston.
          await expect(companyListingPage.activeOption('Active')).toBeAttached();
          await companyListingPage.search({ companyCode: DIS_CODE });
          const active = await companyListingPage.companyNames();
          expect(active).toEqual(expect.arrayContaining([distribuHq.name, evolve.name]));
          expect(active).not.toContain(distribuHouston.name);

          // Step 2: Inactive → only Distribu-Houston.
          await companyListingPage.search({ active: 'Inactive' });
          expect(await companyListingPage.companyNames()).toEqual([distribuHouston.name]);

          // Step 3: Both → all three companies.
          await companyListingPage.search({ active: 'Both' });
          expect((await companyListingPage.companyNames()).sort()).toEqual(
            [distribuHouston.name, distribuHq.name, evolve.name].sort(),
          );
        },
      );
    });
  },
);
