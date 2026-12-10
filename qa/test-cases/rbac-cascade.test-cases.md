# Pomodo Cloud test cases

Source analysis: `qa/analysis/rbac-cascade.analysis.md` · Last synced with live app: 2026-12-10 (Stage 3 exploration, applied by QA review 2026-12-10) · Owner: QA

## Group 01 - Visibility matrix by role and company

Source: `qa/requirements/rbac-cascade.md`, §2.1-§2.4, §3.1, §3.3. Group precondition: Baseline = state after the QA setup prerequisites SETUP-01 (Orders for Cake & Wedding Cottage) and SETUP-02 (operational modules for Evolve), `07-SU-SET-01/02` (QA 2026-12-09); re-recorded in Stage 3. Read-only. **QA decision 2026-12-10:** Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Group 01 therefore keeps only role-invariant checks (`01-RBAC-VIS-05` parity, `01-RBAC-VIS-06` Inventory Snapshot); fixed per-company lists (`-01`…`-04`) are deprecated.. Roles sign in with their saved sessions.

### 01-RBAC-VIS-01 - CWC Tech User navbar, tiles, Reports and Customers

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Revised 2026-12-09 per review: SETUP-01 enables Orders for Cake & Wedding Cottage, so the navbar now includes **Orders** (was: no Orders entry).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in as Tech User on **My Pomodo Dashboard**. |
| Requirements | REQ-RBAC-002, REQ-RBAC-005 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Home**, **Reports**, **Customers**, **Inventory**, **Orders**, **Virtual Terminal**, **Configuration**, **Support** are shown. |
| 2 | Read the Home tiles. | Tiles **Dashboard**, **Purchase Orders**, **Product Quick Add**, **POS Z Reports**, **User Configuration** are shown. |
| 3 | Open **Reports**. | Nine categories are shown: Sales, Customer, Inventory, E-mail, POS, User, Accounting, Delivery Bumpbar, Custom. |
| 4 | Open **Customers**. | The **Customer List** sub-module is shown. |

### 01-RBAC-VIS-02 - CWC Non-Tech User navbar, tiles and Inventory Snapshot

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Clarification needed: Q-ORD-017 — after SETUP-01, whether the Non-Tech User also sees **Orders** may depend on the user record (Special Permissions: Orders); the Orders entry is recorded, not asserted, until answered.
>
> Revised 2026-12-09 per review: SETUP-01 enables Orders for Cake & Wedding Cottage (was: no Orders entry asserted).

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | SETUP-01 applied (`07-SU-SET-01`). Signed in as Non-Tech User on **My Pomodo Dashboard**. |
| Requirements | REQ-RBAC-002, REQ-RBAC-005, REQ-RBAC-008 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Home**, **Reports**, **Customers**, **Inventory**, **Virtual Terminal**, **Configuration**, **Support** are shown; presence of **Orders** is recorded (Q-ORD-017). |
| 2 | Read the Home tiles. | Tiles **Dashboard**, **Purchase Orders**, **Product Quick Add**, **POS Z Reports**, **User Configuration** are shown. |
| 3 | Open the **Inventory** menu. | The menu includes **Inventory Snapshot**. |

### 01-RBAC-VIS-03 - Distribu-HQ Master Retailer navbar and tiles

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Signed in as Master Retailer on **My Pomodo Dashboard**. |
| Requirements | REQ-RBAC-003, REQ-RBAC-005 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Home**, **Reports**, **Customers**, **Inventory**, **Orders**, **Configuration**, **Support** are shown; there is no **Virtual Terminal** entry. |
| 2 | Read the Home tiles. | Tiles **Dashboard**, **Purchase Orders**, **Product Quick Add**, **POS Z Reports**, **User Configuration** and **New Order** are shown. |

### 01-RBAC-VIS-04 - Evolve Sub-Retailer navbar and tiles

> Deprecated 2026-12-10: asserted a hardcoded navbar / Home-tile set. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role. Visibility is covered dynamically by the toggle-and-restore tests (`05-RBAC-CAS-01`, `04-SU-MOD-07`, `01-ORD-ADD-03`), the setup checks (`07-SU-SET-01/02`) and the Tech vs Non-Tech parity check (`01-RBAC-VIS-05`) (QA decision).
>
> Revised 2026-12-09 per review: Q-RBAC-008 answered — SETUP-02 enables operational modules for Evolve (was: only Home and Support, observed 2026-12-09 before setup).

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in as Sub-Retailer 1 and **Evolve** selected on **Select a Company**. |
| Requirements | REQ-RBAC-004, REQ-RBAC-005 |
| Priority | P1 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the navbar. | **Home**, **Inventory**, **Customers**, **Orders**, **Reports**, **Configuration** and **Support** are shown [exact set TBD — verify in exploration after SETUP-02]. |
| 2 | Read the Home tiles. | The tile set matches the Stage 3 recording after SETUP-02 [tiles TBD — verify in exploration]. |

