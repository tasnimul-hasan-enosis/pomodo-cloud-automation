# Q-SU-017: questions for the developer on Evolve and `sub_retailer_1`

Status: **resolved 2026-12-10 by QA decision (expected workflow); kept for reference, no developer action needed** · compiled 2026-12-10 from read-only evidence gathered 2026-12-09 · environment `qa.pomodocloud.com`.
No QA data has been changed by automation. Evolve's HQ Retailer is still unset, and that stays as it is until the developer answers.

## Update 2026-12-10: the symptoms are gone after the HQ enablement

The QA team enabled Evolve and Distribu-Houston from Distribu-HQ on 2026-12-10. A read-only
re-check as `sub_retailer_1` afterwards (Playwright MCP, ~19:02 UTC):

| Check | 2026-12-09 | 2026-12-10, after HQ enablement |
|---|---|---|
| Login flow | Select a Company page with one row (`diswh` Evolve) | Goes straight to **My Pomodo Dashboard** |
| Navbar | Home, Support | **Home, Reports, Customers, Inventory, Orders, Configuration, Support** |
| Home quick links | Dashboard only | Dashboard, New Order, Purchase Orders, POS Z Reports, User Configuration |
| `/Inventory/Index` (D1) | HTTP 500 "Value cannot be null. Parameter name: source" | Loads: heading "Inventory" and the module sidebar (`qa/exploration/screenshots/2026-12-10-q-su-017-sub-retailer-1-inventory-ok.png`) |
| Configuration → Users, `GetEmployees/284` (E4) | `Success:false`, "An unexpected error occurred." | HTTP 200, `Success:true`, 2 rows (Arteaga Joe, Rama Amit), "Showing 1 - 2 of 2" |
| User record for the tech login | none | still none (expected for Tech Support logins) |
| Evolve → Details → HQ Retailer | "Select a Master" | still "Select a Master" |

What this suggests (for the developer to confirm): the cause was the **sub-retailer enablement from the HQ**, not the
HQ Retailer combobox on the Super User Details tab and not a user-level permission. A Sub company that the HQ has not
enabled seems to get a null master/sibling context (`PrimaryRetailerWithSiblingsAndMaster`), which hides the modules
and makes Inventory and Users throw instead of showing an "inactive" or "not enabled" message.

Optional follow-ups for the developer (not blocking):
- Confirm the cause above (questions 1–3 below can be read with this in mind).
- Question 4 still matters: before the enablement, Evolve was **Active** but returned 500s and an unexpected error
  instead of a clear message. Is that the intended behaviour for a sub-retailer the HQ has not enabled?
- Is the empty HQ Retailer combobox on Evolve and Distribu-Houston expected after the HQ enablement?

**Resolution 2026-12-10 (QA):** enabling a sub-retailer from its Master Retailer is the expected workflow, so Q-SU-017 is
closed without waiting for the developer. `07-SU-SET-02` and `07-SU-SET-03` are unblocked. The question about 500s for a
not-yet-enabled sub-retailer (question 4) remains a possible defect to raise later; it is no longer reproducible now.

## The problem

The QA login `sub_retailer_1` belongs to one company, **Evolve** (code `diswh`, admin ID 284, Company Type **Sub**). After it
selects Evolve, the navbar shows only **Home** and **Support**. Evolve's company modules (Inventory, Customers, Orders, Reports,
Configuration) are all switched on in the Super User Modules tab. The account also hits server errors on pages it should be able to open.

## Evidence

