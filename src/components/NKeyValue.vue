<script setup lang="ts">
import { defaultSize } from "../internal/config";
import type { PropType } from "vue";
import type { ButtonColor, KeyValueSize } from "../types";
import NCopyButton from "./NCopyButton.vue";

defineOptions({ name: "NKeyValue" });

const props = defineProps({
  label: { type: String, default: undefined },
  value: { type: [String, Number], default: undefined },
  size: { type: String as PropType<KeyValueSize>, default: defaultSize },
  /** Puts the label and the value on one line, the value at the end */
  inline: { type: Boolean, default: false },
  /** Cuts a long value with an ellipsis, showing the full text as its `title` */
  truncate: { type: Boolean, default: false },
  /** Shows a copy button next to the value that copies it */
  copyable: { type: Boolean, default: false },
  copyColor: { type: String as PropType<ButtonColor>, default: "primary" },
  copyLabel: { type: String, default: "Copy" },
  copiedLabel: { type: String, default: "Copied" },
});

defineSlots<{
  /** Replaces the `label` */
  label?: () => unknown;
  /** Replaces the `value` */
  value?: () => unknown;
}>();

const hasValue = () => props.value != null && props.value !== "";
</script>

<template>
  <dl
    class="n-key-value"
    :data-size="size"
    :data-inline="inline ? '' : undefined"
    :data-truncate="truncate ? '' : undefined"
  >
    <dt class="n-key-value-label">
      <slot name="label">{{ label }}</slot>
    </dt>
    <dd class="n-key-value-value">
      <span
        class="n-key-value-text"
        :title="truncate && hasValue() ? String(value) : undefined"
      >
        <slot name="value">{{ value }}</slot>
      </span>
      <NCopyButton
        v-if="copyable && hasValue()"
        class="n-key-value-copy"
        size="xs"
        :color="copyColor"
        :text="String(value)"
        :aria-label="copyLabel"
        :copied-label="copiedLabel"
      />
    </dd>
  </dl>
</template>
