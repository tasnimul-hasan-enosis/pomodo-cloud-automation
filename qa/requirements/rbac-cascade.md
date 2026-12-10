# Pomodo Cloud — Role-Based Access and Permission Cascade

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. Source: `qa/automation-plan.md` §2.2, §4.3, §4.4, §4.8, §7.

## 1. Overview

Access follows a cascade:
1. **Super User** enables top-level modules per company (Super User portal → company → Modules).
2. **Tech User** of a company sees every module enabled for the company, has technical access (Configuration → Tech
   Control, imports) and controls what each non-tech user can see and do.
3. **Non-Tech User** sees only what the tech user granted.

Features are configured **per company** (QA). The test companies are Cake & Wedding Cottage (CWC: `tech_user`,
`non_tech_user`), Distribu-HQ (`master_retailer`) and Evolve (`sub_retailer_1`).

## 2. Per-company modules are dynamic (QA decision 2026-12-10)

1. Top-level retailer modules (navbar entries such as Orders, Virtual Terminal, Inventory, Customers, Reports, Configuration) and the module-dependent Home tiles are configured **per company by the Super User** (Super User → company → **Modules** tab) and can change at any time; they are not fixed per role.
2. Tests must not assert a fixed list of navbar modules or module-dependent Home tiles for a company or role. Module
   visibility is tested only by changing a module on the Super User **Modules** tab and restoring it in a guaranteed
   `try/finally` (e.g. `05-RBAC-CAS-01`), or by the QA setup prerequisites that enable modules themselves
   (SETUP-01 Orders for CWC, SETUP-02 operational modules for Evolve).
3. For reference only (not acceptance criteria): on 2026-12-09/10 CWC showed Home, Reports, Customers, Inventory,
   Orders (after SETUP-01, with Virtual Terminal in its dropdown), Configuration, Support; Distribu-HQ the same without
   Virtual Terminal; Evolve its SETUP-02 modules.

## 3. Tech User vs Non-Tech User (same company, CWC)

1. Whatever navbar entries, Home tiles, Reports categories and Customers sub-modules the company has enabled are
   identical for both users (compared dynamically; no fixed set).
2. Configuration: the tech user sees 9 sections including **Tech Control** (Tech User Config Options, Product Import,
   Product Pricing Import, Product Markup Import, Vendor Import, Customer Import) and **R2R Copy Products**; the non-tech
   user sees 8 sections without Tech Control and without R2R Copy Products.
3. Inventory: the non-tech user's menu shows **Inventory Snapshot**; the tech user's menu does not.
4. A non-tech user opening a Tech Control route directly (`/Configuration/TechUserOptions`, `/Configuration/ProductImport`)
   sees *"This option is not valid for current user."* and no controls of that page.

## 4. Per-user permissions (Configuration → Users)

1. The Users page (`/Configuration/Employees`) lists the company's users with filters First Name, Last Name, User Name,
   User Number, Web Login Enabled, POS Login Enabled, Active, Roles; buttons **Add User**, **Search**, **Reset**.
   Grid: Last Name, First Name, User Name, User Number, Active, Web Login Enabled, POS Login Enabled, Last Activity Time.
2. The signed-in tech user is not listed among the company's users (observed at CWC).
3. A user record contains:
   - **User Roles:** Admin, Manager, Associate Manager, Sales Rep, Shipping Rep, Cashier, Purchasing.
   - **Menu Roles:** Customers, Products, Reporting, Purchase Order.
   - **Specific Roles:** Accounting, Price Change, Price Check, AR, Edit Physical Inventory, Commit Physical Inventory,
     Cloud Credit Cards, Cloud Credit Card Transaction Report, Edit Time Clock, Print Bar Code.
   - **Special Permissions:** Orders (Only Show My Orders, Allow Manual Discount On Order, Allow Changing Customer Price
     Level on Cloud Order, Allow Changing Customer Payment Term on Cloud Order), Customers (Allow Editing Account Numbers
     for Existing Customers), Purchase Orders (Allow Purchase Order Imports), Inventory (Allow Kit Price/Cost Changes,
     Allow User to Edit Other User's Line-Item on Transfer).
   - **Pomodo Cloud Logon:** Username, Cloud Password, **Enable Web Login**; **Active**.
   - Buttons **Save**, **Save & Add**, **Cancel**. Cancel closes without saving.
4. At CWC the user dialog shows tabs **Details**, **Cloud User Roles/Permissions**, **POS User Options**, **Home Widgets**.
5. Expected (cascade rule): removing a Menu Role / Specific Role from a non-tech user hides the related menu entries
   and denies direct URL access for that user. Exact mapping role → menu entry is an open question.

## 5. Direct-URL and cross-portal access

1. Retailer users opening `/Admin/Index` are redirected to the login page (session stays valid).
2. Hidden Configuration routes show "This option is not valid for current user." (non-tech).
3. Company-scoped routes that are not valid for a company type show "This option is not valid for HQ" (e.g. Price
   Check/Change and Bumpbar Configuration for Distribu-HQ).

## 6. Sessions

1. The same user may be signed in from several browsers at once; earlier sessions stay valid (verified for super_user).
2. An **Inactivity Warning** dialog ("You will be logged out in 1 minute due to inactivity…", **Resume** / **Log Out**)
   and a **Connection Issue** dialog (**Wait** / **Log Out**) exist in the layout.
3. **QA decision 2026-12-10:** **Sign out** lands on the **Welcome** page (`/`, heading "Welcome to Your Pomodo Cloud!"
   with a **Login** link top-right), not directly on the login page; Back must not reveal a protected page.
4. **Test data (QA decision 2026-12-10):** POS login is not needed for `non_tech_user` (Cake & Wedding Cottage); its
   **Enable POS Login** is switched off so the POS PIN validation does not block saving the user.

## 7. Open questions

1. Are permission changes applied immediately, after reload, or only after the affected user signs in again? (to be
   verified by serial `@cascade` tests — not in read-only discovery)
2. Which roles does `non_tech_user` hold, and which role grants Inventory Snapshot?
3. Mapping of each Menu Role / Specific Role to menu entries and routes.
4. ~~Can the Super User module override be turned off for a test company?~~ Answered 2026-12-09: the Modules tab
   controls visibility. Cake & Wedding Cottage is safe for stateful permission tests with restore.
