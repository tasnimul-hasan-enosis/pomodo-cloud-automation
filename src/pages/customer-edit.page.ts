import { expect, type Locator, type Page, type Route } from '@playwright/test';
import { BasePage } from './base.page';

/** The two fields of the `SaveCustomer` JSON that are read (the rest, incl. user records, is ignored). */
interface SaveBody {
  Success?: boolean;
  Messages?: string[];
}

/** Textboxes of the Billing / Shipping Contact Information groups (same names in both groups). */
export type ContactField =
  | 'Attention'
  | 'Address Line 1'
  | 'Address Line 2'
  | 'City'
  | 'State'
  | 'Zip'
  | 'Phone'
  | 'Fax'
  | 'Email';

/** Values typed into the Details tab; an omitted key leaves that field as it is. */
export interface CustomerDetails {
  account?: string;
  company?: string;
  firstName?: string;
  lastName?: string;
  billing?: Partial<Record<ContactField, string>>;
}

/** Outcome of `POST /Customers/SaveCustomer` (`{ Success, Messages }`); only these two fields are read. */
export interface SaveResult {
  /** false when no save request was sent at all (client-side validation). */
  sent: boolean;
  /** Server verdict; null when no request was sent. */
  success: boolean | null;
  messages: string[];
}

/**
 * Customers → Add/Edit Customer (`/Customers/Edit/0?customerType=1` for a new customer, `/Customers/Edit/<id>` for a
 * record). Creates and edits only `QA-AUTO-` customers (user-approved CRUD pass 2026-12-14); there is no Delete, so
 * cleanup is the Active toggle (`deactivate()`).
 *
 * Timing (customers.locators.md → "CRUD exploration 2026-12-14"):
 * - the contact groups render their textboxes 3–7 s after the Account Details group (`waitForFormReady()`);
 * - on a record, the saved values arrive 1.4–4 s after the textboxes and overwrite earlier typing, so wait for a known
 *   value (`waitForValue()`) before editing;
 * - `SaveCustomer` took 15 s for the first create; saves wait up to 60 s.
 *
 * Save & Continue / Save / Cancel are `<a>` elements without href (no role, OBS-036).
 */
export class CustomerEditPage extends BasePage {
  static readonly TITLE = 'Add/Edit Customer';
  /** Route of an existing customer record. */
  static readonly RECORD_PATH = /\/Customers\/Edit\/(\d+)$/;
  static readonly SAVE_REQUEST = '/Customers/SaveCustomer';
  static readonly SAVE_TIMEOUT = 60_000;
  static readonly MESSAGES = {
    updated: 'Successfully updated customer.',
    accountRequired: 'Account number is required.',
    nameRequired: 'You must enter at least company name or customer first/last name.',
    accountNotUnique: 'Account numbers must be unique.',
  } as const;
  /** Toggle classes of the Active button (no aria-pressed; customers.locators.md → "Active toggle"). */
  static readonly TOGGLE_ON = /\btoggle-active\b/;
  static readonly TOGGLE_OFF = /\btoggle-inactive\b/;

  readonly path = '/Customers/Edit/0?customerType=1';

  readonly detailsTab: Locator;
  readonly accountDetailsGroup: Locator;
  readonly billingContactGroup: Locator;
  readonly shippingContactGroup: Locator;
  /** "Account Number*" on the Add form; "Account Number*   " (locked, with icons) on a record. */
  readonly accountNumberInput: Locator;
  readonly companyNameInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly activeToggle: Locator;
  /** h2 "Customer: <Company, else First Last> (<Account #>)" of a saved record. */
  readonly recordHeading: Locator;
  readonly saveAndContinueAction: Locator;
  readonly saveAction: Locator;
  readonly cancelAction: Locator;
  /** Any visible Delete button or link (none exists, Q-CUS-002). */
  readonly deleteControls: Locator;

  constructor(page: Page) {
    super(page);
    this.detailsTab = page.getByRole('tab', { name: 'Details' });
    this.accountDetailsGroup = page.getByRole('group', { name: 'Account Details' });
    this.billingContactGroup = page.getByRole('group', { name: 'Billing Contact Information' });
    this.shippingContactGroup = page.getByRole('group', { name: 'Shipping Contact Information' });
    this.accountNumberInput = page.getByRole('textbox', { name: /^Account Number\*/ });
    this.companyNameInput = page.getByRole('textbox', { name: 'Company Name', exact: true });
    this.firstNameInput = page.getByRole('textbox', { name: 'First Name*', exact: true });
    this.lastNameInput = page.getByRole('textbox', { name: 'Last Name*', exact: true });
    this.activeToggle = this.accountDetailsGroup.getByRole('button', { name: /Active$/ });
    this.recordHeading = page.getByRole('heading', { name: /^Customer: /, level: 2 });
    // CSS `a` step justified: Save & Continue / Save are `<a>` without href, so they have no role, and
    // `getByText(…, { exact: true })` also matches the `<b>Save</b>` hint text (customers.locators.md →
    // "CRUD exploration 2026-12-14" → Add form). Scoped to the visible Details tab panel.
    // eslint-disable-next-line playwright/no-raw-locators
    const actions = page.getByRole('tabpanel').locator('a');
    this.saveAndContinueAction = actions.filter({ hasText: /^Save & Continue$/ });
    this.saveAction = actions.filter({ hasText: /^Save$/ });
    // Scoped to the Details tab panel: the page also renders six hidden modals with their own "Cancel"
    // (customers.locators.md → "Add / Edit Customer", triage RUN-20261214T072956).
    this.cancelAction = page.getByRole('tabpanel').getByText('Cancel', { exact: true });
    this.deleteControls = page
      .getByRole('button', { name: /delete/i })
      .or(page.getByRole('link', { name: /delete/i }));
  }

