import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick, ref } from "vue";
import { NLightbox } from "../src";
import type { LightboxItem } from "../src";

const photos: LightboxItem[] = [
  { src: "a.png", alt: "A", title: "First", description: "One" },
  { src: "b.png", alt: "B" },
  { src: "c.png", alt: "C" },
];

const unmount: (() => void)[] = [];
afterEach(() => {
  unmount.splice(0).forEach((done) => done());
  document.body.innerHTML = "";
});

async function setup(props: Record<string, unknown> = {}) {
  const open = ref(true);
  const index = ref(0);
  const wrapper = mount(
    () =>
      h(NLightbox, {
        items: photos,
        to: false,
        ...props,
        open: open.value,
        "onUpdate:open": (value: boolean) => (open.value = value),
        index: index.value,
        "onUpdate:index": (value: number) => (index.value = value),
      }),
    { attachTo: document.body },
  );
  unmount.push(() => wrapper.unmount());
  await nextTick();
  await nextTick();
  const viewer = () => wrapper.get(".n-lightbox");
  const key = async (name: string) => {
    await viewer().trigger("keydown", { key: name });
  };
  const load = () => wrapper.get(".n-lightbox-image").trigger("load");
  const transform = () =>
    wrapper.get<HTMLElement>(".n-lightbox-image").element.style.transform;
  return { wrapper, open, index, viewer, key, load, transform };
}

describe("NLightbox", () => {
  it("doesn't open without items", async () => {
    const { wrapper } = await setup({ items: [] });
    expect(wrapper.find(".n-lightbox").exists()).toBe(false);
  });

  it("shows the image with its counter and caption, focused and with the page locked", async () => {
    const { wrapper, viewer } = await setup();
    expect(wrapper.get('[role="dialog"]').attributes("aria-label")).toBe(
      "Image viewer",
    );
    expect(wrapper.get(".n-lightbox-image").attributes("alt")).toBe("A");
    expect(wrapper.get(".n-lightbox-counter").text()).toBe("1 of 3");
    expect(wrapper.get(".n-lightbox-caption").text()).toContain("First");
    expect(document.activeElement).toBe(viewer().element);
    expect(document.documentElement.style.overflow).toBe("hidden");
  });

  it("hides the counter and arrows for a single image", async () => {
    const { wrapper } = await setup({ items: photos.slice(0, 1) });
    expect(wrapper.find(".n-lightbox-counter").exists()).toBe(false);
    expect(wrapper.find(".n-lightbox-next").exists()).toBe(false);
  });

  it("moves with the arrows, `Home` and `End`, and stops at the ends without `loop`", async () => {
    const { wrapper, index, key } = await setup();
    expect(
      wrapper.get(".n-lightbox-prev").attributes("disabled"),
    ).toBeDefined();
    await key("ArrowLeft");
    expect(index.value).toBe(0);
    await key("ArrowRight");
    expect(index.value).toBe(1);
    await key("End");
    await key("ArrowRight");
    expect(index.value).toBe(2);
    await key("Home");
    expect(index.value).toBe(0);
    await wrapper.get(".n-lightbox-next").trigger("click");
    expect(index.value).toBe(1);
  });

  it("wraps around with `loop`", async () => {
    const { index, key } = await setup({ loop: true });
    await key("ArrowLeft");
    expect(index.value).toBe(2);
    await key("ArrowRight");
    expect(index.value).toBe(0);
  });

  it("zooms with the keys, the buttons and a click, and resets on another image", async () => {
    const { wrapper, index, key, load, transform } = await setup();
    await load();
    await key("+");
    expect(transform()).toContain("scale(1.5)");
    await wrapper.get(".n-lightbox-zoom-in").trigger("click");
    expect(transform()).toContain("scale(2.25)");
    await wrapper.get(".n-lightbox-zoom-out").trigger("click");
    expect(transform()).toContain("scale(1.5)");
    await key("0");
    expect(transform()).toContain("scale(1)");

    await wrapper.get(".n-lightbox-image").trigger("click");
    expect(transform()).toContain("scale(2)");
    // Zoomed, the arrows pan instead of changing the image
    await key("ArrowRight");
    expect(index.value).toBe(0);
    index.value = 1;
    await nextTick();
    expect(transform()).toContain("scale(1)");
  });

  it("stops at `maxZoom`, and doesn't zoom without `zoom`", async () => {
    const first = await setup({ maxZoom: 2 });
    await first.load();
    await first.key("+");
    await first.key("+");
    expect(first.transform()).toContain("scale(2)");
    unmount.splice(0).forEach((done) => done());

    const second = await setup({ zoom: false });
    await second.load();
    await second.key("+");
    await second.wrapper.get(".n-lightbox-image").trigger("click");
    expect(second.transform()).toContain("scale(1)");
    expect(second.wrapper.find(".n-lightbox-zoom-in").exists()).toBe(false);
  });

  it("changes the image on a swipe", async () => {
    const { wrapper, index } = await setup();
    const stage = wrapper.get(".n-lightbox-stage");
    const swipe = async (from: number, to: number) => {
      await stage.trigger("pointerdown", { pointerId: 1, clientX: from });
      await stage.trigger("pointermove", { pointerId: 1, clientX: to });
      await stage.trigger("pointerup", { pointerId: 1, clientX: to });
    };
    await swipe(200, 100);
    expect(index.value).toBe(1);
    await swipe(100, 200);
    expect(index.value).toBe(0);
  });

  it("closes with `Escape`, the close button and a click outside the image", async () => {
    const { wrapper, open, key } = await setup();
    await wrapper.get(".n-lightbox-image").trigger("click");
    await wrapper.get(".n-lightbox-caption").trigger("click");
    expect(open.value).toBe(true);

    await key("Escape");
    expect(open.value).toBe(false);
    open.value = true;
    await nextTick();
    await wrapper.get(".n-lightbox-stage").trigger("click");
    expect(open.value).toBe(false);
    open.value = true;
    await nextTick();
    await wrapper.get(".n-lightbox-close").trigger("click");
    expect(open.value).toBe(false);
  });

  it("only closes with the close button when not `dismissible`", async () => {
    const { wrapper, open, key } = await setup({ dismissible: false });
    await key("Escape");
    await wrapper.get(".n-lightbox-stage").trigger("click");
    expect(open.value).toBe(true);
  });

  it("shows a spinner, then the error of an image that fails", async () => {
    const { wrapper } = await setup();
    expect(wrapper.find(".n-lightbox-spinner").exists()).toBe(true);
    await wrapper.get(".n-lightbox-image").trigger("error");
    expect(wrapper.find(".n-lightbox-spinner").exists()).toBe(false);
    expect(wrapper.get(".n-lightbox-error").text()).toBe(
      "Image failed to load",
    );
  });
});
