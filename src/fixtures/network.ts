import type { BrowserContext, Page, Response } from '@playwright/test';

/**
 * The QA build renders the StackExchange MiniProfiler panel pinned top-left on every page. It intercepts
 * clicks (Select a Company → Select, company-detail tabs) and its results call fails with HTTP 500.
 * Blocking its resources removes the panel entirely (verified 2026-12-09, see
 * qa/exploration/select-a-company.locators.md and super-user-company-listing.locators.md).
 */
export const MINI_PROFILER_PATTERN = '**/mini-profiler-resources/**';

export async function blockMiniProfiler(context: BrowserContext): Promise<void> {
  // A page-level route added/removed at the same moment (CompanyDetailPage.saveDetails) can make
  // Playwright report "Route is already handled!" for this fire-and-forget block; that request is gone
  // either way, so the rejection is ignored (seen in 01-RTL-ENA-01 verify-run 2026-12-10).
  await context.route(MINI_PROFILER_PATTERN, (route) => route.abort().catch(() => undefined));
}

/** Collects every response with HTTP status >= 500 seen by the page (for "no server error" checks). */
export function trackServerErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('response', (response: Response) => {
    if (response.status() >= 500) errors.push(`${response.status()} ${response.url()}`);
  });
  return errors;
}

/** Records (and dismisses) native dialogs such as alert(), e.g. to prove an injected script did not run. */
export function trackDialogs(page: Page): string[] {
  const messages: string[] = [];
  page.on('dialog', (dialog) => {
    messages.push(`${dialog.type()}: ${dialog.message()}`);
    void dialog.dismiss().catch(() => undefined);
  });
  return messages;
}
