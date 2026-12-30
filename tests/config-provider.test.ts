import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h, nextTick } from "vue";
import {
  NAccessibility,
  NAccordion,
  NAlert,
  NBadge,
  NButton,
  NCalendar,
  NCheckbox,
  NCheckboxGroup,
  NConfigProvider,
  NNumberInput,
  NPagination,
  NScrollToTop,
  NSwitch,
  NFieldArray,
  NFileUpload,
  NFooter,
  NFormField,
  NHeader,
  NSidebar,
  NStat,
  NCollapsible,
  NToast,
  NCard,
  NSeparator,
  NSkeleton,
  NFileExplorer,
  NFilterBar,
  NChat,
  NInbox,
  NHeroPage,
  NCarousel,
  NMain,
  NForm,
  NInfiniteScroll,
  NInput,
  NRadioGroup,
  NSelect,
  NTabs,
  NTextarea,
  NTree,
} from "../src";

const inProvider = (
  size: "sm" | "md" | "md-lg" | "lg" | undefined,
  child: unknown,
) =>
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

  it("passes `md-lg` on as it is", () => {
    const wrapper = inProvider("md-lg", [
      h(NButton, { class: "a", label: "A" }),
      h(NInput, { class: "b" }),
      h(NHeader, { title: "App", buttons: [{ label: "C" }] }),
      h(NCheckboxGroup, {
        items: [{ value: 1, label: "One" }],
        size: "md-lg",
      }),
    ]);
    expect(wrapper.get(".a").classes()).toContain("n-size-md-lg");
    expect(wrapper.get(".b").attributes("data-size")).toBe("md-lg");
    expect(wrapper.get("header").attributes("data-size")).toBe("md-lg");
    expect(wrapper.get("header button").classes()).toContain("n-size-md-lg");
    expect(wrapper.get(".n-checkbox").attributes("data-size")).toBe("md-lg");
  });

  it("keeps the row buttons of a field array `sm` with `md-lg`", () => {
    const wrapper = inProvider("md-lg", h(NFieldArray, { modelValue: ["a"] }));
    expect(wrapper.get('[data-action="remove"]').classes()).toContain(
      "n-size-sm",
    );
    expect(wrapper.get(".n-field-array-add button").classes()).toContain(
      "n-size-md-lg",
    );
  });

  it("keeps an explicit size", () => {
    const wrapper = inProvider("sm", h(NBadge, { label: "A", size: "lg" }));
    expect(wrapper.find("span").attributes("data-size")).toBe("lg");
  });

  it("sets the default size of the header", () => {
    expect(
      inProvider("sm", h(NHeader, { title: "App" }))
        .find("header")
        .attributes("data-size"),
    ).toBe("sm");
  });

  it("sets the default size of the sidebar, footer, form field, command palette, collapsible and stat", () => {
    const wrapper = inProvider("lg", [
      h(NSidebar),
      h(NFooter, { copyright: "c" }),
      h(NFormField, { label: "L" }),
      h(NCollapsible, { label: "C" }),
      h(NStat, { label: "S", value: 1 }),
    ]);
    for (const selector of [
      ".n-sidebar",
      ".n-footer",
      ".n-field",
      ".n-collapsible",
      ".n-stat",
    ]) {
      expect(wrapper.find(selector).attributes("data-size")).toBe("lg");
    }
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

  it("sets the default size of the remaining components", () => {
    const wrapper = inProvider("sm", [
      h(NToast, { title: "T" }),
      h(NCard),
      h(NSeparator),
      h(NSkeleton),
      h(NFileExplorer),
      h(NFilterBar),
      h(NChat),
      h(NInbox),
      h(NHeroPage, { title: "H" }),
      h(NCarousel),
      h(NMain),
      h(NForm),
      h(NInfiniteScroll),
    ]);
    for (const selector of [
      ".n-toast",
      ".n-card",
      ".n-separator",
      ".n-skeleton",
      ".n-file-explorer",
      ".n-filter-bar",
      ".n-chat",
      ".n-inbox",
      ".n-hero-page",
      ".n-carousel",
      ".n-main",
      ".n-form",
      ".n-infinite-scroll",
    ]) {
      expect(wrapper.find(selector).attributes("data-size")).toBe("sm");
    }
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

  it("sets the default props of the buttons, unless they set their own", () => {
    const wrapper = mount(NConfigProvider, {
      props: {
        button: {
          glass: true,
          variant: "soft",
          color: "info",
          shape: "pill",
          size: "xl",
        },
      },
      slots: {
        default: () => [
          h(NButton, { label: "A" }),
          h(NButton, {
            label: "B",
            glass: false,
            variant: "outline",
            color: "error",
            shape: "square",
            size: "xs",
          }),
        ],
      },
    });
    const [a, b] = wrapper.findAll("button");
    expect(a!.attributes("data-glass")).toBe("");
    expect(a!.attributes("data-variant")).toBe("soft");
    expect(a!.attributes("data-color")).toBe("info");
    expect(a!.classes()).toEqual(
      expect.arrayContaining(["n-shape-pill", "n-size-xl"]),
    );
    expect(b!.attributes("data-glass")).toBeUndefined();
    expect(b!.attributes("data-variant")).toBe("outline");
    expect(b!.attributes("data-color")).toBe("error");
    expect(b!.classes()).toEqual(
      expect.arrayContaining(["n-shape-square", "n-size-xs"]),
    );
  });

  it("merges the button defaults with an outer provider, the nearer one winning", () => {
    const wrapper = mount(NConfigProvider, {
      props: { button: { glass: true, size: "xl" } },
      slots: {
        default: () =>
          h(
            NConfigProvider,
            { size: "sm", button: { color: "info" } },
            { default: () => h(NButton, { label: "A" }) },
          ),
      },
    });
    const button = wrapper.find("button");
    expect(button.attributes("data-glass")).toBe("");
    expect(button.attributes("data-color")).toBe("info");
    expect(button.classes()).toContain("n-size-sm");
  });

  it("gives every control the provider's `glass`, unless they set their own", () => {
    const items = [
      { label: "A", value: "a" },
      { label: "B", value: "b" },
    ];
    const wrapper = mount(NConfigProvider, {
      props: { glass: { enable: true, shadow: false } },
      slots: {
        default: () => [
          h(NButton, { label: "A" }),
          h(NSwitch),
          h(NCheckboxGroup, { items }),
          h(NRadioGroup, { items }),
          h(NPagination, { total: 30 }),
          h(NCalendar),
          h(NNumberInput),
          h(NCarousel, { items: [{}, {}] }),
          h(NAccessibility, { open: true, storageKey: false }),
          h(NScrollToTop, { threshold: -1 }),
          h(NTabs, { items, variant: "pill" }),
          h(NTabs, { items }),
          h(NSwitch, { class: "own", glassShadow: true }),
          h(NSwitch, { class: "off", glass: false }),
        ],
      },
    });
    const glassOf = (selector: string) =>
      wrapper.findAll(selector).map((el) => el.attributes("data-glass"));

    for (const selector of [
      ".n-button:not(.n-accessibility *)",
      ".n-switch:not(.own, .off) input",
      ".n-checkbox-input",
      ".n-pagination-item",
      ".n-calendar-nav",
      ".n-number-button",
      ".n-carousel-arrow",
      ".n-accessibility-trigger",
      ".n-accessibility-option",
    ]) {
      const values = glassOf(selector);
      expect(values.length, selector).toBeGreaterThan(0);
      expect(new Set(values), selector).toEqual(new Set(["flat"]));
    }
    expect(glassOf(".own input")).toEqual([""]);
    expect(glassOf(".off input")).toEqual([undefined]);
    // Only the selected tab of a `pill` list
    expect(glassOf(".n-tabs-tab")).toEqual([
      "flat",
      undefined,
      undefined,
      undefined,
    ]);
  });

  it("gives badges the glass look of `badge`, not of `button`, unless they set their own", () => {
    const wrapper = mount(NConfigProvider, {
      props: {
        button: { glass: true },
        badge: { glass: true, glassShadow: false },
      },
      slots: {
        default: () => [
          h(NBadge, { class: "a", label: "A" }),
          h(NBadge, { class: "own", label: "B", glassShadow: true }),
          h(NBadge, { class: "off", label: "C", glass: false }),
          h(
            NConfigProvider,
            { badge: { glassShadow: true } },
            { default: () => h(NBadge, { class: "nested", label: "D" }) },
          ),
          h(
            NConfigProvider,
            { badge: { glass: false } },
            { default: () => h(NButton, { label: "E" }) },
          ),
        ],
      },
    });
    const glassOf = (selector: string) =>
      wrapper.get(selector).attributes("data-glass");
    expect(glassOf(".a")).toBe("flat");
    expect(glassOf(".own")).toBe("");
    expect(glassOf(".off")).toBeUndefined();
    expect(glassOf(".nested")).toBe("");
    expect(glassOf("button")).toBe("");

    const buttonOnly = mount(NConfigProvider, {
      props: { button: { glass: true } },
      slots: { default: () => h(NBadge, { label: "A" }) },
    });
    expect(buttonOnly.get(".n-badge").attributes("data-glass")).toBeUndefined();
  });

  it("removes the sheen of the glass controls inside with `glass.sheen: false`, also through nested providers", () => {
    const wrapper = mount(NConfigProvider, {
      props: { glass: { sheen: false } },
      slots: {
        default: () =>
          h(NConfigProvider, null, {
            default: () => [
              h(NButton, { class: "a", label: "A", glass: true }),
              h(NBadge, { label: "B", glass: true, glassShadow: false }),
              h(NButton, { class: "c", label: "C" }),
              h(NPagination, { total: 30, glass: true }),
              h(
                NConfigProvider,
                { glass: { sheen: true } },
                {
                  default: () =>
                    h(NButton, { class: "d", label: "D", glass: true }),
                },
              ),
            ],
          }),
      },
    });
    const glassOf = (selector: string) =>
      wrapper.get(selector).attributes("data-glass");
    expect(glassOf(".a")).toBe("no-sheen");
    expect(glassOf(".n-badge")).toBe("flat no-sheen");
    expect(glassOf(".c")).toBeUndefined();
    expect(glassOf(".n-pagination-item")).toBe("no-sheen");
    expect(glassOf(".d")).toBe("");
  });

  it("keeps the `button` config away from the other controls, which have their own", async () => {
    const items = [{ label: "A", value: "a" }];
    const wrapper = mount(NConfigProvider, {
      props: {
        button: { glass: true },
        switch: { glass: false, size: "sm", color: "info" },
        checkbox: { color: "success" },
        checkboxGroup: { color: "error" },
        tabs: { variant: "pill", glass: true, glassSheen: false },
        scrollToTop: { variant: "soft", glass: false },
      },
      slots: {
        default: () => [
          h(NSwitch),
          h(NCheckbox, { class: "alone" }),
          h(NCheckboxGroup, { items }),
          h(NNumberInput),
          h(NTabs, { items }),
          h(NScrollToTop, { threshold: -1 }),
          h(NCheckboxGroup, { items, buttons: true, class: "buttons" }),
        ],
      },
    });
    await nextTick();
    const sw = wrapper.get(".n-switch");
    expect(sw.attributes("data-size")).toBe("sm");
    expect(sw.attributes("data-color")).toBe("info");
    expect(sw.get("input").attributes("data-glass")).toBeUndefined();
    expect(wrapper.get(".alone").attributes("data-color")).toBe("success");
    expect(
      wrapper.get(".n-choice-group .n-checkbox").attributes("data-color"),
    ).toBe("error");
    expect(
      wrapper.get(".n-number-button").attributes("data-glass"),
    ).toBeUndefined();
    expect(wrapper.get(".n-tabs-tab").attributes("data-glass")).toBe(
      "no-sheen",
    );
    const top = wrapper.get(".n-scroll-to-top");
    expect(top.attributes("data-variant")).toBe("soft");
    expect(top.attributes("data-glass")).toBeUndefined();
    // A toggle button is a button
    expect(wrapper.get(".buttons button").attributes("data-glass")).toBe("");
  });

  it("lets a nearer `glass` beat an outer component config", () => {
    const wrapper = mount(NConfigProvider, {
      props: { switch: { glass: true } },
      slots: {
        default: () =>
          h(
            NConfigProvider,
            { glass: { enable: false } },
            { default: () => h(NSwitch) },
          ),
      },
    });
    expect(wrapper.get("input").attributes("data-glass")).toBeUndefined();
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

  it("sets the default props of the headers and footers, unless they set their own", () => {
    const wrapper = mount(NConfigProvider, {
      props: {
        header: { sticky: true, border: false, linkAs: "span" },
        footer: { copyrightAlign: "center", border: false, linkAs: "span" },
      },
      slots: {
        default: () => [
          h(NHeader, { title: "App" }),
          h(NHeader, {
            class: "own",
            title: "App",
            sticky: false,
            border: true,
            linkAs: "a",
          }),
          h(NFooter, { title: "App", copyright: "c" }),
          h(NFooter, {
            class: "own",
            title: "App",
            copyright: "c",
            copyrightAlign: "right",
            border: true,
            linkAs: "a",
          }),
        ],
      },
    });
    const header = wrapper.get("header:not(.own)");
    expect(header.attributes("data-sticky")).toBe("");
    expect(header.attributes("data-border")).toBeUndefined();
    expect(header.get(".n-header-brand").element.tagName).toBe("SPAN");
    const ownHeader = wrapper.get("header.own");
    expect(ownHeader.attributes("data-sticky")).toBeUndefined();
    expect(ownHeader.attributes("data-border")).toBe("");
    expect(ownHeader.get(".n-header-brand").element.tagName).toBe("A");

    const footer = wrapper.get("footer:not(.own)");
    expect(footer.attributes("data-copyright-align")).toBe("center");
    expect(footer.attributes("data-border")).toBeUndefined();
    expect(footer.get(".n-footer-brand").element.tagName).toBe("SPAN");
    const ownFooter = wrapper.get("footer.own");
    expect(ownFooter.attributes("data-copyright-align")).toBe("right");
    expect(ownFooter.attributes("data-border")).toBe("");
    expect(ownFooter.get(".n-footer-brand").element.tagName).toBe("A");
  });

  it("merges nested header and footer defaults, where a nearer size wins", () => {
    const wrapper = mount(NConfigProvider, {
      props: {
        header: { size: "lg", sticky: true },
        footer: { size: "lg", sticky: true },
      },
      slots: {
        default: () =>
          h(
            NConfigProvider,
            {
              size: "sm",
              header: { border: false },
              footer: { border: false },
            },
            { default: () => [h(NHeader), h(NFooter)] },
          ),
      },
    });
    for (const selector of ["header", "footer"]) {
      const element = wrapper.get(selector);
      expect(element.attributes("data-size")).toBe("sm");
      expect(element.attributes("data-sticky")).toBe("");
      expect(element.attributes("data-border")).toBeUndefined();
    }
  });
});
