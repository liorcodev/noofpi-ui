import {
  computed,
  getCurrentInstance,
  onMounted,
  ref,
  shallowRef,
  type ComputedRef,
  type WritableComputedRef,
} from "vue";
import type { ColorMode, ThemeInfo, ThemeName } from "../types";

/** The API of the `theme.js` exported by Color Theme Studio */
interface ColorThemeAPI {
  change(name: ThemeName): void;
  getThemes(): ThemeInfo[];
  getCurrentTheme(): ThemeName;
}

export interface UseThemeReturn {
  /** The selected light/dark/system setting */
  mode: WritableComputedRef<ColorMode>;
  /** Whether dark mode is applied */
  isDark: ComputedRef<boolean>;
  /** The current palette, `undefined` on the server and without a `theme.js` */
  theme: WritableComputedRef<ThemeName | undefined>;
  themes: ComputedRef<ThemeInfo[]>;
  setTheme: (name: ThemeName) => void;
}

// Also read by the script that the `noofpiUi()` vite plugin inlines
const MODE_KEY = "user-color-mode";

// Shared by every caller. Only changed in the browser, so requests on the server never share a choice
const selected = ref<ColorMode>("system");
const dark = ref(false);
const palette = ref<ThemeName>();
const palettes = shallowRef<ThemeInfo[]>([]);
let media: MediaQueryList | undefined;

const colorTheme = () =>
  (window as unknown as { ColorTheme?: ColorThemeAPI }).ColorTheme;

function apply() {
  dark.value =
    selected.value === "dark" ||
    (selected.value === "system" && !!media?.matches);
  const html = document.documentElement;
  html.classList.toggle("dark", dark.value);
  html.style.colorScheme = dark.value ? "dark" : "light";
}

function syncPalette() {
  const api = colorTheme();
  if (!api) return;
  palettes.value = api.getThemes();
  palette.value = api.getCurrentTheme();
}

function start() {
  if (media || typeof window === "undefined") return;
  media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", apply);
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(MODE_KEY);
  } catch {}
  if (saved === "light" || saved === "dark") selected.value = saved;
  apply();
  document.documentElement.addEventListener("themechange", syncPalette);
  syncPalette();
}

function setMode(mode: ColorMode) {
  if (typeof window === "undefined") return;
  start();
  selected.value = mode;
  try {
    localStorage.setItem(MODE_KEY, mode);
  } catch {}
  apply();
}

function setTheme(name: ThemeName) {
  if (typeof window === "undefined") return;
  start();
  const api = colorTheme();
  if (!api) {
    console.error(
      "[noofpi-ui] useTheme: window.ColorTheme is missing. Set `colorMode.themeJs` in noofpiUi()",
    );
    return;
  }
  api.change(name);
  syncPalette();
}

/**
 * Light/dark mode and the palettes of the Color Theme Studio `theme.js`, which saves the chosen palette itself.
 * In a component the saved choices are read once it is mounted, so the first render matches the server
 */
export function useTheme(): UseThemeReturn {
  if (getCurrentInstance()) onMounted(start);
  else start();

  return {
    mode: computed({ get: () => selected.value, set: setMode }),
    isDark: computed(() => dark.value),
    theme: computed({
      get: () => palette.value,
      set: (name) => name && setTheme(name),
    }),
    themes: computed(() => palettes.value),
    setTheme,
  };
}
