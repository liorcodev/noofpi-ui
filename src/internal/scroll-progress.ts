export const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

/** The DOM element behind a template ref, which is a component instance when `<component :is>` renders one */
export const elementOf = (target: unknown): HTMLElement | null =>
  target instanceof HTMLElement
    ? target
    : (target as { $el?: unknown } | null)?.$el instanceof HTMLElement
      ? (target as { $el: HTMLElement }).$el
      : null;

/** The nearest ancestor that scrolls on its own (a panel, a dashboard's main area), or `null` when the page scrolls */
export function scrollRoot(el: Element): HTMLElement | null {
  for (
    let parent = el.parentElement;
    parent && parent !== document.body && parent !== document.documentElement;
    parent = parent.parentElement
  ) {
    const overflow = getComputedStyle(parent).overflowY;
    if (overflow === "auto" || overflow === "scroll" || overflow === "overlay")
      return parent;
  }
  return null;
}

/** The area an element scrolls in, in viewport coordinates: the window, or its scrolling ancestor */
export interface ScrollView {
  top: number;
  left: number;
  width: number;
  height: number;
  /** The scrolling ancestor, `null` when the page scrolls */
  root: HTMLElement | null;
}

export function viewOf(root: HTMLElement | null): ScrollView {
  if (!root)
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight || 1,
      root,
    };
  const { top, left, width, height } = root.getBoundingClientRect();
  return { top, left, width, height: height || 1, root };
}

/**
 * Calls `update` once, then on every frame its scroll area (the page, or the scrolling ancestor) scrolls
 * or the window resizes, only while `el` is within `margin` px of it. Returns a function that stops it.
 */
export function trackScroll(
  el: Element,
  update: (view: ScrollView) => void,
  margin = 200,
): () => void {
  const root = scrollRoot(el);
  const scroller: HTMLElement | Window = root ?? window;
  let frame = 0;
  let listening = false;

  const run = () => update(viewOf(root));
  const schedule = () => {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      run();
    });
  };
  const listen = (on: boolean) => {
    if (on === listening) return;
    listening = on;
    const toggle = on ? "addEventListener" : "removeEventListener";
    scroller[toggle]("scroll", schedule, { passive: true });
    window[toggle]("resize", schedule, { passive: true });
    if (on) schedule();
  };

  run();
  let observer: IntersectionObserver | undefined;
  if (typeof IntersectionObserver === "undefined") listen(true);
  else {
    observer = new IntersectionObserver(
      (entries) => listen(entries[entries.length - 1]!.isIntersecting),
      { root, rootMargin: `${margin}px 0px` },
    );
    observer.observe(el);
  }

  return () => {
    observer?.disconnect();
    listen(false);
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  };
}
