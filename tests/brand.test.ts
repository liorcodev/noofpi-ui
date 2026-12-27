import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { defineComponent } from "vue";
import { NBrand } from "../src";
import type { BrandChars } from "../src/types";

function colored(text: string, chars: BrandChars | BrandChars[]) {
  const wrapper = mount(NBrand, { props: { text, chars } });
  expect(wrapper.get(".n-brand-text").element.textContent).toBe(text);
  return wrapper
    .findAll(".n-brand-chars")
    .map((span) => [span.element.textContent, span.attributes("data-color")]);
}

describe("NBrand", () => {
  it("colors a range counted like slice", () => {
    expect(colored("ACME", { from: 1, to: 3 })).toEqual([["CM", "primary"]]);
    expect(colored("ACME", { from: -3 })).toEqual([["CME", "primary"]]);
    expect(colored("🚀ab", { from: 1, to: 2 })).toEqual([["a", "primary"]]);
  });

  it("colors every match, and the first range wins an overlap", () => {
    expect(colored("noon moon", { match: "oo", color: "info" })).toEqual([
      ["oo", "info"],
      ["oo", "info"],
    ]);
    expect(
      colored("ACME", [
        { match: "CM", color: "error" },
        { from: 0, color: "success" },
      ]),
    ).toEqual([
      ["A", "success"],
      ["CM", "error"],
      ["E", "success"],
    ]);
  });

  it("renders a div, an anchor or the given link component", () => {
    expect(mount(NBrand).element.tagName).toBe("DIV");

    const anchor = mount(NBrand, { props: { to: "/home" } });
    expect(anchor.element.tagName).toBe("A");
    expect(anchor.attributes("href")).toBe("/home");

    const Link = defineComponent({
      props: ["to"],
      template: "<a><slot /></a>",
    });
    const linked = mount(NBrand, { props: { as: Link, to: "/home" } });
    expect(linked.getComponent(Link).props("to")).toBe("/home");
  });

  it("sets the logo height from logoSize", () => {
    const wrapper = mount(NBrand, { props: { logoSize: "4rem" } });
    const { style } = wrapper.element as HTMLElement;
    expect(style.getPropertyValue("--n-brand-logo")).toBe("4rem");
  });

  it("renders the logos, and lets slots replace them and the text", () => {
    const wrapper = mount(NBrand, {
      props: { logo: "/l.svg", logoDark: "/d.svg", alt: "Acme" },
    });
    expect(
      wrapper
        .findAll("img")
        .map((img) => [img.attributes("src"), img.attributes("data-mode")]),
    ).toEqual([
      ["/l.svg", "light"],
      ["/d.svg", "dark"],
    ]);
    expect(wrapper.find(".n-brand-text").exists()).toBe(false);

    const slotted = mount(NBrand, {
      props: { logo: "/l.svg", text: "Acme", chars: { from: 0 } },
      slots: { logo: "<svg />", default: "Custom" },
    });
    expect(slotted.find("img").exists()).toBe(false);
    expect(slotted.get(".n-brand-text").text()).toBe("Custom");
    expect(slotted.find(".n-brand-chars").exists()).toBe(false);
  });
});
