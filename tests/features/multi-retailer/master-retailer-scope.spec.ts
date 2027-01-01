import { test, expect, useRole } from '../../../src/fixtures/test';
import { getRole } from '../../../src/config/roles';
import { AccountDetailsPage } from '../../../src/pages/account-details.page';
import { LocationQuantitiesPage } from '../../../src/pages/location-quantities.page';
import { R2RCopyProductsPage } from '../../../src/pages/r2r-copy-products.page';
import { restoreHoustonBaseline } from './houston-state';
import { COMPANIES, DIS_CODE, HQ_SELECTABLE_CODES, techSupportLabel } from './multi-retailer.data';

const { distribuHq, distribuHouston, evolve, cakeAndWeddingCottage: cwc } = COMPANIES;
const PRODUCT_SECTION = 'Product & Inventory Control';
const R2R_LINK = 'R2R Copy Products';

/**
 * qa/test-cases/multi-retailer.test-cases.md — Group 04 - Master Retailer data scope.
 * Signed in as Master Retailer with Distribu-HQ selected (saved session); read-only, no copy is run.
 * Not automated (callout "Clarification needed"): 04-RTL-MST-07 (Q-RTL-012).
 * 04-RTL-MST-10 asserts the true requirement and currently fails on BUG-038: Item Code `<b>x</b>` returns
 * the error toast, while plain `<` text such as `a < b` is accepted (live 2026-12-30).
 * 04-RTL-MST-04 runs in `@houston-mutation` (serial-state) after the activation TCs; the Distribu-Houston
 * baseline (selected in Distribu-HQ's Sub Retailers) is re-asserted in a guaranteed afterEach.
 */
