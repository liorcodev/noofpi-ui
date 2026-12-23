import { mount } from "@vue/test-utils";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { NChart } from "../src";
import {
  areaPath,
  linePath,
  niceTicks,
  slicePath,
  stackValues,
  toChartValue,
} from "../src/utils/chart";

describe("chart utils", () => {
  it("reads numbers, and everything else as missing", () => {
    expect([1, "2.5", "", "a", null, NaN].map(toChartValue)).toEqual([
      1,
      2.5,
      null,
      null,
      null,
      null,
    ]);
  });

  it("makes round ticks that cover the values", () => {
    expect(niceTicks(0, 87)).toEqual([0, 25, 50, 75, 100]);
    expect(niceTicks(-12, 30)).toEqual([-20, 0, 20, 40]);
    expect(niceTicks(0, 0)).toEqual([0, 0.25, 0.5, 0.75, 1]);
    expect(niceTicks(0, 0.3)).toEqual([0, 0.1, 0.2, 0.3]);
  });

  it("stacks positive and negative values apart", () => {
    expect(
      stackValues([
        [1, -2],
        [3, null],
        [-4, -1],
      ]),
    ).toEqual([
      [
        [0, 1],
        [0, -2],
      ],
      [[1, 4], null],
      [
        [0, -4],
        [-2, -3],
      ],
    ]);
  });

  it("leaves gaps at missing points", () => {
    const a = { x: 0, y: 1 };
    const b = { x: 10, y: 2 };
    expect(linePath([a, b, null, a])).toBe("M0,1L10,2M0,1");
    expect(areaPath([a, b], [a, b])).toBe("M0,1L10,2L10,2L0,1Z");
    expect(linePath([a, b], true)).toMatch(/^M0,1C/);
  });

  it("draws a full slice as circles", () => {
    expect(slicePath(0, 1, 100, 66).match(/Z/g)).toHaveLength(2);
    expect(slicePath(0, 0.25, 100)).toBe(
      "M100,100L100,0A100,100 0 0 1 200,100Z",
    );
  });
});

describe("NChart", () => {
  // happy-dom has no layout
  beforeAll(() => {
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(400);
  });
  afterAll(() => {
    vi.restoreAllMocks();
  });

  const data = [
    { day: "Mon", a: 10, b: 5 },
    { day: "Tue", a: 20, b: null },
    { day: "Wed", a: 30, b: 15 },
  ];
  const series = [
    { key: "a", label: "Visits" },
    { key: "b", label: "Sales", color: "#f00" },
  ];
  const render = async (props: Record<string, unknown>) => {
    const wrapper = mount(NChart, {
      props: { data, x: "day", series, ...props },
    });
    await nextTick();
    return wrapper;
  };

  it("draws a line per series, and hides one from the legend", async () => {
    const wrapper = await render({});
    expect(wrapper.findAll(".n-chart-line")).toHaveLength(2);
    expect(wrapper.findAll(".n-chart-x-label").map((t) => t.text())).toEqual([
      "Mon",
      "Tue",
      "Wed",
    ]);

    const item = wrapper.findAll(".n-chart-legend-item")[1]!;
    await item.trigger("click");
    expect(item.attributes("aria-pressed")).toBe("false");
    expect(wrapper.findAll(".n-chart-line")).toHaveLength(1);
  });

  it("skips missing values of bars and puts stacked ones on each other", async () => {
    const wrapper = await render({ type: "bar", stacked: true });
    const bars = wrapper.findAll(".n-chart-bar");
    expect(bars).toHaveLength(5);

    const bottom = bars[0]!;
    const top = bars[3]!;
    expect(top.attributes("x")).toBe(bottom.attributes("x"));
    expect(
      Number(top.attributes("y")) + Number(top.attributes("height")),
    ).toBeCloseTo(Number(bottom.attributes("y")));
  });

  it("shows the values of the nearest point in a tooltip", async () => {
    const wrapper = await render({ formatY: (v: number) => `$${v}` });
    await wrapper.get("svg").trigger("pointermove", { clientX: 390 });
    const tooltip = wrapper.get(".n-chart-tooltip");
    expect(tooltip.text()).toContain("Wed");
    expect(tooltip.text()).toContain("$30");
    expect(tooltip.text()).toContain("$15");
    expect(tooltip.attributes("data-side")).toBe("left");

    await wrapper.get("svg").trigger("pointerleave");
    expect(wrapper.find(".n-chart-tooltip").exists()).toBe(false);
  });

  it("draws a donut slice per row, with the visible total in the center", async () => {
    const wrapper = mount(NChart, {
      props: { type: "donut", data, x: "day", series },
      slots: { center: "total {{ params.total }}" },
    });
    expect(wrapper.findAll(".n-chart-slice")).toHaveLength(3);
    expect(wrapper.get(".n-chart-center").text()).toBe("total 60");

    await wrapper.findAll(".n-chart-legend-item")[0]!.trigger("click");
    expect(wrapper.findAll(".n-chart-slice")).toHaveLength(2);
    expect(wrapper.get(".n-chart-center").text()).toBe("total 50");
  });

  it("has no axes or legend as a sparkline", async () => {
    const wrapper = await render({ type: "sparkline" });
    expect(wrapper.find("text").exists()).toBe(false);
    expect(wrapper.find(".n-chart-legend").exists()).toBe(false);
    expect(wrapper.findAll(".n-chart-line")).toHaveLength(2);
  });

  it("shows the empty text or a skeleton instead of a chart", async () => {
    const wrapper = await render({ data: [], emptyText: "Nothing yet" });
    expect(wrapper.text()).toBe("Nothing yet");

    await wrapper.setProps({ data, loading: true });
    expect(wrapper.find(".n-skeleton").exists()).toBe(true);
    expect(wrapper.find("svg").exists()).toBe(false);
    expect(wrapper.attributes("aria-busy")).toBe("true");

    await wrapper.setProps({ loading: false });
    await nextTick();
    expect(wrapper.findAll(".n-chart-line")).toHaveLength(2);
  });
});
