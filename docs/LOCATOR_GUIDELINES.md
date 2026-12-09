# Locator Guidelines

Good locators describe elements **the way a user perceives them**, so tests survive refactors
and double as accessibility checks.

## Priority order

| # | Locator | Use when | Example |
|---|---|---|---|
| 1 | `getByRole(role, { name })` | Almost always — buttons, links, inputs, headings, dialogs, rows | `getByRole('button', { name: 'Save changes' })` |
| 2 | `getByLabel(text)` | Form fields with a `<label>` / `aria-label` | `getByLabel('Email address')` |
| 3 | `getByPlaceholder(text)` | Inputs with no label (also log an a11y observation) | `getByPlaceholder('Search products')` |
| 4 | `getByText(text)` | Non-interactive content, messages | `getByText('Your order has been placed')` |
| 5 | `getByTestId(id)` | No accessible handle exists, or text is dynamic/translated | `getByTestId('cart-badge')` |
| 6 | CSS | Last resort — add a comment explaining why | `locator('[data-state="open"]')` |
| ✖ | XPath, `:nth-child`, generated classes (`.css-1x2y3z`) | **Never** | — |

## Rules
- **Verified, not guessed:** every locator must come from a Playwright MCP `browser_snapshot`
  and be recorded in `qa/exploration/<page>.locators.md` before it is used in code.
- **Scope instead of index:** `table.rowContaining('Order #123').getByRole('button', { name: 'Edit' })`
  instead of `.nth(3)`.
- **Filter by content:** `page.getByRole('listitem').filter({ hasText: 'Backpack' })`.
- **Exact vs regex:** use exact strings for stable copy; case-insensitive regex (`/save/i`) only
  when wording varies legitimately.
- **Web-first assertions:** `await expect(locator).toBeVisible()` retries automatically — never use
  `waitForTimeout`, and avoid `isVisible()` in assertions.
- **No `force: true`:** if a click needs force, the element is covered — find out why (it may be a bug).

## Enforcement
`eslint.config.mjs` fails the build on XPath, positional CSS, `waitForTimeout`, `force`, element
handles, and `page.pause()`, and warns on raw locators. Run `npm run lint`.

## Reading an MCP snapshot

```
- form "Login":
  - textbox "Username"
  - textbox "Password"
  - button "Login"
```
→ `getByRole('textbox', { name: 'Username' })`, `getByRole('button', { name: 'Login' })`.
A textbox whose name comes only from a placeholder → `getByPlaceholder('Username')`, plus an
accessibility observation ("input has no visible label").
