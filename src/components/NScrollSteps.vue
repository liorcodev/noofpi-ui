<script setup lang="ts">
import {
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type PropType,
} from "vue";
import type {
  ScrollStepsItem,
  ScrollStepsProps,
  ScrollStepsSide,
} from "../types";
import { elementOf } from "../internal/scroll-progress";

defineOptions({ name: "NScrollSteps" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<ScrollStepsProps["as"]>,
    default: "section",
  },
  steps: { type: Array as PropType<ScrollStepsItem[]>, default: () => [] },
  side: { type: String as PropType<ScrollStepsSide>, default: "end" },
  top: { type: Number, default: 80 },
  headingAs: { type: String, default: "h3" },
});

const model = defineModel<number>({ default: 0 });

const root = ref<unknown>(null);
let observer: IntersectionObserver | undefined;

// A step becomes the active one when it crosses the middle of the viewport
const observe = () => {
  observer?.disconnect();
  const el = elementOf(root.value);
  if (!el || typeof IntersectionObserver === "undefined") return;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting)
          model.value = Number((entry.target as HTMLElement).dataset.index);
      }
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  el.querySelectorAll(".n-scroll-steps-step").forEach((step) =>
    observer!.observe(step),
  );
};

onMounted(observe);
watch(
  () => props.steps.length,
  () => nextTick(observe),
);
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <component
    :is="as"
    ref="root"
    class="n-scroll-steps"
    :data-side="side"
    :style="{ '--n-scroll-steps-top': `${top}px` }"
  >
    <div class="n-scroll-steps-list">
      <article
        v-for="(step, index) in steps"
        :key="index"
        class="n-scroll-steps-step"
        :data-index="index"
        :data-active="index === model ? '' : undefined"
      >
        <slot name="step" :step="step" :index="index" :active="index === model">
          <component
            :is="headingAs"
            v-if="step.title"
            class="n-scroll-steps-title"
          >
            {{ step.title }}
          </component>
          <p v-if="step.description" class="n-scroll-steps-description">
            {{ step.description }}
          </p>
        </slot>
      </article>
    </div>
    <div class="n-scroll-steps-pane">
      <slot name="visual" :index="model" :step="steps[model]">
        <template v-for="(step, index) in steps" :key="index">
          <img
            v-if="step.image"
            class="n-scroll-steps-image"
            :src="step.image"
            :alt="index === model ? (step.alt ?? '') : ''"
            :aria-hidden="index === model ? undefined : 'true'"
            :data-active="index === model ? '' : undefined"
          />
        </template>
      </slot>
    </div>
  </component>
</template>
