<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  ref,
  useTemplateRef,
  watch,
  type PropType,
} from "vue";
import type { ChartSeries, ChartType, ComponentSize } from "../types";
import { defaultSize } from "../internal/config";
import { resolveColor } from "../utils/background";
import {
  areaPath,
  linePath,
  niceTicks,
  slicePath,
  stackValues,
  toChartValue,
  type ChartPoint,
} from "../utils/chart";
import NSkeleton from "./NSkeleton.vue";

defineOptions({ name: "NChart" });

const props = defineProps({
  type: { type: String as PropType<ChartType>, default: "line" },
  /** One object for every point, bar or slice */
  data: { type: Array as PropType<readonly object[]>, default: () => [] },
  /** Key of the label of a row. Default: its position, from 1 */
  x: { type: String, default: undefined },
  /** The values to draw. `pie` and `donut` use the first one */
  series: { type: Array as PropType<ChartSeries[]>, default: () => [] },
  /** Puts the series of a `bar` or `area` chart on top of each other */
  stacked: { type: Boolean, default: false },
  /** Smooth lines, for `line`, `area` and `sparkline` */
  curve: { type: Boolean, default: false },
  /** Height in pixels, without the legend. Default: by `size`, `40` for a `sparkline` */
  height: { type: Number, default: undefined },
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  /** Default: shown for `pie`, `donut` and more than one series */
  legend: { type: Boolean, default: undefined },
  tooltip: { type: Boolean, default: true },
  /** Horizontal lines at the value ticks */
  grid: { type: Boolean, default: true },
  formatX: {
    type: Function as PropType<(value: unknown, row: object) => string>,
    default: undefined,
  },
  formatY: {
    type: Function as PropType<(value: number) => string>,
    default: undefined,
  },
  /** Shows a skeleton instead of the chart */
  loading: { type: Boolean, default: false },
  emptyText: { type: String, default: "No data" },
  /** Accessible name */
  label: { type: String, default: "Chart" },
});

defineSlots<{
  /** Content in the hole of a `donut`, e.g. the total */
  center?: (props: { total: number }) => unknown;
}>();

const HEIGHTS: Record<string, number> = { sm: 200, md: 260, lg: 320 };
// Matches the `--n-chart-fs*` tokens, to reserve room for the axis labels
const FONT_SIZES: Record<string, number> = { sm: 11, md: 12, lg: 14 };
const PALETTE = [
  "primary",
  "secondary",
  "warning",
  "info",
  "error",
  "success",
  "neutral",
];
// Light and dark shades; the palette repeats with others
const SHADES: [number, number][] = [
  [500, 400],
  [300, 200],
  [700, 600],
];
const RADIUS = 100;
const HOLE = 66;

const isPie = computed(() => props.type === "pie" || props.type === "donut");
const isBar = computed(() => props.type === "bar");
const isSparkline = computed(() => props.type === "sparkline");

const plotHeight = computed(
  () => props.height ?? (isSparkline.value ? 40 : (HEIGHTS[props.size] ?? 260)),
);

const rows = computed(() => props.data as readonly Record<string, unknown>[]);

const labels = computed(() =>
  rows.value.map((row, i) => {
    const value = props.x === undefined ? i + 1 : row[props.x];
    return props.formatX ? props.formatX(value, row) : String(value ?? "");
  }),
);

const values = computed(() =>
  props.series.map((item) =>
    rows.value.map((row) => toChartValue(row[item.key])),
  ),
);

const empty = computed(() =>
  isPie.value
    ? !values.value[0]?.some((value) => value !== null && value > 0)
    : !values.value.some((list) => list.some((value) => value !== null)),
);

const numberFormat = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});
const format = (value: number) =>
  props.formatY ? props.formatY(value) : numberFormat.format(value);

