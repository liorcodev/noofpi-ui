import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NFlex, NGrid } from "../src";

describe("NFlex", () => {
  it("renders a div with no layout classes by default", () => {
    const wrapper = mount(NFlex, { slots: { default: "<span>a</span>" } });
    expect(wrapper.element.tagName).toBe("DIV");
    expect(wrapper.classes()).toEqual(["n-flex"]);
    expect(wrapper.attributes("style")).toBeUndefined();
    expect(wrapper.find("span").exists()).toBe(true);
  });

  it("renders the element given in as", () => {
    expect(mount(NFlex, { props: { as: "ul" } }).element.tagName).toBe("UL");
  });

  it("turns props into classes, with a class per breakpoint for responsive values", () => {
    const wrapper = mount(NFlex, {
      props: {
        direction: { base: "column", md: "row" },
        align: "center",
        justify: { md: "between" },
        gap: { base: 2, lg: 6 },
        wrap: true,
      },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        "n-flex-direction-column",
        "md:n-flex-direction-row",
        "n-layout-align-center",
        "md:n-layout-justify-between",
        "n-layout-gap-2",
        "lg:n-layout-gap-6",
        "n-flex-wrap",
      ]),
    );
  });

  it("maps wrap to nowrap and wrap-reverse", () => {
    expect(mount(NFlex, { props: { wrap: false } }).classes()).toContain(
      "n-flex-nowrap",
    );
    expect(mount(NFlex, { props: { wrap: "reverse" } }).classes()).toContain(
      "n-flex-wrap-reverse",
    );
  });

  it("sets a CSS length gap and the row and column gaps inline", () => {
    const length = mount(NFlex, { props: { gap: "12px" } });
    expect(length.classes().some((name) => name.includes("gap"))).toBe(false);
    expect(length.attributes("style")).toContain("gap: 12px");

    const axes = mount(NFlex, { props: { rowGap: 2, columnGap: "1.5rem" } });
    const style = axes.attributes("style") ?? "";
    expect(style).toContain("row-gap: calc(var(--spacing, 0.25rem) * 2)");
    expect(style).toContain("column-gap: 1.5rem");
  });

  it("marks an inline flex", () => {
    expect(
      mount(NFlex, { props: { inline: true } }).attributes("data-inline"),
    ).toBeDefined();
  });
});

describe("NGrid", () => {
  it("renders a div with no layout classes by default", () => {
    const wrapper = mount(NGrid);
    expect(wrapper.element.tagName).toBe("DIV");
    expect(wrapper.classes()).toEqual(["n-grid"]);
  });

  it("turns columns, gap and alignment into classes", () => {
    const wrapper = mount(NGrid, {
      props: {
        columns: { base: 1, md: 2, lg: 3 },
        gap: 4,
        align: "center",
        justify: { base: "start", md: "center" },
      },
    });
    expect(wrapper.classes()).toEqual(
      expect.arrayContaining([
        "n-grid-cols-1",
        "md:n-grid-cols-2",
        "lg:n-grid-cols-3",
        "n-layout-gap-4",
        "n-layout-align-center",
        "n-grid-justify-start",
        "md:n-grid-justify-center",
      ]),
    );
    expect(
      wrapper.classes().some((name) => name.includes("n-layout-justify")),
    ).toBe(false);
  });

  it("minItemWidth replaces columns", () => {
    const wrapper = mount(NGrid, {
      props: { columns: 3, minItemWidth: "16rem" },
    });
    expect(wrapper.classes().some((name) => name.includes("cols"))).toBe(false);
    expect(wrapper.attributes("data-auto")).toBeDefined();
    expect(wrapper.attributes("style")).toContain("--n-grid-min: 16rem");
  });
});
