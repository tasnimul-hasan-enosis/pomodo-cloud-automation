# Required fields, limits and messages probes (2027-01-01), qa environment

Desktop Chromium. Distribu-Houston was not signed in to or changed. Nothing was saved at Distribu-HQ.
"Blocked probe" means every write request was aborted in the browser, so only client-side behaviour was observed.

## Rules applied (QA, 2027-01-01)
- Any clear, appropriate success or error message is acceptable. Test cases record the intent, not the exact wording.
- Broken behaviour is listed below as a candidate defect (`CD-*`) and is not treated as the expected baseline.

## Observations

| Q-ID | Role / company | What was done | Observed |
|---|---|---|---|
| Q-ORD-010 | master_retailer, HQ | Order filters, read-only searches | Filtered, no match: "There are no matching orders in this queue." Unfiltered empty tab: "There are no orders in this queue." Order Number and Total are number inputs (letters are not accepted). Total `-1` and `1e21` run with no message. No `maxlength`; a 600-character Ref runs normally. Ref `QA-AUTO-ORD-1229` returns 1 row, the same value padded with spaces returns 0, spaces only returns 0. |
| Q-ORD-010 | master_retailer, HQ | Deleted tab, search by Item Code (`2BK`, `QA-NOPE-99999`) and Item Description | Each failed after about 33 s with "Unexpected error occurred while searching for orders" (HTTP 200, `Success:false`); the grid then reads "There are no orders in this queue." Ref search answered in 5 s. Open, Complete and Quotes tabs were not tried. |
| Q-ORD-001 | master_retailer, HQ | Opened deleted order 189226 (no save) and read the DOM | `maxlength`: Reference 50, order note 1024. In the order page's customer dialogs: Company, First, Last 100; State 2; Zip 10; Phone, Fax, Email 128; Tax Exempt Number 50; Account Number 128 (the customer page allows 14; DOM only, not tested). New Order creates the order at once (`orders.locators.md`); no New Order was clicked today. Validation messages on save: **Skipped—needs approval**. |
| Q-INV-006 | master_retailer HQ; tech_user CWC | Direct URLs, GET only | HQ `/Inventory/Vendors`, `/Vendor/<id>`, `/PriceCheck`: "This option is not valid for HQ". HQ Physical Inventory: "This module is not activated…". CWC Manufacturers: "This module is not activated…"; Location Quantities: "This option is not valid for current user." HQ opening CWC product 1417632 / department 4531: blank form, no data, "Failed to find product by ID" (with "Failed to retrieve product prices." and "An unexpected error occurred.") / "Failed to retrieve department." HQ `/Inventory/Product/99999999`: HTTP 500 error page. |
| Q-INV-009 | tech_user, CWC | Price Check/Change dialog. Client checks: blocked probe on `QA-AUTO-SEED-001`. Server checks: saved on the residue product 1417634 (reactivated, then deactivated) | Unknown code: "Could not find product." (inactive products count as unknown). No `maxlength`. Client blocks only an empty description ("Description can not be Empty."). Server: price `-1` saved, blank price saved as 0, spaces-only description saved, each with "Successfully updated information."; 300-character description: "An unexpected error occurred.", nothing saved; blank item code: "Product item code is required." Cancel sends no save request and the price is unchanged. Warning dialog trigger, Cloud/POS split and role gating: not observed. |
| Q-RPT-001 | master_retailer, HQ | 39 report addresses, parameter fields; Show Report on selected ones | No required attribute, required marker or `maxlength` on the visible parameters. Customer Sales Totals By Month/Year: blank or `-1` Year shows "Please enter a valid year to generate the report." Department Sales Report with a blank Date runs with other dates and no message (see BUG-034). Product Sales with a 600-character Item Code renders an empty report. The page states that sublocation times use the HQ time zone. Several POS, User, Bumpbar and Custom reports show "not activated". |
| Q-RPT-011 | master_retailer, HQ | Report with no sales | Renders with $0.00 totals and no "no data" message (also 2026-12-30 audit). |
| Q-CFG-002 | tech_user, CWC | Company Details, blocked probe | Company Email (`maxlength` 256, not required): empty, `not-an-email` and spaces-only are all sent with no client message. Billing address with Address Line 1 empty (marked `required`) is also sent. Server behaviour: **Skipped—needs approval**. |
| Q-CFG-002 | tech_user, CWC | Purchase Order Stage (`maxlength` 50) | Empty name: "An unexpected error occurred while saving the Purchase Order Stage", nothing saved. Spaces-only name: saved as an active stage (id 183), then renamed and deactivated. |
| Q-CFG-002 | tech_user, CWC | Shipping Carrier, Tax Group, Package Type, blocked probe | Carrier, empty save: "Invalid Shipping Carrier.", no request (the 2026-12-29 exploration saw no message). Tax Group, empty save: a "No taxes have been included in this group" confirmation (`maxlength` Name 50, Description 250, Code 3). Package Type, empty save: request sent (fields `maxlength` 50). |
| Q-CFG-007 | tech_user, CWC | Saves made today | Purchase Order Stage Save: returns to the list with no success message. Deactivating a stage asks for confirmation. Product save: "Successfully updated product". Customer Grid Options Save: "Successfully saved." **Save Company Email** and Company Details **Save** feedback: **Skipped—needs approval**. |
| Q-CUS-008 | tech_user, CWC | Grid Options **Save** with no toggle changed | "Successfully saved."; toggles unchanged. |
| Q-CUS-011 | master_retailer, HQ (2026-12-30 audit) | Customer search request aborted | No message or retry; spinner stays and Search stays disabled. Not re-run today. |
| Q-SU-009 | super_user | Add company `/Admin/Details/0`, blocked probe | Name, Company Code, Company Type required, checked one at a time with "Company Name is required." / "Company Code is required." / "Company Type is required."; spaces count as empty; Name, Code, Account # and Admin Email `maxlength` 255. With those three filled the request is sent, also with an invalid Admin Email. Uniqueness and server formats: **Skipped—needs approval** (no company delete). |
| Q-SU-011 | super_user | Options, blocked probe | Retailer Groups Add: Group Name (no `maxlength`) and Active; empty Save sends the request with no client message. Messages tab: filters Title, Expired From/To, Retailer Groups, Enabled and an empty grid. Server rules: **Skipped—needs approval** (global records). Gift card action not clicked. |
| Q-SU-012 | super_user | `/Admin/Details/99999999` | "Could not find company with given id" over a blank detail form; no stack trace. |
| Q-RBAC-014 | tech_user, CWC | Users → Add User, blocked probe | Address Line 1/2, City, State (2), Zip (10) marked `required`; Middle 100; Phone, Cell, Email 128; Other 256; First, Last, Username have no `maxlength`. Empty Save sends the request with no client message. Server rules: **Skipped—needs approval**. |

