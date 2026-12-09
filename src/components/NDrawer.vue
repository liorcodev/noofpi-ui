<script setup lang="ts">
import type { PropType } from "vue";
import type {
  ButtonIcon,
  DialogProps,
  DialogSize,
  DrawerPlacement,
} from "../types";
import NDialog from "./NDialog.vue";

defineOptions({ name: "NDrawer" });

// Mirrors `NDialog`; an `undefined` prop falls back to the `NDialog` default
const props = defineProps({
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  label: { type: String, default: undefined },
  placement: { type: String as PropType<DrawerPlacement>, default: "end" },
  size: { type: String as PropType<DialogSize>, default: undefined },
  dismissible: { type: Boolean, default: undefined },
  close: { type: Boolean, default: undefined },
  closeIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  closeLabel: { type: String, default: undefined },
  to: {
    type: [String, Object, Boolean] as PropType<DialogProps["to"]>,
    default: undefined,
  },
});

const open = defineModel<boolean>("open", { default: false });

defineSlots<{
  /** Content of the drawer */
  default?: () => unknown;
  /** Replaces the `title` and `description` */
  header?: () => unknown;
  /** Actions at the bottom */
  footer?: () => unknown;
}>();
</script>

<template>
  <NDialog v-bind="props" v-model:open="open">
    <template v-if="$slots.header" #header><slot name="header" /></template>
    <template v-if="$slots.default" #default><slot /></template>
    <template v-if="$slots.footer" #footer><slot name="footer" /></template>
  </NDialog>
</template>
