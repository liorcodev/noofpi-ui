import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NScrollToTop } from "../src";

const scrollTo = vi.fn();

const scrollTo_ = async (y: number) => {
  Object.defineProperty(window, "scrollY", { value: y, configurable: true });
  window.dispatchEvent(new Event("scroll"));
  await Promise.resolve();
};

describe("NScrollToTop", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    scrollTo.mockReset();
  });

  it("shows past the threshold and scrolls to the top on click", async () => {
    window.scrollTo = scrollTo;
    await scrollTo_(0);
    const wrapper = mount(NScrollToTop, {
      props: { threshold: 100 },
      attrs: { color: "neutral" },
      global: { stubs: { transition: false } },
    });
    expect(wrapper.find("button").exists()).toBe(false);

    await scrollTo_(300);
    const button = wrapper.get("button");
    expect(button.attributes("aria-label")).toBe("Scroll to top");
    expect(button.attributes("data-color")).toBe("neutral");

    await button.trigger("click");
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

    await scrollTo_(0);
    wrapper.unmount();
  });

  it("follows a large inner scroller and ignores small ones", async () => {
    const make = (width: number, height: number) => {
      const el = document.createElement("div");
      for (const [key, value] of Object.entries({
        clientWidth: width,
        clientHeight: height,
        scrollHeight: 5000,
      }))
        Object.defineProperty(el, key, { value });
      el.scrollTo = vi.fn() as unknown as typeof el.scrollTo;
      document.body.append(el);
      return el;
    };
    const page = make(window.innerWidth, window.innerHeight);
    const small = make(100, 100);
    await scrollTo_(0);
    const wrapper = mount(NScrollToTop, {
      props: { threshold: 100 },
      global: { stubs: { transition: false } },
    });

    small.scrollTop = 300;
    small.dispatchEvent(new Event("scroll"));
    await Promise.resolve();
    expect(wrapper.find("button").exists()).toBe(false);

    page.scrollTop = 300;
    page.dispatchEvent(new Event("scroll"));
    await Promise.resolve();
    await wrapper.get("button").trigger("click");
    expect(page.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: "smooth" });

    wrapper.unmount();
    page.remove();
    small.remove();
  });
});
