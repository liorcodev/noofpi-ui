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

// The wrapper is measured and the inner layer is moved, so the move doesn't feed back into the measure
const update = () => {
  const el = elementOf(root.value);
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const [size, start, length] =
    props.axis === "x"
      ? ([rect.width, rect.left, window.innerWidth] as const)
      : ([rect.height, rect.top, window.innerHeight] as const);
  const offset = (length / 2 - (start + size / 2)) * props.speed;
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
