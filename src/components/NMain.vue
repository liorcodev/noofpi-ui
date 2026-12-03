<script setup lang="ts">
import type { PropType } from "vue";
import { defaultSize } from "../internal/config";
import type { ComponentSize } from "../types";

defineOptions({ name: "NMain" });

defineProps({
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  container: { type: Boolean, default: true },
});
</script>

<template>
  <main
    class="n-main"
    :data-size="size"
    :data-container="container ? '' : undefined"
  >
    <slot />
  </main>
</template>
