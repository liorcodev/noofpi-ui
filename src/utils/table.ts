import type {
  DateRange,
  FilterBarFilter,
  FilterBarValue,
  TableRow,
  TableSort,
} from "../types";
import { toISO } from "./date";

const field = (row: object, key: string) => (row as TableRow)[key];

const collator = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});

function compare(a: unknown, b: unknown) {
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (a instanceof Date && b instanceof Date) return +a - +b;
  if (typeof a === "boolean" && typeof b === "boolean") return +a - +b;
  return collator.compare(String(a), String(b));
}

/** Rows sorted by a column. Empty values go last in both directions. Without a sort the rows are returned as they are */
export function sortRows<T extends object>(
  rows: T[],
  sort: TableSort | null | undefined,
): T[] {
  if (!sort) return rows;
  const sign = sort.direction === "asc" ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = field(a, sort.key);
    const y = field(b, sort.key);
    const xEmpty = x == null || x === "";
    const yEmpty = y == null || y === "";
    if (xEmpty || yEmpty) return Number(xEmpty) - Number(yEmpty);
    return compare(x, y) * sign;
  });
}

function textOf(value: unknown): string {
  if (value == null) return "";
  if (value instanceof Date) return Number.isNaN(+value) ? "" : toISO(value);
  if (typeof value === "object" || typeof value === "function") return "";
  return String(value);
}

// `YYYY-MM-DD` of a Date or of an ISO date or timestamp string, in UTC like the rest of the date utils
function dateKey(value: unknown): string | null {
  if (value instanceof Date) return Number.isNaN(+value) ? null : toISO(value);
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}/.test(value))
    return value.slice(0, 10);
  return null;
}

export function isEmptyFilterValue(value: unknown): boolean {
  if (value === undefined || value === null || value === "") return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") {
    const { start, end } = value as Partial<DateRange>;
    return !start && !end;
  }
  return false;
}

/** Whether a search or any filter is set (the sort does not count) */
export function hasActiveFilters(value: FilterBarValue): boolean {
  return (
    value.search.trim() !== "" ||
    Object.values(value.filters).some((item) => !isEmptyFilterValue(item))
  );
}

/** Whether one of the searched fields of the row contains the term (already trimmed and lowercased) */
export function matchesSearch<T extends object>(
  row: T,
  term: string,
  keys: string[],
  searchText?: (row: T) => string,
): boolean {
  if (!term) return true;
  if (searchText) return searchText(row).toLowerCase().includes(term);
  return keys.some((key) =>
    textOf(field(row, key)).toLowerCase().includes(term),
  );
}

/** Whether the row passes one filter. An empty value passes every row */
export function matchesFilter(
  row: object,
  filter: FilterBarFilter,
  value: unknown,
): boolean {
  if (isEmptyFilterValue(value)) return true;
  const cell = field(row, filter.key);
  switch (filter.type) {
    case "select":
      return cell === value;
    case "multiselect": {
      const wanted = value as unknown[];
      return Array.isArray(cell)
        ? cell.some((item) => wanted.includes(item))
        : wanted.includes(cell);
    }
    case "boolean":
      return Boolean(cell) === value;
    case "number":
      return Number(cell) === value;
    case "date":
      return dateKey(cell) === value;
    case "daterange": {
      const { start, end } = value as DateRange;
      const key = dateKey(cell);
      if (!key) return false;
      return (!start || key >= start) && (!end || key <= end);
    }
    default:
      return textOf(cell)
        .toLowerCase()
        .includes(String(value).trim().toLowerCase());
  }
}

export interface FilterRowsOptions<T extends object> {
  filters?: FilterBarFilter[];
  /** Fields the search looks at */
  searchKeys: string[];
  /** Replaces `searchKeys`: the text of a row the search looks at */
  searchText?: (row: T) => string;
  /** A matcher for the filter with that key, instead of the built-in rule */
  match?: Record<string, (row: T, value: unknown) => boolean>;
  /** Replaces the search and every filter */
  filterFn?: (row: T, value: FilterBarValue) => boolean;
}

/** The rows that match the search and all the filters */
export function filterRows<T extends object>(
  rows: T[],
  value: FilterBarValue,
  options: FilterRowsOptions<T>,
): T[] {
  const { filterFn, filters = [], match, searchKeys, searchText } = options;
  if (filterFn) return rows.filter((row) => filterFn(row, value));
  const term = value.search.trim().toLowerCase();
  const active = Object.entries(value.filters).filter(
    ([, item]) => !isEmptyFilterValue(item),
  );
  if (!term && !active.length) return rows;
  return rows.filter((row) => {
    if (!matchesSearch(row, term, searchKeys, searchText)) return false;
    return active.every(([key, item]) => {
      const custom = match?.[key];
      if (custom) return custom(row, item);
      const filter = filters.find((candidate) => candidate.key === key);
      return filter ? matchesFilter(row, filter, item) : true;
    });
  });
}

/** The number of pages. A page size of 0 or less means no paging: one page */
export function pageCount(total: number, pageSize: number): number {
  if (pageSize <= 0) return 1;
  return Math.max(1, Math.ceil(Math.max(0, total) / pageSize));
}

/** The rows of a page (1-based). A page size of 0 or less returns every row */
export function paginate<T>(rows: T[], page: number, pageSize: number): T[] {
  if (pageSize <= 0) return rows;
  const start = (Math.max(1, page) - 1) * pageSize;
  return rows.slice(start, start + pageSize);
}
