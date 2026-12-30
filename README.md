<div align="center">

<img src="./assets/logo.svg" alt="noofpi-ui logo" width="96" height="96">

# noofpi-ui

Tailwind (v4) components for [noofpi](https://www.npmjs.com/package/noofpi)

Built like Nuxt UI: auto-imported `N*` components, styled by CSS variables you can override, themed by

[Color Theme Studio](https://liorcodev.github.io/color-theme-studio/docs).

[![npm version](https://img.shields.io/npm/v/noofpi-ui.svg)](https://www.npmjs.com/package/noofpi-ui) [![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](https://opensource.org/licenses/MIT)

</div>

## Install

```sh
bun add noofpi-ui
```

Requires `noofpi` with `tailwind: true`, plus the peer dependencies `tailwindcss` (>=4.3), `vite` (>=7) and `vue` (>=3.5). The package ships `.vue` source, so it must be compiled by your Vite build.

## Setup

Add the Vite plugin in `noofpi.config.ts`. It auto-imports the `N*` components in templates, bundles `noofpi-ui` for SSR and writes component types to `.noofpi/ui-components.d.ts`.

```ts
import { defineNoofpiConfig } from "noofpi";
import { noofpiUi } from "noofpi-ui/vite";

export default defineNoofpiConfig({
  tailwind: true,
  vite: { plugins: [noofpiUi()] },
});
```

Import the styles in your main CSS file, after Tailwind:

```css
@import "tailwindcss";

/* Color Theme Studio export (--color-theme-50 ... 950) */
@import "./theme.css";
@import "noofpi-ui";

@custom-variant dark (&:where(.dark, .dark *));
```

Without a Color Theme Studio export, the primary color falls back to noofpi's green.

## Usage

```vue
<template>
  <NCard>
    <NButton>Save</NButton>
  </NCard>
</template>
```

Components are auto-imported, no `import` needed.

### Countries

`useCountries` from `noofpi-ui/countries` returns country items (code, name, circle flag) for `NSelect` and `NCombobox`. It needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`. The flags are inline SVG, so no CSS setup is needed.

```vue
<script setup lang="ts">
import { useCountries } from "noofpi-ui/countries";
const countries = useCountries(); // or useCountries({ locale: "he", iconClass: "size-5" })
</script>

<template>
  <NSelect v-model="country" :items="countries" />
</template>
```

`NCountry` shows a country by its code, and `NPhoneInput` is a phone number field with a country dropdown. They need the same optional peers, and are auto-imported when those are installed.

```vue
<NPhoneInput v-model="phone" v-model:country="country" />
<!-- phone: "+972501234567", country: "IL" -->
```

## Defaults

`NConfigProvider` sets the defaults of the components inside. `glass` applies to every component with the glass look, and each component's own config wins over it. `button` applies to buttons only.

```vue
<NConfigProvider
  size="sm"
  :glass="{ enable: true, shadow: false, sheen: false }"
  :button="{ glassSheen: true, glassLift: false, size: 'lg' }"
  :switch="{ glass: false }"
  :badge="{ glass: false, variant: 'soft' }"
>
  <!-- Components -->
</NConfigProvider>
```

## Light/dark mode and themes

Point the plugin at the `theme.js` and `theme.d.ts` exported by Color Theme Studio, and keep importing its `theme.css` as above:

```ts
noofpiUi({
  colorMode: {
    themeJs: "app/assets/theme.js",
    themeTypes: "app/assets/theme.d.ts", // optional, types the theme names
  },
});
```

The saved or system light/dark mode and the saved theme are applied before first paint. `useTheme` reads and changes them, and `<NThemePicker />` and `<NColorModePicker />` are ready-made controls for them. `<NThemePicker menu-style="list" />` lists the themes in one column, each with a color circle, instead of preview cards. `circle-size`, `card-width` and `swatch-height` set their sizes, e.g. `circle-size="2rem"`.

```ts
import { useTheme } from "noofpi-ui";

const { mode, isDark, theme, themes, setTheme } = useTheme();

mode.value = "dark"; // "light", "dark" or "system"
setTheme("ocean-blue");
```

## Theming

Components are styled by `--ui-*` CSS variables. Override them with plain CSS after the import:

```css
:root {
  --ui-primary-500: var(--color-brand-500);
}
```

## Documentation

https://liorcodev.github.io/noofpi-ui-docs/
