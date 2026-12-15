import { computed, h, toValue, type MaybeRefOrGetter } from "vue";
import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";
import he from "i18n-iso-countries/langs/he.json";
import flags from "@iconify-json/circle-flags/icons.json";
import type { SelectItem } from "./types";

countries.registerLocale(en);
countries.registerLocale(he);

const icons: Record<string, { body: string } | undefined> = flags.icons;

// An inline SVG, so the flags need no icon CSS: Tailwind can't find class names built at runtime
const flagIcon = (code: string, iconClass?: string) => () =>
  h("svg", {
    viewBox: `0 0 ${flags.width} ${flags.height}`,
    width: "1em",
    height: "1em",
    class: iconClass,
    "aria-hidden": "true",
    innerHTML: icons[code.toLowerCase()]?.body,
  });

/**
 * Countries as `NSelect` / `NCombobox` items: the ISO 3166-1 alpha-2 code as `value`, the name as `label`
 * and a circle flag as `icon`.
 *
 * - `locale` is `"en"` (default) or `"he"`
 * - `iconClass` is put on each flag, for example `"size-6"`. `NSelect` sets its own icon size, so use a size class, not a text size
 *
 * Needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`.
 */
export function useCountries(
  options: {
    locale?: MaybeRefOrGetter<"en" | "he">;
    iconClass?: string;
  } = {},
) {
  return computed<SelectItem[]>(() =>
    Object.entries(countries.getNames(toValue(options.locale) ?? "en")).map(
      ([code, name]) => ({
        value: code,
        label: name,
        icon: flagIcon(code, options.iconClass),
      }),
    ),
  );
}
