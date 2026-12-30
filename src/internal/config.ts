import { inject, type InjectionKey } from "vue";
import type {
  AccessibilityDefaults,
  BadgeDefaults,
  ButtonDefaults,
  ButtonSize,
  CalendarDefaults,
  CarouselDefaults,
  CheckboxDefaults,
  CheckboxGroupDefaults,
  FooterDefaults,
  GlassConfig,
  HeaderDefaults,
  NumberInputDefaults,
  PaginationDefaults,
  RadioGroupDefaults,
  ScrollToTopDefaults,
  SwitchDefaults,
  TabsDefaults,
} from "../types";

/** Sizes every sized component supports, so any of them is a safe global default */
export type GlobalSize = "sm" | "md" | "md-lg" | "lg";

/** The per-component defaults of an `NConfigProvider` */
export interface ComponentDefaults {
  button?: ButtonDefaults;
  badge?: BadgeDefaults;
  switch?: SwitchDefaults;
  checkbox?: CheckboxDefaults;
  checkboxGroup?: CheckboxGroupDefaults;
  radioGroup?: RadioGroupDefaults;
  pagination?: PaginationDefaults;
  accessibility?: AccessibilityDefaults;
  carousel?: CarouselDefaults;
  calendar?: CalendarDefaults;
  numberInput?: NumberInputDefaults;
  tabs?: TabsDefaults;
  scrollToTop?: ScrollToTopDefaults;
  header?: HeaderDefaults;
  footer?: FooterDefaults;
}

export interface ConfigContext extends ComponentDefaults {
  size?: GlobalSize;
  glass?: GlassConfig;
}

export const CONFIG_KEY: InjectionKey<ConfigContext> = Symbol("n-config");

/** The `sm`, `md`, `md-lg` or `lg` that a button size stands for, e.g. for the checkboxes of a group that takes a `ButtonSize` */
export function toGlobalSize(size: ButtonSize): GlobalSize {
  if (size === "md" || size === "md-lg") return size;
  return size === "xxs" || size === "xs" || size === "sm" ? "sm" : "lg";
}

/**
 * Default of the `size` prop: the nearest `NConfigProvider`, then `md`.
 * Vue calls prop default factories during the component's setup, so `inject` works here. The value is read
 * once, when the component is created.
 */
export function defaultSize<T extends string = GlobalSize>(): T {
  const size = inject(CONFIG_KEY, null)?.size ?? "md";
  return size as string as T;
}

type Defaults = {
  [C in keyof ComponentDefaults]-?: Required<NonNullable<ComponentDefaults[C]>>;
};

/** A prop set for one component by an `NConfigProvider`, read once like `defaultSize` */
export function configDefault<
  C extends keyof Defaults,
  K extends keyof Defaults[C],
>(component: C, key: K): Defaults[C][K] | undefined {
  const config = inject(CONFIG_KEY, null)?.[component] as
    Partial<Defaults[C]> | undefined;
  return config?.[key];
}

/** An `NButton` prop set by the `button` of an `NConfigProvider` */
export const buttonDefault = <K extends keyof ButtonDefaults>(key: K) =>
  configDefault("button", key);

/** An `NHeader` prop set by the `header` of an `NConfigProvider` */
export const headerDefault = <K extends keyof HeaderDefaults>(key: K) =>
  configDefault("header", key);

/** An `NFooter` prop set by the `footer` of an `NConfigProvider` */
export const footerDefault = <K extends keyof FooterDefaults>(key: K) =>
  configDefault("footer", key);

/** The `glass` of an `NConfigProvider`, read once like `defaultSize` */
export function globalGlass(): GlassConfig | undefined {
  return inject(CONFIG_KEY, null)?.glass;
}

type GlassComponent = Exclude<keyof ComponentDefaults, "header" | "footer">;
type SheenComponent = Exclude<GlassComponent, "switch" | "checkbox">;

function configGlass(
  component: GlassComponent,
  key: "glass" | "glassShadow" | "glassSheen",
) {
  const config = inject(CONFIG_KEY, null)?.[component] as
    | { glass?: boolean; glassShadow?: boolean; glassSheen?: boolean }
    | undefined;
  return config?.[key];
}

/** The `glass` and `glassShadow` props: the component's own config, then the provider's `glass` */
export const glassProps = (component: GlassComponent) => ({
  glass: {
    type: Boolean,
    default: () =>
      configGlass(component, "glass") ?? globalGlass()?.enable ?? false,
  },
  glassShadow: {
    type: Boolean,
    default: () =>
      configGlass(component, "glassShadow") ?? globalGlass()?.shadow ?? true,
  },
});

/** `glassProps` plus `glassSheen`, for the components with a hover sheen */
export const sheenGlassProps = (component: SheenComponent) => ({
  ...glassProps(component),
  glassSheen: {
    type: Boolean,
    default: () =>
      configGlass(component, "glassSheen") ?? globalGlass()?.sheen ?? true,
  },
});

/**
 * The glass props of a component that passes them on to `NButton` or `NCheckbox`: left `undefined` unless its own
 * config sets them, so the child resolves them
 */
export const passedGlassProps = (component: SheenComponent) => ({
  glass: {
    type: Boolean,
    default: () => configGlass(component, "glass"),
  },
  glassShadow: {
    type: Boolean,
    default: () => configGlass(component, "glassShadow"),
  },
  glassSheen: {
    type: Boolean,
    default: () => configGlass(component, "glassSheen"),
  },
});

/** `glassAttr` with the `glassSheen` prop of a component filled in */
export const useGlassAttr =
  (props: { glassSheen?: boolean }) => (glass: boolean, glassShadow: boolean) =>
    glassAttr(glass, glassShadow, props.glassSheen);

/** The `data-glass` of an element: none without `glass`, `"flat"` without its shadow, `"no-sheen"` without its sheen */
export function glassAttr(
  glass: boolean,
  glassShadow: boolean,
  glassSheen = true,
) {
  if (!glass) return undefined;
  return [!glassShadow && "flat", !glassSheen && "no-sheen"]
    .filter(Boolean)
    .join(" ");
}