function colorStyle(index: number, color?: string) {
  const name = color ?? PALETTE[index % PALETTE.length]!;
  const [light, dark] =
    SHADES[color ? 0 : Math.floor(index / PALETTE.length) % SHADES.length]!;
  return {
    "--n-chart-light": resolveColor(name, light),
    "--n-chart-dark": resolveColor(name, dark),
  };
}

const showLegend = computed(
  () =>
    !isSparkline.value &&
    (props.legend ?? (isPie.value || props.series.length > 1)),
);

const legendItems = computed(() =>
  isPie.value
    ? labels.value.map((label, i) => ({
        key: label,
        label,
        style: colorStyle(i),
      }))
    : props.series.map((item, i) => ({
        key: item.key,
        label: item.label ?? item.key,
        style: colorStyle(i, item.color),
      })),
);

const hidden = ref(new Set<string>());
const isHidden = (key: string) => showLegend.value && hidden.value.has(key);
const active = ref<number | null>(null);

function toggle(key: string) {
  const next = new Set(hidden.value);
  if (!next.delete(key)) next.add(key);
  hidden.value = next;
  active.value = null;
}

const activeIndex = computed(() =>
  props.tooltip && active.value !== null && active.value < rows.value.length
    ? active.value
    : null,
);

const plot = useTemplateRef<HTMLElement>("plot");
const width = ref(0);
let observer: ResizeObserver | undefined;

// The plot is only there once there is something to draw, and its width is only known on the client
watch(
  plot,
  (element) => {
    observer?.disconnect();
    if (!element) return;
    width.value = element.clientWidth;
    if (typeof ResizeObserver === "undefined") return;
    observer = new ResizeObserver(() => (width.value = element.clientWidth));
    observer.observe(element);
  },
  { flush: "post" },
);
onBeforeUnmount(() => observer?.disconnect());

