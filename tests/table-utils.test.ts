import { describe, expect, it } from "vitest";
import {
  filterRows,
  hasActiveFilters,
  matchesFilter,
  pageCount,
  paginate,
  sortRows,
} from "../src/utils/table";
import type { FilterBarFilter } from "../src";

const rows = [
  {
    id: 1,
    name: "Carol",
    role: "admin",
    active: true,
    age: 30,
    joined: "2026-03-10",
    tags: ["a", "b"],
  },
  {
    id: 2,
    name: "alice",
    role: "user",
    active: false,
    age: 4,
    joined: new Date("2026-01-05T00:00:00Z"),
    tags: ["b"],
  },
  {
    id: 3,
    name: "Bob",
    role: "user",
    active: true,
    age: null,
    joined: null,
    tags: [],
  },
];

const def = (type: FilterBarFilter["type"], key: string): FilterBarFilter => ({
  key,
  label: key,
  type,
});

describe("sortRows", () => {
  it("sorts in both directions with empty values last, and keeps the rows without a sort", () => {
    expect(sortRows(rows, undefined)).toBe(rows);
    expect(
      sortRows(rows, { key: "age", direction: "asc" }).map((r) => r.id),
    ).toEqual([2, 1, 3]);
    expect(
      sortRows(rows, { key: "age", direction: "desc" }).map((r) => r.id),
    ).toEqual([1, 2, 3]);
    expect(
      sortRows(rows, { key: "name", direction: "asc" }).map((r) => r.name),
    ).toEqual(["alice", "Bob", "Carol"]);
  });
});

describe("matchesFilter", () => {
  it("matches every filter type", () => {
    const [carol, alice] = rows as [(typeof rows)[0], (typeof rows)[1]];
    expect(matchesFilter(carol, def("select", "role"), "admin")).toBe(true);
    expect(matchesFilter(alice, def("select", "role"), "admin")).toBe(false);
    expect(
      matchesFilter(alice, def("multiselect", "role"), ["admin", "user"]),
    ).toBe(true);
    expect(matchesFilter(carol, def("multiselect", "tags"), ["b"])).toBe(true);
    expect(matchesFilter(carol, def("multiselect", "tags"), ["z"])).toBe(false);
    expect(matchesFilter(alice, def("boolean", "active"), false)).toBe(true);
    expect(matchesFilter(carol, def("number", "age"), 30)).toBe(true);
    expect(matchesFilter(carol, def("text", "name"), "aro")).toBe(true);
    expect(matchesFilter(carol, def("date", "joined"), "2026-03-10")).toBe(
      true,
    );
    expect(matchesFilter(alice, def("date", "joined"), "2026-01-05")).toBe(
      true,
    );
  });

  it("matches date ranges inclusively and open ended", () => {
    const [carol, alice, bob] = rows as [
      (typeof rows)[0],
      (typeof rows)[1],
      (typeof rows)[2],
    ];
    const range = def("daterange", "joined");
    expect(
      matchesFilter(carol, range, { start: "2026-03-10", end: "2026-03-10" }),
    ).toBe(true);
    expect(
      matchesFilter(alice, range, { start: "2026-02-01", end: null }),
    ).toBe(false);
    expect(
      matchesFilter(alice, range, { start: null, end: "2026-02-01" }),
    ).toBe(true);
    expect(matchesFilter(bob, range, { start: "2026-01-01", end: null })).toBe(
      false,
    );
  });

  it("lets every row pass an empty value", () => {
    expect(matchesFilter(rows[0]!, def("select", "role"), undefined)).toBe(
      true,
    );
    expect(matchesFilter(rows[0]!, def("multiselect", "role"), [])).toBe(true);
    expect(
      matchesFilter(rows[0]!, def("daterange", "joined"), {
        start: null,
        end: null,
      }),
    ).toBe(true);
  });
});

describe("filterRows", () => {
  const filters = [def("multiselect", "role"), def("boolean", "active")];
  const base = {
    filters,
    searchKeys: ["name", "role", "joined", "tags", "age"],
  };
  const ids = (list: typeof rows) => list.map((r) => r.id);

  it("searches the given keys, ignoring case, nulls and objects", () => {
    const value = (search: string) => ({ search, filters: {}, sort: null });
    expect(ids(filterRows(rows, value("  AL "), base))).toEqual([2]);
    expect(ids(filterRows(rows, value("2026-03"), base))).toEqual([1]);
    expect(ids(filterRows(rows, value("2026-01"), base))).toEqual([2]);
    expect(ids(filterRows(rows, value("null"), base))).toEqual([]);
    expect(ids(filterRows(rows, value("a,b"), base))).toEqual([]);
  });

  it("combines the search and the filters", () => {
    const value = {
      search: "o",
      filters: { role: ["user"], active: true },
      sort: null,
    };
    expect(ids(filterRows(rows, value, base))).toEqual([3]);
  });

  it("lets a custom matcher or filterFn take over", () => {
    const value = { search: "", filters: { role: ["admin"] }, sort: null };
    const custom = filterRows(rows, value, {
      ...base,
      match: { role: () => true },
    });
    expect(custom).toHaveLength(3);
    const replaced = filterRows(rows, value, {
      ...base,
      filterFn: (row) => row.id === 2,
    });
    expect(ids(replaced)).toEqual([2]);
  });

  it("returns the same array when nothing is set", () => {
    expect(
      filterRows(
        rows,
        { search: " ", filters: { role: [] }, sort: null },
        base,
      ),
    ).toBe(rows);
  });
});

describe("hasActiveFilters", () => {
  it("ignores the sort and empty values", () => {
    expect(
      hasActiveFilters({
        search: " ",
        filters: { a: [], b: undefined },
        sort: { key: "x", direction: "asc" },
      }),
    ).toBe(false);
    expect(hasActiveFilters({ search: "x", filters: {}, sort: null })).toBe(
      true,
    );
    expect(
      hasActiveFilters({ search: "", filters: { a: false }, sort: null }),
    ).toBe(true);
  });
});

describe("pagination helpers", () => {
  it("counts pages and slices a page", () => {
    expect(pageCount(0, 10)).toBe(1);
    expect(pageCount(21, 10)).toBe(3);
    expect(pageCount(21, 0)).toBe(1);
    const list = [1, 2, 3, 4, 5];
    expect(paginate(list, 2, 2)).toEqual([3, 4]);
    expect(paginate(list, 3, 2)).toEqual([5]);
    expect(paginate(list, 9, 0)).toBe(list);
  });
});
