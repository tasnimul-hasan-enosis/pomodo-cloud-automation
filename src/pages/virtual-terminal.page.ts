import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Pomodo Virtual Credit Card Terminal (`/VirtualTerminal/ProcessCCTransaction`), reached through the
 * CWC **Orders** dropdown. Only the landing is used in Slice 4 (05-HOME-VTM-01 is deferred); **Process**
 * and **Close** are never clicked. Locators: qa/exploration/virtual-terminal.locators.md.
 */
export class VirtualTerminalPage extends BasePage {
  static readonly TITLE = 'Pomodo Virtual Credit Card Terminal';
  readonly path = '/VirtualTerminal/ProcessCCTransaction';

  /** Role locator on purpose: a hidden h3 with the same text precedes it in the DOM. */
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: VirtualTerminalPage.TITLE, level: 3 });
  }

  override async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/VirtualTerminal\/ProcessCCTransaction/, {
      timeout: 30_000,
    });
    await expect(this.page).toHaveTitle(VirtualTerminalPage.TITLE);
    await expect(this.heading).toBeVisible();
  }
}
