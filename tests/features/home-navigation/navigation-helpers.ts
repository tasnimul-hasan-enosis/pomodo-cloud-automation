import { test, expect } from '../../../src/fixtures/test';
import type { NavbarComponent } from '../../../src/components/navbar.component';
import type { BasePage } from '../../../src/pages/base.page';
import type { HomePage } from '../../../src/pages/home.page';
import { HOME_TILE_ROUTES, NAVBAR_ROUTES, VIRTUAL_TERMINAL } from './home-navigation.data';

/**
 * Spec helpers for qa/test-cases/home-navigation.test-cases.md. Navbar entries and Home tiles are
 * configured per company by the Super User (QA decision 2026-12-10), so every mapping check runs only
 * for the entries shown; entries that are not shown are recorded as a `not-shown` annotation.
 */

type NavbarRoute = (typeof NAVBAR_ROUTES)[number];
type TileRoute = (typeof HOME_TILE_ROUTES)[number];

export const pathIs =
  (path: string) =>
  (url: URL): boolean =>
    url.pathname === path;

function recordNotShown(kind: string, names: readonly string[]): void {
  if (names.length === 0) return;
  test.info().annotations.push({ type: 'not-shown', description: `${kind}: ${names.join(', ')}` });
}

/** The navbar routes shown for the signed-in company (others are annotated as not shown). */
export async function shownNavbarRoutes(
  navbar: NavbarComponent,
  routes: readonly NavbarRoute[] = NAVBAR_ROUTES,
): Promise<NavbarRoute[]> {
  const shown = await navbar.shownEntries(routes.map((r) => r.entry));
  recordNotShown(
    'navbar',
    routes.filter((r) => !shown.includes(r.entry)).map((r) => r.entry),
  );
  return routes.filter((r) => shown.includes(r.entry));
}

/**
 * Opens the CWC **Orders** dropdown → **Virtual Terminal** when that item is listed and asserts the route.
 * Returns false (annotated) when the dropdown or the item is not shown for the company.
 */
export async function openVirtualTerminalIfShown(base: BasePage): Promise<boolean> {
  const { navbar } = base;
  const listed =
    (await navbar.isShown(VIRTUAL_TERMINAL.dropdown)) &&
    (await navbar.isDropdown(VIRTUAL_TERMINAL.dropdown)) &&
    (await navbar.dropdownHasItem(VIRTUAL_TERMINAL.dropdown, VIRTUAL_TERMINAL.item));
  if (!listed) {
    recordNotShown('navbar dropdown', [`${VIRTUAL_TERMINAL.dropdown} → ${VIRTUAL_TERMINAL.item}`]);
    return false;
  }
  await navbar.dropdownItem(VIRTUAL_TERMINAL.item).click();
  await expect(base.page).toHaveURL(pathIs(VIRTUAL_TERMINAL.path), { timeout: 30_000 });
  return true;
}

/**
 * Clicks a shown navbar entry and asserts its route, no ASP.NET error page and — with `withTitle` — the
 * page title. A dropdown entry (CWC "Orders") is checked through its Virtual Terminal item instead.
 */
export async function openNavbarRoute(
  base: BasePage,
  route: NavbarRoute,
  options: { withTitle?: boolean } = {},
): Promise<void> {
  if (await base.navbar.isDropdown(route.entry)) {
    await openVirtualTerminalIfShown(base);
    return;
  }
  // The previous landing page's AJAX loader covers the navbar while its data loads (triage RUN-20261229T134030).
  await base.waitForIdle();
  await base.navbar.goTo(route.entry);
  await expect(base.page, route.entry).toHaveURL(pathIs(route.path), { timeout: 30_000 });
  if (options.withTitle) {
    await expect(base.page, route.entry).toHaveTitle(route.title, { timeout: 30_000 });
  }
  await expect(base.serverErrorPage, `${route.entry}: no error page`).toHaveCount(0);
}

/** The Home tiles shown for the signed-in company (others are annotated as not shown). */
export async function shownTiles(home: HomePage): Promise<TileRoute[]> {
  const shown: TileRoute[] = [];
  for (const route of HOME_TILE_ROUTES) if (await home.isTileShown(route.tile)) shown.push(route);
  recordNotShown(
    'Home tiles',
    HOME_TILE_ROUTES.filter((r) => !shown.includes(r)).map((r) => r.tile),
  );
  return shown;
}

/**
 * Asserts the tile is visible when the company shows it (annotated either way). Never clicks it —
 * used for **New Order**, which creates a real order (Q-HOME-021).
 */
export async function expectTileVisibleIfShown(home: HomePage, name: string): Promise<boolean> {
  const shown = await home.isTileShown(name);
  test.info().annotations.push({ type: 'state', description: `"${name}" tile shown: ${shown}` });
  if (shown) await expect(home.tile(name)).toBeVisible();
  return shown;
}

/** Runs `action` only when the navbar entry is shown; returns whether it ran. */
export async function whenShown(
  navbar: NavbarComponent,
  entry: string,
  action: () => Promise<void>,
): Promise<boolean> {
  if (!(await navbar.isShown(entry))) {
    recordNotShown('navbar', [entry]);
    return false;
  }
  await action();
  return true;
}
