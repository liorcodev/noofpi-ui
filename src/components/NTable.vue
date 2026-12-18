<script setup lang="ts" generic="T extends object = TableRow">
import { defaultSize } from "../internal/config";
import { sortRows } from "../utils/table";
import { computed, type PropType } from "vue";
import type {
  ButtonIcon,
  ButtonProps,
  TableBorder,
  TableBreakpoint,
  TableColumn,
  TableProps,
  TableRow,
  TableSize,
  TableSort,
} from "../types";
import NButton from "./NButton.vue";
import NMenu from "./NMenu.vue";

defineOptions({ name: "NTable" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<TableProps["as"]>,
    default: "div",
  },
  columns: { type: Array as PropType<TableColumn[]>, required: true },
  data: { type: Array as PropType<T[]>, default: () => [] },
  rowKey: {
    type: [String, Function] as PropType<TableProps<T>["rowKey"]>,
    default: undefined,
  },
  caption: { type: String, default: undefined },
  label: { type: String, default: "Table" },
  size: { type: String as PropType<TableSize>, default: defaultSize },
  border: { type: String as PropType<TableBorder>, default: "sm" },
  striped: { type: Boolean, default: false },
  hoverable: { type: Boolean, default: true },
  stackBelow: {
    type: String as PropType<TableBreakpoint>,
    default: undefined,
  },
  maxHeight: { type: String, default: undefined },
  loading: { type: Boolean, default: false },
  empty: { type: String, default: "No data" },
  loadingLabel: { type: String, default: "Loading…" },
  clickable: { type: Boolean, default: false },
  manualSort: { type: Boolean, default: false },
  rowActions: {
    type: Function as PropType<TableProps<T>["rowActions"]>,
    default: undefined,
  },
  actionsKey: { type: String, default: "actions" },
  actionsLabel: { type: String, default: "Row actions" },
  actionsIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: "i-lucide-ellipsis-vertical",
  },
  actionsButton: {
    type: Object as PropType<ButtonProps>,
    default: undefined,
  },
});

const emit = defineEmits<{
  rowClick: [row: T, index: number, event: Event];
}>();

const sort = defineModel<TableSort | undefined>("sort");

type CellProps<V> = {
  row: T;
  value: V;
  index: number;
  column: TableColumn;
};

defineSlots<
  {
    /** Content of a cell. Default: the row's value for the column */
    [K in keyof T & string as `cell-${K}`]?: (
      props: CellProps<T[K]>,
    ) => unknown;
  } & {
    /** Content of a cell for a column that is not a field of the row */
    [name: `cell-${string}`]: (props: CellProps<unknown>) => unknown;
    /** Content of a column's header. Default: its `label` */
    [name: `header-${string}`]: (props: { column: TableColumn }) => unknown;
    /** Replaces the `empty` text */
    empty?: () => unknown;
    /** Replaces the `loadingLabel` and spinner */
    loading?: () => unknown;
    /** Below the rows, outside the scroll area, e.g. pagination */
    footer?: () => unknown;
  }
>();

function cell(row: T, key: string) {
  return (row as TableRow)[key];
}

// The menu of a row in the `actionsKey` column; a row without any item gets an empty cell
function actionsOf(row: T, index: number, column: TableColumn) {
  if (!props.rowActions || column.key !== props.actionsKey) return undefined;
  const items = props.rowActions(row, index);
  return (items as unknown[]).flat().length ? items : undefined;
}

const rows = computed(() =>
  sortRows(props.data, props.manualSort ? undefined : sort.value),
);

function keyOf(row: T, index: number) {
  if (typeof props.rowKey === "function") return props.rowKey(row, index);
  return props.rowKey ? (cell(row, props.rowKey) as string | number) : index;
}

function ariaSort(column: TableColumn) {
  if (!column.sortable) return undefined;
  if (sort.value?.key !== column.key) return "none";
  return sort.value.direction === "asc" ? "ascending" : "descending";
}

function sortIcon(column: TableColumn) {
  if (sort.value?.key !== column.key) return "i-lucide-chevrons-up-down";
  return sort.value.direction === "asc"
    ? "i-lucide-arrow-up"
    : "i-lucide-arrow-down";
}

