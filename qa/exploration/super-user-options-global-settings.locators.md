# Locators — Super User · Options (`/Admin/Options`) and Global Settings (`/Admin/GlobalSettings`)   · verified 2026-12-09 via Playwright MCP · role: super_user

View-only: no Add, no Save, no toggle clicked.

## Options — Retailer Groups tab

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page heading | getByRole('heading', { name: 'Options', level: 2 }) | heading "Options" [level=2] | document title "Options" |
| Tabs | getByRole('tab', { name: 'Retailer Groups' }) / getByRole('tab', { name: 'Messages' }) | tab "Retailer Groups" [expanded], tab "Messages" | |
| Add group | getByRole('button', { name: 'Add' }) | button " Add" (group "Click \"Add\" to create a new Group") | not clicked |
| Group Name | getByRole('textbox', { name: 'Group Name' }) | textbox "Group Name" | |
| Active? | getByRole('combobox', { name: 'Active? Enabled?' }) | combobox "Active? Enabled?" (Active [selected], Inactive, Both) | visible label is "Active?"; name polluted by a hidden "Enabled?" label |
| Search | getByRole('button', { name: 'Search' }) | button " Search" | |
| Clear Filter | getByRole('button', { name: 'Clear Filter' }) | button " Clear Filter" | |
| Grid caption | getByText('Groups', { exact: true }) | generic "Groups" | |
| Grid headers | getByRole('columnheader', { name: 'Group Name' }) … 'Active', 'Retailer Count', 'Edit' | columnheader "Group Name ", "Active", "Retailer Count", "Edit" | |
| Empty state | getByRole('cell', { name: 'Click Search to find the matching groups.' }) | cell "Click Search to find the matching groups." | **stays the same after a Search with 0 results** |

Live data: `POST /Admin/GetGroupData` returned `TotalCount: 0` for Active **and** Both → **no retailer groups exist** in QA.

## Options — Messages tab

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Add message | getByRole('tabpanel').getByText('Add', { exact: true }) | generic [cursor=pointer] "Add" (group "Click \"Add\" to create a new Message") | not a button role |
| Title | getByRole('textbox', { name: /^Title/ }) | textbox "Title Title *" | name duplicated by a hidden form label |
| Expired From / To | getByRole('textbox', { name: 'Expired From' }) / { name: 'Expired To' } | textbox "Expired From", "Expired To" | |
| Retailer Groups | getByRole('listbox', { name: 'Retailer Groups' }) + getByRole('button', { name: 'Select Groups' }) | listbox / button | |
| Enabled? | getByRole('combobox').filter({ has: page.getByRole('option', { name: 'Enable', exact: true }) }) | combobox (no name; options Both, Enable [selected], Disable) | no accessible name |
| Search / Clear Filter | getByRole('button', { name: 'Search' }) / { name: 'Clear Filter' } | buttons | |
| Grid headers | Title, Type, Scheduled On, Expired On, Created On, Last Updated On | columnheaders | |

## Global Settings

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Heading | getByRole('heading', { name: 'Global Settings', level: 3 }) | heading "Global Settings" [level=3] | document title "Global Settings" |
| Gift card group | getByRole('group', { name: 'Gift Card Settings' }) | group "Gift Card Settings" | |
| Gift card toggle | getByRole('button', { name: 'Enable Gift Card Check Balance Portal' }) | button "Enable Gift Card Check Balance Portal" | a **toggle**, effective only after Save Settings — never clicked |
| Save Settings | getByText('Save Settings', { exact: true }) | generic [cursor=pointer] "Save Settings" | not a button role |
| Cancel | getByText('Cancel', { exact: true }) | generic "Cancel" | |

## Reusable components seen
- Same filter-group + grid pattern as Company Listing / Inventory.
- MiniProfiler panel top-left.

## Automation-stage verification (2026-12-09 ~10:13 UTC, Playwright MCP, role: super_user) — Retailer Groups create flow

Approved scope: a `QA-AUTO-` group may be created and cleaned up. Group `QA-AUTO-explore-1209-GRP` was created, then
**deactivated** (see "No delete" below).

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Add Group dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Add Group', level: 4 }) }) | dialog (unnamed) → heading "Add Group" [level=4] | Bootstrap modal, no accessible name |
| Update Group dialog | getByRole('dialog').filter({ has: page.getByRole('heading', { name: 'Update Group', level: 4 }) }) | heading "Update Group" [level=4] | same dialog element, title changes |
| Dialog Group Name | dialog.getByRole('textbox', { name: 'Group Name' }) | textbox "Group Name" (`#group-name`) | page-level "Group Name" filter has the same name → always scope to the dialog |
| Dialog Active toggle | dialog.getByRole('button', { name: 'Active' }) | button " Active" | toggle; state = class `toggle-active` / `toggle-inactive` (no aria state). New groups default to active |
| Select Retailers | dialog.getByRole('button', { name: /^Select Retailers \(\d+ Selected\)$/ }) | button "Select Retailers (0 Selected)" | Update dialog only; not opened |
| Save | dialog.getByRole('button', { name: 'Save', exact: true }) | button "Save" | closes the dialog and refreshes the grid |
| Save & Continue / Cancel / Close | dialog.getByRole('button', { name: 'Save & Continue' }) / { name: 'Cancel' } / { name: 'Close' } | buttons | not used |
| Saved message | getByRole('alert').filter({ hasText: 'Group successfully saved.' }) | alert → "Group successfully saved." | |
| Row Edit | grid.getByRole('row').filter({ hasText: '<group>' }).getByRole('button', { name: 'Edit' }) | button " Edit" | opens Update Group |
| Empty state (after a search) | getByRole('cell', { name: 'There are no groups matching your search.' }) | cell "There are no groups matching your search." | **drift vs OBS-009:** once a group exists, a 0-result search shows this text |
| Range label | getByText(/Showing\s+\d+\s+-\s+\d+\s+of\s+\d+/) | "Showing 1 - 1 of 1" | whitespace inside the label, see listing map |

Behaviour observed:
- **No delete:** neither the grid nor the Update Group dialog offers Delete/Remove. Cleanup = deactivate (toggle Active → Save).
- **Group Name filter = whole-name match, case-insensitive:** `QA-AUTO-explore-1209-GRP` and `qa-auto-explore-1209-grp` match;
  `QA-AUTO` and `explore` (partial) return no rows.
- **Clear Filter** empties Group Name and resets Active? to Active (option value `true`) but **does not re-query**: the grid keeps the previous result.
- Active? option values: Active=`true`, Inactive=`false`, Both=`null` (request field `Active`). Search posts `POST /Admin/GetGroupData`.

## Options — Messages tab · automation-stage verification 2027-01-01 (super_user; aria snapshot of the live page, saved role session; nothing saved)

| Element | Recommended Playwright locator | Snapshot evidence | Notes |
|---|---|---|---|
| Title filter | getByRole('tabpanel').getByRole('textbox', { name: /^Title/ }) | textbox "Title Title *" | |
| Grid | getByRole('table').filter({ has: getByRole('columnheader', { name: 'Scheduled On' }) }) | 8 named headers, also Enabled and Group Count | cell "Click Search to find the matching messages." |
