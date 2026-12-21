import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import type { Component } from "vue";
import { useCountries, NCountry } from "../src/countries";

describe("NCountry", () => {
  it("shows the flag and the name from the code, in the given locale", () => {
    const wrapper = mount(NCountry, { props: { code: "il" } });
    expect(wrapper.text()).toBe("Israel");
    expect(wrapper.find("svg.n-country-flag path").exists()).toBe(true);
    expect(
      mount(NCountry, { props: { code: "IL", locale: "he" } }).text(),
    ).toBe("ישראל");
  });

  it("shows just the flag (named for assistive technology) or just the name", () => {
    const flag = mount(NCountry, { props: { code: "IL", flagOnly: true } });
    expect(flag.text()).toBe("");
    expect(flag.attributes("role")).toBe("img");
    expect(flag.attributes("aria-label")).toBe("Israel");
    const name = mount(NCountry, { props: { code: "IL", nameOnly: true } });
    expect(name.find("svg").exists()).toBe(false);
    expect(name.text()).toBe("Israel");
  });

  it("sizes the flag apart from the text with iconClass", () => {
    const wrapper = mount(NCountry, {
      props: { code: "IL", iconClass: "size-6" },
    });
    expect(wrapper.get(".n-country-flag").classes()).toContain("size-6");
  });

  it("falls back to the code without a flag, and renders nothing without a code", () => {
    const unknown = mount(NCountry, { props: { code: "QQ", flagOnly: true } });
    expect(unknown.find("svg").exists()).toBe(false);
    expect(unknown.text()).toBe("QQ");
    expect(mount(NCountry).html()).toBe("<!--v-if-->");
  });
});

describe("useCountries", () => {
  it("returns select items with the code as value and a flag icon", () => {
    const il = useCountries().value.find((item) => item.value === "IL");
    expect(il).toMatchObject({ value: "IL", label: "Israel" });
    const flag = mount(il!.icon as Component);
    expect(flag.element.tagName.toLowerCase()).toBe("svg");
    expect(flag.element.innerHTML).toContain("<path");
  });

  it("translates the names to the given locale", () => {
    const il = useCountries({ locale: "he" }).value.find(
      (item) => item.value === "IL",
    );
    expect(il?.label).toBe("ישראל");
  });

  it("puts iconClass on the flag instead of the default size", () => {
    const il = useCountries({ iconClass: "size-5" }).value.find(
      (item) => item.value === "IL",
    );
    const flag = mount(il!.icon as Component);
    expect(flag.classes()).toContain("size-5");
    expect(flag.attributes("width")).toBe("1em");
  });
});
