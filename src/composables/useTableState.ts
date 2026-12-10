import {
  computed,
  isRef,
  reactive,
  ref,
  toValue,
  watch,
  type MaybeRefOrGetter,
  type Ref,
} from "vue";
import type {
  FilterBarValue,
  TableEmptyKind,
  TableRow,
  TableSort,
  TableState,
  TableStateOptions,
} from "../types";
import {
  filterRows,
  hasActiveFilters,
  pageCount as pageCountOf,
  paginate,
  sortRows,
} from "../utils/table";

const emptyFilter = (): FilterBarValue => ({
  search: "",
  filters: {},
  sort: null,
});

/**
 * The search, filters, sort and paging of a table, kept in one place. Spread what it returns on the components:
 *
 * ```vue
 * <NFilterBar v-bind="table.bind.filterBar" />
 * <NTable v-bind="table.bind.table" row-key="id" />
 * <NPagination v-bind="table.bind.pagination" />
 * ```
 *
 * It filters, sorts and pages the rows in the browser. With `manual: true` it leaves them to a server instead:
 * send `query` to it and pass the rows of that page back in.
 *
 * The state is created on every call, so nothing is shared between components or between requests on a server.
 */
export function useTableState<T extends object = TableRow>(
  source: MaybeRefOrGetter<T[] | null | undefined>,
  options: TableStateOptions<T>,
): TableState<T> {
  const manual = options.manual ?? false;

  const filter =
    options.filter ??
    (ref<FilterBarValue>({
      ...emptyFilter(),
      ...options.initial?.filter,
    }) as Ref<FilterBarValue>);
  const pageSize = isRef(options.pageSize)
    ? options.pageSize
    : ref(options.pageSize ?? 0);
  const requestedPage = options.page ?? ref(options.initial?.page ?? 1);

  const data = computed(() => toValue(source) ?? []);
  const searchKeys = computed(
    () =>
      options.searchKeys ??
      toValue(options.columns)
        .filter((column) => column.searchable !== false)
        .map((column) => column.key),
  );

  const sort = computed<TableSort | undefined>({
    get: () => filter.value.sort ?? undefined,
    set: (value) => {
      filter.value = { ...filter.value, sort: value ?? null };
    },
  });

  const filtered = computed(() => {
    if (manual) return data.value;
    const matched = filterRows(data.value, filter.value, {
      filters: toValue(options.filters),
      searchKeys: searchKeys.value,
      searchText: options.searchText,
      match: options.match,
      filterFn: options.filterFn,
    });
    return sortRows(matched, filter.value.sort);
  });

  const total = computed(() => {
    if (!manual) return filtered.value.length;
    return options.total === undefined
      ? data.value.length
      : toValue(options.total);
  });
  const pageCount = computed(() => pageCountOf(total.value, pageSize.value));

  const page = computed({
    get: () =>
      Math.min(
        Math.max(1, Math.floor(requestedPage.value) || 1),
        pageCount.value,
      ),
    set: (value) => {
      requestedPage.value = value;
    },
  });

  const rows = computed(() =>
    manual ? data.value : paginate(filtered.value, page.value, pageSize.value),
  );

  const range = computed(() => {
    const count = total.value;
    if (!count) return { from: 0, to: 0 };
    if (pageSize.value <= 0) return { from: 1, to: count };
    return {
      from: (page.value - 1) * pageSize.value + 1,
      to: Math.min(page.value * pageSize.value, count),
    };
  });

  const active = computed(() => hasActiveFilters(filter.value));
  const emptyKind = computed<TableEmptyKind>(() => {
    if (rows.value.length) return "none";
    return active.value ? "no-results" : "no-data";
  });

  const query = computed(() => ({
    search: filter.value.search,
    filters: filter.value.filters,
    sort: filter.value.sort,
    page: page.value,
    pageSize: pageSize.value,
  }));

  // A new search, filter, sort or page size can leave the current page empty or out of place
  watch(
    [filter, pageSize],
    () => {
      requestedPage.value = 1;
    },
    { deep: true },
  );

  function clearFilters() {
    filter.value = { ...emptyFilter(), sort: filter.value.sort };
  }

  function reset() {
    filter.value = emptyFilter();
    requestedPage.value = 1;
  }

  // Each entry is a computed that gives a new object when something it reads changes. Vue skips updating a
  // component whose props object is the same as before, so a constant object of getters would never update it.
  // `reactive` unwraps them, so `table.bind.table` is the object itself in a template
  const bind = reactive({
    filterBar: computed(() => ({
      modelValue: filter.value,
      "onUpdate:modelValue": (value: FilterBarValue | undefined) => {
        filter.value = value ?? emptyFilter();
      },
      filters: toValue(options.filters) ?? [],
      sortOptions: toValue(options.columns)
        .filter((column) => column.sortable)
        .map((column) => ({
          key: column.key,
          label: column.label ?? column.key,
        })),
    })),
    table: computed(() => ({
      columns: toValue(options.columns),
      data: rows.value,
      sort: sort.value,
      "onUpdate:sort": (value: TableSort | undefined) => {
        sort.value = value;
      },
      empty:
        emptyKind.value === "no-results"
          ? (options.empty?.noResults ?? "No results")
          : (options.empty?.noData ?? "No data"),
    })),
    pagination: computed(() => ({
      modelValue: page.value,
      "onUpdate:modelValue": (value: number) => {
        page.value = value;
      },
      total: total.value,
      pageSize: pageSize.value > 0 ? pageSize.value : Math.max(total.value, 1),
    })),
  }) as unknown as TableState<T>["bind"];

  return {
    filter,
    sort,
    page,
    pageSize,
    rows,
    filtered,
    total,
    pageCount,
    range,
    active,
    emptyKind,
    query,
    reset,
    clearFilters,
    bind,
  };
}
