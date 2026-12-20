<script setup lang="ts">
import { computed, type PropType } from "vue";
import type { StatusIconItem } from "../types";
import NIcon from "./NIcon.vue";

defineOptions({ name: "NStatusIcon" });

const props = defineProps({
  value: { type: Boolean, default: undefined },
  on: { type: Object as PropType<StatusIconItem>, default: undefined },
  off: { type: Object as PropType<StatusIconItem>, default: undefined },
});

const item = computed(() =>
  props.value === undefined ? undefined : props.value ? props.on : props.off,
);
</script>

<template>
  <NIcon
    v-if="item"
    class="n-status-icon"
    :name="item.icon"
    :label="item.label"
    :title="item.label"
    :data-color="item.color"
  />
</template>
