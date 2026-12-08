<script setup lang="ts">
import { onBeforeUnmount, onMounted, onUpdated, ref, type PropType } from "vue";
import type { ScrollRevealEffect, ScrollRevealProps } from "../types";
import { elementOf } from "../internal/scroll-progress";

defineOptions({ name: "NScrollReveal" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<ScrollRevealProps["as"]>,
    default: "div",
  },
  effect: {
    type: String as PropType<ScrollRevealEffect>,
    default: "slide-up",
  },
  delay: { type: Number, default: 0 },
  duration: { type: Number, default: 800 },
  stagger: { type: Number, default: 0 },
  threshold: { type: Number, default: 0.15 },
  once: { type: Boolean, default: true },
});

const emit = defineEmits<{ (e: "reveal", visible: boolean): void }>();

const root = ref<unknown>(null);
// Without script (or an observer) the content stays visible; it is hidden only once it can be revealed
const ready = ref(false);
const visible = ref(false);
let observer: IntersectionObserver | undefined;
let painted = false;
let pending: (() => void) | undefined;

// Each child gets its place in the sequence, `stagger` multiplies it in the CSS
const indexChildren = () => {
  Array.from(elementOf(root.value)?.children ?? []).forEach((child, index) =>
    (child as HTMLElement).style.setProperty(
      "--n-scroll-reveal-i",
      String(index),
    ),
  );
};

const setVisible = (value: boolean) => {
  if (visible.value === value) return;
  visible.value = value;
  emit("reveal", value);
};

onMounted(() => {
  indexChildren();
  const el = elementOf(root.value);
  if (!el || typeof IntersectionObserver === "undefined") return;
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1]!;
      const apply = () => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (props.once) observer?.disconnect();
        } else if (!props.once) setVisible(false);
      };
      if (painted) apply();
      else pending = apply;
    },
    // The bottom edge of the viewport is pulled in, so the effect plays on screen, not at its very edge
    { threshold: props.threshold, rootMargin: "0px 0px -12% 0px" },
  );
  observer.observe(el);
  ready.value = true;
  // Content already in view on load is revealed only after the hidden state was painted, or there is nothing to transition from
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      painted = true;
      pending?.();
      pending = undefined;
    }),
  );
});
onUpdated(indexChildren);
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <component
    :is="as"
    ref="root"
    class="n-scroll-reveal"
    :data-effect="effect"
    :data-ready="ready ? '' : undefined"
    :data-visible="visible ? '' : undefined"
    :data-stagger="stagger > 0 ? '' : undefined"
    :style="{
      '--n-scroll-reveal-delay': `${delay}ms`,
      '--n-scroll-reveal-duration': `${duration}ms`,
      '--n-scroll-reveal-stagger': `${stagger}ms`,
    }"
  >
    <slot />
  </component>
</template>
