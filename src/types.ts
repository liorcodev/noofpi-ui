import type {
  Component,
  ComputedRef,
  MaybeRefOrGetter,
  Ref,
  WritableComputedRef,
} from "vue";
import type { Responsive } from "./utils/responsive";

export const BUTTON_SIZES = [
  "xxs",
  "xs",
  "sm",
  "md",
  "md-lg",
  "lg",
  "xl",
  "xxl",
] as const;
export const BUTTON_VARIANTS = [
  "solid",
  "outline",
  "soft",
  "subtle",
  "ghost",
  "link",
] as const;
export const BUTTON_COLORS = [
  "primary",
  "secondary",
  "neutral",
  "success",
  "info",
  "warning",
  "error",
] as const;
export const BUTTON_SHAPES = ["rounded", "square", "pill", "circle"] as const;

export type ButtonSize = (typeof BUTTON_SIZES)[number];
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];
export type ButtonColor = (typeof BUTTON_COLORS)[number];
export type ButtonShape = (typeof BUTTON_SHAPES)[number];

/** An Iconify class (`i-lucide-search`), any other icon class name (`fa-solid fa-user`), or a Vue component */
export type ButtonIcon = string | Component;

export interface IconProps {
  /** An Iconify class (`i-lucide-search`), any other icon class name, or a Vue component */
  name: ButtonIcon;
  /** Accessible name. Without it the icon is decorative (`aria-hidden`) */
  label?: string;
}

export const AVATAR_SIZES = BUTTON_SIZES;
export const AVATAR_SHAPES = ["circle", "rounded", "square"] as const;

export type AvatarSize = ButtonSize;
export type AvatarShape = (typeof AVATAR_SHAPES)[number];

export interface AvatarProps {
  /** Image URL. If it fails to load, the fallback (`icon`, `text`, or the initials of `alt`) is shown */
  src?: string;
  /** Accessible name; also the source of the initials when there's no `text` */
  alt?: string;
  /** Fallback text, shown as is (e.g. `"JD"`) */
  text?: string;
  /** Fallback icon, used when there's no `text` or `alt` */
  icon?: ButtonIcon;
  /** A preset size, or any CSS length for a custom one, e.g. `"256px"`. The fallback text and icon scale with it. Default: `"md"` */
  size?: AvatarSize | (string & {});
  /** Default: `"circle"` */
  shape?: AvatarShape;
  /** Color of the fallback. Default: `"neutral"` */
  color?: ButtonColor;
  /** Adds a border in `color`. Default: `false` */
  bordered?: boolean;
}

export interface AvatarUploadProps extends Omit<AvatarProps, "bordered"> {
  /** Native `accept` filter. Default: `"image/jpeg,image/png,image/webp"` */
  accept?: string;
  /** Maximum bytes of the picture */
  maxSize?: number;
  /** Dims the avatar, shows a spinner and blocks changes, e.g. while the app uploads. Default: `false` */
  loading?: boolean;
  disabled?: boolean;
  /** Shows the remove button when there is a picture. Default: `true` */
  removable?: boolean;
  /** Shows a small badge on the avatar that tells it can be changed. Default: `true` */
  badge?: boolean;
  /** Icon of the badge. Default: `"i-lucide-camera"` */
  badgeIcon?: ButtonIcon;
  /** Color of the badge. Default: `"primary"` */
  badgeColor?: ButtonColor;
  /** Icon in the overlay that shows when the pointer is over the avatar. Default: `"i-lucide-camera"` */
  overlayIcon?: ButtonIcon;
  /** Diameter of the badge, any CSS length; its icon scales with it. Default: `"1.75rem"` (the `--n-avatar-upload-badge-size` token) */
  badgeSize?: string;
  /** Size of the overlay icon, any CSS length. Default: `"1.5rem"` (the `--n-avatar-upload-overlay-icon-size` token) */
  overlayIconSize?: string;
  /** Accessible name of the button that picks a picture. Default: `"Change picture"` */
  changeLabel?: string;
  /** Accessible name of the remove button. Default: `"Remove picture"` */
  removeLabel?: string;
  /** Message for a file that doesn't match `accept`; `{name}` is the file name. Default: `"<name> is not an accepted image type."` */
  acceptError?: string;
  /** Message for a file over `maxSize`; `{name}` is the file name. Default: `"<name> is too large."` */
  sizeError?: string;
  /** Hides the rejection message on screen; screen readers still get it, so show your own from `error`. Default: `false` */
  hideError?: boolean;
  /** Wraps the avatar, without the message, in an `NGlow` with these props. Default: no glow */
  glow?: GlowProps;
}

export const PAGE_HEADER_SIZES = ["sm", "md", "md-lg", "lg"] as const;

export type PageHeaderSize = (typeof PAGE_HEADER_SIZES)[number];

export interface PageHeaderProps {
  /** Element or component to render, e.g. `"header"`. Default: `"div"` */
  as?: string | Component;
  title?: string;
  /** Text under the title */
  description?: string;
  /** Icon in a gradient tile before the title */
  icon?: ButtonIcon;
  /** Color of the icon tile. Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: PageHeaderSize;
  /** Element of the title. Default: `"h1"` */
  headingAs?: string;
  /** Draws a line under the header. Default: `false` */
  divider?: boolean;
}

export const TITLE_VARIANTS = ["plain", "soft", "solid", "outline"] as const;

export type TitleVariant = (typeof TITLE_VARIANTS)[number];

export const TITLE_TILE_SIZES = ["md", "lg"] as const;

export type TitleTileSize = (typeof TITLE_TILE_SIZES)[number];

export interface TitleProps {
  /** Element or component to render, e.g. `"header"`. Default: `"div"` */
  as?: string | Component;
  title?: string;
  /** Muted text under the title */
  description?: string;
  /** Icon before the title */
  icon?: ButtonIcon;
  /** Color of the icon. Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** `"plain"` is the icon alone; the others put it in a tile. Default: `"plain"` */
  variant?: TitleVariant;
  /** Size of the icon tile of the `soft`, `solid` and `outline` variants: `"md"` is 2.25rem, `"lg"` is 2.5rem. Default: `"md"` */
  tileSize?: TitleTileSize;
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element of the title. Default: `"h3"` */
  headingAs?: string;
  /** Font size of the heading only, a CSS length such as `"1.5rem"` or `"24px"` (`em` and `%` misalign the icon). Defaults to the size set by `size` */
  headingSize?: string;
  /** Font size of the description only, a CSS length such as `"1rem"` or `"16px"`. Defaults to the size set by `size` */
  descriptionSize?: string;
}

export const BRAND_ALIGNS = ["start", "center", "end"] as const;

export type BrandAlign = (typeof BRAND_ALIGNS)[number];

/** Characters of the brand text to color or style, picked by position or by the text itself */
export type BrandChars = {
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Extra classes, e.g. for a color that isn't a theme color */
  class?: string;
} & (
  | {
      /** First character, counted like `slice`: from 0, negative counts from the end */
      from: number;
      /** Character to stop before. Without it, the rest of the text */
      to?: number;
      match?: never;
    }
  | {
      /** Every occurrence of this text, case-sensitive */
      match: string;
      from?: never;
      to?: never;
    }
);

export interface BrandProps {
  /** URL of the logo image */
  logo?: string;
  /** URL of the logo in dark mode. Without it `logo` is used in both modes */
  logoDark?: string;
  /** Height of the logo images, a CSS length such as `"4rem"`. The width follows. Defaults to the size set by `size` */
  logoSize?: string;
  /** Alt text of the logo. Empty by default, so set it when there is no `text` */
  alt?: string;
  /** Name of the brand, next to the logo */
  text?: string;
  /** Vertical position of the text beside the logo, which is always centered. Default: `"center"` */
  align?: BrandAlign;
  /** Where ranges overlap, the first one wins */
  chars?: BrandChars | BrandChars[];
  /** Logo after the text */
  reverse?: boolean;
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element or component to render, e.g. `NoofpiLink`. Default: `"a"` with `to`, else `"div"` */
  as?: string | Component;
  /** Link target: the `href` of an `<a>`, the `to` of a link component */
  to?: string;
}

export const HERO_PAGE_LAYOUTS = ["vertical", "horizontal"] as const;

export type HeroPageLayout = (typeof HERO_PAGE_LAYOUTS)[number];

export interface HeroPageProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element or component to render, e.g. `"header"`. Default: `"section"` */
  as?: string | Component;
  /** Small text above the title */
  eyebrow?: string;
  title?: string;
  /** Text under the title */
  description?: string;
  /** Image URL. Shown under the text (vertical) or beside it (horizontal) */
  image?: string;
  /** Alt text of the image. Default: `""` (decorative) */
  imageAlt?: string;
  /** `"vertical"` stacks and centers; `"horizontal"` puts the text and the image side by side. Default: `"vertical"` */
  layout?: HeroPageLayout;
  /** Horizontal layout only: put the image before the text. Default: `false` */
  reverse?: boolean;
  /** Element of the title. Default: `"h1"` */
  headingAs?: string;
}

export const SECTION_ALIGNS = ["center", "start"] as const;

export type SectionAlign = (typeof SECTION_ALIGNS)[number];

export interface SectionProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element or component to render, e.g. `"div"`. Default: `"section"` */
  as?: string | Component;
  /** Small text above the title */
  eyebrow?: string;
  title?: string;
  /** Text under the title */
  description?: string;
  /** Icon in a tinted tile above the title */
  icon?: ButtonIcon;
  /** Color of the icon tile and the eyebrow: a `ButtonColor` name or any CSS color. Default: `"primary"` */
  color?: string;
  /** `"center"` centers the header, `"start"` follows the writing direction (RTL aware). Default: `"center"` */
  align?: SectionAlign;
  /** Element of the title. Default: `"h2"` */
  headingAs?: string;
}

export const MARQUEE_SIZES = ["sm", "md", "md-lg", "lg"] as const;

export type MarqueeSize = (typeof MARQUEE_SIZES)[number];

export const MARQUEE_ORIENTATIONS = ["horizontal", "vertical"] as const;

export type MarqueeOrientation = (typeof MARQUEE_ORIENTATIONS)[number];

export interface MarqueeItem {
  /** Logo image URL */
  src?: string;
  /** Alt text of the logo. Default: `""` (decorative) */
  alt?: string;
  /** Text shown next to (or instead of) the logo */
  label?: string;
  /** Makes the item a link */
  href?: string;
  /** Link target, e.g. `"_blank"` */
  target?: string;
}

export interface MarqueeProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** Logos to scroll. Use the default slot for custom content instead */
  items?: MarqueeItem[];
  /** Seconds for one full loop, a bigger number is slower. Default: `40` */
  duration?: number;
  /** Scroll the other way. Default: `false` */
  reverse?: boolean;
  /** Pause while hovered or focused. Default: `true` */
  pauseOnHover?: boolean;
  /** Fade the edges out. Default: `true` */
  fade?: boolean;
  /** Mute the logos until hovered. Default: `true` */
  grayscale?: boolean;
  /** Show every logo in black and white (color returns on hover). Default: `false` */
  monochrome?: boolean;
  /** Logo height. Default: `"md"`. Responsive: `{ base: "sm", md: "lg" }` */
  size?: Responsive<MarqueeSize>;
  /** `"vertical"` scrolls up (the element needs a height). Default: `"horizontal"` */
  orientation?: MarqueeOrientation;
  /** Accessible name of the region */
  label?: string;
}

export interface CarouselItem {
  /** Image URL */
  src?: string;
  /** Alt text of the image. Default: `""` (decorative) */
  alt?: string;
  /** Caption title, shown over the bottom of the slide */
  title?: string;
  /** Caption text below the title */
  description?: string;
}

export interface CarouselProps extends SheenGlassProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Index of the first visible slide, starting at `0` (`v-model`) */
  modelValue?: number;
  /** Slides to show. Use the `slide` slot for custom content */
  items?: CarouselItem[];
  /** Slides visible at once. Default: `1` */
  perView?: number;
  /** Space between slides, any CSS length. Default: `"1rem"` */
  gap?: string;
  /** CSS `aspect-ratio` of a slide, `"auto"` lets the content decide. Default: `"16 / 9"` */
  aspect?: string;
  /** Wrap around from the last slide to the first and back. Default: `false` */
  loop?: boolean;
  /** Milliseconds between automatic slides, `0` turns it off. Default: `0` */
  autoplay?: number;
  /** Pause the autoplay while hovered or focused. Default: `true` */
  pauseOnHover?: boolean;
  /** Show the previous and next buttons. Default: `true` */
  arrows?: boolean;
  /** Show a dot for every position. Default: `true` */
  indicators?: boolean;
  /** Color of the active dot and the focus ring. Default: `"primary"` */
  color?: ButtonColor;
  /** Accessible name of the carousel */
  label?: string;
  /** Default: `"Previous slide"` */
  prevLabel?: string;
  /** Default: `"Next slide"` */
  nextLabel?: string;
  /** Default: `"Pause slideshow"` */
  pauseLabel?: string;
  /** Default: `"Start slideshow"` */
  playLabel?: string;
  /** Accessible name of a dot. Default: `` (n) => `Go to slide ${n}` `` */
  indicatorLabel?: (position: number, total: number) => string;
  /** Accessible name of a slide. Default: `` (n, total) => `${n} of ${total}` `` */
  slideLabel?: (position: number, total: number) => string;
}

export const BLOB_BLENDS = [
  "normal",
  "multiply",
  "screen",
  "overlay",
  "soft-light",
  "lighten",
  "color-dodge",
  "plus-lighter",
] as const;

export type BlobBlend = (typeof BLOB_BLENDS)[number];

export const BLOB_FORMS = ["organic", "circle"] as const;

export type BlobForm = (typeof BLOB_FORMS)[number];

export interface BlobsProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** How many blobs, 0 to 60. Default: `5` */
  count?: number;
  /** Colors the blobs cycle through: a `ButtonColor` name (`"primary"`, `"secondary"`, ...) or any CSS color. Default: `["primary", "secondary"]` */
  colors?: string[];
  /** Shade (50 to 950) used for color names. Default: `500` */
  shade?: number;
  /** Smallest blob, as a percentage of the width. Default: `30` */
  minSize?: number;
  /** Biggest blob, as a percentage of the width. Default: `60` */
  maxSize?: number;
  /** Blur in px. Default: `60` */
  blur?: number;
  /** 0 to 1. Default: `0.6` */
  opacity?: number;
  /** How blobs mix with what's behind them (CSS `mix-blend-mode`). Default: `"normal"` */
  blend?: BlobBlend;
  /** `"organic"` gives each blob its own irregular outline. Default: `"organic"` */
  form?: BlobForm;
  /** Fill each blob with a soft gradient instead of a flat color. Default: `false` */
  gradient?: boolean;
  /** Same seed, same layout (also on the server). Change it to roll a new design. Default: `1` */
  seed?: number;
  /** Drift slowly. Stopped by `prefers-reduced-motion`. Default: `true` */
  animate?: boolean;
  /** Seconds of one drift, a bigger number is slower. Default: `24` */
  duration?: number;
}

export const GLOW_EFFECTS = [
  "glow",
  "gradient",
  "aurora",
  "blur",
  "ring",
  "orbit",
  "sparkles",
  "particles",
  "shine",
  "spotlight",
] as const;
export const GLOW_SHAPES = ["circle", "rounded", "square"] as const;
export const GLOW_RING_STYLES = ["pulse", "conic"] as const;
export const GLOW_SPARKLE_SHAPES = ["plus", "star", "dot"] as const;

export type GlowEffect = (typeof GLOW_EFFECTS)[number];
export type GlowShape = (typeof GLOW_SHAPES)[number];
export type GlowRingStyle = (typeof GLOW_RING_STYLES)[number];
export type GlowSparkleShape = (typeof GLOW_SPARKLE_SHAPES)[number];

export interface GlowProps {
  /** Element or component to render, e.g. `"span"`. Default: `"div"` */
  as?: string | Component;
  /** Fill the available width; use `block` on an `NButton` inside it too. The effects then don't widen the page: `size` sets how far `glow` and `gradient` reach by a fixed length instead of a multiple of the content, `aurora` and `blur` reach 1rem, and `sparkles` show above and below the content. Default: `false` */
  block?: boolean;
  /** Effects around the content, combined as you like: `glow` (soft light), `gradient` (turning multicolor light), `aurora` (drifting colored clouds), `blur` (frosted halo), `ring`, `orbit` (a dot circling the content), `sparkles`, `particles` (dots rising), `shine` (a highlight sweeping over the content) and `spotlight` (light under the pointer). Default: `["glow"]` */
  effects?: GlowEffect[];
  /** A `ButtonColor` name (`"primary"`, `"secondary"`, ...) or any CSS color. Default: `"primary"` */
  color?: string;
  /** Colors of `gradient` and `aurora`, color names or any CSS colors. Default: `color` and `"secondary"` */
  colors?: string[];
  /** Shade (50 to 950) used for color names. Default: `500` */
  shade?: number;
  /** Outline of the effects, matching the content. Default: `"circle"` */
  shape?: GlowShape;
  /** How far the light reaches, as a multiple of the content, 1 to 4 (`2` doubles it). Default: `1.6` */
  size?: number;
  /** Extra softness of the light in px, on top of its fade. Default: `12` */
  blur?: number;
  /** 0 to 1, strength of the light. Default: `0.6` */
  opacity?: number;
  /** `"pulse"` is a ripple that spreads and fades, `"conic"` a gradient that turns around the content. Default: `"pulse"` */
  ringStyle?: GlowRingStyle;
  /** Space between the content and the `ring` in px. Default: `4` */
  ringGap?: number;
  /** Thickness of the `ring` in px. Default: `2` (`3` for `"conic"`) */
  ringWidth?: number;
  /** Space between the content and the `orbit` dot in px. Default: `8` */
  orbitGap?: number;
  /** How many sparkles, 0 to 40. Default: `8` */
  sparkleCount?: number;
  /** Default: `"plus"` */
  sparkleShape?: GlowSparkleShape;
  /** How many particles, 0 to 40. Default: `12` */
  particleCount?: number;
  /** Same seed, same sparkles (also on the server). Default: `1` */
  seed?: number;
  /** Move the effects. Stopped by `prefers-reduced-motion`. Default: `true` */
  animate?: boolean;
  /** Seconds of one cycle, a bigger number is slower. Default: `3` */
  duration?: number;
}

export const SCROLL_REVEAL_EFFECTS = [
  "fade",
  "slide-up",
  "slide-down",
  "slide-left",
  "slide-right",
  "scale",
  "blur",
] as const;

export type ScrollRevealEffect = (typeof SCROLL_REVEAL_EFFECTS)[number];

