import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { CustomerListPage } from '../../../src/pages/customer-list.page';
import { DatePickerComponent } from '../../../src/components/date-picker.component';
import {
  CREATED_AT_LOCATION_OPTIONS,
  CreatedCustomers,
  INVALID_CONTACT_INPUT,
  INVALID_DATE,
  LOCATION_CODES,
  NAME_FILTER_LABEL,
  NO_MATCH,
  OPTIONAL_COLUMNS,
  PRICE_LEVEL,
  QA_CONTACT,
  QA_NAMES,
  SHOW_TOGGLES,
  SPECIAL_NAME_INPUT,
  STATE,
  STATUS_OPTIONS,
  newQaCustomer,
  parseUsDate,
  toCalendarDay,
  TYPED_DATE,
  qaEmail,
  qaStreet,
} from './customers.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 02 - Filters and search. Read-only tests read their values from the
 * grid at run time. Hidden columns (Price Level, Created At Location, State) are shown for the page view only, without
 * Save, to check row values; the saved Grid Options are never changed.
 * Automated here: 02-CUS-FLT-01 … -22. TCs with a "Clarification needed" callout assert its stated default:
 * -06 (Q-CUS-009: dropdown values read at run time), -18 (Q-CUS-017), -19 (Q-CUS-016), -20 (suspected defect CUS-D2 /
 * BUG-011: State located by its options).
 *
 * 02-CUS-FLT-05, -21 and -22 create ONE `QA-AUTO-<6 digits>` customer each (user-approved CRUD pass 2026-12-14) and
 * deactivate it; `afterEach` deactivates it too when an assertion failed first. They are tagged `@writes-cwc` (serial-state
 * phase): creating and deactivating a customer changes the CWC totals that the parallel read-only tests compare
 * (02-CUS-FLT-06, -07, -09, -14, -17, 01-CUS-LST-11).
 */
const created = new CreatedCustomers();

