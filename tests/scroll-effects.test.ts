import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  NParallax,
  NScrollBackground,
  NScrollReveal,
  NScrollStack,
  NScrollSteps,
} from "../src";

type Observed = {
  callback: IntersectionObserverCallback;
  options?: IntersectionObserverInit;
  targets: Element[];
};
let observers: Observed[] = [];

const intersect = (
  observer: Observed,
  target: Element,
  isIntersecting = true,
) =>
  observer.callback(
    [{ target, isIntersecting } as IntersectionObserverEntry],
    {} as IntersectionObserver,
  );

beforeEach(() => {
  observers = [];
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      entry: Observed;
      constructor(
        callback: IntersectionObserverCallback,
        options?: IntersectionObserverInit,
      ) {
        this.entry = { callback, options, targets: [] };
        observers.push(this.entry);
      }
      observe(target: Element) {
        this.entry.targets.push(target);
      }
      disconnect() {
        this.entry.targets = [];
      }
    },
  );
  vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
    cb(0);
    return 1;
  });
  vi.stubGlobal("cancelAnimationFrame", () => {});
});

afterEach(() => vi.unstubAllGlobals());

describe("NScrollReveal", () => {
  it("is hidden until it is in view, then revealed", async () => {
    const wrapper = mount(NScrollReveal, {
      props: { effect: "fade", delay: 100, duration: 300 },
      slots: { default: "<p>Hi</p>" },
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-effect")).toBe("fade");
    expect(wrapper.attributes("data-ready")).toBeDefined();
    expect(wrapper.attributes("data-visible")).toBeUndefined();
    expect(wrapper.attributes("style")).toContain(
      "--n-scroll-reveal-delay: 100ms",
    );
    expect(wrapper.attributes("style")).toContain(
      "--n-scroll-reveal-duration: 300ms",
    );

    intersect(observers[0]!, wrapper.element);
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-visible")).toBeDefined();
    expect(wrapper.emitted("reveal")).toEqual([[true]]);
    expect(observers[0]!.targets).toHaveLength(0);
  });

  it("hides again when `once` is off", async () => {
    const wrapper = mount(NScrollReveal, { props: { once: false } });
    intersect(observers[0]!, wrapper.element);
    intersect(observers[0]!, wrapper.element, false);
    await wrapper.vm.$nextTick();
    expect(wrapper.attributes("data-visible")).toBeUndefined();
    expect(wrapper.emitted("reveal")).toEqual([[true], [false]]);
  });

  it("numbers the children for the stagger", () => {
    const wrapper = mount(NScrollReveal, {
      props: { stagger: 80 },
      slots: { default: "<i></i><i></i><i></i>" },
    });
    expect(wrapper.attributes("data-stagger")).toBeDefined();
    const indexes = wrapper
      .findAll("i")
      .map((child) =>
        child.element.style.getPropertyValue("--n-scroll-reveal-i"),
      );
    expect(indexes).toEqual(["0", "1", "2"]);
  });

  it("does not hide anything when there is no IntersectionObserver", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const wrapper = mount(NScrollReveal);
    expect(wrapper.attributes("data-ready")).toBeUndefined();
  });
});

describe("NScrollStack", () => {
  it("indexes its cards and sets the stacking tokens", () => {
    const wrapper = mount(NScrollStack, {
      props: { top: 100, offset: 20, scale: 0.1 },
      slots: { default: "<div>A</div><div>B</div>" },
    });
    expect(wrapper.attributes("style")).toContain(
      "--n-scroll-stack-top: 100px",
    );
    expect(wrapper.attributes("style")).toContain(
      "--n-scroll-stack-offset: 20px",
    );
    expect(wrapper.attributes("style")).toContain(
      "--n-scroll-stack-scale: 0.1",
    );
    const cards = wrapper.findAll<HTMLElement>(".n-scroll-stack > div");
    expect(
      cards.map((c) => c.element.style.getPropertyValue("--n-scroll-stack-i")),
    ).toEqual(["0", "1"]);
    expect(
      cards[0]!.element.style.getPropertyValue("--n-scroll-stack-depth"),
    ).not.toBe("");
  });

  it("counts a card that arrived over the one before it", () => {
    const wrapper = mount(NScrollStack, {
      props: { top: 0, offset: 0 },
      slots: { default: "<div>A</div><div>B</div>" },
    });
    const [first, second] = wrapper.findAll<HTMLElement>(
      ".n-scroll-stack > div",
    );
    Object.defineProperty(first!.element, "offsetHeight", { value: 200 });
    second!.element.getBoundingClientRect = () => ({ top: 100 }) as DOMRect;
    window.dispatchEvent(new Event("scroll"));
    // Not tracked while off-screen: the observer reports it as in view first
    intersect(observers[0]!, wrapper.element);
    window.dispatchEvent(new Event("scroll"));
    expect(
      first!.element.style.getPropertyValue("--n-scroll-stack-depth"),
    ).toBe("0.500");
  });
});

describe("NScrollBackground", () => {
  it("renders the image behind the content and the tokens", () => {
    const wrapper = mount(NScrollBackground, {
      props: { src: "/bg.jpg", overlay: 0.6, blur: 4, effect: "parallax" },
      slots: { default: "<h1>Title</h1>" },
    });
    expect(wrapper.attributes("data-effect")).toBe("parallax");
    expect(wrapper.attributes("style")).toContain("--n-scroll-bg-overlay: 0.6");
    expect(wrapper.attributes("style")).toContain("--n-scroll-bg-blur: 4px");
    expect(wrapper.get(".n-scroll-bg-layer").attributes("aria-hidden")).toBe(
      "true",
    );
    expect(wrapper.get(".n-scroll-bg-media").attributes("style")).toContain(
      "/bg.jpg",
    );
    expect(wrapper.get(".n-scroll-bg-content h1").text()).toBe("Title");
  });

  it("takes any background from the slot", () => {
    const wrapper = mount(NScrollBackground, {
      slots: { background: "<div class='custom'></div>" },
    });
    expect(wrapper.find(".n-scroll-bg-layer .custom").exists()).toBe(true);
    expect(wrapper.find(".n-scroll-bg-media").exists()).toBe(false);
  });

  it("sets how far the section has come in", () => {
    const wrapper = mount(NScrollBackground, { props: { src: "/bg.jpg" } });
    const style = wrapper.element.style;
    expect(style.getPropertyValue("--n-scroll-bg-enter")).not.toBe("");
    expect(style.getPropertyValue("--n-scroll-bg-leave")).not.toBe("");
    expect(style.getPropertyValue("--n-scroll-bg-progress")).not.toBe("");
  });
});

describe("NParallax", () => {
  it("moves an inner layer by the offset from the middle of the viewport", () => {
    vi.stubGlobal("innerHeight", 1000);
    const wrapper = mount(NParallax, {
      props: { speed: 0.5 },
      slots: { default: "<p>Hi</p>" },
      attachTo: document.body,
    });
    wrapper.element.getBoundingClientRect = () =>
      ({ top: 100, height: 200, left: 0, width: 100 }) as DOMRect;
    intersect(observers[0]!, wrapper.element);
    window.dispatchEvent(new Event("scroll"));
    // (500 - (100 + 100)) * 0.5
    expect(wrapper.element.style.getPropertyValue("--n-parallax-offset")).toBe(
      "150.0px",
    );
    expect(wrapper.get(".n-parallax-layer p").text()).toBe("Hi");
    wrapper.unmount();
  });

  it("moves sideways on the x axis as the page scrolls down", () => {
    vi.stubGlobal("innerHeight", 1000);
    const wrapper = mount(NParallax, {
      props: { axis: "x", speed: 0.5 },
      attachTo: document.body,
    });
    expect(wrapper.attributes("data-axis")).toBe("x");
    wrapper.element.getBoundingClientRect = () =>
      ({ top: 100, height: 200, left: 40, width: 100 }) as DOMRect;
    intersect(observers[0]!, wrapper.element);
    window.dispatchEvent(new Event("scroll"));
    expect(wrapper.element.style.getPropertyValue("--n-parallax-offset")).toBe(
      "150.0px",
    );
    wrapper.unmount();
  });
});

describe("NScrollSteps", () => {
  const steps = [
    { title: "One", description: "First", image: "/1.png", alt: "First view" },
    { title: "Two", image: "/2.png" },
  ];

  it("renders the steps and only the active image is exposed", () => {
    const wrapper = mount(NScrollSteps, { props: { steps } });
    expect(wrapper.findAll(".n-scroll-steps-step")).toHaveLength(2);
    expect(wrapper.get("h3").text()).toBe("One");
    expect(wrapper.attributes("data-side")).toBe("end");
    const images = wrapper.findAll("img");
    expect(images[0]!.attributes("alt")).toBe("First view");
    expect(images[0]!.attributes("data-active")).toBeDefined();
    expect(images[1]!.attributes("aria-hidden")).toBe("true");
  });

  it("activates the step crossing the middle of the viewport", async () => {
    const wrapper = mount(NScrollSteps, { props: { steps } });
    const observer = observers[0]!;
    expect(observer.options?.rootMargin).toBe("-50% 0px -50% 0px");
    intersect(observer, wrapper.findAll(".n-scroll-steps-step")[1]!.element);
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted("update:modelValue")).toEqual([[1]]);
    expect(
      wrapper.findAll(".n-scroll-steps-step")[1]!.attributes("data-active"),
    ).toBeDefined();
    expect(wrapper.findAll("img")[1]!.attributes("data-active")).toBeDefined();
  });

  it("passes the active step to the visual slot", () => {
    const wrapper = mount(NScrollSteps, {
      props: { steps, modelValue: 1 },
      slots: {
        visual: `<template #visual="{ index, step }">{{ index }}:{{ step.title }}</template>`,
      },
    });
    expect(wrapper.get(".n-scroll-steps-pane").text()).toBe("1:Two");
  });
});
