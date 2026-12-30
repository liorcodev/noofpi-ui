<script setup lang="ts">
import { inject, provide, type PropType } from "vue";
import { CONFIG_KEY, type GlobalSize } from "../internal/config";
import type {
  BadgeDefaults,
  ButtonDefaults,
  FooterDefaults,
  HeaderDefaults,
} from "../types";

defineOptions({ name: "NConfigProvider", inheritAttrs: false });

const props = defineProps({
  /** Default `size` of the components inside, unless they set their own. Read when each one is created */
  size: { type: String as PropType<GlobalSize>, default: undefined },
  /** Default props of the `NButton`s inside, unless they set their own. Read when each one is created */
  button: { type: Object as PropType<ButtonDefaults>, default: undefined },
  /** Default props of the `NBadge`s inside, unless they set their own. Read when each one is created */
  badge: { type: Object as PropType<BadgeDefaults>, default: undefined },
  /** Default props of the `NHeader`s inside, unless they set their own. Read when each one is created */
  header: { type: Object as PropType<HeaderDefaults>, default: undefined },
  /** Default props of the `NFooter`s inside, unless they set their own. Read when each one is created */
  footer: { type: Object as PropType<FooterDefaults>, default: undefined },
  /** `false` removes the hover sheen of every `glass` control inside. Read when each one is created */
  glassSheen: { type: Boolean, default: undefined },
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
  get badge() {
    return { ...parent?.badge, ...props.badge };
  },
  get header() {
    return {
      ...parent?.header,
      // A nearer `size` also beats the header size of an outer provider
      ...(props.size && { size: undefined }),
      ...props.header,
    };
  },
  get footer() {
    return {
      ...parent?.footer,
      ...(props.size && { size: undefined }),
      ...props.footer,
    };
  },
  get glassSheen() {
    return props.glassSheen ?? parent?.glassSheen;
  },
});
</script>

<template>
  <slot />
</template>
