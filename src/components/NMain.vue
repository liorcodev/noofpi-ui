<script setup lang="ts">
import type { PropType } from "vue";
import { defaultSize } from "../internal/config";
import type { ComponentSize, MainHeightSubtract } from "../types";

defineOptions({ name: "NMain" });

defineProps({
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  container: { type: Boolean, default: true },
  /** Makes it at least as tall as the screen: `"none"` the full height, `"header"` less the `NHeader` before it */
  fullHeightSubtract: {
    type: String as PropType<MainHeightSubtract>,
    default: undefined,
  },
});
</script>

<template>
  <main
    class="n-main"
    :data-size="size"
    :data-container="container ? '' : undefined"
    :data-full-height="fullHeightSubtract"
  >
    <slot />
  </main>
</template>
