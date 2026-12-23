import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NToaster, toast, useToast } from "../src";

describe("useToast", () => {
  afterEach(() => useToast().clear());

  it("shares the imported toast object", () => {
    expect(useToast()).toBe(toast);
  });

  it("adds, updates and removes toasts, calling onClose once", () => {
    const { toasts, add, update, remove } = useToast();
    const onClose = vi.fn();
    const { id } = add({ title: "Saved", onClose });
    expect(toasts.value.map((t) => t.title)).toEqual(["Saved"]);

    update(id, { title: "Done" });
    expect(toasts.value[0]!.title).toBe("Done");

    remove(id);
    remove(id);
    expect(toasts.value).toEqual([]);
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("has color shortcuts that take a message or an error as the description", () => {
    const { toasts, error, success } = useToast();
    error("Upload failed", new Error("Too large"));
    error("Plain", "text");
    error("Caught", { status: 500 });
    success("Saved", undefined, { duration: 0, description: "All good" });

    expect(
      toasts.value.map((t) => [t.title, t.description, t.color, t.duration]),
    ).toEqual([
      ["Upload failed", "Too large", "error", undefined],
      ["Plain", "text", "error", undefined],
      ["Caught", undefined, "error", undefined],
      ["Saved", "All good", "success", 0],
    ]);
  });

  it("updates in place when the id is reused, and clear removes all", () => {
    const { toasts, add, clear } = useToast();
    const onClose = vi.fn();
    add({ id: "a", title: "One", onClose });
    add({ id: "a", title: "Two", onClose });
    add({ title: "Three" });
    expect(toasts.value.map((t) => t.title)).toEqual(["Two", "Three"]);

    clear();
    expect(toasts.value).toEqual([]);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe("NToaster", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    useToast().clear();
    vi.useRealTimers();
  });

  it("renders toasts in the chosen position with their color", async () => {
    const wrapper = mount(NToaster, { props: { position: "top-center" } });
    useToast().add({ title: "Oops", description: "Try again", color: "error" });
    await wrapper.vm.$nextTick();

    expect(wrapper.attributes("data-position")).toBe("top-center");
    const toast = wrapper.get(".n-toast");
    expect(toast.attributes("data-color")).toBe("error");
    expect(toast.attributes("role")).toBe("alert");
    expect(toast.text()).toContain("Oops");
    expect(toast.text()).toContain("Try again");
    wrapper.unmount();
  });

  it("closes with the close button and runs an action's handler", async () => {
    const wrapper = mount(NToaster);
    const onClick = vi.fn();
    const onClose = vi.fn();
    useToast().add({
      title: "Hi",
      actions: [{ label: "Undo", onClick }],
      onClose,
    });
    await wrapper.vm.$nextTick();

    const buttons = wrapper.findAll("button");
    await buttons[0]!.trigger("click");
    expect(onClick).toHaveBeenCalledTimes(1);

    await wrapper.get(".n-toast-close").trigger("click");
    expect(useToast().toasts.value).toEqual([]);
    expect(onClose).toHaveBeenCalledTimes(1);
    wrapper.unmount();
  });

  it("names the close button with `closeLabel`", async () => {
    const wrapper = mount(NToaster);
    useToast().add({ title: "A" });
    useToast().add({ title: "B", closeLabel: "Schließen" });
    await wrapper.vm.$nextTick();

    const labels = wrapper
      .findAll(".n-toast-close")
      .map((button) => button.attributes("aria-label"));
    expect(labels).toEqual(["Close", "Schließen"]);
    wrapper.unmount();
  });

  it("closes after its duration, but not while hovered or with duration 0", async () => {
    const wrapper = mount(NToaster, { props: { duration: 1000 } });
    const { add, toasts } = useToast();
    add({ title: "Timed" });
    add({ title: "Sticky", duration: 0 });
    await wrapper.vm.$nextTick();

    await wrapper.findAll(".n-toast")[0]!.trigger("mouseenter");
    vi.advanceTimersByTime(5000);
    expect(toasts.value).toHaveLength(2);

    await wrapper.findAll(".n-toast")[0]!.trigger("mouseleave");
    vi.advanceTimersByTime(1000);
    expect(toasts.value.map((t) => t.title)).toEqual(["Sticky"]);
    wrapper.unmount();
  });

  it.each([
    ["bottom-right", "bottom", "0px"],
    ["top-right", "top", "60px"],
  ] as const)(
    "keeps a leaving toast where it was at %s",
    async (position, side, offset) => {
      const wrapper = mount(NToaster, { props: { position } });
      const { add, remove } = useToast();
      add({ title: "1" });
      const last = add({ title: "2" });
      await wrapper.vm.$nextTick();

      // happy-dom has no layout: two 50px toasts with a 10px gap
      const layout = (el: Element, offsetTop: number, offsetHeight: number) =>
        Object.defineProperties(el, {
          offsetTop: { value: offsetTop, configurable: true },
          offsetHeight: { value: offsetHeight, configurable: true },
        });
      const [first, second] = wrapper.findAll(".n-toast").map((t) => t.element);
      layout(wrapper.get(".n-toaster-list").element, 0, 110);
      layout(first!, 0, 50);
      layout(second!, 60, 50);

      remove(last.id);
      await wrapper.vm.$nextTick();
      expect((second as HTMLElement).style[side]).toBe(offset);
      wrapper.unmount();
    },
  );

  it("takes the toaster's `variant`, unless the toast has its own", async () => {
    const wrapper = mount(NToaster, { props: { variant: "outline" } });
    const { add } = useToast();
    add({ title: "1" });
    add({ title: "2", variant: "solid" });
    add({ title: "3", variant: undefined });
    await wrapper.vm.$nextTick();

    const variants = wrapper
      .findAll(".n-toast")
      .map((item) => item.attributes("data-variant"));
    expect(variants).toEqual(["outline", "solid", "outline"]);
    wrapper.unmount();
  });

  it("shows at most `max` toasts", async () => {
    const wrapper = mount(NToaster, { props: { max: 2 } });
    const { add } = useToast();
    for (const title of ["1", "2", "3"]) add({ title });
    await wrapper.vm.$nextTick();
    expect(wrapper.findAll(".n-toast")).toHaveLength(2);
    wrapper.unmount();
  });
});
