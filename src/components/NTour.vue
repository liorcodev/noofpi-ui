<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  useId,
  watch,
  type PropType,
} from "vue";
import type { TooltipPlacement, TourProps, TourStep } from "../types";
import NButton from "./NButton.vue";

defineOptions({ name: "NTour" });

const props = defineProps({
  steps: { type: Array as PropType<TourStep[]>, required: true },
  padding: { type: Number, default: 8 },
  overlay: { type: Boolean, default: true },
  closeOnOverlay: { type: Boolean, default: false },
  to: {
    type: [String, Object, Boolean] as PropType<TourProps["to"]>,
    default: "body",
  },
  nextLabel: { type: String, default: "Next" },
  prevLabel: { type: String, default: "Back" },
  doneLabel: { type: String, default: "Done" },
  skipLabel: { type: String, default: "Skip" },
});

const emit = defineEmits<{
  /** The button of the last step was pressed */
  finish: [];
  /** The tour was closed before its end (Skip, Escape, or a click on the dimmed area) */
  skip: [];
}>();

const open = defineModel<boolean>("open", { default: false });
const step = defineModel<number>("step", { default: 0 });

defineSlots<{
  /** Replaces the title of a step */
  title?: (props: { step: TourStep; index: number; total: number }) => unknown;
  /** Replaces the content of a step */
  content?: (props: {
    step: TourStep;
    index: number;
    total: number;
  }) => unknown;
}>();

const GAP = 12;
const MARGIN = 12;
const FOCUSABLE =
  'button:not([disabled]), a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
const OPPOSITES = {
  top: "bottom",
  right: "left",
  bottom: "top",
  left: "right",
} as const;

const id = `n-tour-${useId()}`;
const mounted = ref(false);
const panel = ref<HTMLElement>();
const spot = ref<{
  top: number;
  left: number;
  width: number;
  height: number;
}>();
const cardStyle = ref<Record<string, string>>({});
const placement = ref<TooltipPlacement>("bottom");
let previousFocus: HTMLElement | null = null;

const total = computed(() => props.steps.length);
const index = computed(() =>
  Math.min(Math.max(Math.trunc(step.value) || 0, 0), total.value - 1),
);
const current = computed<TourStep | undefined>(() => props.steps[index.value]);
const isFirst = computed(() => index.value === 0);
const isLast = computed(() => index.value === total.value - 1);
const shown = computed(() => open.value && Boolean(current.value));

function resolveTarget(target: TourStep["target"]): HTMLElement | null {
  if (!target) return null;
  if (typeof target === "string") return document.querySelector(target);
  if (typeof target === "function") return target() ?? null;
  return target;
}

function place(reveal: boolean) {
  const target = resolveTarget(current.value?.target);
  if (target && reveal)
    target.scrollIntoView({ block: "nearest", inline: "nearest" });
  const box = target?.getBoundingClientRect();
  spot.value = box
    ? {
        top: box.top - props.padding,
        left: box.left - props.padding,
        width: box.width + props.padding * 2,
        height: box.height + props.padding * 2,
      }
    : undefined;

  const card = panel.value;
  if (!card) return;
  const width = card.offsetWidth;
  const height = card.offsetHeight;
  const maxLeft = Math.max(MARGIN, window.innerWidth - width - MARGIN);
  const maxTop = Math.max(MARGIN, window.innerHeight - height - MARGIN);
  const clampLeft = (value: number) =>
    Math.round(Math.min(Math.max(MARGIN, value), maxLeft));
  const clampTop = (value: number) =>
    Math.round(Math.min(Math.max(MARGIN, value), maxTop));

  const anchor = spot.value;
  if (!anchor) {
    cardStyle.value = {
      left: `${clampLeft((window.innerWidth - width) / 2)}px`,
      top: `${clampTop((window.innerHeight - height) / 2)}px`,
    };
    return;
  }

  const wanted = current.value?.placement ?? "bottom";
  const room = GAP + MARGIN;
  const fits = {
    top: anchor.top >= height + room,
    right: anchor.left + anchor.width + width + room <= window.innerWidth,
    bottom: anchor.top + anchor.height + height + room <= window.innerHeight,
    left: anchor.left >= width + room,
  };
  const side =
    !fits[wanted] && fits[OPPOSITES[wanted]] ? OPPOSITES[wanted] : wanted;

  let left = anchor.left + anchor.width / 2 - width / 2;
  let top = anchor.top + anchor.height / 2 - height / 2;
  if (side === "top") top = anchor.top - height - GAP;
  else if (side === "bottom") top = anchor.top + anchor.height + GAP;
  else if (side === "left") left = anchor.left - width - GAP;
  else left = anchor.left + anchor.width + GAP;

  placement.value = side;
  cardStyle.value = {
    left: `${clampLeft(left)}px`,
    top: `${clampTop(top)}px`,
  };
}