const cartesian = computed(() => {
  if (isPie.value || empty.value || !width.value) return null;

  const visible = props.series
    .map((item, i) => ({
      key: item.key,
      label: item.label ?? item.key,
      style: colorStyle(i, item.color),
      values: values.value[i]!,
    }))
    .filter((item) => !isHidden(item.key));
  const stacked = props.stacked && (isBar.value || props.type === "area");
  const lists = visible.map((item) => item.values);
  const spans = stacked
    ? stackValues(lists)
    : lists.map((list) =>
        list.map((value): [number, number] | null =>
          value === null ? null : [0, value],
        ),
      );

  // A sparkline fills its height with its values; the other charts start at zero
  let min = isSparkline.value ? Infinity : 0;
  let max = isSparkline.value ? -Infinity : 0;
  for (const list of spans)
    for (const span of list) {
      if (!span) continue;
      min = Math.min(min, span[1]);
      max = Math.max(max, span[1]);
    }
  if (min > max) min = max = 0;
  const ticks = isSparkline.value ? [] : niceTicks(min, max);
  if (ticks.length) {
    min = ticks[0]!;
    max = ticks[ticks.length - 1]!;
  } else if (min === max) {
    min -= 1;
    max += 1;
  }

  const fontSize = FONT_SIZES[props.size] ?? 12;
  const textWidth = (text: string) => text.length * fontSize * 0.6;
  const tickLabels = ticks.map(format);
  const pad = isSparkline.value
    ? { top: 2, right: 2, bottom: 2, left: 2 }
    : {
        top: fontSize / 2 + 2,
        right: 8,
        bottom: fontSize + 12,
        left: Math.ceil(Math.max(0, ...tickLabels.map(textWidth))) + 8,
      };
  const innerWidth = Math.max(0, width.value - pad.left - pad.right);
  const innerHeight = Math.max(0, plotHeight.value - pad.top - pad.bottom);

  const count = rows.value.length;
  const step = innerWidth / Math.max(1, isBar.value ? count : count - 1);
  const xs = rows.value.map((_, i) => {
    if (isBar.value) return pad.left + (i + 0.5) * step;
    return pad.left + (count === 1 ? innerWidth / 2 : i * step);
  });
  const y = (value: number) =>
    pad.top + (1 - (value - min) / (max - min)) * innerHeight;
  const base = y(Math.min(Math.max(0, min), max));

  const group = step * 0.7;
  const barWidth = stacked ? group : group / Math.max(1, visible.length);
  const marks = visible.map((item, s) => {
    const bars = isBar.value
      ? spans[s]!.flatMap((span, i) => {
          if (!span) return [];
          const from = y(span[0]);
          const to = y(span[1]);
          return {
            index: i,
            x: xs[i]! - group / 2 + (stacked ? 0 : s * barWidth),
            y: Math.min(from, to),
            width: Math.max(1, barWidth - (stacked ? 0 : 1)),
            height: Math.abs(from - to),
          };
        })
      : [];
    const points: (ChartPoint | null)[] = isBar.value
      ? []
      : spans[s]!.map((span, i) =>
          span ? { x: xs[i]!, y: y(span[1]) } : null,
        );
    return {
      ...item,
      bars,
      points,
      line: linePath(points, props.curve),
      area:
        props.type === "area"
          ? areaPath(
              points,
              points.map((point, i) =>
                point
                  ? { x: point.x, y: stacked ? y(spans[s]![i]![0]) : base }
                  : null,
              ),
              props.curve,
            )
          : "",
      // A point between two gaps has no line to show it
      dots: points.filter(
        (point, i): point is ChartPoint =>
          !!point && !points[i - 1] && !points[i + 1],
      ),
    };
  });

  // Skips labels that would overlap. The first and last one of a line are aligned to the edges, so they need more room
  const widest = Math.max(0, ...labels.value.map(textWidth));
  const every = Math.max(
    1,
    Math.ceil((widest * (isBar.value ? 1 : 1.5) + 8) / (step || 1)),
  );
  const xLabels = isSparkline.value
    ? []
    : labels.value.flatMap((text, i) => {
        if (i % every) return [];
        const anchor =
          isBar.value || count === 1
            ? "middle"
            : i === 0
              ? "start"
              : i === count - 1
                ? "end"
                : "middle";
        return { text, x: xs[i]!, anchor };
      });

  return {
    pad,
    xs,
    y,
    step,
    marks,
    xLabels,
    yLabels: ticks.map((tick, i) => ({ text: tickLabels[i]!, y: y(tick) })),
    innerHeight,
    zero: min < 0 ? base : null,
  };
});

function onPointer(event: PointerEvent) {
  const chart = cartesian.value;
  if (!chart || !props.tooltip) return;
  const left = (event.currentTarget as Element).getBoundingClientRect().left;
  const position = event.clientX - left;
  let nearest = 0;
  chart.xs.forEach((x, i) => {
    if (Math.abs(x - position) < Math.abs(chart.xs[nearest]! - position))
      nearest = i;
  });
  active.value = nearest;
}

const pie = computed(() => {
  const list = isPie.value ? (values.value[0] ?? []) : [];
  const shown = list.map((value, index) => ({
    index,
    value:
      value !== null && value > 0 && !isHidden(labels.value[index]!)
        ? value
        : 0,
  }));
  const total = shown.reduce((sum, item) => sum + item.value, 0);
  const hole = props.type === "donut" ? HOLE : 0;
  let turn = 0;
  const slices = shown
    .filter((item) => item.value > 0)
    .map((item) => {
      const start = turn;
      turn += item.value / total;
      const angle = (start + turn) * Math.PI;
      const distance = hole ? (RADIUS + hole) / 2 : RADIUS * 0.6;
      return {
        ...item,
        style: colorStyle(item.index),
        path: slicePath(start, turn, RADIUS, hole),
        percent: Math.round((item.value / total) * 100),
        // Where the tooltip points, in percent of the chart
        x: (RADIUS + distance * Math.sin(angle)) / 2,
        y: (RADIUS - distance * Math.cos(angle)) / 2,
      };
    });
  return { slices, total };
});