export interface ScrollRevealProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** How the content shows up. Default: `"slide-up"` */
  effect?: ScrollRevealEffect;
  /** Milliseconds to wait before the effect. Default: `0` */
  delay?: number;
  /** Milliseconds of the effect. Default: `800` */
  duration?: number;
  /** Reveal each direct child in turn, this many ms after the previous one. `0` reveals the wrapper as one. Default: `0` */
  stagger?: number;
  /** Share of the content (0 to 1) that must be in view to reveal it. Default: `0.15` */
  threshold?: number;
  /** Reveal once. `false` hides the content again when it leaves the view. Default: `true` */
  once?: boolean;
}

export interface ScrollStackProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** Space in px between the top of the viewport and the first card, e.g. the height of a fixed header. Default: `80` */
  top?: number;
  /** Space in px between the stuck cards, so each one shows its edge. Default: `16` */
  offset?: number;
  /** Space in px between the cards before they stack. Default: `32` */
  gap?: number;
  /** How much a card shrinks for each card stacked over it, 0 to 0.2. Default: `0.05` */
  scale?: number;
  /** How much a card darkens for each card stacked over it, 0 to 1. Default: `0.08` */
  dim?: number;
  /** Blur in px of a card for each card stacked over it. Default: `0` */
  blur?: number;
}

export const SCROLL_BACKGROUND_EFFECTS = [
  "fade",
  "zoom",
  "parallax",
  "none",
] as const;

export type ScrollBackgroundEffect = (typeof SCROLL_BACKGROUND_EFFECTS)[number];

export interface ScrollBackgroundProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** URL of the background image. Use the `background` slot for anything else (a gradient, a video) */
  src?: string;
  /** What the background does while the content scrolls over it: `fade` (appears as the section comes in and goes as it leaves), `zoom` (settles from a close-up), `parallax` (drifts slower than the content) or `none`. Default: `"fade"` */
  effect?: ScrollBackgroundEffect;
  /** 0 to 1, darkness laid over the background so the content stays readable. Default: `0.4` */
  overlay?: number;
  /** Blur in px of the background. Default: `0` */
  blur?: number;
  /** Distance in px the `parallax` background drifts over the section. Default: `80` */
  distance?: number;
}

export const PARALLAX_AXES = ["y", "x"] as const;

export type ParallaxAxis = (typeof PARALLAX_AXES)[number];

export interface ParallaxProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** -1 to 1. Positive lags behind the page (appears slower), negative runs ahead (appears faster). Default: `0.2` */
  speed?: number;
  /** Default: `"y"` */
  axis?: ParallaxAxis;
}

export const SCROLL_STEPS_SIDES = ["start", "end"] as const;

export type ScrollStepsSide = (typeof SCROLL_STEPS_SIDES)[number];

export interface ScrollStepsItem {
  title?: string;
  description?: string;
  /** Image shown in the sticky pane while this step is active */
  image?: string;
  /** Alt text of `image` */
  alt?: string;
}

export interface ScrollStepsProps {
  /** Element or component to render, e.g. `"div"`. Default: `"section"` */
  as?: string | Component;
  steps?: ScrollStepsItem[];
  /** Index of the active step (v-model). Default: `0` */
  modelValue?: number;
  /** Which side the sticky pane is on. Default: `"end"` */
  side?: ScrollStepsSide;
  /** Space in px between the top of the viewport and the sticky pane. Default: `80` */
  top?: number;
  /** Tag of the step titles. Default: `"h3"` */
  headingAs?: string;
}

export const SHAPE_KINDS = [
  "circle",
  "ring",
  "square",
  "squircle",
  "triangle",
  "diamond",
  "pentagon",
  "hexagon",
  "octagon",
  "star",
  "sparkle",
  "plus",
  "cross",
  "asterisk",
  "semicircle",
  "quarter",
  "crescent",
  "arc",
  "wave",
  "zigzag",
  "bars",
  "dots",
] as const;

export type ShapeKind = (typeof SHAPE_KINDS)[number];

export const SHAPE_VARIANTS = ["fill", "outline", "mixed"] as const;

export type ShapeVariant = (typeof SHAPE_VARIANTS)[number];

export const SHAPE_ANIMATIONS = ["float", "spin", "pulse", "none"] as const;

export type ShapeAnimation = (typeof SHAPE_ANIMATIONS)[number];

export const SHAPE_LAYOUTS = ["even", "random"] as const;

export type ShapeLayout = (typeof SHAPE_LAYOUTS)[number];

export interface ShapesProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** Shapes to pick from. Default: all of `SHAPE_KINDS` */
  shapes?: ShapeKind[];
  /** How many shapes, 0 to 200. Default: `14` */
  count?: number;
  /** Colors the shapes cycle through: a `ButtonColor` name or any CSS color. Default: `["primary", "secondary"]` */
  colors?: string[];
  /** Shade (50 to 950) used for color names. Default: `500` */
  shade?: number;
  /** Smallest shape, in px. Default: `24` */
  minSize?: number;
  /** Biggest shape, in px. Default: `72` */
  maxSize?: number;
  /** `"mixed"` picks fill or outline per shape. Lines (`wave`, `zigzag`, ...) are always strokes. Default: `"outline"` */
  variant?: ShapeVariant;
  /** Outline thickness in px. Default: `2` */
  strokeWidth?: number;
  /** 0 to 1. Default: `0.5` */
  opacity?: number;
  /** Blur in px, for a depth-of-field look. Default: `0` */
  blur?: number;
  /** Turn each shape to a random angle. Default: `true` */
  rotate?: boolean;
  /** `"even"` spreads the shapes over the area, `"random"` scatters them freely. Default: `"even"` */
  layout?: ShapeLayout;
  /** Same seed, same layout (also on the server). Default: `1` */
  seed?: number;
  /** Default: `"float"`. Stopped by `prefers-reduced-motion` */
  animation?: ShapeAnimation;
  /** Seconds of one cycle, a bigger number is slower. Default: `14` */
  duration?: number;
}

export interface UserProps {
  /** Element or component to render, e.g. `"li"` or `NoofpiLink`. Default: `"div"` */
  as?: string | Component;
  name?: string;
  /** Text under the name, e.g. an email or a date */
  description?: string;
  /** Props of the avatar (`NAvatar`). Without it no avatar is shown. `alt` defaults to `name` */
  avatar?: AvatarProps;
  /** Size of the avatar and the text. Default: `"md"` */
  size?: AvatarSize;
}

export interface UserMenuProps {
  /** Heading of the menu, with `description` and `badge`; also the source of the avatar's initials */
  name?: string;
  /** Text under the name in the menu, e.g. the email */
  description?: string;
  /** Badge under the name in the menu, e.g. the role */
  badge?: BadgeProps;
  /** Props of the avatar (`NAvatar`) in the trigger. `alt` defaults to `name` */
  avatar?: AvatarProps;
  /** Size of the avatar. Default: `"md"` */
  size?: AvatarSize;
  /** Items below the user, as in `NMenu`. An array of arrays is a list of groups, divided by separators */
  items?: MenuItem[] | MenuItem[][];
  /** Accessible name of the trigger and the menu. Default: `"User menu"` */
  label?: string;
  /** Where the menu opens, relative to the avatar. Default: `"bottom-end"` */
  placement?: MenuPlacement;
  /** Fixed width of the menu, any CSS length. Default: `"16rem"` */
  width?: string;
  /** Space between the items, any CSS length */
  gap?: string;
  /** Element or component of the links, e.g. `NuxtLink`. Default: `"a"` */
  linkAs?: string | Component;
  /** Teleport target of the menu, or `false` to render in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Doesn't open. Default: `false` */
  disabled?: boolean;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export interface StatusIconItem {
  icon: ButtonIcon;
  color: ButtonColor;
  /** Accessible name and tooltip */
  label: string;
}

export interface StatusIconProps {
  /** `true` shows `on`, `false` shows `off`. Without it nothing is shown */
  value?: boolean;
  /** Shown when `value` is `true` */
  on?: StatusIconItem;
  /** Shown when `value` is `false` */
  off?: StatusIconItem;
}

export const BADGE_SIZES = ["xs", "sm", "md", "md-lg", "lg", "xl"] as const;
export const BADGE_VARIANTS = ["solid", "outline", "soft", "subtle"] as const;

export type BadgeSize = (typeof BADGE_SIZES)[number];
export type BadgeVariant = (typeof BADGE_VARIANTS)[number];

export interface BadgeProps {
  /** Element or component to render, e.g. `"a"` or `NoofpiLink`. Default: `"span"` */
  as?: string | Component;
  label?: string | number;
  /** Default: `"solid"` */
  variant?: BadgeVariant;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: BadgeSize;
  /** Fully rounded ends. Default: `false` */
  pill?: boolean;
  /** A glass look on top of the variant's colors: a light rim, depth, a background blur and a colored shadow. A link or button badge also gets a sheen on hover. Default: `badge.glass` of the `NConfigProvider`, or its `glass.enable`, or `false` */
  glass?: boolean;
  /** `false` removes the drop shadow and the glow of the `glass` look. Default: `badge.glassShadow` of the `NConfigProvider`, or its `glass.shadow`, or `true` */
  glassShadow?: boolean;
  /** `false` removes the hover sheen of the `glass` look. Default: `badge.glassSheen` of the `NConfigProvider`, or its `glass.sheen`, or `true` */
  glassSheen?: boolean;
  /** Leading icon */
  icon?: ButtonIcon;
  /** Trailing icon */
  trailingIcon?: ButtonIcon;
}

/** The `NBadge` props that `NConfigProvider`'s `badge` can set for every badge inside it, including the badges of other components */
export type BadgeDefaults = Pick<
  BadgeProps,
  "variant" | "color" | "size" | "pill" | "glass" | "glassShadow" | "glassSheen"
>;

export const CARD_VARIANTS = ["outline", "solid", "soft", "subtle"] as const;

export type CardVariant = (typeof CARD_VARIANTS)[number];

export interface CardProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element or component to render, e.g. `"article"` or `NoofpiLink`. Default: `"div"` */
  as?: string | Component;
  /** Default: `"outline"` */
  variant?: CardVariant;
  /** Default: `"neutral"` */
  color?: ButtonColor;
}

export const EMPTY_STATE_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type EmptyStateSize = (typeof EMPTY_STATE_SIZES)[number];
export type EmptyStateAction = ButtonProps & {
  onClick?: (event: MouseEvent) => void;
};

export interface EmptyStateProps {
  /** Element or component to render. Default: `"div"` */
  as?: string | Component;
  title?: string;
  description?: string;
  /** Leading illustration icon */
  icon?: ButtonIcon;
  /** Size of the icon, in pixels or as a CSS size (`"3rem"`); the box around it follows. Default: `"1.75rem"` */
  iconSize?: number | string;
  /** Accent color. Default: `"primary"` */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: EmptyStateSize;
  /** Action buttons */
  actions?: EmptyStateAction[];
}

export interface CommandItem {
  /** Stable value used as the default item key */
  value?: string | number;
  label: string;
  description?: string;
  /** Consecutive items with the same group render under one heading */
  group?: string;
  icon?: ButtonIcon;
  keywords?: string[];
  shortcut?: string;
  disabled?: boolean;
  /** `event.preventDefault()` keeps the palette open */
  onSelect?: (event: Event) => void;
}

export interface CommandPaletteProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  items?: readonly CommandItem[];
  placeholder?: string;
  label?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  closeLabel?: string;
  dismissible?: boolean;
  /** Filter label, description, group and keywords locally. Default: `true` */
  filter?: boolean;
  /** Open state (`v-model:open`) */
  open?: boolean;
  /** Search text (`v-model:search`) */
  search?: string;
}

export interface FileUploadError {
  type: "accept" | "size" | "count";
  file?: File;
  message: string;
}

export interface FileUploadProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Native `accept` filter */
  accept?: string;
  multiple?: boolean;
  /** Maximum bytes per file */
  maxSize?: number;
  /** Maximum accepted files when `multiple` is enabled */
  maxFiles?: number;
  disabled?: boolean;
  name?: string;
  label?: string;
  browseLabel?: string;
  dropLabel?: string;
  description?: string;
  invalid?: boolean;
  removeLabel?: string;
  /** Message for a file that doesn't match `accept`; `{name}` is the file name. Default: `"<name> is not an accepted file type."` */
  acceptError?: string;
  /** Message for a file over `maxSize`; `{name}` is the file name. Default: `"<name> is too large."` */
  sizeError?: string;
  /** Message for going over `maxFiles`; `{max}` is the limit. Default: `"You can upload at most <max> files."` */
  countError?: string;
  icon?: ButtonIcon;
  /** Selected files (`v-model`) */
  modelValue?: File[];
}

export const STAT_TRENDS = ["up", "down", "neutral"] as const;

export type StatTrend = (typeof STAT_TRENDS)[number];

export interface StatProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element or component to render, e.g. `"article"` or `NoofpiLink`. Default: `"div"` */
  as?: string | Component;
  label?: string;
  value?: string | number;
  /** Text under the value, e.g. `"vs last month"` */
  description?: string;
  /** Icon shown in a tinted tile next to the label */
  icon?: ButtonIcon;
  /** Color of the icon tile. Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Arrow and color of the description: `"up"` is green, `"down"` is red */
  trend?: StatTrend;
}

export const PROGRESS_SIZES = ["xs", "sm", "md", "md-lg", "lg"] as const;

export type ProgressSize = (typeof PROGRESS_SIZES)[number];

export interface ProgressProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** Current value, from `0` to `max`. Without it the bar is indeterminate (an animation) */
  value?: number;
  /** Value at which the bar is full. Default: `100` */
  max?: number;
  /** Text above the bar, also its accessible name */
  label?: string;
  /** Shows the percentage at the end of the label row. Default: `false` */
  showValue?: boolean;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: ProgressSize;
}

export const ALERT_VARIANTS = ["solid", "outline", "soft", "subtle"] as const;
export type AlertVariant = (typeof ALERT_VARIANTS)[number];

/** A button under the alert's text: any `NButton` prop, plus a click handler */
export type AlertAction = ButtonProps & {
  onClick?: (event: MouseEvent) => void;
};

