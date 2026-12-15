import plugin from "tailwindcss/plugin";
import { findIconSets, iconRules } from "./icons.js";

// Tailwind only emits icons whose class name it finds written out in the source, so a name built at runtime
// (`i-circle-flags-${code}`) gets no CSS. This plugin emits every icon of the listed sets:
//
//   @plugin "noofpi-ui/icon-sets" { sets: circle-flags; }
export default plugin.withOptions((options) => (api) => {
  const wanted = [].concat(options?.sets ?? []).map(String);
  const installed = findIconSets();
  const prefixes = wanted.map((prefix) => {
    const source = installed.get(prefix);
    if (!source) {
      throw new Error(
        `noofpi-ui/icon-sets: "@iconify-json/${prefix}" is not installed`,
      );
    }
    return { prefix, source };
  });
  if (prefixes.length) api.addBase(iconRules(prefixes));
});
