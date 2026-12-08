<script setup lang="ts">
import {
  nextTick,
  onBeforeUnmount,
  onMounted,
  onUpdated,
  ref,
  type PropType,
} from "vue";
import type { ScrollStackProps } from "../types";
import { clamp, elementOf, trackScroll } from "../internal/scroll-progress";

defineOptions({ name: "NScrollStack" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<ScrollStackProps["as"]>,
    default: "div",
  },
  top: { type: Number, default: 80 },
  offset: { type: Number, default: 16 },
  gap: { type: Number, default: 32 },
  scale: { type: Number, default: 0.05 },
  dim: { type: Number, default: 0.08 },
  blur: { type: Number, default: 0 },
});

const root = ref<unknown>(null);
let stop: (() => void) | undefined;

const cards = () =>
  Array.from(elementOf(root.value)?.children ?? []) as HTMLElement[];

// A card is covered by the cards that stack over it: `--n-scroll-stack-depth` is how many of them
// have arrived (a card arriving counts for the share of its way into place)
const update = () => {
  const list = cards();
  const arrived = list.map((card, i) => {
    if (i === 0) return 0;
    const previous = list[i - 1]!;
    const previousBottom =
      props.top + (i - 1) * props.offset + previous.offsetHeight;
    const own = props.top + i * props.offset;
    const span = previousBottom - own;
    if (span <= 0) return 0;
    return clamp((previousBottom - card.getBoundingClientRect().top) / span);
  });
  list.forEach((card, i) => {
    card.style.setProperty("--n-scroll-stack-i", String(i));
    let depth = 0;
    for (let j = i + 1; j < list.length; j++) depth += arrived[j]!;
    card.style.setProperty("--n-scroll-stack-depth", depth.toFixed(3));
  });
};

const start = () => {
  stop?.();
  const el = elementOf(root.value);
  if (el) stop = trackScroll(el, update);
};

onMounted(start);
onUpdated(() => nextTick(update));
onBeforeUnmount(() => stop?.());
</script>

<template>
  <component
    :is="as"
    ref="root"
    class="n-scroll-stack"
    :style="{
      '--n-scroll-stack-top': `${top}px`,
      '--n-scroll-stack-offset': `${offset}px`,
      '--n-scroll-stack-gap': `${gap}px`,
      '--n-scroll-stack-scale': scale,
      '--n-scroll-stack-dim': dim,
      '--n-scroll-stack-blur': `${blur}px`,
    }"
  >
    <slot />
  </component>
</template>