  /** Whether a URL is the new-customer form `/Customers/Edit/0?customerType=1`. */
  static isAddForm(url: URL): boolean {
    return url.pathname === '/Customers/Edit/0' && url.searchParams.get('customerType') === '1';
  }

  /**
   * The page has no heading: the document title is the landmark (the server needs ≈4 s for it). The form then loads
   * its data behind the global `.ajax-loader` overlay, which intercepts clicks on Cancel until it is hidden (10 s+
   * under parallel load, triage RUN-20261214T072956), so wait until the page is idle.
   */
  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(CustomerEditPage.TITLE, { timeout: 30_000 });
    await this.waitForIdle();
  }

  /** Waits until the contact groups have rendered their textboxes (they appear seconds after Account Details). */
  async waitForFormReady(): Promise<void> {
    await this.expectLoaded();
    await expect(this.billingField('Address Line 1')).toBeVisible({ timeout: 30_000 });
    await this.waitForIdle();
  }

  /** Opens a record by its id or by the href of its Account # link (`/Customers/Edit/<id>`). */
  async openRecord(idOrHref: number | string): Promise<void> {
    const target = typeof idOrHref === 'number' ? `/Customers/Edit/${idOrHref}` : idOrHref;
    await this.page.goto(target);
    await this.waitForFormReady();
  }

  /** Opens an ID that has no record and waits until its (failing) data request has been answered. */
  async openUnknownRecord(id: number): Promise<void> {
    const answer = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname === `/Customers/GetCustomer/${id}`,
      { timeout: 60_000 },
    );
    await this.page.goto(`/Customers/Edit/${id}`);
    await (await answer).finished();
    await this.waitForFormReady();
  }

  /** Reloads the record and waits for the form again (the values still arrive later: `waitForValue()`). */
  override async reload(): Promise<void> {
    await this.page.reload();
    await this.waitForFormReady();
  }

  /** Waits until a field shows its saved value; edits typed before that are overwritten by the late data load. */
  async waitForValue(field: Locator, value: string): Promise<void> {
    await expect(field, 'record values loaded').toHaveValue(value, { timeout: 30_000 });
  }

  /** Waits until the record heading names the account, i.e. the record data has been loaded. */
  async waitForRecord(account: string): Promise<void> {
    await expect(this.recordHeading).toContainText(`(${account})`, { timeout: 30_000 });
    await this.waitForIdle();
  }

  /** Id of the record shown (`/Customers/Edit/<id>`); null on the Add form. */
  recordId(): number | null {
    const match = CustomerEditPage.RECORD_PATH.exec(new URL(this.page.url()).pathname);
    return match ? Number(match[1]) : null;
  }

  /** Textbox of the Billing Contact Information group (names repeat in the Shipping group). */
  billingField(field: ContactField): Locator {
    return this.billingContactGroup.getByRole('textbox', { name: field, exact: true });
  }

  /** Toast with this text (toastr `#toast-container[role=alert]`). */
  toastMessage(text: string): Locator {
    return this.page.getByRole('alert').getByText(text, { exact: true });
  }

  get updatedToast(): Locator {
    return this.toastMessage(CustomerEditPage.MESSAGES.updated);
  }

  /** Fills the given Details fields; omitted ones keep their value. */
  async fillDetails(details: CustomerDetails): Promise<void> {
    if (details.account !== undefined) await this.accountNumberInput.fill(details.account);
    if (details.company !== undefined) await this.companyNameInput.fill(details.company);
    if (details.firstName !== undefined) await this.firstNameInput.fill(details.firstName);
    if (details.lastName !== undefined) await this.lastNameInput.fill(details.lastName);
    for (const [field, value] of Object.entries(details.billing ?? {})) {
      await this.billingField(field as ContactField).fill(value);
    }
  }

  /** Types text key by key, so `maxlength` truncates it like a user's typing (04-CUS-ADD-09). */
  async typeInto(field: Locator, text: string): Promise<void> {
    await field.clear();
    await field.pressSequentially(text);
  }

  /** Clicks Save & Continue and waits for `SaveCustomer` (a new customer then moves to `/Customers/Edit/<id>`). */
  async saveAndContinue(): Promise<SaveResult> {
    return this.submit(this.saveAndContinueAction, true);
  }

  /** Clicks Save and waits for `SaveCustomer` (a successful save returns to the Customer List). */
  async save(): Promise<SaveResult> {
    return this.submit(this.saveAction, true);
  }

  /**
   * Clicks Save & Continue without assuming that a save request is sent (a client-side validation would block it).
   * Used by the tests of suspected defects CUS-D6 / CUS-D7, whose expected behaviour may be either.
   */
  async trySaveAndContinue(): Promise<SaveResult> {
    return this.submit(this.saveAndContinueAction, false);
  }

  /**
   * Clicks a save action and returns the `SaveCustomer` verdict.
   *
   * The body is captured with `page.route` + `route.fetch()` before the page receives it: Save (→ Customer List) and
   * Save & Continue on a new customer (→ `/Customers/Edit/<id>`) navigate as soon as the response arrives, after which
   * `response.json()` fails with "Response body is not available for a response that was navigated away from"
   * (triage RUN-20261214T103401). The response is passed on unchanged with `route.fulfill({ response })`.
   */
  private async submit(action: Locator, requestRequired: boolean): Promise<SaveResult> {
    await this.waitForIdle();
    const isSave = (url: URL): boolean => url.pathname === CustomerEditPage.SAVE_REQUEST;
    let resolveBody: (body: SaveBody) => void = () => undefined;
    let rejectBody: (error: unknown) => void = () => undefined;
    const body = new Promise<SaveBody>((resolve, reject) => {
      resolveBody = resolve;
      rejectBody = reject;
    });
    body.catch(() => undefined); // handled below; avoids an unhandled rejection when no request is sent
    const handler = async (route: Route): Promise<void> => {
      if (route.request().method() !== 'POST') {
        await route.fallback();
        return;
      }
      try {
        const response = await route.fetch({ timeout: CustomerEditPage.SAVE_TIMEOUT });
        resolveBody((await response.json().catch(() => ({}))) as SaveBody);
        await route.fulfill({ response });
      } catch (error) {
        rejectBody(error);
        await route.abort().catch(() => undefined);
      }
    };
    await this.page.route(isSave, handler);
    try {
      const request = this.page
        .waitForRequest((r) => r.method() === 'POST' && isSave(new URL(r.url())), {
          timeout: requestRequired ? CustomerEditPage.SAVE_TIMEOUT : 10_000,
        })
        .catch((error: unknown) => {
          if (requestRequired) throw error;
          return null;
        });
      await action.click();
      const sent = await request;
      if (!sent) return { sent: false, success: null, messages: [] };
      const result = await body;
      await this.waitForIdle(CustomerEditPage.SAVE_TIMEOUT);
      return { sent: true, success: result.Success ?? null, messages: result.Messages ?? [] };
    } finally {
      await this.page.unroute(isSave, handler);
    }
  }

  /**
   * Fills a new-customer form and saves it with Save & Continue; resolves on `/Customers/Edit/<newId>` and returns the
   * new id. The form must be open (`openAddForm()` on the list, or `goto()`).
   */
  async createCustomer(details: CustomerDetails): Promise<number> {
    await this.waitForFormReady();
    await this.fillDetails(details);
    const result = await this.saveAndContinue();
    expect(result.success, `SaveCustomer: ${result.messages.join(' ')}`).toBe(true);
    await expect(this.page).toHaveURL((url) => CustomerEditPage.RECORD_PATH.test(url.pathname), {
      timeout: CustomerEditPage.SAVE_TIMEOUT,
    });
    await this.waitForFormReady();
    const id = this.recordId();
    if (id === null) throw new Error(`No record id in ${this.page.url()}`);
    return id;
  }

  /** Whether the Active toggle is on (state only in the class). */
  async isActive(): Promise<boolean> {
    const classes = (await this.activeToggle.getAttribute('class')) ?? '';
    return CustomerEditPage.TOGGLE_ON.test(classes);
  }

  /** Switches Active on or off (no confirmation dialog; takes effect only after a save). */
  async setActive(on: boolean): Promise<void> {
    if ((await this.isActive()) !== on) await this.activeToggle.click();
    await expect(this.activeToggle).toHaveClass(
      on ? CustomerEditPage.TOGGLE_ON : CustomerEditPage.TOGGLE_OFF,
    );
  }

  /** Cleanup by deactivation: Active off + Save & Continue → "Successfully updated customer.". */
  async deactivate(): Promise<void> {
    await this.setActive(false);
    const result = await this.saveAndContinue();
    expect(result.success, `SaveCustomer: ${result.messages.join(' ')}`).toBe(true);
    await expect(this.updatedToast.first()).toBeVisible({ timeout: 30_000 });
  }

  /** Cancel returns to the Customer List without a prompt; nothing is saved. */
  async cancel(): Promise<void> {
    await this.waitForIdle();
    await this.cancelAction.click();
    await expect(this.page).toHaveURL(/\/Customers\/CustomerList$/, { timeout: 30_000 });
  }

  /** Width of the record heading's content vs its box (clipped when scrollWidth > clientWidth, 01-CUS-LST-15). */
  async headingOverflow(): Promise<{ scrollWidth: number; clientWidth: number }> {
    return this.recordHeading.evaluate((element) => ({
      scrollWidth: element.scrollWidth,
      clientWidth: element.clientWidth,
    }));
  }
}
