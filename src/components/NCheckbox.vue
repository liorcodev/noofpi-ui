<script setup lang="ts">
import { computed, inject, useAttrs, type PropType } from "vue";
import { FIELD_KEY } from "../internal/form-context";
import type { ButtonColor, ComponentSize } from "../types";
import {
  configDefault,
  defaultSize,
  glassAttr,
  glassProps,
} from "../internal/config";

defineOptions({ name: "NCheckbox", inheritAttrs: false });

defineProps({
  ...glassProps("checkbox"),
  size: {
    type: String as PropType<ComponentSize>,
    default: () => configDefault("checkbox", "size") ?? defaultSize(),
  },
  label: { type: String, default: undefined },
  color: {
    type: String as PropType<ButtonColor>,
    default: () => configDefault("checkbox", "color") ?? "primary",
  },
  /** Mark invalid without an `NFormField` around it */
  invalid: { type: Boolean, default: false },
});

const model = defineModel<boolean | unknown[]>();
const field = inject(FIELD_KEY, null);
const attrs = useAttrs();
// class and style belong on the wrapper; everything else on the native input
const inputAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});
</script>

<template>
  <label
    class="n-checkbox"
    :class="attrs.class"
    :style="attrs.style"
    :data-size="size"
    :data-color="color"
  >
    <input
      v-bind="inputAttrs"
      v-model="model"
      class="n-checkbox-input"
      type="checkbox"
      :data-glass="glassAttr(glass, glassShadow)"
      :id="(attrs.id as string | undefined) ?? field?.id"
      :aria-invalid="invalid || field?.invalid.value ? 'true' : undefined"
      :aria-describedby="field?.describedBy.value"
    />
    <span v-if="label || $slots.default" class="n-checkbox-label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