async function show() {
  await nextTick();
  place(true);
  panel.value?.focus({ preventScroll: true });
}

function onViewportChange() {
  if (shown.value) place(false);
}

watch(
  shown,
  async (isShown) => {
    if (isShown) {
      previousFocus = document.activeElement as HTMLElement | null;
      await show();
    } else {
      spot.value = undefined;
      previousFocus?.focus?.({ preventScroll: true });
      previousFocus = null;
    }
  },
  { flush: "post" },
);

watch(index, () => shown.value && show());
watch(
  () => props.steps,
  async () => {
    if (!shown.value) return;
    await nextTick();
    place(true);
  },
  { deep: true },
);
watch(
  () => props.padding,
  () => shown.value && place(false),
);

onMounted(() => {
  mounted.value = true;
  window.addEventListener("resize", onViewportChange);
  window.addEventListener("scroll", onViewportChange, true);
  if (shown.value) {
    previousFocus = document.activeElement as HTMLElement | null;
    show();
  }
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", onViewportChange);
  window.removeEventListener("scroll", onViewportChange, true);
});

function next() {
  if (isLast.value) finish();
  else step.value = index.value + 1;
}

function prev() {
  if (!isFirst.value) step.value = index.value - 1;
}

function finish() {
  open.value = false;
  step.value = 0;
  emit("finish");
}

function skip() {
  open.value = false;
  step.value = 0;
  emit("skip");
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    event.stopPropagation();
    skip();
    return;
  }
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    const rtl =
      panel.value && getComputedStyle(panel.value).direction === "rtl";
    event.preventDefault();
    if ((event.key === "ArrowRight") !== Boolean(rtl)) next();
    else prev();
    return;
  }
  if (event.key !== "Tab" || !panel.value) return;
  const items = [...panel.value.querySelectorAll<HTMLElement>(FOCUSABLE)];
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement;
  if (!first || !last) {
    event.preventDefault();
  } else if (event.shiftKey && (active === first || active === panel.value)) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
}

function onBackdrop() {
  if (props.closeOnOverlay) skip();
  else panel.value?.focus({ preventScroll: true });
}

const spotStyle = computed(() =>
  spot.value
    ? {
        top: `${Math.round(spot.value.top)}px`,
        left: `${Math.round(spot.value.left)}px`,
        width: `${Math.round(spot.value.width)}px`,
        height: `${Math.round(spot.value.height)}px`,
      }
    : undefined,
);
</script>

<template>
  <Teleport v-if="mounted" :to="to || 'body'" :disabled="to === false">
    <Transition name="n-tour">
      <div
        v-if="shown && current"
        class="n-tour"
        :data-overlay="overlay ? '' : undefined"
      >
        <div
          class="n-tour-backdrop"
          :data-solo="spot ? undefined : ''"
          @click="onBackdrop"
        />
        <div
          v-if="spot"
          class="n-tour-spot"
          :style="spotStyle"
          aria-hidden="true"
        />
        <div
          ref="panel"
          class="n-tour-card"
          role="dialog"
          aria-modal="true"
          tabindex="-1"
          :aria-labelledby="current.title ? `${id}-title` : undefined"
          :aria-describedby="current.content ? `${id}-content` : undefined"
          :data-placement="spot ? placement : undefined"
          :style="cardStyle"
          @keydown="onKeydown"
        >
          <h2
            v-if="current.title || $slots.title"
            :id="`${id}-title`"
            class="n-tour-title"
          >
            <slot name="title" :step="current" :index="index" :total="total">{{
              current.title
            }}</slot>
          </h2>
          <div
            v-if="current.content || $slots.content"
            :id="`${id}-content`"
            class="n-tour-content"
          >
            <slot
              name="content"
              :step="current"
              :index="index"
              :total="total"
              >{{ current.content }}</slot
            >
          </div>
          <div class="n-tour-footer">
            <span class="n-tour-progress">{{ index + 1 }} / {{ total }}</span>
            <span class="n-tour-actions">
              <NButton
                v-if="!isLast"
                size="sm"
                variant="ghost"
                color="neutral"
                :label="skipLabel"
                @click="skip"
              />
              <NButton
                v-if="!isFirst"
                size="sm"
                variant="outline"
                color="neutral"
                :label="prevLabel"
                @click="prev"
              />
              <NButton
                size="sm"
                :label="isLast ? doneLabel : nextLabel"
                @click="next"
              />
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