export interface AlertProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  title?: string;
  description?: string;
  /** Leading icon. Defaults to one matching `color` (none for `primary` and `neutral`) */
  icon?: ButtonIcon;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"soft"` */
  variant?: AlertVariant;
  /** Shows a close button that emits `close`. Default: `false` */
  close?: boolean;
  /** Replaces the close button's `i-lucide-x` icon */
  closeIcon?: ButtonIcon;
  /** Accessible name of the close button. Default: `"Close"` */
  closeLabel?: string;
  actions?: AlertAction[];
}

export const SKELETON_SHAPES = ["text", "rect", "circle"] as const;
export type SkeletonShape = (typeof SKELETON_SHAPES)[number];

export interface SkeletonProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Element or component to render, e.g. `"li"`. Default: `"div"` */
  as?: string | Component;
  /** Default: `"rect"` */
  shape?: SkeletonShape;
  /** A CSS length, or a number in pixels. `circle` uses it as the diameter */
  width?: string | number;
  /** A CSS length, or a number in pixels */
  height?: string | number;
  /** Number of text lines, the last one shorter. Only for `shape="text"`. Default: `1` */
  lines?: number;
  /** Pulses the placeholder. Default: `true` */
  animated?: boolean;
  /** Accessible name announced while loading. Without it the placeholder is hidden from assistive technology */
  label?: string;
}

export interface LabelProps {
  /** Element or component to render, e.g. `"p"` or `"h3"`. Default: `"span"` */
  as?: string | Component;
  /** Default: `"md"` */
  size?: ComponentSize;
  label?: string | number;
  /** Text color. Default: `"neutral"` (a muted grey) */
  color?: ButtonColor;
  /** Leading icon */
  icon?: ButtonIcon;
  /** Trailing icon */
  trailingIcon?: ButtonIcon;
  /** Small capitals with wide letter spacing. Default: `false` */
  uppercase?: boolean;
}

export interface LoadingIndicatorProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** `true` starts the bar, `false` completes it. Left out, it follows the page load */
  loading?: boolean;
  /** Controls the bar from `0` to `100` instead of the automatic trickle */
  value?: number;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Accessible name of the bar. Default: `"Loading page"` */
  label?: string;
}

export const DATA_LIST_SIZES = ["sm", "md", "md-lg", "lg"] as const;

export type DataListSize = (typeof DATA_LIST_SIZES)[number];

export interface DataListItem {
  /** Name of the row, muted, at the start */
  label: string;
  /** Value of the row, emphasized, at the end */
  value?: string | number;
  /** Shows a copy button next to the label that copies the value. Needs a value. Default: `false` */
  copyable?: boolean;
}

export interface DataListProps {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  /** Heading above the rows */
  title?: string;
  /** Icon shown in a tinted tile next to the title */
  icon?: ButtonIcon;
  /** Color of the icon tile. Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  items?: DataListItem[];
  /** Default: `"md"` */
  size?: DataListSize;
  /** Lines between the rows. Default: `true` */
  divided?: boolean;
  /**
   * Keeps the label whole and cuts a long value with an ellipsis, showing the
   * full text as its `title`. A custom `value` slot needs its own truncating
   * element (e.g. `<span class="truncate">`) around the text, and the list's
   * parent needs `min-width: 0` when it is a flex item. Default: `false`
   */
  truncate?: boolean;
  /** Color of the copy button of a `copyable` row. Default: `"primary"` */
  copyColor?: ButtonColor;
  /** Accessible name of the copy button of a `copyable` row. Default: `"Copy"` */
  copyLabel?: string;
  /** Accessible name of that button right after copying. Default: `"Copied"` */
  copiedLabel?: string;
}

export const KEY_VALUE_SIZES = ["sm", "md", "md-lg", "lg"] as const;

export type KeyValueSize = (typeof KEY_VALUE_SIZES)[number];

export interface KeyValueProps {
  /** Name of the pair, muted */
  label?: string;
  /** Value of the pair, emphasized */
  value?: string | number;
  /** Default: `"md"` */
  size?: KeyValueSize;
  /** Puts the label and the value on one line, the value at the end, instead of stacking them. Default: `false` */
  inline?: boolean;
  /** Cuts a long value with an ellipsis, showing the full text as its `title`. Default: `false` */
  truncate?: boolean;
  /** Shows a copy button next to the value that copies it. Needs a value. Default: `false` */
  copyable?: boolean;
  /** Color of the copy button. Default: `"primary"` */
  copyColor?: ButtonColor;
  /** Accessible name of the copy button. Default: `"Copy"` */
  copyLabel?: string;
  /** Accessible name of that button right after copying. Default: `"Copied"` */
  copiedLabel?: string;
}

export interface SecretInputProps {
  /** The secret (`v-model`) */
  modelValue?: string | number | null;
  /** Default: `"md"` */
  size?: InputSize;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
  /** Shows a button that reveals and hides the secret. Default: `true` */
  revealable?: boolean;
  /** Shows a button that copies the secret. Default: `true` */
  copyable?: boolean;
  /** Accessible name of the reveal button. Default: `"Show"` */
  revealLabel?: string;
  /** Accessible name of the reveal button while the secret is shown. Default: `"Hide"` */
  hideLabel?: string;
  /** Accessible name of the copy button. Default: `"Copy"` */
  copyLabel?: string;
  /** Accessible name of the copy button right after copying. Default: `"Copied"` */
  copiedLabel?: string;
}

export interface StickyProps {
  /** Element or component to render. Default: `"div"` */
  as?: string | Component;
  /** Distance in px from the top of the viewport where it sticks. Default: `0`, or none when `bottom` is set */
  top?: number;
  /** Distance in px from the bottom of the viewport where it sticks, instead of the top */
  bottom?: number;
  /** `z-index` while it sticks. Default: `10` */
  zIndex?: number;
  /** Adds a shadow while it is stuck. Default: `false` */
  shadow?: boolean;
}

export interface OverflowListProps {
  /** Element or component to render. Default: `"div"` */
  as?: string | Component;
  /** The items, rendered by the `item` slot */
  items: readonly unknown[];
  /** Most items to show, however much room there is */
  max?: number;
  /** Accessible name of the "+N" button, after the count. Default: `"more"` */
  moreLabel?: string;
}

export const TABLE_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export const TABLE_BORDERS = ["none", "sm", "md", "lg"] as const;
export const TABLE_BREAKPOINTS = ["sm", "md", "lg", "xl"] as const;
export const TABLE_ALIGNS = ["start", "center", "end"] as const;
export const TABLE_SORT_DIRECTIONS = ["asc", "desc"] as const;

export type TableSize = (typeof TABLE_SIZES)[number];
export type TableBorder = (typeof TABLE_BORDERS)[number];
export type TableBreakpoint = (typeof TABLE_BREAKPOINTS)[number];
export type TableAlign = (typeof TABLE_ALIGNS)[number];
export type TableSortDirection = (typeof TABLE_SORT_DIRECTIONS)[number];

export type TableRow = Record<string, unknown>;

export interface TableColumn {
  /** Key of the value in each row. Also names the slots `cell-<key>` and `header-<key>` */
  key: string;
  /** Header text. Also the label of the cell when the table is stacked */
  label?: string;
  /** Text alignment, `"start"` follows the writing direction (RTL aware). Default: `"start"` */
  align?: TableAlign;
  /** Header becomes a button that sorts by this column */
  sortable?: boolean;
  /** CSS width of the column, e.g. `"8rem"` */
  width?: string;
  /** Hides the column below this breakpoint */
  hideBelow?: TableBreakpoint;
  /** Keeps the text of the cells on one line */
  nowrap?: boolean;
  /** Whether `useTableState` searches this column. Default: `true` */
  searchable?: boolean;
}

export interface TableSort {
  key: string;
  direction: TableSortDirection;
}

export interface TableProps<T extends object = TableRow> {
  /** Element or component to render, e.g. `"section"`. Default: `"div"` */
  as?: string | Component;
  columns: TableColumn[];
  data?: T[];
  /** Key in the row, or a function, that identifies it. Default: the row's index */
  rowKey?: string | ((row: T, index: number) => string | number);
  /** Title of the table, shown above it and used as its accessible name */
  caption?: string;
  /** Default: `"md"` */
  size?: TableSize;
  /** Strength of the outer border and the lines between rows: `"none"` removes them, `"sm"` `"md"` `"lg"` get stronger. Default: `"sm"` */
  border?: TableBorder;
  /** Alternating row backgrounds. Default: `false` */
  striped?: boolean;
  /** Highlights the row under the pointer. Default: `true` */
  hoverable?: boolean;
  /** Below this breakpoint every row becomes a card of `label: value` lines instead of scrolling sideways */
  stackBelow?: TableBreakpoint;
  /** CSS max height of the table; the header stays in view while the rows scroll, e.g. `"24rem"` */
  maxHeight?: string;
  /** Shows a spinner instead of the empty message, and dims the rows */
  loading?: boolean;
  /** Accessible name of the table when it has no `caption`. Default: `"Table"` */
  label?: string;
  /** Text shown when there are no rows. Default: `"No data"` */
  empty?: string;
  /** Text shown while loading without rows. Default: `"Loading…"` */
  loadingLabel?: string;
  /** Rows get a pointer, can be focused and emit `rowClick`. Default: `false` */
  clickable?: boolean;
  /** Sorted column (`v-model:sort`) */
  sort?: TableSort;
  /** The `data` is already sorted (e.g. by the server); the table only reports `update:sort`. Default: `false` */
  manualSort?: boolean;
  /** The items of a row's actions menu. The menu fills the `actionsKey` column unless it has its own `cell-<key>` slot; a row with no items gets an empty cell. Use an array of arrays for groups */
  rowActions?: (row: T, index: number) => MenuItem[] | MenuItem[][];
  /** Key of the column that holds the actions menu. Default: `"actions"` */
  actionsKey?: string;
  /** Accessible name and tooltip of the menu button. Default: `"Row actions"` */
  actionsLabel?: string;
  /** Icon of the menu button. Default: `"i-lucide-ellipsis-vertical"` */
  actionsIcon?: ButtonIcon;
  /** Props of the menu button, over its defaults (`variant: "ghost"`, `color: "neutral"`, `size: "xs"`), e.g. `{ size: "sm", variant: "outline" }` */
  actionsButton?: ButtonProps;
}
export interface TableQuery {
  search: string;
  filters: Record<string, unknown>;
  sort: TableSort | null;
  /** 1-based */
  page: number;
  /** `0` when the table is not paged */
  pageSize: number;
}

export type TableEmptyKind = "none" | "no-data" | "no-results";

export interface TableStateOptions<T extends object = TableRow> {
  /** The columns of the table: the sortable ones fill the sort menu, the others are searched unless `searchable: false` */
  columns: MaybeRefOrGetter<TableColumn[]>;
  /** The filters of the filter bar */
  filters?: MaybeRefOrGetter<FilterBarFilter[]>;
  /** Rows per page. Without it the table is not paged. A ref lets the user change it */
  pageSize?: number | Ref<number>;
  /** Fields the search looks at. Default: every column that is not `searchable: false` */
  searchKeys?: string[];
  /** Replaces `searchKeys`: the text of a row the search looks at, e.g. a name and an email together */
  searchText?: (row: T) => string;
  /** A matcher for the filter with that key, instead of the built-in rule */
  match?: Record<string, (row: T, value: unknown) => boolean>;
  /** Replaces the search and every filter */
  filterFn?: (row: T, value: FilterBarValue) => boolean;
  /** The data is already filtered, sorted and paged (by a server): the rows are left as they are. Default: `false` */
  manual?: boolean;
  /** The number of rows over all the pages in `manual` mode. Default: the length of the data */
  total?: MaybeRefOrGetter<number>;
  /** The starting search, filters, sort and page */
  initial?: { filter?: Partial<FilterBarValue>; page?: number };
  /** Your own refs (e.g. kept in the URL) instead of the ones the composable creates */
  filter?: Ref<FilterBarValue>;
  page?: Ref<number>;
  /** Messages for `bind.table.empty`. Default: `"No data"` and `"No results"` */
  empty?: { noData?: string; noResults?: string };
}

export interface TableState<T extends object = TableRow> {
  /** The search, the filters and the sort. Replace it, don't mutate it */
  filter: Ref<FilterBarValue>;
  /** The sorted column. It is the sort of `filter` */
  sort: WritableComputedRef<TableSort | undefined>;
  /** The current page, 1-based and always within the pages. Setting it moves to that page */
  page: WritableComputedRef<number>;
  pageSize: Ref<number>;
  /** The rows of the current page */
  rows: ComputedRef<T[]>;
  /** Every row that matches, sorted, before paging */
  filtered: ComputedRef<T[]>;
  /** The number of rows over all the pages */
  total: ComputedRef<number>;
  pageCount: ComputedRef<number>;
  /** The rows shown, 1-based: `from` and `to` are `0` when there are none */
  range: ComputedRef<{ from: number; to: number }>;
  /** A search or a filter is set */
  active: ComputedRef<boolean>;
  /** Why there are no rows: nothing to show, or nothing matches the search and filters. `"none"` when there are rows */
  emptyKind: ComputedRef<TableEmptyKind>;
  /** Everything a server needs to answer (use with `manual`) */
  query: ComputedRef<TableQuery>;
  /** Clears the search, the filters, the sort and goes to page 1 */
  reset: () => void;
  /** Clears the search and the filters and keeps the sort */
  clearFilters: () => void;
  /** Props and listeners to spread with `v-bind` on `NFilterBar`, `NTable` and `NPagination` */
  bind: {
    filterBar: {
      modelValue: FilterBarValue;
      "onUpdate:modelValue": (value: FilterBarValue | undefined) => void;
      filters: FilterBarFilter[];
      sortOptions: FilterBarSortOption[];
    };
    table: {
      columns: TableColumn[];
      data: T[];
      sort: TableSort | undefined;
      "onUpdate:sort": (sort: TableSort | undefined) => void;
      empty: string;
    };
    pagination: {
      modelValue: number;
      "onUpdate:modelValue": (page: number) => void;
      total: number;
      pageSize: number;
    };
  };
}

export const CHIP_SIZES = BUTTON_SIZES;
export const CHIP_POSITIONS = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
] as const;

export type ChipSize = ButtonSize;
export type ChipPosition = (typeof CHIP_POSITIONS)[number];

export interface ChipProps {
  /** Text or count shown in the chip. Without it the chip is a dot */
  text?: string | number;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: ChipSize;
  /** Corner of the content the chip sits on. Default: `"top-right"` */
  position?: ChipPosition;
  /** Moves the chip inside the content's box, for content that clips its overflow. Default: `false` */
  inset?: boolean;
  /** Renders just the chip, without wrapping content or positioning. Default: `false` */
  standalone?: boolean;
  /** Hides the chip when `false`. Default: `true` */
  show?: boolean;
}

export interface ButtonProps {
  /** Element or component to render, e.g. `"a"` or `NoofpiLink`. Default: `"button"` */
  as?: string | Component;
  /** Native `type` of a `<button>`. Default: `"button"` */
  type?: "button" | "submit" | "reset";
  label?: string;
  /** Default: `"solid"` */
  variant?: ButtonVariant;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"md"`. Responsive: `{ base: "sm", md: "lg" }` */
  size?: Responsive<ButtonSize>;
  /** Default: `"rounded"`. Responsive: `{ base: "rounded", md: "pill" }` */
  shape?: Responsive<ButtonShape>;
  /** A glass look on top of the variant's colors: a light rim, depth, a colored shadow and a sheen on hover. `ghost` and `link` stay flat. Default: `button.glass` of the `NConfigProvider`, or its `glass.enable`, or `false` */
  glass?: boolean;
  /** `false` removes the drop shadow and the glow of the `glass` look. Default: `button.glassShadow` of the `NConfigProvider`, or its `glass.shadow`, or `true` */
  glassShadow?: boolean;
  /** `false` removes the hover sheen of the `glass` look. Default: `button.glassSheen` of the `NConfigProvider`, or its `glass.sheen`, or `true` */
  glassSheen?: boolean;
  /** `false` stops a `glass` button lifting 1px on hover. Default: `button.glassLift` of the `NConfigProvider`, or `true` */
  glassLift?: boolean;
  /** Full width. Responsive: `{ base: true, md: false }` */
  block?: Responsive<boolean>;
  /** Leading icon */
  icon?: ButtonIcon;
  /** Trailing icon */
  trailingIcon?: ButtonIcon;
  /** Shows a spinner instead of the leading icon and disables the button */
  loading?: boolean;
  /** Replaces the built-in spinner */
  loadingIcon?: ButtonIcon;
  disabled?: boolean;
  /** Tooltip text, or `NTooltip` props such as `{ text, placement, delay }`. An empty text shows none, so it can follow the state: `:tooltip="reason"`. Wraps the button in an `NTooltip`, which also works while it is disabled */
  tooltip?: string | ButtonTooltip;
}

export type ButtonTooltip = Omit<TooltipProps, "disabled" | "open">;

/**
 * The `NButton` props that `NConfigProvider`'s `button` can set for every button inside it. They apply to
 * buttons only, the other controls have their own config
 */
export type ButtonDefaults = Pick<
  ButtonProps,
  | "variant"
  | "color"
  | "size"
  | "shape"
  | "glass"
  | "glassShadow"
  | "glassSheen"
  | "glassLift"
>;

/** The glass look of controls other than buttons */
export interface GlassProps {
  /** A light rim, depth and a background blur. Default: the component's `glass` of the `NConfigProvider`, or its `glass.enable`, or `false` */
  glass?: boolean;
  /** `false` removes the drop shadow and the glow of the `glass` look. Default: the component's `glassShadow` of the `NConfigProvider`, or its `glass.shadow`, or `true` */
  glassShadow?: boolean;
}

/** The glass look of controls with a hover sheen */
export interface SheenGlassProps extends GlassProps {
  /** `false` removes the hover sheen of the `glass` look. Default: the component's `glassSheen` of the `NConfigProvider`, or its `glass.sheen`, or `true` */
  glassSheen?: boolean;
}

/** The glass defaults of every supported component inside an `NConfigProvider`, its own config wins */
export interface GlassConfig {
  /** The glass look. Default: `false` */
  enable?: boolean;
  /** The drop shadow and the glow of the glass look. Default: `true` */
  shadow?: boolean;
  /** The sweeping light on hover, where the effect exists. Default: `true` */
  sheen?: boolean;
}

/** `switch` of `NConfigProvider` */
export interface SwitchDefaults extends GlassProps {
  size?: SwitchSize;
  color?: ButtonColor;
}

/** `checkbox` of `NConfigProvider`, also for the checkboxes of an `NCheckboxGroup` */
export interface CheckboxDefaults extends GlassProps {
  size?: ComponentSize;
  color?: ButtonColor;
}

interface ChoiceGroupDefaults extends SheenGlassProps {
  size?: ButtonSize;
  color?: ButtonColor;
  /** Variant of the unchecked buttons, with `buttons` */
  variant?: ButtonVariant;
  /** Variant of the checked buttons, with `buttons` */
  checkedVariant?: ButtonVariant;
}

/** `checkboxGroup` of `NConfigProvider` */
export type CheckboxGroupDefaults = ChoiceGroupDefaults;

/** `radioGroup` of `NConfigProvider` */
export type RadioGroupDefaults = ChoiceGroupDefaults;

/** `pagination` of `NConfigProvider` */
export interface PaginationDefaults extends SheenGlassProps {
  size?: PaginationSize;
  color?: ButtonColor;
}

/** `accessibility` of `NConfigProvider` */
export interface AccessibilityDefaults extends SheenGlassProps {
  size?: ComponentSize;
}

/** `carousel` of `NConfigProvider` */
export interface CarouselDefaults extends SheenGlassProps {
  size?: ComponentSize;
  color?: ButtonColor;
}

/** `calendar` of `NConfigProvider`, also for the calendars of the date pickers */
export interface CalendarDefaults extends SheenGlassProps {
  size?: ComponentSize;
  color?: ButtonColor;
}

/** `numberInput` of `NConfigProvider` */
export interface NumberInputDefaults extends SheenGlassProps {
  size?: InputSize;
}

/** `tabs` of `NConfigProvider` */
export interface TabsDefaults extends SheenGlassProps {
  size?: ComponentSize;
  color?: ButtonColor;
  variant?: TabsVariant;
  track?: TabsTrack;
}

/** `scrollToTop` of `NConfigProvider` */
export type ScrollToTopDefaults = Pick<
  ButtonProps,
  | "variant"
  | "color"
  | "size"
  | "shape"
  | "glass"
  | "glassShadow"
  | "glassSheen"
  | "glassLift"
>;

export const HEADER_SHADOWS = [
  "none",
  "sm",
  "md",
  "lg",
  "xl",
  "scroll",
] as const;
export const HEADER_BREAKPOINTS = ["sm", "md", "lg", "xl"] as const;
export const HEADER_NAV_ALIGNS = ["left", "center", "right"] as const;

/** `"scroll"` adds a `md` shadow once the page is scrolled */
export type HeaderShadow = (typeof HEADER_SHADOWS)[number];
export type HeaderBreakpoint = (typeof HEADER_BREAKPOINTS)[number];
export type HeaderNavAlign = (typeof HEADER_NAV_ALIGNS)[number];

export interface HeaderItem {
  label: string;
  /** Link target: `href` of an `<a>`, or `to` of `linkAs` (e.g. `NuxtLink`) */
  to?: string;
  icon?: ButtonIcon;
  /** Fallback current-page marker. A matching URL takes priority, so a stale fallback does not stay active. */
  active?: boolean;
  disabled?: boolean;
  target?: string;
}

export interface HeaderButton extends ButtonProps {
  /** Link target, like `HeaderItem.to`. Renders the button as `linkAs` */
  to?: string;
  /** Required for an icon-only button */
  "aria-label"?: string;
  onClick?: (event: MouseEvent) => void;
}

