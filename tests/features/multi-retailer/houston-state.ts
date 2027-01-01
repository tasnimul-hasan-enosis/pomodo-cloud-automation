import type { Page } from '@playwright/test';
import { test } from '../../../src/fixtures/test';
import { CompanyDetailPage } from '../../../src/pages/company-detail.page';
import { COMPANIES } from './multi-retailer.data';

const { distribuHq, distribuHouston, evolve } = COMPANIES;

/**
 * Distribu-Houston state handling for the multi-retailer group (QA decisions Q-RTL-015 / Q-RTL-016,
 * 2026-12-10). Two independent Super User controls:
 *
 * - **Activation** — Distribu-Houston's own Details → Status → **Active** + **Enabled** (`/Admin/Details/283`).
 *   Both off = inactive: `sub_retailer_2` is refused, the listing shows it only with Inactive/Both.
 * - **Linking** — Distribu-HQ's Details → **Sub Retailers** toggle (`/Admin/Details/282`). Unlinking only
 *   removes it from the Master Retailer's Select a Company; Houston stays active.
 *
 * Baseline: Houston active (both on) and linked (Houston + Evolve selected in Distribu-HQ's Sub Retailers).
 * State changes happen only in `@houston-mutation` (serial-state) tests and are always restored and verified.
 */

/** Distribu-Houston's own Status buttons (activation), as a Super User page object. */
export function houstonStatus(superUserPage: Page): {
  houston: CompanyDetailPage;
  set: (on: boolean) => Promise<boolean>;
  isOn: () => Promise<boolean>;
} {
  const houston = new CompanyDetailPage(superUserPage, distribuHouston.id);
  return {
    houston,
    set: (on) => houston.setStatusOn(on),
    isOn: async () => {
      await houston.openWithCompanyData();
      return houston.isStatusOn();
    },
  };
}

/** Distribu-HQ's Sub Retailers toggle for Distribu-Houston (linking), as a Super User page object. */
export function houstonToggle(superUserPage: Page): {
  hq: CompanyDetailPage;
  set: (selected: boolean) => Promise<boolean>;
  isSelected: () => Promise<boolean>;
} {
  const hq = new CompanyDetailPage(superUserPage, distribuHq.id);
  return {
    hq,
    set: (selected) => hq.setSubRetailerSelected(distribuHouston.name, selected),
    isSelected: async () => (await hq.openWithSubRetailers()).isSelected(distribuHouston.name),
  };
}

/**
 * Restores the activation baseline: Active + Enabled on (saves only if needed) and verifies
 * `toggle-active` on both after a reload of `/Admin/Details/283`.
 */
export async function restoreHoustonActive(superUserPage: Page): Promise<void> {
  const { houston, set } = houstonStatus(superUserPage);
  await set(true);
  await houston.openWithCompanyData();
  await houston.expectStatus(houston.enabledButton, true);
  await houston.expectStatus(houston.activeButton, true);
}

/**
 * Restores the full Distribu-Houston baseline (Q-RTL-015): Status Active + Enabled on and Distribu-Houston
 * selected in Distribu-HQ's Sub Retailers, each saved only if needed and verified after reload.
 */
export async function restoreHoustonBaseline(superUserPage: Page): Promise<void> {
  await restoreHoustonActive(superUserPage);
  await restoreLinked(superUserPage);
}

/**
 * Restores the link baseline for the given Sub Retailers of Distribu-HQ (saves only if needed) and
 * verifies `toggle-active` after a reload of `/Admin/Details/282`.
 */
export async function restoreLinked(
  superUserPage: Page,
  names: readonly string[] = [distribuHouston.name],
): Promise<void> {
  const hq = new CompanyDetailPage(superUserPage, distribuHq.id);
  await hq.setSubRetailersSelected(Object.fromEntries(names.map((name) => [name, true])));
  const subRetailers = await hq.openWithSubRetailers();
  for (const name of names) await subRetailers.expectSelected(name, true);
}

/**
 * Registers the TC precondition for the current describe (Q-RTL-016): before each test Distribu-Houston's
 * own Status → Active and Enabled are switched off and saved (temporary deactivation); after each test —
 * also when the test or the setup failed — both are switched on again, saved and verified after reload.
 */
export function useTemporaryHoustonDeactivation(): void {
  test.beforeEach(async ({ asRole }) => {
    const saved = await houstonStatus(await asRole('super_user')).set(false);
    test.info().annotations.push({
      type: 'setup',
      description: saved
        ? 'Distribu-Houston Status Active + Enabled switched off and saved (temporary deactivation)'
        : 'Distribu-Houston Status Active + Enabled were already off',
    });
  });

  test.afterEach(async ({ asRole }) => {
    await restoreHoustonActive(await asRole('super_user'));
    test.info().annotations.push({
      type: 'cleanup',
      description: 'Distribu-Houston Status Active + Enabled on again (toggle-active verified)',
    });
  });
}

/**
 * Registers a temporary unlink for the current describe: before each test the given companies are
 * deselected in Distribu-HQ's Sub Retailers and saved; after each test (guaranteed) they are selected
 * again, saved and verified after reload (03-RTL-SEL-12, 01-RTL-ENA-13).
 */
export function useTemporaryUnlink(names: readonly string[]): void {
  // Separate helper from useTemporaryHoustonDeactivation; the two are never registered in one describe.
  // eslint-disable-next-line playwright/no-duplicate-hooks, playwright/prefer-hooks-in-order
  test.beforeEach(async ({ asRole }) => {
    const hq = new CompanyDetailPage(await asRole('super_user'), distribuHq.id);
    const saved = await hq.setSubRetailersSelected(
      Object.fromEntries(names.map((name) => [name, false])),
    );
    test.info().annotations.push({
      type: 'setup',
      description: `${names.join(' + ')} ${saved ? 'deselected and saved' : 'were already deselected'} in Distribu-HQ Sub Retailers`,
    });
  });

  // eslint-disable-next-line playwright/no-duplicate-hooks
  test.afterEach(async ({ asRole }) => {
    await restoreLinked(await asRole('super_user'), names);
    test.info().annotations.push({
      type: 'cleanup',
      description: `${names.join(' + ')} selected again in Distribu-HQ Sub Retailers (toggle-active verified)`,
    });
  });
}

/** Names of the Sub Retailers linked to Distribu-HQ at baseline. */
export const LINKED_SUB_RETAILERS = [distribuHouston.name, evolve.name] as const;
