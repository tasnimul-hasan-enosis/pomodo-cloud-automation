# Pomodo Cloud — Super User Portal (System Administration)

> **Derived baseline.** Pomodo Cloud is an existing application with no external requirement document. This brief
> records the behaviour observed in the live QA environment (`BASE_URL`) on 2026-12-09, read-only, plus QA review
> notes from the same day. Source: `qa/automation-plan.md` §4.2, §4.4, §4.8, §7. Anything not observed is listed as an
> open question, not as a requirement.

## 1. Overview

The Super User (`super_user`) signs in on the same login page as retailer users (`LOGIN_PATH`) and lands in a
separate portal titled **System Administration**. The portal controls every company (retailer) globally.

## 2. Access

1. After signing in, the Super User lands on **System Administration** (`/Admin/Index`).
2. The portal navbar shows **Home**, **Options**, **Global Settings** and the user menu labelled with the user's name.
3. A retailer user (tech or non-tech) who opens `/Admin/Index` directly does not see the portal. Observed behaviour:
   redirect to the login page with `ReturnUrl=%2FAdmin%2FIndex`; the retailer session stays valid.

## 3. Company Listing (Home)

1. The Home page shows a **Company Listing** grid, 10 rows per page, with paging links and a "Showing X - Y of N" label.
2. Filters: **Id**, **Name**, **Account Number**, **Company Code**, **Active?** (Active / Inactive / Both, default
   Active), **Group Names** (multi-select via **Select Group Names**). Buttons: **Search**, **Reset**, **Add**.
3. A letter bar (**All**, **0-9**, **A**–**Z**) filters companies by first character.
4. Grid columns (sortable): Name, Account Number, Type, Company Code, Available Registers, POS Version(s) Used, Last
   Sync Date, POS TriPOS Version(s), POS PIN Pad and Firmware Version(s), POS Standalone PIN Pad, # of Users Allotted,
   Purchased Space (GB).
5. Company **Type** values seen: **Single**, **HQ**, **Sub**.
6. Searching by Company Code `dis` with Active? = Both returns Distribu-HQ (HQ, `dishq`), Evolve (Sub, `diswh`) and
   Distribu-Houston (Sub, `dismn`). All three are Active (QA 2026-12-10: Evolve and Distribu-Houston enabled from
   Distribu-HQ). With the default Active filter, inactive companies (49 on 2026-12-10, e.g. Allied Seals Inc., `asi`)
   are not listed; with Inactive or Both they are.
7. **Reset Cache** button is available on the Home page.
8. Clicking a company name opens its detail page (`/Admin/Details/<id>`); **Add** opens `/Admin/Details/0`.

## 4. Company detail

1. Tabs: **Details**, **Contact Info**, **Users**, **Modules**, **Currency**, **Accounting**, **Misc Config**, **Sync
   Account**, **Registers**, **Imports**, **Credit Cards**, **R2R Copy Product**, **Messages**.
2. Details tab: **General Information** with Account #, Name *, Company Code *, Description, Company Type * (e.g. HQ
   Retailer / Sub), Group Names, **Enabled** and **Active** toggle buttons, Company Image upload.
3. The heading shows the company name (e.g. **Distribu-HQ**).

## 5. Modules (module enablement)

1. The Modules tab lists modules in sections: Reports, Core Modules, Inventory, Products & Inventory, Company Control,
   User Control, Order/Sales Control, Customer Control, Shipping & Delivery Control, Desktop Pos, Business Monitor,
   Warehouse, Support, Package Types, Cloud Credit Cards, Age Verification, E-Commerce.
2. Items marked `*` are "Module not yet available".
3. A **Save Modules** button saves the selection.
4. In QA the tab shows: *"For testing purposes, the system is configured to allow access to all modules. You can still
   save changes here, but no matter what is set, the company can access all modules."*
5. Module enablement controls which top-level modules a retailer's users see (**QA 2026-12-09**, despite the banner
   text): *Super User → search retailer → Modules tab → enable → Save Modules*. De-selecting and saving hides the module.
6. **QA setup prerequisites (QA 2026-12-09):** SETUP-01 enables **Orders** for Cake & Wedding Cottage; SETUP-02 enables
   the operational modules (Inventory, Customers, Orders, Reports, Configuration; exact items confirmed in Stage 3) for
   Evolve. They are applied once per environment, only when missing, and are not restored after a run.
7. **Safe companies (QA 2026-12-09):** Cake & Wedding Cottage, Distribu-HQ and Evolve may be changed by stateful tests
   (with restore) and may hold `QA-AUTO-` test data (with cleanup).

## 6. Options and Global Settings

1. **Options** (`/Admin/Options`) has tabs **Retailer Groups** and **Messages**. Retailer Groups: filter **Group Name**,
   **Active? Enabled?**, **Search**, **Clear Filter**, **Add**; grid Group Name, Active, Retailer Count, Edit.
2. **Global Settings** (`/Admin/GlobalSettings`) has one action: **Enable Gift Card Check Balance Portal**.

## 7. Non-functional notes

- The Company Listing load is slow in QA (~6.5 s server time observed).
- The QA build shows a MiniProfiler timing widget on every page.

## 8. Open questions

1. ~~Can the "all modules accessible" override be turned off for one test company?~~ Answered 2026-12-09: toggles control
   visibility (§5.5).
2. ~~Which tabs may be changed safely in QA (sandbox company)?~~ Answered 2026-12-09: Cake & Wedding Cottage, Distribu-HQ
   and Evolve (§5.7). Creating or deleting whole companies stays out of scope.
3. Expected behaviour when a retailer user opens a Super User route: redirect to login (observed) or an access-denied page?
