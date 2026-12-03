import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h } from "vue";
import {
  NAccordion,
  NAlert,
  NBadge,
  NButton,
  NCalendar,
  NCheckbox,
  NCheckboxGroup,
  NConfigProvider,
  NFileUpload,
  NInput,
  NRadioGroup,
  NSelect,
  NTabs,
  NTextarea,
  NTree,
} from "../src";

const inProvider = (size: "sm" | "md" | "lg" | undefined, child: unknown) =>
  mount(NConfigProvider, {
    props: { size },
    slots: { default: () => child as ReturnType<typeof h> },
  });

describe("NConfigProvider", () => {
  it("sets the default size of the components inside", () => {
    const wrapper = inProvider("sm", [
      h(NBadge, { label: "A" }),
      h(NButton, { label: "B" }),
    ]);
    expect(wrapper.find("span").attributes("data-size")).toBe("sm");
    expect(wrapper.find("button").classes()).toContain("n-size-sm");
  });

  it("keeps an explicit size", () => {
    const wrapper = inProvider("sm", h(NBadge, { label: "A", size: "lg" }));
    expect(wrapper.find("span").attributes("data-size")).toBe("lg");
  });

  it("sets the default size of the other sized components", () => {
    const wrapper = inProvider("lg", [
      h(NCheckbox, { class: "c" }),
      h(NTabs, { items: [{ value: "a", label: "A" }] }),
      h(NTree),
      h(NAccordion, { items: [] }),
      h(NAlert, { title: "T" }),
      h(NCalendar),
      h(NFileUpload),
      h(NRadioGroup, { items: [{ value: 1, label: "One" }] }),
      h(NCheckboxGroup, {
        items: [{ value: 1, label: "One" }],
        size: "xs",
      }),
    ]);
    for (const selector of [
      ".n-tabs",
      ".n-tree",
      ".n-accordion",
      ".n-alert",
      ".n-calendar",
      ".n-file-upload",
      ".n-choice-group .n-checkbox",
    ]) {
      expect(wrapper.find(selector).attributes("data-size")).toBe("lg");
    }
    expect(wrapper.find(".c").attributes("data-size")).toBe("lg");
    // A group takes a button size: `xs` is a small checkbox
    expect(
      wrapper
        .findAll(".n-choice-group")[1]!
        .find(".n-checkbox")
        .attributes("data-size"),
    ).toBe("sm");
  });

  it("sets the default size of the form controls", () => {
    const wrapper = inProvider("sm", [
      h(NInput, { class: "a" }),
      h(NInput, { class: "b", size: "lg" }),
      h(NSelect, { items: [] }),
      h(NTextarea),
    ]);
    expect(wrapper.find(".a").attributes("data-size")).toBe("sm");
    expect(wrapper.find(".b").attributes("data-size")).toBe("lg");
    expect(wrapper.find(".n-select").attributes("data-size")).toBe("sm");
    expect(wrapper.find(".n-textarea-wrap").attributes("data-size")).toBe("sm");
    expect(mount(NInput).attributes("data-size")).toBe("md");
  });

  it("falls back to md without a size, and inherits from an outer provider", () => {
    expect(
      inProvider(undefined, h(NBadge, { label: "A" }))
        .find("span")
        .attributes("data-size"),
    ).toBe("md");

    const nested = mount(NConfigProvider, {
      props: { size: "lg" },
      slots: {
        default: () =>
          h(NConfigProvider, null, {
            default: () => h(NBadge, { label: "A" }),
          }),
      },
    });
    expect(nested.find("span").attributes("data-size")).toBe("lg");
  });
});