### 01-RBAC-VIS-05 - Tech and Non-Tech Users see the same CWC navbar, tiles, Reports and Customers

> Revised 2026-12-10 per review (QA decision): compares Tech vs Non-Tech **dynamically** — whatever navbar entries and Home tiles the Tech User sees (from the candidate set) must match for the Non-Tech User; no module list is hardcoded. Reports categories and Customers sub-modules are compared only when that module is shown to both users.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/` |
| Precondition | Both users signed in separately. |
| Requirements | REQ-RBAC-006 |
| Priority | P1 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Tech User record which navbar entries and Home tiles are shown; if **Reports** / **Customers** are shown, record the Reports categories / Customers sub-modules. | Values recorded (no fixed set is expected). |
| 2 | As Non-Tech User record the same sets. | Navbar, tiles, Reports categories and Customers sub-modules are identical to Tech User (a difference in **Orders** only is recorded per Q-ORD-017, not failed). |

### 01-RBAC-VIS-06 - Inventory Snapshot menu entry differs per user

> Clarification needed: Q-RBAC-002 — which role grants Inventory Snapshot is unknown; visibility is per user, not a strict hierarchy.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | Both users signed in separately. |
| Requirements | REQ-RBAC-008 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Tech User open the **Inventory** menu. | **Inventory Snapshot** is not listed. |
| 2 | As Non-Tech User open the **Inventory** menu. | **Inventory Snapshot** is listed. |

## Group 02 - Tech vs Non-Tech Configuration

Source: `qa/requirements/rbac-cascade.md`, §3.2. Group precondition: Cake & Wedding Cottage; read-only (no import or save is submitted).

### 02-RBAC-CFG-01 - Tech User Configuration shows 9 sections including Tech Control

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in as Tech User. |
| Requirements | REQ-RBAC-007 |
| Priority | P0 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration**. | Nine sections are shown, including **Tech Control** and **R2R Copy Products**. |
| 2 | Expand **Tech Control**. | Links **Tech User Config Options**, **Product Import**, **Product Pricing Import**, **Product Markup Import**, **Vendor Import**, **Customer Import** are present. |

### 02-RBAC-CFG-02 - Non-Tech User Configuration shows 8 sections without Tech Control

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Index` |
| Precondition | Signed in as Non-Tech User. |
| Requirements | REQ-RBAC-007 |
| Priority | P0 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration**. | Eight sections are shown; **Tech Control** and **R2R Copy Products** are not present. |

### 02-RBAC-CFG-03 - Tech User opens every Tech Control page and R2R Copy Products

> Clarification needed: Q-RBAC-006 — route paths of the Tech Control pages are taken from live exploration.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Tech User; open only, nothing is submitted. |
| Requirements | REQ-RBAC-007, REQ-RBAC-009 |
| Priority | P1 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open each link under **Tech Control** (**Tech User Config Options**, **Product Import**, **Product Pricing Import**, **Product Markup Import**, **Vendor Import**, **Customer Import**) and **R2R Copy Products**. | Each page renders its own controls and never shows "This option is not valid for current user." |

## Group 03 - Direct URL denial and access

Source: `qa/requirements/rbac-cascade.md`, §3.4, §5.1-§5.3. Group precondition: Routes are opened by typing the URL directly; denial messages must render without the page controls.

### 03-RBAC-DEN-01 - Non-Tech User opens Tech User Config Options by URL

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/TechUserOptions` |
| Precondition | Signed in as Non-Tech User. |
| Requirements | REQ-RBAC-009 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/TechUserOptions` directly. | The page shows "This option is not valid for current user." and none of the Tech User Config Options controls. |

### 03-RBAC-DEN-02 - Non-Tech User opens Product Import by URL

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/ProductImport` |
| Precondition | Signed in as Non-Tech User. |
| Requirements | REQ-RBAC-009 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/ProductImport` directly. | The page shows "This option is not valid for current user." and no import controls. |

### 03-RBAC-DEN-03 - Non-Tech User opens the remaining Tech Control and R2R routes by URL

