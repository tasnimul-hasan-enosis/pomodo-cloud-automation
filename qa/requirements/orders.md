# Pomodo Cloud — Orders

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. On 2026-12-09 Orders was enabled for **Distribu-HQ**
> (`master_retailer`) only; QA setup prerequisites (2026-12-09) also enable it for Cake & Wedding Cottage and Evolve. Source: `qa/automation-plan.md` §4.3, §4.8, §7.

## 1. Access

1. Distribu-HQ users see **Orders** in the navbar (`/Orders/Index`) and a **New Order** Home tile.
2. CWC users did not see Orders on 2026-12-09 (not enabled). **QA 2026-12-09:** Orders is enabled for Cake & Wedding
   Cottage as setup prerequisite SETUP-01 and for Evolve as part of SETUP-02 (Super User → Modules tab → Save); after
   setup their users see Orders. A company without the Orders module shows no Orders item or New Order tile.

## 2. Orders list (`/Orders/Index`, title "Orders")

1. Queue tabs with counts: **Open Orders (n)**, **Complete (n)**, **Quotes (n)**, **Deleted (n)** (all 0 in QA on
   2026-12-09).
2. Filters: Customer (with **Use Customer Selection Pop Up**), Order Number, Ref, Order Source (All), Order Date
   (Select Order Date Time Period: Today, Yesterday, This Week, Last Week, This Month, Last Month, This Year, Last Year,
   Custom), Date Created period, Last Updated period, Shipping Carrier (All Carriers), Shipping Method (All Methods),
   Total (comparison =, <, >, >=, <= + amount), Quantity of Items (comparison), Quantity Back Ordered (comparison),
   Customer Note, Item Code, Item Description.
3. Buttons: **Search**, **Clear**, **Search All Tabs**.
4. Grid columns: Type, Order Source, Order Date, Date Created, Date Last Updated, Order #, Ref, Customer, Quantity of
   Items, Total Order Price, Quantity Back Ordered, Customer Note, Shipping Carrier, Shipping Method, Open Order.
5. Grid / batch actions: **Select All**, **Uncheck Selected Items**, **Export Grid**, **Export Order Bill to
   Address**, **Export Order Ship to Address**, **Print**, **Print Both**, **Print Packing List**, **Copy Order**
   (with order type for copy: Order, Quote, Return).

## 3. Creating orders

1. The **New Order** Home tile starts a new order (form not explored).
2. Add Quote / Return / Shipment entry points were not found for Distribu-HQ; they belong to other company
   configurations (out of scope until enabled).

## 4. Data safety

**QA 2026-12-09:** Distribu-HQ, Cake & Wedding Cottage and Evolve are safe for test orders. Tests create, copy and
delete orders named `QA-AUTO-<runId>` with dedicated `QA-AUTO-` products/customers and clean up in teardown (delete →
Deleted tab). Creating orders may affect inventory quantities. Data-dependent checks create their own seed orders.

## 5. Open questions

1. New Order form fields, required fields and the save flow.
2. ~~Can tests create and delete orders in Distribu-HQ?~~ Answered 2026-12-09: yes, with `QA-AUTO-` data and cleanup (§4).
3. Are Quotes/Returns/Shipments expected to be enabled for a test company?
