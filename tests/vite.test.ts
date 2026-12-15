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
});