> Clarification needed: Q-RBAC-006 — only two routes were observed; route paths come from live exploration and the HTTP status of denial is undefined.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Non-Tech User. |
| Requirements | REQ-RBAC-009 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the Product Pricing Import, Product Markup Import, Vendor Import, Customer Import and R2R Copy Products routes directly. | Each shows "This option is not valid for current user." (or a documented denial) and no controls. |

### 03-RBAC-DEN-04 - Master Retailer opens HQ-invalid routes

> Revised 2026-12-09 per review: routes confirmed in live exploration (`/Inventory/PriceCheck`, `/Configuration/BumpbarConfigure`), automation plan §4.8.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Master Retailer (HQ company). |
| Requirements | REQ-RBAC-011 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the **Price Check/Change** route `/Inventory/PriceCheck` directly. | The page shows "This option is not valid for HQ" and no page controls. |
| 2 | Open the **Bumpbar Configuration** route `/Configuration/BumpbarConfigure` directly. | The page shows "This option is not valid for HQ" and no page controls. |

### 03-RBAC-DEN-05 - Retailer roles opening /Admin/Index are not given the portal

> Clarification needed: Q-RBAC-005 — redirect to login (observed) vs access denied is the intended behaviour is unconfirmed; the portal not being rendered is asserted.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) then Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) then Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Admin/Index` |
| Precondition | Each role signed in separately. |
| Requirements | REQ-RBAC-010 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As each of Tech User, Non-Tech User, Master Retailer and Sub-Retailer 1 open `/Admin/Index` directly. | The portal content is not shown. Observed: redirect to login with `ReturnUrl=%2FAdmin%2FIndex`. |
| 2 | After each, open `/`. | The retailer session is still valid. |

### 03-RBAC-DEN-06 - Unauthenticated user cannot open Configuration > Users

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Not signed in. |
| Requirements | REQ-RBAC-010 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/Employees` while not signed in. | The login page is shown; no user data is displayed. |

### 03-RBAC-DEN-07 - Sign out then Back does not reveal a protected page

> Revised 2026-12-10 per review (QA decision): **Sign out** lands on the **Welcome** page with a **Login** link top-right (was: the login page).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Tech User on a protected page. |
| Requirements | REQ-RBAC-010 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Use the user menu **Sign out**. | The signed-out **Welcome** page is shown at `/` (heading "Welcome to Your Pomodo Cloud!", **Login** link top-right). |
| 2 | Press the browser Back button. | The protected page is not revealed; a signed-out page (Welcome or login) is shown and no company data is displayed. |

### 03-RBAC-DEN-08 - Sub-Retailer 1 opens routes missing from its navbar

> Clarification needed: Q-RBAC-007 — the correct denial behaviour is undefined; a denial or not-found response is expected, never data or a server error.
>
> Revised 2026-12-09 per review: after SETUP-02 Reports, Customers, Configuration and Orders are enabled for Evolve, so the routes under test are those of modules still missing from Evolve's navbar (was: `/MyHub/Index`, `/Customers/Index`, `/Configuration/Index`, `/Orders/Index`).

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in as Sub-Retailer 1 (Evolve). |
| Requirements | REQ-RBAC-004 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/VirtualTerminal/ProcessCCTransaction` and each other route of a module not in Evolve's navbar after SETUP-02 [route list TBD — verify in exploration] one by one. | Each shows a denial or not-found response; no module data and no stack trace is shown. |

### 03-RBAC-DEN-09 - Sub-Retailer 1 opens Inventory without a server error

> Revised 2026-12-09 per review: Q-RBAC-007 resolved for this route — SETUP-02 enables Inventory for Evolve, so a working Inventory page is expected (was: denial or working page). The HTTP 500 observed before setup (suspected D1) is not drafted as a bug in this phase.

| Field | Value |
| --- | --- |
| Role | Sub-Retailer 1 — Evolve (`sub_retailer_1`, credentials from .env) |
| Environment | `BASE_URL` + `/Inventory/Index` |
| Precondition | SETUP-02 applied (`07-SU-SET-02`). Signed in as Sub-Retailer 1 (Evolve). |
| Requirements | REQ-RBAC-004 |
| Priority | P1 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Inventory/Index` directly and from the **Inventory** navbar entry. | The Inventory page renders with its sub-module list; no HTTP 500 and no stack trace is shown. |

### 03-RBAC-DEN-10 - Tech User opens Orders and Master Retailer opens Virtual Terminal by URL