test.describe('Group 02 - Filters and search', { tag: ['@regression', '@cus'] }, () => {
  test.describe('Tech User (Cake & Wedding Cottage)', () => {
    test.use(useRole('tech_user'));

    test.afterEach(async ({ customerListPage: list }) => {
      await created.cleanUp(list);
    });

    test(
      '02-CUS-FLT-01: Filter panel at CWC',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '02-CUS-FLT-01' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: the eight filters with their labels; Status = Active (Inactive, Both), Price Level = All.
        for (const [label, control] of Object.entries({
          'Account #': list.accountInput,
          [NAME_FILTER_LABEL.default]: list.nameInput,
          'Phone Number': list.phoneInput,
          Email: list.emailInput,
          'Customer Since': list.customerSinceInput,
          Address: list.addressInput,
          Status: list.statusSelect,
          'Price Level': list.priceLevelSelect,
        })) {
          await expect(control, label).toBeVisible();
          await expect(control, label).toHaveAccessibleName(label);
        }
        expect(await list.optionLabels(list.statusSelect)).toEqual([...STATUS_OPTIONS]);
        expect(await list.selectedOption(list.statusSelect)).toBe('Active');
        expect(await list.optionLabels(list.priceLevelSelect)).toContain(PRICE_LEVEL.all);
        expect(await list.selectedOption(list.priceLevelSelect)).toBe(PRICE_LEVEL.all);

        // Step 2: no State and no Created At Location.
        await expect(list.stateSelect, 'no State filter at CWC').toHaveCount(0);
        await expect(list.createdAtLocationSelect, 'no Created At Location at CWC').toHaveCount(0);
      },
    );

    test(
      '02-CUS-FLT-03: Search by Account #',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '02-CUS-FLT-03' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: Search, read the first row's Account #, search for it → the customer, every row matches.
        await list.search();
        const account = await list.firstValue('Account #');
        expect(account, 'an Account # in the grid').not.toBe('');
        await list.searchWith({ account });
        let accounts = await list.grid.columnValues('Account #');
        expect(accounts).toContain(account);
        for (const value of accounts) {
          expect(value.toLowerCase(), 'row matches the Account # filter').toContain(
            account.toLowerCase(),
          );
        }

        // Step 2: the first six characters → still returned; every row contains the fragment (case-insensitive).
        const fragment = account.slice(0, 6);
        await list.searchWith({ account: fragment });
        accounts = await list.grid.columnValues('Account #');
        expect(accounts).toContain(account);
        for (const value of accounts) {
          expect(value.toLowerCase(), 'row contains the fragment').toContain(
            fragment.toLowerCase(),
          );
        }
      },
    );

    test(
      '02-CUS-FLT-04: Search by name fragment',
      { annotation: { type: 'tc', description: '02-CUS-FLT-04' } },
      async ({ customerListPage: list }) => {
        await list.goto();
        await list.search();
        const lastName = await list.firstValue('Last Name');
        expect(lastName, 'a Last Name in the grid').not.toBe('');
        const fragment = lastName.slice(0, 3);

        // Step 1: every returned row contains the fragment in Company or Last Name.
        await list.searchWith({ name: fragment });
        const [companies, lastNames] = await Promise.all([
          list.grid.columnValues('Company'),
          list.grid.columnValues('Last Name'),
        ]);
        expect(lastNames.length, 'rows returned').toBeGreaterThan(0);
        lastNames.forEach((value, index) => {
          const matched = `${companies[index] ?? ''} | ${value}`.toLowerCase();
          expect(matched, 'Company or Last Name contains the fragment').toContain(
            fragment.toLowerCase(),
          );
        });
      },
    );

    test(
      '02-CUS-FLT-05: Search by Phone Number and Email',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '02-CUS-FLT-05' } },
      async ({ customerListPage: list, customerEditPage: form }) => {
        test.setTimeout(300_000);
        const { id, account } = newQaCustomer();
        const email = qaEmail(id);

        // Setup: ONE QA-AUTO customer with a Billing Email, created through the Add form (Save & Continue).
        await list.goto();
        await list.openAddForm();
        created.add(account);
        await form.createCustomer({
          account,
          firstName: QA_NAMES.first,
          lastName: QA_NAMES.last,
          billing: { Email: email },
        });

        await list.goto();
        await list.search();
        await list.sortDescending('Phone Number');
        const phone = await list.firstValue('Phone Number');
        expect(phone, 'a Phone Number in the grid').not.toBe('');

        // Step 1: the phone number exactly as displayed → the matching customer is returned.
        await list.searchWith({ phone });
        expect(await list.grid.columnValues('Phone Number')).toContain(phone);

        // Step 2: Reset, Status Both, the e-mail in upper case → exactly the QA-AUTO customer (case-insensitive).
        await list.reset();
        await list.searchWith({ status: 'Both', email: email.toUpperCase() });
        await expect(list.grid.rows).toHaveCount(1);
        expect(await list.grid.columnValues('Account #')).toEqual([account]);

        // Step 3: Reset, Status Both, the fragment `auto-<id>@exa` → the same customer.
        await list.reset();
        await list.searchWith({ status: 'Both', email: `auto-${id}@exa` });
        await expect(list.accountLink(account)).toBeVisible();

        // Step 4: teardown → Active off, Save & Continue, toast; the customer is Inactive.
        expect(await list.deactivateCustomer(account)).toBe('deactivated');
        created.settled(account);
      },
    );

    test(
      '02-CUS-FLT-06: Filter by Status and Price Level',
      { annotation: { type: 'tc', description: '02-CUS-FLT-06' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: Active, Inactive, Both → total(Active) + total(Inactive) = total(Both).
        const totals: Record<string, number> = {};
        for (const status of STATUS_OPTIONS) {
          await list.searchWith({ status });
          totals[status] = await list.grid.total();
        }
        expect((totals.Active ?? 0) + (totals.Inactive ?? 0), 'Active + Inactive = Both').toBe(
          totals.Both,
        );

        // Step 2: Reset, Price Level = Base Price → only Base Price customers, fewer than the unfiltered total.
        await list.reset();
        const unfiltered = await list.grid.total();
        await list.searchWith({ priceLevel: PRICE_LEVEL.basePrice });
        const basePrice = await list.grid.total();
        expect(basePrice, 'Base Price customers exist').toBeGreaterThan(0);
        expect(basePrice, 'fewer than the unfiltered total').toBeLessThan(unfiltered);
        await list.showColumnWithoutSaving(SHOW_TOGGLES.priceLevel);
        for (const value of await list.grid.columnValues(OPTIONAL_COLUMNS.priceLevel)) {
          expect(value, 'Price Level of a returned row').toBe(PRICE_LEVEL.basePrice);
        }
      },
    );

    test(
      '02-CUS-FLT-07: Combine two filters',
      { annotation: { type: 'tc', description: '02-CUS-FLT-07' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Baselines: Status = Both with Price Level = All; Active + Base Price; Inactive + Base Price (Status has no
        // "unset" value, its default is Active).
        await list.searchWith({ status: 'Both' });
        const bothTotal = await list.grid.total();
        await list.reset();
        await list.searchWith({ status: 'Active', priceLevel: PRICE_LEVEL.basePrice });
        const activeBasePrice = await list.grid.total();
        await list.searchWith({ status: 'Inactive', priceLevel: PRICE_LEVEL.basePrice });
        const inactiveBasePrice = await list.grid.total();
        await list.reset();

        // Step 1: Status = Both + Price Level = Base Price → not larger than the Status = Both total and equal to
        // Active + Base Price plus Inactive + Base Price; every row has Price Level Base Price.
        await list.searchWith({ status: 'Both', priceLevel: PRICE_LEVEL.basePrice });
        const combined = await list.grid.total();
        expect(combined, 'not larger than the Status = Both total').toBeLessThanOrEqual(bothTotal);
        expect(combined, 'Active + Base Price plus Inactive + Base Price').toBe(
          activeBasePrice + inactiveBasePrice,
        );
        await list.showColumnWithoutSaving(SHOW_TOGGLES.priceLevel);
        for (const value of await list.grid.columnValues(OPTIONAL_COLUMNS.priceLevel)) {
          expect(value, 'Price Level of a returned row').toBe(PRICE_LEVEL.basePrice);
        }
      },
    );

    test(
      '02-CUS-FLT-09: Reset clears the filters',
      { tag: ['@smoke'], annotation: { type: 'tc', description: '02-CUS-FLT-09' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: Search (N), Last Name fragment + Status = Both → the grid is filtered.
        await list.search();
        const total = await list.grid.total();
        const fragment = (await list.firstValue('Last Name')).slice(0, 3);
        expect(fragment, 'a Last Name fragment').not.toBe('');
        await list.searchWith({ name: fragment, status: 'Both' });
        expect(await list.grid.total(), 'the grid is filtered').toBeLessThan(total);

        // Step 2: Reset → empty / default filters and the unfiltered list ("of N") again.
        await list.reset();
        for (const input of [
          list.accountInput,
          list.nameInput,
          list.phoneInput,
          list.emailInput,
          list.customerSinceInput,
          list.addressInput,
        ]) {
          await expect(input).toHaveValue('');
        }
        expect(await list.selectedOption(list.statusSelect)).toBe('Active');
        expect(await list.selectedOption(list.priceLevelSelect)).toBe(PRICE_LEVEL.all);
        expect(await list.grid.total(), 'unfiltered total').toBe(total);
      },
    );

    test(
      '02-CUS-FLT-10: Search with no match',
      {
        annotation: [
          { type: 'tc', description: '02-CUS-FLT-10' },
          {
            type: 'issue',
            description:
              'BUG-010 (suspected CUS-D8): a first search after page load that finds nothing keeps "Click search or select a letter to find the matching customers."; step 2 fails until it is fixed',
          },
        ],
      },
      async ({ customerListPage: list, serverErrors }) => {
        // Step 1: before any search → one message row (REQ-GRID-002).
        await list.goto();
        await list.grid.expectEmptyMessage(CustomerListPage.BEFORE_SEARCH);

        // Step 2: no match → one message row; no range label, no pager, no data rows, no error page.
        await list.searchWith({ name: NO_MATCH });
        await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);
        await expect(list.pagerLink(1), 'no pager').toHaveCount(0);
        await expect(list.serverErrorPage).toHaveCount(0);
        expect(serverErrors).toEqual([]);
      },
    );

    test(
      '02-CUS-FLT-11: Special characters in the name filter',
      { annotation: { type: 'tc', description: '02-CUS-FLT-11' } },
      async ({ customerListPage: list, dialogs }) => {
        await list.goto();

        // Step 1: script text → no script, no dialog; toast "Input is not valid"; the page stays usable.
        await list.searchWith({ name: SPECIAL_NAME_INPUT.script });
        await expect(list.invalidInputToast).toBeVisible();
        expect(dialogs, 'no dialog opened by the payload').toEqual([]);
        await expect(list.heading).toBeVisible();
        await expect(list.searchButton).toBeEnabled();

        // Step 2: close the toast, Reset, then quotes and `%` → the no-match message each time; no error page.
        await list.closeInvalidInputToast();
        await list.reset();
        for (const name of [SPECIAL_NAME_INPUT.quotes, SPECIAL_NAME_INPUT.wildcard]) {
          await list.searchWith({ name });
          await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);
          await expect(list.serverErrorPage).toHaveCount(0);
        }
        expect(dialogs).toEqual([]);
      },
    );

    test(
      '02-CUS-FLT-12: Partial, case and whitespace handling of the name search',
      { annotation: { type: 'tc', description: '02-CUS-FLT-12' } },
      async ({ customerListPage: list }) => {
        await list.goto();
        await list.search();
        // The longest Last Name on the page keeps the result small enough to stay on page 1.
        const lastName = (await list.grid.columnValues('Last Name')).reduce(
          (longest, value) => (value.length > longest.length ? value : longest),
          '',
        );
        expect(lastName.length, 'a Last Name of at least 3 characters').toBeGreaterThanOrEqual(3);

        // Step 1: a lower-case fragment from the middle of the Last Name → the customer is returned.
        await list.searchWith({ name: lastName.slice(1, -1).toLowerCase() });
        expect(await list.grid.columnValues('Last Name')).toContain(lastName);

        // Step 2: the Last Name padded with two leading and two trailing spaces → the customer is returned.
        await list.searchWith({ name: `  ${lastName}  ` });
        expect(await list.grid.columnValues('Last Name')).toContain(lastName);
      },
    );

    test(
      '02-CUS-FLT-13: Phone Number and invalid Email input',
      { annotation: { type: 'tc', description: '02-CUS-FLT-13' } },
      async ({ customerListPage: list, serverErrors }) => {
        await list.goto();
        // Precondition: a customer whose phone is stored with dashes (phone search is a literal substring match).
        await list.searchWith({ phone: '-' });
        const phone = (await list.grid.columnValues('Phone Number')).find((value) =>
          value.includes('-'),
        );
        expect(phone, 'a phone number stored with dashes').toBeTruthy();
        const dashed = phone ?? '';

        // Step 1: with dashes → returned; without dashes → baseline no-match message (OBS-037).
        await list.searchWith({ phone: dashed });
        expect(await list.grid.columnValues('Phone Number')).toContain(dashed);
        await list.searchWith({ phone: dashed.replace(/-/g, '') });
        await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);

        // Step 2: `abc` + `not-an-email` → no-match message; no validation message, no error page.
        await list.reset();
        await list.searchWith(INVALID_CONTACT_INPUT);
        await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);
        await expect(list.invalidInputToast).toBeHidden();
        await expect(list.serverErrorPage).toHaveCount(0);
        expect(serverErrors).toEqual([]);
      },
    );

    test(
      '02-CUS-FLT-14: Customer Since boundary and invalid dates',
      { annotation: { type: 'tc', description: '02-CUS-FLT-14' } },
      async ({ customerListPage: list, serverErrors }) => {
        test.setTimeout(120_000);
        await list.goto();
        await list.search();
        const total = await list.grid.total();

        // Step 1: newest date D (Customer Since descending), pick D in the calendar, Search → every row has D.
        await list.sortDescending('Customer Since');
        const newest = await list.firstValue('Customer Since');
        await list.pickCustomerSince(parseUsDate(newest));
        const picked = await list.customerSinceInput.inputValue();
        await list.search();
        const dates = await list.grid.columnValues('Customer Since');
        expect(dates.length, 'rows on or after D').toBeGreaterThan(0);
        for (const value of dates)
          expect(value, 'Customer Since on/after the newest date').toBe(newest);

        // Step 2: `99/99/9999` + Tab while the field shows D → the typed text is discarded; the field still shows D.
        await list.typeCustomerSince(INVALID_DATE);
        await expect.soft(list.customerSinceInput, 'field still shows D').toHaveValue(picked);

        // Step 3: Reset, type `99/99/9999` key by key into the empty field → never today's date, empty after Tab; Search
        // runs without a date filter (same total as the unfiltered search); no error page.
        const today = DatePickerComponent.format(toCalendarDay(new Date()));
        await list.reset();
        await list.typeCustomerSince(INVALID_DATE);
        await expect.soft(list.customerSinceInput, 'after typing an invalid date').toHaveValue('');
        await list.search();
        expect.soft(await list.grid.total(), 'search without a date filter').toBe(total);

        // Step 4: Reset, type a valid date key by key → empty or the typed date, and the search is not filtered to today.
        await list.reset();
        await list.typeCustomerSince(TYPED_DATE);
        expect
          .soft(['', TYPED_DATE], 'field after typing a valid date (not today)')
          .toContain(await list.customerSinceInput.inputValue());
        await list.search();
        const shown = await list.grid.columnValues('Customer Since');
        expect(
          shown.some((value) => value !== today),
          'the search is not filtered to today',
        ).toBe(true);
        await expect(list.serverErrorPage).toHaveCount(0);
        expect(serverErrors).toEqual([]);
      },
    );

    test(
      '02-CUS-FLT-15: Filters are keyboard-operable and labelled',
      { annotation: { type: 'tc', description: '02-CUS-FLT-15' } },
      async ({ customerListPage: list }) => {
        await list.goto();
        const tabOrder = [
          { name: 'Account #', control: list.accountInput },
          { name: NAME_FILTER_LABEL.default, control: list.nameInput },
          { name: 'Phone Number', control: list.phoneInput },
          { name: 'Email', control: list.emailInput },
          { name: 'Customer Since', control: list.customerSinceInput },
          { name: 'Address', control: list.addressInput },
          { name: 'Status', control: list.statusSelect },
          { name: 'Price Level', control: list.priceLevelSelect },
          { name: 'Search', control: list.searchButton },
          { name: 'Reset', control: list.resetButton },
          { name: 'Export Grid', control: list.exportGridButton },
        ];

        // Step 1: every filter has a programmatic label; Tab moves through them in this order.
        for (const { name, control } of tabOrder.slice(0, 8)) {
          await expect(control, `${name} is labelled`).toHaveAccessibleName(name);
        }
        await list.focusField(list.accountInput);
        await expect(list.accountInput, 'Tab stop 1: Account #').toBeFocused();
        for (const [index, { name, control }] of tabOrder.slice(1).entries()) {
          await list.pressKey('Tab');
          await expect(control, `Tab stop ${index + 2}: ${name}`).toBeFocused();
        }
      },
    );

    test(
      '02-CUS-FLT-16: Double-click Search and refresh after a search',
      { annotation: { type: 'tc', description: '02-CUS-FLT-16' } },
      async ({ page, customerListPage: list }) => {
        await list.goto();
        await list.search();
        const fragment = (await list.firstValue('Last Name')).slice(0, 3);
        expect(fragment, 'a Last Name fragment').not.toBe('');

        // Step 1: name fragment + double-click Search → one grid request.
        const gridRequests = trackRequests(page, 'POST', CustomerListPage.GRID_REQUEST);
        await list.fillFilters({ name: fragment });
        await list.searchWithDoubleClick();
        await expect(list.grid.rows.first()).toBeVisible();
        expect(gridRequests, 'a single CustomersData request').toHaveLength(1);

        // Step 2: F5 → empty filters, the before-search message.
        await list.reload();
        await expect(list.nameInput).toHaveValue('');
        await list.grid.expectEmptyMessage(CustomerListPage.BEFORE_SEARCH);
      },
    );

    test(
      '02-CUS-FLT-17: Letter bar filters by first letter',
      { annotation: { type: 'tc', description: '02-CUS-FLT-17' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: Search, first letter L of the first row's Last Name, click L → every display name starts with L;
        // L is highlighted in both bars.
        await list.search();
        const total = await list.grid.total();
        const letter = (await list.firstValue('Last Name')).charAt(0).toUpperCase();
        expect(letter, 'first letter of a Last Name').toMatch(/^[A-Z]$/);
        await list.selectLetter(letter);
        const names = await list.displayNames();
        expect(names.length, 'rows for the letter').toBeGreaterThan(0);
        for (const name of names) {
          expect(name.toUpperCase(), 'display name (Company, else Last Name)').toMatch(
            new RegExp(`^${letter}`),
          );
        }
        await list.letterBar.expectSelected(letter);
        await list.bottomLetterBar.expectSelected(letter);

        // Step 2: All → the unfiltered list.
        await list.selectLetter('All');
        expect(await list.grid.total(), 'unfiltered total').toBe(total);
      },
    );

    test(
      '02-CUS-FLT-18: Name Search Options switch the matched name fields',
      { annotation: { type: 'tc', description: '02-CUS-FLT-18' } },
      async ({ customerListPage: list }) => {
        test.setTimeout(120_000);
        await list.goto();

        // Step 1: Company Name and Last Name on, First Name off; the filter reads "Company or Last Name".
        expect(await list.isNameSearchOptionOn('Company Name')).toBe(true);
        expect(await list.isNameSearchOptionOn('Last Name')).toBe(true);
        expect(await list.isNameSearchOptionOn('First Name')).toBe(false);
        await expect(list.nameInput).toHaveAccessibleName(NAME_FILTER_LABEL.default);

        // Step 2: a First Name that is not part of any Last Name or Company → no-match message.
        await list.search();
        const candidates = [...new Set(await list.grid.columnValues('First Name'))].filter(
          (value) => value.length >= 3,
        );
        const firstNameOnly = await list.findNameWithoutMatch(candidates);
        expect(firstNameOnly, 'a First Name that matches no Last Name or Company').toBeTruthy();
        const firstName = firstNameOnly ?? '';
        await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);

        // Step 3: First Name on → "Company or First/Last Name"; the customer is returned.
        await list.setNameSearchOption('First Name', true);
        await expect(list.nameInput).toHaveAccessibleName(NAME_FILTER_LABEL.withFirstName);
        await list.searchWith({ name: firstName });
        expect(await list.grid.columnValues('First Name')).toContain(firstName);

        // Step 4: reload → First Name is off again (not persisted).
        await list.reload();
        expect(await list.isNameSearchOptionOn('First Name')).toBe(false);
        await expect(list.nameInput).toHaveAccessibleName(NAME_FILTER_LABEL.default);
      },
    );

    test(
      '02-CUS-FLT-21: Address filter matches Address Line 1 (case-insensitive substring)',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '02-CUS-FLT-21' } },
      async ({ customerListPage: list, customerEditPage: form }) => {
        test.setTimeout(300_000);
        const { id, account } = newQaCustomer();
        const street = qaStreet(id);

        // Setup: ONE QA-AUTO customer with a Billing address, created through the Add form (Save & Continue).
        await list.goto();
        await list.openAddForm();
        created.add(account);
        await form.createCustomer({
          account,
          firstName: QA_NAMES.first,
          lastName: QA_NAMES.last,
          billing: {
            'Address Line 1': street,
            City: QA_CONTACT.city,
            State: QA_CONTACT.state,
            Zip: QA_CONTACT.zip,
          },
        });
        await list.goto();

        // Step 1: Status Both + `qa-auto <id> test` (lower case) → exactly the QA-AUTO customer.
        await list.searchWith({ status: 'Both', address: `qa-auto ${id} test` });
        await expect(list.grid.rows).toHaveCount(1);
        expect(await list.grid.columnValues('Account #')).toEqual([account]);

        // Step 2: Reset, Status Both + the street in upper case → the same single customer.
        await list.reset();
        await list.searchWith({ status: 'Both', address: street.toUpperCase() });
        await expect(list.grid.rows).toHaveCount(1);
        expect(await list.grid.columnValues('Account #')).toEqual([account]);

        // Steps 3-4: Reset, Status Both + the City, then the Zip → the no-match message (only Address Line 1 is
        // searched). These run after searches with rows (a first 0-row search keeps the before-search text, CUS-D8).
        for (const address of [QA_CONTACT.city, QA_CONTACT.zip]) {
          await list.reset();
          await list.searchWith({ status: 'Both', address });
          await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);
        }

        // Step 5: teardown → Active off, Save & Continue, toast; the customer is Inactive.
        expect(await list.deactivateCustomer(account)).toBe('deactivated');
        created.settled(account);
      },
    );

    test(
      '02-CUS-FLT-22: Email filter is a case-insensitive substring',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '02-CUS-FLT-22' } },
      async ({ customerListPage: list, customerEditPage: form }) => {
        test.setTimeout(300_000);
        const { id, account } = newQaCustomer();
        const email = qaEmail(id);

        // Setup: ONE QA-AUTO customer with a Billing Email, created through the Add form (Save & Continue).
        await list.goto();
        await list.openAddForm();
        created.add(account);
        await form.createCustomer({
          account,
          firstName: QA_NAMES.first,
          lastName: QA_NAMES.last,
          billing: { Email: email },
        });
        await list.goto();

        // Step 1: Status Both + the e-mail in upper case → exactly the QA-AUTO customer.
        await list.searchWith({ status: 'Both', email: email.toUpperCase() });
        await expect(list.grid.rows).toHaveCount(1);
        expect(await list.grid.columnValues('Account #')).toEqual([account]);

        // Step 2: Reset, Status Both + the local-part fragment `qa-auto-<id>` → the same single customer.
        await list.reset();
        await list.searchWith({ status: 'Both', email: `qa-auto-${id}` });
        await expect(list.grid.rows).toHaveCount(1);
        expect(await list.grid.columnValues('Account #')).toEqual([account]);

        // Step 3: Reset, Status Both + the domain fragment `example.com` → the customer is among the returned rows
        // (earlier QA-AUTO customers share the domain, so the result may span several pages).
        await list.reset();
        await list.searchWith({ status: 'Both', email: 'example.com' });
        expect(await list.findAccountInPages(account), 'customer among the rows').toBe(true);

        // Step 4: Reset, Status Both + a different e-mail → the no-match message.
        await list.reset();
        await list.searchWith({ status: 'Both', email: `qa-auto-zz${id}@example.com` });
        await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);

        // Step 5: teardown → Active off, Save & Continue, toast; the customer is Inactive.
        expect(await list.deactivateCustomer(account)).toBe('deactivated');
        created.settled(account);
      },
    );
  });

  test.describe('Master Retailer (Distribu-HQ)', () => {
    test.use(useRole('master_retailer'));

    test(
      '02-CUS-FLT-02: Filter panel at Distribu-HQ',
      { annotation: { type: 'tc', description: '02-CUS-FLT-02' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: the eight CWC filters plus State (All, AK … WY) and Created At Location (codes).
        for (const [name, control] of Object.entries({
          'Account #': list.accountInput,
          'Company or …': list.nameInput,
          'Phone Number': list.phoneInput,
          Email: list.emailInput,
          'Customer Since': list.customerSinceInput,
          Address: list.addressInput,
          Status: list.statusSelect,
          'Price Level': list.priceLevelSelect,
          State: list.stateSelect,
          'Created At Location': list.createdAtLocationSelect,
        })) {
          await expect(control, name).toBeVisible();
        }
        const states = await list.optionLabels(list.stateSelect);
        expect(states[0], 'first State option').toBe('All');
        expect(states).toContain('AK');
        expect(states.at(-1), 'last State option').toBe('WY');
        // The location codes are loaded after the page renders (the select first holds only "Select Location").
        await expect
          .poll(() => list.optionLabels(list.createdAtLocationSelect), {
            message: 'Created At Location options loaded',
            timeout: 30_000,
          })
          .toEqual([...CREATED_AT_LOCATION_OPTIONS]);
      },
    );

    test(
      '02-CUS-FLT-08: Filter by Created At Location at Distribu-HQ',
      { annotation: { type: 'tc', description: '02-CUS-FLT-08' } },
      async ({ customerListPage: list }) => {
        await list.goto();
        await list.search();
        const unfiltered = await list.grid.total();
        await list.showColumnWithoutSaving(SHOW_TOGGLES.location);

        // Step 1: each location → only its customers; the three totals add up to the unfiltered total.
        let sum = 0;
        for (const code of LOCATION_CODES) {
          await list.searchWith({ createdAtLocation: code });
          const total = await list.grid.total();
          expect(total, `${code} has customers`).toBeGreaterThan(0);
          for (const value of await list.grid.columnValues(OPTIONAL_COLUMNS.location)) {
            expect(value, `Created At Location of a ${code} row`).toBe(code);
          }
          sum += total;
        }
        expect(sum, 'dishq + dismn + diswh = unfiltered total').toBe(unfiltered);
      },
    );

    test(
      '02-CUS-FLT-20: Filter by State at Distribu-HQ',
      {
        annotation: [
          { type: 'tc', description: '02-CUS-FLT-20' },
          {
            type: 'issue',
            description:
              'BUG-011 (suspected CUS-D2): the State select has no accessible name and shares id="price-level-filter" with Price Level; the test finds it by its options. The filter itself works (TX → rows, MD → no match)',
          },
        ],
      },
      async ({ customerListPage: list }) => {
        await list.goto();
        await list.search();
        const unfiltered = await list.grid.total();

        // Step 1: State = TX → rows, all in Texas, fewer than the unfiltered total.
        await list.searchWith({ state: STATE.withCustomers });
        const texas = await list.grid.total();
        expect(texas, 'TX customers').toBeGreaterThan(0);
        expect(texas, 'fewer than the unfiltered total').toBeLessThan(unfiltered);
        await list.showColumnWithoutSaving(SHOW_TOGGLES.state);
        for (const value of await list.grid.columnValues(OPTIONAL_COLUMNS.state)) {
          expect(value, 'State of a returned row').toBe(STATE.withCustomers);
        }

        // Step 2: Reset, State = MD → the no-match message.
        await list.reset();
        await list.searchWith({ state: STATE.withoutCustomers });
        await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);
      },
    );
  });

  test.describe('Sub Retailer 1 (Evolve)', () => {
    test.use(useRole('sub_retailer_1'));

    test(
      '02-CUS-FLT-19: Filter panel at Evolve',
      { annotation: { type: 'tc', description: '02-CUS-FLT-19' } },
      async ({ customerListPage: list }) => {
        await list.goto();

        // Step 1: seven filters present; no Account #, Customer Since or State.
        for (const [name, control] of Object.entries({
          'Company or …': list.nameInput,
          'Phone Number': list.phoneInput,
          Email: list.emailInput,
          Address: list.addressInput,
          Status: list.statusSelect,
          'Price Level': list.priceLevelSelect,
          'Created At Location': list.createdAtLocationSelect,
        })) {
          await expect(control, name).toBeVisible();
        }
        await expect(list.accountInput, 'no Account # filter').toHaveCount(0);
        await expect(list.customerSinceInput, 'no Customer Since filter').toHaveCount(0);
        await expect(list.stateSelect, 'no State filter').toHaveCount(0);
      },
    );
  });
});
