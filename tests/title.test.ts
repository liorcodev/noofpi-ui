import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NTitle } from "../src";

describe("NTitle", () => {
  it("renders icon, title and description with defaults", () => {
    const wrapper = mount(NTitle, {
      props: {
        title: "Notes",
        description: "Visible to admins only.",
        icon: "i-lucide-notebook-pen",
      },
    });
    expect(wrapper.element.tagName).toBe("DIV");
    expect(wrapper.attributes("data-size")).toBe("md");
    expect(wrapper.attributes("data-color")).toBe("primary");
    expect(wrapper.get(".n-title-heading").element.tagName).toBe("H3");
    expect(wrapper.get(".n-title-heading").text()).toBe("Notes");
    expect(wrapper.get(".n-title-description").text()).toBe(
      "Visible to admins only.",
    );
    expect(wrapper.get(".n-title-icon span").classes()).toContain(
      "i-lucide-notebook-pen",
    );
  });

  it("omits empty parts and supports heading level, color and size", () => {
    const wrapper = mount(NTitle, {
      props: { title: "Roles", headingAs: "h2", color: "info", size: "lg" },
    });
    expect(wrapper.get(".n-title-heading").element.tagName).toBe("H2");
    expect(wrapper.attributes("data-color")).toBe("info");
    expect(wrapper.attributes("data-size")).toBe("lg");
    expect(wrapper.find(".n-title-icon").exists()).toBe(false);
    expect(wrapper.find(".n-title-description").exists()).toBe(false);
  });

  it("overrides only the heading font size", async () => {
    const wrapper = mount(NTitle, {
      props: { title: "Notes", description: "Details", icon: "i-lucide-user" },
    });
    const style = () => wrapper.attributes("style") ?? "";
    expect(style()).not.toContain("--n-title-heading-fs");
    await wrapper.setProps({ headingSize: "1.5rem" });
    expect(style()).toContain("--n-title-heading-fs: 1.5rem");
    await wrapper.setProps({ headingSize: undefined });
    expect(style()).not.toContain("--n-title-heading-fs");
  });

  it("overrides only the description font size", async () => {
    const wrapper = mount(NTitle, {
      props: { title: "Notes", description: "Details" },
    });
    const style = () => wrapper.attributes("style") ?? "";
    await wrapper.setProps({ descriptionSize: "1rem" });
    expect(style()).toContain("--n-title-description-fs: 1rem");
    expect(style()).not.toContain("--n-title-heading-fs");
  });

  it("puts the icon in a tile for every variant but plain", () => {
    const variant = (value?: "soft" | "solid" | "outline") =>
      mount(NTitle, {
        props: { title: "x", icon: "i-lucide-user", variant: value },
      }).attributes("data-variant");
    expect(variant()).toBe("plain");
    expect(variant("soft")).toBe("soft");
    expect(variant("solid")).toBe("solid");
    expect(variant("outline")).toBe("outline");
  });

  it("sets the tile size with `tileSize`", () => {
    const tile = (tileSize?: "md" | "lg") =>
      mount(NTitle, {
        props: { title: "x", icon: "i-lucide-user", variant: "soft", tileSize },
      }).attributes("data-tile");
    expect(tile()).toBe("md");
    expect(tile("lg")).toBe("lg");
  });

  it("prefers slots over props", () => {
    const wrapper = mount(NTitle, {
      props: { title: "x", description: "y", icon: "i-lucide-user" },
      slots: {
        default: "Custom",
        description: "Details",
        icon: "<b>I</b>",
      },
    });
    expect(wrapper.get(".n-title-heading").text()).toBe("Custom");
    expect(wrapper.get(".n-title-description").text()).toBe("Details");
    expect(wrapper.find(".n-title-icon").exists()).toBe(false);
    expect(wrapper.find("b").exists()).toBe(true);
  });
});
