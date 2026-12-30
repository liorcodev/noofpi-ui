import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { h, nextTick, ref } from "vue";
import { NConfigProvider, NFormField } from "../src";
import { NPhoneInput } from "../src/countries";
import { countries } from "../src/internal/countries";
import { DIAL_CODES } from "../src/internal/dial-codes";

// A parent that keeps both models, like `v-model` and `v-model:country`
function setup(props: Record<string, unknown> = {}) {
  const value = ref<string | null>((props.modelValue as string) ?? null);
  const country = ref<string>((props.country as string) ?? "US");
  const wrapper = mount(
    () =>
      h(NPhoneInput, {
        ...props,
        modelValue: value.value,
        "onUpdate:modelValue": (next: string | null) => (value.value = next),
        country: country.value,
        "onUpdate:country": (next: string) => (country.value = next),
      }),
    { attachTo: document.body },
  );
  const input = () => wrapper.get<HTMLInputElement>("input.n-input").element;
  const type = async (text: string) => {
    await wrapper.get("input.n-input").setValue(text);
    await nextTick();
  };
  const dial = () => wrapper.get(".n-input-prepend").text();
  return { wrapper, value, country, input, type, dial };
}

describe("NPhoneInput", () => {
  it("adds the dial code to the typed number, without its leading zero", async () => {
    const { value, type, input, dial } = setup({ country: "IL" });
    expect(value.value).toBeNull();
    expect(dial()).toBe("+972");

    await type("050-123 (4567)");
    expect(value.value).toBe("+972501234567");
    expect(input().value).toBe("050-123 (4567)");

    await type("");
    expect(value.value).toBeNull();
  });

  it("keeps the leading zero where it is part of the number", async () => {
    const { value, type } = setup({ country: "IT" });
    await type("06 1234");
    expect(value.value).toBe("+39061234");
  });

  it("drops characters a number can't have", async () => {
    const { value, type, input } = setup();
    await type("12a");
    expect(input().value).toBe("12");
    await type("12b");
    expect(input().value).toBe("12");
    await type("1+2");
    expect(input().value).toBe("12");
    expect(value.value).toBe("+112");
  });

  it("picks the country of a typed `+` or `00` prefix", async () => {
    const { value, country, type, input } = setup();
    await type("+9");
    expect(value.value).toBeNull();
    await type("+972");
    expect(country.value).toBe("IL");
    expect(input().value).toBe("");

    await type("00 44 20 7946");
    expect(country.value).toBe("GB");
    expect(input().value).toBe("20 7946");
    expect(value.value).toBe("+44207946");
  });

  it("keeps a country that shares the typed code", async () => {
    const { country, type } = setup({ country: "CA" });
    await type("+1 416");
    expect(country.value).toBe("CA");
  });

  it("limits the value to 15 digits", async () => {
    const { value, type, input } = setup({ country: "IL" });
    await type("1234567890123456");
    expect(value.value).toBe("+972123456789012");
    expect(input().value).toBe("123456789012");
  });

  it("gives `null` for a typed code that isn't allowed", async () => {
    const { value, country, type } = setup({
      country: "IL",
      countries: ["IL", "FR"],
    });
    await type("+44 20");
    expect(value.value).toBeNull();
    expect(country.value).toBe("IL");
  });

  it("uses the first allowed country instead of one that isn't", async () => {
    const { country, dial } = setup({ countries: ["fr", "IL"] });
    await nextTick();
    expect(country.value).toBe("FR");
    expect(dial()).toBe("+33");
  });

  it("splits an outside value, and shows one it can't split as it is", async () => {
    const { value, country, input } = setup({ modelValue: "+972501234567" });
    await nextTick();
    expect(country.value).toBe("IL");
    expect(input().value).toBe("501234567");

    value.value = "0501234567";
    await nextTick();
    expect(input().value).toBe("0501234567");
    value.value = "+999 1";
    await nextTick();
    expect(input().value).toBe("+999 1");
    expect(value.value).toBe("+999 1");
  });

  it("updates the value when the country changes, from the list or from outside", async () => {
    const { wrapper, value, country, type } = setup();
    await type("2125550000");
    country.value = "IL";
    await nextTick();
    expect(value.value).toBe("+9722125550000");

    await wrapper.get(".n-select-trigger").trigger("click");
    const france = Array.from(
      document.querySelectorAll<HTMLElement>(".n-select-option"),
    ).find((option) => option.textContent?.includes("France"))!;
    expect(france.textContent).toContain("+33");
    france.click();
    await nextTick();
    expect(country.value).toBe("FR");
    expect(value.value).toBe("+332125550000");
    wrapper.unmount();
  });

  it("gives the field's label, id and error to the number field", () => {
    const wrapper = mount(NFormField, {
      props: { label: "Mobile", error: "Required" },
      slots: { default: () => h(NPhoneInput, { name: "phone" }) },
    });
    const input = wrapper.get("input.n-input");
    expect(input.attributes("id")).toBe(wrapper.get("label").attributes("for"));
    expect(input.attributes("aria-invalid")).toBe("true");
    expect(input.attributes("aria-describedby")).toBeTruthy();
    expect(input.attributes("aria-label")).toBeUndefined();
    const select = wrapper.get(".n-select-trigger");
    expect(select.attributes("id")).toBeUndefined();
    expect(select.attributes("aria-label")).toBe("Country");
    expect(wrapper.get('input[type="hidden"]').attributes("name")).toBe(
      "phone",
    );
  });

  it("puts `class` on the wrapper, and `readonly` also disables the dropdown", () => {
    const wrapper = mount(NConfigProvider, {
      props: { size: "lg" },
      slots: {
        default: () => h(NPhoneInput, { class: "own", readonly: true }),
      },
    });
    const root = wrapper.get(".n-phone-input");
    expect(root.classes()).toContain("own");
    expect(root.attributes("dir")).toBe("ltr");
    expect(root.attributes("data-size")).toBe("lg");
    const input = wrapper.get("input.n-input");
    expect(input.attributes("aria-label")).toBe("Phone number");
    expect(input.attributes("readonly")).toBeDefined();
    expect(
      wrapper.get(".n-select-trigger").attributes("disabled"),
    ).toBeDefined();
  });

  it("has a dial code for every country except the territories without one", () => {
    expect(
      Object.keys(countries.getNames("en"))
        .filter((code) => !DIAL_CODES[code])
        .sort(),
    ).toEqual(["AQ", "BV", "GS", "HM", "TF", "UM"]);
  });
});
