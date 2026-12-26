<script setup lang="ts">
import { computed, type PropType } from "vue";
import type {
  FlexDirection,
  FlexProps,
  LayoutAlign,
  LayoutJustify,
} from "../types";
import { layoutClasses, layoutStyle } from "../internal/layout";
import { responsiveClasses, type Responsive } from "../utils/responsive";

defineOptions({ name: "NFlex" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<FlexProps["as"]>,
    default: "div",
  },
  direction: {
    type: [String, Object] as PropType<Responsive<FlexDirection>>,
    default: undefined,
  },
  gap: {
    type: [Number, String, Object] as PropType<FlexProps["gap"]>,
    default: undefined,
  },
  rowGap: {
    type: [Number, String] as PropType<FlexProps["rowGap"]>,
    default: undefined,
  },
  columnGap: {
    type: [Number, String] as PropType<FlexProps["columnGap"]>,
    default: undefined,
  },
  align: {
    type: [String, Object] as PropType<Responsive<LayoutAlign>>,
    default: undefined,
  },
  justify: {
    type: [String, Object] as PropType<Responsive<LayoutJustify>>,
    default: undefined,
  },
  wrap: {
    type: [Boolean, String, Object] as PropType<FlexProps["wrap"]>,
    default: undefined,
  },
  inline: { type: Boolean, default: false },
  fill: { type: Boolean, default: false },
});

// Each value is an `n-flex-*` or `n-layout-*` class from noofpi-ui's CSS, which lists them
// (Tailwind can't see classes assembled here)
const classes = computed(() => [
  ...(props.direction === undefined
    ? []
    : responsiveClasses(
        props.direction,
        (value) => `n-flex-direction-${value}`,
      )),
  ...(props.wrap === undefined
    ? []
    : responsiveClasses(props.wrap, (value) =>
        value === "reverse"
          ? "n-flex-wrap-reverse"
          : value
            ? "n-flex-wrap"
            : "n-flex-nowrap",
      )),
  ...layoutClasses(props),
]);

const style = computed(() => layoutStyle(props));
</script>

<template>
  <component
    :is="as"
    class="n-flex"
    :class="classes"
    :style="style"
    :data-inline="inline || undefined"
    :data-fill="fill || undefined"
  >
    <slot />
  </component>
</template>
