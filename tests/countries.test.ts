import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import type { Component } from "vue";
import { useCountries } from "../src/countries";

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
