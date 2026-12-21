import { mount, flushPromises } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { NTour } from "../src";

const nextTick = () => flushPromises();

const steps = [
  { target: "#a", title: "First", content: "One" },
  { title: "Second", content: "Two" },
  { title: "Third" },
];

afterEach(() => {
  document.body.innerHTML = "";
});

async function mountTour(props = {}) {
  document.body.innerHTML = '<div id="a">target</div>';
  const wrapper = mount(NTour, {
    props: {
      steps,
      open: true,
      step: 0,
      "onUpdate:open": (value: boolean) => wrapper.setProps({ open: value }),
      "onUpdate:step": (value: number) => wrapper.setProps({ step: value }),
      ...props,
    },
    attachTo: document.body,
  });
  await nextTick();
  await nextTick();
  return wrapper;
}

const card = () => document.body.querySelector<HTMLElement>(".n-tour-card");
const button = (label: string) =>
  [...document.body.querySelectorAll("button")].find(
    (item) => item.textContent?.trim() === label,
  )!;

describe("NTour", () => {
  it("shows the step with a spotlight on its target, and moves through the steps", async () => {
    const wrapper = await mountTour();
    expect(card()?.getAttribute("role")).toBe("dialog");
    expect(card()?.textContent).toContain("First");
    expect(card()?.textContent).toContain("1 / 3");
    expect(document.body.querySelector(".n-tour-spot")).not.toBeNull();

    button("Next").click();
    await nextTick();
    expect(card()?.textContent).toContain("Second");
    expect(document.body.querySelector(".n-tour-spot")).toBeNull();

    button("Back").click();
    await nextTick();
    expect(card()?.textContent).toContain("First");
    wrapper.unmount();
  });

  it("emits finish on the last step and skip on Skip or Escape, closing and rewinding", async () => {
    const wrapper = await mountTour({ step: 2 });
    expect(
      document.body.querySelector(".n-tour-actions")?.textContent,
    ).not.toContain("Skip");
    button("Done").click();
    await nextTick();
    expect(wrapper.emitted("finish")).toHaveLength(1);
    expect(wrapper.props("open")).toBe(false);
    expect(wrapper.props("step")).toBe(0);
    expect(card()).toBeNull();

    await wrapper.setProps({ open: true });
    await nextTick();
    card()!.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
    );
    await nextTick();
    expect(wrapper.emitted("skip")).toHaveLength(1);
    expect(card()).toBeNull();
    wrapper.unmount();
  });

  it("uses the label props and renders nothing while closed", async () => {
    const wrapper = await mountTour({ nextLabel: "Weiter", open: false });
    expect(card()).toBeNull();
    await wrapper.setProps({ open: true });
    await nextTick();
    expect(button("Weiter")).toBeTruthy();
    wrapper.unmount();
  });
});
