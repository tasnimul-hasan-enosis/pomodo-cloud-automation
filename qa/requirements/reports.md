# Pomodo Cloud — Reports

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only). Source: `qa/automation-plan.md` §4.3, §4.8.

## 1. Reports page (`/MyHub/Index`, title "Pomodo Reports")

1. Available to tech and non-tech users of CWC and to Distribu-HQ.
2. Report categories (tabs / sections) and reports:
   - **Sales Reports:** Detailed Sales By Invoices, Detailed Product Sales, Product Sales By Date, Customer Product
     Sales By Date, Sales Tax, Product Qty Sold Current Year & Last 2 Years, Department Sales Report, Category Sales Report.
   - **Customer Reports:** Customer List, Customer Tender, Customer Sales Totals By Month/Year.
   - **Inventory Reports:** Product List, Inventory Value Report, Product Reorder Report, Vendor Reorder Report,
     Detailed Transfers Report, Detailed Purchase Orders Report, Vendor List, Barcode Report, Package Family Report.
   - **E-mail Reports:** Em@il Reports.
   - **POS Reports:** Transactions, No Sale Report, X Reports, Z Reports.
   - **User Reports:** Time Clock.
   - **Accounting Reports:** Cloud Invoice Batch, POS Batch.
   - **Delivery Bumpbar:** My Trips, Activity Log, Status Report.
   - **Custom Reports:** RMS HQ Time Clock, PA Distributor's Monthly Report, PA Schedule A, PA Schedule B, PA Schedule
     C, PA 31 Gallon Report (observed for Distribu-HQ).
3. The catalogue above was captured for Distribu-HQ; CWC tech and non-tech users see the same 9 categories.
4. The Home tile **POS Z Reports** opens **Z Report** (`/MyHub/ZReports`) with the same category navigation.

## 2. Running reports

1. Each report opens a parameter page and produces results / export (parameters not explored).
2. Report data must respect the signed-in company (no other company's data).

## 3. Open questions

1. Parameters, default date ranges and export formats per report.
2. Which reports are expected for each company (Custom Reports differ by company)?
3. Is report generation time bounded (performance expectation)?
