import { inject, type InjectionKey } from "vue";
import type {
  BadgeDefaults,
  ButtonDefaults,
  ButtonSize,
  FooterDefaults,
  HeaderDefaults,
} from "../types";

/** Sizes every sized component supports, so any of them is a safe global default */
export type GlobalSize = "sm" | "md" | "lg";

export interface ConfigContext {
  size?: GlobalSize;
  button?: ButtonDefaults;
  badge?: BadgeDefaults;
  header?: HeaderDefaults;
  footer?: FooterDefaults;
  glassSheen?: boolean;
}

export const CONFIG_KEY: InjectionKey<ConfigContext> = Symbol("n-config");

/** Set at build time by the `defaultSize` option of the `noofpiUi()` vite plugin */
declare const __NOOFPI_UI_DEFAULT_SIZE__: GlobalSize | undefined;

const buildSize =
  typeof __NOOFPI_UI_DEFAULT_SIZE__ === "undefined"
    ? undefined
    : __NOOFPI_UI_DEFAULT_SIZE__;

/** The `sm`, `md` or `lg` that a button size stands for, e.g. for the checkboxes of a group that takes a `ButtonSize` */
export function toGlobalSize(size: ButtonSize): GlobalSize {
  if (size === "md") return "md";
  return size === "xxs" || size === "xs" || size === "sm" ? "sm" : "lg";
}

/**
 * Default of the `size` prop: the nearest `NConfigProvider`, then the `defaultSize` of the vite plugin, then `md`.
 * Vue calls prop default factories during the component's setup, so `inject` works here. The value is read
 * once, when the component is created.
 */
export function defaultSize<T extends string = GlobalSize>(): T {
  const size = inject(CONFIG_KEY, null)?.size ?? buildSize ?? "md";
  return size as string as T;
}

/** An `NButton` prop set by the `button` of an `NConfigProvider`, read once like `defaultSize` */
export function buttonDefault<K extends keyof ButtonDefaults>(
  key: K,
): ButtonDefaults[K] {
  return inject(CONFIG_KEY, null)?.button?.[key];
}

/** An `NHeader` prop set by the `header` of an `NConfigProvider`, read once like `defaultSize` */
export function headerDefault<K extends keyof HeaderDefaults>(
  key: K,
): HeaderDefaults[K] {
  return inject(CONFIG_KEY, null)?.header?.[key];
}

/** An `NFooter` prop set by the `footer` of an `NConfigProvider`, read once like `defaultSize` */
export function footerDefault<K extends keyof FooterDefaults>(
  key: K,
): FooterDefaults[K] {
  return inject(CONFIG_KEY, null)?.footer?.[key];
}

/** The `glass` and `glassShadow` props of every control with the glass look, the buttons' defaults apply to all */
export const glassProps = {
  glass: {
    type: Boolean,
    default: () => buttonDefault("glass") ?? false,
  },
  glassShadow: {
    type: Boolean,
    default: () => buttonDefault("glassShadow") ?? true,
  },
};

/** The `glass` and `glassShadow` props of `NBadge`, whose defaults come from `badge` instead of `button` */
export const badgeGlassProps = {
  glass: {
    type: Boolean,
    default: () => inject(CONFIG_KEY, null)?.badge?.glass ?? false,
  },
  glassShadow: {
    type: Boolean,
    default: () => inject(CONFIG_KEY, null)?.badge?.glassShadow ?? true,
  },
};

/** The `data-glass` of an element: none without `glass`, `"flat"` without its shadow */
export function glassAttr(glass: boolean, glassShadow: boolean) {
  if (!glass) return undefined;
  return glassShadow ? "" : "flat";
}

/**
 * `glassAttr` for the elements with a hover sheen, which the `glassSheen` of an `NConfigProvider` turns off.
 * Call it during setup: like `defaultSize`, the config is read once
 */
export function useGlassAttr() {
  const sheen = inject(CONFIG_KEY, null)?.glassSheen ?? true;
  return (glass: boolean, glassShadow: boolean) => {
    const attr = glassAttr(glass, glassShadow);
    if (attr === undefined || sheen) return attr;
    return `${attr} no-sheen`.trim();
  };
}
