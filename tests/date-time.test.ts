import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NDateTime } from "../src";

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
});

describe("NDateTime", () => {
  it("formats a date, a time or both, in the given locale and zone", () => {
    const value = "2026-03-05T14:30:00Z";
    const base = { value, locale: "en-US", timeZone: "UTC" };
    expect(
      mount(NDateTime, { props: { ...base, format: "date" } }).text(),
    ).toBe("Mar 5, 2026");
    expect(
      mount(NDateTime, { props: { ...base, format: "time" } }).text(),
    ).toBe("2:30 PM");
    const both = mount(NDateTime, { props: base });
    expect(both.text()).toContain("Mar 5, 2026");
    expect(both.text()).toContain("2:30 PM");
    expect(both.element.tagName).toBe("TIME");
    expect(both.attributes("datetime")).toBe("2026-03-05T14:30:00.000Z");
  });

  it("shows a relative time, past or future, and keeps it current", async () => {
    vi.useFakeTimers();
    const now = Date.now();
    const props = { format: "relative", locale: "en" } as const;
    const past = mount(NDateTime, {
      props: { ...props, value: now - 2 * 3600_000 },
    });
    expect(past.text()).toBe("2 hours ago");
    expect(
      mount(NDateTime, {
        props: { ...props, value: now + 3 * 86400_000 },
      }).text(),
    ).toBe("in 3 days");

    const live = mount(NDateTime, {
      props: { ...props, value: now - 10_000, refresh: 1000 },
    });
    expect(live.text()).toBe("now");
    await vi.advanceTimersByTimeAsync(70_000);
    expect(live.text()).toBe("1 minute ago");
    live.unmount();
  });

  it("reads a date-time string without a zone as UTC", () => {
    const iso = (value: string) =>
      mount(NDateTime, { props: { value } }).attributes("datetime");
    expect(iso("2026-12-21 14:45:00")).toBe("2026-12-21T14:45:00.000Z");
    expect(iso("2026-12-21T14:45:00")).toBe("2026-12-21T14:45:00.000Z");
    expect(iso("2026-12-21T14:45:00+02:00")).toBe("2026-12-21T12:45:00.000Z");
    expect(iso("2026-12-21")).toBe("2026-12-21T00:00:00.000Z");
  });

  it("shows `empty` without a valid value, and the exact time as a tooltip when relative", async () => {
    expect(mount(NDateTime).text()).toBe("—");
    expect(
      mount(NDateTime, { props: { value: "nope", empty: "n/a" } }).text(),
    ).toBe("n/a");

    const wrapper = mount(NDateTime, {
      props: {
        value: "2026-03-05T14:30:00Z",
        format: "relative",
        locale: "en-US",
        timeZone: "UTC",
      },
      attachTo: document.body,
    });
    await wrapper.get(".n-tooltip-trigger").trigger("focusin");
    expect(
      document.body.querySelector('[role="tooltip"]')?.textContent,
    ).toContain("Mar 5, 2026");
    wrapper.unmount();
  });
});
