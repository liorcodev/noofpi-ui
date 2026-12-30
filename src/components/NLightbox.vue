<script setup lang="ts">
import { computed, nextTick, ref, watch, type PropType } from "vue";
import type { ComponentSize, LightboxItem, LightboxProps } from "../types";
import { defaultSize } from "../internal/config";
import NButton from "./NButton.vue";
import NDialog from "./NDialog.vue";
import NIcon from "./NIcon.vue";

defineOptions({ name: "NLightbox" });

const props = defineProps({
  items: {
    type: Array as PropType<LightboxItem[]>,
    default: () => [],
  },
  loop: { type: Boolean, default: false },
  zoom: { type: Boolean, default: true },
  maxZoom: { type: Number, default: 4 },
  dismissible: { type: Boolean, default: true },
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  to: {
    type: [String, Object, Boolean] as PropType<LightboxProps["to"]>,
    default: "body",
  },
  label: { type: String, default: "Image viewer" },
  closeLabel: { type: String, default: "Close" },
  prevLabel: { type: String, default: "Previous image" },
  nextLabel: { type: String, default: "Next image" },
  zoomInLabel: { type: String, default: "Zoom in" },
  zoomOutLabel: { type: String, default: "Zoom out" },
  counterLabel: {
    type: Function as PropType<(position: number, total: number) => string>,
    default: (position: number, total: number) => `${position} of ${total}`,
  },
  errorText: { type: String, default: "Image failed to load" },
});

const open = defineModel<boolean>("open", { default: false });
const index = defineModel<number>("index", { default: 0 });

const shown = computed({
  get: () => open.value && props.items.length > 0,
  set: (value) => {
    open.value = value;
  },
});
const current = computed(() =>
  Math.max(0, Math.min(Math.floor(index.value) || 0, props.items.length - 1)),
);
const item = computed(() => props.items[current.value]);
const several = computed(() => props.items.length > 1);
const hasPrev = computed(() => props.loop || current.value > 0);
const hasNext = computed(
  () => props.loop || current.value < props.items.length - 1,
);

const root = ref<HTMLElement>();
const stage = ref<HTMLElement>();
const image = ref<HTMLImageElement>();

const status = ref<"loading" | "loaded" | "error">("loading");
const scale = ref(1);
const offset = ref({ x: 0, y: 0 });
const dragging = ref(false);

const BUTTON_STEP = 1.5;
const PAN_STEP = 80;
// Pointer travel, in px, after which a press is a drag rather than a click
const SLOP = 5;
const SWIPE = 50;

function resetZoom() {
  scale.value = 1;
  offset.value = { x: 0, y: 0 };
}

/** Keeps the image from being panned past its edges */
function clampOffset(x: number, y: number) {
  const width = (image.value?.offsetWidth ?? 0) * scale.value;
  const height = (image.value?.offsetHeight ?? 0) * scale.value;
  const maxX = Math.max(0, (width - (stage.value?.clientWidth ?? 0)) / 2);
  const maxY = Math.max(0, (height - (stage.value?.clientHeight ?? 0)) / 2);
  return {
    x: Math.min(maxX, Math.max(-maxX, x)),
    y: Math.min(maxY, Math.max(-maxY, y)),
  };
}

/** A point of the screen relative to the center of the stage */
function fromCenter(clientX: number, clientY: number) {
  const box = stage.value!.getBoundingClientRect();
  return {
    x: clientX - box.left - box.width / 2,
    y: clientY - box.top - box.height / 2,
  };
}

/** Zooms so that what is under `point` stays there */
function zoomTo(next: number, point = { x: 0, y: 0 }) {
  if (!props.zoom || status.value !== "loaded") return;
  const value = Math.min(Math.max(next, 1), Math.max(props.maxZoom, 1));
  const ratio = value / scale.value;
  scale.value = value;
  offset.value =
    value === 1
      ? { x: 0, y: 0 }
      : clampOffset(
          point.x - (point.x - offset.value.x) * ratio,
          point.y - (point.y - offset.value.y) * ratio,
        );
}

