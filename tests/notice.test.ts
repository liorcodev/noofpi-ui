import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import { NNotice } from "../src";

const body = () => document.body;
const dialog = () => body().querySelector<HTMLElement>(".n-dialog");
const closeButton = () =>
  body().querySelector<HTMLButtonElement>(".n-dialog-close");
const actionButtons = () =>
  Array.from(
    body().querySelectorAll<HTMLButtonElement>(".n-notice-actions button"),
  );

async function mountNotice(props = {}) {
  const wrapper = mount(NNotice, {
    props: {
      title: "Account created",
      open: true,
      "onUpdate:open": (open: boolean) => wrapper.setProps({ open }),
      ...props,
    },
    attachTo: body(),
  });
  await nextTick();
  return wrapper;
}

afterEach(() => {
  vi.useRealTimers();
  body().innerHTML = "";
  document.documentElement.removeAttribute("style");
});

describe("NNotice", () => {
  it("has no close button and ignores Escape and outside clicks", async () => {
    const wrapper = await mountNotice();
    expect(closeButton()).toBeNull();

    dialog()!.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    dialog()!.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    dialog()!.click();
    await nextTick();
    expect(wrapper.emitted("update:open")).toBeUndefined();
    wrapper.unmount();
  });

  it("sizes the icon from iconSize", async () => {
    const wrapper = await mountNotice({ iconSize: 48 });
    const notice = body().querySelector<HTMLElement>(".n-notice")!;
    expect(notice.style.getPropertyValue("--n-notice-icon-size")).toBe("48px");
    wrapper.unmount();
  });

  it("emits close only from the close button", async () => {
    const wrapper = await mountNotice({
      close: true,
      actions: [{ label: "Sign in" }],
    });
    actionButtons()[0]!.click();
    await nextTick();
    expect(wrapper.emitted("close")).toBeUndefined();

    await wrapper.setProps({ open: true });
    closeButton()!.click();
    await nextTick();
    expect(wrapper.emitted("close")).toHaveLength(1);
    expect(wrapper.emitted("update:open")?.at(-1)).toEqual([false]);
    wrapper.unmount();
  });

  it("runs only the clicked action, then closes", async () => {
    const signIn = vi.fn();
    const home = vi.fn();
    const wrapper = await mountNotice({
      actions: [
        { label: "Sign in", onClick: signIn },
        { label: "Home", onClick: home },
      ],
    });
    actionButtons()[1]!.click();
    await nextTick();
    expect(home).toHaveBeenCalledOnce();
    expect(signIn).not.toHaveBeenCalled();
    expect(wrapper.emitted("update:open")).toEqual([[false]]);
    wrapper.unmount();
  });

  it("closes and emits timeout after delay only when closing is auto", async () => {
    vi.useFakeTimers();
    const manual = await mountNotice({ delay: 2 });
    vi.advanceTimersByTime(10000);
    expect(manual.emitted("update:open")).toBeUndefined();
    manual.unmount();

    const auto = await mountNotice({ closing: "auto", delay: 2 });
    vi.advanceTimersByTime(1999);
    expect(auto.emitted("timeout")).toBeUndefined();
    vi.advanceTimersByTime(1);
    expect(auto.emitted("timeout")).toHaveLength(1);
    expect(auto.emitted("update:open")).toEqual([[false]]);
    auto.unmount();
  });

  it("does not time out after it was closed, and restarts on reopen", async () => {
    vi.useFakeTimers();
    const wrapper = await mountNotice({
      closing: "auto",
      delay: 2,
      actions: [{ label: "Sign in" }],
    });
    vi.advanceTimersByTime(1000);
    actionButtons()[0]!.click();
    await nextTick();
    vi.advanceTimersByTime(5000);
    expect(wrapper.emitted("timeout")).toBeUndefined();

    await wrapper.setProps({ open: true });
    vi.advanceTimersByTime(1999);
    expect(wrapper.emitted("timeout")).toBeUndefined();
    vi.advanceTimersByTime(1);
    expect(wrapper.emitted("timeout")).toHaveLength(1);
    wrapper.unmount();
  });
});
