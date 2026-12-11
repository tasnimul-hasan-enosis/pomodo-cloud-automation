/**
 * Pure helpers for REQ-GRID-001 (qa/standards/grid-standards.md): classify the order of a column of
 * cell texts. No Playwright imports so the logic stays unit-testable.
 *
 * Observed rules of the QA environment (grid-standards.md, REQ-GRID-001-c):
 * - text: case-insensitive, ordinal (`cwc+test@…` before `cwc-squeen`, `Distribu-Houston` before `Distribu-HQ`)
 * - number: by value (`$10`, `1,200` and `3.5%` are read as 10, 1200 and 3.5)
 * - date: by instant
 * - blank values sort together at the low end (first when ascending)
 */

export type SortKind = 'text' | 'number' | 'date';
export type SortOrder = 'asc' | 'desc';
/** `flat` = fewer than two distinct values, so the order cannot be judged; `unsorted` = neither asc nor desc. */
export type ObservedOrder = SortOrder | 'flat' | 'unsorted';

type SortKey = string | number | null;

/** Comparable key of a cell text; `null` = blank (lowest). */
export function sortKey(value: string, kind: SortKind): SortKey {
  const text = value.trim();
  if (text === '') return null;
  if (kind === 'number') {
    const parsed = Number.parseFloat(text.replace(/[^0-9.+-]/g, ''));
    return Number.isNaN(parsed) ? null : parsed;
  }
  if (kind === 'date') {
    const parsed = Date.parse(text);
    return Number.isNaN(parsed) ? null : parsed;
  }
  return text.toLowerCase();
}

export function compareKeys(a: SortKey, b: SortKey): number {
  if (a === b) return 0;
  if (a === null) return -1;
  if (b === null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a < b ? -1 : 1;
  return String(a) < String(b) ? -1 : 1;
}

export function oppositeOrder(order: SortOrder): SortOrder {
  return order === 'asc' ? 'desc' : 'asc';
}

/** Classifies a column of cell texts read top to bottom. */
export function observeOrder(values: string[], kind: SortKind): ObservedOrder {
  const keys = values.map((value) => sortKey(value, kind));
  const distinct = new Set(keys);
  if (distinct.size < 2) return 'flat';
  let ascending = true;
  let descending = true;
  for (let i = 1; i < keys.length; i += 1) {
    const result = compareKeys(keys[i - 1] ?? null, keys[i] ?? null);
    if (result > 0) ascending = false;
    if (result < 0) descending = false;
  }
  if (ascending) return 'asc';
  if (descending) return 'desc';
  return 'unsorted';
}
