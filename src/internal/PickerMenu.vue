<script setup lang="ts">
import { nextTick, ref, watch, type PropType } from "vue";
import type { ButtonIcon, ComponentSize } from "../types";
import { buttonDefault } from "./config";
import NButton from "../components/NButton.vue";
import NIcon from "../components/NIcon.vue";
import NPopover from "../components/NPopover.vue";

// The button and menu of `NThemePicker` and `NColorModePicker`. Attributes go to the button
defineOptions({ inheritAttrs: false });

const props = defineProps({
  /** Lays the options out as preview cards */
  cards: { type: Boolean, default: false },
  items: {
    type: Array as PropType<readonly { value: string; label: string }[]>,
    required: true,
  },
  selected: { type: String, default: undefined },
  label: { type: String, required: true },
  icon: { type: String as PropType<ButtonIcon>, required: true },
  size: { type: String as PropType<ComponentSize>, default: undefined },
  /** CSS variables of the menu */
  menuVars: {
    type: Object as PropType<Record<string, string | undefined>>,
    default: undefined,
  },
});

const emit = defineEmits<{ select: [value: string] }>();

defineSlots<{
  item?: (props: { item: { value: string; label: string } }) => unknown;
}>();

const variant = buttonDefault("variant") ?? "outline";
const color = buttonDefault("color") ?? "neutral";
const open = ref(false);
const menu = ref<HTMLElement>();

const options = () =>
  Array.from(menu.value?.querySelectorAll<HTMLElement>("button") ?? []);

watch(
  open,
  async (isOpen) => {
    if (!isOpen) return;
    await nextTick();
    const index = props.items.findIndex(
      (item) => item.value === props.selected,
    );
    options()[Math.max(index, 0)]?.focus();
  },
  { flush: "post" },
);

function choose(value: string, close: () => void) {
  emit("select", value);
  close();
}

function onKeydown(event: KeyboardEvent, close: () => void) {
  const { key } = event;
  if (key === "Tab") return close();
  const buttons = options();
  if (!buttons.length) return;
  const rtl = getComputedStyle(menu.value!).direction === "rtl";
  const index = buttons.indexOf(document.activeElement as HTMLElement);
  let next: number;
  if (key === "ArrowDown" || key === (rtl ? "ArrowLeft" : "ArrowRight"))
    next = index + 1;
  else if (key === "ArrowUp" || key === (rtl ? "ArrowRight" : "ArrowLeft"))
    next = index - 1;
  else if (key === "Home") next = 0;
  else if (key === "End") next = buttons.length - 1;
  else return;
  event.preventDefault();
  buttons[(next + buttons.length) % buttons.length]!.focus();
}
</script>

<template>
  <NPopover
    v-model:open="open"
    :size="size"
    :label="label"
    :arrow="false"
    placement="bottom-end"
  >
    <NButton
      class="n-picker-trigger"
      :variant="variant"
      :color="color"
      :size="size"
      :icon="icon"
      :aria-label="label"
      :title="label"
      v-bind="$attrs"
    />
    <template #content="{ close }">
      <div
        ref="menu"
        class="n-picker-menu"
        role="menu"
        :data-cards="cards ? '' : undefined"
        :style="menuVars"
        :aria-label="label"
        @keydown="onKeydown($event, close)"
      >
        <button
          v-for="item in items"
          :key="item.value"
          type="button"
          class="n-picker-option"
          role="menuitemradio"
          tabindex="-1"
          :aria-checked="item.value === selected ? 'true' : 'false'"
          @click="choose(item.value, close)"
        >
          <slot name="item" :item="item" />
          <span class="n-picker-label">{{ item.label }}</span>
          <NIcon
            v-if="item.value === selected"
            name="i-lucide-check"
            class="n-picker-check"
          />
        </button>
      </div>
    </template>
  </NPopover>
</template>