## Candidate defects (not drafted as bugs; each seen in one session)

| CD | Area | Observation | Related |
|---|---|---|---|
| CD-7 | Orders | Search by Item Code or Item Description is slow; at Distribu-HQ (Deleted tab) it has timed out after about 33 s, after which the grid claims there are no orders (see follow-up) | Different input from BUG-032 |
| CD-8 | Customers | A failed customer search shows no error; spinner stays, Search stays disabled (2026-12-30) | **Duplicate of BUG-043** (Customer List is listed there); do not draft |
| CD-9 | Orders | Ref filter does not trim: a padded value or spaces only returns nothing | PM row 89 |
| CD-10 | Inventory | `/Inventory/Product/<unknown id>` returns HTTP 500 with a server error page | Family of BUG-022 |
| CD-11 | Inventory | Price Check/Change saves a negative Base Price and reports success | |
| CD-12 | Inventory | Price Check/Change saves a spaces-only description | CD-1, CD-2 |
| CD-13 | Inventory | Price Check/Change has no length limit; a long description gives only "An unexpected error occurred." | CD-3 |
| CD-14 | Configuration | Purchase Order Stage with an empty name gives a generic unexpected error instead of naming the field | |
| CD-15 | Configuration | Purchase Order Stage accepts a spaces-only name | CD-1, CD-2 |
| CD-16 | Configuration | Purchase Order Stage save shows no success message | CD-6, PM row 93 |
| CD-17 | Reports | Start date after End date is accepted with no message (2026-12-29) | 03-RPT-EXE-05, PM row 91 |
| CD-18 | Reports | A report with no data shows $0.00 totals and no "no data" message | PM row 33 |

## Test data left behind (Cake & Wedding Cottage)
- Purchase Order Stage id 183 `QA-AUTO-POSTAGE-SPACES`: inactive (new).
- Product 1417634 (existing residue): reactivated for the probe, now inactive again; description restored. Base Price is 0, its value before the probe (Activity Log).
- Customer List Grid Options: re-saved without changes.

## Follow-up checks (2027-01-01, read-only, write requests blocked)

### CD-7: order search time by account and tab (`POST /Orders/SearchOrders`, always HTTP 200)

| Account | Tab (orders in it) | Filter | Time | Result |
|---|---|---|---|---|
| master_retailer, HQ (first run) | Deleted (73) | Item Code `QA-NOPE-99999`, `2BK`; Item Description | 33.1 to 34.7 s | `{"Message":"Unexpected error occurred while searching for orders",…,"Success":false}` |
| master_retailer, HQ (first run) | Deleted | Ref | 4.8 s | Success, 0 |
| master_retailer, HQ (follow-up) | Deleted | Item Code `2BK` (twice), `QA-NOPE-99999`; Item Description | 15.3 to 17.5 s | Success (21 or 0 rows) |
| master_retailer, HQ | Open, Complete, Quotes (0) | Item Code / Item Description / Ref | 0.9 to 2.1 s | Success, 0 |
| sub_retailer_1, Evolve | Complete (271) | none / Ref | 2.3 s / 1.4 s | Success |
| sub_retailer_1, Evolve | Complete | Item Code / Item Description | 5.8 s / 5.4 s | Success, 0 |
| sub_retailer_1, Evolve | Quotes | Item Code | 8.1 s | Success, 0 |
| tech_user, CWC | all (0 in every queue) | Item Code / Item Description / Ref | 0.9 to 2.3 s | Success, 0: **cannot be reproduced without orders** |

Item filters are consistently several times slower than Ref where orders exist. The error was seen only at Distribu-HQ and only in the first run, so it is intermittent.

### CD-10: unknown product ID
`GET https://qa.pomodocloud.com/Inventory/Product/99999999` (master_retailer, HQ): **HTTP 500**, no toast (server error page). Title "Object reference not set to an instance of an object."; `System.NullReferenceException` in `Pomodo.Controllers` `<Product>`; the page shows a stack trace, source code lines and .NET / ASP.NET version numbers.

### Product 1417634
Activity Log: Created 01/01/2027 1:17 am (Product Page); Base Price 0 to -1 and -1 to 0 (Price Check, both from this probe). The record is QA test data and its price is back to its original value.
