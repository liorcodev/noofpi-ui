<script setup lang="ts">
import { computed, ref, type PropType } from "vue";
import type { SplitterOrientation } from "../types";

defineOptions({ name: "NSplitter" });

const props = defineProps({
  orientation: {
    type: String as PropType<SplitterOrientation>,
    default: "horizontal",
  },
  defaultSize: { type: Number, default: 50 },
  min: { type: Number, default: 10 },
  max: { type: Number, default: 90 },
  step: { type: Number, default: 2 },
  disabled: { type: Boolean, default: false },
  handleLabel: { type: String, default: "Resize" },
});

const emit = defineEmits<{
  /** A drag or a key press ended on this size of the first pane, in percent */
  resizeEnd: [size: number];
}>();

/** Size of the first pane in percent */
const size = defineModel<number>("size", { default: 50 });

defineSlots<{
  /** The first pane: the left one (the right one in right-to-left) or the top one */
  start?: () => unknown;
  /** The second pane */
  end?: () => unknown;
}>();

const root = ref<HTMLElement>();
const handle = ref<HTMLElement>();
const dragging = ref(false);

const horizontal = computed(() => props.orientation === "horizontal");
const clamped = computed(() => clamp(size.value));

function clamp(value: number) {
  const low = Math.min(props.min, props.max);
  const high = Math.max(props.min, props.max);
  return Math.round(Math.min(Math.max(value, low), high) * 100) / 100;
}

function set(value: number) {
  const next = clamp(value);
  if (next !== size.value) size.value = next;
}

function fromPointer(event: PointerEvent) {
  const box = root.value?.getBoundingClientRect();
  const bar = handle.value;
  if (!box || !bar) return;
  if (horizontal.value) {
    const rtl = getComputedStyle(root.value!).direction === "rtl";
    const distance = rtl ? box.right - event.clientX : event.clientX - box.left;
    const room = box.width - bar.offsetWidth;
    if (room > 0) set(((distance - bar.offsetWidth / 2) / room) * 100);
  } else {
    const room = box.height - bar.offsetHeight;
    if (room > 0)
      set(((event.clientY - box.top - bar.offsetHeight / 2) / room) * 100);
  }
}

function onPointerDown(event: PointerEvent) {
  if (props.disabled || event.button !== 0) return;
  event.preventDefault();
  handle.value?.setPointerCapture(event.pointerId);
  handle.value?.focus();
  dragging.value = true;
}

function onPointerMove(event: PointerEvent) {
  if (dragging.value) fromPointer(event);
}

function onPointerUp() {
  if (!dragging.value) return;
  dragging.value = false;
  emit("resizeEnd", clamped.value);
}

function onKeydown(event: KeyboardEvent) {
  if (props.disabled) return;
  const rtl =
    horizontal.value &&
    root.value &&
    getComputedStyle(root.value).direction === "rtl";
  const amount = props.step * (event.shiftKey ? 5 : 1);
  let next: number | undefined;
  if (event.key === "Home") next = props.min;
  else if (event.key === "End") next = props.max;
  else if (horizontal.value && event.key === "ArrowLeft")
    next = clamped.value + (rtl ? amount : -amount);
  else if (horizontal.value && event.key === "ArrowRight")
    next = clamped.value + (rtl ? -amount : amount);
  else if (!horizontal.value && event.key === "ArrowUp")
    next = clamped.value - amount;
  else if (!horizontal.value && event.key === "ArrowDown")
    next = clamped.value + amount;
  if (next === undefined) return;
  event.preventDefault();
  set(next);
  emit("resizeEnd", clamped.value);
}

function reset() {
  if (props.disabled) return;
  set(props.defaultSize);
  emit("resizeEnd", clamped.value);
}
</script>

<template>
  <div
    ref="root"
    class="n-splitter"
    :data-orientation="orientation"
    :data-dragging="dragging ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :style="{ '--n-splitter-pos': clamped }"
  >
    <div class="n-splitter-pane" data-pane="start"><slot name="start" /></div>
    <div
      ref="handle"
      class="n-splitter-handle"
      role="separator"
      :tabindex="disabled ? undefined : 0"
      :aria-orientation="horizontal ? 'vertical' : 'horizontal'"
      :aria-label="handleLabel"
      :aria-valuenow="Math.round(clamped)"
      :aria-valuemin="Math.round(Math.min(min, max))"
      :aria-valuemax="Math.round(Math.max(min, max))"
      :aria-disabled="disabled ? 'true' : undefined"
      @pointerdown="onPointerDown"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
      @keydown="onKeydown"
      @dblclick="reset"
    >
      <span class="n-splitter-grip" aria-hidden="true" />
    </div>
    <div class="n-splitter-pane" data-pane="end"><slot name="end" /></div>
  </div>
</template>
