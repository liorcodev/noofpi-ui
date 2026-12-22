import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NKeyValue, NOverflowList, NSecretInput, NSticky } from "../src";

afterEach(() => vi.unstubAllGlobals());

describe("NKeyValue", () => {
  it("renders one label and value, with a copy button only when there is a value", () => {
    const wrapper = mount(NKeyValue, {
      props: { label: "Email", value: "a@b.co", copyable: true },
    });
    expect(wrapper.get("dt").text()).toBe("Email");
    expect(wrapper.get("dd").text()).toBe("a@b.co");
    expect(wrapper.find(".n-key-value-copy").exists()).toBe(true);

    const empty = mount(NKeyValue, {
      props: { label: "Email", copyable: true },
    });
    expect(empty.find(".n-key-value-copy").exists()).toBe(false);
  });

  it("marks inline and truncated pairs, and titles a truncated value", () => {
    const wrapper = mount(NKeyValue, {
      props: { label: "Id", value: "abc", inline: true, truncate: true },
    });
    expect(wrapper.attributes("data-inline")).toBe("");
    expect(wrapper.attributes("data-truncate")).toBe("");
    expect(wrapper.get(".n-key-value-text").attributes("title")).toBe("abc");
    expect(
      mount(NKeyValue, { props: { label: "Id", value: "abc" } })
        .get(".n-key-value-text")
        .attributes("title"),
    ).toBeUndefined();
  });
});

describe("NSecretInput", () => {
  it("hides the secret until revealed and reports the reveal state", async () => {
    const wrapper = mount(NSecretInput, { props: { modelValue: "sk_123" } });
    const input = wrapper.get("input");
    expect(input.attributes("type")).toBe("password");

    await wrapper.get('button[aria-label="Show"]').trigger("click");
    expect(wrapper.emitted("update:revealed")![0]).toEqual([true]);

    await wrapper.setProps({ revealed: true });
    expect(wrapper.get("input").attributes("type")).toBe("text");
    expect(wrapper.find('button[aria-label="Hide"]').exists()).toBe(true);
  });

  it("only offers copy when there is a secret, and both buttons can be turned off", () => {
    const empty = mount(NSecretInput, { props: { modelValue: "" } });
    expect(empty.findAll("button")).toHaveLength(1);

    const full = mount(NSecretInput, { props: { modelValue: "x" } });
    expect(full.findAll("button")).toHaveLength(2);
    expect(full.classes()).toContain("n-secret-input-pad-2");

    const plain = mount(NSecretInput, {
      props: { modelValue: "x", revealable: false, copyable: false },
    });
    expect(plain.findAll("button")).toHaveLength(0);
  });
});

describe("NSticky", () => {
  it("sticks to the top or the bottom with the given offset", () => {
    const top = mount(NSticky, { props: { top: 16, zIndex: 5 } });
    expect(top.attributes("style")).toContain("top: 16px");
    expect(top.attributes("style")).toContain("z-index: 5");
    expect(top.attributes("data-edge")).toBe("top");

    const bottom = mount(NSticky, { props: { bottom: 8 } });
    expect(bottom.attributes("style")).toContain("bottom: 8px");
    expect(bottom.attributes("data-edge")).toBe("bottom");
  });

  it("reports when it is stuck", async () => {
    let notify: (entries: { intersectionRatio: number }[]) => void = () => {};
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: typeof notify) {
          notify = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    const wrapper = mount(NSticky, {
      slots: {
        default: `<template #default="{ stuck }">{{ stuck }}</template>`,
      },
    });
    expect(wrapper.text()).toBe("false");

    notify([{ intersectionRatio: 0.9 }]);
    await flushPromises();
    expect(wrapper.attributes("data-stuck")).toBe("");
    expect(wrapper.text()).toBe("true");
  });
});

describe("NOverflowList", () => {
  const items = ["a", "b", "c", "d", "e"];

  function fakeLayout(available: number) {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockImplementation(
      function (this: HTMLElement) {
        const width = this.classList.contains("n-overflow-list-more") ? 30 : 50;
        return { width } as DOMRect;
      },
    );
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(
      available,
    );
  }

  it("shows the items that fit and a +N button for the rest", async () => {
    fakeLayout(160);
    const wrapper = mount(NOverflowList, {
      props: { items },
      slots: { item: `<template #item="{ item }">{{ item }}</template>` },
    });
    await flushPromises();
    expect(
      wrapper.findAll(".n-overflow-list-item").map((n) => n.text()),
    ).toEqual(["a", "b"]);
    expect(wrapper.get(".n-overflow-list-more button").text()).toBe("+3");
    vi.restoreAllMocks();
  });

  it("shows everything when it fits, and never more than max", async () => {
    fakeLayout(1000);
    const slots = { item: `<template #item="{ item }">{{ item }}</template>` };
    const all = mount(NOverflowList, { props: { items }, slots });
    await flushPromises();
    expect(all.findAll(".n-overflow-list-item")).toHaveLength(5);
    expect(all.find(".n-overflow-list-more").exists()).toBe(false);

    const capped = mount(NOverflowList, { props: { items, max: 3 }, slots });
    await flushPromises();
    expect(capped.findAll(".n-overflow-list-item")).toHaveLength(3);
    expect(capped.get(".n-overflow-list-more button").text()).toBe("+2");
    vi.restoreAllMocks();
  });
});
