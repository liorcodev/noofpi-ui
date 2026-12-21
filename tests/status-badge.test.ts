import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NStatusBadge } from "../src";

const statuses = {
  active: { color: "success" },
  pending: { color: "warning", pulse: true },
  banned: { color: "error", label: "Blocked" },
} as const;

describe("NStatusBadge", () => {
  it("takes the color, label and pulse of the status from `statuses`", () => {
    const wrapper = mount(NStatusBadge, {
      props: { status: "banned", statuses },
    });
    expect(wrapper.attributes("data-color")).toBe("error");
    expect(wrapper.text()).toBe("Blocked");
    expect(
      wrapper.find(".n-status-dot").attributes("data-pulse"),
    ).toBeUndefined();

    const pending = mount(NStatusBadge, {
      props: { status: "pending", statuses },
    });
    expect(pending.find(".n-status-dot").attributes("data-pulse")).toBe("");
  });

  it("has no built-in statuses: an unlisted value is shown as it is, in neutral", () => {
    const wrapper = mount(NStatusBadge, { props: { status: "active" } });
    expect(wrapper.attributes("data-color")).toBe("neutral");
    expect(wrapper.text()).toBe("active");
    expect(mount(NStatusBadge, { props: { status: 1, statuses } }).text()).toBe(
      "1",
    );
  });

  it("lets the props and the slot override the status", () => {
    const wrapper = mount(NStatusBadge, {
      props: {
        status: "active",
        statuses,
        color: "info",
        pulse: true,
        label: "On",
      },
    });
    expect(wrapper.attributes("data-color")).toBe("info");
    expect(wrapper.text()).toBe("On");
    expect(wrapper.find(".n-status-dot").attributes("data-pulse")).toBe("");
    const slotted = mount(NStatusBadge, {
      props: { status: "active", statuses },
      slots: { default: "Custom" },
    });
    expect(slotted.text()).toBe("Custom");
  });
});
