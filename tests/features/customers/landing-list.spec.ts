import { test, expect, useAnonymous, useRole } from '../../../src/fixtures/test';
import { CustomerEditPage } from '../../../src/pages/customer-edit.page';
import { CustomerListPage } from '../../../src/pages/customer-list.page';
import { RestrictedRoutePage } from '../../../src/pages/restricted-route.page';
import {
  CUSTOMER_LIST_SORT_COLUMNS,
  CreatedCustomers,
  HQ_ABSENT_SUB_MODULES,
  LONG_COMPANY_NAME,
  LONG_LAST_NAME,
  QA_NAMES,
  ROUTES,
  SUB_MODULES,
  newQaCustomer,
} from './customers.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 01 - Customers landing and list page.
 * Automated here: 01-CUS-LST-01 … -07, -09 … -15. 01-CUS-LST-02 (Q-CUS-014) and -14 (Q-CUS-003) carry a
 * "Clarification needed" callout whose stated baseline is asserted (per named user; navigation only).
 * Read-only except 01-CUS-LST-12 and -15, which each create ONE `QA-AUTO-<6 digits>` customer (user-approved CRUD pass
 * 2026-12-14, unique per test) and deactivate it; `afterEach` deactivates it too when an assertion failed first. They are
 * tagged `@writes-cwc` (serial-state phase) because a create + deactivate changes the CWC totals that parallel read-only
 * tests compare (e.g. 01-CUS-LST-11). Both assert the expected layout and fail while suspected defect CUS-D9 exists.
 */
const created = new CreatedCustomers();