> Deprecated 2026-12-09: SETUP-01 enables Orders for Cake & Wedding Cottage, so step 1 no longer tests a missing module. Replaced by `03-RBAC-DEN-12` (Master Retailer → Virtual Terminal) and `01-ORD-ADD-05` (Orders by URL while disabled for CWC).
>
> Clarification needed: Q-RBAC-007 — expected denial behaviour is undefined; the Virtual Terminal route is `/VirtualTerminal/ProcessCCTransaction`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Each role signed in separately. |
| Requirements | REQ-RBAC-002, REQ-RBAC-003 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Tech User open `/Orders/Index` directly. | No working Orders page is shown. |
| 2 | As Master Retailer open the Virtual Terminal route `/VirtualTerminal/ProcessCCTransaction` directly. | No working Virtual Terminal page is shown. |

### 03-RBAC-DEN-11 - Tech User opens Inventory Snapshot by URL

> Clarification needed: Q-RBAC-002 — the page opens by URL although the menu entry is hidden; whether that is intended (hidden vs denied) is undefined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in as Tech User; the Snapshot route is `/Inventory/InventoryValueBatch`. |
| Requirements | REQ-RBAC-008, REQ-RBAC-006 |
| Priority | P3 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the Inventory Snapshot route `/Inventory/InventoryValueBatch` directly. | Outcome recorded (observed: the page opens); the expected rule is pending Q-RBAC-002. |

### 03-RBAC-DEN-12 - Master Retailer opens Virtual Terminal by URL

> Clarification needed: Q-RBAC-007 — expected denial behaviour is undefined; a denial or not-found response is expected, never a working page, data or a server error.