export interface HeaderProps {
  /** Default: the `size` of the `NDashboard` around it, or `header.size` of the `NConfigProvider`, or its `size`, or `"md"` */
  size?: ComponentSize;
  /** Brand text next to the logo */
  title?: string;
  /** Logo icon: an Iconify class, other class name, or a Vue component. Use the `logo` slot for an image */
  logo?: ButtonIcon;
  /** Where the logo links to. Default: `"/"` */
  to?: string;
  /** Navigation links */
  items?: HeaderItem[];
  /** Buttons on the right. They stay in the bar on phones too; only the navigation goes in the mobile menu */
  buttons?: HeaderButton[];
  /** `true` is `"md"`. Default: `header.shadow` of the `NConfigProvider`, or `false` */
  shadow?: boolean | HeaderShadow;
  /** Stick to the top of the viewport. Default: `header.sticky` of the `NConfigProvider`, or `false` */
  sticky?: boolean;
  /** Bottom border. Default: `header.border` of the `NConfigProvider`, or `true` */
  border?: boolean;
  /** Keeps the content within `--n-header-max-w` (80rem) and centers it. Default: `header.container` of the `NConfigProvider`, or `true` */
  container?: boolean;
  /** Size of the navigation link icons, any CSS length, e.g. `"1.375em"`. Default: `header.iconSize` of the `NConfigProvider`, or the font size of the links (the `--n-header-icon-size` token) */
  iconSize?: string;
  /** Background in light mode, any CSS color, e.g. `"transparent"`. Default: `header.background` of the `NConfigProvider`, or the `--n-header-bg` token */
  background?: string;
  /** Background in dark mode, any CSS color. Default: `header.darkBackground` of the `NConfigProvider`, or the dark `--n-header-bg` token */
  darkBackground?: string;
  /** Width from which the navigation is shown instead of the menu button. Default: `header.breakpoint` of the `NConfigProvider`, or `"md"` */
  breakpoint?: HeaderBreakpoint;
  /** Where the navigation sits in the bar: next to the logo, centered between the logo and the buttons, or next to the buttons. Default: `header.navAlign` of the `NConfigProvider`, or `"left"` */
  navAlign?: HeaderNavAlign;
  /** Element or component of the links, e.g. `NuxtLink`. Default: `header.linkAs` of the `NConfigProvider`, or `"a"` */
  linkAs?: string | Component;
  /** Accessible name of the navigation. Default: `"Main"` */
  navLabel?: string;
  /** Accessible name of the menu button. Default: `"Menu"` */
  menuLabel?: string;
  /** Accessible name of the sidebar button, shown inside an `NDashboard`. Default: `"Sidebar"` */
  sidebarLabel?: string;
  /** Icon of the sidebar button while the sidebar is closed, shown inside an `NDashboard`. Default: `"i-lucide-panel-left"` */
  sidebarIcon?: ButtonIcon;
  /** Icon of the sidebar button while the sidebar is open. Default: `"i-lucide-panel-left-close"` */
  sidebarOpenIcon?: ButtonIcon;
  /** Mobile menu state (`v-model:open`) */
  open?: boolean;
}

/** The `NHeader` props that `NConfigProvider`'s `header` can set for every header inside it */
export type HeaderDefaults = Pick<
  HeaderProps,
  | "size"
  | "sticky"
  | "border"
  | "container"
  | "linkAs"
  | "navAlign"
  | "breakpoint"
  | "shadow"
  | "iconSize"
  | "background"
  | "darkBackground"
>;

export const DASHBOARD_BREAKPOINTS = ["sm", "md", "lg", "xl"] as const;

export type DashboardBreakpoint = (typeof DASHBOARD_BREAKPOINTS)[number];

export const DASHBOARD_SCROLLBARS = [
  "auto",
  "stable",
  "thin",
  "hidden",
] as const;

export type DashboardScrollbar = (typeof DASHBOARD_SCROLLBARS)[number];

export interface DashboardProps {
  /** When set, also the size of the `NHeader` and `NSidebar` inside, unless they set their own. Default: `"md"` */
  size?: ComponentSize;
  /** Width from which the sidebar is always visible instead of opened by the header's button. Default: `"lg"` */
  breakpoint?: DashboardBreakpoint;
  /** Scrollbar of the main area: `"stable"` always reserves its space so the content doesn't shift, `"thin"` makes it thin, `"hidden"` hides it. Default: `"auto"` */
  scrollbar?: DashboardScrollbar;
  /** Vertical padding of the main area, any CSS length, e.g. `"0"` or `"1rem"`. Defaults to the padding set by `size` */
  paddingY?: string;
  /** Background in light mode, any CSS color, e.g. `"white"`. Default: the `--n-dashboard-bg` token */
  background?: string;
  /** Background in dark mode, any CSS color. Default: the dark `--n-dashboard-bg` token */
  darkBackground?: string;
  /** Mobile sidebar state (`v-model:open`) */
  open?: boolean;
}

export interface SidebarGroup {
  /** Heading of the group */
  label?: string;
  items: HeaderItem[];
}

export interface SidebarProps {
  /** Default: the `size` of the `NDashboard` around it, or `"md"` */
  size?: ComponentSize;
  /** Links shown first, without a heading */
  items?: HeaderItem[];
  /** Links under headings */
  groups?: SidebarGroup[];
  /** Right border. Default: `true` */
  border?: boolean;
  /** Size of the link icons, any CSS length, e.g. `"1.375em"`. Default: the font size of the links (the `--n-sidebar-icon-size` token) */
  iconSize?: string;
  /** Shows a button that collapses the sidebar to a rail of icons. In an `NDashboard` only from its breakpoint up. Default: `false` */
  collapsible?: boolean;
  /** Collapsed state (`v-model:collapsed`), only used with `collapsible`. Default: `false` */
  collapsed?: boolean;
  /** Element or component of the links, e.g. `NuxtLink`. Default: `"a"` */
  linkAs?: string | Component;
  /** Accessible name of the navigation. Default: `"Sidebar"` */
  label?: string;
  /** Accessible name of the collapse button. Default: `"Collapse sidebar"` */
  collapseLabel?: string;
  /** Accessible name of the expand button. Default: `"Expand sidebar"` */
  expandLabel?: string;
}

export const INBOX_BREAKPOINTS = ["sm", "md", "lg", "xl"] as const;

/** Widths of the inbox itself (not the viewport) from which a layout switches from one pane at a time to side by side */
export type InboxBreakpoint = (typeof INBOX_BREAKPOINTS)[number];

export interface InboxProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Whether a message is open (`v-model:open`). The list fills the inbox until one is, then the reader opens next to it. Default: `false` */
  open?: boolean;
  /** Whether the reader takes over the whole width, hiding the list (`v-model:expanded`). Closing the message resets it. Default: `false` */
  expanded?: boolean;
  /** Whether the `rail` slot is shown (`v-model:rail`). Default: `true` */
  rail?: boolean;
  /** Inbox width from which the list and the reader sit side by side. Narrower, only one is shown at a time. Default: `"lg"` */
  breakpoint?: InboxBreakpoint;
  /** Inbox width from which the rail is shown. Narrower, it is hidden. Default: `"xl"` */
  railBreakpoint?: InboxBreakpoint;
  /** Outer border and rounded corners. Default: `true` */
  border?: boolean;
  /** Accessible name of the inbox. Default: `"Inbox"` */
  label?: string;
  /** Accessible name of the button that goes back to the list. Default: `"Back to list"` */
  backLabel?: string;
  /** Accessible name of the button that closes the message. Default: `"Close message"` */
  closeLabel?: string;
  /** Accessible name of the button that gives the message the whole width. Default: `"Full width"` */
  expandLabel?: string;
  /** Accessible name of the button that brings the list back. Default: `"Show list"` */
  restoreLabel?: string;
  /** Accessible name of the button that shows the rail. Default: `"Show folders"` */
  showRailLabel?: string;
  /** Accessible name of the button that hides the rail. Default: `"Hide folders"` */
  hideRailLabel?: string;
  /** Icon of the button that hides the rail. Default: `"i-lucide-panel-left-close"` */
  hideRailIcon?: ButtonIcon;
  /** Icon of the button that shows the rail. Default: `"i-lucide-panel-left-open"` */
  showRailIcon?: ButtonIcon;
}

export const MAIN_HEIGHT_SUBTRACTS = ["none", "header"] as const;
/** What `NMain` takes off the screen height: nothing, or the `NHeader` before it */
export type MainHeightSubtract = (typeof MAIN_HEIGHT_SUBTRACTS)[number];

export const FOOTER_BRAND_ALIGNS = ["left", "right"] as const;
export const FOOTER_COPYRIGHT_ALIGNS = ["left", "center", "right"] as const;

/** Which side of the link columns the brand sits on, once the footer is at least `28rem` wide. Narrower, everything is centered */
export type FooterBrandAlign = (typeof FOOTER_BRAND_ALIGNS)[number];
export type FooterCopyrightAlign = (typeof FOOTER_COPYRIGHT_ALIGNS)[number];

export interface FooterColumn {
  title?: string;
  items: HeaderItem[];
}

export type FooterButton = HeaderButton;

export interface FooterProps {
  /** Default: `footer.size` of the `NConfigProvider`, or its `size`, or `"md"` */
  size?: ComponentSize;
  /** Brand text next to the logo */
  title?: string;
  /** Logo icon: an Iconify class, other class name, or a Vue component. Use the `brand` slot for an image */
  logo?: ButtonIcon;
  /** Where the logo links to. Default: `"/"` */
  to?: string;
  /** Short text under the brand */
  description?: string;
  /** Link columns, side by side */
  columns?: FooterColumn[];
  /** Icon buttons under the brand, e.g. social links */
  buttons?: FooterButton[];
  /** Text of the bottom bar */
  copyright?: string;
  /** Which side of the columns the brand sits on, once the footer is at least `28rem` wide. Default: `footer.brandAlign` of the `NConfigProvider`, or `"left"` */
  brandAlign?: FooterBrandAlign;
  /** Where the copyright sits once the footer is at least `28rem` wide (it's centered below that). Default: `footer.copyrightAlign` of the `NConfigProvider`, or `"left"` */
  copyrightAlign?: FooterCopyrightAlign;
  /** Top border. Default: `footer.border` of the `NConfigProvider`, or `true` */
  border?: boolean;
  /** Stays at the bottom of the screen while scrolling, keeping its place in the page. Default: `footer.sticky` of the `NConfigProvider`, or `false` */
  sticky?: boolean;
  /** Stays at the bottom of the screen, taking no space, so it covers what is behind it. Wins over `sticky`. Default: `footer.fixed` of the `NConfigProvider`, or `false` */
  fixed?: boolean;
  /** Keeps the content within `--n-footer-max-w` (`80rem`) and centers it. Default: `footer.container` of the `NConfigProvider`, or `true` */
  container?: boolean;
  /** Element or component of the links, e.g. `NuxtLink`. Default: `footer.linkAs` of the `NConfigProvider`, or `"a"` */
  linkAs?: string | Component;
}

/** The `NFooter` props that `NConfigProvider`'s `footer` can set for every footer inside it */
export type FooterDefaults = Pick<
  FooterProps,
  | "size"
  | "sticky"
  | "border"
  | "container"
  | "linkAs"
  | "brandAlign"
  | "copyrightAlign"
  | "fixed"
>;

/** The part of a Zod issue that `NForm` reads */
export interface FormIssue {
  path: readonly PropertyKey[];
  message: string;
}

/** Messages by field path (`"user.email"`, `"tags.0"`); issues about the whole value are under `""`. Same as noofpi's */
export type FormErrors = Record<string, string[]>;

/** Any schema with a Zod-style `safeParse` (Zod 3 and 4) */
export interface FormSchema<T> {
  safeParse(
    value: unknown,
  ):
    | { success: true; data: T }
    | { success: false; error: { issues: readonly FormIssue[] } };
}

/** What `NForm` needs from noofpi's `useDoofpiForm()` result */
export interface NoofpiFormLike {
  errors: Ref<FormErrors>;
  failure: Ref<string | null>;
  submitting: Ref<boolean>;
  submit(): Promise<
    { ok: true; result: unknown } | { ok: false; errors: FormErrors }
  >;
  validate(): boolean;
  reset(): void;
}

export interface FormProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** The result of `useDoofpiForm(schema, { initial, onSubmit })` */
  form?: NoofpiFormLike;
  /** A Zod schema validated against `state` on submit. Ignored with `form` */
  schema?: FormSchema<unknown>;
  /** The reactive values to validate. Ignored with `form` */
  state?: object;
  disabled?: boolean;
}

export interface AuthField {
  /** Key in the values and path in the schema */
  name: string;
  /** `"checkbox"` renders a checkbox with the `label` beside it; anything else is an `<input type>`. Default: `"text"` */
  type?: "text" | "email" | "password" | "tel" | "url" | "checkbox";
  label?: string;
  placeholder?: string;
  autocomplete?: string;
  description?: string;
  help?: string;
  required?: boolean;
  /** Icon before the text (an icon class or a component) */
  icon?: ButtonIcon;
  /** Icon after the text. Ignored for a `revealable` password field */
  trailingIcon?: ButtonIcon;
  /** Adds an eye button that shows or hides the text of a `"password"` field */
  revealable?: boolean;
}

export interface AuthProvider {
  label: string;
  icon?: ButtonIcon;
  onClick?: () => void;
  disabled?: boolean;
}

/** Extra classes for the elements inside `NAuthForm` */
export interface AuthFormUi {
  title?: string;
  description?: string;
  /** The `error` message of the form */
  alert?: string;
  submit?: string;
}

/**
 * How the message under a field takes room: `push` adds a line when it appears, `float` sits in the gap
 * under the field (with `help`, in its place), `reserve` always keeps a line for it
 */
export const FIELD_ERROR_LAYOUTS = ["push", "float", "reserve"] as const;
export type FieldErrorLayout = (typeof FIELD_ERROR_LAYOUTS)[number];

/**
 * Where the `error` of `NAuthForm` goes: `push` above the submit button, `reserve` the same with its space
 * always kept, `below` under the button
 */
export const ALERT_PLACEMENTS = ["push", "reserve", "below"] as const;
export type AlertPlacement = (typeof ALERT_PLACEMENTS)[number];

export const CHOICE_ORIENTATIONS = ["vertical", "horizontal"] as const;
export type ChoiceOrientation = (typeof CHOICE_ORIENTATIONS)[number];

export const PIN_INPUT_TYPES = ["numeric", "alphanumeric"] as const;
export type PinInputType = (typeof PIN_INPUT_TYPES)[number];

export const INPUT_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type InputSize = (typeof INPUT_SIZES)[number];

/** The sizes of the components with a plain `"sm"`, `"md"` or `"lg"` scale */
export type ComponentSize = InputSize;

export interface TagsInputProps {
  /** Default: `"md"` */
  size?: InputSize;
  /** Shown while there are no tags and nothing is typed */
  placeholder?: string;
  /** Native `name`: one hidden input per tag submits them with a surrounding `<form>` */
  name?: string;
  /** Mark invalid without an `NFormField` around it */
  invalid?: boolean;
  disabled?: boolean;
  /** Accessible name when there is no `NFormField` label */
  label?: string;
  /** Maximum number of tags. Further ones are refused */
  max?: number;
  /** Typing (or pasting) one of these characters ends a tag. `Enter` always does. Default: `[","]` */
  delimiters?: readonly string[];
  /** Accept the same tag twice. Default: `false` */
  allowDuplicates?: boolean;
  /** Turn the text left in the field into a tag when it loses focus. Default: `false` */
  addOnBlur?: boolean;
  /** Return `false` to refuse a tag. A refused tag stays in the field */
  validate?: (tag: string) => boolean;
  /** Default: `"subtle"` */
  variant?: BadgeVariant;
  /** Default: `"primary"` */
  color?: ButtonColor;
  /** Prefix of the accessible name of a remove button, followed by the tag. Default: `"Remove"` */
  removeLabel?: string;
}

/** One option of `NCheckboxGroup` or `NRadioGroup` */
export interface ChoiceItem {
  label: string;
  value: unknown;
  /** Text under the label (ignored with `buttons`) */
  description?: string;
  disabled?: boolean;
}

/** One item of `NToggleGroup` */
export interface ToggleGroupItem {
  /** What the `v-model` holds when this item is on */
  value: unknown;
  label?: string;
  icon?: ButtonIcon;
  /** Accessible name. Needed for an item with an `icon` and no `label` */
  ariaLabel?: string;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  items: readonly ToggleGroupItem[];
  /** The selected value, or an array of them with `multiple` (`v-model`) */
  modelValue?: unknown;
  /** Any number of items can be on. Default: `false` (exactly one) */
  multiple?: boolean;
  /** Default: `"horizontal"` */
  orientation?: ChoiceOrientation;
  /** Default: `"md"` */
  size?: ButtonSize;
  /** Default: `"primary"` */
  color?: ButtonColor;
  /** Default: `"rounded"` */
  shape?: ButtonShape;
  /** Default: `"ghost"` */
  variant?: ButtonVariant;
  /** The variant of a selected segment. Default: `"solid"` */
  checkedVariant?: ButtonVariant;
  /** Draw the border and padding around the segments. Default: `true` */
  bordered?: boolean;
  /** Fill the width, the segments sharing it equally. Default: `false` */
  block?: boolean;
  /** Mark invalid without an `NFormField` around it */
  invalid?: boolean;
  disabled?: boolean;
  /** Accessible name of the group */
  label?: string;
}

/** One option of `NSelect` and `NCombobox` */
export interface SelectItem extends ChoiceItem {
  icon?: ButtonIcon;
}

export interface ComboboxProps {
  /** Default: `"md"` */
  size?: InputSize;
  items: readonly SelectItem[];
  /** Shown while the input is empty */
  placeholder?: string;
  /** Native `name`: a hidden input submits the selected value with a surrounding `<form>` */
  name?: string;
  /** Mark invalid without an `NFormField` around it */
  invalid?: boolean;
  disabled?: boolean;
  /** Accessible name when there is no `NFormField` label */
  label?: string;
  /** Filters the options by label while typing. Turn it off to filter them yourself with `v-model:search-term`. Default: `true` */
  filter?: boolean;
  /** Shows a button that clears the selection. Default: `false` */
  clearable?: boolean;
  /** Shown in the list when no option matches. Default: `"No results"` */
  emptyText?: string;
  /** Accessible name of the clear button. Default: `"Clear"` */
  clearLabel?: string;
}

export interface SelectProps {
  /** Default: `"md"` */
  size?: InputSize;
  items: readonly SelectItem[];
  /** Shown while nothing is selected */
  placeholder?: string;
  /** Native `name`: a hidden input submits the selected value with a surrounding `<form>` */
  name?: string;
  /** Mark invalid without an `NFormField` around it */
  invalid?: boolean;
  disabled?: boolean;
  /** Accessible name when there is no `NFormField` label */
  label?: string;
  /** Several options can be selected: `v-model` is an array of values and the list stays open while picking. Default: `false` */
  multiple?: boolean;
  /** With `multiple`: shows the chosen options as badges instead of comma-separated text. Default: `false` */
  badges?: boolean;
  /** Default: `"subtle"` */
  badgeVariant?: BadgeVariant;
  /** Default: `"primary"` */
  badgeColor?: ButtonColor;
}

/** A date range of `NCalendar` and `NDatePicker`: `YYYY-MM-DD` strings. `end` is `null` until the range is complete */
export interface DateRange {
  start: string | null;
  end: string | null;
}

export interface CalendarProps extends SheenGlassProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** A `YYYY-MM-DD` string, or a `DateRange` with `range` (`v-model`) */
  modelValue?: string | DateRange | null;
  /** Selects a start and an end date. Default: `false` */
  range?: boolean;
  /** Earliest selectable date (`YYYY-MM-DD`) */
  min?: string;
  /** Latest selectable date (`YYYY-MM-DD`) */
  max?: string;
  /** Marks individual dates (`YYYY-MM-DD`) as unselectable */
  isDateDisabled?: (date: string) => boolean;
  /** First day of the week, `0` (Sunday) to `6`. Default: `0` */
  weekStart?: number;
  /** BCP 47 tag of the month, weekday and date names. Default: the browser's */
  locale?: string;
  /** Accessible name of the calendar. Default: `"Calendar"` */
  label?: string;
  /** Accessible name of the previous month button. Default: `"Previous month"` */
  prevLabel?: string;
  /** Accessible name of the next month button. Default: `"Next month"` */
  nextLabel?: string;
  disabled?: boolean;
}

