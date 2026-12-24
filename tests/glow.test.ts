import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NGlow } from "../src";

const mountGlow = (props = {}) =>
  mount(NGlow, { props, slots: { default: "<img alt='me'>" } });

describe("NGlow", () => {
  it("wraps its content and shows only the glow by default", () => {
    const wrapper = mountGlow();
    expect(wrapper.find(".n-glow-content img").exists()).toBe(true);
    expect(wrapper.get(".n-glow-layer").attributes("aria-hidden")).toBe("true");
    expect(wrapper.find(".n-glow-halo").exists()).toBe(true);
    for (const part of ["frost", "ring", "sparkles", "shine"])
      expect(wrapper.find(`.n-glow-${part}`).exists()).toBe(false);
    expect(wrapper.attributes("style")).toContain(
      "--n-glow-color: var(--ui-primary-500)",
    );
  });

  it("can switch between content-sized and block layout", async () => {
    const wrapper = mountGlow();
    expect(wrapper.attributes("data-block")).toBeUndefined();
    await wrapper.setProps({ block: true });
    expect(wrapper.attributes("data-block")).toBe("");
    await wrapper.setProps({ block: false });
    expect(wrapper.attributes("data-block")).toBeUndefined();
  });

  it("keeps the sparkles of a block glow within its width, outside its height", () => {
    const sparks = mountGlow({
      block: true,
      effects: ["sparkles"],
      sparkleCount: 40,
    }).findAll(".n-glow-spark");
    expect(sparks).toHaveLength(40);
    for (const spark of sparks) {
      const { left, top } = (spark.element as HTMLElement).style;
      expect(parseFloat(left)).toBeGreaterThanOrEqual(5);
      expect(parseFloat(left)).toBeLessThanOrEqual(95);
      expect(Math.abs(parseFloat(top) - 50)).toBeGreaterThanOrEqual(54);
    }
  });

  it("renders only the requested effects", () => {
    const wrapper = mountGlow({
      effects: ["blur", "ring", "sparkles", "shine"],
      ringStyle: "conic",
      sparkleCount: 5,
      sparkleShape: "star",
    });
    expect(wrapper.find(".n-glow-halo").exists()).toBe(false);
    expect(wrapper.find(".n-glow-frost").exists()).toBe(true);
    expect(wrapper.get(".n-glow-ring").attributes("data-ring")).toBe("conic");
    expect(wrapper.get(".n-glow-sparkles").attributes("data-spark")).toBe(
      "star",
    );
    expect(wrapper.findAll(".n-glow-spark")).toHaveLength(5);
    expect(wrapper.find(".n-glow-content .n-glow-shine").exists()).toBe(true);
  });

  it("renders gradient, aurora, orbit, particles and spotlight", async () => {
    const wrapper = mountGlow({
      effects: ["gradient", "aurora", "orbit", "particles", "spotlight"],
      colors: ["success", "#123456"],
      particleCount: 4,
    });
    expect(wrapper.find(".n-glow-gradient").exists()).toBe(true);
    expect(wrapper.findAll(".n-glow-cloud")).toHaveLength(3);
    expect(wrapper.find(".n-glow-orbit").exists()).toBe(true);
    expect(wrapper.findAll(".n-glow-particle")).toHaveLength(4);
    expect(wrapper.attributes("style")).toContain(
      "--n-glow-conic: var(--ui-success-500), #123456, var(--ui-success-500)",
    );

    await wrapper.trigger("pointermove", { clientX: 0, clientY: 0 });
    expect(wrapper.find(".n-glow-content .n-glow-spotlight").exists()).toBe(
      true,
    );
  });

  it("sets the ring and orbit distances and the ring thickness", () => {
    const wrapper = mountGlow({ ringGap: 10, ringWidth: 5, orbitGap: 14 });
    const style = wrapper.attributes("style");
    expect(style).toContain("--n-glow-ring-gap: 10px");
    expect(style).toContain("--n-glow-ring-width: 5px");
    expect(style).toContain("--n-glow-orbit-gap: 14px");
    expect(mountGlow().attributes("style")).not.toContain("ring-width");
  });

  it("places the same sparkles for the same seed", () => {
    const props = { effects: ["sparkles"], sparkleCount: 6, seed: 4 };
    const first = mountGlow(props).get(".n-glow-sparkles").html();
    expect(mountGlow(props).get(".n-glow-sparkles").html()).toBe(first);
    expect(
      mountGlow({ ...props, seed: 5 })
        .get(".n-glow-sparkles")
        .html(),
    ).not.toBe(first);
  });

  it("takes a color name or a CSS color, the shape, and can stand still", () => {
    const wrapper = mountGlow({
      color: "#ff0066",
      shape: "rounded",
      animate: false,
    });
    expect(wrapper.attributes("style")).toContain("--n-glow-color: #ff0066");
    expect(wrapper.attributes("data-shape")).toBe("rounded");
    expect(wrapper.attributes("data-animate")).toBeUndefined();
  });
});