const tip = computed(() => {
  const index = activeIndex.value;
  if (index === null) return null;
  const title = labels.value[index]!;

  if (isPie.value) {
    const slice = pie.value.slices.find((item) => item.index === index);
    if (!slice) return null;
    return {
      title,
      items: [
        {
          key: title,
          label: `${slice.percent}%`,
          value: format(slice.value),
          style: slice.style,
        },
      ],
      position: { left: `${slice.x}%`, top: `${slice.y}%` },
      side: "above",
    };
  }

  const chart = cartesian.value;
  if (!chart) return null;
  const items = chart.marks.flatMap((mark) => {
    const value = mark.values[index];
    if (value === null || value === undefined) return [];
    return {
      key: mark.key,
      label: mark.label,
      value: format(value),
      style: mark.style,
    };
  });
  if (!items.length) return null;
  const x = chart.xs[index]!;
  return {
    title,
    items,
    position: { left: `${x}px`, top: `${chart.pad.top}px` },
    side: x > width.value / 2 ? "left" : "right",
  };
});

const tableColumns = computed(() =>
  (isPie.value ? props.series.slice(0, 1) : props.series).map((item, i) => ({
    key: item.key,
    label: item.label ?? item.key,
    values: values.value[i]!,
  })),
);
</script>

<template>
  <div
    class="n-chart"
    :data-type="type"
    :data-size="size"
    role="figure"
    :aria-label="label"
    :aria-busy="loading ? 'true' : undefined"
  >
    <NSkeleton
      v-if="loading"
      class="n-chart-skeleton"
      :shape="isPie ? 'circle' : 'rect'"
      :width="isPie ? plotHeight : undefined"
      :height="plotHeight"
    />

    <div
      v-else-if="empty"
      class="n-chart-empty"
      :style="{ height: `${plotHeight}px` }"
    >
      {{ emptyText }}
    </div>

    <div
      v-else-if="isPie"
      class="n-chart-round"
      :style="{ width: `${plotHeight}px` }"
    >
      <svg class="n-chart-svg" viewBox="0 0 200 200" aria-hidden="true">
        <path
          v-for="slice in pie.slices"
          :key="slice.index"
          class="n-chart-slice n-chart-color"
          :style="slice.style"
          :d="slice.path"
          fill-rule="evenodd"
          :data-dimmed="
            activeIndex !== null && activeIndex !== slice.index ? '' : undefined
          "
          @pointerenter="active = slice.index"
          @pointerdown="active = slice.index"
          @pointerleave="active = null"
        />
      </svg>
      <div v-if="type === 'donut' && $slots.center" class="n-chart-center">
        <slot name="center" :total="pie.total" />
      </div>
      <div
        v-if="tip"
        class="n-chart-tooltip"
        :data-side="tip.side"
        :style="tip.position"
        aria-hidden="true"
      >
        <div class="n-chart-tooltip-title">{{ tip.title }}</div>
        <div
          v-for="item in tip.items"
          :key="item.key"
          class="n-chart-tooltip-item"
        >
          <span class="n-chart-dot n-chart-color" :style="item.style" />
          <span>{{ item.label }}</span>
          <span class="n-chart-tooltip-value">{{ item.value }}</span>
        </div>
      </div>
    </div>

    <div
      v-else
      ref="plot"
      class="n-chart-plot"
      :style="{ height: `${plotHeight}px` }"
    >
      <svg
        v-if="cartesian"
        class="n-chart-svg"
        :width="width"
        :height="plotHeight"
        aria-hidden="true"
        @pointermove="onPointer"
        @pointerdown="onPointer"
        @pointerleave="active = null"
      >
        <template v-for="tick in cartesian.yLabels" :key="tick.y">
          <line
            v-if="grid"
            class="n-chart-grid"
            :x1="cartesian.pad.left"
            :x2="width - cartesian.pad.right"
            :y1="tick.y"
            :y2="tick.y"
          />
          <text
            class="n-chart-y-label"
            :x="cartesian.pad.left - 8"
            :y="tick.y"
            text-anchor="end"
            dominant-baseline="middle"
          >
            {{ tick.text }}
          </text>
        </template>
        <line
          v-if="cartesian.zero !== null && !isSparkline"
          class="n-chart-zero"
          :x1="cartesian.pad.left"
          :x2="width - cartesian.pad.right"
          :y1="cartesian.zero"
          :y2="cartesian.zero"
        />

        <template v-if="activeIndex !== null">
          <rect
            v-if="isBar"
            class="n-chart-band"
            :x="cartesian.xs[activeIndex]! - cartesian.step / 2"
            :y="cartesian.pad.top"
            :width="cartesian.step"
            :height="cartesian.innerHeight"
          />
          <line
            v-else
            class="n-chart-guide"
            :x1="cartesian.xs[activeIndex]"
            :x2="cartesian.xs[activeIndex]"
            :y1="cartesian.pad.top"
            :y2="cartesian.pad.top + cartesian.innerHeight"
          />
        </template>

        <g
          v-for="mark in cartesian.marks"
          :key="mark.key"
          class="n-chart-series n-chart-color"
          :style="mark.style"
        >
          <rect
            v-for="bar in mark.bars"
            :key="bar.index"
            class="n-chart-bar"
            :x="bar.x"
            :y="bar.y"
            :width="bar.width"
            :height="bar.height"
            rx="2"
          />
          <path v-if="mark.area" class="n-chart-area" :d="mark.area" />
          <path v-if="mark.line" class="n-chart-line" :d="mark.line" />
          <circle
            v-for="dot in mark.dots"
            :key="dot.x"
            class="n-chart-point"
            :cx="dot.x"
            :cy="dot.y"
            r="3"
          />
          <circle
            v-if="activeIndex !== null && mark.points[activeIndex]"
            class="n-chart-point n-chart-point-active"
            :cx="mark.points[activeIndex]!.x"
            :cy="mark.points[activeIndex]!.y"
            r="4"
          />
        </g>

        <text
          v-for="item in cartesian.xLabels"
          :key="item.x"
          class="n-chart-x-label"
          :x="item.x"
          :y="plotHeight - 4"
          :text-anchor="item.anchor"
        >
          {{ item.text }}
        </text>
      </svg>
      <div
        v-if="tip"
        class="n-chart-tooltip"
        :data-side="tip.side"
        :style="tip.position"
        aria-hidden="true"
      >
        <div class="n-chart-tooltip-title">{{ tip.title }}</div>
        <div
          v-for="item in tip.items"
          :key="item.key"
          class="n-chart-tooltip-item"
        >
          <span class="n-chart-dot n-chart-color" :style="item.style" />
          <span>{{ item.label }}</span>
          <span class="n-chart-tooltip-value">{{ item.value }}</span>
        </div>
      </div>
    </div>

    <ul v-if="showLegend && !loading && !empty" class="n-chart-legend">
      <li v-for="(item, index) in legendItems" :key="index">
        <button
          type="button"
          class="n-chart-legend-item"
          :aria-pressed="!isHidden(item.key)"
          @click="toggle(item.key)"
        >
          <span class="n-chart-dot n-chart-color" :style="item.style" />
          {{ item.label }}
        </button>
      </li>
    </ul>

    <div v-if="!loading && !empty" class="n-chart-data">
      <table>
        <caption>
          {{
            label
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col">{{ x ?? "#" }}</th>
            <th v-for="column in tableColumns" :key="column.key" scope="col">
              {{ column.label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(name, row) in labels" :key="row">
            <th scope="row">{{ name }}</th>
            <td v-for="column in tableColumns" :key="column.key">
              {{
                column.values[row] === null ? "" : format(column.values[row]!)
              }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
