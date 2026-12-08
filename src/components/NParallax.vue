<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type PropType } from "vue";
import type { ParallaxAxis, ParallaxProps } from "../types";
import { elementOf, trackScroll } from "../internal/scroll-progress";

defineOptions({ name: "NParallax" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<ParallaxProps["as"]>,
    default: "div",
  },
  speed: { type: Number, default: 0.2 },
  axis: { type: String as PropType<ParallaxAxis>, default: "y" },
});

const root = ref<unknown>(null);
let stop: (() => void) | undefined;

// The wrapper is measured and the inner layer is moved, so the move doesn't feed back into the measure.
// Scrolling is vertical, so the offset always follows the vertical position; `axis` only picks the direction it moves in.
const update = () => {
  const el = elementOf(root.value);
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const offset =
    (window.innerHeight / 2 - (rect.top + rect.height / 2)) * props.speed;
  el.style.setProperty("--n-parallax-offset", `${offset.toFixed(1)}px`);
};

onMounted(() => {
  const el = elementOf(root.value);
  if (el) stop = trackScroll(el, update);
});
onBeforeUnmount(() => stop?.());
</script>

<template>
  <component :is="as" ref="root" class="n-parallax" :data-axis="axis">
    <div class="n-parallax-layer">
      <slot />
    </div>
  </component>
</template>