// none -> ascending -> descending -> none
function toggleSort(column: TableColumn) {
  const current = sort.value;
  if (current?.key !== column.key) {
    sort.value = { key: column.key, direction: "asc" };
  } else if (current.direction === "asc") {
    sort.value = { key: column.key, direction: "desc" };
  } else {
    sort.value = undefined;
  }
}

const INTERACTIVE = "a, button, input, select, textarea, label, summary";

function onRowClick(row: T, index: number, event: Event) {
  if (!props.clickable) return;
  const target = event.target as Element | null;
  // Clicks on a link or button inside the row belong to that control
  if (target?.closest(INTERACTIVE)) return;
  emit("rowClick", row, index, event);
}
</script>

<template>
  <component
    :is="as"
    :class="['n-table', stackBelow && `max-${stackBelow}:n-table-stacked`]"
    :data-size="size"
    :data-border="border"
    :data-striped="striped ? '' : undefined"
    :data-hoverable="hoverable ? '' : undefined"
    :data-clickable="clickable ? '' : undefined"
    :data-loading="loading ? '' : undefined"
    :style="maxHeight ? { '--n-table-max-h': maxHeight } : undefined"
  >
    <div
      class="n-table-scroll"
      role="region"
      tabindex="0"
      :aria-label="caption || label"
      :data-limited="maxHeight ? '' : undefined"
    >
      <table class="n-table-el" :aria-busy="loading ? 'true' : undefined">
        <caption v-if="caption" class="n-table-caption">
          {{
            caption
          }}
        </caption>
        <thead class="n-table-thead">
          <tr>
            <th
              v-for="column in columns"
              :key="column.key"
              scope="col"
              class="n-table-head"
              :data-align="column.align"
              :data-hide-below="column.hideBelow"
              :data-nowrap="column.nowrap ? '' : undefined"
              :style="column.width ? { width: column.width } : undefined"
              :aria-sort="ariaSort(column)"
            >
              <button
                v-if="column.sortable"
                type="button"
                class="n-table-sort"
                @click="toggleSort(column)"
              >
                <slot :name="`header-${column.key}`" :column="column">
                  {{ column.label }}
                </slot>
                <span
                  :class="['n-table-sort-icon', sortIcon(column)]"
                  :data-active="sort?.key === column.key ? '' : undefined"
                  aria-hidden="true"
                />
              </button>
              <slot v-else :name="`header-${column.key}`" :column="column">
                {{ column.label }}
              </slot>
            </th>
          </tr>
        </thead>
        <tbody class="n-table-tbody">
          <tr
            v-for="(row, index) in rows"
            :key="keyOf(row, index)"
            class="n-table-row"
            :tabindex="clickable ? 0 : undefined"
            @click="onRowClick(row, index, $event)"
            @keydown.enter.self="onRowClick(row, index, $event)"
          >
            <td
              v-for="column in columns"
              :key="column.key"
              class="n-table-cell"
              :data-label="column.label"
              :data-align="column.align"
              :data-hide-below="column.hideBelow"
              :data-nowrap="column.nowrap ? '' : undefined"
            >
              <span class="n-table-cell-content">
                <slot
                  :name="`cell-${column.key}`"
                  :row="row"
                  :value="cell(row, column.key)"
                  :index="index"
                  :column="column"
                >
                  <template v-if="rowActions && column.key === actionsKey">
                    <NMenu
                      v-if="actionsOf(row, index, column)"
                      :items="actionsOf(row, index, column)"
                      :label="actionsLabel"
                      placement="bottom-end"
                    >
                      <NButton
                        variant="ghost"
                        color="neutral"
                        size="xs"
                        :icon="actionsIcon"
                        :aria-label="actionsLabel"
                        :title="actionsLabel"
                        v-bind="actionsButton"
                      />
                    </NMenu>
                  </template>
                  <template v-else>{{ cell(row, column.key) }}</template>
                </slot>
              </span>
            </td>
          </tr>
          <tr v-if="!rows.length" class="n-table-status">
            <td :colspan="columns.length || 1">
              <div class="n-table-status-content" role="status">
                <slot v-if="loading" name="loading">
                  <span class="n-table-spinner i-lucide-loader-circle n-spin" />
                  {{ loadingLabel }}
                </slot>
                <slot v-else name="empty">{{ empty }}</slot>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div v-if="$slots.footer" class="n-table-footer">
      <slot name="footer" />
    </div>
  </component>
</template>
