import { test, expect, useRole } from '../../../src/fixtures/test';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';

/**
 * qa/test-cases/multi-retailer.test-cases.md — Group 05 - Sub-retailer isolation and Evolve baseline.
 * Not automated: 05-RTL-ISO-01 ("Clarification needed", Q-RTL-010); 05-RTL-ISO-02 (needs the ISO-01
 * record, module/form [TBD]); 05-RTL-ISO-03 (Sub-Retailer 2 record [TBD — verify in exploration]).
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
