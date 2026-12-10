import { test, expect, useRole } from '../../../src/fixtures/test';
import { HomePage } from '../../../src/pages/home.page';
import { NEW_ORDER_TILE, TECH_USER_NAME } from './home-navigation.data';
import { expectTileVisibleIfShown, pathIs, shownTiles } from './navigation-helpers';

const TECH_USER_DISPLAY_NAME = `${TECH_USER_NAME.first} ${TECH_USER_NAME.last}`;

/**
 * qa/test-cases/home-navigation.test-cases.md — Group 03 - Home page and tiles.
 * Tiles are configured per company by the Super User: tile → route mappings are checked for the tiles
 * shown. **New Order** is never clicked (it creates a real order, Q-HOME-021).
 */
test.describe('Group 03 - Home page and tiles', { tag: ['@regression', '@home'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '03-HOME-TIL-01: Home shows date/time heading and user name',
    { annotation: { type: 'tc', description: '03-HOME-TIL-01' } },
    async ({ homePage }) => {
      // Step 1: level-4 heading matches "<Weekday>, <Month> <day><suffix>, <h>:<mm>:<ss> <AM/PM>".
      await homePage.goto();
      await expect(homePage.dateTimeHeading).toHaveText(HomePage.DATE_TIME_PATTERN);

      // Step 2: level-3 greeting "Good Morning|Afternoon|Evening|Night Tech Support" (the prefix is
      // added a moment after load — auto-retrying assertion).
      await expect(homePage.greeting).toContainText(TECH_USER_DISPLAY_NAME);
      await expect(homePage.greeting).toHaveText(
        new RegExp(`${HomePage.GREETING_PREFIX.source}${TECH_USER_DISPLAY_NAME}$`),
      );
    },
  );

  test(
    '03-HOME-TIL-02: Home date/time heading keeps updating',
    { annotation: { type: 'tc', description: '03-HOME-TIL-02' } },
    async ({ homePage }) => {
      // Step 1: read the time, wait (event-based) until it changes; the format still matches.
      await homePage.goto();
      await expect(homePage.dateTimeHeading).toHaveText(HomePage.DATE_TIME_PATTERN);
      const firstReading = await homePage.dateTimeHeading.innerText();
      await expect(homePage.dateTimeHeading).not.toHaveText(firstReading);
      await expect(homePage.dateTimeHeading).toHaveText(HomePage.DATE_TIME_PATTERN);
    },
  );

  test(
    '03-HOME-TIL-07: Home tiles open their target pages',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '03-HOME-TIL-07' } },
    async ({ page, homePage }) => {
      // Steps 1-5: Dashboard, Purchase Orders, Product Quick Add, POS Z Reports, User Configuration —
      // each tile shown for the company opens its route; return Home before the next one.
      await homePage.goto();
      const tiles = await shownTiles(homePage);
      expect(tiles.length, 'at least one tile is shown').toBeGreaterThan(0);
      for (const { tile, path } of tiles) {
        await homePage.goto();
        await homePage.openTile(tile);
        await expect(page, tile).toHaveURL(pathIs(path), { timeout: 30_000 });
      }
    },
  );

  test(
    '03-HOME-TIL-08: New Order tile is shown without being clicked',
    { annotation: { type: 'tc', description: '03-HOME-TIL-08' } },
    async ({ page, homePage }) => {
      // Step 1: the New Order tile is visible when shown for the company — never clicked, so the
      // browser is still on Home afterwards.
      await homePage.goto();
      await expectTileVisibleIfShown(homePage, NEW_ORDER_TILE);
      await expect(page).toHaveURL(pathIs('/'));
      await expect(homePage.dateTimeHeading).toBeVisible();
    },
  );

  test(
    '03-HOME-TIL-09: Dashboard tile opens the widget dashboard',
    { annotation: { type: 'tc', description: '03-HOME-TIL-09' } },
    async ({ homePage, dashboardPage }) => {
      // Step 1: Dashboard tile → `/Home/Dashboard`, title My Pomodo Dashboard, date/time heading.
      await homePage.goto();
      await homePage.openTile('Dashboard');
      await dashboardPage.expectLoaded();
      await expect(dashboardPage.dateTimeHeading).toHaveText(HomePage.DATE_TIME_PATTERN);

      // Step 2: at least one widget heading; the Quick Links tiles are not shown.
      await expect(dashboardPage.widgetHeadings.first()).toBeVisible({ timeout: 30_000 });
      await expect(dashboardPage.tile('Purchase Orders')).toBeHidden();
      await expect(dashboardPage.tile('User Configuration')).toBeHidden();
      test.info().annotations.push({
        type: 'state',
        description: `Widgets shown: ${(await dashboardPage.widgetHeadings.allInnerTexts()).join(', ')}`,
      });
    },
  );
});