| Field | Value |
| --- | --- |
| Role | Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` + `/VirtualTerminal/ProcessCCTransaction` |
| Precondition | Signed in as Master Retailer; Virtual Terminal is not in the Distribu-HQ navbar. Read-only. |
| Requirements | REQ-RBAC-003 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the Virtual Terminal route `/VirtualTerminal/ProcessCCTransaction` directly. | No working Virtual Terminal page is shown; no stack trace is disclosed. |

## Group 04 - Users and role definitions

Source: `qa/requirements/rbac-cascade.md`, §4.1-§4.4. Group precondition: Cake & Wedding Cottage, Configuration > Users (`/Configuration/Employees`). Read-only unless marked @cascade. Cake & Wedding Cottage is QA-safe (Q-RBAC-012 answered 2026-12-09): stateful TCs change the `non_tech_user` record with a verified restore, run serially, and never create users outside the `QA-AUTO-` prefix.

### 04-RBAC-USR-01 - Users page shows filters, buttons and grid columns

> Revised 2026-12-10 per review: Stage 3 — CWC has **no Roles filter** (it exists only in the Super User Users tab); the last grid column is **Last Activity Time(Web)** (was: Roles filter listed, "Last Activity Time"); the allotted-users counter was added.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User. |
| Requirements | REQ-RBAC-012, REQ-RBAC-013 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open **Configuration** > **Users**. | Heading **Users**; **Add User** with "Number of Allotted Users: <n>"; filters **First Name**, **Last Name**, **User Name**, **User Number**, **Web Login Enabled** (default Both), **POS Login Enabled** (default Both), **Active** (default Active) and buttons **Search**, **Reset** are present; there is no **Roles** filter. |
| 2 | Read the grid header and rows. | Columns **Last Name**, **First Name**, **User Name**, **User Number**, **Active**, **Web Login Enabled**, **POS Login Enabled**, **Last Activity Time(Web)** are shown; the company users are listed ("Showing 1 - 7 of 7" on 2026-12-10) and the signed-in Tech User is not among them. |

### 04-RBAC-USR-02 - Combined user filters return the intersection and Reset clears them

> Revised 2026-12-10 per review: the **Roles** filter does not exist at CWC; step 1 uses the three status filters only.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User. |
| Requirements | REQ-RBAC-012 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Set **Active** = Active, **Web Login Enabled** = Yes and **POS Login Enabled** = Yes and click **Search**. | Only users matching all three filters are listed (on 2026-12-10: the two users with Web Login Enabled = Yes). |
| 2 | Click **Reset**. | The filters are cleared. |

### 04-RBAC-USR-03 - User search with no match shows an empty grid

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User. |
| Requirements | REQ-RBAC-012 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `zzzz-no-such` in **First Name** and click **Search**. | The grid is empty with an empty state; no error is shown. |

### 04-RBAC-USR-04 - User search handles special characters safely

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User. |
| Requirements | REQ-RBAC-012 |
| Priority | P3 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Enter `<script>alert(1)</script>` in **First Name** and click **Search**. | No script executes, the value is escaped and no HTTP 500 occurs. |

### 04-RBAC-USR-05 - User record shows roles, permissions and logon settings

> Revised 2026-12-10 per review: Stage 3 at CWC — Special Permissions → Orders has three items; **Allow Changing Customer Payment Term on Cloud Order** is not offered at CWC (Distribu-HQ shows it, so the list is company-dependent). Exact group names and the Specific Roles inclusion hints were added.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User; open a non-Tech user record and do not save. |
| Requirements | REQ-RBAC-014, REQ-RBAC-015, REQ-RBAC-016, REQ-RBAC-017, REQ-RBAC-018 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open a user record (heading "User Details: <username>"), open the **Cloud User Roles/Permissions** tab and read **User Roles**. | **Admin**, **Manager**, **Associate Manager**, **Sales Rep**, **Shipping Rep**, **Cashier**, **Purchasing** are present. |
| 2 | Read **Menu Roles**. | **Customers**, **Products**, **Reporting**, **Purchase Order** are present. |
| 3 | Read **Specific Roles**. | **Accounting**, **Price Change**, **Price Check**, **AR**, **Edit Physical Inventory**, **Commit Physical Inventory**, **Cloud Credit Cards**, **Cloud Credit Card Transaction Report**, **Edit Time Clock**, **Print Bar Code** are present, each with its hint (e.g. Accounting "Requires the Reports role.", Price Change "Included in Admin, Manager, Associate Manager, Products"). |
| 4 | Read **Special Permissions**. | The note "Users must have at least one role in order to use special permissions." and the groups Orders: **Only Show My Orders**, **Allow Manual Discount On Order**, **Allow Changing Customer Price Level on Cloud Order**; Customers: **Allow Editing Account Numbers for Existing Customers**; Purchase Orders: **Allow Purchase Order Imports**; Inventory: **Allow Kit Price/Cost Changes**, **Allow User to Edit Other User's Line-Item on Transfer**. |
| 5 | Open the **Details** tab and read the logon section. | Group **Pomodo Cloud Logon** with **Username**, **Cloud Password** ("- Managed by User") and the **Enable Web Login** toggle; group **Cloud and POS** with the **Active** toggle. |

### 04-RBAC-USR-06 - User dialog shows its four tabs

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User; open a user record and do not save. |
| Requirements | REQ-RBAC-020 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the dialog tabs and click each. | Tabs **Details**, **Cloud User Roles/Permissions**, **POS User Options**, **Home Widgets** are present and open. |

### 04-RBAC-USR-07 - Cancel closes the user dialog without saving

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User; open a user record. No save is performed. |
| Requirements | REQ-RBAC-019 |
| Priority | P1 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Read the dialog buttons. | **Save**, **Save & Add** and **Cancel** are present. |
| 2 | Change a text field and click **Cancel**. | The dialog closes. |
| 3 | Reopen the same user record. | The change was not saved. |

### 04-RBAC-USR-08 - Closing the user dialog with Esc or outside click

> Clarification needed: Q-RBAC-014 — unsaved-change behaviour (warning or silent discard) is not defined.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User; no save is performed. |
| Requirements | REQ-RBAC-019 |
| Priority | P3 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Change a field and press Esc (then repeat clicking outside the dialog). | The behaviour is recorded; nothing is saved. |

### 04-RBAC-USR-09 - Save with empty required fields creates no user

> Clarification needed: Q-RBAC-014 — required fields and validation messages are unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Add User dialog open and empty. Restore: confirm no user was created. |
| Requirements | REQ-RBAC-019 |
| Priority | P2 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click **Add User** and then **Save** with required fields empty. | Per-field required messages are shown and no user is created. |

### 04-RBAC-USR-10 - Double-click on Save creates one change only

> Revised 2026-12-09 per review: Q-RBAC-012 answered — Cake & Wedding Cottage is QA-safe; the `non_tech_user` record is used with a verified restore.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | The `non_tech_user` record in Cake & Wedding Cottage, original values recorded. Change a non-permission field only (e.g. a contact field). Restore: set the user back to the recorded original values. |
| Requirements | REQ-RBAC-019 |
| Priority | P3 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open the Non-Tech User's record, change a contact value and double-click **Save**. | One save occurs; no duplicate user or error. |
| 2 | Restore the original value and save. | The original value is shown. |

### 04-RBAC-USR-11 - Non-Tech User cannot manage user permissions

> Clarification needed: Q-RBAC-009 — whether a non-tech user may open Configuration > Users is undefined; the rule asserted is that no self-granting of permissions is possible.

| Field | Value |
| --- | --- |
| Role | Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Non-Tech User; no save is performed. |
| Requirements | REQ-RBAC-012 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Open `/Configuration/Employees` directly. | The page is denied, or its controls do not allow granting permissions; outcome recorded. |
| 2 | If a user record opens, look for **Save**. | The non-tech user cannot save permission changes for themselves. |

### 04-RBAC-USR-12 - Disabled web login refuses sign-in

> Clarification needed: Q-RBAC-015 — the refusal message and effect on an open session are unknown.
>
> Revised 2026-12-09 per review: Q-RBAC-012 answered — Cake & Wedding Cottage is QA-safe; the Non-Tech User is used with a verified restore.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | The `non_tech_user` record has **Enable Web Login** on. Restore: set **Enable Web Login** and **Active** back on and verify the Non-Tech User can sign in. |
| Requirements | REQ-RBAC-018 |
| Priority | P2 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Tech User turn **Enable Web Login** off for the Non-Tech User and save. | The setting is saved. |
| 2 | Try to sign in as the Non-Tech User (fresh context). | Sign-in is refused. |
| 3 | Restore **Enable Web Login** (and **Active** if changed) and sign in again. | Sign-in succeeds. |

### 04-RBAC-USR-13 - Non-Tech User permission baseline matches the recorded state

> Revised 2026-12-10 per review: new TC — Stage 3 recorded the `non_tech_user` baseline; cascade TCs (Group 05) restore to it and use this TC as the restore check.
>
> Revised 2026-12-10 per review (QA decision): POS login is not needed — **Enable POS Login** is switched off on `non_tech_user` (one-time test-data change) so the POS PIN validation ("The point of sale PIN must contain only digits and be 4 digits in length.") no longer blocks saving; the baseline now includes it (read on the **POS User Options** tab, step 3).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` + `/Configuration/Employees` |
| Precondition | Signed in as Tech User. Read-only: open the `non_tech_user` record, close it with **Cancel**. |
| Requirements | REQ-RBAC-014, REQ-RBAC-015, REQ-RBAC-016, REQ-RBAC-017, REQ-RBAC-018 |
| Priority | P1 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Click the Non-Tech User's row (Cathy C, User Number 5) and read the **Details** tab. | **Enable Web Login** on and **Active** on; Home Page **Show Quick Links on home page** on, **Show Dashboard on home page** off. |
| 2 | Open **Cloud User Roles/Permissions**. | **User Roles**: only **Manager** selected; **Menu Roles**: none selected; **Specific Roles**: none selected; **Special Permissions**: only **Allow User to Edit Other User's Line-Item on Transfer** selected. |
| 3 | Open the **POS User Options** tab and read **POS Logon Details**. | **Enable POS Login** is off. |
| 4 | Click **Cancel**. | The dialog closes; nothing is saved. |