export interface DatePickerProps extends Omit<
  CalendarProps,
  "label" | "disabled" | "glass" | "glassShadow"
> {
  /** Default: `"md"` */
  size?: InputSize;
  /** Shown while no date is selected */
  placeholder?: string;
  /** Native `name`: a hidden input submits the date with a surrounding `<form>` (with `range`, `<name>-start` and `<name>-end`) */
  name?: string;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
  disabled?: boolean;
  /** Accessible name when there is no `NFormField` label */
  label?: string;
  /** Options of the formatted date in the trigger. Default: `{ dateStyle: "medium" }` */
  format?: Intl.DateTimeFormatOptions;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export interface DateTimePickerProps extends Omit<
  DatePickerProps,
  "modelValue" | "range" | "min" | "max" | "format"
> {
  /** A wall-clock `YYYY-MM-DDTHH:mm` string (`YYYY-MM-DDTHH:mm:ss` with `seconds`), without a time zone (`v-model`). Empty is `null` */
  modelValue?: string | null;
  /** Accent of the focus ring, of the calendar and of the selected time. Default: `"primary"` */
  color?: ButtonColor;
  /** Earliest selectable date and time (`YYYY-MM-DDTHH:mm`; a plain `YYYY-MM-DD` starts that day) */
  min?: string;
  /** Latest selectable date and time (`YYYY-MM-DDTHH:mm`; a plain `YYYY-MM-DD` ends that day) */
  max?: string;
  /** Options of the formatted date and time in the trigger. Default: `{ dateStyle: "medium", timeStyle: "short" }` (`"medium"` with `seconds`) */
  format?: Intl.DateTimeFormatOptions;
  /** 12-hour clock with an AM/PM column. Default: what `locale` uses, 24-hour when that is unknown */
  hour12?: boolean;
  /** Distance between the selectable minutes. It must divide 60 (1, 2, 5, 10, 15, 20, 30), otherwise it is 1. Default: `1` */
  minuteStep?: number;
  /** Adds a seconds column: the value then carries seconds. Default: `false` */
  seconds?: boolean;
  /** Time a picked date gets while no time was chosen: `HH:mm`, `HH:mm:ss`, or `"now"` for the current time rounded down to `minuteStep`. It is moved into `min` and `max` when needed. Default: `"00:00"` */
  defaultTime?: string;
  /** IANA time zone (`"Europe/Berlin"`) whose short name is shown next to the time. The value stays a wall-clock time: nothing is converted */
  timeZone?: string;
  /** Adds a button that clears the value. Default: `false` */
  clearable?: boolean;
  /** Accessible name of the time section. Default: `"Time"` */
  timeLabel?: string;
  /** Default: `"Hours"` */
  hourLabel?: string;
  /** Default: `"Minutes"` */
  minuteLabel?: string;
  /** Default: `"Seconds"` */
  secondLabel?: string;
  /** Default: `"AM/PM"` */
  periodLabel?: string;
  /** Label of the button that picks the current date and time. Default: `"Now"` */
  nowLabel?: string;
  /** Default: `"Clear"` */
  clearLabel?: string;
  /** Default: `"Done"` */
  doneLabel?: string;
}

export const COLOR_PICKER_FORMATS = ["hex", "rgb", "hsl"] as const;

export type ColorPickerFormat = (typeof COLOR_PICKER_FORMATS)[number];

export interface ColorPickerProps {
  /** Default: `"md"` */
  size?: InputSize;
  /** The color (`v-model`) as a CSS string: `#rrggbb`, `rgb()` or `hsl()`. Empty until one is picked */
  modelValue?: string | null;
  /** Accent of the focus ring and of the panel. Default: `"primary"` */
  color?: ButtonColor;
  /** Syntax of the `v-model` value. Default: `"hex"` */
  format?: ColorPickerFormat;
  /** Adds an opacity slider: the value then carries an alpha (`#rrggbbaa`, `rgba()`, `hsla()`). Default: `false` */
  alpha?: boolean;
  /** Colors to pick with one click (any CSS color the picker reads) */
  swatches?: string[];
  /** Renders the panel in place, without the trigger and popover. Default: `false` */
  inline?: boolean;
  /** Shown while no color is selected */
  placeholder?: string;
  /** Native `name`: a hidden input submits the color with a surrounding `<form>` */
  name?: string;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
  disabled?: boolean;
  /** Accessible name when there is no `NFormField` label */
  label?: string;
  /** Open state (`v-model:open`) */
  open?: boolean;
  /** Accessible name of the saturation and brightness area. Default: `"Color"` */
  areaLabel?: string;
  /** Accessible name of the hue slider. Default: `"Hue"` */
  hueLabel?: string;
  /** Accessible name of the opacity slider. Default: `"Opacity"` */
  alphaLabel?: string;
  /** Accessible name of the text field. Default: `"Color value"` */
  inputLabel?: string;
}

export const ACCORDION_TYPES = ["single", "multiple"] as const;
export type AccordionType = (typeof ACCORDION_TYPES)[number];

export const ACCORDION_VARIANTS = ["line", "outline"] as const;
export type AccordionVariant = (typeof ACCORDION_VARIANTS)[number];

/** One section of `NAccordion` */
export interface AccordionItem {
  label: string;
  /** Identifies the section: the `v-model`, and the name of its content slot */
  value: string | number;
  icon?: ButtonIcon;
  /** Text shown in the panel when there is no slot for it */
  content?: string;
  disabled?: boolean;
}

export interface AccordionProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  items: readonly AccordionItem[];
  /** `"single"` keeps one section open, `"multiple"` lets any number be open. Default: `"single"` */
  type?: AccordionType;
  /** With `type="single"`: the open section can be closed again. Default: `true` */
  collapsible?: boolean;
  /** Default: `"line"` */
  variant?: AccordionVariant;
  /** Open sections (`v-model`): a `value` with `type="single"`, an array of values with `type="multiple"` */
  modelValue?: string | number | (string | number)[];
}

export interface CopyButtonProps extends Omit<
  ButtonProps,
  "as" | "type" | "icon" | "trailingIcon" | "loading" | "loadingIcon"
> {
  /** The text put on the clipboard */
  text: string;
  /** Shown next to the icon. Without it the button is icon-only */
  label?: string;
  /** The label while copied. Default: `"Copied"` */
  copiedLabel?: string;
  /** Accessible name of an icon-only button. Default: `"Copy"` */
  ariaLabel?: string;
  /** Default: `"ghost"` */
  variant?: ButtonVariant;
  /** Default: `"i-lucide-copy"` */
  icon?: ButtonIcon;
  /** Shown after copying. Default: `"i-lucide-check"` */
  copiedIcon?: ButtonIcon;
  /** Milliseconds the check stays. Default: `2000` */
  duration?: number;
}

export const COLLAPSIBLE_VARIANTS = ["plain", "outline"] as const;
export type CollapsibleVariant = (typeof COLLAPSIBLE_VARIANTS)[number];

export interface CollapsibleProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Text of the trigger */
  label?: string;
  icon?: ButtonIcon;
  /** Default: `"plain"` */
  variant?: CollapsibleVariant;
  disabled?: boolean;
  /** Whether the content is shown (`v-model`). Default: `false` */
  modelValue?: boolean;
}

export const SEPARATOR_ORIENTATIONS = ["horizontal", "vertical"] as const;
export type SeparatorOrientation = (typeof SEPARATOR_ORIENTATIONS)[number];

export const SEPARATOR_ALIGNS = ["start", "center", "end"] as const;
export type SeparatorAlign = (typeof SEPARATOR_ALIGNS)[number];

export const SEPARATOR_VARIANTS = ["solid", "dashed", "dotted"] as const;
export type SeparatorVariant = (typeof SEPARATOR_VARIANTS)[number];

export interface SeparatorProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Default: `"horizontal"` */
  orientation?: SeparatorOrientation;
  /** Text shown in the line. The default slot replaces it */
  label?: string;
  /** Where the label sits on the line. Default: `"center"` */
  align?: SeparatorAlign;
  /** Default: `"solid"` */
  variant?: SeparatorVariant;
  /** Purely visual: hidden from assistive technology */
  decorative?: boolean;
}

export const LAYOUT_ALIGNS = [
  "start",
  "center",
  "end",
  "stretch",
  "baseline",
] as const;
export type LayoutAlign = (typeof LAYOUT_ALIGNS)[number];

export const LAYOUT_JUSTIFIES = [
  "start",
  "center",
  "end",
  "between",
  "around",
  "evenly",
] as const;
export type LayoutJustify = (typeof LAYOUT_JUSTIFIES)[number];

/** A step of Tailwind's spacing scale from `0` to `12` (`4` is `1rem`), responsive as `{ base: 2, md: 4 }`, or any CSS length such as `"12px"` (not responsive) */
export type LayoutGap = Responsive<number> | string;

export const FLEX_DIRECTIONS = [
  "row",
  "column",
  "row-reverse",
  "column-reverse",
] as const;
export type FlexDirection = (typeof FLEX_DIRECTIONS)[number];

export interface FlexProps {
  /** Element or component to render, e.g. `"ul"`. Default: `"div"` */
  as?: string | Component;
  /** Default: `"row"`. Responsive: `{ base: "column", md: "row" }` */
  direction?: Responsive<FlexDirection>;
  /** Space between the items. Default: `0` */
  gap?: LayoutGap;
  /** Space between the rows, over `gap`. A step of the spacing scale or a CSS length */
  rowGap?: number | string;
  /** Space between the columns, over `gap`. A step of the spacing scale or a CSS length */
  columnGap?: number | string;
  /** Alignment across the direction. Default: `"stretch"`. Responsive: `{ base: "start", md: "center" }` */
  align?: Responsive<LayoutAlign>;
  /** Alignment along the direction. Default: `"start"`. Responsive: `{ base: "start", md: "between" }` */
  justify?: Responsive<LayoutJustify>;
  /** Lets the items go to a new line. `"reverse"` stacks the lines the other way. Default: `false`. Responsive: `{ base: false, md: true }` */
  wrap?: Responsive<boolean | "reverse">;
  /** Behaves like text in a line (`inline-flex`). Default: `false` */
  inline?: boolean;
  /** Takes the `min-height` of its parent, e.g. of an `NMain` with `fullHeightSubtract`, so it can center its content in it. Default: `false` */
  fill?: boolean;
}

export interface GridProps {
  /** Element or component to render, e.g. `"ul"`. Default: `"div"` */
  as?: string | Component;
  /** Number of equal columns, from `1` to `12`. Default: `1`. Responsive: `{ base: 1, md: 2, lg: 3 }` */
  columns?: Responsive<number>;
  /** Fits as many columns as there are room for, each at least this wide (any CSS length, e.g. `"16rem"`). Replaces `columns` */
  minItemWidth?: string;
  /** Space between the items. Default: `0` */
  gap?: LayoutGap;
  /** Space between the rows, over `gap`. A step of the spacing scale or a CSS length */
  rowGap?: number | string;
  /** Space between the columns, over `gap`. A step of the spacing scale or a CSS length */
  columnGap?: number | string;
  /** Alignment of the items inside their cell, down the column. Default: `"stretch"`. Responsive */
  align?: Responsive<LayoutAlign>;
  /** Alignment of the items inside their cell, across (`justify-items`). Default: `"stretch"`. Responsive */
  justify?: Responsive<LayoutAlign>;
  /** Behaves like text in a line (`inline-grid`). Default: `false` */
  inline?: boolean;
}

export type TreeValue = string | number;
export type TreeSelection = "single" | "multiple";

export interface TreeItem {
  value: TreeValue;
  label: string;
  description?: string;
  icon?: ButtonIcon;
  badge?: string | number;
  disabled?: boolean;
  children?: TreeItem[];
}

export interface TreeProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  items?: TreeItem[];
  /** Selection mode. Default: `"single"` */
  selection?: TreeSelection;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  /** Shows checkboxes and maintains `v-model:checked` independently from selection */
  checkable?: boolean;
  /** Lets rows accept drops; the `drop` event carries the row's item and the native event. Default: `false` */
  droppable?: boolean;
  /** Loads children on first expansion for nodes without `children` */
  loadChildren?: (item: TreeItem) => TreeItem[] | Promise<TreeItem[]>;
  /** Text announced by assistive technology. Default: `"Tree"` */
  label?: string;
  /** Selected value, or values with `selection="multiple"` (`v-model:selected`) */
  selected?: TreeValue | TreeValue[] | undefined;
  /** Expanded node values (`v-model:expanded`) */
  expanded?: TreeValue[];
  /** Checked node values (`v-model:checked`) */
  checked?: TreeValue[];
  /** Search text (`v-model:search`) */
  search?: string;
}

export type FileExplorerView = "list" | "grid";

export const FILE_EXPLORER_SORT_KEYS = ["name", "size", "modified"] as const;
export type FileExplorerSortKey = (typeof FILE_EXPLORER_SORT_KEYS)[number];
export type FileExplorerSortDirection = "asc" | "desc";

/** Folders always stay before files; the sort applies within each */
export interface FileExplorerSort {
  key: FileExplorerSortKey;
  direction: FileExplorerSortDirection;
}

/** The built-in actions. `upload` is not one of them: it is switched on with `showUpload` */
export const FILE_EXPLORER_ACTIONS = [
  "new-folder",
  "download",
  "copy",
  "cut",
  "paste",
  "rename",
  "delete",
] as const;
export type FileExplorerAction = (typeof FILE_EXPLORER_ACTIONS)[number];

export interface FileItem {
  value: TreeValue;
  label: string;
  /** Default: inferred from `children` or `loadChildren` */
  type?: "file" | "folder";
  description?: string;
  icon?: ButtonIcon;
  size?: number;
  modified?: string | Date;
  /** Where the file can be downloaded from. The Download action saves it; without it, only the `download` event is emitted */
  url?: string;
  disabled?: boolean;
  children?: FileItem[];
}

/**
 * A file manager. It only displays and reports: every change (`rename`, `delete`, `move`, `copy`, `upload`,
 * `create-folder`) is an event, and you apply it to the `items` you pass in.
 */
export interface FileExplorerProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** The top level files and folders */
  items?: FileItem[];
  /** The open folder (`v-model:current`). `undefined` is the top level */
  current?: TreeValue;
  /** Selected values (`v-model:selected`) */
  selected?: TreeValue[];
  /** Selection mode (`v-model:selecting`): a click selects an item. Off, a click selects nothing; Ctrl/Cmd or Shift-click and `Space` still do. Default: `false` */
  selecting?: boolean;
  /** Default: `"list"` */
  view?: FileExplorerView;
  /** How the items are ordered (`v-model:sort`). Default: `{ key: "name", direction: "asc" }` */
  sort?: FileExplorerSort;
  /** Which built-in actions are offered. Default: all of them */
  actions?: readonly FileExplorerAction[];
  /** Ctrl/Cmd-click and Shift-click select several items. Default: `false` */
  multiple?: boolean;
  /** Search box that filters the open folder. Default: `true` */
  searchable?: boolean;
  /** Shows the Upload button and accepts files dropped from the computer. Default: `false` */
  showUpload?: boolean;
  /** Name of the top level, used by the first breadcrumb and the first entry of the folder tree. Default: `"All files"` */
  rootLabel?: string;
  searchPlaceholder?: string;
  /** Shown in an empty folder. Default: `"This folder is empty"` */
  emptyText?: string;
  /** Accessible name. Default: `"File explorer"` */
  label?: string;
  /** Loads the content of a folder without `children` the first time it is opened. The `load` event reports the result */
  loadChildren?: (folder: FileItem) => FileItem[] | Promise<FileItem[]>;
  /** `accept` of the upload file picker, e.g. `"image/*"` */
  accept?: string;
  disabled?: boolean;
}

export const TABS_ORIENTATIONS = ["horizontal", "vertical"] as const;
export type TabsOrientation = (typeof TABS_ORIENTATIONS)[number];

export const TABS_VARIANTS = ["line", "pill"] as const;
export type TabsVariant = (typeof TABS_VARIANTS)[number];

export const TABS_TRACKS = ["filled", "outline", "none"] as const;
export type TabsTrack = (typeof TABS_TRACKS)[number];

export const TABS_ACTIVATIONS = ["automatic", "manual"] as const;
export type TabsActivation = (typeof TABS_ACTIVATIONS)[number];

/** One tab of `NTabs` */
export interface TabItem {
  label: string;
  /** Identifies the tab: the `v-model`, and the name of its panel slot */
  value: string | number;
  icon?: ButtonIcon;
  /** A count or short text shown after the label */
  badge?: string | number;
  /** Color of the badge. Default: `"neutral"` */
  badgeColor?: ButtonColor;
  disabled?: boolean;
}

export interface TabsProps extends SheenGlassProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  items: readonly TabItem[];
  /** Direction of the tab list. Default: `"horizontal"` */
  orientation?: TabsOrientation;
  /** Default: `"line"` */
  variant?: TabsVariant;
  /** Background behind the `pill` tabs: `"filled"` is the gray track, `"outline"` a border with a transparent background, `"none"` neither. Default: `"filled"` */
  track?: TabsTrack;
  /** `"automatic"` selects a tab as arrow keys focus it, `"manual"` waits for Enter or Space. Default: `"automatic"` */
  activation?: TabsActivation;
  /** Keeps the panels of visited tabs mounted (hidden) instead of unmounting them. Default: `false` */
  keepAlive?: boolean;
  /** Accessible name of the tab list */
  label?: string;
  /** Selected tab (`v-model`). Default: the first enabled tab */
  modelValue?: string | number;
}

export const TOAST_POSITIONS = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right",
] as const;
export type ToastPosition = (typeof TOAST_POSITIONS)[number];

/** A button under the toast's text: any `NButton` prop, plus a click handler */
export type ToastAction = ButtonProps & {
  onClick?: (event: MouseEvent) => void;
};

export const TOAST_VARIANTS = [
  "accent",
  "outline",
  "soft",
  "subtle",
  "solid",
] as const;
export type ToastVariant = (typeof TOAST_VARIANTS)[number];