const pan = (x: number, y: number) =>
  (offset.value = clampOffset(offset.value.x + x, offset.value.y + y));

function go(to: number) {
  const count = props.items.length;
  const next = props.loop
    ? (to + count) % count
    : Math.min(Math.max(to, 0), count - 1);
  if (next !== current.value) index.value = next;
}

const isRtl = () => getComputedStyle(root.value!).direction === "rtl";

function onKeydown(event: KeyboardEvent) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const { key } = event;
  const zoomed = scale.value > 1;
  const step = isRtl() ? -1 : 1;
  if (key === "ArrowLeft") zoomed ? pan(PAN_STEP, 0) : go(current.value - step);
  else if (key === "ArrowRight")
    zoomed ? pan(-PAN_STEP, 0) : go(current.value + step);
  else if (key === "ArrowUp" && zoomed) pan(0, PAN_STEP);
  else if (key === "ArrowDown" && zoomed) pan(0, -PAN_STEP);
  else if (key === "Home") go(0);
  else if (key === "End") go(props.items.length - 1);
  else if (key === "+" || key === "=") zoomTo(scale.value * BUTTON_STEP);
  else if (key === "-") zoomTo(scale.value / BUTTON_STEP);
  else if (key === "0") zoomTo(1);
  else return;
  event.preventDefault();
}

const pointers = new Map<number, { x: number; y: number }>();
let start = { x: 0, y: 0 };
let pinch: { distance: number; scale: number } | null = null;
let moved = false;

const distance = () => {
  const [a, b] = [...pointers.values()];
  return Math.hypot(a!.x - b!.x, a!.y - b!.y);
};

function onPointerDown(event: PointerEvent) {
  if ((event.target as Element).closest("button")) return;
  if (!pointers.size) {
    moved = false;
    start = { x: event.clientX, y: event.clientY };
  }
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (pointers.size === 2) pinch = { distance: distance(), scale: scale.value };
}

function onPointerMove(event: PointerEvent) {
  const last = pointers.get(event.pointerId);
  if (!last) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (
    !moved &&
    !pinch &&
    Math.hypot(event.clientX - start.x, event.clientY - start.y) <= SLOP
  )
    return;
  // Captured only once it is a drag: capturing on press would move the target of the click to the stage
  if (!moved) stage.value?.setPointerCapture?.(event.pointerId);
  moved = true;
  dragging.value = true;
  if (pinch && pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    zoomTo(
      pinch.scale * (distance() / pinch.distance),
      fromCenter((a!.x + b!.x) / 2, (a!.y + b!.y) / 2),
    );
  } else if (scale.value > 1)
    pan(event.clientX - last.x, event.clientY - last.y);
}

function onPointerUp(event: PointerEvent) {
  if (!pointers.delete(event.pointerId) || pointers.size) return;
  dragging.value = false;
  const wasPinch = pinch !== null;
  pinch = null;
  if (wasPinch || scale.value > 1 || event.type === "pointercancel") return;
  const x = event.clientX - start.x;
  const y = event.clientY - start.y;
  if (Math.abs(x) < SWIPE || Math.abs(x) < Math.abs(y)) return;
  go(current.value + (x < 0 === !isRtl() ? 1 : -1));
}

function onClick(event: MouseEvent) {
  if (moved) {
    moved = false;
    return;
  }
  const target = event.target as HTMLElement;
  if (target === image.value)
    zoomTo(scale.value > 1 ? 1 : 2, fromCenter(event.clientX, event.clientY));
  // The empty areas around the image
  else if (props.dismissible && target.dataset.backdrop !== undefined)
    shown.value = false;
}

function onWheel(event: WheelEvent) {
  zoomTo(
    scale.value * Math.exp(-event.deltaY * 0.002),
    fromCenter(event.clientX, event.clientY),
  );
}

function preload() {
  if (!shown.value || typeof Image === "undefined") return;
  const count = props.items.length;
  for (const step of [-1, 1]) {
    let next = current.value + step;
    if (props.loop) next = (next + count) % count;
    const src = props.items[next]?.src;
    if (src && next !== current.value) new Image().src = src;
  }
}

