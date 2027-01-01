import { expect, type Locator, type Page } from '@playwright/test';
import { glyphName, SidebarMenuComponent } from '../components/sidebar-menu.component';
import { BasePage } from './base.page';
import { RestrictedRoutePage } from './restricted-route.page';

/**
 * Configuration → Shipping & Delivery Control → Bumpbar Configuration (`/Configuration/BumpbarConfigure`).
 * A single retailer (CWC) sees the heading "Bumpbar, Delivery Bumpbar"; an HQ sees only
 * "This option is not valid for HQ". Since the Bumpbar module was switched on for CWC (OBS-040,
 * re-checked 2026-12-15) the page renders an h1 "Bumpbar Configuration" with a settings form instead.
 * Locators: qa/exploration/configuration.locators.md → "Bumpbar Configuration" (incl. "Re-check 2026-12-15",
 * "Network failure") / "master_retailer".
 */
export class BumpbarConfigurationPage extends BasePage {
  static readonly TITLE = 'Bumpbar Configuration';
  static readonly HEADING = 'Bumpbar, Delivery Bumpbar';
  /** h1 shown while the Bumpbar module is enabled for the company (configuration.locators.md, 2026-12-15). */
  static readonly MODULE_ON_HEADING = 'Bumpbar Configuration';
  readonly path = '/Configuration/BumpbarConfigure';

  readonly heading: Locator;
  readonly moduleOnHeading: Locator;
  readonly notValidForHq: Locator;
  /** Banner of a company without the Bumpbar modules, and the phone line below it. */
  readonly notActivatedText: Locator;
  readonly supportPhoneText: Locator;
  /** Page form inputs (textbox / combobox / spinbutton) — absent when only a denial renders. */
  readonly formControls: Locator;
  /** Group "Bumpbar options" with its toggles (module on). */
  readonly optionsGroup: Locator;
  /** Saves the settings: never click in read-only tests. */
  readonly saveButton: Locator;
  /** Configuration side list (Shipping & Delivery Control opens automatically here). */
  readonly sidebar: SidebarMenuComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: BumpbarConfigurationPage.HEADING, level: 2 });
    this.moduleOnHeading = page.getByRole('heading', {
      name: BumpbarConfigurationPage.MODULE_ON_HEADING,
      level: 1,
    });
    this.notValidForHq = page.getByRole('heading', {
      name: RestrictedRoutePage.NOT_VALID_FOR_HQ,
      level: 2,
    });
    this.notActivatedText = page.getByText(
      'These modules are not activated. Please call for more details!',
    );
    this.supportPhoneText = page.getByText('(814) 288-5034, option 1;');
    this.formControls = page
      .getByRole('textbox')
      .or(page.getByRole('combobox'))
      .or(page.getByRole('spinbutton'));
    this.optionsGroup = page.getByRole('group', { name: 'Bumpbar options' });
    // `<a>` without href: no button or link role.
    this.saveButton = page.getByText('Save', { exact: true });
    this.sidebar = new SidebarMenuComponent(page);
  }

  /** Toggle of the "Bumpbar options" group, e.g. "Show Move to Complete". */
  option(name: string): Locator {
    // CSS justified: the toggles are `<a>` without href (no role), and the help text repeats "Auto Move to Complete"
    // in a `<strong>`, so the text alone is ambiguous (configuration.locators.md → "Re-check 2027-01-01").
    // eslint-disable-next-line playwright/no-raw-locators
    return this.optionsGroup.locator('a').filter({ hasText: glyphName(name) });
  }

  /**
   * The route renders the bumpbar heading, the module-on form heading or the HQ denial (the title differs
   * per company). Business assertions on the heading stay in the specs.
   */
  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Configuration\/BumpbarConfigure/, { timeout: 30_000 });
    await expect(this.heading.or(this.moduleOnHeading).or(this.notValidForHq)).toBeVisible({
      timeout: 30_000,
    });
  }

  /** Module enabled for the company: h1 "Bumpbar Configuration", matching title, settings form rendered. */
  async expectModuleOn(): Promise<void> {
    await expect(this.moduleOnHeading).toBeVisible();
    await expect(this.page).toHaveTitle(BumpbarConfigurationPage.TITLE);
    await expect(this.formControls.first()).toBeVisible();
    await expect(this.heading).toHaveCount(0);
  }

  /**
   * Opens the route while its document request is aborted client-side (no server change) and tells
   * whether the navigation failed. The route is always removed again, so later navigation works.
   */
  async openWithNetworkFailure(): Promise<boolean> {
    const pattern = `**${this.path}`;
    await this.page.route(pattern, (route) => route.abort());
    try {
      await this.page.goto(this.path);
      return false;
    } catch {
      return true;
    } finally {
      await this.page.unroute(pattern);
    }
  }
}
