import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NLabel } from "../src";

describe("NLabel", () => {
  it("renders a muted span with the label prop or the default slot", () => {
    const withProp = mount(NLabel, { props: { label: "Status" } });
    expect(withProp.element.tagName).toBe("SPAN");
    expect(withProp.classes()).toContain("n-label");
    expect(withProp.attributes("data-color")).toBe("neutral");
    expect(withProp.find(".n-label-text").text()).toBe("Status");

    const withSlot = mount(NLabel, {
      props: { label: "Status" },
      slots: { default: "Role" },
    });
    expect(withSlot.find(".n-label-text").text()).toBe("Role");
  });

  it("shows no text element without a label", () => {
    const wrapper = mount(NLabel, { props: { icon: "i-lucide-tag" } });
    expect(wrapper.find(".n-label-text").exists()).toBe(false);
    expect(wrapper.find(".n-label-icon").classes()).toContain("i-lucide-tag");
  });

  it("takes the element, color, size and uppercase", () => {
    const wrapper = mount(NLabel, {
      props: {
        as: "h3",
        label: "Team",
        color: "secondary",
        size: "lg",
        uppercase: true,
      },
    });
    expect(wrapper.element.tagName).toBe("H3");
    expect(wrapper.attributes("data-color")).toBe("secondary");
    expect(wrapper.attributes("data-size")).toBe("lg");
    expect(wrapper.attributes("data-uppercase")).toBeDefined();
  });
});