test.describe(
  'Group 01 - Customers landing and list page',
  { tag: ['@regression', '@cus'] },
  () => {
    test.describe('Tech User (Cake & Wedding Cottage)', () => {
      test.use(useRole('tech_user'));

      test(
        '01-CUS-LST-01: Customers landing page as Tech User',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '01-CUS-LST-01' } },
        async ({ page, homePage, customersPage }) => {
          // Step 1: Customers in the navbar → /Customers/Index, title "My Customers".
          await homePage.goto();
          await homePage.navbar.goTo('Customers');
          await expect(page).toHaveURL((url) => url.pathname === customersPage.path);
          await customersPage.expectLoaded();

          // Step 2: exactly the six sub-modules, in this order (the Pending Shipment count is not asserted).
          expect(await customersPage.subModuleNames()).toEqual([...SUB_MODULES.cwc]);
        },
      );

      test(
        '01-CUS-LST-04: Customer List opens',
        { tag: ['@smoke'], annotation: { type: 'tc', description: '01-CUS-LST-04' } },
        async ({ page, customersPage, customerListPage }) => {
          // Step 1: Customer List → /Customers/CustomerList, title "Customers".
          await customersPage.goto();
          await customersPage.openSubModule('Customer List');
          await expect(page).toHaveURL((url) => url.pathname === customerListPage.path);
          await customerListPage.expectLoaded();
        },
      );

      test(
        '01-CUS-LST-05: Customer List action buttons',
        { annotation: { type: 'tc', description: '01-CUS-LST-05' } },
        async ({ customerListPage: list }) => {
          await list.goto();

          // Step 1: the Add link and Search / Reset / Export Grid are visible and enabled.
          for (const [name, control] of Object.entries({
            Add: list.addLink,
            Search: list.searchButton,
            Reset: list.resetButton,
            'Export Grid': list.exportGridButton,
          })) {
            await expect(control, name).toBeVisible();
            await expect(control, name).toBeEnabled();
          }
          await expect(list.addLink).toHaveAttribute(
            'href',
            /\/Customers\/Edit\/0\?customerType=1$/,
          );
        },
      );

      test(
        '01-CUS-LST-06: Age Verification is not offered at CWC',
        { annotation: { type: 'tc', description: '01-CUS-LST-06' } },
        async ({ page, customersPage }) => {
          // Step 1: Age Verification is not listed.
          await customersPage.goto();
          expect(await customersPage.subModuleNames()).not.toContain('Age Verification');

          // Step 2: its direct URL shows the "not activated" message; no HTTP 500, no stack trace.
          const ageVerification = new RestrictedRoutePage(page, ROUTES.ageVerification);
          const status = await ageVerification.visitForStatus();
          expect(status, 'HTTP status of /Customers/AgeVerification').toBeLessThan(500);
          await expect(ageVerification.notActivatedText).toBeVisible();
          await expect(ageVerification.serverErrorText).toHaveCount(0);
          await expect(ageVerification.stackTraceText).toHaveCount(0);
        },
      );

      test(
        '01-CUS-LST-11: Customer List columns sort and toggle',
        { annotation: { type: 'tc', description: '01-CUS-LST-11' } },
        async ({ customerListPage: list }) => {
          // 8 columns × 2 clicks, each a CustomersData request of ≈0.8 s (GRID-CUS-01).
          test.setTimeout(300_000);
          await list.goto();

          // Step 1: Search → "Showing 1 - 10 of N" (N > 10) with a pager; Company carries the ascending icon.
          await list.search();
          await list.grid.expectRange(1, 10);
          const total = await list.grid.total();
          expect(total, 'more than one page of customers').toBeGreaterThan(10);
          await expect(list.pagerLink(2)).toBeVisible();
          await expect.poll(() => list.grid.sortIndicator('Company')).toBe('asc');

          // Step 2: every column flips to the opposite order on each click; N stays the same (REQ-GRID-001).
          await list.grid.expectColumnsSortable(CUSTOMER_LIST_SORT_COLUMNS, {
            gridRequest: CustomerListPage.GRID_REQUEST,
          });
          expect(await list.grid.total()).toBe(total);

          // Step 3: page 2 → "Showing 11 - 20 of N".
          await list.goToPage(2);
          await list.grid.expectRange(11, 20, total);
        },
      );

      test(
        '01-CUS-LST-14: Account # opens the customer record in a new tab',
        { annotation: { type: 'tc', description: '01-CUS-LST-14' } },
        async ({ page, customerListPage: list }) => {
          await list.goto();

          // Step 1: Search, click the first row's Account # → a new tab at /Customers/Edit/<id>, "Add/Edit Customer";
          // the list tab stays on Customers.
          await list.search();
          const [account] = await list.grid.columnValues('Account #');
          expect(account, 'first row has an Account #').toBeTruthy();
          const recordTab = await list.openAccountInNewTab(account ?? '');
          const record = new CustomerEditPage(recordTab);
          await expect(recordTab).toHaveURL((url) =>
            CustomerEditPage.RECORD_PATH.test(url.pathname),
          );
          await record.expectLoaded();
          await expect(page).toHaveURL((url) => url.pathname === list.path);
          await list.expectLoaded();

          // Step 2: close the record tab without saving (read-only).
          await recordTab.close();
          await expect(list.accountLink(account ?? '')).toBeVisible();
        },
      );

      test.describe('Creates one QA-AUTO customer (deactivated afterwards)', () => {
        test.afterEach(async ({ customerListPage: list }) => {
          await created.cleanUp(list);
        });

        test(
          '01-CUS-LST-12: Long names in the grid do not break the layout',
          {
            tag: ['@writes-cwc'],
            annotation: [
              { type: 'tc', description: '01-CUS-LST-12' },
              {
                type: 'issue',
                description:
                  'BUG-015 (suspected CUS-D9, S4): a 100-character unbroken company name makes the grid table wider than its container and squeezes Last Name to one word per line; step 3 fails until the defect is fixed',
              },
            ],
          },
          async ({ page, customerListPage: list, customerEditPage: form }) => {
            test.setTimeout(300_000);
            const { account } = newQaCustomer();
            await list.goto();

            // Step 1: Add with a 100-character company name (no spaces), First Name QA-AUTO-F and a 100-character Last
            // Name with spaces, Save → saved, the Customer List opens (up to 30 s and more for the save).
            await list.openAddForm();
            await form.waitForFormReady();
            await form.fillDetails({
              account,
              company: LONG_COMPANY_NAME,
              firstName: QA_NAMES.first,
              lastName: LONG_LAST_NAME,
            });
            created.add(account);
            const saved = await form.save();
            expect(saved.success, `SaveCustomer: ${saved.messages.join(' ')}`).toBe(true);
            await expect(page).toHaveURL((url) => url.pathname === list.path, {
              timeout: CustomerEditPage.SAVE_TIMEOUT,
            });
            await list.expectLoaded();

            // Step 2: Account # + Status Both → exactly one row whose Company cell holds the long name.
            await list.searchAccount(account, 'Both');
            await expect(list.grid.rows).toHaveCount(1);
            expect(await list.grid.columnValues('Company')).toEqual([LONG_COMPANY_NAME]);

            // Step 3: the table is not wider than its container, the page has no horizontal overflow and Last Name is
            // not squeezed to one word per line.
            const grid = await list.gridLayout();
            expect(grid.tableWidth, 'grid table width ≤ its container').toBeLessThanOrEqual(
              grid.containerWidth,
            );
            const overflow = await list.horizontalOverflow();
            expect(overflow.scrollWidth, 'no horizontal page overflow').toBeLessThanOrEqual(
              overflow.clientWidth,
            );
            const lastName = await list.cellTextLayout(account, 'Last Name');
            expect(lastName.lines, 'Last Name is not one word per line').toBeLessThan(
              lastName.words,
            );

            // Step 4: cleanup → Active off, Save & Continue, toast; Status Inactive returns the customer.
            expect(await list.deactivateCustomer(account)).toBe('deactivated');
            created.settled(account);
          },
        );

        test(
          '01-CUS-LST-15: Long company name does not clip the Edit page heading',
          {
            tag: ['@writes-cwc'],
            annotation: [
              { type: 'tc', description: '01-CUS-LST-15' },
              {
                type: 'issue',
                description:
                  'BUG-015 (suspected CUS-D9, S4): the heading "Customer: <company> (<account #>)" of a 100-character unbroken company name is wider than its box and clipped at the viewport edge; step 2 fails until the defect is fixed',
              },
            ],
          },
          async ({ customerListPage: list, customerEditPage: form }) => {
            test.setTimeout(300_000);
            const { account } = newQaCustomer();
            await list.goto();

            // Step 1: Add with the 100-character company name and First Name QA-AUTO-F, Save & Continue →
            // /Customers/Edit/<newId> with the heading "Customer: <company name> (<account>)".
            await list.openAddForm();
            created.add(account);
            await form.createCustomer({
              account,
              company: LONG_COMPANY_NAME,
              firstName: QA_NAMES.first,
            });
            // useInnerText: the h2 also holds a display:none First/Last Name span (shown only without a company);
            // the rendered text is the heading users see (triage RUN-20261214T103401).
            await expect(form.recordHeading).toHaveText(
              `Customer: ${LONG_COMPANY_NAME} (${account})`,
              { timeout: 30_000, useInnerText: true },
            );

            // Step 2: the whole heading is visible (scroll width ≤ width) and the page has no horizontal overflow.
            const heading = await form.headingOverflow();
            expect(heading.scrollWidth, 'heading text fits its box').toBeLessThanOrEqual(
              heading.clientWidth,
            );
            const overflow = await form.horizontalOverflow();
            expect(overflow.scrollWidth, 'no horizontal page overflow').toBeLessThanOrEqual(
              overflow.clientWidth,
            );

            // Step 3: Active off + Save & Continue → toast (cleanup by deactivation, Inactive verified).
            expect(await list.deactivateCustomer(account)).toBe('deactivated');
            created.settled(account);
          },
        );
      });
    });

    test.describe('Non-Tech User (Cake & Wedding Cottage)', () => {
      test.use(useRole('non_tech_user'));

      test(
        '01-CUS-LST-02: Customers landing page as Non-Tech User',
        { annotation: { type: 'tc', description: '01-CUS-LST-02' } },
        async ({ page, homePage, customersPage }) => {
          // Step 1: the same page and the same six sub-modules as for the Tech User (baseline per named user, Q-CUS-014).
          await homePage.goto();
          await homePage.navbar.goTo('Customers');
          await expect(page).toHaveURL((url) => url.pathname === customersPage.path);
          await customersPage.expectLoaded();
          expect(await customersPage.subModuleNames()).toEqual([...SUB_MODULES.cwc]);
        },
      );
    });

    test.describe('Master Retailer (Distribu-HQ)', () => {
      test.use(useRole('master_retailer'));

      test(
        '01-CUS-LST-03: Customers landing page as Master Retailer',
        { annotation: { type: 'tc', description: '01-CUS-LST-03' } },
        async ({ page, homePage, customersPage }) => {
          // Step 1: My Customers lists exactly the five Distribu-HQ sub-modules.
          await homePage.goto();
          await homePage.navbar.goTo('Customers');
          await expect(page).toHaveURL((url) => url.pathname === customersPage.path);
          await customersPage.expectLoaded();
          expect(await customersPage.subModuleNames()).toEqual([...SUB_MODULES.distribuHq]);
        },
      );

      test(
        '01-CUS-LST-07: Out-of-scope sub-modules are not listed at Distribu-HQ',
        { annotation: { type: 'tc', description: '01-CUS-LST-07' } },
        async ({ customersPage }) => {
          // Step 1: Pending Shipment Invoices, Customer Payments and Age Verification are not listed.
          await customersPage.goto();
          const names = await customersPage.subModuleNames();
          for (const name of HQ_ABSENT_SUB_MODULES) {
            expect(names, `"${name}" is not listed`).not.toContain(name);
          }
        },
      );
    });

    test.describe('Sub Retailer 1 (Evolve)', () => {
      test.use(useRole('sub_retailer_1'));

      test(
        '01-CUS-LST-09: Direct URL to Customers as Sub Retailer 1',
        { annotation: { type: 'tc', description: '01-CUS-LST-09' } },
        async ({ customersPage, serverErrors }) => {
          // Step 1: /Customers/Index opens (Evolve's own data); no HTTP 500, no stack trace.
          const status = await customersPage.visitForStatus();
          expect(status, 'HTTP status of /Customers/Index').toBeLessThan(500);
          await customersPage.expectLoaded();
          await expect(customersPage.stackTraceText).toHaveCount(0);
          expect(serverErrors).toEqual([]);
        },
      );

      test(
        '01-CUS-LST-13: Customers is available for Sub Retailer 1 after SETUP-02',
        { annotation: { type: 'tc', description: '01-CUS-LST-13' } },
        async ({ page, homePage, customersPage, customerListPage: list, serverErrors }) => {
          // Step 1: Customers is in the navbar.
          await homePage.goto();
          await expect(homePage.navbar.link('Customers')).toBeVisible();

          // Step 2: /Customers/Index lists exactly the four Evolve sub-modules.
          await homePage.navbar.goTo('Customers');
          await expect(page).toHaveURL((url) => url.pathname === customersPage.path);
          await customersPage.expectLoaded();
          expect(await customersPage.subModuleNames()).toEqual([...SUB_MODULES.evolve]);

          // Step 3: Customer List → Search → "Showing 1 - 10 of N"; no HTTP 500, no stack trace.
          await customersPage.openSubModule('Customer List');
          await expect(page).toHaveURL((url) => url.pathname === list.path);
          await list.expectLoaded();
          await list.search();
          await list.grid.expectRange(1, 10);
          await expect(list.stackTraceText).toHaveCount(0);
          expect(serverErrors).toEqual([]);
        },
      );
    });

    test.describe('Unauthenticated visitor', () => {
      test.use(useAnonymous());

      test(
        '01-CUS-LST-10: Unauthenticated direct URL redirects to sign-in',
        { annotation: { type: 'tc', description: '01-CUS-LST-10' } },
        async ({ loginPage, customerListPage: list }) => {
          // Step 1: /Customers/CustomerList without a session → sign-in page with the ReturnUrl.
          await list.visit();
          await loginPage.expectShownFor(list.path);
          await expect(list.heading).toHaveCount(0);
        },
      );
    });
  },
);
