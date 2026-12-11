import { test, expect, useRole } from '../../../src/fixtures/test';
import { CompanyListingPage } from '../../../src/pages/company-listing.page';
import { COMPANIES, COMPANY_TYPES, DIS_CODE } from './super-user.data';

const { distribuHq, distribuHouston, evolve } = COMPANIES;

/**
 * qa/test-cases/super-user-portal.test-cases.md — Group 02 - Company Listing.
 * Group precondition: signed in as Super User on /Admin/Index (extended load time is in expectLoaded()).
 */
test.describe('Group 02 - Company Listing', { tag: ['@regression', '@su'] }, () => {
  test.use(useRole('super_user'));

  test.beforeEach(async ({ companyListingPage }) => {
    await companyListingPage.goto();
  });

  test(
    '02-SU-LST-01: Listing shows 10 rows per page and a matching range label',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '02-SU-LST-01' } },
    async ({ companyListingPage: listing }) => {
      const grid = listing.grid;

      // Step 1: 10 rows and "Showing 1 - 10 of N".
      await expect(grid.rows).toHaveCount(10);
      const total = await grid.total();
      expect(total).toBeGreaterThan(10);
      await grid.expectRange(1, 10, total);
      const firstPage = await listing.companyNames();

      // Step 2: next page → "Showing 11 - 20 of N", different rows.
      await listing.goToNextPage();
      await grid.expectRange(11, 20, total);
      await expect.poll(() => listing.companyNames()).not.toEqual(firstPage);

      // Step 3: back to page 1 → first-page rows and label again.
      await listing.goToPreviousPage();
      await grid.expectRange(1, 10, total);
      await expect.poll(() => listing.companyNames()).toEqual(firstPage);
    },
  );

  test(
    '02-SU-LST-02: Last and first page paging boundaries',
    { annotation: { type: 'tc', description: '02-SU-LST-02' } },
    async ({ companyListingPage: listing }) => {
      const grid = listing.grid;
      const total = await grid.total();
      const lastPageFrom = Math.floor((total - 1) / 10) * 10 + 1;

      // Step 1: last page → at most 10 rows, "Showing X - N of N", no next page.
      await listing.goToLastPage();
      await grid.expectRange(lastPageFrom, total, total);
      await expect(grid.rows).toHaveCount(total - lastPageFrom + 1);
      await expect(grid.nextPageLink).toHaveCount(0);
      await expect(grid.lastPageLink).toHaveCount(0);

      // Step 2: page 1 → the previous control is disabled or absent (recorded).
      await listing.goToFirstPage();
      await grid.expectRange(1, 10, total);
      const previousControl = await listing.previousPageControlState();
      test.info().annotations.push({
        type: 'observed',
        description: `previous-page control on page 1: ${previousControl}`,
      });
      expect(['absent', 'disabled']).toContain(previousControl);
    },
  );

  test(
    '02-SU-LST-03: Filter area shows all filters and buttons',
    { annotation: { type: 'tc', description: '02-SU-LST-03' } },
    async ({ companyListingPage: listing }) => {
      // Step 1: labelled filters (role + accessible name = label present).
      await expect(listing.idInput).toBeVisible();
      await expect(listing.nameInput).toBeVisible();
      await expect(listing.accountNumberInput).toBeVisible();
      await expect(listing.companyCodeInput).toBeVisible();
      await expect(listing.activeSelect).toBeVisible();
      await expect(listing.groupNamesList).toBeAttached();
      await expect(listing.selectGroupNamesButton).toBeVisible();

      // Step 2: Search, Reset and Add.
      await expect(listing.searchButton).toBeVisible();
      await expect(listing.resetButton).toBeVisible();
      await expect(listing.addLink).toBeVisible();
    },
  );

  test(
    '02-SU-LST-04: Search by company code with Active? = Both',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '02-SU-LST-04' } },
    async ({ companyListingPage: listing }) => {
      const grid = listing.grid;

      // Step 1: code "dis" + Both → exactly the three Distribu companies.
      await listing.search({ companyCode: DIS_CODE, active: 'Both' });
      await expect(grid.rows).toHaveCount(3);
      await grid.expectRange(1, 3, 3);
      expect([...(await listing.companyNames())].sort()).toEqual(
        [distribuHq.name, distribuHouston.name, evolve.name].sort(),
      );

      // Step 2: Type column in the default Name order, codes per company, types from the known set.
      expect(await listing.companyNames()).toEqual([
        distribuHouston.name,
        distribuHq.name,
        evolve.name,
      ]);
      const types = await grid.columnValues('Type');
      expect(types).toEqual([distribuHouston.type, distribuHq.type, evolve.type]);
      expect(await grid.columnValues('Company Code')).toEqual([
        distribuHouston.code,
        distribuHq.code,
        evolve.code,
      ]);
      for (const type of types) expect(COMPANY_TYPES).toContain(type);
    },
  );

  /**
   * Name and Company Code of the first company listed with Active? = Inactive (read from live data:
   * QA enabled Distribu-Houston on 2026-12-10, so no `dis` company is inactive any more).
   */
  async function firstInactiveCompany(
    listing: CompanyListingPage,
  ): Promise<{ name: string; code: string }> {
    await listing.search({ active: 'Inactive' });
    await expect(listing.grid.rows.first()).toBeVisible();
    const [name] = await listing.grid.columnValues('Name');
    const [code] = await listing.grid.columnValues('Company Code');
    expect(name, 'first inactive company has a name').toBeTruthy();
    expect(code, 'first inactive company has a Company Code').toBeTruthy();
    return { name, code };
  }

  test(
    '02-SU-LST-05: Default Active? filter hides the inactive company',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '02-SU-LST-05' } },
    async ({ companyListingPage: listing }) => {
      // Step 1: default filter, Company Code `dis` → all three Distribu companies are Active.
      await expect(listing.activeOption('Active')).toHaveCount(1);
      await listing.search({ companyCode: DIS_CODE });
      await expect(listing.grid.rows).toHaveCount(3);
      await expect(listing.companyLink(distribuHq.name)).toBeVisible();
      await expect(listing.companyLink(evolve.name)).toBeVisible();
      await expect(listing.companyLink(distribuHouston.name)).toBeVisible();

      // Step 2: read an inactive company.
      await listing.reset();
      const inactive = await firstInactiveCompany(listing);

      // Step 3: default Active filter with that code → the inactive company is not listed.
      await listing.reset();
      await expect(listing.activeOption('Active')).toHaveCount(1);
      await listing.search({ companyCode: inactive.code });
      await expect(listing.companyLink(inactive.name)).toHaveCount(0);
    },
  );

  test(
    '02-SU-LST-06: Active? = Inactive lists only the inactive company',
    { annotation: { type: 'tc', description: '02-SU-LST-06' } },
    async ({ companyListingPage: listing }) => {
      // Step 1: `dis` + Inactive → empty state.
      await listing.search({ companyCode: DIS_CODE, active: 'Inactive' });
      await expect(listing.grid.rows).toHaveCount(0);
      await expect(listing.grid.emptyState).toBeVisible();

      // Step 2: the inactive company's code + Inactive → it is listed.
      await listing.reset();
      const inactive = await firstInactiveCompany(listing);
      await listing.reset();
      await listing.search({ companyCode: inactive.code, active: 'Inactive' });
      await expect(listing.companyLink(inactive.name)).toBeVisible();
    },
  );

  test(
    '02-SU-LST-07: Search by Id, Name and Account Number',
    { annotation: { type: 'tc', description: '02-SU-LST-07' } },
    async ({ companyListingPage: listing }) => {
      const grid = listing.grid;

      // Step 1: Id only.
      await listing.search({ id: String(distribuHq.id) });
      await expect(grid.rows).toHaveCount(1);
      await expect(listing.companyLink(distribuHq.name)).toBeVisible();
      // Precondition: the account number is read from live data.
      const [accountNumber] = await grid.columnValues('Account Number');
      expect(accountNumber).toBeTruthy();

      // Step 2: Reset, Name only.
      await listing.reset();
      await listing.search({ name: distribuHq.name });
      await expect.poll(() => listing.companyNames()).toEqual([distribuHq.name]);

      // Step 3: Reset, Account Number only — every listed row matches the number.
      await listing.reset();
      await listing.search({ accountNumber });
      await expect(listing.companyLink(distribuHq.name)).toBeVisible();
      await expect
        .poll(async () =>
          (await grid.columnValues('Account Number')).every((value) =>
            value.includes(accountNumber),
          ),
        )
        .toBe(true);
    },
  );

  test(
    '02-SU-LST-08: Name filter accepts lower-case and partial values',
    { annotation: { type: 'tc', description: '02-SU-LST-08' } },
    async ({ companyListingPage: listing }) => {
      for (const value of ['distribu', 'DISTRIBU', `  ${distribuHq.name}  `]) {
        await test.step(`Name "${value}"`, async () => {
          // Reset first so a previous match cannot satisfy the next assertion.
          await listing.reset();
          await listing.search({ name: value });
          await expect(listing.companyLink(distribuHq.name)).toBeVisible();
        });
      }
    },
  );

  test(
    '02-SU-LST-09: Search with no match shows an empty result',
    { annotation: { type: 'tc', description: '02-SU-LST-09' } },
    async ({ companyListingPage: listing, page, serverErrors }) => {
      await listing.search({ companyCode: 'zzzz-no-such', active: 'Both' });
      // REQ-GRID-002: no data rows, the registered message, no range label.
      await listing.grid.expectEmptyMessage(CompanyListingPage.EMPTY_STATE);
      await expect(page).toHaveTitle(CompanyListingPage.TITLE);
      expect(serverErrors).toEqual([]);
    },
  );

  test(
    '02-SU-LST-10: Filter values with special characters are handled safely',
    { annotation: { type: 'tc', description: '02-SU-LST-10' } },
    async ({ companyListingPage: listing, dialogs, serverErrors }) => {
      const grid = listing.grid;
      const fullTotal = await grid.total();
      const script = '<script>alert(1)</script>';

      // Step 1: script payload — no script runs, value stays text, no HTTP 500.
      await listing.search({ name: script });
      await expect(grid.emptyState.or(grid.rangeLabel)).toBeVisible();
      await expect(listing.nameInput).toHaveValue(script);
      expect(dialogs).toEqual([]);
      expect(serverErrors).toEqual([]);

      // Step 2: SQL-style payload — no error, and not the full company list.
      await listing.reset();
      await grid.expectRange(1, 10, fullTotal);
      await listing.search({ name: "' OR 1=1 --" });
      await expect.poll(() => grid.total()).toBeLessThan(fullTotal);
      expect(dialogs).toEqual([]);
      expect(serverErrors).toEqual([]);
    },
  );

  test(
    '02-SU-LST-12: Letter bar filters by first character',
    { annotation: { type: 'tc', description: '02-SU-LST-12' } },
    async ({ companyListingPage: listing }) => {
      const fullTotal = await listing.grid.total();

      // Step 1: letter D → only names starting with D (all pages).
      await listing.filterByLetter('D');
      await expect
        .poll(async () => {
          const names = await listing.companyNames();
          return names.length > 0 && names.every((name) => /^D/i.test(name));
        })
        .toBe(true);
      const names = await listing.companyNamesOnAllPages();
      expect(names.filter((name) => !/^D/i.test(name))).toEqual([]);

      // Step 2: All → full listing again.
      await listing.filterByLetter('All');
      await listing.grid.expectRange(1, 10, fullTotal);
    },
  );

  test(
    '02-SU-LST-13: Letter bar 0-9 shows digit-prefixed companies or an empty state',
    { annotation: { type: 'tc', description: '02-SU-LST-13' } },
    async ({ companyListingPage: listing, serverErrors }) => {
      await listing.filterByLetter('0-9');
      await expect(listing.grid.rangeLabel.or(listing.grid.emptyState)).toBeVisible();
      await expect
        .poll(async () => (await listing.companyNames()).every((name) => /^\d/.test(name)))
        .toBe(true);
      expect(serverErrors).toEqual([]);
    },
  );

  test(
    '02-SU-LST-14: Combined filters return the intersection',
    { annotation: { type: 'tc', description: '02-SU-LST-14' } },
    async ({ companyListingPage: listing }) => {
      await listing.filterByLetter('D');
      await listing.search({ companyCode: DIS_CODE, active: 'Both' });
      await expect
        .poll(async () => [...(await listing.companyNames())].sort())
        .toEqual([distribuHq.name, distribuHouston.name].sort());
      await expect(listing.companyLink(evolve.name)).toHaveCount(0);
    },
  );

  test(
    '02-SU-LST-15: Grid columns are present',
    { annotation: { type: 'tc', description: '02-SU-LST-15' } },
    async ({ companyListingPage: listing }) => {
      expect(await listing.grid.headerNames()).toEqual(
        expect.arrayContaining([...CompanyListingPage.COLUMNS]),
      );
    },
  );

  test(
    '02-SU-LST-18: Reset clears the filters',
    { annotation: { type: 'tc', description: '02-SU-LST-18' } },
    async ({ companyListingPage: listing }) => {
      // Step 1: filtered result.
      await listing.search({ companyCode: DIS_CODE, active: 'Both' });
      await listing.grid.expectRange(1, 3, 3);

      // Step 2: Reset → empty code, Active? = Active, full listing (N > 3).
      await listing.reset();
      await expect(listing.companyCodeInput).toHaveValue('');
      await expect(listing.activeOption('Active')).toHaveCount(1);
      await listing.grid.expectRange(1, 10);
      expect(await listing.grid.total()).toBeGreaterThan(3);
    },
  );

  test(
    '02-SU-LST-21: Company Listing columns sort and toggle',
    { annotation: { type: 'tc', description: '02-SU-LST-21' } },
    async ({ companyListingPage: listing }) => {
      // 9 columns × 2 clicks, each waiting for a ~6 s grid refresh. REQ-GRID-001 (qa/standards/grid-standards.md).
      test.setTimeout(300_000);
      await expect(listing.grid.rows.first()).toBeVisible();
      // Not asserted: the three POS PIN pad / TriPOS columns hold no values in QA (grid-register.md GRID-SU-01).
      await listing.grid.expectColumnsSortable(
        [
          { name: 'Name' },
          { name: 'Account Number' },
          { name: 'Type' },
          { name: 'Company Code' },
          { name: 'Available Registers', kind: 'number' },
          { name: 'POS Version(s) Used' },
          { name: 'Last Sync Date', kind: 'date' },
          { name: '# of Users Allotted', kind: 'number' },
          { name: 'Purchased Space (GB)', kind: 'number' },
        ],
        { timeout: 30_000 },
      );
    },
  );
});
