import { test, expect, useRole } from '../../../src/fixtures/test';
import { trackRequests } from '../../../src/fixtures/network';
import { TechUserOptionsPage } from '../../../src/pages/tech-user-options.page';
import { LINKS, ROUTES, SECTIONS } from './configuration.data';

const PO_IMPORT_TAB = 'PO Import';

/**
 * qa/test-cases/configuration.test-cases.md — Group 12 - Saving, validation and restore.
 * Tech User of Cake & Wedding Cottage (QA-safe). The only value touched is **Enable Generic Upload**
 * (PO Import tab); tender and credit-card settings are never changed.
 * Not automated ("Clarification needed"): 12-CFG-SAV-01, -03, -04 (Q-CFG-002 / Q-CFG-007), -07 (Q-CFG-012).
 *
 * 12-CFG-SAV-05 saves a value, so it is tagged `@writes-cwc` and runs in the serial-state phase; the
 * read-only 12-CFG-SAV-02 / -06 compare against the stored value and must not run concurrently with it.
 */
test.describe('Group 12 - Saving, validation and restore', { tag: ['@regression', '@cfg'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '12-CFG-SAV-02: Cancel discards changes in Tech User Config Options',
    { annotation: { type: 'tc', description: '12-CFG-SAV-02' } },
    async ({ page, techUserOptionsPage, configurationPage }) => {
      const saves = trackRequests(page, 'POST', TechUserOptionsPage.SAVE_PATH_PATTERN);
      const genericUpload = techUserOptionsPage.toggle(TechUserOptionsPage.GENERIC_UPLOAD);

      // Step 1: note the state, click it once, Cancel → `/Configuration/Index`, no save request.
      await techUserOptionsPage.open();
      await techUserOptionsPage.openTab(PO_IMPORT_TAB);
      const original = await techUserOptionsPage.isOn(genericUpload);
      await techUserOptionsPage.flip(genericUpload);
      await techUserOptionsPage.cancel();
      await configurationPage.expectLoaded();
      expect(saves).toEqual([]);

      // Step 2: reopen → original state.
      await techUserOptionsPage.open();
      await techUserOptionsPage.openTab(PO_IMPORT_TAB);
      await techUserOptionsPage.expectToggle(genericUpload, original);
      expect(saves).toEqual([]);
    },
  );

  test(
    '12-CFG-SAV-06: Unsaved changes when navigating away',
    { annotation: { type: 'tc', description: '12-CFG-SAV-06' } },
    async ({ page, techUserOptionsPage, usersPage, dialogs }) => {
      const saves = trackRequests(page, 'POST', TechUserOptionsPage.SAVE_PATH_PATTERN);
      const genericUpload = techUserOptionsPage.toggle(TechUserOptionsPage.GENERIC_UPLOAD);

      // Step 1: click the toggle without saving, leave through the side list → Users, no prompt.
      await techUserOptionsPage.open();
      await techUserOptionsPage.openTab(PO_IMPORT_TAB);
      const original = await techUserOptionsPage.isOn(genericUpload);
      await techUserOptionsPage.flip(genericUpload);
      await techUserOptionsPage.sidebar.open(SECTIONS.user, LINKS.users);
      await expect(page).toHaveURL(new RegExp(ROUTES.users));
      await usersPage.expectLoaded();
      expect(dialogs).toEqual([]);

      // Step 2: reopen → original state, nothing saved.
      await techUserOptionsPage.open();
      await techUserOptionsPage.openTab(PO_IMPORT_TAB);
      await techUserOptionsPage.expectToggle(genericUpload, original);
      expect(saves).toEqual([]);
    },
  );

  test.describe('Saves a value (serial-state)', () => {
    /** Stored state of Enable Generic Upload before the test; restored in afterEach. */
    let original: boolean | undefined;

    test.afterEach(async ({ techUserOptionsPage }) => {
      // Restore: set Enable Generic Upload back to its stored state and verify after reload.
      if (original === undefined) return;
      await techUserOptionsPage.ensurePoImportToggleStored(
        TechUserOptionsPage.GENERIC_UPLOAD,
        original,
      );
      original = undefined;
    });

    test(
      '12-CFG-SAV-05: Double-click Save & Continue saves once',
      { tag: ['@writes-cwc'], annotation: { type: 'tc', description: '12-CFG-SAV-05' } },
      async ({ page, techUserOptionsPage }) => {
        const genericUpload = techUserOptionsPage.toggle(TechUserOptionsPage.GENERIC_UPLOAD);
        await techUserOptionsPage.open();
        await techUserOptionsPage.openTab(PO_IMPORT_TAB);
        original = await techUserOptionsPage.isOn(genericUpload);

        // Step 1: change the harmless value and double-click Save & Continue → one save request.
        const saves = trackRequests(page, 'POST', TechUserOptionsPage.SAVE_PO_IMPORT_PATH);
        await techUserOptionsPage.flip(genericUpload);
        await techUserOptionsPage.savePoImportWithDoubleClick();
        expect(saves).toHaveLength(1);

        // No duplicate effect: the stored value is the changed one.
        await techUserOptionsPage.open();
        await techUserOptionsPage.openTab(PO_IMPORT_TAB);
        await techUserOptionsPage.expectToggle(genericUpload, !original);
      },
    );
  });
});
