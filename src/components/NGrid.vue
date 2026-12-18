<script setup lang="ts">
import { computed, type PropType } from "vue";
import type { GridProps, LayoutAlign } from "../types";
import { layoutClasses, layoutStyle } from "../internal/layout";
import { responsiveClasses, type Responsive } from "../utils/responsive";

defineOptions({ name: "NGrid" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<GridProps["as"]>,
    default: "div",
  },
  columns: {
    type: [Number, Object] as PropType<Responsive<number>>,
    default: undefined,
  },
  minItemWidth: { type: String, default: undefined },
  gap: {
    type: [Number, String, Object] as PropType<GridProps["gap"]>,
    default: undefined,
  },
  rowGap: {
    type: [Number, String] as PropType<GridProps["rowGap"]>,
    default: undefined,
  },
  columnGap: {
    type: [Number, String] as PropType<GridProps["columnGap"]>,
    default: undefined,
  },
  align: {
    type: [String, Object] as PropType<Responsive<LayoutAlign>>,
    default: undefined,
  },
  justify: {
    type: [String, Object] as PropType<Responsive<LayoutAlign>>,
    default: undefined,
  },
  inline: { type: Boolean, default: false },
});

// Each value is an `n-grid-*` or `n-layout-*` class from noofpi-ui's CSS, which lists them
// (Tailwind can't see classes assembled here)
const classes = computed(() => [
  ...(props.columns === undefined || props.minItemWidth
    ? []
    : responsiveClasses(props.columns, (value) => `n-grid-cols-${value}`)),
  ...(props.justify === undefined
    ? []
    : responsiveClasses(props.justify, (value) => `n-grid-justify-${value}`)),
  ...layoutClasses({ gap: props.gap, align: props.align }),
]);

const style = computed(() => ({
  ...(props.minItemWidth ? { "--n-grid-min": props.minItemWidth } : {}),
  ...layoutStyle(props),
}));
</script>

<template>
  <component
    :is="as"
    class="n-grid"
    :class="classes"
    :style="style"
    :data-inline="inline || undefined"
    :data-auto="minItemWidth ? '' : undefined"
  >
    <slot />
  </component>
</template>
