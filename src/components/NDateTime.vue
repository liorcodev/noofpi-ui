<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
  type PropType,
} from "vue";
import type { DateTimeFormat, DateTimeProps, DateTimeStyle } from "../types";
import NTooltip from "./NTooltip.vue";

// The attributes belong to the `<time>`, not to the tooltip around it
defineOptions({ name: "NDateTime", inheritAttrs: false });

const props = defineProps({
  value: {
    type: [Date, String, Number] as PropType<DateTimeProps["value"]>,
    default: undefined,
  },
  format: { type: String as PropType<DateTimeFormat>, default: "datetime" },
  locale: { type: String, default: undefined },
  dateStyle: { type: String as PropType<DateTimeStyle>, default: "medium" },
  timeStyle: { type: String as PropType<DateTimeStyle>, default: "short" },
  timeZone: { type: String, default: undefined },
  tooltip: { type: Boolean, default: undefined },
  empty: { type: String, default: "—" },
  refresh: { type: Number, default: 30000 },
});

const MINUTE = 60;
const HOUR = 3600;
const DAY = 86400;

const now = ref(Date.now());
let timer: ReturnType<typeof setInterval> | undefined;

// A date-time string without a zone (e.g. SQLite "2026-12-21 14:45:00") is UTC
const NO_ZONE = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2}(\.\d+)?)?$/;

function parse(value: Date | string | number) {
  if (value instanceof Date) return value;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (NO_ZONE.test(trimmed)) return new Date(`${trimmed.replace(" ", "T")}Z`);
  }
  return new Date(value);
}

const date = computed(() => {
  if (props.value === undefined || props.value === null) return null;
  const parsed = parse(props.value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
});

const isRelative = computed(() => props.format === "relative");

function relative(target: Date, locale?: string) {
  const seconds = Math.trunc((target.getTime() - now.value) / 1000);
  const abs = Math.abs(seconds);
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  const sign = Math.sign(seconds);
  if (abs < MINUTE) return formatter.format(0, "second");
  if (abs < HOUR)
    return formatter.format(sign * Math.floor(abs / MINUTE), "minute");
  if (abs < DAY) return formatter.format(sign * Math.floor(abs / HOUR), "hour");
  if (abs < 7 * DAY)
    return formatter.format(sign * Math.floor(abs / DAY), "day");
  if (abs < 30 * DAY)
    return formatter.format(sign * Math.floor(abs / (7 * DAY)), "week");
  if (abs < 365 * DAY)
    return formatter.format(sign * Math.floor(abs / (30 * DAY)), "month");
  return formatter.format(sign * Math.floor(abs / (365 * DAY)), "year");
}

const text = computed(() => {
  const target = date.value;
  if (!target) return props.empty;
  if (isRelative.value) return relative(target, props.locale);
  return new Intl.DateTimeFormat(props.locale, {
    timeZone: props.timeZone,
    dateStyle: props.format === "time" ? undefined : props.dateStyle,
    timeStyle: props.format === "date" ? undefined : props.timeStyle,
  }).format(target);
});

const exact = computed(() =>
  date.value
    ? new Intl.DateTimeFormat(props.locale, {
        timeZone: props.timeZone,
        dateStyle: "medium",
        timeStyle: "medium",
      }).format(date.value)
    : undefined,
);

const showTooltip = computed(
  () => Boolean(date.value) && (props.tooltip ?? isRelative.value),
);

function schedule() {
  clearInterval(timer);
  timer = undefined;
  if (!isRelative.value || props.refresh <= 0) return;
  now.value = Date.now();
  timer = setInterval(() => (now.value = Date.now()), props.refresh);
}

onMounted(schedule);
watch(() => [props.format, props.refresh], schedule);
onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <NTooltip v-if="showTooltip" :text="exact">
    <time class="n-date-time" :datetime="date?.toISOString()" v-bind="$attrs">
      {{ text }}
    </time>
  </NTooltip>
  <time
    v-else
    class="n-date-time"
    :datetime="date?.toISOString()"
    v-bind="$attrs"
  >
    {{ text }}
  </time>
</template>
