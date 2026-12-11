# QA standards — app-wide UI behaviours

Reusable requirements that apply to **every page of the application**, not to one client document.
A page that contains the UI element a standard describes (a data grid, a form, a dialog …) inherits
the standard automatically; its analysis and test cases do not have to restate it.

`qa/requirements/` stays the client's source of truth and is never edited by agents. `qa/standards/`
is the QA team's own folder: edit it with the team, not through a skill run.

## Files

| File | Holds | REQ-IDs |
|---|---|---|
| [grid-standards.md](grid-standards.md) | Data-grid behaviour: column sorting, empty-grid messages | `REQ-GRID-001`, `REQ-GRID-002` |
| [grid-register.md](grid-register.md) | Every grid in the app, its sortable columns, empty-state text and TC coverage | — (inventory, validated by `npm run tc:export`) |

Add a new standard as `<topic>-standards.md` (for example `form-standards.md`, `dialog-standards.md`)
with its own `REQ-<TOPIC>-NNN` IDs and, when the standard applies to many instances, a
`<topic>-register.md` next to it. Then list it in the table above and in `CLAUDE.md`.

## How a standard is inherited

1. **Analysis** (`/analyze-requirements`): the coverage checklist (section G) points at the standards, so the
   analysis does not re-derive them. A client document may *override* a standard; record that as a
   `Q-NNN` and an exemption note in the register.
2. **Exploration** (`/explore-live-app`): for every instance on a page (every grid, every dialog …) record
   the facts the register needs and add or update its register row.
3. **Test cases** (`/create-test-cases`, `/sync-test-cases`): one test case per instance, with the
   standard's REQ-ID in its `Requirements` row next to the page's own REQ-ID. IDs follow the normal
   `NN-AREA-SUB-NN` rules and live in the page's own `qa/test-cases/<doc>.test-cases.md`.
4. **Automation** (`/write-automation`): specs call the shared helper for the standard (for grids:
   `DataGridComponent.expectColumnsSortable`, `expectSortToggles`, `expectNotSortable`, `expectEmptyMessage`);
   they never re-implement the check.
5. **Gate** (`npm run tc:export`): reads the register and warns about every instance without a test case that
   carries the REQ-ID. `--strict-grids` turns those warnings into a failing exit code.

## Register status vocabulary

| Status | Meaning |
|---|---|
| `covered` | A test case listed in the register exists and carries the REQ-ID in its `Requirements` row (checked by `tc:export`) |
| `gap` | The standard applies, no qualifying test case yet (retrofit or new page) |
| `blocked` | Applies but cannot be verified yet (no data, app defect). The note says what unblocks it |
| `n/a` | The standard does not apply, with the reason (for example a grid whose headers are intentionally not sortable) |
| `pending-slice` | The grid belongs to a slice that has not been analysed yet. It becomes `gap` when that slice starts |
