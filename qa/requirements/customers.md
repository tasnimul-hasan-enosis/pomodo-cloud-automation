# Pomodo Cloud — Customers

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. Source: `qa/automation-plan.md` §4.3, §4.8, §7.

## 1. Scope

1. **Customers** (`/Customers/Index`, page "My Customers") lists the customer sub-modules enabled for the company.
2. For CWC and Distribu-HQ only **Customer List** is enabled. Pending Shipment Invoices, Payments, Statements, AR
   Summary, Auto Apply AR Credits and Age Verification belong to other companies (e.g. Williamsburg Beverage) and are
   out of scope until enabled for a test company (QA decision 2026-12-09).

## 2. Customer List (`/Customers/CustomerList`, title "Customers")

1. Filters: **Account #**, **Company or First/Last Name**, **Phone Number**, **Email**, **Customer Since**,
   **Address**, **Status**, **Price Level**, **State**; Distribu-HQ also has **Created At Location**.
2. Buttons: **Add**, **Search**, **Reset**, **Export Grid**.
3. **Customer Search Grid Options:** name display (Company Name / First Name / Last Name) and column toggles (Show
   Account Number, Show Company Name, Show First Name, Show Last Name, Show State, Show Customer Since, Show Phone
   Number, Show Email, Show Price Level; CWC adds **Show Loyalty Points**; HQ adds **Show Location**) with **Save**.
4. Search returns customers matching the filters; **Reset** clears filters.
5. **Add** opens the new-customer form (fields not explored).

## 3. Reports related to customers

Customer Reports: Customer List, Customer Tender, Customer Sales Totals By Month/Year (see reports brief).

## 4. Open questions

1. Required fields and validation for adding a customer.
2. ~~Are tests allowed to create customers in CWC / Distribu-HQ (with cleanup)?~~ Answered 2026-12-09: yes, in Cake &
   Wedding Cottage, Distribu-HQ and Evolve, as `QA-AUTO-` customers removed in teardown. Evolve gets **Customers**
   through setup prerequisite SETUP-02. Still open: whether cleanup is delete or deactivate.
3. Should Customers sub-modules be enabled for a test company so they can be covered?
