import { expect, type Locator, type Page } from '@playwright/test';
import { escapeRegExp } from '../pages/base.page';
import { cleanText } from './data-grid.component';
import { BaseComponent } from './base.component';

export type UserDialogTab =
  'Details' | 'Cloud User Roles/Permissions' | 'POS User Options' | 'Home Widgets';

/** Role / permission groups of the "Cloud User Roles/Permissions" tab. */
export type RoleGroup = 'User Roles' | 'Menu Roles' | 'Specific Roles' | 'Special Permissions';

/**
 * Configuration → Users → user dialog ("User Details: <username>").
 * Locators: qa/exploration/cwc-users-permissions.locators.md (+ retailer-module-pages.locators.md →
 * "Users page additions").
 *
 * The dialog has no accessible name, so it is identified by its heading. Role items are `<a>` toggles
 * without href (no role); Special Permissions and Home Page items are real buttons. All expose their
 * state only as the class `toggle-active` / `toggle-inactive`.
 */
export class UserDialogComponent extends BaseComponent {
  static readonly TABS: readonly UserDialogTab[] = [
    'Details',
    'Cloud User Roles/Permissions',
    'POS User Options',
    'Home Widgets',
  ];

  readonly heading: Locator;
  readonly closeButton: Locator;
  readonly saveButton: Locator;
  readonly saveAndAddButton: Locator;
  readonly cancelButton: Locator;
  // Details tab
  readonly logonGroup: Locator;
  readonly username: Locator;
  readonly cloudPasswordManaged: Locator;
  readonly enableWebLoginToggle: Locator;
  readonly cloudAndPosGroup: Locator;
  readonly activeToggle: Locator;
  readonly showDashboardButton: Locator;
  readonly showQuickLinksButton: Locator;
  readonly contactGroup: Locator;
  // POS User Options tab
  readonly posLogonGroup: Locator;
  readonly enablePosLoginButton: Locator;
  // Cloud User Roles/Permissions tab
  readonly specialPermissionsNote: Locator;

  constructor(page: Page) {
    super(
      page,
      page
        .getByRole('dialog')
        .filter({ has: page.getByRole('heading', { name: /^User Details:/ }) }),
    );
    this.heading = this.root.getByRole('heading', { name: /^User Details:/, level: 4 });
    this.closeButton = this.root.getByRole('button', { name: 'Close' });
    this.saveButton = this.root.getByRole('button', { name: 'Save', exact: true });
    this.saveAndAddButton = this.root.getByRole('button', { name: 'Save & Add' });
    this.cancelButton = this.root.getByRole('button', { name: 'Cancel' });

    this.logonGroup = this.root.getByRole('group', { name: 'Pomodo Cloud Logon' });
    this.username = this.logonGroup.getByRole('paragraph');
    this.cloudPasswordManaged = this.logonGroup.getByText('- Managed by User');
    // CSS justified: <a> toggles without href → no role (cwc-users-permissions.locators.md).
    // eslint-disable-next-line playwright/no-raw-locators
    this.enableWebLoginToggle = this.logonGroup.locator('a', { hasText: 'Enable Web Login' });
    this.cloudAndPosGroup = this.root.getByRole('group', { name: 'Cloud and POS' });
    // eslint-disable-next-line playwright/no-raw-locators
    this.activeToggle = this.cloudAndPosGroup.locator('a', { hasText: /^\s*Active\s*$/ });
    this.showDashboardButton = this.root.getByRole('button', {
      name: 'Show Dashboard on home page',
    });
    this.showQuickLinksButton = this.root.getByRole('button', {
      name: 'Show Quick Links on home page',
    });
    this.contactGroup = this.root.getByRole('group', { name: 'User Contact Information' });
    // POS User Options tab → group "POS Logon Details" → button " Enable POS Login" (state via class only;
    // verified 2026-12-10, cwc-users-permissions.locators.md).
    this.posLogonGroup = this.root.getByRole('group', { name: 'POS Logon Details' });
    this.enablePosLoginButton = this.posLogonGroup.getByRole('button', {
      name: 'Enable POS Login',
    });

    this.specialPermissionsNote = this.group('Special Permissions').getByText(
      'Users must have at least one role in order to use special permissions.',
    );
  }

