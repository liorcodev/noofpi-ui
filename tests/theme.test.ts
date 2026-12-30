import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { createSSRApp, defineComponent, h, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";
import {
  NColorModePicker,
  NThemePicker,
  useTheme,
  type UseThemeReturn,
} from "../src";

// The API the `theme.js` of Color Theme Studio puts on `window`
let current = "forest";
const colorTheme = {
  change(name: string) {
    current = name;
    document.documentElement.dispatchEvent(
      new CustomEvent("themechange", { detail: { theme: name } }),
    );
  },
  getThemes: () => [
    { name: "forest", color: "#0f0" },
    { name: "ocean-blue", color: "#00f", secondary: "#0ff" },
  ],
  getCurrentTheme: () => current,
};

const system = {
  matches: false,
  listeners: new Set<() => void>(),
  addEventListener(_: string, listener: () => void) {
    this.listeners.add(listener);
  },
  setDark(dark: boolean) {
    this.matches = dark;
    this.listeners.forEach((listener) => listener());
  },
};

beforeAll(() => {
  (window as unknown as { ColorTheme: typeof colorTheme }).ColorTheme =
    colorTheme;
  window.matchMedia = () => system as unknown as MediaQueryList;
  localStorage.setItem("user-color-mode", "dark");
});

afterEach(() => {
  document.body.innerHTML = "";
});

const html = document.documentElement;
const isDarkClass = () => html.classList.contains("dark");

const Pickers = defineComponent(
  () => () => h("div", [h(NColorModePicker), h(NThemePicker)]),
);

function use() {
  let state!: UseThemeReturn;
  mount(
    defineComponent(() => {
      state = useTheme();
      return () => null;
    }),
  );
  return state;
}

const options = () =>
  Array.from(document.querySelectorAll<HTMLElement>(".n-picker-option"));
const trigger = (name: string) =>
  document.querySelector<HTMLElement>(`[aria-label="${name}"]`)!;
const key = (name: string) =>
  document.activeElement!.dispatchEvent(
    new KeyboardEvent("keydown", { key: name, bubbles: true }),
  );

describe("useTheme", () => {
  // First, while the shared state is still the one the server renders
  it("hydrates the server's markup, then reads the saved choices", async () => {
    const markup = await renderToString(createSSRApp(Pickers));
    expect(isDarkClass()).toBe(false);

    const warn = vi.spyOn(console, "warn");
    const host = document.body.appendChild(document.createElement("div"));
    host.innerHTML = markup;
    const app = createSSRApp(Pickers);
    app.mount(host);
    await flushPromises();
    expect(warn).not.toHaveBeenCalled();
    expect(isDarkClass()).toBe(true);
    expect(html.style.colorScheme).toBe("dark");
    app.unmount();
    warn.mockRestore();
  });

  it("shares the mode, saves it and follows the system while `system`", () => {
    const first = use();
    const second = use();
    expect(first.mode.value).toBe("dark");

    first.mode.value = "light";
    expect(second.mode.value).toBe("light");
    expect(second.isDark.value).toBe(false);
    expect(localStorage.getItem("user-color-mode")).toBe("light");

    system.setDark(true);
    expect(isDarkClass()).toBe(false);
    first.mode.value = "system";
    expect(first.isDark.value).toBe(true);
    system.setDark(false);
    expect(first.isDark.value).toBe(false);
    expect(isDarkClass()).toBe(false);
  });

  it("changes the palette through `ColorTheme` and follows `themechange`", () => {
    const { theme, themes, setTheme } = use();
    expect(themes.value.map((item) => item.name)).toEqual([
      "forest",
      "ocean-blue",
    ]);

    setTheme("ocean-blue");
    expect(current).toBe("ocean-blue");
    expect(theme.value).toBe("ocean-blue");

    colorTheme.change("forest");
    expect(theme.value).toBe("forest");

    theme.value = "ocean-blue";
    expect(current).toBe("ocean-blue");
    // The palette is saved by `theme.js`, not a second time
    expect(Object.keys(localStorage)).not.toContain("user-theme");
  });
});

describe("NThemePicker and NColorModePicker", () => {
  it("opens with the choice focused, moves with the arrows and selects", async () => {
    const { mode } = use();
    mode.value = "light";
    mount(NColorModePicker, { attachTo: document.body });
    await nextTick();

    trigger("Color mode").click();
    await flushPromises();
    expect(options().map((item) => item.textContent?.trim())).toEqual([
      "Light",
      "Dark",
      "System",
    ]);
    expect(options().map((item) => item.getAttribute("aria-checked"))).toEqual([
      "true",
      "false",
      "false",
    ]);
    expect(document.activeElement).toBe(options()[0]);

    key("ArrowDown");
    expect(document.activeElement).toBe(options()[1]);
    key("End");
    key("ArrowDown");
    expect(document.activeElement).toBe(options()[0]);
    key("ArrowUp");
    expect(document.activeElement).toBe(options()[2]);

    options()[1]!.click();
    await flushPromises();
    expect(mode.value).toBe("dark");
    expect(trigger("Color mode").getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(trigger("Color mode"));
  });

  it('lists each theme with a color circle with `menuStyle: "list"`', async () => {
    colorTheme.change("forest");
    mount(NThemePicker, {
      props: { menuStyle: "list" },
      attachTo: document.body,
    });
    await nextTick();

    trigger("Theme").click();
    await flushPromises();
    expect(
      document.querySelector(".n-picker-menu")!.hasAttribute("data-cards"),
    ).toBe(false);
    expect(document.querySelector(".n-picker-swatches")).toBeNull();
    const [single, both] = options().map(
      (option) =>
        option.querySelector<HTMLElement>(".n-picker-dot")!.style.background,
    );
    expect(single).toContain("#0f0");
    expect(both).toContain("linear-gradient");
    expect(both).toContain("#0ff");

    options()[1]!.click();
    await flushPromises();
    expect(current).toBe("ocean-blue");
  });

  it("sizes the menu with `circleSize`, `cardWidth` and `swatchHeight`", async () => {
    mount(NThemePicker, {
      props: { circleSize: "2rem", cardWidth: "9rem" },
      attachTo: document.body,
    });
    await nextTick();

    trigger("Theme").click();
    await flushPromises();
    const { style } = document.querySelector<HTMLElement>(".n-picker-menu")!;
    expect(style.getPropertyValue("--n-picker-dot-size")).toBe("2rem");
    expect(style.getPropertyValue("--n-picker-card-w")).toBe("9rem");
    // Unset, so the token of the CSS applies
    expect(style.getPropertyValue("--n-picker-swatch-h")).toBe("");
  });

  it("shows a card with the colors of each theme and applies the clicked one", async () => {
    current = "forest";
    colorTheme.change("forest");
    mount(NThemePicker, { attachTo: document.body });
    await nextTick();

    trigger("Theme").click();
    await flushPromises();
    expect(
      options().map((card) => card.querySelectorAll(".n-picker-swatch").length),
    ).toEqual([1, 2]);
    expect(options()[0]!.getAttribute("aria-checked")).toBe("true");

    key("Escape");
    await flushPromises();
    expect(trigger("Theme").getAttribute("aria-expanded")).toBe("false");

    trigger("Theme").click();
    await flushPromises();
    options()[1]!.click();
    await flushPromises();
    expect(current).toBe("ocean-blue");
    expect(trigger("Theme").getAttribute("aria-expanded")).toBe("false");
  });
});
