import {
  computed,
  reactive,
  ref,
  toValue,
  type MaybeRefOrGetter,
  type Ref,
} from "vue";
import type {
  FilterBarState,
  FilterBarStateOptions,
  FilterBarValue,
  TableRow,
} from "../types";
import { filterRows, hasActiveFilters, sortRows } from "../utils/table";

const emptyFilter = (): FilterBarValue => ({
  search: "",
  filters: {},
  sort: null,
});

const textOfRow = (row: object) =>
  Object.values(row)
    .filter((item) => typeof item === "string" || typeof item === "number")
    .join(" ");

/**
 * The search, filters and sort of a list, kept in one place. Spread what it returns on `NFilterBar` and show `filtered`:
 *
 * ```vue
 * <NFilterBar v-bind="list.bind" />
 * <li v-for="user in list.filtered.value" :key="user.id">{{ user.name }}</li>
 * ```
 *
 * To filter a table, use `useTableState` instead: it also sorts, pages and binds the table.
 *
 * The state is created on every call, so nothing is shared between components or between requests on a server.
 */
export function useFilterBar<T extends object = TableRow>(
  source: MaybeRefOrGetter<T[] | null | undefined>,
  options: FilterBarStateOptions<T> = {},
): FilterBarState<T> {
  const filter =
    options.filter ??
    (ref<FilterBarValue>({
      ...emptyFilter(),
      ...options.initial,
    }) as Ref<FilterBarValue>);

  const filtered = computed(() => {
    const matched = filterRows(toValue(source) ?? [], filter.value, {
      filters: toValue(options.filters),
      searchKeys: options.searchKeys ?? [],
      searchText:
        options.searchText ?? (options.searchKeys ? undefined : textOfRow),
      match: options.match,
      filterFn: options.filterFn,
    });
    return sortRows(matched, filter.value.sort);
  });

  const active = computed(() => hasActiveFilters(filter.value));

  function clearFilters() {
    filter.value = { ...emptyFilter(), sort: filter.value.sort };
  }

  function reset() {
    filter.value = emptyFilter();
  }

  // A computed gives a new object when something it reads changes, so the component that gets it is updated.
  // `reactive` unwraps it, so `list.bind` is the object itself in a template
  const bind = reactive({
    value: computed(() => ({
      modelValue: filter.value,
      "onUpdate:modelValue": (value: FilterBarValue | undefined) => {
        filter.value = value ?? emptyFilter();
      },
      filters: toValue(options.filters) ?? [],
      sortOptions: toValue(options.sortOptions) ?? [],
    })),
  });

  return {
    filter,
    filtered,
    active,
    reset,
    clearFilters,
    get bind() {
      return bind.value;
    },
  };
}
