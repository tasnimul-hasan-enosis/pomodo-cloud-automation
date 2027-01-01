import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { CustomerEditPage } from '../../../src/pages/customer-edit.page';
import { CustomerListPage } from '../../../src/pages/customer-list.page';
import {
  CreatedCustomers,
  FIELD_LIMITS,
  INVALID_EMAIL,
  PHONE_LETTERS,
  QA_CONTACT,
  QA_NAMES,
  filler,
  newQaCustomer,
  qaEmail,
  todayUsDates,
} from './customers.data';
import { CreatedHqCustomers } from '../orders/orders.data';

/**
 * qa/test-cases/customers.test-cases.md — Group 04 - Add customer (Tech User, Cake & Wedding Cottage, QA-safe).
 * Automated here: 04-CUS-ADD-01 … -11, and -12 at Distribu-HQ (second describe, own cleanup by record ID).
 *
 * Data (user-approved CRUD pass 2026-12-14): every test that saves creates exactly ONE `QA-AUTO-<6 digits>` customer
 * through the Add form with its own random id, so the tests never share a record. Customers cannot be deleted: the TC
 * cleanup step deactivates the record, and `afterEach` deactivates (and verifies Inactive) every registered account the
 * test did not settle, also when an assertion failed. The creating tests are tagged `@writes-cwc`, the Distribu-HQ one `@houston-mutation` (serial-state phase):
 * each create + deactivate changes the CWC Active / Both totals that parallel read-only tests compare (02-CUS-FLT-06,
 * -07, -09, -14, -17, 01-CUS-LST-11). 04-CUS-ADD-01, -03 and -09 save nothing and stay in the parallel phase.
 *
 * Suspected defects asserted as the expected behaviour (no weakened assertions): 04-CUS-ADD-10 (CUS-D6) and
 * -11 (CUS-D7) fail until fixed; 04-CUS-ADD-08 asserts the live server rule (CUS-D5, accepted default Q-CUS-024).
 * Searches that must return 0 rows run after a search that returned rows (suspected CUS-D8 / BUG-010).
 */
