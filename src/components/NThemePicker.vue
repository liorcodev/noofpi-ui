<script setup lang="ts">
import { computed, onMounted, type PropType } from "vue";
import type { ComponentSize, ThemePickerProps } from "../types";
import { useTheme } from "../composables/useTheme";
import PickerMenu from "../internal/PickerMenu.vue";

defineOptions({ name: "NThemePicker" });

defineProps({
  size: { type: String as PropType<ComponentSize>, default: undefined },
  label: { type: String, default: "Theme" },
  menuStyle: {
    type: String as PropType<NonNullable<ThemePickerProps["menuStyle"]>>,
    default: "cards",
  },
  circleSize: { type: String, default: undefined },
  cardWidth: { type: String, default: undefined },
  swatchHeight: { type: String, default: undefined },
});

const { theme, themes, setTheme } = useTheme();

const items = computed(() =>
  themes.value.map((item) => ({ value: item.name, label: item.name })),
);
const colorsOf = (name: string) => {
  const item = themes.value.find((entry) => entry.name === name);
  return [item?.color, item?.secondary].filter(Boolean);
};
// Half primary, half secondary when the theme has both
const dotBackground = (name: string) => {
  const [color, secondary] = colorsOf(name);
  return secondary
    ? `linear-gradient(135deg, ${color} 50%, ${secondary} 50%)`
    : color;
};

onMounted(() => {
  if (!themes.value.length)
    console.error(
      "[noofpi-ui] <NThemePicker> has no themes. Set `colorMode.themeJs` in noofpiUi()",
    );
});
</script>

<template>
  <PickerMenu
    class="n-theme-picker"
    :cards="menuStyle === 'cards'"
    :items="items"
    :selected="theme"
    :label="label"
    :size="size"
    :menu-vars="{
      '--n-picker-dot-size': circleSize,
      '--n-picker-card-w': cardWidth,
      '--n-picker-swatch-h': swatchHeight,
    }"
    icon="i-lucide-palette"
    @select="setTheme($event as never)"
  >
    <template #item="{ item }">
      <span
        v-if="menuStyle === 'list'"
        class="n-picker-dot"
        aria-hidden="true"
        :style="{ background: dotBackground(item.value) }"
      />
      <span v-else class="n-picker-swatches" aria-hidden="true">
        <span
          v-for="(color, index) in colorsOf(item.value)"
          :key="index"
          class="n-picker-swatch"
          :style="{ backgroundColor: color }"
        />
      </span>
    </template>
  </PickerMenu>
</template>
