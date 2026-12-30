<script setup lang="ts">
import {
  buttonDefault,
  defaultSize,
  glassProps,
  useGlassAttr,
} from "../internal/config";
import {
  computed,
  onMounted,
  useAttrs,
  useSlots,
  warn,
  type FunctionalComponent,
  type PropType,
} from "vue";
import type {
  ButtonColor,
  ButtonIcon,
  ButtonProps,
  ButtonShape,
  ButtonSize,
  ButtonTooltip,
  ButtonVariant,
} from "../types";
import ButtonIconView from "../internal/ButtonIcon.vue";
import NTooltip from "./NTooltip.vue";
import { responsiveClasses, type Responsive } from "../utils/responsive";

// Attributes belong to the button, not to the tooltip wrapper around it
defineOptions({ name: "NButton", inheritAttrs: false });

// Renders just the button, so `$el` stays the button when there is no tooltip
const Bare: FunctionalComponent = (_, { slots }) => slots.default?.()[0];

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<ButtonProps["as"]>,
    default: "button",
  },
  type: { type: String as PropType<ButtonProps["type"]>, default: "button" },
  label: { type: String, default: undefined },
  variant: {
    type: String as PropType<ButtonVariant>,
    default: () => buttonDefault("variant") ?? "solid",
  },
  color: {
    type: String as PropType<ButtonColor>,
    default: () => buttonDefault("color") ?? "primary",
  },
  size: {
    type: [String, Object] as PropType<Responsive<ButtonSize>>,
    default: () => buttonDefault("size") ?? defaultSize(),
  },
  shape: {
    type: [String, Object] as PropType<Responsive<ButtonShape>>,
    default: () => buttonDefault("shape") ?? "rounded",
  },
  glass: glassProps.glass,
  glassShadow: glassProps.glassShadow,
  glassLift: {
    type: Boolean,
    default: () => buttonDefault("glassLift") ?? true,
  },
  block: {
    type: [Boolean, Object] as PropType<Responsive<boolean>>,
    default: false,
  },
  icon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  trailingIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  loading: { type: Boolean, default: false },
  loadingIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  disabled: { type: Boolean, default: false },
  tooltip: {
    type: [String, Object] as PropType<string | ButtonTooltip>,
    default: undefined,
  },
});

const slots = useSlots();
const glassAttr = useGlassAttr();

const isNativeButton = computed(() => props.as === "button");
const isDisabled = computed(() => props.disabled || props.loading);
const hasLabel = () => Boolean(props.label) || Boolean(slots.default);

function vnodeText(nodes: unknown): string {
  if (typeof nodes === "string") return nodes;
  if (Array.isArray(nodes)) return nodes.map(vnodeText).join("");
  if (nodes && typeof nodes === "object" && "children" in nodes)
    return vnodeText((nodes as { children: unknown }).children);
  return "";
}

// Labels without capitals or digits are centered on their x-height, others on their cap height (see `.n-button-label`)
function isLowercaseLabel() {
  const text = props.label ?? vnodeText(slots.default?.());
  return !/[\p{Lu}\p{N}]/u.test(text);
}
const hasLeading = () =>
  props.loading || Boolean(props.icon) || Boolean(slots.leading);
const hasTrailing = () =>
  Boolean(props.trailingIcon) || Boolean(slots.trailing);
// Without a label the button is a square (or a circle) around its icon
const iconOnly = () => !hasLabel() && (hasLeading() || hasTrailing());

// The button is wrapped whenever `tooltip` is set, even to an empty string, so a changing text never remounts it
const wrapper = computed(() => (props.tooltip === undefined ? Bare : NTooltip));
const tooltipProps = computed(() =>
  typeof props.tooltip === "string" ? { text: props.tooltip } : props.tooltip,
);

const attrs = useAttrs();
// An icon-only button has no text, so it needs `aria-label` (or `aria-labelledby`) to have an accessible name
onMounted(() => {
  if (iconOnly() && !attrs["aria-label"] && !attrs["aria-labelledby"])
    warn(
      "<NButton> has an icon but no label. Add an `aria-label` so screen readers can announce it.",
    );
});

// The `n-size-*`, `n-shape-*` and `n-block` utilities come from noofpi-ui's CSS, which also enumerates every
// breakpoint variant of them (Tailwind can't see classes assembled here)
const classes = computed(() => [
  "n-button",
  ...responsiveClasses(props.size, (size) => `n-size-${size}`),
  ...responsiveClasses(props.shape, (shape) => `n-shape-${shape}`),
  ...responsiveClasses(props.block, (block) =>
    block ? "n-block" : "n-inline",
  ),
]);
</script>

<template>
  <component :is="wrapper" v-bind="tooltipProps">
    <component
      :is="as"
      :class="classes"
      :type="isNativeButton ? type : undefined"
      :disabled="isNativeButton && isDisabled ? true : undefined"
      :aria-disabled="!isNativeButton && isDisabled ? 'true' : undefined"
      :tabindex="!isNativeButton && isDisabled ? -1 : undefined"
      :aria-busy="loading ? 'true' : undefined"
      :data-variant="variant"
      :data-color="color"
      :data-glass="glassAttr(glass, glassShadow)"
      :data-no-lift="glass && !glassLift ? '' : undefined"
      :data-icon-only="iconOnly() ? '' : undefined"
      :data-lowercase="hasLabel() && isLowercaseLabel() ? '' : undefined"
      :data-loading="loading ? '' : undefined"
      v-bind="attrs"
    >
      <slot name="leading">
        <ButtonIconView
          v-if="loading && loadingIcon"
          :icon="loadingIcon"
          spin
        />
        <svg
          v-else-if="loading"
          class="n-button-icon n-spin"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" opacity=".25" />
          <path d="M21 12a9 9 0 0 0-9-9" />
        </svg>
        <ButtonIconView v-else-if="icon" :icon="icon" />
      </slot>
      <span v-if="hasLabel()" class="n-button-label">
        <slot>{{ label }}</slot>
      </span>
      <slot name="trailing">
        <ButtonIconView v-if="trailingIcon" :icon="trailingIcon" />
      </slot>
    </component>
  </component>
</template>
