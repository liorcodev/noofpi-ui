<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, type PropType } from "vue";
import type { ScrollBackgroundEffect, ScrollBackgroundProps } from "../types";
import { clamp, elementOf, trackScroll } from "../internal/scroll-progress";

defineOptions({ name: "NScrollBackground" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<ScrollBackgroundProps["as"]>,
    default: "div",
  },
  src: { type: String, default: undefined },
  effect: {
    type: String as PropType<ScrollBackgroundEffect>,
    default: "fade",
  },
  overlay: { type: Number, default: 0.4 },
  blur: { type: Number, default: 0 },
  distance: { type: Number, default: 80 },
});

const root = ref<unknown>(null);
let stop: (() => void) | undefined;

const mediaStyle = computed(() =>
  props.src
    ? { backgroundImage: `url(${JSON.stringify(props.src)})` }
    : undefined,
);

// `enter` goes from 0 to 1 as the section comes in, `leave` from 1 to 0 as it goes out and `progress`
// is how far it has travelled through the viewport; the CSS turns them into the effect
const update = () => {
  const el = elementOf(root.value);
  if (!el) return;
  const { top, bottom, height } = el.getBoundingClientRect();
  const view = window.innerHeight || 1;
  el.style.setProperty(
    "--n-scroll-bg-enter",
    clamp((view - top) / (view * 0.5)).toFixed(3),
  );
  el.style.setProperty(
    "--n-scroll-bg-leave",
    clamp(bottom / (view * 0.5)).toFixed(3),
  );
  el.style.setProperty(
    "--n-scroll-bg-progress",
    clamp((view - top) / (view + height || 1)).toFixed(3),
  );
};

onMounted(() => {
  const el = elementOf(root.value);
  if (el) stop = trackScroll(el, update);
});
onBeforeUnmount(() => stop?.());
</script>

<template>
  <component
    :is="as"
    ref="root"
    class="n-scroll-bg"
    :data-effect="effect"
    :style="{
      '--n-scroll-bg-overlay': overlay,
      '--n-scroll-bg-blur': `${blur}px`,
      '--n-scroll-bg-distance': `${distance}px`,
    }"
  >
    <div class="n-scroll-bg-layer" aria-hidden="true">
      <slot name="background">
        <div v-if="src" class="n-scroll-bg-media" :style="mediaStyle" />
      </slot>
      <div class="n-scroll-bg-overlay" />
    </div>
    <div class="n-scroll-bg-content">
      <slot />
    </div>
  </component>
</template>