| # | What we saw | Where |
|---|---|---|
| E1 | `/Inventory/Index` and `/Inventory/Products` return **HTTP 500** `ArgumentNullException: Value cannot be null. Parameter name: source`, thrown in `GiftCardHelper.GetGiftCardProductID()`. The stack shows `SessionHelper.PrimaryRetailerWithSiblingsAndMaster` is null. Still present after SETUP-01. | `qa/exploration/screenshots/2026-12-09-sub-retailer-1-inventory-500.png`, plan §4.6 D1, drift report D1/D2 |
| E2 | Evolve → Details → **HQ Retailer** = "Select a Master" (nothing selected). Distribu-Houston (283) is the same. | Super User → `/Admin/Details/284` and `/283`, Details tab |
| E3 | Distribu-HQ (282) has **no Sub Retailers** selected. | Super User → `/Admin/Details/282`, Sub Retailers |
| E4 | As `sub_retailer_1` at Evolve, Configuration → Users calls `GetEmployees/284`, which returns `Success:false`, "An unexpected error occurred." `GetEmployees/282` works for the Distribu-HQ login. | `qa/exploration/screenshots/2026-12-09-q-su-017-evolve-users-unexpected-error.png` |
| E5 | The Configuration sidebar shows **Tech Control** ("Only visible to Tech Users"), so the server treats this session as a Tech User. The user menu reads "Tech Support Evolve". | `/Configuration/Employees` as `sub_retailer_1` |
| E6 | The account has **no user record** in Evolve's Users tab (only Joe Arteaga and Amit Rama, including inactive users). The Distribu-HQ Tech Support login and the CWC tech login also have no user record, yet both see the full navbar. | `qa/exploration/screenshots/2026-12-09-q-su-017-hq-tech-support-navbar-users.png`, REQ-RBAC-013 |

The full step log is in `qa/exploration/q-su-017-sub-retailer-1-permissions.md`.

### Update 2026-12-10: the environment changed (QA did not change it)

Read-only checks during the automation run on 2026-12-10:

- The Distribu-HQ Tech Support login (`master_retailer`) now gets **Select a Company** with three rows: `dishq` Distribu-HQ,
  `dismn` Distribu-Houston and `diswh` Evolve. On 2026-12-09 it went straight to `/`.
- **Distribu-Houston is now Active.** The Super User company list no longer shows it under Active? = Inactive.
- **Unchanged:** Evolve → Details → HQ Retailer is still "Select a Master", and Distribu-HQ still lists no Sub Retailers.

Extra question: **6.** Did someone change company access for the HQ tech login, or activate Distribu-Houston, on
2026-12-09/10? If so, was the Evolve master link meant to be part of the same change?

## What we think is happening (not confirmed)

The navbar for a Tech Support login seems to depend on the company's master/sibling context, not on a user record. Evolve is a
Sub company with no master. `PrimaryRetailerWithSiblingsAndMaster` therefore comes back null, the server throws on Inventory
(E1) and on the users list (E4), and the navbar probably drops the modules that need that context.

## Questions for the developer

1. Is a **Sub** company required to have an HQ Retailer? If so, should Evolve point at Distribu-HQ (282)?
2. Is a null `PrimaryRetailerWithSiblingsAndMaster` the reason the navbar shows only Home and Support for this login?
3. How does the server map `sub_retailer_1` to Evolve and mark it as a Tech User? Is that mapping complete for Evolve?
4. Is the 500 on `/Inventory/Index` (E1) and the `GetEmployees/284` failure (E4) a defect in itself? We would expect an access-denied message, not an exception.
5. Which setup do you recommend for testing a sub retailer, and is it safe in this shared QA environment?
   - **(a)** Super User → Evolve → Details → HQ Retailer = Distribu-HQ → Save, or Distribu-HQ → Sub Retailers → add Evolve.
   - **(b)** A server-side fix to the tech-login mapping, with no data change.
   - **(c)** A different QA company already linked to an HQ.

## Effect on testing while this is open

- SETUP-02 (`07-SU-SET-02`) and its idempotency check (`07-SU-SET-03`) are skipped with a `blocked: Q-SU-017` annotation.
- `sub_retailer_1` tests are limited to company selection, Home and Support.
- D1/D2 are recorded as suspected defects only. No bug report is filed until the developer answers question 4.
