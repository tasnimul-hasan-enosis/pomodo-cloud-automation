import { test, expect, useRole } from '../../../src/fixtures/test';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';

/**
 * qa/test-cases/multi-retailer.test-cases.md — Group 05 - Sub-retailer isolation and Evolve baseline.
 * Not automated: 05-RTL-ISO-01..03 ("Clarification needed", record / module [TBD]),
 * Deprecated 2026-12-10: 05-RTL-ISO-04 (fixed navbar / tile set; modules are configured per company by the
 * Super User).
 */
test.describe(
  'Group 05 - Sub-retailer isolation and Evolve baseline',
  { tag: ['@regression', '@rtl'] },
  () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '05-RTL-ISO-05: Evolve Inventory page does not return a server error',
      { annotation: { type: 'tc', description: '05-RTL-ISO-05' } },
      async ({ page, inventoryPage, serverErrors }) => {
        await inventoryPage.goto();
        await expect(inventoryPage.sidebarLink('Products')).toBeVisible();
        await expect(
          new RestrictedRoutePage(page, inventoryPage.path).serverErrorText,
        ).toBeHidden();
        expect(serverErrors).toEqual([]);
      },
    );
  },
);
