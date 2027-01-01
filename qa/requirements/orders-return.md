# Pomodo Cloud — Orders → Return

Source: **no client requirement exists.** Everything below was observed read-only on the QA app on 2027-01-01
(build 1.0.8.0): live pages and the page's own client code. No return record was created, saved, processed, printed
or deleted. Treat it as a description, not as the intended rule; the open points are `Q-ORD-030` to `Q-ORD-038` in
`qa/analysis/orders.analysis.md`.

**Limit of this document:** no company tested has a single Return record (Cake & Wedding Cottage: no orders at all;
Evolve: 0 returns among 357 queue records; Distribu-HQ: 0 among 73). Anything that needs a real return is unverified.

## 1. Entry points

| Company (role) | Add Return | Copy Order type list has Return | Return records |
| --- | --- | --- | --- |
| Cake & Wedding Cottage (`tech_user`, `non_tech_user`) | yes | yes | 0 |
| Evolve (`sub_retailer_1`) | yes | not read | 0 |
| Distribu-HQ (`master_retailer`) | no (no Add buttons) | yes | 0 |

## 2. Data-changing controls — never click in a read-only session

| Control | What the page code does |
| --- | --- |
| **Add Return** (`click: AddReturn`) | `_createOrder(3)` → `POST /Orders/CreateOrder` with `type=3`, **at once, no confirmation**, then opens `/Orders/Return/{id}` |
| **Copy Order** with type **Return** | `POST /Orders/CopyOrder` with `id`, `orderType` |
| **Return Order** | saves first (`POST /Orders/SaveOrder` with `order`, `CustomValues`, `forceRecalculateAutomaticDiscount`), then opens the tender dialog |
| Tender dialog **Submit** | `POST /Orders/TenderOrder`; the dialog says "Clicking submit will create an invoice. Invoices can NOT be edited." A card tender continues to `/VirtualTerminal/ProcessCCTransaction` |
| **Save & Continue** / **Save & Add** | `POST /Orders/SaveOrder`; Save & Add then creates a further return (`POST /Orders/CreateOrder`, `type=3`) |
| Quick add (Enter) / **Product Search** → add | `POST /Orders/AddProductToOrder/{id}` or `/Orders/AddProductsToOrder/{id}` |
| **Delete** | `POST /Orders/GetDeleteOrderConfirmationMessage/{id}`, confirm, then `POST /Orders/DeleteOrder/{id}` |
| **Set Customer** / **Create New Customer** | `POST /Orders/SetCustomerOnOrder` / `POST /Customers/SaveCustomer` |
| **Send** (Email Report) | `POST /Bumpbar/SendInvoice/`; not reachable from a return (§4) |

## 3. Queues

- There is **no Returns queue tab**. Tabs at Cake & Wedding Cottage: Open Orders, In Bump Bar, Partial, Complete,
  Quotes, Deleted. Evolve and Distribu-HQ: Open Orders, Complete, Quotes, Deleted.
- The list opens a record of order type 3 (Return) at `/Orders/Return/{id}`, every other type at `/Orders/Edit/{id}`.
  Which queue lists an open, processed or deleted return is unverified.
- `/Orders/Return/{id}` with an ID of another order type redirects to `/Orders/Edit/{id}` (seen on a deleted
  Distribu-HQ order). With an ID that does not exist it shows an empty return editor and an error message
  "Unexpected error occurred while fetching order products".

## 4. Return editor (`/Orders/Return/{id}`, title "Modify Order")

Seen with an ID that does not exist, on Cake & Wedding Cottage (both roles) and Distribu-HQ.

- Header: Order Type, Order Number, Order Date, Created Date, Last Updated, Last Updated By.
- Customer block: Set Customer, Customer Properties, Create New Customer, Account Number, Reference Number, payment
  term, Customer Name, billing and shipping address, Shipping Method and Charges.
- Lines: **Item Code, Description, Unit of Measure, Qty Returned, Price, Extended Price, Tax Amt, Tax Code, Sort
  Order** (no Qty Available). Quick add: Item Code, Comments, **Quantity Returned**, Price.
- Totals: Total Discounts, Subtotal, Tax, Shipping, Total. The page code counts a return with a negative sign.
- Actions: Print With Total Discounts, Print Both, Print Packing List, Print, **Return Order**, Delete, Save &
  Continue, Save & Add (and Back to Orders when the record is not editable).
- **No Email button.** The Email buttons on the editor and in the after-tender dialogs are switched off in the page
  (`visible: false`); the dialog text says "(Email invoice option is disabled from the configuration.)".
- Page code: a gift card item cannot be added ("Cannot add gift card item in Return."); package breaking does not
  apply to returns.
- **None seen:** a return reason, a restock or condition choice, a link to the original order or invoice, a refund
  or credit choice outside the tender dialog. The tender types of a real return were not seen.

## 5. Related surfaces

| Where | What was found |
| --- | --- |
| Configuration > Receipts | **Footer Return** text |
| Super User > company > Modules (CWC, Distribu-HQ) | no module names Returns |
| Reports > Sales Tax (help text) | Total Taxable Sales are "less returns"; returns affect gross sales |
| Reports > Vendor Reorder | "Show Returns" column option and "PO/Transfer/Return QTY (Coming In)" (meaning of "Return" there unverified) |
| Inventory > Products | column "PO/Transfer/Return Qty"; Item Type **Auto-Return** (`qa/requirements/inventory.md`) |
| Customers (client code lists) | payment statuses "Cloud Return Credit" and "POS Return Credit"; loyalty point change type "Return Or Void Invoice" |
| Configuration > Users | POS permission **Returns** (POS registers; no cloud permission for returns was found) |
| Bumpbar, Pending Shipment Invoices | shipments only; nothing about returns seen |

## 6. Data safety

Creating, copying, saving, processing and deleting returns are writes. Allowed only with explicit approval, on Cake &
Wedding Cottage. Processing creates an invoice that cannot be edited; whether it can be voided, and whether it moves
stock or creates customer credit, is unverified.
