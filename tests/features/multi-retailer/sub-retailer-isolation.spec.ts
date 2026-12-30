import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { AccountDetailsPage } from '../../../src/pages/account-details.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import { COMPANIES } from './multi-retailer.data';

const { distribuHq, evolve } = COMPANIES;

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

    test(
      '05-RTL-ISO-06: Sub-Retailer Account Details returns only its own company',
      { annotation: { type: 'tc', description: '05-RTL-ISO-06' } },
      async ({ accountDetailsPage: page }) => {
        // Step 1: only Evolve is listed.
        await page.goto();
        await page.grid.expectRange(1, 1, 1);
        expect(await page.companyCodes()).toEqual([evolve.code]);
        expect(await page.companyNames()).toEqual([evolve.name]);

        // Step 2: the Master Retailer company cannot be found.
        await page.search({ companyCode: distribuHq.code });
        await page.grid.expectEmptyMessage(AccountDetailsPage.EMPTY_STATE);
      },
    );

    test.describe('Signed out', () => {
      test.use(useAnonymous());

      test(
        '05-RTL-ISO-07: Signed-out requests return no company or stock data',
        { annotation: { type: 'tc', description: '05-RTL-ISO-07' } },
        async ({ accountDetailsPage, locationQuantitiesPage, loginPage }) => {
          for (const target of [accountDetailsPage, locationQuantitiesPage]) {
            // The page itself redirects to the login form.
            await target.visit();
            await loginPage.expectShownFor(target.path);

            // Its data request is redirected to the login page and carries no records.
            const access = await target.requestGridData();
            expect(
              access.denied,
              `${target.path} data: login redirect (HTTP ${access.status})`,
            ).toBe(true);
            expect(access.records, `${target.path} data: records returned`).toBe(0);
          }
        },
      );
    });
  },
);
