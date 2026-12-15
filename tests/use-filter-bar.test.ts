import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent, h, nextTick, ref } from "vue";
import { NFilterBar, useFilterBar, type FilterBarFilter } from "../src";

type User = { name: string; status: string; verified: boolean };

const filters: FilterBarFilter[] = [
  {
    key: "status",
    label: "Status",
    type: "select",
    options: [
      { label: "Active", value: "active" },
      { label: "Pending", value: "pending" },
    ],
  },
  { key: "verified", label: "Verified", type: "boolean" },
];

const users: User[] = [
  { name: "Ava Martin", status: "active", verified: true },
  { name: "Noah Kim", status: "pending", verified: false },
  { name: "Priya Shah", status: "active", verified: false },
];

const names = (list: User[]) => list.map((user) => user.name);

describe("useFilterBar", () => {
  it("returns every row without a search or filters", () => {
    const list = useFilterBar(users, { filters });
    expect(list.filtered.value).toHaveLength(3);
    expect(list.active.value).toBe(false);
  });

  it("searches every text field by default and the given keys otherwise", () => {
    const all = useFilterBar(users, { filters });
    all.filter.value = { search: "pending", filters: {}, sort: null };
    expect(names(all.filtered.value)).toEqual(["Noah Kim"]);

    const byName = useFilterBar(users, { searchKeys: ["name"] });
    byName.filter.value = { search: "pending", filters: {}, sort: null };
    expect(byName.filtered.value).toHaveLength(0);
    byName.filter.value = { search: "shah", filters: {}, sort: null };
    expect(names(byName.filtered.value)).toEqual(["Priya Shah"]);
  });

  it("combines the filters and sorts", () => {
    const list = useFilterBar(users, {
      filters,
      initial: { filters: { status: "active", verified: false } },
    });
    expect(names(list.filtered.value)).toEqual(["Priya Shah"]);
    expect(list.active.value).toBe(true);

    list.filter.value = {
      search: "",
      filters: { status: "active" },
      sort: { key: "name", direction: "desc" },
    };
    expect(names(list.filtered.value)).toEqual(["Priya Shah", "Ava Martin"]);
  });

  it("uses a custom matcher, follows a ref source and resets", () => {
    const source = ref(users);
    const list = useFilterBar(source, {
      filters,
      match: { status: (row, value) => row.status !== value },
      initial: { filters: { status: "active" } },
    });
    expect(names(list.filtered.value)).toEqual(["Noah Kim"]);

    source.value = [
      ...users,
      { name: "Zed", status: "pending", verified: true },
    ];
    expect(names(list.filtered.value)).toEqual(["Noah Kim", "Zed"]);

    list.filter.value = {
      search: "x",
      filters: {},
      sort: { key: "name", direction: "asc" },
    };
    list.clearFilters();
    expect(list.filter.value).toEqual({
      search: "",
      filters: {},
      sort: { key: "name", direction: "asc" },
    });
    list.reset();
    expect(list.filter.value.sort).toBeNull();
  });

  it("drives NFilterBar through bind", async () => {
    const list = useFilterBar(users, { filters });
    const wrapper = mount(
      defineComponent({
        setup: () => () => h(NFilterBar, list.bind),
      }),
    );
    await wrapper.findComponent(NFilterBar).vm.$emit("update:modelValue", {
      search: "kim",
      filters: {},
      sort: null,
    });
    await nextTick();
    expect(names(list.filtered.value)).toEqual(["Noah Kim"]);
  });
});
