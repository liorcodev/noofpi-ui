<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type PropType,
} from "vue";
import type { StickyProps } from "../types";

defineOptions({ name: "NSticky" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<StickyProps["as"]>,
    default: "div",
  },
  /** Distance in px from the top of the viewport where it sticks */
  top: { type: Number, default: undefined },
  /** Distance in px from the bottom of the viewport where it sticks, instead of the top */
  bottom: { type: Number, default: undefined },
  zIndex: { type: Number, default: 10 },
  /** Adds a shadow while it is stuck */
  shadow: { type: Boolean, default: false },
});

defineSlots<{
  default?: (props: { stuck: boolean }) => unknown;
}>();

/** Whether it is stuck to its edge right now (`v-model:stuck`) */
const stuck = defineModel<boolean>("stuck", { default: false });

const root = ref<HTMLElement | { $el: HTMLElement }>();
let observer: IntersectionObserver | undefined;

const atBottom = computed(() => props.bottom !== undefined);
const offset = computed(() =>
  atBottom.value ? props.bottom! : (props.top ?? 0),
);

// While stuck, the viewport clips the element by 1px (the extra margin), so it is never fully visible.
// This follows the page scroll, not an inner scroll container
function observe() {
  observer?.disconnect();
  const element =
    root.value && "$el" in root.value ? root.value.$el : root.value;
  if (!element || typeof IntersectionObserver === "undefined") return;
  const margin = `${-(offset.value + 1)}px`;
  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry) stuck.value = entry.intersectionRatio < 1;
    },
    {
      threshold: [1],
      rootMargin: atBottom.value
        ? `0px 0px ${margin} 0px`
        : `${margin} 0px 0px 0px`,
    },
  );
  observer.observe(element);
}

onMounted(observe);
watch([atBottom, offset], observe);
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <component
    :is="as"
    ref="root"
    class="n-sticky"
    :data-stuck="stuck ? '' : undefined"
    :data-shadow="shadow ? '' : undefined"
    :data-edge="atBottom ? 'bottom' : 'top'"
    :style="{
      top: atBottom ? undefined : `${top ?? 0}px`,
      bottom: atBottom ? `${bottom}px` : undefined,
      zIndex,
    }"
  >
    <slot :stuck="stuck" />
  </component>
</template>
