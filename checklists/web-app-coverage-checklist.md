# Web Application Coverage Checklist

<!--
  Reusable checklist of IMPLICIT web behaviours that requirement documents often
  forget. The analyze-requirements skill cross-checks every feature against it and
  the explore-live-app skill probes these on the live app.
  Add / remove items for your product; keep the ID prefix so references stay stable.
-->

## A. Forms & Input Validation
- [ ] **A1** Required fields — submit empty; message per field; focus moves to first error
- [ ] **A2** Format validation — email, phone, URL, postal code, dates
- [ ] **A3** Length limits — min/max, exactly at boundary, 1 over boundary
- [ ] **A4** Numeric boundaries — 0, negative, decimals, very large numbers
- [ ] **A5** Whitespace — leading/trailing spaces trimmed; whitespace-only rejected
- [ ] **A6** Special characters & Unicode — emoji, accents, RTL text, `<script>` (rendered escaped)
- [ ] **A7** Paste, autofill & password managers work
- [ ] **A8** Double-submit protection — button disabled/idempotent on rapid clicks
- [ ] **A9** Server-side validation errors surfaced clearly (not only client-side)
- [ ] **A10** Unsaved-changes warning when navigating away from a dirty form

## B. UI States
- [ ] **B1** Empty state — no data yet; helpful message + call to action
- [ ] **B2** Loading state — skeleton/spinner; no layout jump
- [ ] **B3** Error state — API failure shows friendly message + retry
- [ ] **B4** Partial data / very long text — truncation, wrapping, tooltips
- [ ] **B5** Large data sets — pagination / infinite scroll / virtualisation
- [ ] **B6** Success feedback — toast/confirmation after create/update/delete
- [ ] **B7** Disabled vs hidden controls behave consistently

## C. Roles, Permissions & Security
- [ ] **C1** Each role sees only permitted menus/actions
- [ ] **C2** Direct URL access to forbidden pages is blocked (403/redirect), not just hidden
- [ ] **C3** Users cannot read/modify other users' data (IDOR via URL/ID change)
- [ ] **C4** Logout clears session; back button does not reveal protected pages
- [ ] **C5** Session timeout / expired token handled gracefully (redirect to login, return URL)
- [ ] **C6** Login lockout / rate limiting after repeated failures
- [ ] **C7** Passwords masked; sensitive data not in URLs or console
- [ ] **C8** Concurrent sessions / same user in two tabs

## D. Navigation & Routing
- [ ] **D1** Browser back/forward preserves expected state
- [ ] **D2** Deep links / refresh on any page work
- [ ] **D3** 404 page for unknown routes
- [ ] **D4** Breadcrumbs / active nav item reflect location
- [ ] **D5** External links open safely (new tab, `rel="noopener"`)

## E. Responsive & Cross-Browser
- [ ] **E1** Mobile (≈375px), tablet (≈768px), desktop (≥1280px) layouts
- [ ] **E2** No horizontal scroll; touch targets ≥ 44px on mobile
- [ ] **E3** Navigation collapses to a usable mobile menu
- [ ] **E4** Orientation change keeps state
- [ ] **E5** Chromium, Firefox, WebKit (Safari) parity for critical flows

## F. Accessibility (WCAG 2.2 AA basics)
- [ ] **F1** Full keyboard operation; visible focus; logical tab order
- [ ] **F2** Every input has a programmatic label
- [ ] **F3** Images have meaningful alt text (decorative ones empty)
- [ ] **F4** Colour contrast ≥ 4.5:1 for text
- [ ] **F5** Dialogs trap focus and return focus on close; Esc closes
- [ ] **F6** Errors announced to screen readers (aria-live / role=alert)
- [ ] **F7** Page titles and heading hierarchy are meaningful

## G. Data Integrity & Lists
- [ ] **G1** Create → appears in list; update → reflected everywhere; delete → confirmation + removed
- [ ] **G2** Search — exact, partial, case-insensitive, no results, special chars
- [ ] **G3** Sort & filter — each column/filter, combined filters, reset (column sorting and empty-grid messages are app-wide standards: `REQ-GRID-001/002` in `qa/standards/`, register `grid-register.md`; inherit them, do not re-derive)
- [ ] **G4** Data persists after refresh / re-login
- [ ] **G5** Timezone, date & number/currency formatting per locale

## H. Files & Media
- [ ] **H1** Upload — allowed types, size limit, invalid type, cancel, progress
- [ ] **H2** Download / export — correct content, filename, encoding

## I. Performance & Resilience (smoke level)
- [ ] **I1** Key pages load in acceptable time on a normal connection
- [ ] **I2** Slow network (throttled) — loaders shown, no duplicate requests
- [ ] **I3** Offline / network drop mid-action handled
- [ ] **I4** No console errors on critical flows

## J. Content & Localisation
- [ ] **J1** Spelling / grammar / consistent terminology
- [ ] **J2** Translations complete; layout survives longer strings
- [ ] **J3** Legal: cookie consent, privacy/terms links
- [ ] **J4** Emails / notifications triggered with correct content (if applicable)
