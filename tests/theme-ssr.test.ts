// @vitest-environment node
import { describe, expect, it } from "vitest";
import { createSSRApp, defineComponent, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { NColorModePicker, NLightbox, NThemePicker, useTheme } from "../src";
import { NPhoneInput } from "../src/countries";

describe("on the server", () => {
  it("renders the theme controls, the phone input and the lightbox without a `window`", async () => {
    const app = createSSRApp(
      defineComponent(() => {
        const { mode, isDark, theme, themes, setTheme } = useTheme();
        mode.value = "dark";
        setTheme("forest");
        return () =>
          h("div", [
            `${mode.value} ${isDark.value} ${theme.value} ${themes.value.length}`,
            h(NThemePicker),
            h(NColorModePicker),
            h(NPhoneInput, { modelValue: "+972501234567" }),
            h(NLightbox, { open: true, items: [{ src: "a.png" }] }),
          ]);
      }),
    );
    const markup = await renderToString(app);
    expect(markup).toContain("system false undefined 0");
    expect(markup).toContain('aria-label="Color mode"');
    expect(markup).toContain("+972");
    expect(markup).toContain('value="501234567"');
    expect(markup).not.toContain("n-lightbox");
  });
});
