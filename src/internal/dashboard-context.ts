import type { InjectionKey, Ref } from "vue";
import type { ComponentSize } from "../types";

/** Provided by `NDashboard` to the `NHeader` inside it, which then shows the sidebar button */
export interface DashboardContext {
  open: Ref<boolean>;
  /** A function, since slots aren't reactive and a cached value would go stale */
  hasSidebar: () => boolean;
  /** The dashboard's own `size`, which its header and sidebar take; `undefined` when it isn't set */
  size: () => ComponentSize | undefined;
  /** Whether the viewport is at or past the breakpoint, where the sidebar is shown as a column and can be collapsed */
  desktop: Ref<boolean>;
  /** Id of the sidebar panel, for `aria-controls` */
  panelId: string;
  toggle: () => void;
}

export const DASHBOARD_KEY: InjectionKey<DashboardContext> =
  Symbol("n-dashboard");
