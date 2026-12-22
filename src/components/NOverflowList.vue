<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type PropType,
} from "vue";
import type { OverflowListProps } from "../types";
import NButton from "./NButton.vue";
import NPopover from "./NPopover.vue";

defineOptions({ name: "NOverflowList" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<OverflowListProps["as"]>,
    default: "div",
  },
  items: {
    type: Array as PropType<readonly unknown[]>,
    required: true,
  },
  /** Most items to show, however much room there is */
  max: { type: Number, default: undefined },
  /** Accessible name of the "+N" button, after the count */
  moreLabel: { type: String, default: "more" },
});

defineSlots<{
  /** One item */
  item?: (props: { item: any; index: number }) => unknown;
  /** Replaces the "+N" button that lists the items that don't fit */
  overflow?: (props: { items: any[]; count: number }) => unknown;
}>();

const root = ref<HTMLElement | { $el: HTMLElement }>();
// Everything is rendered first so the items can be measured, then only the ones that fit
const measuring = ref(true);
const visible = ref(props.items.length);
let widths: number[] = [];
let moreWidth = 0;
let observer: ResizeObserver | undefined;

const shown = computed(() =>
  measuring.value ? props.items : props.items.slice(0, visible.value),
);
const hidden = computed(() =>
  props.items.slice(measuring.value ? 0 : visible.value),
);
const hiddenCount = computed(() => hidden.value.length);
const showMore = computed(() => measuring.value || hiddenCount.value > 0);

function element() {
  const node = root.value;
  return node && "$el" in node ? node.$el : node;
}

function compute() {
  const el = element();
  if (!el || widths.length !== props.items.length) return;
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
  const available = el.clientWidth;
  const limit = props.max ?? Infinity;
  const total =
    widths.reduce((sum, width) => sum + width, 0) +
    gap * Math.max(widths.length - 1, 0);

  if (total <= available && widths.length <= limit) {
    visible.value = widths.length;
    return;
  }
  let used = 0;
  let count = 0;
  for (; count < widths.length && count < limit; count++) {
    const next = used + (count > 0 ? gap : 0) + widths[count]!;
    if (next + gap + moreWidth > available) break;
    used = next;
  }
  visible.value = count;
}

async function measure() {
  measuring.value = true;
  await nextTick();
  const el = element();
  if (!el) return;
  widths = Array.from(
    el.querySelectorAll<HTMLElement>(":scope > .n-overflow-list-item"),
    (node) => node.getBoundingClientRect().width,
  );
  moreWidth =
    el
      .querySelector<HTMLElement>(":scope > .n-overflow-list-more")
      ?.getBoundingClientRect().width ?? 0;
  measuring.value = false;
  compute();
}

onMounted(async () => {
  await measure();
  const el = element();
  if (el && typeof ResizeObserver !== "undefined") {
    observer = new ResizeObserver(() => !measuring.value && compute());
    observer.observe(el);
  }
});
onBeforeUnmount(() => observer?.disconnect());

watch([() => props.items, () => props.items.length, () => props.max], measure, {
  flush: "post",
});

/** Measures the items again, for when their content changed without `items` changing */
defineExpose({ refresh: measure });
</script>

<template>
  <component
    :is="as"
    ref="root"
    class="n-overflow-list"
    :data-measuring="measuring ? '' : undefined"
  >
    <span
      v-for="(item, index) in shown"
      :key="index"
      class="n-overflow-list-item"
    >
      <slot name="item" :item="item" :index="index" />
    </span>
    <span v-if="showMore" class="n-overflow-list-more">
      <slot name="overflow" :items="hidden" :count="hiddenCount">
        <NPopover placement="bottom-end" :label="`${hiddenCount} ${moreLabel}`">
          <NButton
            size="xs"
            variant="soft"
            color="neutral"
            :label="`+${hiddenCount}`"
            :aria-label="`${hiddenCount} ${moreLabel}`"
          />
          <template #content>
            <div class="n-overflow-list-popover">
              <div
                v-for="(item, index) in hidden"
                :key="index"
                class="n-overflow-list-popover-item"
              >
                <slot name="item" :item="item" :index="visible + index" />
              </div>
            </div>
          </template>
        </NPopover>
      </slot>
    </span>
  </component>
</template>
