<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, type PropType } from "vue";
import type { ButtonIcon } from "../types";
import { configDefault, passedGlassProps } from "../internal/config";
import NButton from "./NButton.vue";

defineOptions({ name: "NScrollToTop", inheritAttrs: false });

const props = defineProps({
  ...passedGlassProps("scrollToTop"),
  /** Pixels scrolled before the button shows up */
  threshold: { type: Number, default: 400 },
  /** Accessible name of the button */
  label: { type: String, default: "Scroll to top" },
  icon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: "i-lucide-arrow-up",
  },
  smooth: { type: Boolean, default: true },
});

const visible = ref(false);
// Attributes such as `variant` win over these; an unset one is left to `NButton`
const appearance = {
  variant: configDefault("scrollToTop", "variant"),
  color: configDefault("scrollToTop", "color"),
  size: configDefault("scrollToTop", "size"),
  shape: configDefault("scrollToTop", "shape"),
  glassLift: configDefault("scrollToTop", "glassLift"),
};
// The element that scrolls the page, or null when the window itself does (as in `NDashboard`)
let scroller: Element | null = null;

// A page-level scroller covers most of the viewport; smaller ones (tables, menus, dialogs) are ignored
const isPageScroller = (el: Element) =>
  el.scrollHeight > el.clientHeight &&
  el.clientWidth >= window.innerWidth / 2 &&
  el.clientHeight >= window.innerHeight / 2;

const update = () => {
  const top = scroller ? scroller.scrollTop : window.scrollY;
  visible.value = top > props.threshold;
};
const onWindowScroll = () => {
  scroller = null;
  update();
};
// Scroll events don't bubble, so an inner scroller is caught in the capture phase
const onElementScroll = (event: Event) => {
  if (!(event.target instanceof Element) || !isPageScroller(event.target))
    return;
  scroller = event.target;
  update();
};
const scrollToTop = () => {
  const options: ScrollToOptions = {
    top: 0,
    behavior: props.smooth ? "smooth" : "auto",
  };
  if (scroller) scroller.scrollTo(options);
  else window.scrollTo(options);
};

onMounted(() => {
  update();
  window.addEventListener("scroll", onWindowScroll, { passive: true });
  document.addEventListener("scroll", onElementScroll, {
    capture: true,
    passive: true,
  });
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onWindowScroll);
  document.removeEventListener("scroll", onElementScroll, { capture: true });
});
</script>

<template>
  <Transition name="n-scroll-to-top">
    <NButton
      v-if="visible"
      v-bind="{ ...appearance, ...$attrs }"
      class="n-scroll-to-top"
      :glass="glass"
      :glass-shadow="glassShadow"
      :glass-sheen="glassSheen"
      :icon="icon"
      :aria-label="label"
      :title="label"
      @click="scrollToTop"
    />
  </Transition>
</template>
