import { expect, type Locator, type Page } from '@playwright/test';
import { DataGridComponent } from '../components/data-grid.component';
import { ModalComponent } from '../components/modal.component';
import { BasePage } from './base.page';

export type GroupActiveFilter = 'Active' | 'Inactive' | 'Both';

/**
 * Super User → Options (`/Admin/Options`): Retailer Groups and Messages tabs.
 * Locators: qa/exploration/super-user-options-global-settings.locators.md.
 *
 * Retailer groups cannot be deleted in the UI (no Delete in the grid or the Update Group dialog,
 * verified 2026-12-09); test cleanup deactivates the group instead.
 */
export class AdminOptionsPage extends BasePage {
  static readonly EMPTY_STATE =
    /There are no groups matching your search\.|Click Search to find the matching groups\./;

  readonly path = '/Admin/Options';

  readonly heading: Locator;
  readonly retailerGroupsTab: Locator;
  readonly messagesTab: Locator;
  readonly activePanel: Locator;
  readonly addGroupButton: Locator;
  readonly filterGroup: Locator;
  readonly groupNameFilter: Locator;
  readonly activeFilter: Locator;
  readonly searchButton: Locator;
  readonly clearFilterButton: Locator;
  readonly gridCaption: Locator;
  readonly grid: DataGridComponent;
  readonly groupDialog: ModalComponent;
  readonly savedMessage: Locator;
  // Messages tab
  /** Name duplicated by a hidden form label. */
  readonly messageTitleFilter: Locator;
  readonly messagesGrid: DataGridComponent;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Options', level: 2 });
    this.retailerGroupsTab = page.getByRole('tab', { name: 'Retailer Groups' });
    this.messagesTab = page.getByRole('tab', { name: 'Messages' });
    this.activePanel = page.getByRole('tabpanel');
    this.addGroupButton = this.activePanel.getByRole('button', { name: 'Add' });
    this.filterGroup = page.getByRole('group', { name: 'Enter filter data then click "Search"' });
    // Scoped to the filter group: the Add/Update Group dialog has a textbox with the same name.
    this.groupNameFilter = this.filterGroup.getByRole('textbox', { name: 'Group Name' });
    // Accessible name is polluted by a hidden "Enabled?" label; the visible label is "Active?".
    this.activeFilter = page.getByRole('combobox', { name: 'Active? Enabled?' });
    this.searchButton = this.activePanel.getByRole('button', { name: 'Search' });
    this.clearFilterButton = this.activePanel.getByRole('button', { name: 'Clear Filter' });
    this.gridCaption = page.getByText('Groups', { exact: true });
    this.grid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Retailer Count' }) }),
      AdminOptionsPage.EMPTY_STATE,
    );
    this.groupDialog = ModalComponent.withHeading(page, /^(Add|Update) Group$/);
    this.savedMessage = page.getByRole('alert').filter({ hasText: 'Group successfully saved.' });
    this.messageTitleFilter = this.activePanel.getByRole('textbox', { name: /^Title/ });
    this.messagesGrid = new DataGridComponent(
      page,
      page
        .getByRole('table')
        .filter({ has: page.getByRole('columnheader', { name: 'Scheduled On' }) }),
      'Click Search to find the matching messages.',
    );
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/Admin\/Options/);
    await expect(this.heading).toBeVisible();
    await expect(this.activeFilter).toBeVisible();
  }

  async openMessagesTab(): Promise<void> {
    await this.messagesTab.click();
    await expect(this.messagesTab).toHaveAttribute('aria-expanded', 'true');
  }

  activeOption(label: GroupActiveFilter): Locator {
    return this.activeFilter.getByRole('option', { name: label, exact: true, selected: true });
  }

  groupRow(name: string): Locator {
    return this.grid.rows.filter({ has: this.page.getByRole('cell', { name, exact: true }) });
  }

  /** Every group refresh posts `/Admin/GetGroupData`. */
  private async refreshing(action: () => Promise<void>): Promise<void> {
    const response = this.page.waitForResponse(
      (r) => r.url().includes('/Admin/GetGroupData') && r.request().method() === 'POST',
    );
    await action();
    await (await response).finished();
  }

  /** Group Name filter matches whole names (case-insensitive); empty = no name filter. */
  async searchGroups(name = '', active: GroupActiveFilter = 'Active'): Promise<void> {
    await this.groupNameFilter.fill(name);
    await this.activeFilter.selectOption({ label: active });
    await this.refreshing(() => this.searchButton.click());
  }

  /** Clear Filter resets the inputs; it does not re-query the grid (observed 2026-12-09). */
  async clearFilter(): Promise<void> {
    await this.clearFilterButton.click();
  }

  async groupNames(): Promise<string[]> {
    return this.grid.columnValues('Group Name');
  }

  /** Creates an active retailer group through Add → Add Group → Save. */
  async createGroup(name: string): Promise<void> {
    await this.addGroupButton.click();
    await this.groupDialog.expectTitle('Add Group');
    await this.groupDialog.textbox('Group Name').fill(name);
    await this.refreshing(() => this.groupDialog.button('Save', true).click());
    await expect(this.savedMessage).toBeVisible();
    await this.groupDialog.expectHidden();
  }

  /** Cleanup for QA-AUTO groups: the UI has no delete, so the group is switched to inactive. */
  async deactivateGroup(name: string): Promise<void> {
    await this.searchGroups(name, 'Both');
    await this.groupRow(name).getByRole('button', { name: 'Edit' }).click();
    await this.groupDialog.expectTitle('Update Group');
    const activeToggle = this.groupDialog.button('Active');
    // Toggle state is only exposed as a class (toggle-active / toggle-inactive).
    const classes = (await activeToggle.getAttribute('class')) ?? '';
    if (/\btoggle-active\b/.test(classes)) await activeToggle.click();
    await expect(activeToggle).toHaveClass(/\btoggle-inactive\b/);
    await this.refreshing(() => this.groupDialog.button('Save', true).click());
    await expect(this.savedMessage.first()).toBeVisible();
  }
}
