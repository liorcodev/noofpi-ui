import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NMain } from "../src";

describe("NMain", () => {
  it("renders a main element with the slot and the container by default", () => {
    const wrapper = mount(NMain, {
      attrs: { id: "content" },
      slots: { default: "<p>Hello</p>" },
    });
    expect(wrapper.element.tagName).toBe("MAIN");
    expect(wrapper.attributes("id")).toBe("content");
    expect(wrapper.attributes("data-container")).toBeDefined();
    expect(wrapper.find("p").text()).toBe("Hello");
  });

  it("marks what `fullHeightSubtract` takes off the screen height", async () => {
    const wrapper = mount(NMain);
    expect(wrapper.attributes("data-full-height")).toBeUndefined();
    await wrapper.setProps({ fullHeightSubtract: "none" });
    expect(wrapper.attributes("data-full-height")).toBe("none");
    await wrapper.setProps({ fullHeightSubtract: "header" });
    expect(wrapper.attributes("data-full-height")).toBe("header");
  });

  it("drops the container with container=false", () => {
    const wrapper = mount(NMain, { props: { container: false } });
    expect(wrapper.attributes("data-container")).toBeUndefined();
  });
});
