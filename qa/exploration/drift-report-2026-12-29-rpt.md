# Drift report - Reports - 2026-12-29 (qa.pomodocloud.com)

| TC/REQ | Expected (doc) | Actual (live) | Classification | Evidence | Proposed action |
|---|---|---|---|---|---|
| 03-RPT-EXE-16 (proposed) / REQ-RPT-015 | Report uses the dates shown | Date typed in From/To (Tab or Enter) stays visible but the request sends today's dates; only the calendar Apply commits (PSBD, Detailed Sales) | Bug | BUG-DRAFT-034 | finalize |
| 03-RPT-EXE-05 / REQ-RPT-015 | Start > End rejected or empty with a defined message | Apply Start 12/29/2026, End 01/01/2020: request sent as is, HTTP 200 Success, viewer "Document is ready", no validation message | Requirement drift (Q-RPT-001) | screenshots/2026-12-29-rpt-start-after-end.png | PO decision on validation |
| 03-RPT-EXE-10 / REQ-RPT-015 | Large range generates | 2020-2026 Detailed Sales shows "This report may take some time to generate." and a progress bar with Cancel; still building after 90 s | Observation (Q-RPT-003) | live | record time bound |
| REQ-RPT-012/011 | HQ-only custom reports | CWC: RMS HQ Time Clock and PA* links are hidden, but direct URLs open the pages (200, titled) without a Show Report button found | Observation (to verify) | live | check what the pages can run |
| 03-RPT-EXE-17 (proposed) / REQ-RPT-016, 018 | Report data only for the signed-in company | `/DXXRDV.axd` getDocumentData/getPage/startExport answer 200 with no cookies for a known documentId | Bug | BUG-DRAFT-035 | finalize |
| 03-RPT-EXE-03 / REQ-RPT-016 (Q-RPT-012) | Own company data only | Evolve Customer List export is line-for-line identical to Distribu-HQ's (212 of 213 lines; only the company header differs); Sales Rep dropdown options are the same. Products: HQ and Evolve share the catalogue but show own quantities and prices | Requirement drift (PM question, row 47 already covers Customer List) | CSV comparison (files deleted) | PO decision |
| 03-RPT-EXE-03 | Signed-in company only | Master with no company selected (on Select a Company) can run Customer List by direct URL and gets Distribu-HQ data | Observation | live | none |
| 03-RPT-EXE-03 / cross-company | No other company's rows | CWC vs HQ Product List: 4 shared item codes (common vendor codes); CWC Customer List shares no customer rows with HQ | Match | CSV comparison | none |
| REQ-RPT-015 | Export file naming | Report CSV exports are named CustomerList.csv / ProductListReport.csv (no date suffix, unlike grid exports) | Observation | download name | none |
| REQ-RPT-015 | Labels spelled correctly | Customer List report header reads "Generatd On" | Observation | CSV header | fix copy |
| 03-RPT-EXE-12 / REQ-RPT-015 | Special characters handled | Customer List: `<b>zz</b>` in Account Number gives "Unexpected error occurred while generating customer list report." (toast twice) | Bug (same cause as verified BUG-020; add as a second location there, not edited) | live | QA to append to BUG-020 |
| 02-RPT-CAT / REQ-RPT-002 | tech_user and non_tech_user see the same reports | Identical link lists | Match | live | none |
| REQ-RPT-015 | Report values equal module values | CWC item 71977: grid on hand -270, committed 0, on order 9, price $127.00 equals report row | Match | live | none |
| REQ-RPT-015 | Customer report count vs grid | HQ report (Status All) 203 rows; Customer List "All" shows 125 (grid status filter not checked) | Observation (unverified) | CSV/grid | recheck with matching status |

## Suspected defects
- BUG-DRAFT-034 (typed date ignored), BUG-DRAFT-035 (report document readable without session).
- Unconfirmed: Customer List "Reset" left Account Number unchanged in one attempt; the retry could not locate the button. Not drafted.

> ID mapping added 2026-12-30: (BUG-DRAFT-035 is now verified BUG-033 (not `BUG-DRAFT-033`, which is a different, open draft).)
