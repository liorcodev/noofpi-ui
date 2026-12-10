<script setup lang="ts">
import { useSlots, computed, type PropType } from "vue";
import type {
  ButtonColor,
  ButtonIcon,
  ComponentSize,
  LabelProps,
} from "../types";
import { defaultSize } from "../internal/config";

defineOptions({ name: "NLabel" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<LabelProps["as"]>,
    default: "span",
  },
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  label: { type: [String, Number], default: undefined },
  /** Text color. `"neutral"` is a muted grey */
  color: { type: String as PropType<ButtonColor>, default: "neutral" },
  /** Leading icon */
  icon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  /** Trailing icon */
  trailingIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  /** Small capitals with wide letter spacing */
  uppercase: { type: Boolean, default: false },
});

const slots = useSlots();
const hasLabel = computed(
  () =>
    (props.label !== undefined && props.label !== "") || Boolean(slots.default),
);
</script>

<template>
  <component
    :is="as"
    class="n-label"
    :data-size="size"
    :data-color="color"
    :data-uppercase="uppercase ? '' : undefined"
  >
    <slot name="leading">
      <span
        v-if="typeof icon === 'string'"
        :class="['n-label-icon', icon]"
        aria-hidden="true"
      />
      <component
        :is="icon"
        v-else-if="icon"
        class="n-label-icon"
        aria-hidden="true"
      />
    </slot>
    <span v-if="hasLabel" class="n-label-text">
      <slot>{{ label }}</slot>
    </span>
    <slot name="trailing">
      <span
        v-if="typeof trailingIcon === 'string'"
        :class="['n-label-icon', trailingIcon]"
        aria-hidden="true"
      />
      <component
        :is="trailingIcon"
        v-else-if="trailingIcon"
        class="n-label-icon"
        aria-hidden="true"
      />
    </slot>
  </component>
</template>
