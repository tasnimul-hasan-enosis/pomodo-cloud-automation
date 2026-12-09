# Pomodo Cloud — Inventory

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. Features are scoped to the companies where they are enabled.
> Source: `qa/automation-plan.md` §4.3, §4.8.

## 1. Inventory landing page (`/Inventory/Index`)

Sub-modules listed per user:

| Sub-module (route) | CWC tech | CWC non-tech | Distribu-HQ |
|---|---|---|---|
| Products (`/Inventory/Products`) | ✔ | ✔ | ✔ |
| Product Quick Add (`/Inventory/ProductQuickAdd`) | ✔ | ✔ | ✔ |
| Price Check/Change (`/Inventory/PriceCheck`) | ✔ | ✔ | ✖ "This option is not valid for HQ" |
| Purchase Orders (`/Inventory/PurchaseOrders`) | ✔ | ✔ | ✔ |
| Inventory Transfer In/Out (`/Inventory/AllTransfers`) | ✔ | ✔ | ✔ |
| Buy Down/Price Changes (`/Inventory/BuyDown`) | ✔ | ✔ | ✔ |
| Vendors (`/Inventory/Vendors`) | ✔ | ✔ | — |
| Manufacturers (`/Inventory/Manufacturers`) | — | — | ✔ |
| Departments & Categories (`/Inventory/Departments`) | ✔ | ✔ | ✔ |
| Inventory Snapshot (`/Inventory/InventoryValueBatch`) | — (page opens by URL) | ✔ | ✔ |
| Location Quantities (`/Inventory/LocationQuantities`) | — | — | ✔ |
| Physical Inventory (`/Inventory/PhysicalInventories`) | ✔ | ✔ | — |

Shared Bar Codes is not enabled for any test company (out of scope until enabled).

## 2. Products

1. Filters: Item Code, Description, Department, Category (via **Select Categories** / **Multi-Category**), Sub
   Category, Manufacturer, Product Type (Standard, Non-Inventory, Auto-Return), Package Type, Active? (Active,
   Inactive, Both).
2. Buttons: **Add**, **Search**, **Clear Filter**, **Export Grid**; **Product Search Grid Options** (Show … column
   toggles + **Save**).
3. Grid columns: Item Code, Description, Department, Category, Sub Category, Manufacturer, Product Type, Pkg Type,
   Active, Qty on Hand, Qty Committed, PO/Transfer/Return Qty, Avg Price.
4. The grid shows no products until **Search** is clicked.
5. Known label issue: the Manufacturer filter's label reads "Department" (D3).

## 3. Product Quick Add

1. **Scan Barcode or Enter Item Code followed by "Enter"**, **Pick Product Style**, **Next**, **Clear**.
2. Product entry: Item Code* (Bar Code), Item Description, Department, Category, Manufacturer, Pkg Type, Vendor,
   Vendor Cost; **Save Products**, **Add Products to PO**, **Add Category**, **Add Manufacturer**.

## 4. Price Check/Price Change (CWC)

1. **Full Product Search** with Item Code, Description, Department, Category, Package Type, Product Type, Active?;
   **Only Show Sellable Products**, **Include All Products in Package Family**, **Search**, **Reset**.
2. Price edit: Cloud / POS prices, **Save & Continue**, **Save**, **Cancel**; a **Warning** dialog exists.

## 5. Purchase Orders

1. Filters: Order Date, PO #, Vendor, Status, Drop Shipped, Stage, Order/Quote #, Item code, Product description,
   Customer/Company, Reference, Time Period Type, From/To.
2. Buttons: **Search**, **Reset**, **Copy PO**, create with **Manual** / **Help**, **Purchase Orders Grid Options**.

## 6. Inventory Transfers

1. Filters: Transfer #, Requested By, Date Created, Date Completed, # of Products, Status, Type, To/From Name, Item
   Code, Item Description, Custom Transfer Reference, Serial #, Line Item Cost.
2. Buttons: **Search**, **Reset**, **Export Grid**, **Copy Transfer**, **Transfers Grid Options**.

## 7. Buy Down/Price Changes

1. Fields: Buy Down Type, Buy Down Value, Buy Down Name, Department, Category, Item Code, Description, Package Type,
   Current/Saved Base Price ranges.
2. Buttons: **Create Buy Down**, **Remove Buy Down**, **Only Show Current Buy Downs**, **Select All for Bulk Action**,
   **Exempt all Price Levels from Buy Downs**, **Search**, **Reset**.

## 8. Vendors, Manufacturers, Departments & Categories

1. Vendors (CWC): filters Code, Name, Account #, Active?; **Add**, **Search**, **Clear Filter**, **Export Grid**.
2. Manufacturers (Distribu-HQ): filters Name, Code, Active?; **Add**, **Search**, **Reset**.
3. Departments & Categories: tabs **Departments** and **Sub Category**; filters Department, Active, Sub Category,
   Name, Category; **Add**, **Search**, **Reset**, **Export Data**, **Associate with Category**.

## 9. Inventory Snapshot, Location Quantities, Physical Inventory

1. Inventory Snapshot: Auto Batch Frequency, BatchId, Total Weighted Avg Cost Value, Location (HQ), Start/End Date;
   **Create Snapshot**, **Search**, **Reset**, **Save PDF**, **Email PDF**.
2. Location Quantities (Distribu-HQ): product filters; per-location Qty on Hand / Qty Committed columns; grid shows
   "Click search to find" until searched.
3. Physical Inventory (CWC): Physical Inventory #, Description, Status, Open/Close Date Search Range; **Add**,
   **Search**, **Reset**, **Export Grid**.

## 10. Data safety

Creating or changing products, prices, buy downs, POs, transfers, snapshots and physical inventories changes shared
QA data. Such TCs must create uniquely named test data (`QA-AUTO-…`) and clean up, or stay read-only.

## 11. Open questions

1. Can tests create and delete products / vendors / POs in the test companies?
2. Validation rules (required fields, unique Item Code) for Add forms.
3. Why does Inventory Snapshot appear in the non-tech menu but not the tech menu?
