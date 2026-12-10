import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref, type Component } from "vue";
import {
  NFilterBar,
  NPagination,
  NTable,
  useTableState,
  type FilterBarFilter,
  type TableColumn,
} from "../src";

type User = { id: number; name: string; email: string; role: string };

const columns: TableColumn[] = [
  { key: "id", label: "ID", sortable: true },
  { key: "name", label: "Name", sortable: true },
  { key: "email", label: "Email" },
  { key: "role", label: "Role", searchable: false },
];
const filters: FilterBarFilter[] = [
  {
    key: "role",
    label: "Role",
    type: "select",
    options: [
      { label: "Admin", value: "admin" },
      { label: "User", value: "user" },
    ],
  },
];

const users: User[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: i === 4 ? "Zed" : `User ${i + 1}`,
  email: `u${i + 1}@mail.test`,
  role: i % 5 === 0 ? "admin" : "user",
}));

const ids = (list: User[]) => list.map((u) => u.id);

describe("useTableState", () => {
  it("is not paged without a page size and searches the searchable columns", () => {
    const table = useTableState(users, { columns, filters });
    expect(table.rows.value).toHaveLength(25);
    expect(table.pageCount.value).toBe(1);
    expect(table.range.value).toEqual({ from: 1, to: 25 });

    table.filter.value = { search: "admin", filters: {}, sort: null };
    expect(table.rows.value).toHaveLength(0);
    expect(table.emptyKind.value).toBe("no-results");

    table.filter.value = { search: "zed", filters: {}, sort: null };
    expect(ids(table.rows.value)).toEqual([5]);
    expect(table.emptyKind.value).toBe("none");
  });

  it("pages the rows and clamps the page when they shrink", async () => {
    const data = ref(users);
    const table = useTableState(data, { columns, filters, pageSize: 10 });
    expect(table.pageCount.value).toBe(3);
    expect(table.range.value).toEqual({ from: 1, to: 10 });

    table.page.value = 3;
    expect(ids(table.rows.value)).toEqual([21, 22, 23, 24, 25]);
    expect(table.range.value).toEqual({ from: 21, to: 25 });

    data.value = users.slice(0, 12);
    expect(table.page.value).toBe(2);
    expect(table.rows.value).toHaveLength(2);

    data.value = [];
    expect(table.page.value).toBe(1);
    expect(table.range.value).toEqual({ from: 0, to: 0 });
    expect(table.emptyKind.value).toBe("no-data");
  });

  it("goes back to page 1 when the search, a filter, the sort or the page size changes", async () => {
    const table = useTableState(users, { columns, filters, pageSize: 5 });
    table.page.value = 4;
    table.filter.value = { search: "", filters: { role: "user" }, sort: null };
    await nextTick();
    expect(table.page.value).toBe(1);

    table.page.value = 2;
    table.sort.value = { key: "name", direction: "desc" };
    await nextTick();
    expect(table.page.value).toBe(1);
    expect(table.filter.value.sort).toEqual({ key: "name", direction: "desc" });

    table.page.value = 2;
    table.pageSize.value = 10;
    await nextTick();
    expect(table.page.value).toBe(1);
  });

  it("keeps the starting page, and clearFilters keeps the sort while reset clears it", async () => {
    const table = useTableState(users, {
      columns,
      pageSize: 5,
      initial: { page: 3, filter: { sort: { key: "id", direction: "desc" } } },
    });
    await nextTick();
    expect(table.page.value).toBe(3);
    expect(ids(table.rows.value)).toEqual([15, 14, 13, 12, 11]);

    table.filter.value = { ...table.filter.value, search: "zed" };
    table.clearFilters();
    expect(table.filter.value).toEqual({
      search: "",
      filters: {},
      sort: { key: "id", direction: "desc" },
    });

    table.reset();
    expect(table.filter.value.sort).toBeNull();
    expect(table.page.value).toBe(1);
  });

  it("uses a custom matcher, searchText and filterFn", () => {
    const custom = useTableState(users, {
      columns,
      filters,
      searchText: (u) => `${u.name} ${u.role}`,
      match: { role: (u, value) => u.id <= Number(value) },
    });
    custom.filter.value = { search: "admin", filters: {}, sort: null };
    expect(ids(custom.rows.value)).toEqual([1, 6, 11, 16, 21]);
    custom.filter.value = { search: "", filters: { role: 3 }, sort: null };
    expect(ids(custom.rows.value)).toEqual([1, 2, 3]);

    const replaced = useTableState(users, {
      columns,
      filterFn: (u) => u.id === 7,
    });
    replaced.filter.value = { search: "x", filters: {}, sort: null };
    expect(ids(replaced.rows.value)).toEqual([7]);
  });

  it("leaves the rows to a server in manual mode", async () => {
    const total = ref(100);
    const table = useTableState(users.slice(0, 10), {
      columns,
      manual: true,
      pageSize: 10,
      total,
    });
    table.filter.value = {
      search: "zzz",
      filters: {},
      sort: { key: "id", direction: "asc" },
    };
    expect(table.rows.value).toHaveLength(10);
    expect(table.total.value).toBe(100);
    expect(table.pageCount.value).toBe(10);
    expect(table.range.value).toEqual({ from: 1, to: 10 });
    expect(table.query.value).toEqual({
      search: "zzz",
      filters: {},
      sort: { key: "id", direction: "asc" },
      page: 1,
      pageSize: 10,
    });
    table.page.value = 4;
    expect(table.query.value.page).toBe(4);
  });

  it("works with the refs it is given", () => {
    const filter = ref({ search: "zed", filters: {}, sort: null });
    const page = ref(1);
    const table = useTableState(users, { columns, filter, page });
    expect(ids(table.rows.value)).toEqual([5]);
    table.page.value = 1;
    expect(page.value).toBe(1);
    filter.value = { search: "", filters: {}, sort: null };
    expect(table.rows.value).toHaveLength(25);
  });

  it("drives NFilterBar, NTable and NPagination through bind", async () => {
    const Page = defineComponent({
      setup() {
        const table = useTableState(users, {
          columns,
          filters,
          pageSize: 10,
          empty: { noResults: "Nothing found" },
        });
        return () =>
          h("div", [
            h(NFilterBar, { ...table.bind.filterBar, debounce: 0 }),
            h(NTable as Component, { ...table.bind.table, rowKey: "id" }),
            h(NPagination, table.bind.pagination),
          ]);
      },
    });
    const wrapper = mount(Page);
    const bodyIds = () =>
      wrapper.findAll(".n-table-row").map((row) => row.find("td").text());
    expect(bodyIds()).toHaveLength(10);

    await wrapper
      .find(".n-pagination-item[aria-label='Page 3']")
      .trigger("click");
    expect(bodyIds()).toEqual(["21", "22", "23", "24", "25"]);
    expect(wrapper.find(".n-pagination-item[aria-current='page']").text()).toBe(
      "3",
    );

    const input = wrapper.find("input[type='search'], input");
    await input.setValue("zed");
    await input.trigger("keydown.enter");
    await nextTick();
    expect(bodyIds()).toEqual(["5"]);

    await input.setValue("nobody");
    await input.trigger("keydown.enter");
    await nextTick();
    expect(wrapper.find(".n-table-status").text()).toBe("Nothing found");
  });
});