  tab(name: UserDialogTab): Locator {
    return this.root.getByRole('tab', { name, exact: true });
  }

  async openTab(name: UserDialogTab): Promise<void> {
    await this.tab(name).click();
    await expect(this.tab(name)).toHaveAttribute('aria-expanded', 'true');
  }

  async expectOpen(): Promise<void> {
    await expect(this.heading).toBeVisible({ timeout: 30_000 });
  }

  group(name: RoleGroup): Locator {
    return this.root.getByRole('group', { name, exact: true });
  }

  /** User Roles / Menu Roles item (`<a>` toggle) with an exact label ("Manager" ⊂ "Associate Manager"). */
  roleItem(group: 'User Roles' | 'Menu Roles', label: string): Locator {
    // CSS justified: role items are <a> without href → no role.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.group(group).locator('a', {
      hasText: new RegExp(`^\\s*${escapeRegExp(label)}\\s*$`),
    });
  }

  /** All role items of a User/Menu Roles group. */
  roleItems(group: 'User Roles' | 'Menu Roles'): Locator {
    // eslint-disable-next-line playwright/no-raw-locators
    return this.group(group).locator('a');
  }

  /** Specific Roles table row ("<role>" + inclusion hint cell). */
  specificRoleRow(label: string): Locator {
    return this.group('Specific Roles').getByRole('row', {
      name: new RegExp(`^${escapeRegExp(label)}`),
    });
  }

  specificRoleRows(): Locator {
    return this.group('Specific Roles').getByRole('row');
  }

  /** Special Permission button inside its sub-group (Orders, Customers, Purchase Orders, Inventory). */
  specialPermission(subGroup: string, label: string): Locator {
    return this.group('Special Permissions')
      .getByRole('group', { name: subGroup, exact: true })
      .getByRole('button', { name: label });
  }

  /** Selected items inside a role/permission group (state only as the `toggle-active` class). */
  selectedIn(group: RoleGroup): Locator {
    // CSS justified: the selected state exists only as the `toggle-active` class.
    // eslint-disable-next-line playwright/no-raw-locators
    return this.group(group).locator('.toggle-active');
  }

  async selectedLabels(group: RoleGroup): Promise<string[]> {
    return (await this.selectedIn(group).allInnerTexts()).map(cleanText).sort();
  }

  async isOn(toggle: Locator): Promise<boolean> {
    return /\btoggle-active\b/.test((await toggle.getAttribute('class')) ?? '');
  }

  async expectOn(toggle: Locator, on = true): Promise<void> {
    await expect(toggle).toHaveClass(on ? /\btoggle-active\b/ : /\btoggle-inactive\b/);
  }

  /** Clicks a toggle and waits until its class flipped. */
  async flip(toggle: Locator): Promise<void> {
    const wasOn = await this.isOn(toggle);
    await toggle.click();
    await this.expectOn(toggle, !wasOn);
  }

  contactField(name: string): Locator {
    return this.contactGroup.getByRole('textbox', { name, exact: true });
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await expect(this.root).toBeHidden();
  }

  /** Double-clicks Save (04-RBAC-USR-10); the dialog closes when the user was saved. */
  async doubleClickSave(): Promise<void> {
    await this.saveButton.dblclick();
    await expect(this.root).toBeHidden({ timeout: 30_000 });
  }

  /** Clicks Save; the dialog closes when the user was saved. */
  async save(): Promise<void> {
    await this.saveButton.click();
    await expect(this.root).toBeHidden({ timeout: 30_000 });
  }
}