test.describe('Group 04 - Master Retailer data scope', { tag: ['@regression', '@rtl'] }, () => {
  test.use(useRole('master_retailer'));

  test(
    '04-RTL-MST-01: Your Pomodo Account Details lists Distribu-HQ and its linked Sub-Retailers',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '04-RTL-MST-01' } },
    async ({ accountDetailsPage }) => {
      await accountDetailsPage.goto();
      expect(await accountDetailsPage.grid.headerNames()).toEqual([...AccountDetailsPage.COLUMNS]);
      expect(await accountDetailsPage.companyCodes()).toEqual([
        distribuHouston.code,
        distribuHq.code,
        evolve.code,
      ]);
      await accountDetailsPage.grid.expectRange(1, 3, 3);
    },
  );

  test(
    '04-RTL-MST-02: Account Details search returns only companies in the Distribu-HQ hierarchy',
    { annotation: { type: 'tc', description: '04-RTL-MST-02' } },
    async ({ accountDetailsPage }) => {
      await accountDetailsPage.goto();

      // Company Code `dis` → the three linked companies.
      await accountDetailsPage.search({ companyCode: DIS_CODE });
      expect((await accountDetailsPage.companyCodes()).sort()).toEqual(
        [...HQ_SELECTABLE_CODES].sort(),
      );

      // Company Name `Evolve` → Evolve only.
      await accountDetailsPage.search({ companyName: evolve.name });
      expect(await accountDetailsPage.companyNames()).toEqual([evolve.name]);

      // Company Name `Houston` → Distribu-Houston only.
      await accountDetailsPage.search({ companyName: 'Houston' });
      expect(await accountDetailsPage.companyNames()).toEqual([distribuHouston.name]);
    },
  );

  test(
    '04-RTL-MST-03: Location Quantities shows quantity columns per linked company',
    { annotation: { type: 'tc', description: '04-RTL-MST-03' } },
    async ({ locationQuantitiesPage }) => {
      await locationQuantitiesPage.goto();
      expect(await locationQuantitiesPage.grid.headerNames()).toEqual([
        ...LocationQuantitiesPage.BASE_COLUMNS,
        ...LocationQuantitiesPage.quantityColumns(distribuHouston.name),
        ...LocationQuantitiesPage.quantityColumns(evolve.name),
        ...LocationQuantitiesPage.quantityColumns(distribuHq.name),
      ]);
    },
  );

  test(
    '04-RTL-MST-08: Location Quantities columns sort and toggle',
    {
      annotation: [
        { type: 'tc', description: '04-RTL-MST-08' },
        {
          type: 'bug',
          description:
            'BUG-005 — fails while the defect exists (first click on Item Code/Description shows ascending but rows are unsorted)',
        },
      ],
    },
    async ({ locationQuantitiesPage: page }) => {
      // Every search/sort request takes ~20–25 s in QA: 7 columns × 2 clicks. GRID-RTL-02.
      test.setTimeout(1_200_000);
      await page.goto();
      await page.search();
      await expect(page.grid.rows.first()).toBeVisible();
      await page.grid.expectColumnsSortable(
        [
          { name: 'Item Code' },
          { name: 'Description' },
          { name: 'Department' },
          { name: 'Category' },
          { name: 'Sub Category' },
          { name: 'Product Type' },
          { name: 'Pkg Type' },
        ],
        { timeout: LocationQuantitiesPage.REFRESH_TIMEOUT },
      );
      await page.grid.expectNotSortable(
        ...[distribuHouston, evolve, distribuHq].flatMap((company) => [
          `${company.name} Qty on Hand`,
          `${company.name} Qty Committed`,
        ]),
      );
    },
  );

  test(
    '04-RTL-MST-09: Location Quantities shows an informational message before the first search',
    { annotation: { type: 'tc', description: '04-RTL-MST-09' } },
    async ({ locationQuantitiesPage: page }) => {
      await page.goto();
      await expect(page.grid.rows).toHaveCount(0);
      await page.grid.expectEmptyMessage('Click search to find the matching products.');
    },
  );

  test(
    '04-RTL-MST-10: Location Quantities search accepts text containing "<"',
    {
      annotation: [
        { type: 'tc', description: '04-RTL-MST-10' },
        {
          type: 'issue',
          description:
            'BUG-038 — Item Code "<b>x</b>" returns the error toast. OBS-054: a first search without a match keeps the "Click search…" prompt',
        },
      ],
    },
    async ({ locationQuantitiesPage: page }) => {
      // A search request takes ~20–25 s in QA.
      test.setTimeout(240_000);
      await page.goto();
      const answer = await page.submitItemCodeSearch('<b>x</b>');
      expect
        .soft(answer.success, `search accepted (HTTP ${answer.status}, message: ${answer.message})`)
        .toBe(true);
      expect(await page.searchOutcome(), 'outcome of searching "<b>x</b>"').toMatch(
        /^(results|no match)$/,
      );
    },
  );

  test(
    '04-RTL-MST-11: Account Details search is contains, case-insensitive, trimmed and resettable',
    { annotation: { type: 'tc', description: '04-RTL-MST-11' } },
    async ({ accountDetailsPage: page }) => {
      const allCodes = [...HQ_SELECTABLE_CODES].sort();
      const shownCodes = async (): Promise<string[]> => (await page.companyCodes()).sort();
      await page.goto();

      // Step 1: contains, then case-insensitive, then trimmed.
      await page.search({ companyCode: 'is' });
      await expect.poll(shownCodes, { message: 'Company Code "is"' }).toEqual(allCodes);
      for (const companyCode of ['DISHQ', '  dishq  ']) {
        await page.search({ companyCode });
        await expect
          .poll(shownCodes, { message: `Company Code "${companyCode}"` })
          .toEqual([distribuHq.code]);
      }

      // Step 2: a company outside the hierarchy is not found.
      await page.search({ companyCode: 'cwc' });
      await page.grid.expectEmptyMessage(AccountDetailsPage.EMPTY_STATE);

      // Step 3: Reset lists the three companies again.
      await page.reset();
      await expect.poll(shownCodes, { message: 'after Reset' }).toEqual(allCodes);
    },
  );

  test.describe('Distribu-Houston enabled (serial-state)', () => {
    test.afterEach(async ({ asRole }) => {
      await restoreHoustonBaseline(await asRole('super_user'));
    });

    test(
      '04-RTL-MST-04: Location Quantities with Distribu-Houston enabled',
      { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '04-RTL-MST-04' } },
      async ({ asRole, locationQuantitiesPage }) => {
        // Precondition: Distribu-Houston active and selected in Distribu-HQ's Sub Retailers (baseline).
        await restoreHoustonBaseline(await asRole('super_user'));

        // Step 1: the three Distribu-Houston quantity columns are shown.
        await locationQuantitiesPage.goto();
        const headers = await locationQuantitiesPage.grid.headerNames();
        expect(headers).toEqual(
          expect.arrayContaining([...LocationQuantitiesPage.quantityColumns(distribuHouston.name)]),
        );
      },
    );
  });

  test(
    '04-RTL-MST-05: Master Retailer user menu offers Change Location/Company',
    { annotation: { type: 'tc', description: '04-RTL-MST-05' } },
    async ({ page, homePage, inventoryPage, selectCompanyPage }) => {
      const { username } = getRole('master_retailer');
      const { navbar } = homePage;
      const expectUserMenu = async (where: string): Promise<void> => {
        // The page's global AJAX loader covers the navbar while its data loads (RUN-20261215T121442 triage).
        await homePage.waitForIdle();
        await navbar.userMenu.open();
        await expect(navbar.userMenu.label(techSupportLabel(distribuHq.name)), where).toBeVisible();
        await expect(navbar.userMenu.emailLink(username), where).toBeVisible();
        await expect(navbar.userMenu.profileLink, where).toBeVisible();
        await expect(navbar.userMenu.changeCompanyLink, where).toBeVisible();
        await expect(navbar.userMenu.signOutLink, where).toBeVisible();
        await expect(navbar.switchers(), where).toHaveCount(0);
      };

      // Step 1: Home, Inventory > Products and Orders.
      await homePage.goto();
      await expectUserMenu('Home');

      await navbar.goTo('Inventory');
      await inventoryPage.expectLoaded();
      await inventoryPage.sidebarLink('Products').click();
      await expect(page).toHaveURL(/\/Inventory\/Products/);
      await expectUserMenu('Inventory > Products');

      await navbar.goTo('Orders');
      await expect(page).toHaveURL(/\/Orders\/Index/);
      await expectUserMenu('Orders');

      // Step 2: Change Location/Company → Select a Company with the three linked companies.
      await navbar.userMenu.changeCompanyLink.click();
      await selectCompanyPage.expectLoaded();
      expect(await selectCompanyPage.companyCodes()).toEqual([...HQ_SELECTABLE_CODES]);

      // Keep the shared session on its precondition (Distribu-HQ selected).
      await selectCompanyPage.selectCompany(distribuHq.code);
      await homePage.expectLoaded();
    },
  );

  test(
    '04-RTL-MST-06: R2R Copy Products page offers Select Retailer to Copy From',
    { annotation: { type: 'tc', description: '04-RTL-MST-06' } },
    async ({ configurationPage, r2rCopyProductsPage, asRole }) => {
      const expectR2RPage = async (r2r: R2RCopyProductsPage): Promise<void> => {
        await r2r.expectLoaded();
        for (const tab of R2RCopyProductsPage.TABS) await expect(r2r.tab(tab), tab).toBeVisible();
        await expect(r2r.selectRetailerLabel).toBeVisible();
        await expect(r2r.retailerSelect).toBeVisible();
      };

      // Step 1: Master Retailer → Configuration > R2R Copy Products (opened only, no copy).
      await configurationPage.goto();
      await configurationPage.openLink(PRODUCT_SECTION, R2R_LINK);
      await expectR2RPage(r2rCopyProductsPage);
      await expect(
        r2rCopyProductsPage.navbar.userMenu.label(techSupportLabel(distribuHq.name)),
      ).toBeVisible();

      // Step 2: CWC Tech User → same page, scoped to Cake & Wedding Cottage.
      const techR2R = new R2RCopyProductsPage(await asRole('tech_user'));
      await techR2R.goto();
      await expectR2RPage(techR2R);
      await expect(techR2R.navbar.userMenu.label(techSupportLabel(cwc.name))).toBeVisible();
    },
  );
});
