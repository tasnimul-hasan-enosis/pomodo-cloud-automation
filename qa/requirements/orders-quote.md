# Pomodo Cloud — Orders → Quote

Source: **no client requirement exists.** Everything below was observed read-only on the QA app on 2027-01-01
(build 1.0.8.0), except §1, which is the app's own help text. Treat observed behaviour as a description, not as the
intended rule; the open points are `Q-ORD-024` to `Q-ORD-029` in `qa/analysis/orders.analysis.md`.

## 1. Definition (in-app help on the Orders page)

- "Quote = Quotes cannot be tendered without being converted to an Order"
- "Order = This is an open Order"
- "Invoice = Once an Order or Shipment has been tendered, it becomes an Invoice"

## 2. Entry points

| Company | Add Quote | Copy Order → Quote | Quotes queue |
| --- | --- | --- | --- |
| Cake & Wedding Cottage (`tech_user`, `non_tech_user`) | yes | yes | 0 records |
| Evolve (`sub_retailer_1`) | yes | yes | 29 records |
| Distribu-HQ (`master_retailer`) | no | yes | 0 records |

- **Add Quote creates the record on click:** it posts `/Orders/CreateOrder` with `type=2` before any field is filled
  in. Add Order, Add Return and Add Shipment use the same call (no type / `type=3` / `type=4`). Never click it in a
  read-only session.
- **Copy Order** with type **Quote** posts `/Orders/CopyOrder`.

## 3. Quotes queue

Tab **Quotes (n)** on Orders. Columns seen: Type, Order Source, Order Date, Order #, Ref or PO # (by company),
Customer, Total Order Price, Sales Rep (Evolve), and a row selector. Companies can show other columns (CWC also shows
Date Created and Open Order). Every named column has a sort link. A filtered search with no match shows "There are no
matching orders in this queue."; an empty queue shows "There are no orders in this queue.".

## 4. Quote editor

`Modify Order` page with **Order Type** = Quote (read-only field). Actions: Print Both, Print Packing List, Print,
Email, **Convert to Order**, **Delete**, Save & Continue, Save & Add, Back to Orders.

- **Convert to Order** posts `/Orders/ConvertOrder/{id}` (`type=1`) **with no confirmation**. A "Convert to Order
  Shipment" button exists in the page but is switched off.
- **Delete** asks `/Orders/GetDeleteOrderConfirmationMessage/{id}`, then posts `/Orders/DeleteOrder/{id}` after
  confirmation.
- **Email** opens "Email Report" with Subject "Report of Invoice No. N", Message "Attachment is Invoice Report. Order
  No. N" and attachment "Invoice N.pdf" (see `BUG-DRAFT-050`).
- No quote expiry date, expiry rule or quote report was found.

## 5. Related settings

| Where | Setting |
| --- | --- |
| Configuration > Orders | Enable Print Price List Button On Quotes |
| Configuration > Receipts | Footer Quote, "Quotes" option on custom receipt fields, Quote Optional Date 1 / 2 (hidden on CWC) |
| Super User > company > Modules | "Open Quotes\*" (CWC, Evolve, Distribu-HQ; on/off state not read, and no matching report found) |

## 6. Data safety

Creating, copying, converting and deleting quotes are writes. Allowed only with explicit approval, on Cake & Wedding
Cottage. It is not verified that a deleted or converted quote leaves no lasting effect.
