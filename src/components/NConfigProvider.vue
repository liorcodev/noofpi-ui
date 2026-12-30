<script setup lang="ts">
import { inject, provide, type PropType } from "vue";
import {
  CONFIG_KEY,
  type ConfigContext,
  type GlobalSize,
} from "../internal/config";
import type {
  AccessibilityDefaults,
  BadgeDefaults,
  ButtonDefaults,
  CalendarDefaults,
  CarouselDefaults,
  CheckboxDefaults,
  CheckboxGroupDefaults,
  FooterDefaults,
  GlassConfig,
  HeaderDefaults,
  NumberInputDefaults,
  PaginationDefaults,
  RadioGroupDefaults,
  ScrollToTopDefaults,
  SwitchDefaults,
  TabsDefaults,
} from "../types";

defineOptions({ name: "NConfigProvider", inheritAttrs: false });

const props = defineProps({
  /** Default `size` of the components inside, unless they set their own. Read when each one is created */
  size: { type: String as PropType<GlobalSize>, default: undefined },
  /** `enable`, `shadow` and `sheen` of the glass look of every supported component inside */
  glass: { type: Object as PropType<GlassConfig>, default: undefined },
  /** Default props of the `NButton`s inside, unless they set their own. Read when each one is created */
  button: { type: Object as PropType<ButtonDefaults>, default: undefined },
  /** Default props of the `NBadge`s inside, unless they set their own. Read when each one is created */
  badge: { type: Object as PropType<BadgeDefaults>, default: undefined },
  /** Default props of the `NSwitch`es inside */
  switch: { type: Object as PropType<SwitchDefaults>, default: undefined },
  /** Default props of the `NCheckbox`es inside, also those of an `NCheckboxGroup` */
  checkbox: { type: Object as PropType<CheckboxDefaults>, default: undefined },
  /** Default props of the `NCheckboxGroup`s inside */
  checkboxGroup: {
    type: Object as PropType<CheckboxGroupDefaults>,
    default: undefined,
  },
  /** Default props of the `NRadioGroup`s inside */
  radioGroup: {
    type: Object as PropType<RadioGroupDefaults>,
    default: undefined,
  },
  /** Default props of the `NPagination`s inside */
  pagination: {
    type: Object as PropType<PaginationDefaults>,
    default: undefined,
  },
  /** Default props of the `NAccessibility`s inside */
  accessibility: {
    type: Object as PropType<AccessibilityDefaults>,
    default: undefined,
  },
  /** Default props of the `NCarousel`s inside */
  carousel: { type: Object as PropType<CarouselDefaults>, default: undefined },
  /** Default props of the `NCalendar`s inside */
  calendar: { type: Object as PropType<CalendarDefaults>, default: undefined },
  /** Default props of the `NNumberInput`s inside */
  numberInput: {
    type: Object as PropType<NumberInputDefaults>,
    default: undefined,
  },
  /** Default props of the `NTabs` inside */
  tabs: { type: Object as PropType<TabsDefaults>, default: undefined },
  /** Default props of the `NScrollToTop`s inside */
  scrollToTop: {
    type: Object as PropType<ScrollToTopDefaults>,
    default: undefined,
  },
  /** Default props of the `NHeader`s inside, unless they set their own. Read when each one is created */
  header: { type: Object as PropType<HeaderDefaults>, default: undefined },
  /** Default props of the `NFooter`s inside, unless they set their own. Read when each one is created */
  footer: { type: Object as PropType<FooterDefaults>, default: undefined },
});

const COMPONENTS = [
  "button",
  "badge",
  "switch",
  "checkbox",
  "checkboxGroup",
  "radioGroup",
  "pagination",
  "accessibility",
  "carousel",
  "calendar",
  "numberInput",
  "tabs",
  "scrollToTop",
  "header",
  "footer",
] as const;

const parent = inject(CONFIG_KEY, null);

// A nearer `size` or `glass` setting also beats what an outer provider set for a single component
const overrides = () => ({
  ...(props.size && { size: undefined }),
  ...(props.glass?.enable !== undefined && { glass: undefined }),
  ...(props.glass?.shadow !== undefined && { glassShadow: undefined }),
  ...(props.glass?.sheen !== undefined && { glassSheen: undefined }),
});

const context: ConfigContext = {
  get size() {
    return props.size ?? parent?.size;
  },
  get glass() {
    return { ...parent?.glass, ...props.glass };
  },
};

for (const component of COMPONENTS)
  Object.defineProperty(context, component, {
    enumerable: true,
    get: () => ({
      ...parent?.[component],
      ...overrides(),
      ...props[component],
    }),
  });

provide(CONFIG_KEY, context);
</script>

<template>
  <slot />
</template>
