import type { Responsive } from "../utils/responsive";
import { responsiveClasses } from "../utils/responsive";

type Gap = Responsive<number> | string | undefined;

/** Classes of the props `NFlex` and `NGrid` share. Each value is an `n-layout-*` utility from noofpi-ui's CSS */
export function layoutClasses(options: {
  gap?: Gap;
  align?: Responsive<string>;
  justify?: Responsive<string>;
}): string[] {
  const { gap, align, justify } = options;
  return [
    // A CSS length is set inline: it can't be a class that was written out ahead of time
    ...(gap === undefined || typeof gap === "string"
      ? []
      : responsiveClasses(gap, (value) => `n-layout-gap-${value}`)),
    ...(align === undefined
      ? []
      : responsiveClasses(align, (value) => `n-layout-align-${value}`)),
    ...(justify === undefined
      ? []
      : responsiveClasses(justify, (value) => `n-layout-justify-${value}`)),
  ];
}

/** A number is a step of Tailwind's spacing scale (`4` is `1rem`), a string is any CSS length */
const length = (value: number | string) =>
  typeof value === "number"
    ? `calc(var(--spacing, 0.25rem) * ${value})`
    : value;

export function layoutStyle(options: {
  gap?: Gap;
  rowGap?: number | string;
  columnGap?: number | string;
}): Record<string, string> {
  const { gap, rowGap, columnGap } = options;
  return {
    ...(typeof gap === "string" ? { gap } : {}),
    ...(rowGap === undefined ? {} : { rowGap: length(rowGap) }),
    ...(columnGap === undefined ? {} : { columnGap: length(columnGap) }),
  };
}
