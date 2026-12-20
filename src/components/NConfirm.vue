<script setup lang="ts">
import type { PropType } from "vue";
import type { ButtonColor, DialogProps } from "../types";
import NButton from "./NButton.vue";
import NDialog from "./NDialog.vue";

defineOptions({ name: "NConfirm" });

const props = defineProps({
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  confirmLabel: { type: String, default: "Confirm" },
  cancelLabel: { type: String, default: "Cancel" },
  color: { type: String as PropType<ButtonColor>, default: "primary" },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  closeOnConfirm: { type: Boolean, default: true },
  to: {
    type: [String, Object, Boolean] as PropType<DialogProps["to"]>,
    default: "body",
  },
});

const emit = defineEmits<{
  /** The confirm button was pressed */
  confirm: [];
}>();

const open = defineModel<boolean>("open", { default: false });

defineSlots<{
  /** What opens the dialog when clicked, e.g. a button */
  default?: () => unknown;
}>();

function show() {
  if (!props.disabled) open.value = true;
}

function confirm() {
  emit("confirm");
  if (props.closeOnConfirm) open.value = false;
}
</script>

<template>
  <span class="n-confirm" @click="show"><slot /></span>
  <NDialog
    v-model:open="open"
    :title="title"
    :description="description"
    :label="confirmLabel"
    :dismissible="!loading"
    :to="to"
  >
    <template #footer>
      <NButton
        variant="ghost"
        color="neutral"
        autofocus
        :label="cancelLabel"
        :disabled="loading"
        @click="open = false"
      />
      <NButton
        :color="color"
        :label="confirmLabel"
        :loading="loading"
        @click="confirm"
      />
    </template>
  </NDialog>
</template>