test.describe('Group 04 - Add customer', { tag: ['@regression', '@cus'] }, () => {
  test.use(useRole('tech_user'));

  const created = new CreatedCustomers();

  test.afterEach(async ({ customerListPage: list }) => {
    await created.cleanUp(list);
  });

  test(
    '04-CUS-ADD-01: Add opens the new-customer form',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '04-CUS-ADD-01' } },
    async ({ page, customerListPage: list, customerEditPage: form }) => {
      await list.goto();

      // Step 1: Add → /Customers/Edit/0?customerType=1, "Add/Edit Customer", tab Details and the three groups.
      await list.openAddForm();
      await expect(page).toHaveURL((url) => CustomerEditPage.isAddForm(url), { timeout: 30_000 });
      await form.expectLoaded();
      await expect(form.detailsTab).toBeVisible();
      await expect(form.accountDetailsGroup).toBeVisible();
      await expect(form.billingContactGroup).toBeVisible();
      await expect(form.shippingContactGroup).toBeVisible();

      // Step 2: Cancel → the Customer List; nothing is saved.
      await form.cancel();
      await list.expectLoaded();
    },
  );

  test(
    '04-CUS-ADD-02: Create a customer and find it',
    { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-CUS-ADD-02' } },
    async ({ page, customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(300_000);
      const { id, account } = newQaCustomer();
      await list.goto();

      // Step 1: Add, Account Number + First Name QA-AUTO + Last Name <id>, Save → the Customer List with no toast, the
      // grid in its before-search state.
      await list.openAddForm();
      await form.waitForFormReady();
      await form.fillDetails({ account, firstName: QA_NAMES.firstShort, lastName: id });
      created.add(account);
      const saved = await form.save();
      expect(saved.success, `SaveCustomer: ${saved.messages.join(' ')}`).toBe(true);
      await expect(page).toHaveURL((url) => url.pathname === list.path, {
        timeout: CustomerEditPage.SAVE_TIMEOUT,
      });
      await list.expectLoaded();
      await expect(list.toast.root, 'no toast after Save').toBeHidden();
      await list.grid.expectEmptyMessage(CustomerListPage.BEFORE_SEARCH);

      // Step 2: Account # + Status Both → exactly one row: the Account #, First Name, Last Name, today's Customer Since.
      await list.searchAccount(account, 'Both');
      await expect(list.grid.rows).toHaveCount(1);
      expect(await list.grid.columnValues('Account #')).toEqual([account]);
      expect(await list.grid.columnValues('First Name')).toEqual([QA_NAMES.firstShort]);
      expect(await list.grid.columnValues('Last Name')).toEqual([id]);
      expect(todayUsDates(), 'Customer Since is today').toContain(
        (await list.grid.columnValues('Customer Since'))[0],
      );

      // Step 3: the Account # link opens the record in a new tab; Active off + Save & Continue → toast; on the list tab
      // Status Active → no-match message (after a search with rows), Status Inactive → the row.
      const recordTab = await list.openAccountInNewTab(account);
      const record = new CustomerEditPage(recordTab);
      await record.waitForFormReady();
      await record.waitForRecord(account);
      await record.deactivate();
      await expect(record.updatedToast.first()).toBeVisible();
      await recordTab.close();
      await list.searchAccount(account, 'Active');
      await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);
      await list.searchAccount(account, 'Inactive');
      await expect(list.accountLink(account)).toBeVisible();
      created.settled(account);
    },
  );

  test(
    '04-CUS-ADD-03: Submit the Add form with required fields empty',
    { annotation: { type: 'tc', description: '04-CUS-ADD-03' } },
    async ({ page, customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(240_000);
      const { account } = newQaCustomer();
      await list.goto();

      // Step 1: Save with every field empty → "Account number is required."; still the Add form.
      await list.openAddForm();
      await form.waitForFormReady();
      const empty = await form.save();
      expect(empty.success, 'nothing is saved').toBe(false);
      await expect(form.toastMessage(CustomerEditPage.MESSAGES.accountRequired)).toBeVisible();
      await expect(page).toHaveURL((url) => CustomerEditPage.isAddForm(url));

      // Step 2: Account Number only → "You must enter at least company name or customer first/last name."
      await form.fillDetails({ account });
      created.add(account); // safety net: cleaned up should validation ever let it through
      const noName = await form.save();
      expect(noName.success, 'nothing is saved').toBe(false);
      await expect(form.toastMessage(CustomerEditPage.MESSAGES.nameRequired)).toBeVisible();
      await expect(page).toHaveURL((url) => CustomerEditPage.isAddForm(url));

      // Step 3: Cancel, search the Account # with Status Both → no customer row (only the absence of rows is asserted:
      // a first 0-row search keeps the before-search text, suspected CUS-D8).
      await form.cancel();
      await list.expectLoaded();
      await list.searchAccount(account, 'Both');
      expect(await list.rowCount(), 'no customer was created').toBe(0);
    },
  );

  test(
    '04-CUS-ADD-04: Edit a customer and the change persists',
    { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-CUS-ADD-04' } },
    async ({ page, customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(300_000);
      const { id, account } = newQaCustomer();
      const email = qaEmail(id);
      await list.goto();

      // Step 1: create with Company / First / Last Name, Save & Continue → /Customers/Edit/<newId>, heading.
      await list.openAddForm();
      created.add(account);
      await form.createCustomer({
        account,
        company: QA_NAMES.company,
        firstName: QA_NAMES.first,
        lastName: QA_NAMES.last,
      });
      // useInnerText: the h2 also holds a display:none First/Last Name span (shown only without a company);
      // the rendered text is the heading users see (triage RUN-20261214T103401).
      await expect(form.recordHeading).toHaveText(`Customer: ${QA_NAMES.company} (${account})`, {
        useInnerText: true,
      });
      const recordUrl = page.url();

      // Step 2: after Company Name shows its value, Billing Phone / Email / Address Line 1 + Save & Continue → toast,
      // same URL.
      await form.waitForValue(form.companyNameInput, QA_NAMES.company);
      await form.fillDetails({
        billing: { Phone: QA_CONTACT.phone, Email: email, 'Address Line 1': QA_CONTACT.street },
      });
      await form.saveAndContinue();
      await expect(form.updatedToast.first()).toBeVisible({ timeout: 30_000 });
      await expect(page).toHaveURL(recordUrl);

      // Step 3: reload → the new values are shown.
      await form.reload();
      await form.waitForValue(form.companyNameInput, QA_NAMES.company);
      await expect(form.billingField('Phone')).toHaveValue(QA_CONTACT.phone, { timeout: 30_000 });
      await expect(form.billingField('Email')).toHaveValue(email);
      await expect(form.billingField('Address Line 1')).toHaveValue(QA_CONTACT.street);

      // Step 4: the list row shows Phone Number and Email.
      await list.goto();
      await list.searchAccount(account, 'Both');
      await expect(list.grid.rows).toHaveCount(1);
      expect(await list.grid.columnValues('Phone Number')).toEqual([QA_CONTACT.phone]);
      expect(await list.grid.columnValues('Email')).toEqual([email]);

      // Step 5: cleanup → Active off, Save & Continue, toast; Inactive verified.
      expect(await list.deactivateCustomer(account)).toBe('deactivated');
      created.settled(account);
    },
  );

  test(
    '04-CUS-ADD-05: Cancel discards unsaved edits',
    { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-CUS-ADD-05' } },
    async ({ page, customerListPage: list, customerEditPage: form, dialogs }) => {
      test.setTimeout(300_000);
      const { account } = newQaCustomer();
      await list.goto();

      // Step 1: create with names and Billing Phone, Save & Continue → /Customers/Edit/<newId>.
      await list.openAddForm();
      created.add(account);
      await form.createCustomer({
        account,
        company: QA_NAMES.company,
        firstName: QA_NAMES.first,
        lastName: QA_NAMES.last,
        billing: { Phone: QA_CONTACT.phone },
      });

      // Step 2: change Company Name and Phone, Cancel → the Customer List, no prompt, no SaveCustomer request.
      await form.waitForValue(form.companyNameInput, QA_NAMES.company);
      const saves = trackRequests(page, 'POST', CustomerEditPage.SAVE_REQUEST);
      await form.fillDetails({
        company: QA_NAMES.changedCompany,
        billing: { Phone: QA_CONTACT.changedPhone },
      });
      await form.cancel();
      await list.expectLoaded();
      expect(dialogs, 'no unsaved-changes prompt').toEqual([]);
      expect(saves, 'no SaveCustomer request').toEqual([]);

      // Step 3: open the customer again through its Account # link → the old values (edits discarded).
      await list.searchAccount(account, 'Both');
      const recordTab = await list.openAccountInNewTab(account);
      const record = new CustomerEditPage(recordTab);
      await record.waitForFormReady();
      await expect(record.companyNameInput).toHaveValue(QA_NAMES.company, { timeout: 30_000 });
      await expect(record.billingField('Phone')).toHaveValue(QA_CONTACT.phone, {
        timeout: 30_000,
      });
      await recordTab.close();

      // Step 4: cleanup → Active off, Save & Continue, toast; Inactive verified.
      expect(await list.deactivateCustomer(account)).toBe('deactivated');
      created.settled(account);
    },
  );

  test(
    '04-CUS-ADD-06: Deactivate a customer through the Active toggle',
    { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-CUS-ADD-06' } },
    async ({ customerListPage: list, customerEditPage: form, dialogs }) => {
      test.setTimeout(300_000);
      const { account } = newQaCustomer();
      await list.goto();

      // Step 1: create with First / Last Name, Save & Continue → /Customers/Edit/<newId>.
      await list.openAddForm();
      created.add(account);
      await form.createCustomer({ account, firstName: QA_NAMES.first, lastName: QA_NAMES.last });

      // Step 2: no Delete control anywhere on the page; Active is on.
      await form.waitForValue(form.firstNameInput, QA_NAMES.first);
      await expect(form.deleteControls, 'no Delete control').toHaveCount(0);
      await expect(form.activeToggle).toHaveClass(CustomerEditPage.TOGGLE_ON);

      // Step 3: Active off + Save & Continue → no confirmation dialog, toast "Successfully updated customer.".
      await form.setActive(false);
      await form.saveAndContinue();
      await expect(form.updatedToast.first()).toBeVisible({ timeout: 30_000 });
      expect(dialogs, 'no confirmation dialog').toEqual([]);

      // Step 4: Status Both → the row; Status Active → the no-match message.
      await list.goto();
      await list.searchAccount(account, 'Both');
      await expect(list.accountLink(account)).toBeVisible();
      await list.searchAccount(account, 'Active');
      await list.grid.expectEmptyMessage(CustomerListPage.NO_MATCH);

      // Step 5: Status Inactive → the row.
      await list.searchAccount(account, 'Inactive');
      await expect(list.accountLink(account)).toBeVisible();

      // Step 6: open the customer again → Active is still off.
      await form.openRecord(await list.accountHref(account));
      await form.waitForValue(form.firstNameInput, QA_NAMES.first);
      await expect(form.activeToggle).toHaveClass(CustomerEditPage.TOGGLE_OFF);
      created.settled(account);
    },
  );

  test(
    '04-CUS-ADD-07: Duplicate Account Number is rejected',
    { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '04-CUS-ADD-07' } },
    async ({ page, customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(300_000);
      const { account } = newQaCustomer();
      const details = { account, firstName: QA_NAMES.first, lastName: QA_NAMES.last };
      await list.goto();

      // Step 1: create the customer → /Customers/Edit/<newId>.
      await list.openAddForm();
      created.add(account);
      await form.createCustomer(details);

      // Step 2: Add again with the same values → "Account numbers must be unique."; still the Add form.
      await list.goto();
      await list.openAddForm();
      await form.waitForFormReady();
      await form.fillDetails(details);
      const duplicate = await form.saveAndContinue();
      expect(duplicate.success, 'the duplicate is not saved').toBe(false);
      await expect(form.toastMessage(CustomerEditPage.MESSAGES.accountNotUnique)).toBeVisible();
      await expect(page).toHaveURL((url) => CustomerEditPage.isAddForm(url));

      // Step 3: Cancel, Account # + Status Both → exactly one row.
      await form.cancel();
      await list.expectLoaded();
      await list.searchAccount(account, 'Both');
      await expect(list.grid.rows).toHaveCount(1);

      // Step 4: cleanup → Active off, Save & Continue, toast; Inactive verified.
      expect(await list.deactivateCustomer(account)).toBe('deactivated');
      created.settled(account);
    },
  );

  test(
    '04-CUS-ADD-08: Name rule: company or first/last name is enough',
    {
      tag: ['@writes-cwc'],
      annotation: [
        { type: 'tc', description: '04-CUS-ADD-08' },
        {
          type: 'issue',
          description:
            'Suspected defect CUS-D5 (bug draft pending): First Name* and Last Name* are marked required, but the server rule is "company or first/last name". This TC asserts the live server rule (accepted default Q-CUS-024), not the markers',
        },
      ],
    },
    async ({ page, customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(300_000);
      const { account } = newQaCustomer();
      await list.goto();

      // Step 1: Account Number only + Save & Continue → name-rule toast; nothing saved, still the Add form.
      await list.openAddForm();
      await form.waitForFormReady();
      await form.fillDetails({ account });
      created.add(account);
      const noName = await form.saveAndContinue();
      expect(noName.success, 'nothing is saved').toBe(false);
      await expect(form.toastMessage(CustomerEditPage.MESSAGES.nameRequired)).toBeVisible();
      await expect(page).toHaveURL((url) => CustomerEditPage.isAddForm(url));

      // Step 2: + First Name only → saved: /Customers/Edit/<newId>, heading "Customer: QA-AUTO-F (<account>)".
      await form.fillDetails({ firstName: QA_NAMES.first });
      const saved = await form.saveAndContinue();
      expect(saved.success, `SaveCustomer: ${saved.messages.join(' ')}`).toBe(true);
      await expect(page).toHaveURL((url) => CustomerEditPage.RECORD_PATH.test(url.pathname), {
        timeout: CustomerEditPage.SAVE_TIMEOUT,
      });
      await form.waitForFormReady();
      await expect(form.recordHeading).toHaveText(`Customer: ${QA_NAMES.first} (${account})`, {
        timeout: 30_000,
        useInnerText: true, // rendered heading text (hidden name/company spans excluded), as in 04-CUS-ADD-04
      });

      // Step 3: the list row has First Name QA-AUTO-F and an empty Last Name.
      await list.goto();
      await list.searchAccount(account, 'Both');
      await expect(list.grid.rows).toHaveCount(1);
      expect(await list.grid.columnValues('First Name')).toEqual([QA_NAMES.first]);
      expect(await list.grid.columnValues('Last Name')).toEqual(['']);

      // Step 4: cleanup → Active off, Save & Continue, toast; Inactive verified.
      expect(await list.deactivateCustomer(account)).toBe('deactivated');
      created.settled(account);
    },
  );

  test(
    '04-CUS-ADD-09: Field length limits of the Add form',
    { annotation: { type: 'tc', description: '04-CUS-ADD-09' } },
    async ({ page, customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(180_000);
      await list.goto();
      const saves = trackRequests(page, 'POST', CustomerEditPage.SAVE_REQUEST);

      // Step 1: 15 characters into Account Number* → 14 kept.
      await list.openAddForm();
      await form.waitForFormReady();
      const account = `${newQaCustomer().account}9`;
      await form.typeInto(form.accountNumberInput, account);
      await expect(form.accountNumberInput).toHaveValue(account.slice(0, FIELD_LIMITS.account));

      // Step 2: 101 characters into Company / First / Last Name → 100 kept each.
      const longName = filler(FIELD_LIMITS.name + 1);
      for (const field of [form.companyNameInput, form.firstNameInput, form.lastNameInput]) {
        await form.typeInto(field, longName);
        await expect(field).toHaveValue(longName.slice(0, FIELD_LIMITS.name));
      }

      // Step 3: Billing State 3 characters → 2; Zip 11 → 10.
      await form.typeInto(form.billingField('State'), filler(FIELD_LIMITS.state + 1));
      await expect(form.billingField('State')).toHaveValue(filler(FIELD_LIMITS.state));
      await form.typeInto(form.billingField('Zip'), filler(FIELD_LIMITS.zip + 1, '1'));
      await expect(form.billingField('Zip')).toHaveValue(filler(FIELD_LIMITS.zip, '1'));

      // Step 4: Billing Phone / Fax / Email 129 characters → 128 each.
      for (const [field, char] of [
        ['Phone', '1'],
        ['Fax', '1'],
        ['Email', 'a'],
      ] as const) {
        await form.typeInto(form.billingField(field), filler(FIELD_LIMITS.contact + 1, char));
        await expect(form.billingField(field), field).toHaveValue(
          filler(FIELD_LIMITS.contact, char),
        );
      }

      // Step 5: Cancel → the Customer List; nothing saved.
      await form.cancel();
      await list.expectLoaded();
      expect(saves, 'no SaveCustomer request').toEqual([]);
    },
  );

  test(
    '04-CUS-ADD-10: Invalid e-mail is rejected',
    {
      tag: ['@writes-cwc'],
      annotation: [
        { type: 'tc', description: '04-CUS-ADD-10' },
        {
          type: 'issue',
          description:
            'BUG-013 (suspected CUS-D6, S3): "not-an-email" is accepted and saved (no browser or server e-mail validation). This TC asserts the expected rejection and fails until the defect is fixed',
        },
      ],
    },
    async ({ customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(300_000);
      const { account } = newQaCustomer();
      await list.goto();

      // Step 1: create with First / Last Name → /Customers/Edit/<newId>.
      await list.openAddForm();
      created.add(account);
      await form.createCustomer({ account, firstName: QA_NAMES.first, lastName: QA_NAMES.last });

      // Step 2: Billing Email "not-an-email" + Save & Continue → rejected with a validation message; no success toast.
      await form.waitForValue(form.firstNameInput, QA_NAMES.first);
      await form.fillDetails({ billing: { Email: INVALID_EMAIL } });
      const result = await form.trySaveAndContinue();
      expect(result.success, 'the invalid e-mail must not be saved').not.toBe(true);
      expect(
        result.sent && result.messages.length === 0,
        'a rejected save must carry a validation message',
      ).toBe(false);
      await expect(form.updatedToast).toHaveCount(0);

      // Step 3: reload → Email does not contain "not-an-email".
      await form.reload();
      await form.waitForValue(form.firstNameInput, QA_NAMES.first);
      await expect(form.billingField('Email')).not.toHaveValue(INVALID_EMAIL);

      // Step 4: cleanup → Active off, Save & Continue, toast; Inactive verified.
      expect(await list.deactivateCustomer(account)).toBe('deactivated');
      created.settled(account);
    },
  );

  test(
    '04-CUS-ADD-11: Letters in Phone are rejected',
    {
      tag: ['@writes-cwc'],
      annotation: [
        { type: 'tc', description: '04-CUS-ADD-11' },
        {
          type: 'issue',
          description:
            'BUG-014 (suspected CUS-D7, S4): "abcxyz" is typed into Phone without a mask and saved. This TC asserts the expected rejection and fails until the defect is fixed',
        },
      ],
    },
    async ({ customerListPage: list, customerEditPage: form }) => {
      test.setTimeout(300_000);
      const { account } = newQaCustomer();
      await list.goto();

      // Step 1: create with First / Last Name → /Customers/Edit/<newId>.
      await list.openAddForm();
      created.add(account);
      await form.createCustomer({ account, firstName: QA_NAMES.first, lastName: QA_NAMES.last });

      // Step 2: Billing Phone "abcxyz" + Save & Continue → the letters are not accepted: either the field drops them or
      // the save is rejected; no success toast confirms them.
      await form.waitForValue(form.firstNameInput, QA_NAMES.first);
      const phone = form.billingField('Phone');
      await form.typeInto(phone, PHONE_LETTERS);
      const kept = (await phone.inputValue()).includes(PHONE_LETTERS);
      const result = await form.trySaveAndContinue();
      expect(
        kept && result.success === true,
        `Phone kept "${PHONE_LETTERS}" and the server saved it`,
      ).toBe(false);

      // Step 3: reload → Phone does not contain "abcxyz".
      await form.reload();
      await form.waitForValue(form.firstNameInput, QA_NAMES.first);
      await expect(phone).not.toHaveValue(new RegExp(PHONE_LETTERS));

      // Step 4: cleanup → Active off, Save & Continue, toast; Inactive verified.
      expect(await list.deactivateCustomer(account)).toBe('deactivated');
      created.settled(account);
    },
  );
});

test.describe('Group 04 - Add customer (Distribu-HQ)', { tag: ['@regression', '@cus'] }, () => {
  test.use(useRole('master_retailer'));

  const created = new CreatedHqCustomers();

  test.afterEach(async ({ customerEditPage: form }) => {
    await created.cleanUp(form);
  });

  test(
    '04-CUS-ADD-12: Markup characters in Company Name are rejected, quotes and ampersand accepted',
    { tag: ['@houston-mutation'], annotation: { type: 'tc', description: '04-CUS-ADD-12' } },
    async ({ page, customerEditPage: form }) => {
      test.setTimeout(300_000);
      const { id: runId, account } = newQaCustomer();
      await form.goto();
      await form.waitForFormReady();

      // Step 1: "<" in Company Name + Save & Continue → "Input is not valid", still the Add form.
      await form.fillDetails({ account, company: `QA-AUTO-X <b ${runId}` });
      created.expectAccount(account);
      const refused = await form.trySaveAndContinue();
      await created.recordOutcome(account, refused, form);
      expect(refused.success, 'the name with "<" must not be saved').not.toBe(true);
      await expect(form.refusedInputToast).toBeVisible();
      await expect(page).toHaveURL((url) => CustomerEditPage.isAddForm(url));

      // Step 2: quotes, apostrophe and "&" → saved. The same Account Number is accepted, and account numbers are
      // unique (CustomerEditPage.MESSAGES.accountNotUnique), so step 1 created nothing.
      const name = `QA-AUTO-X ${runId} O'Brien & "Sons"`;
      created.expectAccount(account);
      created.created(account, await form.createCustomer({ account, company: name }));

      // The name is shown unchanged, also after a reload.
      await form.reload();
      await form.waitForRecord(account);
      await expect(form.companyNameInput).toHaveValue(name);
      await expect(form.recordHeading).toHaveText(`Customer: ${name} (${account})`, {
        useInnerText: true,
      });
    },
  );
});
