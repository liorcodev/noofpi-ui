import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NAvatarUpload } from "../src";

function pickFile(
  wrapper: ReturnType<typeof mount>,
  ...files: File[]
): Promise<void> {
  const input = wrapper.get<HTMLInputElement>('input[type="file"]');
  Object.defineProperty(input.element, "files", {
    configurable: true,
    value: files,
  });
  return input.trigger("change");
}

describe("NAvatarUpload", () => {
  const create = vi.fn(() => "blob:preview");
  const revoke = vi.fn();

  beforeEach(() => {
    URL.createObjectURL = create;
    URL.revokeObjectURL = revoke;
  });
  afterEach(() => {
    create.mockClear();
    revoke.mockClear();
  });

  it("names its buttons and shows the remove button only with a picture", () => {
    const empty = mount(NAvatarUpload, { props: { alt: "Dana" } });
    expect(empty.get(".n-avatar-upload-trigger").attributes("aria-label")).toBe(
      "Change picture",
    );
    expect(empty.find(".n-avatar-upload-remove").exists()).toBe(false);
    expect(empty.get(".n-avatar-upload-badge").attributes("aria-hidden")).toBe(
      "true",
    );

    const filled = mount(NAvatarUpload, {
      props: { src: "/a.png", removeLabel: "Entfernen", changeLabel: "Ändern" },
    });
    expect(filled.get(".n-avatar-upload-remove").attributes("aria-label")).toBe(
      "Entfernen",
    );
    expect(
      filled.get(".n-avatar-upload-trigger").attributes("aria-label"),
    ).toBe("Ändern");

    const locked = mount(NAvatarUpload, {
      props: { src: "/a.png", removable: false },
    });
    expect(locked.find(".n-avatar-upload-remove").exists()).toBe(false);
  });

  it("controls the badge and the overlay icon", () => {
    const wrapper = mount(NAvatarUpload, {
      props: {
        badgeIcon: "i-lucide-pencil",
        badgeColor: "success",
        overlayIcon: "i-lucide-image",
      },
    });
    const badge = wrapper.get(".n-avatar-upload-badge");
    expect(badge.attributes("data-color")).toBe("success");
    expect(badge.get(".n-icon").classes()).toContain("i-lucide-pencil");
    expect(wrapper.get(".n-avatar-upload-trigger .n-icon").classes()).toContain(
      "i-lucide-image",
    );

    const plain = mount(NAvatarUpload);
    expect(plain.get(".n-avatar-upload-badge").attributes("data-color")).toBe(
      "primary",
    );
    expect(plain.get(".n-avatar-upload-badge .n-icon").classes()).toContain(
      "i-lucide-camera",
    );

    const hidden = mount(NAvatarUpload, { props: { badge: false } });
    expect(hidden.find(".n-avatar-upload-badge").exists()).toBe(false);
  });

  it("sets the sizes of the badge and the overlay icon with props", () => {
    const wrapper = mount(NAvatarUpload, {
      props: { badgeSize: "3rem", overlayIconSize: "2.5rem" },
    });
    const style = wrapper.attributes("style");
    expect(style).toContain("--n-avatar-upload-badge-size: 3rem");
    expect(style).toContain("--n-avatar-upload-overlay-icon-size: 2.5rem");
    expect(mount(NAvatarUpload).attributes("style")).toBeUndefined();
  });

  it("previews a picked image and emits it, then drops the preview when src changes", async () => {
    const wrapper = mount(NAvatarUpload, { props: { src: "/old.png" } });
    const file = new File(["x"], "me.png", { type: "image/png" });
    await pickFile(wrapper, file);

    expect(wrapper.emitted("select")).toEqual([[file]]);
    expect(wrapper.get("img").attributes("src")).toBe("blob:preview");

    await wrapper.setProps({ src: "/new.png" });
    expect(revoke).toHaveBeenCalledWith("blob:preview");
    expect(wrapper.get("img").attributes("src")).toBe("/new.png");
  });

  it("rejects a wrong type or a too large file with a message", async () => {
    const wrapper = mount(NAvatarUpload, {
      props: { maxSize: 2, sizeError: "{name}: zu groß" },
    });
    await pickFile(wrapper, new File(["x"], "a.txt", { type: "text/plain" }));
    expect(wrapper.get('[role="alert"]').text()).toBe(
      "a.txt is not an accepted image type.",
    );
    expect(wrapper.emitted("error")![0]![0]).toMatchObject({ type: "accept" });

    await pickFile(wrapper, new File(["xxx"], "b.png", { type: "image/png" }));
    expect(wrapper.get('[role="alert"]').text()).toBe("b.png: zu groß");
    expect(wrapper.emitted("select")).toBeUndefined();

    await pickFile(wrapper, new File(["x"], "c.png", { type: "image/png" }));
    expect(wrapper.find('[role="alert"]').exists()).toBe(false);
    expect(wrapper.emitted("select")).toHaveLength(1);
  });

  it("keeps the message out of the glow and hides it with hideError", async () => {
    const wrapper = mount(NAvatarUpload, {
      props: { maxSize: 0, glow: { effects: ["ring"] } },
    });
    const file = new File(["x"], "me.png", { type: "image/png" });
    await pickFile(wrapper, file);

    expect(wrapper.find(".n-glow .n-avatar-upload-frame").exists()).toBe(true);
    expect(wrapper.find(".n-glow [role='alert']").exists()).toBe(false);
    const alert = wrapper.get('[role="alert"]');
    expect(alert.attributes("data-hidden")).toBeUndefined();

    await wrapper.setProps({ hideError: true });
    expect(alert.attributes("data-hidden")).toBe("");
  });

  it("emits remove and clears the preview", async () => {
    const wrapper = mount(NAvatarUpload, { props: { src: "/a.png" } });
    await pickFile(wrapper, new File(["x"], "me.png", { type: "image/png" }));
    await wrapper.get(".n-avatar-upload-remove").trigger("click");

    expect(wrapper.emitted("remove")).toHaveLength(1);
    expect(revoke).toHaveBeenCalledWith("blob:preview");
    expect(wrapper.get("img").attributes("src")).toBe("/a.png");
  });

  it("blocks changes while loading or disabled", async () => {
    const wrapper = mount(NAvatarUpload, {
      props: { src: "/a.png", loading: true },
    });
    expect(
      wrapper.get(".n-avatar-upload-trigger").attributes("disabled"),
    ).toBeDefined();
    expect(
      wrapper.get(".n-avatar-upload-trigger").attributes("aria-busy"),
    ).toBe("true");
    await pickFile(wrapper, new File(["x"], "me.png", { type: "image/png" }));
    expect(wrapper.emitted("select")).toBeUndefined();

    const disabled = mount(NAvatarUpload, {
      props: { src: "/a.png", disabled: true },
    });
    expect(
      disabled.get(".n-avatar-upload-remove").attributes("disabled"),
    ).toBeDefined();
  });
});
