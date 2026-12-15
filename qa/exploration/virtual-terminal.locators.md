# Locators — Pomodo Virtual Credit Card Terminal  (`/VirtualTerminal/ProcessCCTransaction`)   · verified 2026-12-10 via Playwright MCP · role: tech_user

Read-only: only the **Transaction Type** combobox was set to "Sale" (client-side state, nothing posted). **Process**, **Close**,
**Manual**, **Swipe** and **Override Duplicate** were never clicked. Reached through the CWC **Orders** dropdown → **Virtual
Terminal** (see `app-shell.locators.md`). F5 on the page keeps the session (158 ms).

The page is a Knockout view with two modes. On load it shows the **invoice step** (`Mode() != INIT_PAGE_MODE`); the card-entry
controls (Cardholder Information, AVS, Custom Fields, Manual, Swipe, Override Duplicate) are in the DOM but **hidden** and are
only shown after **Process** opens the hosted-checkout step. QA environment banner: "You are currently in Test Mode."

| Element | Recommended Playwright locator | Snapshot evidence (role "name") | Notes |
|---|---|---|---|
| Page marker | expect(page).toHaveTitle('Pomodo Virtual Credit Card Terminal') | Page Title: Pomodo Virtual Credit Card Terminal | |
| Heading | getByRole('heading', { name: 'Pomodo Virtual Credit Card Terminal', level: 3 }) | heading "Pomodo Virtual Credit Card Terminal" [level=3] | **do not use getByText**: a hidden `<h3>` with the same text (INIT mode) comes first in the DOM, so `getByText(...).first()` never becomes visible (verified timeout). The role locator skips the hidden one |
| Test-mode banner | getByText('You are currently in Test Mode.') | text "You are currently in Test Mode." | QA only |
| Fieldset | getByRole('group', { name: 'Transaction Information' }) | group "Transaction Information" | |
| Transaction Type | getByLabel('* Transaction Type') / getByRole('combobox', { name: '* Transaction Type' }) | combobox "* Transaction Type" → options "" (selected), "Sale" | required (* in label). Selecting "Sale" enables **Process** |
| Dollar Amount | getByRole('spinbutton', { name: '* Dollar Amount' }) | spinbutton "* Dollar Amount" = "0" (prefix "$") | required |
| Other Charge Rate (%) | getByRole('spinbutton', { name: 'Other Charge Rate (%)' }) | spinbutton "Other Charge Rate (%)" = "0" (suffix "%") | **was "Rate (%)" in REQ-HOME-020** |
| Other Charge (display) | getByText('Other Charge', { exact: true }) | generic "Other Charge" + generic "$0.00" | read-only value; **"Gratuity Amount" label exists but is hidden** |
| Total Amount (display) | getByText('Total Amount', { exact: true }) | generic "Total Amount" + generic "$0.00" | read-only value, not an input |
| Other Charge label (display row) | getByRole('group', { name: 'Transaction Information' }).getByText('Other Charge', { exact: true }).last() | generic "Other Charge" (sibling of generic "$0.00") | verified 2026-12-15 (tech_user): **2 visible matches** — the first is the `CustomChargeName` span inside the "Other Charge Rate (%)" label, the last is the display-row label |
| Display values ($0.00) | getByRole('group', { name: 'Transaction Information' }).getByText('$0.00', { exact: true }) | generic "$0.00" ×2 (Other Charge, Total Amount) | verified 2026-12-15: exactly 2, both visible on load |
| Process | getByRole('button', { name: 'Process' }) | button "Process" [disabled] → enabled after Transaction Type = Sale | **never click** (opens the payment step / real gateway) |
| Close | getByRole('button', { name: 'Close' }) | button "Close" | not clicked (`click: Close`) |

## Hidden on the invoice step (DOM only, not in the accessibility tree)
`legend` Cardholder Information → label **Cardholder Name**; `legend` AVS → **Address (House Number only)**, **Zip Code**;
`legend` Custom Fields; buttons **Manual** (`toggle: ManualChosen`), **Swipe** (`toggle: SwipeChosen`), **Override Duplicate**
(`toggle: OverrideDuplicate`); label **Gratuity Amount**. They cannot be asserted without pressing **Process**.

## Reusable components seen
- Shell navbar (CWC) with Orders dropdown; MiniProfiler panel (Alt+P); global overlays (`overlays.locators.md`).
- Network on load: `VirtualTerminal/GetVirtualTerminalConfigurationAndInitialization`, `VirtualTerminal/GetCustomFieldsForHostedCheckoutTransaction`.

## States captured
- Initial: Transaction Type empty, Dollar Amount 0, Other Charge Rate 0, Other Charge $0.00, Total $0.00, Process disabled.
- After Transaction Type = Sale: Process enabled; nothing else changes.
- Screenshot: `qa/exploration/screenshots/2026-12-10-home-vt-invoice-step-fields.png`.
