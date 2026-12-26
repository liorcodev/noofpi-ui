<script setup lang="ts">
import { onBeforeUnmount, onMounted, watch, type PropType } from "vue";
import type {
  ButtonColor,
  ButtonIcon,
  EmptyStateAction,
  NoticeClosing,
} from "../types";
import NButton from "./NButton.vue";
import NDialog from "./NDialog.vue";
import NIcon from "./NIcon.vue";

defineOptions({ name: "NNotice" });

const props = defineProps({
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  icon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: "i-lucide-circle-check",
  },
  iconSize: { type: [Number, String], default: undefined },
  color: { type: String as PropType<ButtonColor>, default: "success" },
  closing: { type: String as PropType<NoticeClosing>, default: "manual" },
  delay: { type: Number, default: 5 },
  close: { type: Boolean, default: false },
  actions: {
    type: Array as PropType<EmptyStateAction[]>,
    default: () => [],
  },
});

const emit = defineEmits<{
  /** The close button (`close`) was pressed */
  close: [];
  /** `closing="auto"` closed the window after `delay` */
  timeout: [];
}>();

const open = defineModel<boolean>("open", { default: false });

defineSlots<{
  /** Replaces the buttons of `actions`. Call `close()` to close the window */
  actions?: (props: { close: () => void }) => unknown;
}>();

let timer: ReturnType<typeof setTimeout> | undefined;

function hide() {
  open.value = false;
}

function stopTimer() {
  clearTimeout(timer);
}

function startTimer() {
  stopTimer();
  if (!open.value || props.closing !== "auto") return;
  timer = setTimeout(() => {
    hide();
    emit("timeout");
  }, props.delay * 1000);
}

// Started on mount and on changes only, so no timer runs during SSR
watch([open, () => props.closing, () => props.delay], startTimer);
onMounted(startTimer);
onBeforeUnmount(stopTimer);

// The dialog is not dismissible, so only its close button asks to close it
function onCloseButton() {
  hide();
  emit("close");
}
</script>

<template>
  <NDialog
    :open="open"
    :close="close"
    :dismissible="false"
    :label="title ?? description"
    size="sm"
    @update:open="onCloseButton"
  >
    <div
      class="n-notice"
      :data-color="color"
      :style="{
        '--n-notice-icon-size':
          typeof iconSize === 'number' ? `${iconSize}px` : iconSize,
      }"
    >
      <div v-if="icon" class="n-notice-media">
        <NIcon :name="icon" class="n-notice-icon" />
      </div>
      <h3 v-if="title" class="n-notice-title">{{ title }}</h3>
      <p v-if="description" class="n-notice-description">{{ description }}</p>
      <div v-if="actions.length || $slots.actions" class="n-notice-actions">
        <slot name="actions" :close="hide">
          <NButton
            v-for="(action, index) in actions"
            :key="index"
            :color="action.color ?? color"
            v-bind="action"
            @click="hide"
          />
        </slot>
      </div>
    </div>
  </NDialog>
</template>
