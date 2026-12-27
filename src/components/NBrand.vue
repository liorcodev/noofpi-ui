<script setup lang="ts">
import { computed, type PropType } from "vue";
import type {
  BrandAlign,
  BrandChars,
  BrandProps,
  ComponentSize,
} from "../types";
import { defaultSize } from "../internal/config";

defineOptions({ name: "NBrand" });

const props = defineProps({
  logo: { type: String, default: undefined },
  logoDark: { type: String, default: undefined },
  logoSize: { type: String, default: undefined },
  alt: { type: String, default: "" },
  text: { type: String, default: undefined },
  align: { type: String as PropType<BrandAlign>, default: "center" },
  chars: {
    type: [Object, Array] as PropType<BrandChars | BrandChars[]>,
    default: undefined,
  },
  reverse: { type: Boolean, default: false },
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  as: {
    type: [String, Object, Function] as PropType<BrandProps["as"]>,
    default: undefined,
  },
  to: { type: String, default: undefined },
});

const slots = defineSlots<{
  /** Replaces the logo images */
  logo?: () => unknown;
  /** Replaces the text; `chars` doesn't apply to it */
  default?: () => unknown;
}>();

const tag = computed(() => props.as ?? (props.to ? "a" : "div"));

const linkAttrs = computed(() => {
  if (!props.to) return {};
  return tag.value === "a" ? { href: props.to } : { to: props.to };
});

// The text cut into runs of characters that share a `chars` range, or have none
const segments = computed(() => {
  // By code point, so an emoji counts as one character
  const chars = Array.from(props.text ?? "");
  const owners: (BrandChars | undefined)[] = chars.map(() => undefined);
  const ranges = props.chars ? [props.chars].flat() : [];

  for (const range of ranges) {
    if (range.match === undefined) {
      for (const i of [...chars.keys()].slice(range.from, range.to))
        owners[i] ??= range;
      continue;
    }
    const needle = Array.from(range.match);
    if (!needle.length) continue;
    for (let start = 0; start + needle.length <= chars.length; start++) {
      if (!needle.every((char, i) => chars[start + i] === char)) continue;
      for (let i = start; i < start + needle.length; i++) owners[i] ??= range;
      start += needle.length - 1;
    }
  }

  const result: { text: string; range?: BrandChars }[] = [];
  chars.forEach((char, i) => {
    const last = result[result.length - 1];
    if (last && last.range === owners[i]) last.text += char;
    else result.push({ text: char, range: owners[i] });
  });
  return result;
});
</script>

<template>
  <component
    :is="tag"
    class="n-brand"
    :data-size="size"
    :data-align="align"
    :data-reverse="reverse ? '' : undefined"
    :style="{ '--n-brand-logo': logoSize }"
    v-bind="linkAttrs"
  >
    <span v-if="logo || slots.logo" class="n-brand-logo">
      <slot name="logo">
        <img
          class="n-brand-image"
          :src="logo"
          :alt="alt"
          :data-mode="logoDark ? 'light' : undefined"
        />
        <img
          v-if="logoDark"
          class="n-brand-image"
          :src="logoDark"
          :alt="alt"
          data-mode="dark"
        />
      </slot>
    </span>
    <span v-if="text || slots.default" class="n-brand-text">
      <slot>
        <span
          v-for="(segment, i) in segments"
          :key="i"
          :class="
            segment.range && ['n-brand-chars', segment.range.class || undefined]
          "
          :data-color="
            segment.range ? (segment.range.color ?? 'primary') : undefined
          "
          >{{ segment.text }}</span
        >
      </slot>
    </span>
  </component>
</template>
