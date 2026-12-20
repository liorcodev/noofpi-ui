import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { h, nextTick } from "vue";
import { NButton, NConfirm } from "../src";

const body = () => document.body;

const mountConfirm = (props = {}) =>
  mount(NConfirm, {
    props: { title: "Delete user?", confirmLabel: "Delete", ...props },
    slots: { default: () => h(NButton, { label: "Open" }) },
    attachTo: body(),
  });

const footerButtons = () =>
  Array.from(
    body().querySelectorAll<HTMLButtonElement>(".n-dialog-footer button"),
  );

afterEach(() => {
  body().innerHTML = "";
  document.documentElement.removeAttribute("style");
});

describe("NConfirm", () => {
  it("opens from its trigger and emits confirm, then closes", async () => {
    const wrapper = mountConfirm();
    await nextTick();
    expect(body().querySelector('[role="dialog"]')).toBeNull();

    await wrapper.get("button").trigger("click");
    await nextTick();
    expect(body().querySelector('[role="dialog"]')).not.toBeNull();
    const [cancel, confirm] = footerButtons();
    expect(cancel!.textContent).toContain("Cancel");
    expect(confirm!.textContent).toContain("Delete");

    confirm!.click();
    await nextTick();
    expect(wrapper.emitted("confirm")).toHaveLength(1);
    expect(wrapper.emitted("update:open")?.at(-1)).toEqual([false]);
    wrapper.unmount();
  });

  it("closes from cancel without confirming", async () => {
    const wrapper = mountConfirm();
    await nextTick();
    await wrapper.get("button").trigger("click");
    await nextTick();
    footerButtons()[0]!.click();
    await nextTick();
    expect(wrapper.emitted("confirm")).toBeUndefined();
    expect(wrapper.emitted("update:open")?.at(-1)).toEqual([false]);
    wrapper.unmount();
  });

  it("stays open on confirm with closeOnConfirm off and does not open when disabled", async () => {
    const wrapper = mountConfirm({ closeOnConfirm: false });
    await nextTick();
    await wrapper.get("button").trigger("click");
    await nextTick();
    footerButtons()[1]!.click();
    await nextTick();
    expect(wrapper.emitted("confirm")).toHaveLength(1);
    expect(wrapper.emitted("update:open")?.at(-1)).toEqual([true]);
    wrapper.unmount();

    const disabled = mountConfirm({ disabled: true });
    await nextTick();
    await disabled.get("button").trigger("click");
    await nextTick();
    expect(body().querySelector('[role="dialog"]')).toBeNull();
    disabled.unmount();
  });
});