## Group 05 - Permission cascade

Source: `qa/requirements/rbac-cascade.md`, §1.1-§1.3, §4.5, §7. Group precondition: All TCs change shared permission or module state and run serially in `serial-state`. QA 2026-12-09: Cake & Wedding Cottage is the QA-safe company (Q-RBAC-012) and Super User module toggles control visibility (Q-RBAC-004). Permission TCs change the `non_tech_user` record and restore it; module TCs never remove **Orders** (SETUP-01). **QA decision 2026-12-10:** `05-RBAC-CAS-*` may temporarily change the `non_tech_user` roles at Cake & Wedding Cottage only inside the `@cascade` (`serial-state`) phase; every such TC restores the baseline (**User Roles** = **Manager** only, no Menu or Specific Roles) in a guaranteed `try/finally` / `afterEach` cleanup and verifies it with `04-RBAC-USR-13`.

### 05-RBAC-CAS-01 - Super User disables a module and company users lose it

> Revised 2026-12-09 per review: Q-RBAC-004 answered — Modules tab toggles control visibility; runs on Cake & Wedding Cottage (QA-safe).

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) then Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Cake & Wedding Cottage; the module under test is in both users' navbar and is not **Orders** (SETUP-01). Restore: re-enable the module, save and verify it is back for both users. |
| Requirements | REQ-RBAC-001 |
| Priority | P1 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Super User search **Cake & Wedding Cottage**, open the **Modules** tab, de-select one module and click **Save Modules**. | The selection is saved. |
| 2 | As Tech User and Non-Tech User of that company read the navbar. | The module entry is not shown for either user. |
| 3 | Restore the module and save. | The entry is shown again. |

