<script setup lang="ts">
import { useSlots, type PropType } from "vue";
import type {
  ButtonColor,
  ButtonIcon,
  ComponentSize,
  TitleProps,
  TitleTileSize,
  TitleVariant,
} from "../types";
import { defaultSize } from "../internal/config";

defineOptions({ name: "NTitle" });

defineProps({
  as: {
    type: [String, Object, Function] as PropType<TitleProps["as"]>,
    default: "div",
  },
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  icon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  color: { type: String as PropType<ButtonColor>, default: "primary" },
  variant: { type: String as PropType<TitleVariant>, default: "plain" },
  tileSize: { type: String as PropType<TitleTileSize>, default: "md" },
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  headingAs: { type: String, default: "h3" },
  headingSize: { type: String, default: undefined },
  descriptionSize: { type: String, default: undefined },
});

const slots = useSlots();
</script>

<template>
  <component
    :is="as"
    class="n-title"
    :data-size="size"
    :data-color="color"
    :data-variant="variant"
    :data-tile="tileSize"
    :style="{
      '--n-title-heading-fs': headingSize,
      '--n-title-description-fs': descriptionSize,
    }"
  >
    <slot name="icon">
      <span v-if="icon" class="n-title-icon" aria-hidden="true">
        <span v-if="typeof icon === 'string'" :class="icon" />
        <component :is="icon" v-else />
      </span>
    </slot>
    <div
      v-if="title || description || slots.default || slots.description"
      class="n-title-text"
    >
      <component
        :is="headingAs"
        v-if="title || slots.default"
        class="n-title-heading"
      >
        <slot>{{ title }}</slot>
      </component>
      <p v-if="description || slots.description" class="n-title-description">
        <slot name="description">{{ description }}</slot>
      </p>
    </div>
  </component>
</template>
