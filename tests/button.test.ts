import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { h, nextTick } from "vue";
import { NButton, NConfigProvider } from "../src";
import { responsiveClasses } from "../src/utils/responsive";

const Icon = () => h("svg");

describe("responsiveClasses", () => {
  it("returns a single class for a plain value", () => {
    expect(responsiveClasses("sm", (v) => `n-size-${v}`)).toEqual([
      "n-size-sm",
    ]);
  });

  it("prefixes breakpoints and leaves base bare, in breakpoint order", () => {
    expect(
      responsiveClasses(
        { xl: "xl", base: "sm", md: "lg" },
        (v) => `n-size-${v}`,
      ),
    ).toEqual(["n-size-sm", "md:n-size-lg", "xl:n-size-xl"]);
  });

  it("keeps a `false` value", () => {
    expect(
      responsiveClasses({ base: true, md: false }, (v) =>
        v ? "n-block" : "n-inline",
      ),
    ).toEqual(["n-block", "md:n-inline"]);
  });
});

describe("NButton", () => {
  it("renders a primary solid md button by default", () => {
    const wrapper = mount(NButton, { props: { label: "Save" } });
    expect(wrapper.element.tagName).toBe("BUTTON");
    expect(wrapper.attributes("type")).toBe("button");
    expect(wrapper.attributes("data-variant")).toBe("solid");
    expect(wrapper.attributes("data-color")).toBe("primary");
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        "n-button",
        "n-size-md",
        "n-shape-rounded",
        "n-inline",
      ]),
    );
    expect(wrapper.text()).toBe("Save");
  });

  it("turns the glass look on only with `glass`", () => {
    const plain = mount(NButton, { props: { label: "x" } });
    const glass = mount(NButton, {
      attrs: { glass: "" },
      props: { label: "x" },
    });
    expect(plain.attributes("data-glass")).toBeUndefined();
    expect(glass.attributes("data-glass")).toBe("");
  });

  it("turns the hover lift off with `glassLift: false`, also from a provider", () => {
    const noLift = (props: object, button?: object) =>
      mount(NConfigProvider, {
        props: { button },
        slots: { default: () => h(NButton, { label: "x", ...props }) },
      })
        .get("button")
        .attributes("data-no-lift");
    expect(noLift({ glass: true })).toBeUndefined();
    expect(noLift({ glass: true, glassLift: false })).toBe("");
    expect(noLift({ glass: true }, { glassLift: false })).toBe("");
    expect(
      noLift({ glass: true, glassLift: true }, { glassLift: false }),
    ).toBeUndefined();
  });

  it("maps responsive props to breakpoint classes", () => {
    const wrapper = mount(NButton, {
      props: {
        label: "x",
        size: { base: "xxs", md: "xl", "2xl": "xxl" },
        shape: { base: "square", lg: "pill" },
        block: { base: true, md: false },
      },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        "n-size-xxs",
        "md:n-size-xl",
        "2xl:n-size-xxl",
        "n-shape-square",
        "lg:n-shape-pill",
        "n-block",
        "md:n-inline",
      ]),
    );
  });

  it("is icon-only without a label, and not with one", () => {
    const iconOnly = mount(NButton, { props: { icon: Icon } });
    expect(iconOnly.attributes("data-icon-only")).toBeDefined();
    expect(iconOnly.find(".n-button-label").exists()).toBe(false);

    const labelled = mount(NButton, { props: { icon: Icon, label: "Add" } });
    expect(labelled.attributes("data-icon-only")).toBeUndefined();
  });

  it("warns about an icon-only button without an accessible name", () => {
    const spy = vi.spyOn(console, "warn").mockImplementation(() => {});
    mount(NButton, { props: { icon: Icon } });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy.mock.calls[0]![0]).toContain("aria-label");

    spy.mockClear();
    mount(NButton, { props: { icon: Icon }, attrs: { "aria-label": "Add" } });
    mount(NButton, { props: { icon: Icon, label: "Add" } });
    expect(spy).not.toHaveBeenCalled();
    spy.mockRestore();
  });

  it("renders string icons as classes and component icons as components", () => {
    const wrapper = mount(NButton, {
      props: { label: "x", icon: "i-lucide-plus", trailingIcon: Icon },
    });
    const icons = wrapper.findAll(".n-button-icon");
    expect(icons).toHaveLength(2);
    expect(icons[0]!.classes()).toContain("i-lucide-plus");
    expect(icons[1]!.element.tagName).toBe("svg");
  });

  it("disables the button while loading and shows a spinner instead of the icon", () => {
    const wrapper = mount(NButton, {
      props: { label: "x", icon: Icon, loading: true },
    });
    expect(wrapper.attributes("disabled")).toBeDefined();
    expect(wrapper.attributes("aria-busy")).toBe("true");
    expect(wrapper.findAll(".n-button-icon")).toHaveLength(1);
    expect(wrapper.find(".n-spin").exists()).toBe(true);
  });

  it("uses aria-disabled instead of `disabled` on other elements", () => {
    const wrapper = mount(NButton, {
      props: { as: "a", label: "x", disabled: true },
      attrs: { href: "/x" },
    });
    expect(wrapper.element.tagName).toBe("A");
    expect(wrapper.attributes("type")).toBeUndefined();
    expect(wrapper.attributes("disabled")).toBeUndefined();
    expect(wrapper.attributes("aria-disabled")).toBe("true");
    expect(wrapper.attributes("tabindex")).toBe("-1");
  });

  it("merges a user `class` and forwards attributes", () => {
    const wrapper = mount(NButton, {
      props: { label: "x" },
      attrs: { class: "rounded-full", "data-testid": "btn" },
    });
    expect(wrapper.classes()).toContain("rounded-full");
    expect(wrapper.attributes("data-testid")).toBe("btn");
  });

  it("wraps the button in a tooltip only when `tooltip` is set", async () => {
    const plain = mount(NButton, { props: { label: "x" } });
    expect(plain.element.tagName).toBe("BUTTON");

    const wrapper = mount(NButton, {
      props: {
        label: "Ban",
        disabled: true,
        tooltip: "Cannot modify yourself",
      },
      attrs: { class: "mine", "data-testid": "btn" },
      attachTo: document.body,
    });
    const button = wrapper.get("button");
    expect(wrapper.find(".n-tooltip-trigger").exists()).toBe(true);
    expect(button.classes()).toContain("mine");
    expect(button.attributes("data-testid")).toBe("btn");

    await wrapper.get(".n-tooltip-trigger").trigger("mouseenter");
    await new Promise((resolve) => setTimeout(resolve, 400));
    expect(
      document.body.querySelector('[role="tooltip"]')?.textContent,
    ).toContain("Cannot modify yourself");
    wrapper.unmount();
    document.body.innerHTML = "";
  });

  it("passes tooltip props from an object and shows nothing for an empty text", async () => {
    const wrapper = mount(NButton, {
      props: {
        label: "x",
        tooltip: { text: "Hi", placement: "bottom", delay: 0 },
      },
      attachTo: document.body,
    });
    await wrapper.get(".n-tooltip-trigger").trigger("mouseenter");
    await nextTick();
    const tooltip = document.body.querySelector('[role="tooltip"]');
    expect(tooltip?.getAttribute("data-placement")).toBe("bottom");
    await wrapper.setProps({ tooltip: "" });
    expect(document.body.querySelector('[role="tooltip"]')).toBeNull();
    expect(wrapper.find("button").exists()).toBe(true);
    wrapper.unmount();
    document.body.innerHTML = "";
  });
});
