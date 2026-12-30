<script setup lang="ts">
import { computed, type PropType } from "vue";
import { useCurrentLocation } from "../internal/current-location";
import type {
  ButtonIcon,
  ComponentSize,
  FooterBrandAlign,
  FooterButton,
  FooterColumn,
  FooterCopyrightAlign,
} from "../types";
import { defaultSize, footerDefault } from "../internal/config";
import NButton from "./NButton.vue";
import NIcon from "./NIcon.vue";

defineOptions({ name: "NFooter" });

const props = defineProps({
  size: {
    type: String as PropType<ComponentSize>,
    default: () => footerDefault("size") ?? defaultSize(),
  },
  title: { type: String, default: undefined },
  logo: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  to: { type: String, default: "/" },
  description: { type: String, default: undefined },
  columns: { type: Array as PropType<FooterColumn[]>, default: () => [] },
  buttons: { type: Array as PropType<FooterButton[]>, default: () => [] },
  copyright: { type: String, default: undefined },
  brandAlign: {
    type: String as PropType<FooterBrandAlign>,
    default: () => footerDefault("brandAlign") ?? "left",
  },
  copyrightAlign: {
    type: String as PropType<FooterCopyrightAlign>,
    default: () => footerDefault("copyrightAlign") ?? "left",
  },
  border: { type: Boolean, default: () => footerDefault("border") ?? true },
  sticky: {
    type: Boolean,
    default: () => footerDefault("sticky") ?? false,
  },
  fixed: { type: Boolean, default: () => footerDefault("fixed") ?? false },
  container: {
    type: Boolean,
    default: () => footerDefault("container") ?? true,
  },
  linkAs: {
    type: [String, Object, Function] as PropType<string | object>,
    default: () => footerDefault("linkAs") ?? "a",
  },
});

const slots = defineSlots<{
  /** Replaces the whole brand block: logo, description and buttons */
  brand?: () => unknown;
  /** Replaces the `columns` */
  columns?: () => unknown;
  /** Replaces the `copyright` text */
  bottom?: () => unknown;
}>();

const hasBrand = () =>
  !!(props.title || props.logo || props.description) ||
  props.buttons.length > 0 ||
  !!slots.brand;
const hasMain = () => hasBrand() || props.columns.length > 0 || !!slots.columns;
const { activeItem } = useCurrentLocation();
const allItems = computed(() =>
  props.columns.flatMap((column) => column.items),
);

function isActive(item: (typeof allItems.value)[number]) {
  return activeItem(allItems.value, props.linkAs === "a") === item;
}

function linkAttrs(to?: string, target?: string) {
  if (props.linkAs === "a")
    return {
      href: to,
      target,
      rel: target === "_blank" ? "noopener noreferrer" : undefined,
    };
  return { to, target };
}

function buttonAttrs({ to, ...button }: FooterButton) {
  if (!to) return button;
  const as = button.as ?? props.linkAs;
  return { ...button, as, ...(as === "a" ? { href: to } : { to }) };
}
</script>

<template>
  <footer
    class="n-footer"
    :data-size="size"
    :data-brand-align="brandAlign"
    :data-copyright-align="copyrightAlign"
    :data-border="border ? '' : undefined"
    :data-container="container ? '' : undefined"
    :data-sticky="sticky && !fixed ? '' : undefined"
    :data-fixed="fixed ? '' : undefined"
  >
    <div v-if="hasMain()" class="n-footer-main">
      <div v-if="hasBrand()" class="n-footer-brand-block">
        <slot name="brand">
          <component
            :is="linkAs"
            v-if="title || logo"
            class="n-footer-brand"
            v-bind="linkAttrs(to)"
          >
            <NIcon v-if="logo" :name="logo" class="n-footer-logo" />
            <span v-if="title" class="n-footer-title">{{ title }}</span>
          </component>
          <p v-if="description" class="n-footer-description">
            {{ description }}
          </p>
          <div v-if="buttons.length" class="n-footer-buttons">
            <NButton
              v-for="(button, index) in buttons"
              :key="index"
              variant="ghost"
              color="neutral"
              size="sm"
              v-bind="buttonAttrs(button)"
            />
          </div>
        </slot>
      </div>

      <div v-if="columns.length || slots.columns" class="n-footer-columns">
        <slot name="columns">
          <nav
            v-for="(column, index) in columns"
            :key="index"
            class="n-footer-column"
            :aria-label="column.title"
          >
            <p v-if="column.title" class="n-footer-column-title">
              {{ column.title }}
            </p>
            <component
              :is="linkAs"
              v-for="item in column.items"
              :key="item.label"
              class="n-footer-link"
              :aria-disabled="item.disabled ? 'true' : undefined"
              :data-active="isActive(item) ? '' : undefined"
              v-bind="{
                ...linkAttrs(item.to, item.target),
                ...(isActive(item) && { 'aria-current': 'page' }),
              }"
            >
              <NIcon v-if="item.icon" :name="item.icon" />
              {{ item.label }}
            </component>
          </nav>
        </slot>
      </div>
    </div>

    <div v-if="copyright || slots.bottom" class="n-footer-bottom">
      <div class="n-footer-bottom-inner">
        <slot name="bottom">
          <p class="n-footer-copyright">{{ copyright }}</p>
        </slot>
      </div>
    </div>
  </footer>
</template>
