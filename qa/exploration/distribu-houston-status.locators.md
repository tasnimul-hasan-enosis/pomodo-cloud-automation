# Locators — Distribu-Houston status check (`/` as sub_retailer_2, `/Admin/Details/283`, `/Admin/Index`)   · verified 2026-12-10 via Playwright MCP · role: sub_retailer_2, super_user

Read-only. No toggle, Save or Save Modules was clicked. Status was read from the button class (`toggle-active` = on), which is
the only state signal the app exposes (no aria-pressed).

**Current status (2026-12-10 ~19:49 UTC):** Distribu-Houston is **Enabled = on, Active = on**, its **HQ Retailer = Distribu-HQ**, and
Distribu-HQ's **Sub Retailers** list now selects **Distribu-Houston** and **Evolve**. On 2026-12-09 Houston was inactive, its HQ
Retailer was "Select a Master" and HQ had no Sub Retailers selected. ~~QA did not make this change.~~ **Corrected 2026-12-10:** QA
confirmed it enabled the sub-retailers from Distribu-HQ (drift report row Q-RTL-015); per the QA answer to Q-RTL-014 the control is
Distribu-HQ's Super User **Details** → **Sub Retailers** section (`su-hq-sub-retailers.locators.md`). Whether that also set
Houston's own Status is open (Q-RTL-016). Evolve's own HQ Retailer is
still "Select a Master". `sub_retailer_2` signs in successfully and goes **straight to My Pomodo Dashboard** (no Select a Company),
user menu "Tech Support Distribu-Houston", full navbar.

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Houston user menu | getByRole('link', { name: /Tech Support Distribu-Houston/ }) | link → img "User Image" + "Tech Support Distribu-Houston" | menu items: e-mail, Profile, Sign out (**no** Change Location/Company) |
| Houston navbar | getByRole('navigation').getByRole('link', { name: 'Inventory' }) etc. | links "Home", "Reports", "Customers", "Inventory", "Orders", "Configuration", "Support" | |
| Houston Home tiles | getByRole('link', { name: 'Dashboard' }) / 'New Order' / 'Purchase Orders' / 'POS Z Reports' / 'User Configuration' | link " Dashboard", "  New Order", " Purchase Orders", " POS Z Reports", "  User Configuration" | no Product Quick Add tile (HQ has it) |
| SU Status: Enabled | getByRole('button', { name: 'Enabled' }).first() | button " Enabled" (after generic "Status") | `.first()` because the page has other "Enabled" buttons in later tabs (Users/Messages filters). State: `toHaveClass(/toggle-active/)` |
| SU Status: Active | getByRole('button', { name: 'Active', exact: true }).first() | button " Active" | same note |
| SU HQ Retailer | `#retailer-type` second instance — **CSS justified**: combobox has no accessible name and shares the id `retailer-type` with Company Type (duplicate id). Prefer `page.getByText('HQ Retailer').locator('..').getByRole('combobox')` once verified in automation | combobox (unnamed), value "Distribu-HQ" | Houston = Distribu-HQ; Evolve = "Select a Master" |
| SU listing: Company Code | getByRole('textbox', { name: 'Company Code' }) | textbox "Company Code" | |
| SU listing: Active? | getByRole('combobox', { name: 'Active?' }) | combobox "Active?" (Active [selected], Inactive, Both) | |
| SU listing: Search | getByRole('button', { name: 'Search' }) | button " Search" | |
| SU listing empty state | getByRole('cell', { name: 'There are no retailers matching your search.' }) | text "There are no retailers matching your search." | `dis` + Inactive → empty |

## Reusable components seen
- MiniProfiler panel on every page; `mini-profiler-resources/results` returns HTTP 500 (OBS-003).
- Console: "Permissions policy violation: unload is not allowed in this document." from `bundles/commons` on every page (noise).

## States captured
- `qa/exploration/screenshots/2026-12-10-rtl-sub-retailer-2-login-succeeds.png` — Houston dashboard after login.
- `qa/exploration/screenshots/2026-12-10-rtl-su-listing-dis-inactive-empty.png` — `dis` + Active? = Inactive returns no rows.

## Triage re-check 2026-12-10 ~08:54 UTC (Playwright MCP, super_user) — activation control for automation (Q-RTL-016)

Status toggles were clicked **client-side only** to learn their behaviour, then the page was reloaded **without Save**
(state unchanged afterwards: both `toggle-active`). No Save was clicked.

| Element | Locator used in `src/pages/company-detail.page.ts` | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| SU Status: Enabled | getByRole('tabpanel').getByRole('button', { name: 'Enabled' }) | button " Enabled" after text "Status" | `<button class="btn btn-default active toggle-active">`; a click flips the class to `toggle-inactive` immediately; **no confirm dialog** |
| SU Status: Active | getByRole('tabpanel').getByRole('button', { name: 'Active' }) | button " Active" | same behaviour as Enabled |
| SU Details Save | getByRole('tabpanel').getByText('Save', { exact: true }) | generic [cursor=pointer] " Save" (also " Save & Continue", "Cancel") | `<a class="btn">` without href (same as Distribu-HQ); saves via `POST /Admin/SaveRetailer` |

Observed state at 08:54 UTC: Distribu-Houston **Enabled = on, Active = on**; its **HQ Retailer** combobox reads "Select a Master";
Distribu-HQ's **Sub Retailers**: Distribu-Houston `toggle-inactive` (unlinked — off baseline), Evolve `toggle-active`.

**Correction 2026-12-10 ~09:23 UTC:** **Enabled** carries `enable: RetailerEnabledButtonEnabled` — it is **disabled while Active is off**.
Order matters: switch on **Active → Enabled**, switch off **Enabled → Active**. A first automation attempt clicked Enabled first when
re-activating, its cleanup failed and Houston was left inactive; it was restored via MCP at 09:23 UTC (Active on, Enabled on, Save,
both `toggle-active` after reload).
