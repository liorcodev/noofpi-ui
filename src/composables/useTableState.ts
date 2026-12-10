import {
  computed,
  isRef,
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

  // Getters, so what is spread with `v-bind` is read again on every render
  const bind: TableState<T>["bind"] = {
    filterBar: {
      get modelValue() {
        return filter.value;
      },
      "onUpdate:modelValue": (value) => {
        filter.value = value ?? emptyFilter();
      },
      get filters() {
        return toValue(options.filters) ?? [];
      },
      get sortOptions() {
        return toValue(options.columns)
          .filter((column) => column.sortable)
          .map((column) => ({
            key: column.key,
            label: column.label ?? column.key,
          }));
      },
    },
    table: {
      get columns() {
        return toValue(options.columns);
      },
      get data() {
        return rows.value;
      },
      get sort() {
        return sort.value;
      },
      "onUpdate:sort": (value) => {
        sort.value = value;
      },
      get empty() {
        return emptyKind.value === "no-results"
          ? (options.empty?.noResults ?? "No results")
          : (options.empty?.noData ?? "No data");
      },
    },
    pagination: {
      get modelValue() {
        return page.value;
      },
      "onUpdate:modelValue": (value) => {
        page.value = value;
      },
      get total() {
        return total.value;
      },
      get pageSize() {
        return pageSize.value > 0 ? pageSize.value : Math.max(total.value, 1);
      },
    },
  };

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
