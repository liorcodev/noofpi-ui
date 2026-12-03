<script setup lang="ts">
import { inject, provide, type PropType } from "vue";
import { CONFIG_KEY, type GlobalSize } from "../internal/config";

defineOptions({ name: "NConfigProvider", inheritAttrs: false });

const props = defineProps({
  /** Default `size` of the components inside, unless they set their own. Read when each one is created */
  size: { type: String as PropType<GlobalSize>, default: undefined },
});

const parent = inject(CONFIG_KEY, null);

provide(CONFIG_KEY, {
  get size() {
    return props.size ?? parent?.size;
  },
});
</script>

<template>
  <slot />
</template>
