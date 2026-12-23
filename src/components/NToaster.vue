<script setup lang="ts">
import { computed, useTemplateRef, watch, type PropType } from "vue";
import { useToast } from "../composables/useToast";
import type { ToastPosition, ToastVariant } from "../types";
import NToast from "./NToast.vue";

defineOptions({ name: "NToaster" });

const props = defineProps({
  position: {
    type: String as PropType<ToastPosition>,
    default: "bottom-right",
  },
  /** Default `duration` of toasts that don't set their own */
  duration: { type: Number, default: 5000 },
  /** Default `variant` of toasts that don't set their own */
  variant: { type: String as PropType<ToastVariant>, default: "accent" },
  /** Toasts shown at once; the oldest ones wait until there is room */
  max: { type: Number, default: 5 },
});

const { toasts, remove } = useToast();

const visible = computed(() =>
  props.max > 0 ? toasts.value.slice(0, props.max) : toasts.value,
);

const root = useTemplateRef<HTMLElement>("root");

// A leaving toast turns `position: absolute`, which alone would move it to the start of the list.
// Before the DOM changes, give every toast its current offset from the edge the toaster is anchored to;
// it has no effect until the toast leaves.
watch(visible, () => {
  const list = root.value?.firstElementChild as HTMLElement | null | undefined;
  if (!list) return;
  const fromTop = props.position.startsWith("top");
  for (const el of Array.from(list.children) as HTMLElement[]) {
    const offset = fromTop
      ? el.offsetTop
      : list.offsetHeight - el.offsetTop - el.offsetHeight;
    el.style[fromTop ? "top" : "bottom"] = `${offset}px`;
  }
});
</script>

<template>
  <div ref="root" class="n-toaster" :data-position="position">
    <TransitionGroup name="n-toaster" tag="div" class="n-toaster-list">
      <NToast
        v-for="toast in visible"
        :key="toast.id"
        v-bind="{
          duration,
          ...toast,
          variant: toast.variant ?? variant,
          id: undefined,
          onClose: undefined,
        }"
        @close="remove(toast.id)"
      />
    </TransitionGroup>
  </div>
</template>
