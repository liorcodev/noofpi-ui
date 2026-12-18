import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { NUserMenu } from "../src";

describe("NUserMenu", () => {
  const mountMenu = (props: Record<string, unknown> = {}) =>
    mount(NUserMenu, {
      props: {
        name: "Jane Doe",
        description: "jane@example.com",
        badge: { label: "admin", color: "error" },
        avatar: { src: "/jane.png" },
        to: false,
        ...props,
      },
      attachTo: document.body,
    });

  it("opens from a named avatar button and shows the user above the items", async () => {
    const onSelect = vi.fn();
    const wrapper = mountMenu({
      items: [
        { label: "Profile", to: "/profile" },
        { label: "Sign out", onSelect },
      ],
    });
    await wrapper.vm.$nextTick();

    const trigger = wrapper.get(".n-user-menu-trigger");
    expect(trigger.attributes("aria-label")).toBe("User menu");
    expect(trigger.attributes("title")).toBe("Jane Doe");
    expect(wrapper.get("img").attributes("alt")).toBe("Jane Doe");

    await trigger.trigger("click");
    expect(wrapper.get(".n-menu-label-text").text()).toBe("Jane Doe");
    expect(wrapper.get(".n-menu-label-description").text()).toBe(
      "jane@example.com",
    );
    expect(wrapper.get(".n-menu-label-badge").text()).toBe("admin");
    expect(wrapper.findAll(".n-menu-separator")).toHaveLength(1);
    expect(wrapper.get('[role="menu"]').attributes("aria-label")).toBe(
      "User menu",
    );

    await wrapper.findAll('[role="menuitem"]')[1]!.trigger("click");
    expect(onSelect).toHaveBeenCalledOnce();
    expect(wrapper.emitted("select")![0]![0]).toMatchObject({
      label: "Sign out",
    });
    wrapper.unmount();
  });

  it("keeps groups of items, and skips the header without user details", async () => {
    const wrapper = mountMenu({
      name: undefined,
      description: undefined,
      badge: undefined,
      label: "Konto",
      items: [[{ label: "A" }], [{ label: "B" }]],
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.get(".n-user-menu-trigger").attributes("aria-label")).toBe(
      "Konto",
    );
    expect(wrapper.get(".n-user-menu-trigger").attributes("title")).toBe(
      "Konto",
    );

    await wrapper.get(".n-user-menu-trigger").trigger("click");
    expect(wrapper.find(".n-menu-label").exists()).toBe(false);
    expect(wrapper.findAll('[role="menuitem"]')).toHaveLength(2);
    expect(wrapper.findAll(".n-menu-separator")).toHaveLength(1);
    wrapper.unmount();
  });

  it("replaces the trigger with the default slot", async () => {
    const wrapper = mount(NUserMenu, {
      props: { name: "Jane", to: false },
      slots: { default: '<button class="mine" aria-label="Me">Me</button>' },
      attachTo: document.body,
    });
    await wrapper.vm.$nextTick();
    expect(wrapper.find(".n-user-menu-trigger").exists()).toBe(false);

    await wrapper.get(".mine").trigger("click");
    expect(wrapper.find('[role="menu"]').exists()).toBe(true);
    wrapper.unmount();
  });
});
