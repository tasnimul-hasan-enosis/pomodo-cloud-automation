import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Any retailer route opened by typing its URL, to check the in-page denial the app renders instead of
 * the module (e.g. `/Configuration/TechUserOptions` for a non-tech user, `/Inventory/PriceCheck` for HQ).
 * Locators: qa/exploration/retailer-module-pages.locators.md → "Denied routes".
 */
export class RestrictedRoutePage extends BasePage {
  static readonly NOT_VALID_FOR_USER = 'This option is not valid for current user.';
  static readonly NOT_VALID_FOR_HQ = 'This option is not valid for HQ';
  /** ASP.NET yellow screen of death title (login.locators.md → unknown route). */
  static readonly SERVER_ERROR = /Server Error in '\/' Application/;
  static readonly RESOURCE_NOT_FOUND = 'The resource cannot be found.';
  /** Module page of a module the company has not activated (inventory.locators.md → "Sub-modules not enabled"). */
  static readonly NOT_ACTIVATED = 'This module is not activated. Please call for more details!';

  readonly path: string;

  readonly notValidForUser: Locator;
  readonly notValidForHq: Locator;
  /** Inputs of a working module page — absent when only the denial renders. */
  readonly formControls: Locator;
  readonly serverErrorText: Locator;
  readonly notActivatedText: Locator;
  /** Data grids of a working module page — absent when only the denial renders. */
  readonly tables: Locator;
  /** Exception name of an unhandled ASP.NET error page (02-HOME-NAV-23, BUG-DRAFT-022). */
  readonly exceptionDetailsText: Locator;
  /** Internal class names leaked by a detailed error page (02-HOME-NAV-22, BUG-DRAFT-023). */
  readonly internalNamesText: Locator;
  /** Default ASP.NET 404 page heading (login.locators.md → unknown route, OBS-002). */
  readonly resourceNotFoundHeading: Locator;

  constructor(page: Page, path: string) {
    super(page);
    this.path = path;
    this.notValidForUser = page.getByRole('heading', {
      name: RestrictedRoutePage.NOT_VALID_FOR_USER,
      level: 2,
    });
    this.notValidForHq = page.getByRole('heading', {
      name: RestrictedRoutePage.NOT_VALID_FOR_HQ,
      level: 2,
    });
    this.formControls = page
      .getByRole('textbox')
      .or(page.getByRole('combobox'))
      .or(page.getByRole('spinbutton'));
    this.serverErrorText = page.getByText(RestrictedRoutePage.SERVER_ERROR);
    this.notActivatedText = page.getByText(RestrictedRoutePage.NOT_ACTIVATED);
    this.tables = page.getByRole('table');
    this.exceptionDetailsText = page.getByText(/HttpRequestValidationException/);
    this.internalNamesText = page.getByText(/Pomodo\.(Controllers|DataAccess)/);
    this.resourceNotFoundHeading = page.getByRole('heading', {
      name: RestrictedRoutePage.RESOURCE_NOT_FOUND,
      level: 2,
    });
  }

  /** h2 heading of a not-activated module page, e.g. "Manufacturers" (inventory.locators.md). */
  moduleHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true, level: 2 });
  }

  /** h3 heading of a working Configuration page, e.g. "Vendor Import" (configuration.locators.md). */
  pageHeading(name: string): Locator {
    return this.page.getByRole('heading', { name, exact: true, level: 3 });
  }

  /** Buttons whose name suggests an import / upload control (absent on a denied import page). */
  importControls(): Locator {
    return this.page.getByRole('button', { name: /import|upload|choose file/i });
  }

  /** Tab of a working page, e.g. Tech User Config Options → "PO Import" (hq-sub-retailer-controls.locators.md). */
  tab(name: string): Locator {
    return this.page.getByRole('tab', { name, exact: true });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL((url) => url.pathname === this.path, { timeout: 30_000 });
  }
}