export interface ToastProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Look of the toast. Default: the `variant` of `NToaster`, `"accent"` */
  variant?: ToastVariant;
  title?: string;
  description?: string;
  /** Leading icon */
  icon?: ButtonIcon;
  /** Accent color. Default: `"primary"` */
  color?: ButtonColor;
  /** Shows a close button. Default: `true` */
  close?: boolean;
  /** Replaces the close button's `i-lucide-x` icon */
  closeIcon?: ButtonIcon;
  /** Accessible name of the close button. Default: `"Close"` */
  closeLabel?: string;
  actions?: ToastAction[];
  /** Milliseconds before the toast closes itself (paused while hovered or focused); `0` keeps it until closed. Default: `5000` */
  duration?: number;
}

export interface ToastOptions extends ToastProps {
  /** Reusing the id of a visible toast updates it instead of adding another. Default: generated */
  id?: string | number;
  /** Called once the toast is removed, whether by the user, its timer, `remove` or `clear` */
  onClose?: () => void;
}

export interface Toast extends ToastOptions {
  id: string | number;
}

export const MENU_PLACEMENTS = [
  "bottom-start",
  "bottom",
  "bottom-end",
  "top-start",
  "top",
  "top-end",
] as const;
export type MenuPlacement = (typeof MENU_PLACEMENTS)[number];

export interface MenuItem {
  /** `"label"` is a non-interactive heading (with an optional `description`, e.g. a user's email), `"separator"` a divider. Default: `"item"` */
  type?: "item" | "label" | "separator";
  label?: string;
  /** Text under a `"label"` */
  description?: string;
  /** Badge under a `"label"`, e.g. `{ label: "admin", color: "error", variant: "soft", pill: true }` */
  badge?: BadgeProps;
  icon?: ButtonIcon;
  /** Link target: `href` of an `<a>`, or `to` of `linkAs` (e.g. `NuxtLink`). Without it the item is a button */
  to?: string;
  target?: string;
  /** `"error"` marks a destructive action. Default: `"neutral"` */
  color?: ButtonColor;
  /** How the row looks at rest, as on `NButton`. Default: `"ghost"` (plain, tinted on hover) */
  variant?: ButtonVariant;
  /** Hint shown at the end of the row, e.g. `"⌘K"` (display only) */
  shortcut?: string;
  disabled?: boolean;
  /** Called when the item is chosen; `event.preventDefault()` keeps the menu open */
  onSelect?: (event: Event) => void;
}

export const MENU_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type MenuSize = (typeof MENU_SIZES)[number];

export interface MenuProps {
  /** Default: `"md"` */
  size?: MenuSize;
  /** Items of the menu. An array of arrays is a list of groups, divided by separators */
  items?: MenuItem[] | MenuItem[][];
  /** Where the menu opens, relative to its trigger. Default: `"bottom-start"` */
  placement?: MenuPlacement;
  /** Element or component of the links, e.g. `NuxtLink`. Default: `"a"` */
  linkAs?: string | Component;
  /** Accessible name of the menu */
  label?: string;
  /** Teleport target of the panel, so a clipping ancestor (a table, a card) can't hide it. Use `false` to render in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Space between the items, any CSS length, e.g. `"0.125rem"`. Default: `"0"` (the `--n-menu-gap` token) */
  gap?: string;
  /** Fixed width of the panel, any CSS length, e.g. `"16rem"`. Default: the width of its content, at least `--n-menu-min-w` */
  width?: string;
  /** Doesn't open. Default: `false` */
  disabled?: boolean;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export interface ContextMenuProps {
  /** Default: `"md"` */
  size?: MenuSize;
  /** Items of the menu, as in `NMenu`. An array of arrays is a list of groups, divided by separators */
  items?: MenuItem[] | MenuItem[][];
  /** Element or component of the links, e.g. `NuxtLink`. Default: `"a"` */
  linkAs?: string | Component;
  /** Accessible name of the menu */
  label?: string;
  /** Teleport target. Use `false` to render in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Keeps the browser's own context menu. Default: `false` */
  disabled?: boolean;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export const POPOVER_PLACEMENTS = [
  "top-start",
  "top",
  "top-end",
  "right-start",
  "right",
  "right-end",
  "bottom-start",
  "bottom",
  "bottom-end",
  "left-start",
  "left",
  "left-end",
] as const;
export const POPOVER_TRIGGERS = ["click", "hover", "manual"] as const;

export type PopoverPlacement = (typeof POPOVER_PLACEMENTS)[number];
export type PopoverTrigger = (typeof POPOVER_TRIGGERS)[number];

export interface PopoverProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Preferred placement. Flips and shifts to stay inside the viewport. Default: `"bottom-start"` */
  placement?: PopoverPlacement;
  /** How the popover opens. Default: `"click"` */
  trigger?: PopoverTrigger;
  /** Accessible name of the popover */
  label?: string;
  /** Closes on `Escape` and pointer interaction outside. Default: `true` */
  dismissible?: boolean;
  /** Shows a pointer back to the trigger. Default: `true` */
  arrow?: boolean;
  /** Distance from the trigger in pixels. Default: `8` */
  offset?: number;
  /** Hover delay in milliseconds. Focus opens immediately. Default: `100` */
  delay?: number;
  /** Delay before closing after hover leaves. Default: `100` */
  hideDelay?: number;
  /** CSS maximum width. Default: `"20rem"` */
  maxWidth?: string;
  /** Teleport target. Use `false` to render in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Doesn't open. Default: `false` */
  disabled?: boolean;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export const TOOLTIP_PLACEMENTS = ["top", "right", "bottom", "left"] as const;
export const TOOLTIP_VARIANTS = ["solid", "soft"] as const;

export type TooltipPlacement = (typeof TOOLTIP_PLACEMENTS)[number];
export type TooltipVariant = (typeof TOOLTIP_VARIANTS)[number];

export interface TooltipProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Tooltip text. The `content` slot replaces it */
  text?: string;
  /** Preferred side. Flips to the opposite side when needed. Default: `"top"` */
  placement?: TooltipPlacement;
  /** Default: `"solid"` */
  variant?: TooltipVariant;
  /** Accent color. Default: `"neutral"` */
  color?: ButtonColor;
  /** Hover delay in milliseconds. Focus opens immediately. Default: `350` */
  delay?: number;
  /** Delay before closing on hover exit in milliseconds. Default: `100` */
  hideDelay?: number;
  disabled?: boolean;
  /** Default: `true` */
  arrow?: boolean;
  /** CSS maximum width. Default: `"16rem"` */
  maxWidth?: string;
  /** Teleport target. Use `false` to render in place. Default: `"body"` */
  to?: string | object | false;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export const DIALOG_PLACEMENTS = [
  "center",
  "top",
  "bottom",
  "start",
  "end",
] as const;
export const DIALOG_SIZES = ["sm", "md", "md-lg", "lg", "xl", "full"] as const;

/** `"start"` and `"end"` follow the text direction */
export type DialogPlacement = (typeof DIALOG_PLACEMENTS)[number];
export type DialogSize = (typeof DIALOG_SIZES)[number];
export type DrawerPlacement = Exclude<DialogPlacement, "center">;

export interface DialogProps {
  title?: string;
  description?: string;
  /** Accessible name when there is no `title` */
  label?: string;
  /** Default: `"center"` */
  placement?: DialogPlacement;
  /** Width of the panel (a `"top"` or `"bottom"` panel spans the viewport). Default: `"md"` */
  size?: DialogSize;
  /** Closes on `Escape` and on a click outside the panel. Default: `true` */
  dismissible?: boolean;
  /** Shows the close button. Default: `true` */
  close?: boolean;
  /** Default: `"i-lucide-x"` */
  closeIcon?: ButtonIcon;
  /** Accessible name of the close button. Default: `"Close"` */
  closeLabel?: string;
  /** Where the dialog is rendered (a selector or an element), or `false` to render in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export interface ConfirmProps {
  title?: string;
  description?: string;
  /** Default: `"Confirm"` */
  confirmLabel?: string;
  /** Default: `"Cancel"` */
  cancelLabel?: string;
  /** Color of the confirm button. Default: `"primary"` (use `"error"` for a destructive action) */
  color?: ButtonColor;
  /** Shows a spinner on the confirm button, disables cancel and stops the dialog from being dismissed. Default: `false` */
  loading?: boolean;
  /** The trigger doesn't open the dialog. Default: `false` */
  disabled?: boolean;
  /** Closes the dialog when confirm is pressed. Turn it off to close it yourself (`v-model:open`) when an async action ends. Default: `true` */
  closeOnConfirm?: boolean;
  /** Where the dialog is rendered (a selector or an element), or `false` to render in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export const NOTICE_CLOSINGS = ["manual", "auto"] as const;
export type NoticeClosing = (typeof NOTICE_CLOSINGS)[number];

export interface NoticeProps {
  title?: string;
  description?: string;
  /** Default: `"i-lucide-circle-check"` */
  icon?: ButtonIcon;
  /** Size of the icon, in pixels or as a CSS size (`"3rem"`); the box around it follows. Default: `"1.75rem"` */
  iconSize?: number | string;
  /** Accent color of the icon and the buttons. Default: `"success"` */
  color?: ButtonColor;
  /** `"auto"` closes the window after `delay` and emits `timeout`. `Escape` and a click outside never close it. Default: `"manual"` */
  closing?: NoticeClosing;
  /** Seconds before `closing="auto"` closes the window. Default: `5` */
  delay?: number;
  /** Shows a close button, which emits `close`. Default: `false` */
  close?: boolean;
  /** Buttons of the window. Each one runs its `onClick` and closes it */
  actions?: EmptyStateAction[];
  /** Open state (`v-model:open`) */
  open?: boolean;
}

export interface DrawerProps extends Omit<DialogProps, "placement"> {
  /** Default: `"end"` */
  placement?: DrawerPlacement;
}

export const PAGINATION_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type PaginationSize = (typeof PAGINATION_SIZES)[number];

export interface PaginationProps extends SheenGlassProps {
  /** Current page, starting at `1` (`v-model`) */
  modelValue?: number;
  /** Total number of items. With `pageSize` it gives the number of pages */
  total?: number;
  /** Items per page. Default: `10` */
  pageSize?: number;
  /** Pages shown on each side of the current one. Default: `1` */
  siblings?: number;
  /** Pages always shown at the start and the end. Default: `1` */
  boundaries?: number;
  /** Shows buttons for the first and the last page. Default: `false` */
  showEdges?: boolean;
  /** Default: `"md"` */
  size?: PaginationSize;
  /** Accessible name of the navigation. Default: `"Pagination"` */
  label?: string;
  /** Accessible name of the previous button. Default: `"Previous page"` */
  prevLabel?: string;
  /** Accessible name of the next button. Default: `"Next page"` */
  nextLabel?: string;
  /** Accessible name of the first page button. Default: `"First page"` */
  firstLabel?: string;
  /** Accessible name of the last page button. Default: `"Last page"` */
  lastLabel?: string;
  /** Accessible name of a page button. Default: `` (page) => `Page ${page}` `` */
  pageLabel?: (page: number) => string;
  disabled?: boolean;
}

export const BREADCRUMB_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type BreadcrumbSize = (typeof BREADCRUMB_SIZES)[number];

export interface BreadcrumbItem {
  label: string;
  /** Link target. Without it the item renders as plain text */
  to?: string;
  target?: string;
  /** Lucide-style icon name, e.g. `i-lucide-house` */
  icon?: string;
}

export interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  /** Component for links, e.g. `RouterLink` or `NuxtLink`. Default: `"a"` */
  linkAs?: string | object;
  /** Icon between items. Default: `"i-lucide-chevron-right"` */
  separatorIcon?: string;
  /** Collapses the middle items into `…` when there are more than this many. `0` never collapses. Default: `0` */
  maxItems?: number;
  /** Default: `"md"` */
  size?: BreadcrumbSize;
  /** Accessible name of the navigation. Default: `"Breadcrumb"` */
  label?: string;
}

export const STEPPER_ORIENTATIONS = ["horizontal", "vertical"] as const;
export type StepperOrientation = (typeof STEPPER_ORIENTATIONS)[number];

export const STEPPER_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type StepperSize = (typeof STEPPER_SIZES)[number];

export interface StepperItem {
  title: string;
  description?: string;
  /** Lucide-style icon name shown instead of the step number */
  icon?: string;
  disabled?: boolean;
}

export interface StepperProps {
  /** Index of the current step, starting at `0` (`v-model`) */
  modelValue?: number;
  items?: StepperItem[];
  /** Default: `"horizontal"` */
  orientation?: StepperOrientation;
  /** Default: `"md"` */
  size?: StepperSize;
  /** Lets users click a completed step to go back to it. Default: `true` */
  clickable?: boolean;
  /** Accessible name of the list. Default: `"Progress"` */
  label?: string;
}

export const TIMELINE_ORIENTATIONS = ["vertical", "horizontal"] as const;
export type TimelineOrientation = (typeof TIMELINE_ORIENTATIONS)[number];

export const TIMELINE_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type TimelineSize = (typeof TIMELINE_SIZES)[number];

export interface TimelineItem {
  title?: string;
  description?: string;
  /** Date or time shown above the title, e.g. `"Mar 2026"` */
  date?: string;
  /** Lucide-style icon name shown in the indicator instead of a dot */
  icon?: string;
  /** Overrides the timeline `color` for this item */
  color?: ButtonColor;
}

export interface TimelineProps {
  items?: TimelineItem[];
  /** Default: `"vertical"` */
  orientation?: TimelineOrientation;
  /** Default: `"md"` */
  size?: TimelineSize;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Accessible name of the list. Default: `"Timeline"` */
  label?: string;
}

export const SWITCH_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type SwitchSize = (typeof SWITCH_SIZES)[number];

export interface SwitchProps extends GlassProps {
  /** On or off (`v-model`) */
  modelValue?: boolean;
  /** Text beside the switch. The default slot works too */
  label?: string;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: SwitchSize;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
}

export const ACCESSIBILITY_CONTRASTS = [
  "none",
  "dark",
  "light",
  "invert",
] as const;
export const ACCESSIBILITY_FONT_SIZES = [100, 110, 125, 150, 175, 200] as const;
export const ACCESSIBILITY_PLACEMENTS = [
  "bottom-start",
  "bottom-end",
  "top-start",
  "top-end",
] as const;
export const ACCESSIBILITY_TOGGLES = [
  "grayscale",
  "highlightLinks",
  "highlightHeadings",
  "readableFont",
  "textSpacing",
  "largeCursor",
  "highlightFocus",
  "readingGuide",
  "stopAnimations",
  "hideImages",
] as const;

export type AccessibilityContrast = (typeof ACCESSIBILITY_CONTRASTS)[number];
export type AccessibilityFontSize = (typeof ACCESSIBILITY_FONT_SIZES)[number];
export type AccessibilityPlacement = (typeof ACCESSIBILITY_PLACEMENTS)[number];
export type AccessibilityToggle = (typeof ACCESSIBILITY_TOGGLES)[number];
/** An adjustment the menu offers */
export type AccessibilityFeature =
  "fontSize" | "contrast" | AccessibilityToggle;

export interface AccessibilitySettings {
  /** Text size in percent of the page's own size, one of `ACCESSIBILITY_FONT_SIZES` */
  fontSize: AccessibilityFontSize;
  contrast: AccessibilityContrast;
  grayscale: boolean;
  highlightLinks: boolean;
  highlightHeadings: boolean;
  /** Replaces the fonts of the page with a plain sans-serif */
  readableFont: boolean;
  /** Letter, word, line and paragraph spacing of WCAG 1.4.12 */
  textSpacing: boolean;
  largeCursor: boolean;
  /** A thick outline around the element that has the keyboard focus */
  highlightFocus: boolean;
  /** A bar that follows the pointer and the focus */
  readingGuide: boolean;
  /** Stops CSS animations and transitions */
  stopAnimations: boolean;
  hideImages: boolean;
}

export type AccessibilityLabel =
  | AccessibilityFeature
  | "open"
  | "title"
  | "close"
  | "reset"
  | "statement"
  | "skip"
  | "increaseFontSize"
  | "decreaseFontSize"
  | "contrastDark"
  | "contrastLight"
  | "contrastInvert";
export type AccessibilityLabels = Record<AccessibilityLabel, string>;

export interface AccessibilityProps extends SheenGlassProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Open state of the menu (`v-model:open`) */
  open?: boolean;
  /** Current adjustments (`v-model:settings`). They are also applied to the page (as `data-n-a11y-*` attributes on `<html>`) */
  settings?: AccessibilitySettings;
  /** Adjustments to offer. Default: all of them */
  features?: AccessibilityFeature[];
  /** Corner of the screen, `start` and `end` follow the text direction. Default: `"bottom-start"` */
  placement?: AccessibilityPlacement;
  /** Link to the accessibility statement (הצהרת נגישות), which Israeli regulations require every website to have */
  statementUrl?: string;
  /** Adds a "skip to the main content" link, the first thing a keyboard user reaches, to the element it points to, e.g. `"#main"` */
  skipTo?: string;
  /** Key that opens and closes the menu. Use `""` for none. Default: `"Alt+A"` */
  shortcut?: string;
  /** `localStorage` key the adjustments are kept in between visits. Use `false` to not keep them. Default: `"n-accessibility"` */
  storageKey?: string | false;
  /** Texts of the menu, any of them. Default: English; `ACCESSIBILITY_LABELS_HE` is Hebrew */
  labels?: Partial<AccessibilityLabels>;
}

export const RATING_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type RatingSize = (typeof RATING_SIZES)[number];

export interface RatingProps {
  /** Current value (`v-model`). Default: `0` */
  modelValue?: number;
  /** Number of stars. Default: `5` */
  max?: number;
  /** A click on the half of a star picks half a point. Default: `false` */
  allowHalf?: boolean;
  /** Clicking the current value again resets it to `0`. Default: `false` */
  clearable?: boolean;
  /** Replaces the built-in star */
  icon?: ButtonIcon;
  /** Accessible name */
  label?: string;
  /** Native `name`: a hidden input submits the value with a surrounding `<form>` */
  name?: string;
  /** Default: `"warning"` */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: RatingSize;
  /** Shows the value without letting it change. Default: `false` */
  readonly?: boolean;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
  disabled?: boolean;
}

export const SLIDER_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type SliderSize = (typeof SLIDER_SIZES)[number];

