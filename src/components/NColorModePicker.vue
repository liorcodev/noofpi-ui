<script setup lang="ts">
import { computed, type PropType } from "vue";
import { COLOR_MODES, type ColorMode, type ComponentSize } from "../types";
import { useTheme } from "../composables/useTheme";
import PickerMenu from "../internal/PickerMenu.vue";
import NIcon from "./NIcon.vue";

defineOptions({ name: "NColorModePicker" });

const props = defineProps({
  size: { type: String as PropType<ComponentSize>, default: undefined },
  label: { type: String, default: "Color mode" },
  lightLabel: { type: String, default: "Light" },
  darkLabel: { type: String, default: "Dark" },
  systemLabel: { type: String, default: "System" },
});

const { mode } = useTheme();

const ICONS: Record<ColorMode, string> = {
  light: "i-lucide-sun",
  dark: "i-lucide-moon",
  system: "i-lucide-monitor",
};

const items = computed(() =>
  COLOR_MODES.map((value) => ({ value, label: props[`${value}Label`] })),
);
</script>

<template>
  <PickerMenu
    class="n-color-mode-picker"
    :items="items"
    :selected="mode"
    :label="label"
    :size="size"
    :icon="ICONS[mode]"
    @select="mode = $event as ColorMode"
  >
    <template #item="{ item }">
      <NIcon :name="ICONS[item.value as ColorMode]" />
    </template>
  </PickerMenu>
</template>
