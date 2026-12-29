import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Retailer Home / dashboard (`/`, signed in). The page has no visible heading; the document title
 * "My Pomodo Dashboard" is the marker. Locators: qa/exploration/app-shell.locators.md → "Home" and
 * "Slice 4 re-verification" → "Home (`/`) — greeting and clock" / "Home tiles".
 *
 * Home tiles are configured per company by the Super User (QA decision 2026-12-10): callers check
 * "for each tile shown", never a fixed list.
 */
export class HomePage extends BasePage {
  static readonly TITLE = 'My Pomodo Dashboard';
  /** The only company in which automation may create orders (Q-ORD-002). */
  static readonly ORDER_COMPANY = 'Distribu-HQ';
  /** Date/time heading, moment format "dddd, MMMM Do, LTS" in the company's time zone. */
  static readonly DATE_TIME_PATTERN =
    /^[A-Z][a-z]+day, [A-Z][a-z]+ \d{1,2}(st|nd|rd|th), \d{1,2}:\d{2}:\d{2} (AM|PM)$/;
  static readonly GREETING_PREFIX = /^Good (Morning|Afternoon|Evening|Night) /;

  readonly path: string = '/';

  /** Level-4 heading with the company's local date and time (ticks every second). */
  readonly dateTimeHeading: Locator;
  /** Level-3 heading "Good <Morning|Afternoon|Evening|Night> <First Last>". */
  readonly greeting: Locator;

  constructor(page: Page) {
    super(page);
    this.dateTimeHeading = page.getByRole('heading', { level: 4 }).first();
    this.greeting = page.getByRole('heading', { level: 3 }).first();
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveTitle(HomePage.TITLE);
    await expect(this.navbar.link('Home')).toBeVisible();
  }

  /** Home tile link, e.g. "Dashboard", "New Order" (names start with an icon glyph → substring match). */
  tile(name: string): Locator {
    return this.page.getByRole('link', { name });
  }

  /**
   * True when the tile is shown for the signed-in company. Waits for the clock heading first so the
   * check does not run against a half-rendered page.
   */
  async isTileShown(name: string): Promise<boolean> {
    await expect(this.dateTimeHeading).toBeVisible({ timeout: 30_000 });
    return (await this.tile(name).count()) > 0;
  }

  /**
   * Same-site link targets on the page (navbar, user menu, tiles), de-duplicated. Links without a path
   * (`javascript:` Sign out, `#`) and external links are left out (02-HOME-NAV-26).
   */
  async sameSiteLinkTargets(): Promise<string[]> {
    await expect(this.dateTimeHeading).toBeVisible({ timeout: 30_000 });
    const hrefs = await this.page
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
    return [...new Set(hrefs.filter((href) => href.startsWith('/') && !href.startsWith('//')))];
  }

  /** Opens a tile (never use for "New Order": it creates a real order, OBS-019 → `startNewOrder()`). */
  async openTile(name: string): Promise<void> {
    if (/new order/i.test(name)) throw new Error('"New Order" must never be clicked (Q-HOME-021)');
    await this.tile(name).click();
  }

  /**
   * Clicks **New Order**, which creates a REAL order at once, and returns its ID. Allowed only at Distribu-HQ (QA-safe,
   * Q-ORD-002): any other company is refused before the click. The caller must delete the order.
   */
  async startNewOrder(): Promise<number> {
    await expect(this.dateTimeHeading).toBeVisible({ timeout: 30_000 });
    await expect(
      this.navbar.userMenu.toggle,
      'orders are created at Distribu-HQ only',
    ).toContainText(HomePage.ORDER_COMPANY);
    await this.tile('New Order').click();
    await this.page.waitForURL(/\/Orders\/Edit\/\d+$/, { timeout: 60_000 });
    return Number(new URL(this.page.url()).pathname.split('/').pop());
  }
}
