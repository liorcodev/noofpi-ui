import { h } from "vue";
import countries from "i18n-iso-countries";
import en from "i18n-iso-countries/langs/en.json";
import he from "i18n-iso-countries/langs/he.json";
import flags from "@iconify-json/circle-flags/icons.json";

countries.registerLocale(en);
countries.registerLocale(he);

const icons: Record<string, { body: string } | undefined> = flags.icons;

export { countries };

export const flagViewBox = `0 0 ${flags.width} ${flags.height}`;

/** The SVG content of the circle flag of a country, if there is one */
export const flagBody = (code: string) => icons[code.toLowerCase()]?.body;

// An inline SVG, so the flags need no icon CSS: Tailwind can't find class names built at runtime
export const flagIcon = (code: string, iconClass?: string) => () =>
  h("svg", {
    viewBox: flagViewBox,
    width: "1em",
    height: "1em",
    class: iconClass,
    "aria-hidden": "true",
    innerHTML: flagBody(code),
  });
