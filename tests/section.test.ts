import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h } from "vue";
import { NSection } from "../src";

describe("NSection", () => {
  it("renders a section with its header, body and footer", () => {
    const wrapper = mount(NSection, {
      props: {
        eyebrow: "Features",
        title: "Everything you need",
        description: "Short text",
        icon: "i-lucide-sparkles",
      },
      slots: {
        default: () => h("p", { class: "content" }, "Body"),
        actions: () => h("button", "Go"),
        footer: () => h("span", "Foot"),
      },
    });
    expect(wrapper.element.tagName).toBe("SECTION");
    expect(wrapper.get(".n-section-eyebrow").text()).toBe("Features");
    expect(wrapper.get("h2.n-section-title").text()).toBe(
      "Everything you need",
    );
    expect(wrapper.get(".n-section-description").text()).toBe("Short text");
    expect(wrapper.get(".n-section-icon").attributes("aria-hidden")).toBe(
      "true",
    );
    expect(wrapper.get(".n-section-actions button").text()).toBe("Go");
    expect(wrapper.get(".n-section-body .content").text()).toBe("Body");
    expect(wrapper.get(".n-section-footer").text()).toBe("Foot");
    expect(wrapper.attributes("data-align")).toBe("center");
  });

  it("leaves out what is not given and takes the title element, alignment and color", () => {
    const wrapper = mount(NSection, {
      props: { title: "Plan", headingAs: "h3", align: "start", color: "error" },
    });
    expect(wrapper.find("h3.n-section-title").exists()).toBe(true);
    for (const part of [
      "eyebrow",
      "description",
      "icon",
      "actions",
      "body",
      "footer",
    ])
      expect(wrapper.find(`.n-section-${part}`).exists()).toBe(false);
    expect(wrapper.attributes("data-align")).toBe("start");
    expect(wrapper.attributes("style")).toContain(
      "--n-section-color: var(--ui-error-600)",
    );
  });
});