export interface SliderProps {
  /** Current value (`v-model`). Default: `min` */
  modelValue?: number;
  /** Default: `0` */
  min?: number;
  /** Default: `100` */
  max?: number;
  /** Default: `1` */
  step?: number;
  /** Text above the slider, also its accessible name */
  label?: string;
  /** Shows the value at the end of the label row. Default: `false` */
  showValue?: boolean;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"md"` */
  size?: SliderSize;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
  disabled?: boolean;
}

export const CHAT_MESSAGE_STATUSES = [
  "sending",
  "sent",
  "delivered",
  "read",
  "error",
] as const;
export type ChatMessageStatus = (typeof CHAT_MESSAGE_STATUSES)[number];

export interface ChatAttachment {
  name: string;
  /** Opens (or downloads) the file when set. For an image `type`, it is also the thumbnail */
  url?: string;
  /** MIME type, e.g. `"image/png"` */
  type?: string;
  /** In bytes */
  size?: number;
}

export interface ChatParticipant {
  /** Shown above a group of messages and as the avatar's fallback text */
  name: string;
  avatar?: string;
  /** Color of the avatar fallback. Default: `"neutral"` */
  color?: ButtonColor;
}

export interface ChatMessage {
  id: string | number;
  /** Id of the sender: a key of `participants`. `self` marks the messages that are yours */
  sender: string;
  /** Plain text: it is escaped and keeps its line breaks. Rich content goes through the `content` slot */
  text?: string;
  /** Used for grouping, the date separators and the time under a group */
  time?: string | number | Date;
  status?: ChatMessageStatus;
  attachments?: ChatAttachment[];
  /** The text is still growing: shows a blinking caret */
  streaming?: boolean;
  /** Anything else you need in the slots */
  [key: string]: unknown;
}

export interface ChatProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Oldest first */
  messages?: ChatMessage[];
  /** Senders by id. Unknown senders show their id */
  participants?: Record<string, ChatParticipant>;
  /** Id of the current user: their messages sit at the end, in the accent color. Default: `"me"` */
  self?: string;
  /** Shows the typing indicator. An array lists the ids of who is typing. Default: `false` */
  typing?: boolean | string[];
  /** Title of the optional header bar (also the `header` slot) */
  title?: string;
  /** Language of the dates and times. Default: the browser's */
  locale?: string;
  /** Color of your messages and the send button. Default: `"primary"` */
  color?: ButtonColor;
  /** Messages of one sender closer than this many minutes form a group. Default: `5` */
  groupWindow?: number;
  /** Shows the sender's name above a group of others' messages. Default: `true` */
  showNames?: boolean;
  /** Shows the avatar of others at the start of a group. Default: `true` */
  showAvatars?: boolean;
  /** Shows the time under a group. Default: `true` */
  showTime?: boolean;
  /** Shows the delivery status of your messages. Default: `true` */
  showStatus?: boolean;
  /** Shows a spinner at the top while older messages load. Default: `false` */
  loading?: boolean;
  /** Set to `false` when there is no older history, so `loadMore` stops firing. Default: `true` */
  hasMore?: boolean;
  /** Distance (px) from the top at which `loadMore` fires. Default: `48` */
  loadMoreThreshold?: number;
  /** Distance (px) from the bottom within which new messages keep the thread pinned. Default: `80` */
  stickThreshold?: number;
  /** Enter sends and Shift+Enter adds a line. When `false`, Ctrl/Cmd+Enter sends. Default: `true` */
  sendOnEnter?: boolean;
  /** A message is being sent: disables the send button. Default: `false` */
  sending?: boolean;
  /** Disables the composer. Default: `false` */
  disabled?: boolean;
  /** Shows the attach button. Default: `false` */
  attachable?: boolean;
  /** `accept` of the file picker, e.g. `"image/*"` */
  accept?: string;
  /** Lets the picker select several files. Default: `true` */
  multiple?: boolean;
  /** Native `maxlength` of the composer */
  maxlength?: number;
  /** Lines after which the composer scrolls. Default: `6` */
  maxRows?: number;
  /** Default: `"Type a message…"` */
  placeholder?: string;
  /** Accessible name of the composer. Default: `"Message"` */
  inputLabel?: string;
  /** Default: `"Send"` */
  sendLabel?: string;
  /** Default: `"Attach files"` */
  attachLabel?: string;
  /** Default: `"Remove"` */
  removeAttachmentLabel?: string;
  /** Default: `"New messages"` */
  newMessagesLabel?: string;
  /** Accessible name of the thread. Default: `"Messages"` */
  logLabel?: string;
  /** Default: `"Typing…"` */
  typingLabel?: string;
  /** Default: `"Loading earlier messages…"` */
  loadingLabel?: string;
  /** Default: `"No messages yet"` */
  emptyLabel?: string;
  /** Default: `"Retry"` */
  retryLabel?: string;
  /** Default: the localized "Today" */
  todayLabel?: string;
  /** Default: the localized "Yesterday" */
  yesterdayLabel?: string;
  /** Texts of the delivery statuses (read by screen readers) */
  statusLabels?: Partial<Record<ChatMessageStatus, string>>;
}

export const BANNER_VARIANTS = ["solid", "soft", "subtle", "outline"] as const;
export type BannerVariant = (typeof BANNER_VARIANTS)[number];

export const BANNER_POSITIONS = ["static", "sticky", "fixed"] as const;
export type BannerPosition = (typeof BANNER_POSITIONS)[number];

export const BANNER_PLACEMENTS = ["top", "bottom"] as const;
export type BannerPlacement = (typeof BANNER_PLACEMENTS)[number];

export const BANNER_ALIGNS = ["center", "start"] as const;
export type BannerAlign = (typeof BANNER_ALIGNS)[number];

export const BANNER_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type BannerSize = (typeof BANNER_SIZES)[number];

/** A button next to the banner's text: any `NButton` prop, plus a click handler */
export type BannerAction = ButtonProps & {
  onClick?: (event: MouseEvent) => void;
};

export interface BannerProps {
  title?: string;
  description?: string;
  /** Leading icon. Unlike `NAlert`, there is none unless you set it (or use the `leading` slot) */
  icon?: ButtonIcon;
  /** Default: `"primary"` (the Color Theme Studio theme) */
  color?: ButtonColor;
  /** Default: `"solid"` */
  variant?: BannerVariant;
  /** Makes the message a link to this URL (a `to` for a router link, see `linkAs`) */
  to?: string;
  /** Same as `to`; use whichever reads better. `to` wins when both are set */
  href?: string;
  /** Link target. `_blank` also adds `rel="noopener noreferrer"` */
  target?: string;
  /** Element or component for the link, e.g. a router link (it gets `to`). Default: `"a"` */
  linkAs?: string | Component;
  /** Shows an arrow after the message when it's a link. Default: `true` */
  linkIcon?: boolean | ButtonIcon;
  /** Buttons after the message */
  actions?: BannerAction[];
  /** Shows a dismiss button. Default: `false` */
  close?: boolean;
  /** Replaces the close button's `i-lucide-x` icon */
  closeIcon?: ButtonIcon;
  /** Accessible name of the close button. Default: `"Dismiss"` */
  closeLabel?: string;
  /** Accessible name of the banner region. Default: `"Announcement"` */
  label?: string;
  /** Remembers a dismissal in `localStorage` under `noofpi-ui:banner:<persistKey>`, so the banner stays hidden after a reload */
  persistKey?: string;
  /** `static` flows with the page, `sticky` sticks to the edge of its scroll container, `fixed` to the viewport. Default: `"static"` */
  position?: BannerPosition;
  /** The edge `sticky` and `fixed` stick to, and the side of the divider line. Default: `"top"` */
  placement?: BannerPlacement;
  /** Alignment of the content. Default: `"center"` */
  align?: BannerAlign;
  /** Default: `"md"` */
  size?: BannerSize;
}

export const INFINITE_SCROLL_DIRECTIONS = ["down", "up"] as const;
export type InfiniteScrollDirection =
  (typeof INFINITE_SCROLL_DIRECTIONS)[number];

export interface InfiniteScrollProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Your request is in flight; you own it. Blocks further `load` events and shows the loading status. Default: `false` */
  loading?: boolean;
  /** There is nothing more to load: stops observing and shows the finished status. Default: `false` */
  finished?: boolean;
  /** The last load failed. `true` shows `errorLabel`, a string shows that message. Stops `load` until it is cleared or the user retries. Default: `false` */
  error?: boolean | string;
  /** Stops loading without a status. Default: `false` */
  disabled?: boolean;
  /** Where the new content goes: `"down"` loads at the end, `"up"` at the start and keeps the scroll position when it is prepended. Default: `"down"` */
  direction?: InfiniteScrollDirection;
  /** How early to load before the edge reaches the view: pixels, or a `px`/`%` string such as `"20%"`. Default: `200` */
  distance?: number | string;
  /** The scroll container to observe: a CSS selector or an element. Left out, it is the nearest scrolling ancestor, or the page. Ignored when `height` is set */
  root?: string | HTMLElement;
  /** Makes the component its own scroll container of this height (a number is pixels, a string any CSS length) */
  height?: number | string;
  /** Shows a "Load more" button instead of loading by itself. It is also the fallback when `IntersectionObserver` is missing. Default: `false` */
  manual?: boolean;
  /** Default: `"Loading…"` */
  loadingLabel?: string;
  /** Shown when `finished`. An empty string hides it. Default: `"No more items"` */
  finishedLabel?: string;
  /** Shown when `error` is `true`. Default: `"Something went wrong"` */
  errorLabel?: string;
  /** Default: `"Try again"` */
  retryLabel?: string;
  /** Default: `"Load more"` */
  loadMoreLabel?: string;
}

export const FIELD_ARRAY_SIZES = ["sm", "md", "md-lg", "lg"] as const;
export type FieldArraySize = (typeof FIELD_ARRAY_SIZES)[number];

/** `"plain"` lays the rows out as they are, `"outline"` draws each one as a bordered card */
export const FIELD_ARRAY_VARIANTS = ["plain", "outline"] as const;
export type FieldArrayVariant = (typeof FIELD_ARRAY_VARIANTS)[number];

/** Where the row's buttons sit next to its fields: with the first line (`"start"`) or in the middle (`"center"`) */
export const FIELD_ARRAY_ALIGNS = ["start", "center"] as const;
export type FieldArrayAlign = (typeof FIELD_ARRAY_ALIGNS)[number];

/** Messages by row: an array with the row's messages (`string`, `string[]`, or by field `{ email: ["…"] }`, `""` for the row itself), or an object by path (`"0"`, `"0.email"`; `""` for the whole list) like `NForm`'s errors */
export type FieldArrayErrors =
  (string | string[] | FormErrors | null | undefined)[] | FormErrors;

export interface FieldArrayProps {
  /** The rows' values (`v-model`). Strings and numbers work as well as objects. Default: `[]` */
  modelValue?: unknown[];
  /** Accessible name of the group */
  label?: string;
  /** Path of the list in the surrounding `NForm`'s schema (`"contacts"`). The errors of `contacts.0.email` reach row 0 as `errors.email`. Row `n` is `"contacts.n"` in the slot's `name` */
  name?: string;
  /** Errors to show next to the rows, in addition to the `NForm`'s. See `FieldArrayErrors` */
  errors?: FieldArrayErrors;
  /** What a new row starts with: a value (objects and arrays are cloned), or a function called for each new row. Default: `""` */
  defaultItem?: unknown;
  /** Shows the buttons that move a row up and down. Alt+↑ and Alt+↓ on a row's buttons do the same. Default: `false` */
  sortable?: boolean;
  /** Rows that can't be removed. The model is not padded up to it. Default: `0` */
  min?: number;
  /** Rows that can be added. Default: no limit */
  max?: number;
  /** Default: `"Add"` */
  addLabel?: string;
  /** Default: `"i-lucide-plus"` */
  addIcon?: ButtonIcon;
  /** Default: `"i-lucide-trash-2"` */
  removeIcon?: ButtonIcon;
  /** Name of the remove button, followed by the row's name. Default: `"Remove"` */
  removeLabel?: string;
  /** Default: `"Move up"` */
  moveUpLabel?: string;
  /** Default: `"Move down"` */
  moveDownLabel?: string;
  /** Names a row for screen readers (`"Item 2"`). Default: `"Item"` */
  itemLabel?: string;
  /** Shown next to the add button once `max` is reached */
  maxLabel?: string;
  /** Default: `"plain"` */
  variant?: FieldArrayVariant;
  /** Default: `"md"` */
  size?: FieldArraySize;
  /** Default: `"start"` */
  align?: FieldArrayAlign;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
  /** Disables the buttons, and every native field in the rows. Default: `false` */
  disabled?: boolean;
}

export const KANBAN_VARIANTS = ["soft", "outline"] as const;
export const KANBAN_SIZES = ["sm", "md", "md-lg", "lg"] as const;

export type KanbanVariant = (typeof KANBAN_VARIANTS)[number];
export type KanbanSize = (typeof KANBAN_SIZES)[number];

/** A card on the board. Any extra field is kept as it is, so a `card` slot can use it */
export interface KanbanItem {
  /** Unique across the whole board */
  id: string | number;
  title: string;
  /** A short text under the title */
  description?: string;
  /** A small label (a tag or priority) shown in a badge */
  badge?: string;
  /** Accent color of the card's edge, and of its badge */
  color?: ButtonColor;
  /** Name of the person the card is assigned to, shown as an avatar */
  assignee?: string;
  /** Image of the `assignee` */
  avatar?: string;
  /** A disabled card stays where it is. Default: `false` */
  disabled?: boolean;
  [key: string]: unknown;
}

export interface KanbanColumn {
  id: string | number;
  title: string;
  /** Color of the dot in the header. A column without a color has no dot */
  color?: ButtonColor;
  /** Most cards the column should hold. The header shows `count/limit`, in the error color when it is exceeded */
  limit?: number;
  items: KanbanItem[];
  /** Locks the column: its cards can't be moved out and nothing can be dropped into it. Default: `false` */
  disabled?: boolean;
}

/** Where a card sits: the `id` of its column and its index in it */
export interface KanbanPosition {
  column: KanbanColumn["id"];
  index: number;
}

export interface KanbanMoveEvent {
  item: KanbanItem;
  from: KanbanPosition;
  to: KanbanPosition;
}

/**
 * Texts for the screen reader announcements. `{item}`, `{column}`, `{position}` and `{total}` are replaced
 * by the card title, the column title, the 1-based position in the column and the number of cards in it
 */
export interface KanbanLabels {
  /** Read once when a card is focused. Default: `"Press Space or Enter to pick up this card"` */
  hint?: string;
  /** Default: `"Picked up {item}, position {position} of {total} in {column}. Use the arrow keys to move it, Space to drop it and Escape to cancel."` */
  lift?: string;
  /** Default: `"{column}, position {position} of {total}"` */
  move?: string;
  /** Default: `"Dropped {item}, position {position} of {total} in {column}"` */
  drop?: string;
  /** Default: `"Move cancelled, {item} is back in {column}, position {position} of {total}"` */
  cancel?: string;
  /** Default: `"{column} is full"` */
  refused?: string;
}

export interface KanbanProps {
  /** The columns and their cards (`v-model:columns`, or plain `v-model`) */
  columns?: KanbanColumn[];
  /** Same as `columns` for a plain `v-model` */
  modelValue?: KanbanColumn[];
  /** `"soft"` puts the columns on a tinted surface, `"outline"` draws them with a border. Default: `"soft"` */
  variant?: KanbanVariant;
  /** Default: `"md"` */
  size?: KanbanSize;
  /** Refuses drops into a column that has reached its `limit`. Default: `false` */
  enforceLimit?: boolean;
  /** Shows the built-in "Add card" button under every column, which emits `add`. Default: `false` */
  addable?: boolean;
  /** Shows a grip on each card. Touch screens drag by it, as the rest of the card scrolls the board. Default: `true` */
  handle?: boolean;
  /** Makes the board read-only: nothing can be moved or added. Default: `false` */
  disabled?: boolean;
  /** Accessible name of the board */
  label?: string;
  /** Text of the built-in add button. Default: `"Add card"` */
  addLabel?: string;
  /** Shown in a column without cards. Default: `"No cards"` */
  emptyLabel?: string;
  /** Overrides the announcement texts */
  labels?: KanbanLabels;
}

export const QR_CODE_ERROR_CORRECTIONS = ["L", "M", "Q", "H"] as const;
/** How much of the code can be damaged or covered and still scan: about 7%, 15%, 25% and 30% */
export type QRCodeErrorCorrection = (typeof QR_CODE_ERROR_CORRECTIONS)[number];

export const QR_CODE_FORMATS = ["svg", "png"] as const;
export type QRCodeFormat = (typeof QR_CODE_FORMATS)[number];

export interface QRCodeProps {
  /** The text or URL to encode. When it's empty or too long for a QR code the `fallback` slot is shown and `error` is emitted */
  value: string;
  /** Width and height: a number of pixels or a CSS length. The code scales to it. Default: `160` */
  size?: number | string;
  /** Default: `"M"`, or `"H"` with a `logo` so the covered center can be recovered */
  errorCorrection?: QRCodeErrorCorrection;
  /** Quiet zone around the code in modules. Scanners need 4, which is the default */
  margin?: number;
  /** Color of the modules. Default: the `--n-qr-code-fg` token, near-black in both themes so the code stays scannable */
  color?: string;
  /** Color of the plate behind the code. Default: the `--n-qr-code-bg` token, white in both themes. A transparent or dark one can break scanning */
  background?: string;
  /** Image URL shown in the center. The modules under it are cleared and the code is at least version 4 */
  logo?: string;
  /** Width of the cleared center as a share of the code, 0.1 to 0.3. Default: `0.22` */
  logoSize?: number;
  /** Corner radius of the plate in modules. Default: `0` */
  radius?: number;
  /** Accessible name. Default: `"QR code: <value>"` */
  label?: string;
  /** Shows a button under the code that downloads it. Default: `false` */
  downloadable?: boolean;
  /** Text of the download button. Default: `"Download"` */
  downloadLabel?: string;
  /** Format of the download button. Default: `"png"` */
  downloadFormat?: QRCodeFormat;
  /** Name of the downloaded file, without the extension. Default: `"qr-code"` */
  filename?: string;
}

export const CHART_TYPES = [
  "line",
  "area",
  "bar",
  "donut",
  "pie",
  "sparkline",
] as const;
export type ChartType = (typeof CHART_TYPES)[number];

/** One set of values of `NChart`, read from `key` of every row */
export interface ChartSeries {
  key: string;
  /** Name in the legend and the tooltip. Default: `key` */
  label?: string;
  /** A `ButtonColor` name or any CSS color. Default: the theme colors in turn */
  color?: ButtonColor | (string & {});
}

export interface ChartProps {
  /** Default: `"line"` */
  type?: ChartType;
  /** One object for every point, bar or slice */
  data?: readonly object[];
  /** Key of the label of a row. Default: its position, from 1 */
  x?: string;
  /** The values to draw. `pie` and `donut` use the first one */
  series?: ChartSeries[];
  /** Puts the series of a `bar` or `area` chart on top of each other */
  stacked?: boolean;
  /** Smooth lines, for `line`, `area` and `sparkline` */
  curve?: boolean;
  /** Height in pixels, without the legend. Default: `200`, `260` or `320` by `size`, `40` for a `sparkline` */
  height?: number;
  size?: ComponentSize;
  /** Default: shown for `pie`, `donut` and more than one series. A `sparkline` has none */
  legend?: boolean;
  /** Default: `true` */
  tooltip?: boolean;
  /** Horizontal lines at the value ticks. Default: `true` */
  grid?: boolean;
  /** Text of a label. Default: the value as text */
  formatX?: (value: unknown, row: object) => string;
  /** Text of a value. Default: English number formatting */
  formatY?: (value: number) => string;
  /** Shows a skeleton instead of the chart */
  loading?: boolean;
  /** Default: `"No data"` */
  emptyText?: string;
  /** Accessible name. Default: `"Chart"` */
  label?: string;
}

export const FILTER_BAR_FILTER_TYPES = [
  "select",
  "multiselect",
  "boolean",
  "date",
  "daterange",
  "number",
  "text",
] as const;

/** What a filter of `NFilterBar` holds: `select` one option value, `multiselect` an array of them, `boolean` `true` or `false`, `date` a `YYYY-MM-DD` string, `daterange` a `DateRange`, `number` a number and `text` a string */
export type FilterBarFilterType = (typeof FILTER_BAR_FILTER_TYPES)[number];

/** One choice of a `select` or `multiselect` filter */
export interface FilterBarOption {
  label: string;
  value: unknown;
  /** Shown before the label, in the list and in the chip */
  icon?: ButtonIcon;
  /** A colored dot before the label (when there is no `icon`) */
  color?: ButtonColor;
}

/** One filter of `NFilterBar`. Its value is stored under `key` in `FilterBarValue.filters` */
export interface FilterBarFilter {
  /** Key of the value in `filters`. Also names the slot `filter-<key>` that replaces the editor */
  key: string;
  /** Name in the filters panel and in the chip */
  label: string;
  type: FilterBarFilterType;
  /** The choices of a `select` or `multiselect` filter */
  options?: FilterBarOption[];
  /** Shown in the field of a `text` or `number` filter while it is empty */
  placeholder?: string;
  /** Shown before the label in the chip */
  icon?: ButtonIcon;
  /** Smallest value: a number for `number`, a `YYYY-MM-DD` date for `date` and `daterange` */
  min?: number | string;
  /** Largest value: a number for `number`, a `YYYY-MM-DD` date for `date` and `daterange` */
  max?: number | string;
}

/** The sorting of `NFilterBar`: the same shape as the sort of `NTable` */
export interface FilterBarSort {
  key: string;
  direction: TableSortDirection;
}

/** The `v-model` of `NFilterBar`. Parts that are missing get their defaults: `""`, `{}` and `null` */
export interface FilterBarValue {
  search: string;
  /** The value of each active filter by its `key`. Filters without a value are left out */
  filters: Record<string, unknown>;
  sort: FilterBarSort | null;
}

/** One column the user can sort by in `NFilterBar` */
export interface FilterBarSortOption {
  key: string;
  label: string;
}

export interface FilterBarStateOptions<T extends object = TableRow> {
  /** The filters of the filter bar */
  filters?: MaybeRefOrGetter<FilterBarFilter[]>;
  /** The fields the user can sort by */
  sortOptions?: MaybeRefOrGetter<FilterBarSortOption[]>;
  /** Fields the search looks at. Default: every text and number field of a row */
  searchKeys?: string[];
  /** Replaces `searchKeys`: the text of a row the search looks at, e.g. a name and an email together */
  searchText?: (row: T) => string;
  /** A matcher for the filter with that key, instead of the built-in rule */
  match?: Record<string, (row: T, value: unknown) => boolean>;
  /** Replaces the search and every filter */
  filterFn?: (row: T, value: FilterBarValue) => boolean;
  /** The starting search, filters and sort */
  initial?: Partial<FilterBarValue>;
  /** Your own ref (e.g. kept in the URL) instead of the one the composable creates */
  filter?: Ref<FilterBarValue>;
}

export interface FilterBarState<T extends object = TableRow> {
  /** The search, the filters and the sort. Replace it, don't mutate it */
  filter: Ref<FilterBarValue>;
  /** Every row that matches the search and the filters, sorted */
  filtered: ComputedRef<T[]>;
  /** A search or a filter is set */
  active: ComputedRef<boolean>;
  /** Clears the search, the filters and the sort */
  reset: () => void;
  /** Clears the search and the filters and keeps the sort */
  clearFilters: () => void;
  /** Props and listeners to spread with `v-bind` on `NFilterBar` */
  bind: {
    modelValue: FilterBarValue;
    "onUpdate:modelValue": (value: FilterBarValue | undefined) => void;
    filters: FilterBarFilter[];
    sortOptions: FilterBarSortOption[];
  };
}

/** A saved set of search, filters and sort that `NFilterBar` can switch to */
export interface FilterBarView {
  id: string | number;
  label: string;
  value: FilterBarValue;
}

export interface FilterBarProps {
  /** Default: `"md"` */
  size?: ComponentSize;
  /** Accent of the radios, checkboxes and yes/no choices in the filter editors. Default: `"primary"` */
  color?: ButtonColor;
  /** The search, the filters and the sort (`v-model`). It is never mutated, a new object is emitted */
  modelValue?: FilterBarValue;
  /** The filters the user can set */
  filters?: FilterBarFilter[];
  /** Shows the search field. Default: `true` */
  searchable?: boolean;
  /** Default: `"Search…"` */
  searchPlaceholder?: string;
  /** Milliseconds to wait after typing before the search is emitted in `v-model`. Enter and clearing apply it at once. Default: `300` */
  debounce?: number;
  /** The columns the user can sort by. Without them there is no sort menu */
  sortOptions?: FilterBarSortOption[];
  /** Saved views the user can switch to */
  views?: FilterBarView[];
  /** The `id` of the current view (`v-model:view`). It is cleared when the value is edited */
  view?: string | number | null;
  /** Lets the user save the current value as a view: the menu gets a save item that emits `save-view`. Default: `false` */
  saveable?: boolean;
  /** Turns a filter's value into the text of its chip. Return `undefined` to use the default: option labels, `Intl` for dates and numbers */
  formatValue?: (filter: FilterBarFilter, value: unknown) => string | undefined;
  /** BCP 47 tag of the dates and numbers in the chips. Default: the browser's */
  locale?: string;
  /** Accessible name of the bar. Default: `"Filter bar"` */
  label?: string;
  /** Accessible name of the search field. Default: `"Search"` */
  searchLabel?: string;
  /** Default: `"Clear search"` */
  clearSearchLabel?: string;
  /** Default: `"Filters"` */
  filtersLabel?: string;
  /** Default: `"Clear all"` */
  clearLabel?: string;
  /** Default: `"Reset"` */
  resetLabel?: string;
  /** Default: `"Done"` */
  doneLabel?: string;
  /** Start of the accessible name of a chip's remove button. Default: `"Remove filter"` */
  removeLabel?: string;
  /** Default: `"Sort"` */
  sortLabel?: string;
  /** Default: `"Ascending"` */
  ascendingLabel?: string;
  /** Default: `"Descending"` */
  descendingLabel?: string;
  /** Item of the sort menu that removes the sorting. Default: `"Default order"` */
  defaultSortLabel?: string;
  /** Default: `"Views"` */
  viewsLabel?: string;
  /** Default: `"Save current view"` */
  saveViewLabel?: string;
  /** Default: `"Yes"` */
  yesLabel?: string;
  /** Default: `"No"` */
  noLabel?: string;
  /** `NButton` props of the Filters, Sort and Views buttons, e.g. `{ glassShadow: false }` */
  toolbarButton?: ButtonProps;
  disabled?: boolean;
}

/** How one of your statuses looks. Every field is optional */
export interface StatusBadgeItem {
  /** Default: `"neutral"` */
  color?: ButtonColor;
  /** Text shown instead of the status value itself, e.g. a translation */
  label?: string;
  /** The dot sends out a ring, e.g. for a live state */
  pulse?: boolean;
}

export interface StatusBadgeProps {
  /** The value from your data (`"active"`, `"banned"`, `1`, ...). It is looked up in `statuses` and, without a match, shown as it is in neutral */
  status?: string | number;
  /** Your statuses, by value: `{ active: { color: "success" }, banned: { color: "error", label: "Banned" } }`. There are no built-in ones */
  statuses?: Record<string, StatusBadgeItem>;
  /** Replaces the text. The default slot replaces it too */
  label?: string;
  /** Replaces the color of the status */
  color?: ButtonColor;
  /** Default: `"soft"` */
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Replaces the `pulse` of the status. Default: `false` */
  pulse?: boolean;
  /** Default: `true` */
  pill?: boolean;
}

export const DATE_TIME_FORMATS = [
  "relative",
  "date",
  "time",
  "datetime",
] as const;
export const DATE_TIME_STYLES = ["short", "medium", "long", "full"] as const;

export type DateTimeFormat = (typeof DATE_TIME_FORMATS)[number];
export type DateTimeStyle = (typeof DATE_TIME_STYLES)[number];

export interface DateTimeProps {
  /** A `Date`, a timestamp in milliseconds, or a date string. Nothing valid shows `empty` */
  value?: Date | string | number | null;
  /** `relative` is "2 hours ago" and keeps updating. Default: `"datetime"` */
  format?: DateTimeFormat;
  /** A BCP 47 tag such as `"he"`. Default: the locale of the browser */
  locale?: string;
  /** Length of the date, for `date` and `datetime`. Default: `"medium"` */
  dateStyle?: DateTimeStyle;
  /** Length of the time, for `time` and `datetime`. Default: `"short"` */
  timeStyle?: DateTimeStyle;
  /** An IANA zone such as `"UTC"`. Default: the zone of the browser */
  timeZone?: string;
  /** Shows the exact date and time in a tooltip. Default: `true` for `relative`, `false` for the others */
  tooltip?: boolean;
  /** Shown when there is no valid value. Default: `"—"` */
  empty?: string;
  /** Milliseconds between updates of a `relative` time. `0` stops them. Default: `30000` */
  refresh?: number;
}

export const COUNTRY_LOCALES = ["en", "he"] as const;
export type CountryLocale = (typeof COUNTRY_LOCALES)[number];

export const COLOR_MODES = ["light", "dark", "system"] as const;

export type ColorMode = (typeof COLOR_MODES)[number];

/** Augmented by `.noofpi/ui-theme.d.ts` with the theme names of the exported `theme.d.ts` */
export interface ThemeRegister {}

export type ThemeName = ThemeRegister extends {
  name: infer Name extends string;
}
  ? Name
  : string;

export interface ThemeInfo {
  name: ThemeName;
  /** Primary color */
  color: string;
  /** Secondary color, when the theme has one */
  secondary?: string;
}

export interface ThemePickerProps {
  /** Default: `button.size` of the `NConfigProvider`, or its `size`, or `"md"` */
  size?: ComponentSize;
  /** Accessible name of the button and the menu. Default: `"Theme"` */
  label?: string;
  /** Style of the menu: preview cards, or one column of color circles with the names. Default: `"cards"` */
  menuStyle?: "cards" | "list";
  /** Size of the color circle of the `"list"` menu, any CSS length. Default: `"1.25rem"` (the `--n-picker-dot-size` token) */
  circleSize?: string;
  /** Smallest width of a preview card, any CSS length. Default: `"7rem"` (the `--n-picker-card-w` token) */
  cardWidth?: string;
  /** Height of the color block of a preview card, any CSS length. Default: `"1.75rem"` (the `--n-picker-swatch-h` token) */
  swatchHeight?: string;
}

export interface ColorModePickerProps {
  /** Default: `button.size` of the `NConfigProvider`, or its `size`, or `"md"` */
  size?: ComponentSize;
  /** Accessible name of the button and the menu. Default: `"Color mode"` */
  label?: string;
  /** Default: `"Light"` */
  lightLabel?: string;
  /** Default: `"Dark"` */
  darkLabel?: string;
  /** Default: `"System"` */
  systemLabel?: string;
}

export interface PhoneInputProps {
  /** `+` and digits, e.g. `"+972501234567"`, `null` when empty (`v-model`) */
  modelValue?: string | null;
  /** ISO 3166-1 alpha-2 code (`v-model:country`). Default: `"US"` */
  country?: string;
  /** Allowed country codes. Default: all */
  countries?: readonly string[];
  /** Language of the country names. Default: `"en"` */
  locale?: CountryLocale;
  /** Default: the `size` of the `NConfigProvider`, or `"md"` */
  size?: InputSize;
  placeholder?: string;
  /** Native `name`: a hidden input submits the value with a surrounding `<form>` */
  name?: string;
  /** Mark invalid without an `NFormField` around it. Default: `false` */
  invalid?: boolean;
  disabled?: boolean;
  /** Accessible name of the number field without an `NFormField` label. Default: `"Phone number"` */
  label?: string;
  /** Accessible name of the country dropdown. Default: `"Country"` */
  countryLabel?: string;
}

export interface LightboxItem {
  /** Image URL */
  src: string;
  /** Alt text of the image. Default: `""` */
  alt?: string;
  /** Caption title */
  title?: string;
  /** Caption text below the title */
  description?: string;
}

export interface LightboxProps {
  items?: LightboxItem[];
  /** Open state (`v-model:open`). It doesn't open without items */
  open?: boolean;
  /** Index of the shown image (`v-model:index`). Default: `0` */
  index?: number;
  /** Wrap around from the last image to the first and back. Default: `false` */
  loop?: boolean;
  /** Zoom with click, wheel, pinch, keys and buttons. Default: `true` */
  zoom?: boolean;
  /** Highest zoom. Default: `4` */
  maxZoom?: number;
  /** `Escape` and a click outside the image close it. Default: `true` */
  dismissible?: boolean;
  /** Size of the buttons. Default: the `size` of the `NConfigProvider`, or `"md"` */
  size?: ComponentSize;
  /** Teleport target, `false` renders it in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Accessible name. Default: `"Image viewer"` */
  label?: string;
  /** Default: `"Close"` */
  closeLabel?: string;
  /** Default: `"Previous image"` */
  prevLabel?: string;
  /** Default: `"Next image"` */
  nextLabel?: string;
  /** Default: `"Zoom in"` */
  zoomInLabel?: string;
  /** Default: `"Zoom out"` */
  zoomOutLabel?: string;
  /** The counter. Default: `` (n, total) => `${n} of ${total}` `` */
  counterLabel?: (position: number, total: number) => string;
  /** Shown when an image fails to load. Default: `"Image failed to load"` */
  errorText?: string;
}

export interface CountryProps {
  /** ISO 3166-1 alpha-2 code, e.g. `"IL"`. An unknown code is shown as text, without a flag */
  code?: string;
  /** Language of the name. Default: `"en"` */
  locale?: CountryLocale;
  /** Shows just the flag, with the name as its accessible name and `title` */
  flagOnly?: boolean;
  /** Shows just the name */
  nameOnly?: boolean;
  /** Size of the flag and the text. Default: `"md"` */
  size?: ComponentSize;
  /** Classes put on the flag, e.g. `"size-6"`, to size it apart from the text. Like `iconClass` of `useCountries` */
  iconClass?: string;
}

export interface CodeBlockProps {
  /** The text to show. Any language works, but only JSON, TypeScript / JavaScript and Bash are colored */
  code?: string;
  /** A value to show as formatted JSON, instead of `code`. Sets `language` to `"json"` unless given */
  json?: unknown;
  /** Shown in the header. Colors the code when it is `"json"`, `"ts"` (also `tsx`, `js`, `jsx`) or `"bash"` (also `sh`, `shell`, `zsh`) */
  language?: string;
  /** Shown in the header, instead of `language` */
  title?: string;
  /** Shows a copy button. Default: `true` */
  copyable?: boolean;
  /** Numbers the lines. Default: `false` */
  lineNumbers?: boolean;
  /** Wraps long lines instead of scrolling. Default: `false` */
  wrap?: boolean;
  /** CSS max-height of the code, which then scrolls, e.g. `"20rem"` */
  maxHeight?: string;
  /** Accessible name of the copy button. Default: `"Copy"` */
  copyLabel?: string;
  /** Accessible name of that button right after copying. Default: `"Copied"` */
  copiedLabel?: string;
}

export interface KbdProps {
  /** Keys of a shortcut, as an array or joined with `+`: `"mod+k"`. Use an array for the `+` key itself. Without it the default slot is a single key */
  keys?: string | string[];
  size?: ComponentSize;
  /** Draws the Apple symbols (`⌘`, `⌥`, `⇧`) and turns `mod` into `⌘`. Default: detected from the platform */
  mac?: boolean;
}

export const SPLITTER_ORIENTATIONS = ["horizontal", "vertical"] as const;
export type SplitterOrientation = (typeof SPLITTER_ORIENTATIONS)[number];

export interface SplitterProps {
  /** `horizontal` puts the panes side by side, `vertical` stacks them. Default: `"horizontal"` */
  orientation?: SplitterOrientation;
  /** Size of the first pane in percent (`v-model:size`). Default: `50` */
  size?: number;
  /** The size that a double click on the handle returns to. Default: `50` */
  defaultSize?: number;
  /** Smallest size of the first pane, in percent. Default: `10` */
  min?: number;
  /** Largest size of the first pane, in percent. Default: `90` */
  max?: number;
  /** Percent a key press moves the handle (Shift moves it five times as much). Default: `2` */
  step?: number;
  disabled?: boolean;
  /** Accessible name of the handle. Default: `"Resize"` */
  handleLabel?: string;
}

export interface TourStep {
  /** Element to highlight: a CSS selector, an element, or a function that returns one. Without it, or when it is not found, the step is centered */
  target?: string | HTMLElement | (() => HTMLElement | null | undefined);
  title?: string;
  content?: string;
  /** Side of the target the card goes on. Default: `"bottom"` */
  placement?: TooltipPlacement;
}

export interface TourProps {
  steps: TourStep[];
  /** Open state (`v-model:open`) */
  open?: boolean;
  /** Index of the current step (`v-model:step`) */
  step?: number;
  /** Space around the highlighted element, in px. Default: `8` */
  padding?: number;
  /** Dims the page around the highlighted element. Default: `true` */
  overlay?: boolean;
  /** Skips the tour when the dimmed area is clicked. Default: `false` */
  closeOnOverlay?: boolean;
  /** Where the tour is rendered (a selector or an element), or `false` to render in place. Default: `"body"` */
  to?: string | HTMLElement | false;
  /** Default: `"Next"` */
  nextLabel?: string;
  /** Default: `"Back"` */
  prevLabel?: string;
  /** Default: `"Done"` */
  doneLabel?: string;
  /** Default: `"Skip"` */
  skipLabel?: string;
}
