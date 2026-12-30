import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { build } from "vite";
import { afterAll, describe, expect, it, vi } from "vitest";
import * as ui from "../src";
import { COMPONENTS, noofpiUi, type ColorModeOptions } from "../src/vite";

const temporary: string[] = [];
afterAll(() => {
  for (const dir of temporary) rmSync(dir, { recursive: true, force: true });
});

/** A temporary project with these files */
function app(files: Record<string, string>) {
  const root = mkdtempSync(path.join(tmpdir(), "noofpi-ui-"));
  temporary.push(root);
  for (const [name, content] of Object.entries(files)) {
    mkdirSync(path.dirname(path.join(root, name)), { recursive: true });
    writeFileSync(path.join(root, name), content);
  }
  return root;
}

const configurePlugin = (plugin: ReturnType<typeof noofpiUi>, root: string) =>
  (plugin.configResolved as (config: { root: string }) => void)({ root });

const configure = (root: string, colorMode: ColorModeOptions) =>
  configurePlugin(noofpiUi({ colorMode }), root);

const configOf = (root: string) =>
  (
    noofpiUi().config as (config: { root: string }) => {
      optimizeDeps: { include: string[] };
    }
  )({ root });

describe("noofpiUi", () => {
  it("pre-bundles the CommonJS packages the app has installed", () => {
    expect(configOf(process.cwd()).optimizeDeps.include).toContain(
      "i18n-iso-countries",
    );
  });

  it("skips packages the app doesn't have", () => {
    expect(configOf("/").optimizeDeps.include).toEqual([]);
  });

  it("imports NCountry and NPhoneInput from the countries entry, and the others from the main one", () => {
    const plugin = noofpiUi() as unknown as {
      configResolved: (config: { root: string }) => void;
      transform: (code: string, id: string) => { code: string } | undefined;
    };
    plugin.configResolved({ root: path.join(process.cwd(), "playground") });
    const out = plugin.transform(
      'const a = _resolveComponent("NCountry"); const b = _resolveComponent("NKbd"); const c = _resolveComponent("NPhoneInput");',
      "/app/page.vue",
    );
    expect(out?.code).toContain(
      'import { NCountry as __noofpi_ui_NCountry } from "noofpi-ui/countries";',
    );
    expect(out?.code).toContain(
      'import { NPhoneInput as __noofpi_ui_NPhoneInput } from "noofpi-ui/countries";',
    );
    expect(out?.code).toContain(
      'import { NKbd as __noofpi_ui_NKbd } from "noofpi-ui";',
    );
  });

  it("auto-imports every exported component", () => {
    const exported = Object.keys(ui).filter(
      (name) => /^N[A-Z]/.test(name) && !name.includes("_"),
    );
    expect(exported.filter((name) => !COMPONENTS.includes(name))).toEqual([]);
  });

  it("injects nothing into the HTML without `colorMode`", () => {
    const plugin = noofpiUi() as unknown as {
      transformIndexHtml: () => unknown;
    };
    expect(plugin.transformIndexHtml()).toBeUndefined();
  });

  it("inlines `theme.js` in the built page, whatever the `base`", async () => {
    const root = app({
      "index.html":
        '<!doctype html><html><head><meta charset="UTF-8" /></head><body></body></html>',
      "assets/theme.js": "window.ColorTheme = {}; // the theme",
      "assets/theme.d.ts": "export type ThemeName = 'a';",
    });
    const result = (await build({
      root,
      base: "/sub/",
      logLevel: "silent",
      plugins: [
        noofpiUi({
          colorMode: {
            themeJs: "assets/theme.js",
            themeTypes: "assets/theme.d.ts",
          },
        }),
      ],
      build: { write: false },
    })) as unknown as { output: { fileName: string; source?: unknown }[] };
    const html = String(
      result.output.find((file) => file.fileName === "index.html")!.source,
    );
    const mode = html.indexOf("user-color-mode");
    const theme = html.indexOf("// the theme");
    expect(mode).toBeGreaterThan(-1);
    expect(theme).toBeGreaterThan(mode);
    expect(html.indexOf("failed to set window.ColorTheme")).toBeGreaterThan(
      theme,
    );
    expect(theme).toBeLessThan(html.indexOf("</head>"));
    expect(
      readFileSync(path.join(root, ".noofpi/ui-theme.d.ts"), "utf8"),
    ).toContain('import type { ThemeName } from "../assets/theme";');
  });

  it("removes the theme types without `themeTypes`", () => {
    const root = app({
      "theme.js": "",
      ".noofpi/ui-theme.d.ts": "stale",
    });
    configure(root, { themeJs: "theme.js" });
    expect(existsSync(path.join(root, ".noofpi/ui-theme.d.ts"))).toBe(false);
  });

  it("reports a missing theme file", () => {
    const root = app({ "theme.js": "" });
    expect(() => configure(root, { themeJs: "none.js" })).toThrow(
      "colorMode.themeJs not found",
    );
    expect(() =>
      configure(root, { themeJs: "theme.js", themeTypes: "none.d.ts" }),
    ).toThrow("colorMode.themeTypes not found");
  });
});

describe("the light/dark script", () => {
  const scripts = () => {
    const plugin = noofpiUi({ colorMode: { themeJs: "theme.js" } });
    configurePlugin(plugin, app({ "theme.js": "" }));
    return (
      plugin.transformIndexHtml as unknown as () => { children: string }[]
    )().map((tag) => tag.children);
  };

  it.each([
    ["dark", false, true],
    ["light", true, false],
    [null, true, true],
    [null, false, false],
  ])("applies %s with a dark system %s", (saved, systemDark, dark) => {
    localStorage.clear();
    if (saved) localStorage.setItem("user-color-mode", saved);
    vi.stubGlobal("matchMedia", () => ({
      matches: systemDark,
      addEventListener() {},
    }));
    new Function(scripts()[0]!)();
    expect(document.documentElement.classList.contains("dark")).toBe(dark);
    expect(document.documentElement.style.colorScheme).toBe(
      dark ? "dark" : "light",
    );
    vi.unstubAllGlobals();
  });
});
