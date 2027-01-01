import type { BrowserContext, Cookie, Page, Response } from '@playwright/test';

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

/** Collects console error messages and uncaught page errors (for "no console error" checks). */
export function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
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

/**
 * Counts the requests the page sends with the given method to URLs whose path matches `path`
 * (e.g. form posts of `POST /Account/Login` for duplicate-submission / "no POST sent" checks).
 * The returned array grows as requests are sent; only method + path are kept (no headers, no body).
 */
export function trackRequests(page: Page, method: string, path: string | RegExp): string[] {
  const seen: string[] = [];
  page.on('request', (request) => {
    const { pathname } = new URL(request.url());
    const matches = typeof path === 'string' ? pathname === path : path.test(pathname);
    if (request.method() === method && matches) seen.push(`${method} ${pathname}`);
  });
  return seen;
}

/** ASP.NET sign-in cookie (login.locators.md → "Cookies"). */
export const AUTH_COOKIE_NAME = '.AspNet.ApplicationCookie';

/**
 * The context's sign-in cookie, or undefined. The cookie value is a credential: keep the object in
 * memory only — never log it, attach it or put it into an assertion message (02-HOME-NAV-21).
 */
export async function findAuthCookie(context: BrowserContext): Promise<Cookie | undefined> {
  return (await context.cookies()).find((cookie) => cookie.name === AUTH_COOKIE_NAME);
}

/** Names of the cookies script on the page can read (`document.cookie`); HttpOnly cookies are absent (02-HOME-NAV-27). */
export async function documentCookieNames(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    document.cookie
      .split(';')
      .map((pair) => pair.split('=')[0].trim())
      .filter((name) => name !== ''),
  );
}

/**
 * Puts a previously saved sign-in cookie back into the context (security check that sign-out
 * invalidates it, 02-HOME-NAV-21). The value is never logged.
 */
export async function replayCookie(context: BrowserContext, cookie: Cookie): Promise<void> {
  await context.addCookies([cookie]);
}
