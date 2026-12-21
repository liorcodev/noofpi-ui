<script setup lang="ts">
import { computed, type PropType } from "vue";
import type {
  BadgeSize,
  BadgeVariant,
  ButtonColor,
  StatusBadgeItem,
} from "../types";
import NBadge from "./NBadge.vue";

defineOptions({ name: "NStatusBadge" });

const props = defineProps({
  status: { type: [String, Number], default: undefined },
  statuses: {
    type: Object as PropType<Record<string, StatusBadgeItem>>,
    default: undefined,
  },
  label: { type: String, default: undefined },
  color: { type: String as PropType<ButtonColor>, default: undefined },
  variant: { type: String as PropType<BadgeVariant>, default: "soft" },
  size: { type: String as PropType<BadgeSize>, default: undefined },
  pulse: { type: Boolean, default: undefined },
  pill: { type: Boolean, default: true },
});

defineSlots<{
  /** Replaces the text */
  default?: () => unknown;
}>();

const item = computed<StatusBadgeItem | undefined>(() =>
  props.status === undefined ? undefined : props.statuses?.[props.status],
);

const text = computed(
  () => props.label ?? item.value?.label ?? props.status?.toString() ?? "",
);
</script>

<template>
  <NBadge
    class="n-status-badge"
    :color="color ?? item?.color ?? 'neutral'"
    :variant="variant"
    :size="size"
    :pill="pill"
    :data-status="status"
  >
    <template #leading>
      <span
        class="n-status-dot"
        :data-pulse="(pulse ?? item?.pulse) ? '' : undefined"
        aria-hidden="true"
      />
    </template>
    <slot>{{ text }}</slot>
  </NBadge>
</template>
