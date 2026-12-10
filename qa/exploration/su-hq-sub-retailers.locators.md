# Locators — Super User · Distribu-HQ Details tab · Sub Retailers section  (`/Admin/Details/282`)   · verified 2026-12-10 via Playwright MCP · role: super_user

Read-only pass for **Q-RTL-014** (QA decision: sub-retailers are enabled for the HQ from the Super User portal, on
**Distribu-HQ** `/Admin/Details/282` → **Details** tab → right-hand **Sub Retailers** section). The toggles were **located only**.
No toggle, **Save**, **Save & Continue** or **Cancel** was clicked. The only page change was scrolling and hiding the
MiniProfiler panel (client-side only) for the screenshot.

**Current state (2026-12-10 ~06:57 UTC):** in Distribu-HQ's Sub Retailers list exactly **2 of 122** items are selected:
**Distribu-Houston** and **Evolve** (`toggle-active`, green with a check icon). Distribu-HQ's own **Status** = **Enabled** on,
**Active** on; Company Type = HQ; Company Code `dishq`.

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Company heading | getByRole('heading', { name: 'Distribu-HQ', level: 2 }) | heading "Distribu-HQ" [level=2] | wait for it (data loads by AJAX); an empty h2 precedes it |
| Details tab | getByRole('tab', { name: 'Details' }) | tab "Details" | selected by default (no `aria-expanded` until re-selected) |
| Sub Retailers heading | getByRole('tabpanel').getByRole('heading', { name: 'Sub Retailers', level: 4 }) | heading "Sub Retailers" [level=4] | right-hand column (`col-lg-4`, x ≈ 951 px at 1440 px width); General Information is left, Company Image middle |
| Sub Retailers section | `const subRetailers = page.getByRole('tabpanel').locator('div', { has: page.getByRole('heading', { name: 'Sub Retailers', level: 4 }) }).last()` | heading "Sub Retailers" + 122 item generics | same "innermost div with the heading" pattern as the Modules sections (`super-user-company-detail.locators.md`) |
| Sub-retailer toggle: Distribu-Houston | `subRetailers.locator('a', { hasText: /^\s*Distribu-Houston\s*$/ })` (CSS tag + text) | generic [cursor=pointer] → generic "" (check icon) + text "Distribu-Houston" | **CSS justified:** `<a class="btn btn-default … toggle-active" data-bind="toggle: Selected">` **without href → no role, not focusable**; `getByText('Distribu-Houston')` alone is ambiguous (hidden option / grid copies in other tabs) |
| Sub-retailer toggle: Evolve | `subRetailers.locator('a', { hasText: /^\s*Evolve\s*$/ })` | generic [cursor=pointer] → "" + text "Evolve" | same pattern |
| Toggle selected state | `await expect(toggle).toHaveClass(/toggle-active/)`; unselected = `/toggle-inactive/` | selected items render a check-icon child in the snapshot (`fa-check` visible); unselected items are plain generics " <name>" | **no aria-pressed / aria-checked** (same as D9 / OBS-014) |
| Status: Enabled | getByRole('tabpanel').getByRole('button', { name: 'Enabled' }) | button " Enabled" (after generic "Status") | Distribu-HQ = `toggle-active` |
| Status: Active | getByRole('tabpanel').getByRole('button', { name: 'Active' }) | button " Active" | Distribu-HQ = `toggle-active`; `exact: true` matches 0 (icon glyph in the name) |
| Save | getByRole('tabpanel').getByText('Save', { exact: true }) | generic [cursor=pointer] → "" + text "Save" | `<a class="btn btn-default" data-bind="click: SaveChanges">` no href → no button role. **Below all 122 items** (scroll needed). Not clicked |
| Save & Continue | getByRole('tabpanel').getByText('Save & Continue') | generic [cursor=pointer] "Save & Continue" | `data-bind="click: SaveAndContinue"`. Not clicked |
| Cancel | getByRole('tabpanel').getByText('Cancel', { exact: true }) | generic [cursor=pointer] "Cancel" | `data-bind="click: goBackToList"`. Not clicked |

## Reusable components seen
- Toggle-button pattern (`<a class="btn toggle-active|toggle-inactive" data-bind="toggle: Selected">`) — same as Modules items and
  Status buttons → reuse `toggle.component.ts` (state from class).
- MiniProfiler panel (`.profiler-results`) on every page; hide with Alt+P before clicking (OBS-003). Console: 2 errors on load
  (MiniProfiler / known noise, not investigated further).
- Super User navbar: Home (`/Admin/Index`), Options, Global Settings, user menu "Super User PomodoTech".

## States captured
- `qa/exploration/screenshots/2026-12-10-rtl-su-hq-details-sub-retailers-houston-evolve-selected.png` — Details tab: Status
  Enabled + Active on (left), Sub Retailers (right) with **Distribu-Houston** and **Evolve** selected.
- Contrast with 2026-12-09 (`super-user-company-detail.locators.md`): then **none** of the 122 items was selected.
