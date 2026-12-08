<script setup lang="ts">
import { computed, useSlots, type PropType } from "vue";
import type {
  ButtonIcon,
  ComponentSize,
  SectionAlign,
  SectionProps,
} from "../types";
import { defaultSize } from "../internal/config";
import { resolveColor } from "../utils/background";

defineOptions({ name: "NSection" });

const props = defineProps({
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  as: {
    type: [String, Object, Function] as PropType<SectionProps["as"]>,
    default: "section",
  },
  eyebrow: { type: String, default: undefined },
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  icon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  color: { type: String, default: "primary" },
  align: { type: String as PropType<SectionAlign>, default: "center" },
  headingAs: { type: String, default: "h2" },
});

const slots = useSlots();

const style = computed(() => ({
  "--n-section-color": resolveColor(props.color, 600),
}));

const hasHeader = computed(
  () =>
    props.eyebrow ||
    props.title ||
    props.description ||
    props.icon ||
    slots.eyebrow ||
    slots.title ||
    slots.description ||
    slots.icon ||
    slots.actions,
);
</script>

<template>
  <component
    :is="as"
    class="n-section"
    :data-size="size"
    :data-align="align"
    :style="style"
  >
    <header v-if="hasHeader" class="n-section-header">
      <slot name="icon">
        <span v-if="icon" class="n-section-icon" aria-hidden="true">
          <span v-if="typeof icon === 'string'" :class="icon" />
          <component :is="icon" v-else />
        </span>
      </slot>
      <div v-if="eyebrow || slots.eyebrow" class="n-section-eyebrow">
        <slot name="eyebrow">{{ eyebrow }}</slot>
      </div>
      <component
        :is="headingAs"
        v-if="title || slots.title"
        class="n-section-title"
      >
        <slot name="title">{{ title }}</slot>
      </component>
      <p v-if="description || slots.description" class="n-section-description">
        <slot name="description">{{ description }}</slot>
      </p>
      <div v-if="slots.actions" class="n-section-actions">
        <slot name="actions" />
      </div>
    </header>
    <div v-if="slots.default" class="n-section-body">
      <slot />
    </div>
    <footer v-if="slots.footer" class="n-section-footer">
      <slot name="footer" />
    </footer>
  </component>
</template>