### 05-RBAC-CAS-02 - Removing a Menu Role hides the menu entries and denies the URL

> Clarification needed: Q-RBAC-001 — whether changes apply immediately, after reload or after re-login.
>
> Clarification needed: Q-RBAC-003 — role-to-menu mapping is unknown.
>
> Revised 2026-12-09 per review: Q-RBAC-012 answered — the `non_tech_user` record in Cake & Wedding Cottage (QA-safe) is used with a verified restore.
>
> Revised 2026-12-10 per review: Stage 3 — the `non_tech_user` baseline has **no Menu Roles** (User Roles = **Manager** only, `04-RBAC-USR-13`), so there is nothing to remove, and **Manager** would keep the modules visible anyway (Specific Roles hints: "Included in Admin, Manager, …"). The TC now sets up a Menu-Role-only user first (was: "remove one Menu Roles entry"). Toggles are `<a>` elements without role; see `qa/exploration/cwc-users-permissions.locators.md`.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | `04-RBAC-USR-13` passes (baseline: **Manager** only, no Menu Roles). Setup: deselect **Manager**, select **Menu Roles** → **Customers** and **Reporting**, **Save**; as the user confirm **Customers** and **Reports** are in the navbar. Restore: select **Manager** only (no Menu Roles), **Save**, and re-run `04-RBAC-USR-13`. |
| Requirements | REQ-RBAC-021, REQ-RBAC-015 |
| Priority | P1 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | As Tech User open the user, **Cloud User Roles/Permissions** tab, deselect **Menu Roles** → **Customers** and click **Save**. | The change is saved (reopening the user shows **Customers** off, **Reporting** on). |
| 2 | As that user (fresh page) read the navbar and open `/Customers/Index` directly. | **Customers** is hidden and the direct URL is denied; **Reports** is still shown. |
| 3 | Restore the baseline and verify. | `04-RBAC-USR-13` passes and the original navbar is shown again. |

### 05-RBAC-CAS-03 - Removing all Menu Roles of a user

> Clarification needed: Q-RBAC-003 — the expected state with no visible modules is undefined.
>
> Revised 2026-12-10 per review: the baseline already has no Menu Roles (`04-RBAC-USR-13`); the boundary case is now "no roles at all", reached by deselecting the only User Role **Manager** (was: "remove all Menu Roles"). The dialog notes "Users must have at least one role in order to use special permissions."

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | `04-RBAC-USR-13` passes. Restore: select **Manager** only, **Save**, and re-run `04-RBAC-USR-13`. |
| Requirements | REQ-RBAC-021 |
| Priority | P2 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Deselect **User Roles** → **Manager** (no User, Menu or Specific Role remains) and click **Save**. | The save outcome is recorded (saved, or a validation message). |
| 2 | As the user open the app. | The resulting menu and Home are recorded; the Special Permission **Allow User to Edit Other User's Line-Item on Transfer** has no effect without a role. |
| 3 | Restore the baseline. | `04-RBAC-USR-13` passes and the original menu is shown. |

### 05-RBAC-CAS-04 - Permission change takes effect for a signed-in user

> Clarification needed: Q-RBAC-001 — timing of the effect is unknown.
>
> Revised 2026-12-10 per review: same setup as `05-RBAC-CAS-02` (baseline has no Menu Roles to remove).

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Setup as in `05-RBAC-CAS-02` (**Menu Roles** → **Customers** and **Reporting** only); the Non-Tech User is signed in. Restore: select **Manager** only, **Save**, and re-run `04-RBAC-USR-13`. |
| Requirements | REQ-RBAC-021 |
| Priority | P2 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | While the user is signed in, deselect **Menu Roles** → **Customers** as Tech User and click **Save**. | The change is saved. |
| 2 | In the user session reload, navigate, then sign in again. | The point where **Customers** disappears is recorded. |

### 05-RBAC-CAS-05 - User, Menu and Specific Role combinations

