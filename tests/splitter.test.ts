import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NSplitter } from "../src";

const mountSplitter = (props = {}) =>
  mount(NSplitter, {
    props: { size: 40, ...props },
    slots: { start: "List", end: "Detail" },
    attachTo: document.body,
  });

describe("NSplitter", () => {
  it("lays out the panes by the size and describes the handle", () => {
    const wrapper = mountSplitter({ min: 20, max: 80 });
    const handle = wrapper.get('[role="separator"]');
    expect(wrapper.attributes("style")).toContain("--n-splitter-pos: 40");
    expect(handle.attributes("aria-valuenow")).toBe("40");
    expect(handle.attributes("aria-valuemin")).toBe("20");
    expect(handle.attributes("aria-valuemax")).toBe("80");
    expect(handle.attributes("aria-orientation")).toBe("vertical");
    expect(wrapper.text()).toContain("List");
    expect(wrapper.text()).toContain("Detail");
    wrapper.unmount();
  });

  it("moves with the keys, stays inside min and max, and resets on double click", async () => {
    const wrapper = mountSplitter({ min: 30, max: 60, defaultSize: 50 });
    const handle = wrapper.get('[role="separator"]');
    await handle.trigger("keydown", { key: "ArrowRight" });
    expect(wrapper.emitted("update:size")?.at(-1)).toEqual([42]);
    await wrapper.setProps({ size: 42 });
    await handle.trigger("keydown", { key: "ArrowLeft", shiftKey: true });
    expect(wrapper.emitted("update:size")?.at(-1)).toEqual([32]);
    await handle.trigger("keydown", { key: "End" });
    expect(wrapper.emitted("update:size")?.at(-1)).toEqual([60]);
    await handle.trigger("dblclick");
    expect(wrapper.emitted("update:size")?.at(-1)).toEqual([50]);
    expect(wrapper.emitted("resizeEnd")?.at(-1)).toEqual([50]);
    wrapper.unmount();
  });

  it("uses the up and down arrows when vertical, and ignores keys when disabled", async () => {
    const wrapper = mountSplitter({ orientation: "vertical" });
    const handle = wrapper.get('[role="separator"]');
    expect(handle.attributes("aria-orientation")).toBe("horizontal");
    await handle.trigger("keydown", { key: "ArrowDown" });
    expect(wrapper.emitted("update:size")?.at(-1)).toEqual([42]);
    await wrapper.setProps({ disabled: true });
    await handle.trigger("keydown", { key: "ArrowDown" });
    expect(wrapper.emitted("update:size")).toHaveLength(1);
    wrapper.unmount();
  });
});
