import { computed, toValue, type MaybeRefOrGetter } from "vue";
import { countries, flagIcon } from "./internal/countries";
import type { SelectItem } from "./types";

export { default as NCountry } from "./components/NCountry.vue";
export { default as NPhoneInput } from "./components/NPhoneInput.vue";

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