> Clarification needed: Q-RBAC-003 — role-to-menu mapping unknown beyond the hints the dialog shows.
>
> Clarification needed: Q-RBAC-011 — effect and combination of User Roles unknown.
>
> Revised 2026-12-10 per review: the Specific Roles hints shown in the dialog are recorded as the documented part of the mapping; restore is the `04-RBAC-USR-13` baseline (was: "original roles").

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | `04-RBAC-USR-13` passes. Restore: select **Manager** only, **Save**, and re-run `04-RBAC-USR-13`. |
| Requirements | REQ-RBAC-014, REQ-RBAC-015, REQ-RBAC-016 |
| Priority | P3 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Select only **Admin**; then **Admin** with all **Menu Roles** off; then **Cashier** with **Price Change**; check the menu after each. | The menu effect is documented per combination and compared with the hints (Price Change "Included in Admin, Manager, Associate Manager, Products"; Price Check "Included in Admin, Manager, Associate Manager, Products, Purchasing, Sales Rep, Price Change"; Cloud Credit Cards "Included in Admin, Manager, Associate Manager (Enables Order Credit Cards and/or Virtual Terminal)"). |
| 2 | Restore the baseline. | `04-RBAC-USR-13` passes and the original menu is shown. |

### 05-RBAC-CAS-06 - Permission change in a second tab does not corrupt the first session

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | The `non_tech_user` record (CWC, QA-safe); two tabs as the same Tech User. Restore: re-grant the removed permission. |
| Requirements | REQ-RBAC-022 |
| Priority | P3 |
| Tags | @regression @rbac @cascade |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | In tab 1 change a permission of the Non-Tech User and save; in tab 2 keep using the app. | Tab 2 is not logged out and no data is corrupted. |

## Group 06 - Sessions and dialogs

Source: `qa/requirements/rbac-cascade.md`, §6.1, §6.2. Group precondition: Idle and connection timings are unknown (Q-RBAC-010); timing TCs are excluded from the default run.

### 06-RBAC-SES-01 - Concurrent Super User sessions both stay valid

| Field | Value |
| --- | --- |
| Role | Super User (`super_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Two isolated browser contexts. |
| Requirements | REQ-RBAC-022 |
| Priority | P2 |
| Tags | @regression @smoke @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Sign in as Super User in context A and again in context B. | Both sign-ins succeed. |
| 2 | In context A open `/Admin/Options`. | The page opens; session A is still valid. |

### 06-RBAC-SES-02 - Concurrent sessions for retailer roles

> Clarification needed: Q-RBAC-013 — concurrent sessions are verified only for Super User; behaviour for other roles is unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) then Non-Tech User — Cake & Wedding Cottage (`non_tech_user`, credentials from .env) then Master Retailer — Distribu-HQ (`master_retailer`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Two isolated contexts per role. |
| Requirements | REQ-RBAC-022 |
| Priority | P3 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | For each role sign in from two contexts and use both. | Both sessions stay valid (behaviour recorded). |

### 06-RBAC-SES-03 - Inactivity Warning Resume keeps the session

> Clarification needed: Q-RBAC-010 — idle time before the warning is unknown; not timed in the default run.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in; idle period TBD. |
| Requirements | REQ-RBAC-023 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Stay idle until the **Inactivity Warning** appears ("You will be logged out in 1 minute due to inactivity...") and click **Resume**. | The dialog closes and the session stays valid. |

### 06-RBAC-SES-04 - Inactivity Warning Log Out ends the session

> Clarification needed: Q-RBAC-010 — idle time before the warning is unknown; not timed in the default run.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in; idle period TBD. |
| Requirements | REQ-RBAC-023 |
| Priority | P2 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Stay idle until the **Inactivity Warning** appears and click **Log Out**. | The session ends and the login page is shown. |

### 06-RBAC-SES-05 - Inactivity Warning dialog is keyboard accessible

> Clarification needed: Q-RBAC-010 — idle time before the warning is unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in; idle period TBD. |
| Requirements | REQ-RBAC-023 |
| Priority | P3 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | With the dialog open press Tab repeatedly. | Focus stays in the dialog and **Resume** / **Log Out** are keyboard operable. |
| 2 | Press Esc. | The behaviour is recorded. |

### 06-RBAC-SES-06 - Connection Issue dialog offers Wait and Log Out

> Clarification needed: Q-RBAC-010 — what triggers the Connection Issue dialog and the effect of Wait are unknown.

| Field | Value |
| --- | --- |
| Role | Tech User — Cake & Wedding Cottage (`tech_user`, credentials from .env) |
| Environment | `BASE_URL` |
| Precondition | Signed in; connection loss is simulated (trigger TBD). |
| Requirements | REQ-RBAC-024 |
| Priority | P3 |
| Tags | @regression @rbac |

| # | Steps | Expected result |
| --- | --- | --- |
| 1 | Simulate a connection loss on a page. | The Connection Issue dialog with **Wait** and **Log Out** appears. |
| 2 | Click **Log Out**. | The session ends. |
