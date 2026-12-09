# Pomodo Cloud — Configuration

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. Source: `qa/automation-plan.md` §4.3, §4.4, §4.8.

## 1. Configuration page (`/Configuration/Index`, title "Pomodo Configuration")

The page groups settings in collapsible sections (accordions). Every configuration sub-page repeats the section list
on the side. Sections and links observed for the CWC tech user:

1. **Company Control:** Your Pomodo Account Details (`/Configuration/Locations`), Company Details, Tax Groups, Payment
   Types & Credit Cards, Accounting.
2. **User Control:** Users (`/Configuration/Employees`), Custom Data Employees.
3. **Report & Receipt Control:** Receipt Control, Report Control.
4. **Order/Sales Control:** Order Custom Data, Order Entry, Auto Process, Cloud POS.
5. **Customer Control:** Customer Custom Data, Additional Contact Custom Roles, Customer Portal, Recurring Billing,
   Additional Customer Config Options, Customer Wizards, Customer Loyalty (CWC only; Distribu-HQ has **Account
   Receivable Options** instead).
6. **Product & Inventory Control:** Products Custom Data, Price Levels, Additional Product Config Options, Markups,
   Purchase Order Stages, Custom Transfer References, Package Types, Product Low Stock Email Notification, Physical
   Inventory (CWC only), Product Quick Add Config, Unit of Measure, Product Wizards, Discount Pricing, R2R Copy Products
   (tech users only).
7. **Shipping & Delivery Control:** Shipping Configuration, Bumpbar Configuration, Shipping Carriers & Methods.
8. **Pomodo POS Control:** POS Registers & Sync Options, POS Register Options, POS Home Screen.
9. **Tech Control** (tech users only): Tech User Config Options, Product Import, Product Pricing Import, Product Markup
   Import, Vendor Import, Customer Import.

## 2. Role and company rules

1. Non-tech users do not see **Tech Control** or **R2R Copy Products**; opening those routes directly shows "This
   option is not valid for current user."
2. Company-type rules: for Distribu-HQ, **Bumpbar Configuration** shows "This option is not valid for HQ".

## 3. Selected pages

1. **Your Pomodo Account Details:** filter Company Code, Company Name, **Search**, **Reset**; grid Code, Name,
   Address, City, State, # of Registers; **Update Company** dialog.
2. **Company Details** (Distribu-HQ): heading with the company name; tabs Contact Info, Data Usage, Time Zone, Barcode
   Printing; Company Email (**Save Company Email**), Company Name, Company Logo; API Info (API Status, Enabled
   Endpoints, **View the Partner API documentation**).
3. **Users:** see the RBAC brief (filters, grid, user record sections).
4. **Tech User Config Options:** sections Gift Card (Generate Pomodo Gift Card Numbers, Import Gift Card Numbers),
   **Enable Tender Surcharge**, **Enable Tender Surcharges with triPOS**, file uploads (**Enable Inventory / Customer /
   User / Purchase Order File Uploads**, Storage Tier), **Enable Generic Upload**, **Enable Fintech Upload**, API
   partners (**Add Partner**), Requisition Printing Group and Printers. Each section has **Save & Continue** / **Cancel**.
5. **Product Import:** **First Pass**, **Second Pass**, **Update Departments & Categories**, **Update Weighted Avg.
   Cost**, **Import Local File**, **Cancel**. Imports change shared data (QA-safe companies only, with cleanup).
6. **R2R Copy Products:** tabs Copy Products, History, Package Type Mapping; **Select Retailer to Copy From**, product
   filters, **Copy Price**, **Copy Cost**, **Copy Product**, **Use Package Type Mappings**.
7. **Customer Loyalty** (CWC): tabs Configuration, Products; Points Earned, Reward Name/Points, **Active at POS**,
   **Active in Cloud**, Round-Down / Round-Up, **Allow Multiple Redemptions in One Transaction**.
8. **Account Receivable Options** (Distribu-HQ): tabs Payment Terms, Statements, Other options; **Add Payment Terms**,
   Days Due After This Date / Invoice Date, Footer on Customer Statement, **Show Balance Forward**.
9. **Bumpbar Configuration** (CWC): heading "Bumpbar, Delivery Bumpbar".

## 4. Safety

1. Saving any configuration changes shared QA data. Automated tests may only save when the TC defines a restore step.
   **QA 2026-12-09:** Cake & Wedding Cottage, Distribu-HQ and Evolve are safe for saves with restore and for `QA-AUTO-`
   test data with cleanup. Imports run only with `QA-AUTO-` rows that can be removed afterwards; tender/credit-card
   settings stay manual.
2. Evolve gets **Configuration** through setup prerequisite SETUP-02 (QA 2026-12-09).

## 5. Open questions

1. ~~Is there a sandbox company where configuration saves and imports are allowed?~~ Answered 2026-12-09: Cake &
   Wedding Cottage, Distribu-HQ, Evolve (§4). Still open: how an import is reverted.
2. Expected validation rules for configuration forms (required fields, limits) — not observed.
