import path from "node:path";
import { describe, expect, it } from "vitest";
import { noofpiUi } from "../src/vite";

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

  it("imports NCountry from the countries entry, and the others from the main one", () => {
    const plugin = noofpiUi() as unknown as {
      configResolved: (config: { root: string }) => void;
      transform: (code: string, id: string) => { code: string } | undefined;
    };
    plugin.configResolved({ root: path.join(process.cwd(), "playground") });
    const out = plugin.transform(
      'const a = _resolveComponent("NCountry"); const b = _resolveComponent("NKbd");',
      "/app/page.vue",
    );
    expect(out?.code).toContain(
      'import { NCountry as __noofpi_ui_NCountry } from "noofpi-ui/countries";',
    );
    expect(out?.code).toContain(
      'import { NKbd as __noofpi_ui_NKbd } from "noofpi-ui";',
    );
  });
});