watch(
  [shown, () => item.value?.src, current],
  () => {
    status.value = "loading";
    resetZoom();
    pointers.clear();
    pinch = null;
    dragging.value = false;
    preload();
  },
  { immediate: true },
);

// A button that becomes disabled loses the focus, which would leave the keys without a target
watch([current, scale], async () => {
  if (!shown.value) return;
  await nextTick();
  const active = document.activeElement as HTMLButtonElement | null;
  if (!root.value?.contains(active) || active?.disabled)
    root.value?.focus({ preventScroll: true });
});
</script>

<template>
  <NDialog
    v-model:open="shown"
    :to="to"
    :label="label"
    :dismissible="dismissible"
    :close="false"
    size="full"
  >
    <div
      ref="root"
      class="n-lightbox"
      tabindex="-1"
      autofocus
      data-backdrop
      @keydown="onKeydown"
      @click="onClick"
    >
      <div class="n-lightbox-bar" data-backdrop>
        <span v-if="several" class="n-lightbox-counter" aria-live="polite">
          {{ counterLabel(current + 1, items.length) }}
        </span>
        <div class="n-lightbox-actions">
          <template v-if="zoom">
            <NButton
              class="n-lightbox-zoom-out"
              variant="ghost"
              color="neutral"
              shape="circle"
              :size="size"
              :glass="false"
              icon="i-lucide-zoom-out"
              :aria-label="zoomOutLabel"
              :disabled="scale <= 1"
              @click="zoomTo(scale / BUTTON_STEP)"
            />
            <NButton
              class="n-lightbox-zoom-in"
              variant="ghost"
              color="neutral"
              shape="circle"
              :size="size"
              :glass="false"
              icon="i-lucide-zoom-in"
              :aria-label="zoomInLabel"
              :disabled="status !== 'loaded' || scale >= maxZoom"
              @click="zoomTo(scale * BUTTON_STEP)"
            />
          </template>
          <NButton
            class="n-lightbox-close"
            variant="ghost"
            color="neutral"
            shape="circle"
            :size="size"
            :glass="false"
            icon="i-lucide-x"
            :aria-label="closeLabel"
            @click="shown = false"
          />
        </div>
      </div>

      <div
        ref="stage"
        class="n-lightbox-stage"
        data-backdrop
        :data-zoomed="scale > 1 ? '' : undefined"
        :data-dragging="dragging ? '' : undefined"
        @pointerdown="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @wheel.prevent="onWheel"
      >
        <img
          v-if="item && status !== 'error'"
          :key="item.src"
          ref="image"
          class="n-lightbox-image"
          :src="item.src"
          :alt="item.alt ?? ''"
          :data-loading="status === 'loading' ? '' : undefined"
          :style="{
            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
          }"
          draggable="false"
          @load="status = 'loaded'"
          @error="status = 'error'"
        />
        <span
          v-if="status === 'loading'"
          class="n-lightbox-spinner n-spin"
          aria-hidden="true"
        />
        <div v-else-if="status === 'error'" class="n-lightbox-error">
          <NIcon name="i-lucide-image-off" />
          <span role="alert">{{ errorText }}</span>
        </div>
        <template v-if="several">
          <NButton
            class="n-lightbox-prev"
            variant="ghost"
            color="neutral"
            shape="circle"
            :size="size"
            :glass="false"
            icon="i-lucide-chevron-left"
            :aria-label="prevLabel"
            :disabled="!hasPrev"
            @click="go(current - 1)"
          />
          <NButton
            class="n-lightbox-next"
            variant="ghost"
            color="neutral"
            shape="circle"
            :size="size"
            :glass="false"
            icon="i-lucide-chevron-right"
            :aria-label="nextLabel"
            :disabled="!hasNext"
            @click="go(current + 1)"
          />
        </template>
      </div>

      <div v-if="item?.title || item?.description" class="n-lightbox-caption">
        <p v-if="item.title" class="n-lightbox-title">{{ item.title }}</p>
        <p v-if="item.description" class="n-lightbox-description">
          {{ item.description }}
        </p>
      </div>
    </div>
  </NDialog>
</template>
