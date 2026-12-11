**Test Environment**
- **Environment:** `QA`
- **Application URL:** `https://qa.pomodocloud.com`
- **Build / Release Version:** `1.0.7.1` (footer "Version: 1.0.7.1" on the signed-out Welcome page)
- **Browser & Version:** `Google Chrome 158.0.8127.108`
- **OS / Viewport:** `Windows 11 (build 10.0.26100) (1440x900)`

**Bug Title:** Super User cannot reach or toggle module items on a company's Modules tab with the keyboard, and the items do not expose a checked state

**Severity:** S3 - Medium

**Steps To Reproduce:**

1. Navigate to https://qa.pomodocloud.com
2. Click **Login**, sign in as the Super User with valid credentials and click **Log in**
3. On the **Company Listing**, type "Distribu-HQ" in **Name**, click **Search** and click the company name "Distribu-HQ"
4. Click the **Modules** tab and wait until the module sections (Reports, Core Modules, …) are shown
5. Using only the keyboard, press **Tab** repeatedly from the **Modules** tab (at least 20 times)
6. Observe where the keyboard focus goes after the last tab ("Messages"), and whether any module item (for example "Orders" in **Core Modules**) or **Save Modules** is ever focused
7. With a screen reader (or the browser's accessibility inspector, Elements → Accessibility), inspect the item "Orders" in **Core Modules**
8. Leave the page without clicking **Save Modules** (nothing is changed)

**Observed Behavior:**

Keyboard focus moves through the tabs (Details … Messages) and then leaves the page content and goes back to the browser
and the navbar (Home, Options, Global Settings, Super User). None of the module items in the 17 sections (137 items on
Distribu-HQ) and not the **Save Modules** button ever receive focus, so **Space** or **Enter** cannot turn any item on or
off; "Orders" stays selected (green with a check mark). The browser's accessibility inspector shows no button, checkbox or switch for
"Orders" and no selected/not selected state, so a screen reader cannot announce it; the state is shown only by colour and the check-mark icon. Keyboard-only users cannot
change or save a company's modules.

**Expected Behavior:**

Every module item and the **Save Modules** button can be reached with **Tab**. A focused module item turns on or off
with **Space** (or **Enter**). Each item is announced as a checkbox (or switch) with its name and whether it is selected,
so keyboard and screen-reader users can see and change a company's modules.

**Attachment(s):**

Screenshot(s):
- `qa/bugs/attachments/BUG-004/BUG-004-1.png` (automated re-run: Modules tab of Distribu-HQ)
- `qa/bugs/attachments/BUG-004/BUG-004-2.png` (manual check 2026-12-10: focus on the last tab "Messages"; the next Tab press leaves the page instead of reaching the module items)

Video(s): `qa/bugs/attachments/BUG-004/BUG-004.mp4`

<!-- Internal tracking (QA only; keep below the reporter-facing format above) -->

Tracking:

- Requirement source: REQ-SU-018 (P1) — qa/requirements/super-user-portal.md §5.1 (Modules tab lists module sections) via scenario SC-SU-046 (qa/analysis/super-user-portal.analysis.md, implicit coverage checklist F1 Keyboard / F2 accessible names and states; related suspected defect D4). No written accessibility rule; expected behaviour from the checklist and WCAG 2.1 (2.1.1 Keyboard, 4.1.2 Name, Role, Value).
- Linked test case / run: 04-SU-MOD-06 · `tests/features/super-user/modules-tab.spec.ts:52` (annotation `bug: BUG-004`; test "04-SU-MOD-06: Module items are keyboard operable and expose their checked state"; asserts focus, Space toggle and checkbox/switch role; stays failing while the defect exists) · failed in RUN-20261210T130204 and in every earlier recorded run · triage verify-run 2026-12-10: failed 3/3 with all three checks failing each time; finalize verification re-run 2026-12-10: failed 3/3 again ("module item receives keyboard focus", "Space toggles the focused module item", "module item exposes a checkbox/switch role"). Playwright MCP 2026-12-10: 137 module items are `<a>` without href/tabindex/role/aria state; 60 Tab presses from the **Modules** tab never focused a module item or **Save Modules**; Space on "Orders" left it selected. Nothing was saved. No trace attached (QA instruction: traces contain cookies/sign-in traffic).
- Environment and build: qa · https://qa.pomodocloud.com · 1.0.7.1 · Google Chrome 158.0.8127.108 · Windows 11 (build 10.0.26100), 1440x900.
- Severity rationale (accessibility): keyboard-only and screen-reader users cannot use the Modules tab at all, but it is an internal Super User admin screen and mouse users are not affected (workaround: use a mouse).
- Confidence Score: 85%. Re-run 3/3 twice and steps UI-walked verbatim on 2026-12-10; expected behaviour inferred from checklist F1/F2 and WCAG 2.1, not a written requirement.
- Steps UI walk-through: walked verbatim by super_user on 2026-12-10 (Distribu-HQ, read-only; nothing saved). Steps changed: the former step "Try to move focus to Orders and press Space" could not be done by keyboard (no item is focusable), so it was folded into step 6 and a "leave without saving" step was added. Step 5-6: 40 Tab presses cycled Details … Messages → browser/navbar → tabs again; no module item or Save Modules was focused. Step 7: "Orders" has no role and no checked/selected state in the accessibility tree.
- Verification status: Verified by S M Tasnimul Hasan on 2026-12-10
- Promoted from: BUG-DRAFT-004 on 2026-12-10 → BUG-004
