import { test, expect, useRole } from '../../../src/fixtures/test';
import { VIRTUAL_TERMINAL } from './home-navigation.data';
import { pathIs } from './navigation-helpers';

/**
 * qa/test-cases/home-navigation.test-cases.md — Group 05 - Virtual Terminal.
 * Group precondition: signed in as the CWC tech user. Never press Process, Close, Swipe, Manual submit or
 * Override Duplicate (real payment gateway). The Orders → Virtual Terminal item exists at CWC since SETUP-01.
 */
test.describe('Group 05 - Virtual Terminal', { tag: ['@regression', '@home'] }, () => {
  test.use(useRole('tech_user'));

  test(
    '05-HOME-VTM-01: Virtual Terminal page shows fields and buttons',
    { tag: ['@smoke'], annotation: { type: 'tc', description: '05-HOME-VTM-01' } },
    async ({ homePage, virtualTerminalPage: terminal }) => {
      // Step 1: Orders dropdown → Virtual Terminal → level-3 heading and page title.
      await homePage.goto();
      await homePage.navbar.openDropdownItem(VIRTUAL_TERMINAL.dropdown, VIRTUAL_TERMINAL.item);
      await expect(terminal.page).toHaveURL(pathIs(VIRTUAL_TERMINAL.path), { timeout: 30_000 });
      await terminal.expectLoaded();

      // Step 2: Transaction Information group — fields and the $0.00 display values.
      await expect(terminal.transactionInformation).toBeVisible();
      await expect(terminal.transactionType).toBeVisible();
      await expect(terminal.saleOption).toBeAttached();
      await expect(terminal.dollarAmount).toBeVisible();
      await expect(terminal.otherChargeRate).toBeVisible();
      await expect(terminal.otherChargeLabel).toBeVisible();
      await expect(terminal.totalAmountLabel).toBeVisible();
      await expect(terminal.zeroDisplayValues).toHaveCount(2);
      await expect(terminal.zeroDisplayValues.first()).toBeVisible();
      await expect(terminal.zeroDisplayValues.last()).toBeVisible();

      // Step 3: Process visible and disabled, Close visible (neither is clicked).
      await expect(terminal.processButton).toBeVisible();
      await expect(terminal.processButton).toBeDisabled();
      await expect(terminal.closeButton).toBeVisible();

      // Step 4: Transaction Type = Sale → Process enabled (not clicked).
      await terminal.selectTransactionType('Sale');
      await expect(terminal.processButton).toBeEnabled();
    },
  );
});
