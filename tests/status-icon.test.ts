import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import { NStatusIcon } from "../src";

const on = {
  icon: "i-lucide-badge-check",
  color: "success",
  label: "Verified",
} as const;
const off = {
  icon: "i-lucide-badge-alert",
  color: "warning",
  label: "Needs verification",
} as const;

describe("NStatusIcon", () => {
  it("shows the on state when the value is true", () => {
    const wrapper = mount(NStatusIcon, { props: { value: true, on, off } });
    expect(wrapper.classes()).toContain("i-lucide-badge-check");
    expect(wrapper.attributes("aria-label")).toBe("Verified");
    expect(wrapper.attributes("title")).toBe("Verified");
    expect(wrapper.attributes("data-color")).toBe("success");
  });

  it("shows the off state when the value is false", () => {
    const wrapper = mount(NStatusIcon, { props: { value: false, on, off } });
    expect(wrapper.classes()).toContain("i-lucide-badge-alert");
    expect(wrapper.attributes("aria-label")).toBe("Needs verification");
    expect(wrapper.attributes("data-color")).toBe("warning");
  });

  it("renders nothing without a value or without the state to show", () => {
    expect(mount(NStatusIcon, { props: { on, off } }).html()).toBe(
      "<!--v-if-->",
    );
    expect(mount(NStatusIcon, { props: { value: false, on } }).html()).toBe(
      "<!--v-if-->",
    );
  });
});
