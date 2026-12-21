<script setup lang="ts">
import { computed, onMounted, ref, useSlots, type PropType } from "vue";
import type { ComponentSize } from "../types";
import { defaultSize } from "../internal/config";

defineOptions({ name: "NKbd" });

const props = defineProps({
  keys: {
    type: [String, Array] as PropType<string | string[]>,
    default: undefined,
  },
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  mac: { type: Boolean, default: undefined },
});

defineSlots<{
  /** A single key, used when there are no `keys` */
  default?: () => unknown;
}>();

interface KeyName {
  /** Shown on Apple platforms */
  mac: string;
  other: string;
  /** What a screen reader says, unless the platform has its own name */
  name: string;
  macName?: string;
}

const NAMES: Record<string, KeyName> = {
  mod: { mac: "⌘", other: "Ctrl", name: "Control", macName: "Command" },
  cmd: { mac: "⌘", other: "Win", name: "Windows", macName: "Command" },
  command: { mac: "⌘", other: "Win", name: "Windows", macName: "Command" },
  meta: { mac: "⌘", other: "Win", name: "Windows", macName: "Command" },
  ctrl: { mac: "⌃", other: "Ctrl", name: "Control" },
  control: { mac: "⌃", other: "Ctrl", name: "Control" },
  alt: { mac: "⌥", other: "Alt", name: "Alt" },
  option: { mac: "⌥", other: "Alt", name: "Option" },
  shift: { mac: "⇧", other: "Shift", name: "Shift" },
  enter: { mac: "↵", other: "↵", name: "Enter" },
  return: { mac: "↵", other: "↵", name: "Enter" },
  esc: { mac: "Esc", other: "Esc", name: "Escape" },
  escape: { mac: "Esc", other: "Esc", name: "Escape" },
  backspace: { mac: "⌫", other: "⌫", name: "Backspace" },
  delete: { mac: "⌦", other: "Del", name: "Delete" },
  tab: { mac: "⇥", other: "Tab", name: "Tab" },
  space: { mac: "Space", other: "Space", name: "Space" },
  up: { mac: "↑", other: "↑", name: "Up arrow" },
  down: { mac: "↓", other: "↓", name: "Down arrow" },
  left: { mac: "←", other: "←", name: "Left arrow" },
  right: { mac: "→", other: "→", name: "Right arrow" },
};

const slots = useSlots();
const detected = ref(false);

// Read after mount, so the server and the first client render agree
onMounted(() => {
  const platform = navigator.platform || navigator.userAgent;
  detected.value = /Mac|iPhone|iPad|iPod/i.test(platform);
});

const isMac = computed(() => props.mac ?? detected.value);

const keys = computed(() => {
  const list = Array.isArray(props.keys)
    ? props.keys
    : (props.keys?.split("+") ?? []);
  return list
    .map((key) => key.trim())
    .filter(Boolean)
    .map((key) => {
      const known = NAMES[key.toLowerCase()];
      if (known)
        return {
          text: isMac.value ? known.mac : known.other,
          name: (isMac.value && known.macName) || known.name,
        };
      return {
        text: key.length === 1 ? key.toUpperCase() : key,
        name: undefined,
      };
    });
});

const label = computed(() =>
  keys.value.map((key) => key.name ?? key.text).join(" + "),
);
</script>

<template>
  <kbd class="n-kbd" :data-size="size">
    <template v-if="keys.length">
      <kbd
        v-for="(key, index) in keys"
        :key="index"
        class="n-kbd-key"
        aria-hidden="true"
      >
        {{ key.text }}
      </kbd>
      <span class="n-kbd-label">{{ label }}</span>
    </template>
    <kbd v-else-if="slots.default" class="n-kbd-key"><slot /></kbd>
  </kbd>
</template>
