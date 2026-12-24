<script setup lang="ts">
import { inject, provide, type PropType } from "vue";
import { CONFIG_KEY, type GlobalSize } from "../internal/config";
import type { ButtonDefaults } from "../types";

defineOptions({ name: "NConfigProvider", inheritAttrs: false });

const props = defineProps({
  /** Default `size` of the components inside, unless they set their own. Read when each one is created */
  size: { type: String as PropType<GlobalSize>, default: undefined },
  /** Default props of the `NButton`s inside, unless they set their own. Read when each one is created */
  button: { type: Object as PropType<ButtonDefaults>, default: undefined },
});

const parent = inject(CONFIG_KEY, null);

provide(CONFIG_KEY, {
  get size() {
    return props.size ?? parent?.size;
  },
  get button() {
    return {
      ...parent?.button,
      // A nearer `size` also beats the button size of an outer provider
      ...(props.size && { size: undefined }),
      ...props.button,
    };
  },
});
</script>

<template>
  <slot />
</template>
