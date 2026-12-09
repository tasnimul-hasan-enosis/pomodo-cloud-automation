# Pomodo Cloud — Bumpbar

> **Derived baseline.** Existing application, no external requirement document. Behaviour observed in QA (`BASE_URL`)
> on 2026-12-09 (read-only) plus QA review notes. Source: `qa/automation-plan.md` §4.3, §4.8, §7.

## 1. Scope

1. No top-level Bumpbar module is enabled for the test companies. Bumpbar appears as:
   - **Configuration → Shipping & Delivery Control → Bumpbar Configuration** (`/Configuration/BumpbarConfigure`,
     heading "Bumpbar, Delivery Bumpbar") for CWC.
   - **Reports → Delivery Bumpbar:** My Trips, Activity Log, Status Report.
2. For Distribu-HQ, Bumpbar Configuration shows "This option is not valid for HQ".
3. A Bumpbar operating screen (queue) belongs to other company configurations and is out of scope until enabled
   (QA decision 2026-12-09).
4. In the Super User Modules list, Shipping & Delivery Control contains Bumpbar and Delivery Bumpbar; Reports contains
   Bumpbar Activity Log* and Bumpbar Status Report* (`*` = not yet available).

## 2. Open questions

1. Bumpbar Configuration fields and their effect.
2. Should a Bumpbar queue screen be enabled for a test company?
