# Changelog

All notable changes to noofpi-ui are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [2.1.0] - 2026-12-31

### Added

- `submitVariant` on `NAuthForm` sets the variant of its submit button, e.g. `submit-variant="soft"`.
- `glow` on `NAvatarUpload` takes `NGlow` props and puts the glow around the avatar only. An `NGlow` around the whole component also covers its rejection message, and stretched when one showed.
- `hideError` on `NAvatarUpload` hides the rejection message on screen, e.g. to show it in a toast from the `error` event. Screen readers still get it.

### Changed

- The rejection message of `NAvatarUpload` is at most 12rem wide, so a long file name wraps instead of widening the component.

## [2.0.1] - 2026-12-30

### Fixed

- Type-checking failed in projects with `noUnusedLocals`, because of unused declarations in `NCommandPalette` and `NFilterBar`.

## [2.0.0] - 2026-12-30

### Added

- `md-lg` size on the sized components and on `NConfigProvider`: like `md`, but buttons, fields and rows are 40px high, including the root folder row and search field of `NFileExplorer` and the search field of `NTree`.
- `glass` on `NConfigProvider`: `{ enable, shadow, sheen }` sets the glass look of every supported component. The defaults are off, on and on.
- `switch`, `checkbox`, `checkboxGroup`, `radioGroup`, `pagination`, `accessibility`, `carousel`, `calendar`, `numberInput`, `tabs` and `scrollToTop` on `NConfigProvider`: default glass and appearance props of those components. `badge` also sets `variant`, `color`, `size`, `pill` and `glassSheen`, and `button` sets `glassSheen`. A component's own prop wins, then its config, then `glass`. A nearer `size` or `glass` beats a component config of an outer provider.
- `glassSheen` prop on the components with a hover sheen.
- `useTheme`: the light/dark/system mode and the palettes of the Color Theme Studio `theme.js`.
- `colorMode: { themeJs, themeTypes }` on `noofpiUi()`: applies the mode and runs `theme.js` before first paint, and types the theme names from `theme.d.ts`.
- `NThemePicker` and `NColorModePicker`. The theme cards are in two columns, or one for a single theme. `menu-style="list"` on `NThemePicker` shows one column of color circles with the theme names instead. Size them with the `circleSize`, `cardWidth` and `swatchHeight` props, or the `--n-picker-dot-size`, `--n-picker-card-w` and `--n-picker-swatch-h` tokens.
- `NPhoneInput` (from `noofpi-ui/countries`): a country dropdown and a number field with a `+972…` value.
- `NLightbox`: a full-screen image viewer with zoom, pan and swipe.

### Changed

- **Breaking:** `button` on `NConfigProvider` only applies to buttons. To give the other controls the glass look, use `glass`: `:button="{ glass: true, glassShadow: false }"` becomes `:glass="{ enable: true, shadow: false }"`.
- `NDashboard` passes its `size` to the `NHeader` and `NSidebar` inside, unless they set their own.
- `NFileExplorer` follows its `size` everywhere: the folder rows, toolbar buttons, selection bar buttons, search field, folder tree and menus are 28, 36, 40 and 44px high for `sm`, `md`, `md-lg` and `lg`; the button at the end of a file row is a step smaller. Before, the buttons had fixed sizes, so in `md` they grow from 28 to 36px and the search field shrinks to 36px.

### Removed

- **Breaking:** the `glassSheen` prop of `NConfigProvider`. Use `:glass="{ sheen: false }"`.
- **Breaking:** the `defaultSize` option of `noofpiUi()`. Use `<NConfigProvider size="sm">` at the root of the app.

### Fixed

- `NAccessibility` wasn't auto-imported by `noofpiUi()`, so using it without an `import` failed with "Failed to resolve component".

## [1.29.0] - 2026-12-30

### Added

- `glassLift` on `NButton`, also as `button.glassLift` on `NConfigProvider`: `false` stops a `glass` button lifting on hover.
- `header` and `footer` on `NConfigProvider`: default props of the `NHeader`s and `NFooter`s inside. A component's own prop wins. Their types are `HeaderDefaults` and `FooterDefaults`.

### Changed

- `sm`, `md` and `lg` buttons and inputs are now 28, 36 and 44px high, like menu, tab and pagination rows. Buttons were 32, 40 and 46px, and inputs 32, 40 and 48px. The side padding of those buttons is 10, 12 and 14px (was 12, 16 and 20px). To keep the old sizes, add to your CSS:

  ```css
  :root {
    --n-btn-h-sm: 2rem;
    --n-btn-h-md: 2.5rem;
    --n-btn-h-lg: 2.875rem;
    --n-btn-px-sm: 0.75rem;
    --n-btn-px-md: 1rem;
    --n-btn-px-lg: 1.25rem;
    --n-input-h: 2.5rem;
    --n-input-h-sm: 2rem;
    --n-input-h-lg: 3rem;
  }
  ```

- `NHeader` buttons and menu toggles follow its `size`; a button's own `size` still wins.

### Fixed

- A `NHeader` or `NFooter` button with `as: NoofpiLink` threw an error on click.
- With `linkAs`, the current page's link in `NHeader` and `NFooter` wasn't highlighted.

## [1.28.0] - 2026-12-29

### Added

- `fieldErrors` on `NForm`, `NFormField` and `NAuthForm` keeps a validation error from moving the content below it: `float` puts it in the gap under the field, `reserve` always keeps a line for it. The default, `push`, is unchanged. With `help`, a floating error takes its place. `float` adds a little space under each field. A floating error can overlap what follows if it wraps or the gap is small.
- `alertPlacement` on `NAuthForm` keeps its `error` from moving the submit button: `reserve` keeps its space above the button, `below` puts it under the button. The default, `push`, is unchanged.

## [1.27.1] - 2026-12-27

### Security

- `NForm` and `NAuthForm` render `method="post"`. A form submitted before the page's script ran, or after it failed to load, used the browser's default `GET`, which put values such as the `NAuthForm` password in the URL.

## [1.27.0] - 2026-12-27

### Added

- `NBrand`, a logo image beside the brand name. The logo stays vertically centered and `align` (`start`, `center` or `end`) moves the text. `chars` colors or styles parts of the name, by position (`{ from: 3, to: 5 }`) or by text (`{ match: "BR" }`), one range or several. `logoSize` sets the height of the logo, and a wide logo shrinks to fit a narrow screen. Also `logoDark`, `reverse`, `size`, `as` and `to`.
- `glass` and `glassShadow` on `NBadge`. A link or button badge also gets the sheen on hover.
- `badge` on `NConfigProvider` sets `glass` and `glassShadow` for every badge inside it, including the badges of other components: `<NConfigProvider :badge="{ glass: true }">`. The `glass` of `button` doesn't apply to badges.
- `glassSheen` on `NConfigProvider` turns off the hover sheen of every `glass` control inside it: `<NConfigProvider :glass-sheen="false">`.

### Deprecated

- The `defaultSize` option of `noofpiUi()`, which will be removed in 2.0.0. Set `<NConfigProvider size="sm">` at the root of the app instead.

### Fixed

- A long label in an `inline` `NKeyValue` didn't wrap, pushing a button or other value out of its container on narrow screens.

## [1.26.1] - 2026-12-27

### Fixed

- The close button of `NNotice` (`close`) pushed its content down; it now sits in the top corner and takes no height.

## [1.26.0] - 2026-12-26

### Added

- `NNotice`, a window in the center of the screen with an icon, a title, a message and buttons (`actions` or the `#actions` slot). `Escape` and a click outside don't close it. `closing="auto"` closes it after `delay` seconds and emits `timeout`; `close` adds a close button, which emits `close`. `iconSize` sets the size of its icon.
- `iconSize` on `NEmptyState` sets the size of its icon, in pixels or as a CSS size, and the box around it follows, e.g. `icon-size="3rem"`.
- `description` in the `ui` of `NAuthForm` adds classes to its description, e.g. `:ui="{ description: 'text-base' }"`.
- `fill` on `NFlex` makes it take the `min-height` of its parent, so it can center its content in it, e.g. in an `NMain` with `full-height-subtract="header"`.
- `submitIcon` on `NAuthForm` adds an icon before the label of its submit button, e.g. `submit-icon="i-lucide-log-in"`.

### Changed

- TypeScript stays on `~6.0.3`, as `vue-tsc` can't run on TypeScript 7.1.

### Fixed

- The icon of `NEmptyState` followed the text size instead of its `1.75rem`, leaving it small in its box.

## [1.25.0] - 2026-12-25

### Added

- `fullHeightSubtract` on `NMain` makes it at least as tall as the screen: `"none"` the full height, `"header"` less the `NHeader` before it, following the header's size and border, e.g. `full-height-subtract="header"`.
- `sticky` and `fixed` on `NFooter` keep it at the bottom of the screen. A sticky footer keeps its place in the page; a fixed one takes no space and covers what is behind it.
- `descriptionSize` on `NTitle` sets the description's font size without changing its heading, e.g. `description-size="1rem"`.
- `ui` on `NAuthForm` adds classes to its `title`, `alert` and `submit` button, e.g. `:ui="{ title: 'text-2xl', alert: 'text-center', submit: 'mt-5' }"`.
- `glassShadow` next to `glass`, also in the `button` of `NConfigProvider`. `false` removes the drop shadow and the glow of the glass look and keeps the rim, blur and gradient.
- The glass look, with `glass` and `glassShadow` props, on `NSwitch`, `NRadioGroup`, `NCheckbox`, `NCheckboxGroup`, `NPagination`, `NAccessibility` (trigger and option buttons), the arrows of `NCarousel`, the month arrows of `NCalendar`, the buttons of `NNumberInput` and the selected tab of `pill` `NTabs`.
- `glass` and `glassShadow` props on `NScrollToTop`.
- `toolbarButton` on `NFilterBar` sets `NButton` props of the Filters, Sort and Views buttons, e.g. `:toolbar-button="{ glassShadow: false }"`. The buttons inside the popovers are not affected.

### Changed

- The `button.glass` and `button.glassShadow` of an `NConfigProvider` apply to every component with the glass look, not only to buttons. With `button.glass` on, switches, radios, checkboxes and the other controls listed above turn glass too.

## [1.24.0] - 2026-12-25

### Added

- `headingSize` on `NTitle` sets the heading's font size without changing its description, e.g. `heading-size="1.5rem"`. A plain icon keeps its size and stays aligned with the heading.
- `paddingY` on `NDashboard` overrides the vertical padding of its main area without changing the horizontal padding, e.g. `padding-y="0"`.
- `block` on `NGlow` makes the glow and its content wrapper fill the available width. Use it with `block` on an `NButton` inside to make the button full width too. A block glow's effects don't cause horizontal scrolling: `size` sets how far `glow` and `gradient` reach by a fixed length, `aurora` and `blur` reach 1rem, `glow` pulses by opacity, the pulsing `ring` ripples as a shadow and `sparkles` show above and below the content.
- `glass` on `NButton`: an opt-in glass look that keeps the button's color and adds a light rim, depth, a background blur, a colored shadow and a sheen on hover. It applies to the `solid`, `soft`, `subtle` and `outline` variants.
- `button` on `NConfigProvider` sets the default `glass`, `variant`, `color`, `shape` and `size` of the `NButton`s inside, e.g. `:button="{ glass: true, shape: 'pill' }"`. A button's own prop wins, including the ones other components set on their internal buttons.

## [1.23.0] - 2026-12-23

### Added

- `variant` on toasts and on `NToaster`: `accent` (default, the look they had), `outline` (a colored border and text on a plain background), `soft` (a tinted background), `subtle` (soft with a border) and `solid` (a full color background). `NToaster` sets it for every toast and `toast.add({ variant })` overrides it.
- `NChart`: a chart drawn in SVG, with no new dependency. `type` is `line`, `area`, `bar`, `donut`, `pie` or `sparkline`; `data`, `x` and `series` set the rows, the key of their label and the values to draw (`pie` and `donut` use the first series, one theme color per slice). `stacked` piles up bars or areas and `curve` smooths lines. It has a tooltip, a legend that hides series or slices, `formatX`, `formatY`, `height`, `size`, `grid`, `loading`, `emptyText`, a `center` slot for the hole of a donut and a table for screen readers (`label` names it). Negative values work and a missing value leaves a gap.

### Fixed

- `NToaster` no longer blinks with more than one toast. A leaving toast jumped to the start of the list, on top of the next one, before it faded out; it now fades where it is. The other toasts also slide to their new place instead of jumping there (`.n-toaster-move` now transitions `transform`).

## [1.22.0] - 2026-12-22

### Added

- `NKeyValue`: a single label and value, for one fact such as an email on a detail page (`NDataList` is the list of them). `label` and `value` set the pair, and the `label` and `value` slots replace them. `inline` puts them on one line with the value at the end, `size` is `sm`, `md` or `lg`, `truncate` cuts a long value with an ellipsis (the full text is its `title`), and `copyable` adds a copy button (`copyColor`, `copyLabel` and `copiedLabel`). It uses the colors and font sizes of `NDataList`.
- `NSecretInput`: an `NInput` for a secret such as an API key. It shows dots with a button that reveals it (`v-model:revealed`) and a button that copies it. `revealable` and `copyable` (both default `true`) turn the buttons off, `revealLabel`, `hideLabel`, `copyLabel` and `copiedLabel` name them, and `size`, `invalid` and every native attribute (`readonly`, `placeholder`) work as on `NInput`.
- `NSticky`: sticks its content to the top (`top`, default `0`) or the bottom (`bottom`) of the viewport. The default slot gets `stuck`, `v-model:stuck` reports it, `shadow` adds a shadow while it is stuck, and `zIndex` and `as` set the layer and the element. It follows the page scroll, not an inner scroll container.
- `NOverflowList`: shows the `items` (the `item` slot) that fit in one row and a "+N" button that lists the rest in a popover. `max` caps the visible items, the `overflow` slot (`items` and `count`) replaces the button, `moreLabel` names it, and `refresh()` measures again after the content of an item changed.
- `track` prop on `NTabs` for the `pill` variant: `"filled"` (default, the gray track), `"outline"` (a border with a transparent background, like a bordered `NToggleGroup`; `--n-tabs-pill-outline-bg` sets a background such as white) or `"none"` (no track at all, only the pills).
- `badge` and `badgeColor` on a `TabItem` of `NTabs`: a count or short text after the label, for tabs such as "All 128", "Banned 8". The badge of the selected `pill` tab follows the tab's colors.
- `equal` prop on `NToggleGroup`: every item is as wide as the longest one, so a long label no longer makes its item wider than the others. Unlike `block` it does not fill the width of the container.

### Fixed

- `NToggleGroup`: with `variant="link"` the items that are off no longer lose their padding and height (the `link` button variant removes both); they keep the size of the checked item.

## [1.21.1] - 2026-12-21

### Fixed

- `NFilterBar` gives its form fields a `name`, so browsers no longer report a form field without an `id` or `name`: the search field is named `search`, and the text field, the number field and the checkboxes of a filter's editor are named after the filter's `key` (a checkbox also after its option value).

## [1.21.0] - 2026-12-21

### Added

- `NTitle`: a compact title for a card or a section: an `icon` in the `color` (default `primary`) before the `title`, with an optional muted `description` under it. `variant` is `plain` (default, the icon alone), `soft` (a tinted tile, like the icon of `NStat` and `NDataList`), `solid` or `outline`, the last three putting the icon in a tile. `tileSize` is the tile's width and height: `md` (default, 2.25rem) or `lg` (2.5rem, the size of the `NDataList` icon). `size` is `sm`, `md` or `lg`, and `headingAs` is the title element (default `h3`). The default slot replaces the title, and the `icon` and `description` slots replace theirs. Unlike `NLabel` it is a heading, and unlike `NSection` and `NPageHeader` it is small enough to sit inside a card. The size tokens are `--n-title-fs-{sm,md,lg}`.

### Fixed

- `NDateTime` reads a date-time string without a zone, such as the SQLite `CURRENT_TIMESTAMP` `2026-12-21 14:45:00`, as UTC. It was read as local time, so a value saved just now showed as hours ago. A string with a `Z` or an offset, a date-only string, a timestamp and a `Date` are read as before.

## [1.20.0] - 2026-12-21

### Added

- `NButton` has a `tooltip` prop: a text, or an object of `NTooltip` props (`{ text, placement, delay, ... }`). The button is wrapped in an `NTooltip`, which also shows while it is disabled. An empty text shows no tooltip, so it can follow the state: `<NButton :disabled="restricted" :tooltip="reason" />`. Without the prop nothing changes.
- `NStatusBadge`: an `NBadge` with a status dot. `status` is the value from your data and `statuses` is your own map of values to `{ color, label, pulse }`; there are no built-in statuses, and an unlisted value is shown as it is, in neutral. `label`, `color` and `pulse` override the status. `variant` defaults to `soft` and `pill` to `true`.
- `NDateTime`: a `<time>` that formats a `value` (a `Date`, a timestamp or a date string) in a locale-aware way. `format` is `relative` ("2 hours ago", kept current every `refresh` ms, with the exact time as a tooltip), `date`, `time` or `datetime` (default). Also `locale`, `dateStyle`, `timeStyle`, `timeZone`, `tooltip` and `empty`.
- `NCountry`, from `noofpi-ui/countries`: the flag and name of an ISO country `code`, in `locale` `en` or `he`, with `flagOnly`, `nameOnly`, `size` and `iconClass` (classes put on the flag, e.g. `size-6`, to size it apart from the text, like `useCountries`). It needs the optional peers of `useCountries`. The vite plugin auto-imports it when they are installed.
- `NCodeBlock`: shows `code`, or a `json` value as formatted JSON, with a copy button. `language` colors JSON, TypeScript / JavaScript (`ts`, `tsx`, `js`, `jsx`) and Bash (`bash`, `sh`, `shell`, `zsh`); any other language is plain text. `title`, `lineNumbers`, `wrap`, `maxHeight` and `copyable` are optional.
- `NKbd`: a keyboard shortcut. `keys` is `"mod+k"` or an array; `mod` is `⌘` on Apple platforms and `Ctrl` elsewhere (`mac` forces it), and a screen reader hears the key names. The default slot is a single key.
- `NSplitter`: two resizable panes (`start` and `end` slots), side by side or stacked (`orientation`). `v-model:size` is the percent of the first pane, with `min`, `max`, `defaultSize` and `step`. The handle works by dragging, with the arrow keys, Home and End, and a double click resets it. It follows right-to-left layouts and emits `resizeEnd`.
- `NTour`: a guided walkthrough. `steps` are `{ target, title, content, placement }`, where `target` is a selector, an element or a function; a step without one is centered. It takes `v-model:open` and `v-model:step`, emits `finish` and `skip`, has `title` and `content` slots, and its labels are props.

## [1.19.0] - 2026-12-20

### Added

- `NStatusIcon`: an icon that shows one of two states, such as an email's verified or unverified. `value` picks between `on` and `off`, each an `{ icon, color, label }` that you pass; the label is also the icon's accessible name and tooltip. Without a `value` nothing is shown. It is sized by font-size like `NIcon`. The icon classes (e.g. `i-lucide-badge-check`) must appear as plain strings in your source for Tailwind to include them.
- `NConfirm`: asks "are you sure?" before an action. Its default slot is the trigger (e.g. a button); clicking it opens a dialog with the `title` and `description`, a cancel button and a confirm button (`cancelLabel`, `confirmLabel`, `color`). It emits `confirm`, closes unless `closeOnConfirm` is off, and takes `v-model:open`, `disabled` and `to`. While `loading`, the confirm button shows a spinner, cancel is disabled and the dialog can't be dismissed. Cancel has the initial focus.
- `NDataList` items have a `copyable` flag that shows a copy button next to the label, which copies the value. `copyColor`, `copyLabel` and `copiedLabel` set that button's color and name.
- `NDataList` has a `truncate` prop. It keeps each label whole and cuts a long value with an ellipsis, with the full text as the value's `title`. A custom `value` slot needs its own truncating element around the text.

## [1.18.2] - 2026-12-18

### Fixed

- `NGrid` `justify` now aligns the items inside their cell across (`justify-items`, values `start`, `center`, `end`, `stretch` and `baseline`), like `align` does down the column. It was `justify-content`, which does nothing when `columns` or `minItemWidth` make the columns fill the grid. To place the columns of a grid with fixed-width columns, use a class such as `justify-center`.

## [1.18.1] - 2026-12-18

### Fixed

- `NAvatarUpload` positions the badge at the corner of square avatars instead of too close to the center.

## [1.18.0] - 2026-12-18

### Added

- `NUserMenu`: the avatar menu of a signed-in user. An avatar button opens a menu that starts with the user (`name`, `description` and a `badge` such as the role) and goes on with your `items` (or groups of items). It takes `label`, `placement` (default `"bottom-end"`), `width`, `linkAs`, `disabled` and `v-model:open`, emits `select`, and its default slot replaces the avatar button. Hovering the avatar shows the `name` (or the `label`) as a tooltip.
- `NTable` has a `rowActions` prop: a function from a row to the items of its actions menu (`MenuItem[]`, or an array of arrays for groups). The menu, a ghost icon button named by `actionsLabel`, fills the `actions` column (`actionsKey` changes which) unless that column has its own `cell-actions` slot, and a row without items gets an empty cell. `actionsIcon` replaces the button's icon, and `actionsButton` takes any `NButton` props (`size`, `variant`, `color`, ...) for it.
- `NAvatarUpload`: an avatar the user clicks, or drops an image onto, to change it. A small camera badge on the avatar shows that it can be changed; the badge gives way to the hover overlay. `badge` turns it off, `badgeIcon` and `badgeColor` change it, and `overlayIcon` changes the icon of the hover overlay. `badgeSize` and `overlayIconSize` (or the `--n-avatar-upload-badge-size` and `--n-avatar-upload-overlay-icon-size` tokens) set their sizes. It checks `accept` and `maxSize`, previews the picked image at once and emits `select` (with the `File`), `remove` and `error`; the app does the upload. It has `loading`, `disabled`, `removable`, label props (`changeLabel`, `removeLabel`, `acceptError`, `sizeError`) and takes the `NAvatar` props (`src`, `alt`, `size`, `shape` and so on). Its `reset()` drops the preview, e.g. after a failed upload.
- `acceptError`, `sizeError` and `countError` props on `NFileUpload` replace its English validation messages (`{name}` is the file name and `{max}` the limit). The default messages are unchanged.
- `toast.success()`, `toast.error()`, `toast.warning()` and `toast.info()` (also on `useToast()`) show a toast of that color from a title, an optional description (a string, or a caught `Error`) and optional `ToastOptions`: `toast.error("Upload failed", error)`.
- `NPageHeader` has a `divider` prop that draws a line under the header.
- `NButton` logs a development warning when it has an icon but no label and no `aria-label` or `aria-labelledby`, because an icon-only button has no accessible name.
- `NToast` has a `closeLabel` prop, and `NAuthForm` has `showPasswordLabel` and `hidePasswordLabel` props, for the accessible names of their buttons. They were fixed English text ("Close", "Show password", "Hide password"), and their defaults are unchanged.

### Fixed

- `NTree` no longer exposes the expand arrow of a node as a separate button named "Expand" or "Collapse". The node already announces `aria-expanded`, so the arrow is hidden from assistive technology.

## [1.17.2] - 2026-12-16

### Fixed

- A slot that a parent adds or removes after the first render (`<template v-if="..." #trailing>`) now updates the component. `NInput`, `NButton`, `NAlert`, `NBanner`, `NToast`, `NEmptyState`, `NBadge`, `NLabel`, `NSeparator`, `NChip`, `NTooltip`, `NProgress`, `NSlider`, `NSection`, `NFooter`, `NHeader` and the sidebar button of `NDashboard` cached whether a slot exists, so they kept rendering an empty block, or never showed the new one.
- `NInput` no longer renders an icon without a name (and the Vue warning "Invalid prop: type check failed for prop name") when its `leading` or `trailing` slot is removed and no `icon` or `trailingIcon` is set.

## [1.17.1] - 2026-12-15

### Fixed

- `NInput` and `NTextarea` accept `null` as `v-model`, and show an empty field for it. A form value that comes from a nullable database column (`string | null`) no longer fails the type check.

## [1.17.0] - 2026-12-15

### Added

- `NFlex`: a flex container with props instead of utility classes: `direction`, `gap`, `rowGap`, `columnGap`, `align`, `justify`, `wrap`, `inline` and `as`. `direction`, `align`, `justify`, `wrap` and `gap` can be responsive: `:direction="{ base: 'column', md: 'row' }"`. `gap` is a step of the spacing scale (`0` to `12`) or any CSS length.
- `NGrid`: a grid container with `columns` (`1` to `12`, responsive), `minItemWidth` for a grid that fits as many columns as there is room for, and the same `gap`, `align`, `justify`, `inline` and `as` as `NFlex`.
- `NCombobox` shows the icon of the selected item in the field, like `NSelect` does, until the user types.
- `useFilterBar`: the search, filters and sort of a list kept in one place, for `NFilterBar` without a table. Spread `bind` on the filter bar and show `filtered`. It is what `useTableState` does for the filter bar, without columns, sorting by header or paging.

## [1.16.1] - 2026-12-15

### Fixed

- `useCountries` failed in dev with "does not provide an export named 'default'" when noofpi-ui was installed from the registry: Vite doesn't scan inside `node_modules`, so `i18n-iso-countries` (CommonJS) was served unconverted. `noofpiUi()` now pre-bundles it when the app has it installed.

## [1.16.0] - 2026-12-15

### Added

- `useCountries` from `noofpi-ui/countries`: country items (ISO code, name in `en` or `he`, circle flag icon) for `NSelect` and `NCombobox`. It needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`. It has its own entry point so that apps without those packages never load them. The flags are inline SVG, so no CSS setup is needed.
- `NMenu` `width` prop: a fixed width of the panel, any CSS length, e.g. `width="16rem"`.
- `NDashboard` `scrollbar` prop: `auto` (default), `stable`, `thin` or `hidden`, for the scrollbar of the main area.
- `NHeader` `background` and `darkBackground` props: the background color in light and dark mode, any CSS color, e.g. `background="transparent"`.
- `NAvatar` `size` also takes any CSS length, e.g. `size="256px"`. The fallback text and icon scale with it.

- `noofpi-ui/icon-sets` Tailwind plugin: emits every icon of the listed sets, so icon names built at runtime (`` `i-circle-flags-${code}` ``) get their CSS. Tailwind only emits icons whose class it finds written out in the source. Use it in your CSS: `@plugin "noofpi-ui/icon-sets" { sets: circle-flags; }`.

### Fixed

- Icons with their own colors (flags, logos) rendered as a solid single-color shape, because every icon was drawn as a mask. They are now drawn as a background image.

## [1.15.0] - 2026-12-14

### Changed

- Rows of `NMenu`, `NContextMenu`, `NSidebar`, `NSelect`, `NCombobox`, `NHeader` links and `NTabs` now share one height per size: `2.25rem` (`md`), `1.75rem` (`sm`) and `2.75rem` (`lg`). Before, each component got its height from its own padding, line height and icon size, so a menu row (about 34px) and a sidebar row (about 40px) differed. The rows use `min-height`, so an icon taller than the row still grows it.
- New shared tokens in `item.css`: `--n-item-h`, `--n-item-fs`, `--n-item-icon` (each with `-sm` and `-lg`) and `--n-item-py`. The font, icon and height tokens of those components (`--n-menu-fs`, `--n-sidebar-fs`, `--n-tabs-fs`, `--n-header-link-fs` and others) now default to them. Each component also has its own height token to override, for example `--n-menu-item-h`, `--n-sidebar-item-h`, `--n-header-link-h` and `--n-tabs-h`.
- `NSidebar` icons default to `--n-sidebar-icon` (`1.125rem` at `md`) instead of `1em`. The `icon-size` prop still overrides it.
- The list of `NSelect` and `NCombobox` now follows the `size` prop (and `NConfigProvider`), with `sm` and `lg` variants. Before, it was always `md`.

### Fixed

- `NSidebar` had no font size at `md`, so its links used the inherited 16px instead of `0.875rem`.

### Removed

- `--n-sidebar-link-py` and `--n-tabs-py` (each with `-sm` and `-lg`). The row height now comes from `--n-item-h` and `--n-item-py`. Set the new height tokens instead.

## [1.14.1] - 2026-12-10

### Fixed

- `useTableState`: `bind.pagination` and `bind.filterBar` did not update their components. After a click on page 2 the rows changed but the page buttons stayed on page 1, and there was no way to move on. Each `bind` entry now gives a new object whenever its values change.

## [1.14.0] - 2026-12-10

### Added

- `useTableState`: keeps the search, filters, sort and paging of a table in one place and spreads them on the components: `<NFilterBar v-bind="table.bind.filterBar" />`, `<NTable v-bind="table.bind.table" />` and `<NPagination v-bind="table.bind.pagination" />`. It filters, sorts and pages in the browser, or with `manual: true` leaves that to a server and gives you `query` to send. It returns `rows`, `filtered`, `total`, `pageCount`, `range`, `active`, `emptyKind` (no data, or no results for the search), `reset()` and `clearFilters()`. The page goes back to 1 when the search, a filter, the sort or the page size changes, and it always stays within the pages. `filter` and `page` can be your own refs, e.g. kept in the URL.
- `searchable` on a `TableColumn`: set it to `false` to leave the column out of the search of `useTableState`.
- `NLabel`: a small text label with optional leading and trailing icons, a `color` (muted `neutral` by default), a `size`, an `uppercase` style and an `as` prop to pick the element.
- `color` on `NFilterBar`: the accent of the radios, checkboxes and yes/no choices in the filter editors (`color="secondary"`). Default: `"primary"`.

### Fixed

- The radios of a `select` filter in `NFilterBar` showed no inner dot when checked, because their label had no `data-color` and the accent color was undefined.

## [1.13.3] - 2026-12-09

### Fixed

- `NDrawer` did not declare the `NDialog` props, so `title`, `description`, `size` and the others were missing from types and autocomplete. It now declares them.
- `NScrollToTop` never showed in layouts where an inner container scrolls instead of the window, such as `NDashboard`. It now also follows a scroll container that covers most of the viewport, and scrolls that container back to the top. Small scrollers (tables, menus, dialogs) are ignored.

## [1.13.2] - 2026-12-08

### Fixed

- `NTable` `cell-*` slots typed `value` as `unknown`, so using it as a prop (for example a badge label) failed type checking. `cell-<field>` now types `value` as that field of the row. Columns that are not a field of the row keep `unknown`.

## [1.13.1] - 2026-12-08

### Fixed

- `NParallax` with `axis="x"` did not move while scrolling. It now slides sideways as the page scrolls down.

## [1.13.0] - 2026-12-08

### Added

- `NSection`: a block of a page with a header (eyebrow, icon, title, description, actions), the content and a footer.
- `NGlow`: wraps an element with light effects: glow, gradient, aurora, blur, ring, orbit, sparkles, particles, shine and spotlight.
- `badge` on a `NMenu` label item: a `NBadge` under the label.
- `NScrollReveal`: shows its content with an effect (fade, slide, scale or blur) as it scrolls into view, optionally one child after another.
- `NScrollStack`: cards that stick one below the other and sink as the next one arrives.
- `NScrollBackground`: a background that stays in place while the content scrolls over it, with fade, zoom or parallax.
- `NParallax`: moves its content at another pace than the page.
- `NScrollSteps`: a pane that stays in view and changes while the steps scroll by.

### Changed

- `NTable` is generic: `data` can be an array of any object type, and `row` takes that type.

### Fixed

- `NMenu` closes after a click on a link item when `link-as` is a router link component.

## [1.12.0] - 2026-12-06

### Added

- `gap` on `NMenu`: the space between the items, any CSS length (`gap="0.125rem"`). It sets the new `--n-menu-gap` token (default `0`) on the panel, which is now a flex column.
- `background` and `darkBackground` on `NDashboard`: the background color in light and in dark mode, any CSS color (`background="white"`). Without them the `--n-dashboard-bg` token is used.
- `iconSize` on `NHeader`: the size of the navigation link icons, any CSS length (`icon-size="1.375em"`). It sets the new `--n-header-icon-size` token, which defaults to the font size of the links.
- `--n-header-hover` and `--n-header-active-fg` on `NHeader`: the background of a hovered navigation link and the text color of the current page's link (the hover follows `--ui-hover`).
- `--n-sidebar-hover`, `--n-sidebar-active-bg` and `--n-sidebar-active-fg` on `NSidebar`: the background of a hovered link and the background and text color of the current page's link (the hover follows `--ui-hover`).
- `iconSize` on `NSidebar`: the size of the link icons, any CSS length (`icon-size="1.375em"`). It sets the new `--n-sidebar-icon-size` token, which defaults to the font size of the links.

### Changed

- `--ui-hover`: one token for the gray behind hovered items (`--ui-neutral-100` in light mode, `--ui-neutral-800` in dark). `NMenu`, `NSelect`, `NTree`, `NCommandPalette`, `NCalendar` (and the date pickers), `NPagination`, the `NCarousel` controls, the `NNumberInput` buttons (`--n-number-button-hover`) and `NSidebar` links use it, so `:root { --ui-hover: #eef2ff; }` changes them all. Their own `--n-*-hover` tokens still work. The `NSidebar` hover in dark mode is now `--ui-neutral-800` (was `900`).
- `scrollbar-gutter: stable` is set on `:root`, so the page no longer shifts when a scrollbar appears or disappears. Override it with plain CSS after the import, e.g. `:root { scrollbar-gutter: auto; }`.

### Fixed

- `NMenu` no longer keeps the last hovered item highlighted after the pointer leaves the panel.

## [1.11.2] - 2026-12-06

### Fixed

- `toast.add()` no longer stores toasts on the server. The toast list is module-level, so a toast added during SSR stayed in server memory and was rendered in every later request, stacking up on each refresh.

## [1.11.1] - 2026-12-03

### Added

- `size` (`"sm"`, `"md"` or `"lg"`, default `"md"`) on `NHeader`, `NSidebar`, `NFooter`, `NFormField`, `NCommandPalette`, `NCollapsible` and `NStat`, which follow the global default size too. `NHeader` sets the height of the bar, the font size of the brand and the links, and the padding of the links (the hover box) through `--n-header-{h,brand-fs,link-fs,link-py,link-px}-sm` and `-lg`. The others get `-sm` and `-lg` tokens next to their own: `--n-sidebar-{fs,label-fs,link-py,link-px}`, `--n-footer-{fs,brand-fs}`, `--n-field-{fs,help-fs}`, `--n-command-{input-fs,item-py,item-px,label-fs,desc-fs}`, `--n-collapsible-{py,fs,content-fs}` and `--n-stat-{label-fs,value-fs,value-lh,desc-fs}`.
- `size` on every remaining component that has text, rows or padding: `NToast` (per toast, `toast.add({ size })`), `NTooltip`, `NPopover`, `NCard`, `NSeparator`, `NSkeleton`, `NLoadingIndicator`, `NInfiniteScroll`, `NCarousel`, `NHeroPage`, `NMain`, `NForm`, `NAuthForm` (also passed to its fields and buttons), `NDashboard`, `NInbox`, `NChat`, `NFileExplorer`, `NFilterBar` and `NAccessibility`. Each has `-sm` and `-lg` tokens next to its own, for example `--n-toast-{p,fs,lh}`, `--n-tooltip-{py,px,fs}`, `--n-card-p`, `--n-chat-{fs,lh,small-fs,bubble-py,bubble-px}`, `--n-file-explorer-{fs,small-fs,row-h,row-py,nav-w}` and `--n-filter-bar-{fs,chip-fs,chip-h}`. `NIcon`, `NBlobs`, `NShapes` and `NQRCode` have no size: an icon takes the font size around it, the shapes are decorative and a QR code is in pixels.

## [1.11.0] - 2026-12-03

### Added

- Global default size. `NConfigProvider` (`<NConfigProvider size="sm">`) sets the default `size` of the components inside it, and `noofpiUi({ defaultSize: "sm" })` in `noofpi.config.ts` sets it for the whole app. An explicit `size` prop still wins. It applies to every component with a `size` prop (not `NQRCode`, whose size is in pixels), is `sm`, `md` or `lg`, and is read once when a component is created.
- `size` (`"sm"`, `"md"` or `"lg"`, default `"md"`) on `NInput`, `NTextarea`, `NNumberInput`, `NPinInput`, `NTagsInput`, `NSelect`, `NCombobox`, `NDatePicker`, `NDateTimePicker` and `NColorPicker`. It sets `--n-input-h`, `--n-input-px` and `--n-input-fs` on the control from the new `--n-input-{h,px,fs}-sm` and `--n-input-{h,px,fs}-lg` tokens (`md` still uses the existing `--n-input-*`).
- `size` (`"sm"`, `"md"` or `"lg"`, default `"md"`) on `NTabs`, `NCalendar`, `NTree`, `NAccordion`, `NAlert`, `NFileUpload` and `NCheckbox`, through new `-sm` and `-lg` tokens next to the existing ones (`--n-tabs-{fs,py,px}`, `--n-calendar-{day,fs}`, `--n-tree-{row-h,row-px,fs}`, `--n-accordion-{py,fs,content-fs}`, `--n-alert-{px,py,fs,lh}`, `--n-upload-{min-h,p,fs}` and `--n-check-{size,fs}`). `NRadioGroup` and `NCheckboxGroup` use their `size` (a button size, `xxs` to `sm` is small, `xl` and `xxl` large) for the radios and checkboxes too, and the date pickers pass theirs to their calendar.
- `size` (`"sm"`, `"md"` or `"lg"`, default `"md"`) on `NMenu` and `NContextMenu`. It sets the font size, row padding and icon size of the panel through the new `--n-menu-{fs,py,px,icon}` tokens and their `-sm` and `-lg` variants.

## [1.10.0] - 2026-12-03

### Added

- `NMain`: a semantic `<main>` for the page content. With `container` (default) it is limited to `--n-main-max-w` (`80rem`), centered, and padded with `--n-main-px`, like `NHeader` and `NFooter`. `--n-main-py` adds vertical padding.

## [1.9.3] - 2026-11-29

### Fixed

- The lists of `NSelect`, `NCombobox` and `NMenu` open above an `NDialog`, `NDrawer` and `NPopover` instead of behind them. They are teleported to the `body`, so their default `--n-select-z` and `--n-menu-z` are now `75` (were `50`), above the dialog (`60`) and popover (`70`) and below tooltips and the context menu (`80`). If you raised `--n-dialog-z` or `--n-popover-z`, raise these tokens above them too.

## [1.9.2] - 2026-11-28

### Fixed

- The `color` prop of `NTabs` now applies to the `pill` variant: the selected pill is filled with the color and has white text. Before, only the `line` variant used it. `--n-tabs-pill-active-bg` no longer has a default (it falls back to the color), and the new `--n-tabs-pill-active-fg` sets the text color of the selected pill.

## [1.9.1] - 2026-11-27

### Changed

- The option lists of `NSelect` and `NCombobox` are teleported to the `body` and positioned next to the field (`position: fixed`), so an ancestor with `overflow` (a card, a dialog body, a table) no longer clips them. They follow the field on scroll and resize, and are placed again when typing filters the options.

### Fixed

- `Escape` in an open `NSelect`, `NCombobox`, `NMenu` or `NPopover` closes only that element, not a dialog around it.
- A click on a `NSelect` or `NMenu` list inside an `NPopover` no longer counts as an outside click that closes the popover.

## [1.9.0] - 2026-11-27

### Added

- `NKanban`: a board of draggable cards in columns, moved by pointer or keyboard. `v-model:columns` holds the columns, a column `limit` can be enforced with `enforceLimit`, and it emits `move` and `add`.
- `NChat`: a chat thread with a composer, with grouped messages, day separators, a typing indicator and smart auto-scroll. `v-model` is the draft, and it emits `send`, `attach`, `loadMore` and `retry`.
- `NDateTimePicker`: `NDatePicker` with a time section. `v-model` is a `YYYY-MM-DDTHH:mm` string, and it has `hour12`, `minuteStep`, `seconds`, `min` and `max`.
- `NBanner`: a dismissible, full-width announcement bar with the colors and variants of `NAlert`, an optional link and `actions`. `v-model:open` controls it, and `persistKey` remembers a dismissal.
- `NFieldArray`: a repeatable group of form fields with add, remove and optional `sortable` reordering. `v-model` is an array, and per-row errors work inside `NForm`.
- `NInbox`: a three-pane mail layout of a collapsible folder rail, a message list and a reader. The list fills the inbox until a message opens, then the reader grows out of its edge (and can take the full width). It responds to its own width instead of the viewport, so it works inside a dashboard, and shows one pane at a time when narrow. Slots: `rail-header`, `rail`, `rail-footer`, `list-header`, `list`, `reader-header` and the default one for the message. `v-model:open`, `v-model:expanded` and `v-model:rail` control it, and `hideRailIcon` and `showRailIcon` change the rail buttons' icons.
- `NFilterBar`: a toolbar of search, filters, sort and saved views that produces a typed `v-model` (`{ search, filters, sort }`) and leaves the filtering to you. Active filters show as removable chips.
- `NInfiniteScroll`: emits `load` when its edge scrolls into view, with `loading`, `finished` and `error` states and a retry button. `direction="up"` loads at the start, for a chat history.
- `NQRCode`: an inline SVG QR code from a built-in encoder with no dependency. It has `errorCorrection`, `logo` and `downloadable`, and stays dark on light in both themes so it scans.

## [1.8.0] - 2026-11-23

### Added

- `NToggleGroup`: a group of toggle buttons for a single choice (list/grid, day/week/month) or, with `multiple`, any number of them. It is lighter than `NTabs` and `NRadioGroup`, and `NFileExplorer` uses it for its view toggle.
- `NTagsInput`: a field that turns typed text into removable tags. `v-model` is a string array.
- `NTimeline`: a list of events along a line, `vertical` or `horizontal`.
- `NSeparator`: a divider line, `horizontal` or `vertical`, with an optional label.
- `NCollapsible`: a single show/hide section, the lighter alternative to `NAccordion`.
- `NColorPicker`: a color field with a panel for picking a color, as `hex`, `rgb` or `hsl`.
- `NTextarea`: a multiline text field that matches `NInput`, with `autoresize` and `counter`.
- `NBlobs`: an automatic blob background.
- `NShapes`: an automatic background of modern shapes.
- `NCarousel`: a swipeable slideshow with `autoplay`, `arrows` and `indicators`.
- `NCopyButton`: copies `text` to the clipboard and shows a check for a moment, handy for code and API keys. It emits `copy` and `error`.
- `NRating`: a star rating, `v-model` is a number. It has `max`, `allow-half`, `clearable`, `readonly`, a custom `icon`, and works with the keyboard and inside `NFormField`.

## [1.7.0] - 2026-11-23

### Added

- `NMenu` and `NContextMenu`: a menu item has a `variant` (`solid`, `outline`, `soft`, `subtle`, `ghost` or `link`, as on `NButton`) that sets how the row looks at rest. It defaults to `ghost`, the current look.
- `NAccessibility`: an accessibility button and menu (text size, contrast, grayscale, link and heading highlight, readable font, text spacing, cursor, focus, reading guide, no animations, hide images). It has `statementUrl` and `skipTo` props, and `ACCESSIBILITY_LABELS_HE` for Hebrew.

### Fixed

- `NPageHeader`: on phones the header wraps, so the `actions` move to their own line, right-aligned, instead of squeezing the title and description into a narrow column.

## [1.6.0] - 2026-11-22

### Added

- `NMenu`: a `to` prop sets where the panel is teleported. It defaults to `"body"`; `false` renders it in place.
- `NHeader`: `sidebarIcon` and `sidebarOpenIcon` props replace the icon of the sidebar button shown inside an `NDashboard`, while the sidebar is closed and open. They default to `i-lucide-panel-left` and `i-lucide-panel-left-close`.

### Fixed

- `NSelect`, `NCombobox`, `NAccordion`, `NCalendar`, `NDatePicker`, `NPagination`, `NBreadcrumb`, `NDialog`, `NDrawer`, `NNumberInput`, `NStepper`, `NCommandPalette` and `NFileUpload`: the icons they draw themselves (chevrons, check, close, calendar, and so on) are now always generated, as the other components already did. Before, an app that didn't use the same icon class in its own code got a solid gray square instead of the icon.
- `NMenu`: the panel is teleported to the `body` and positioned with `position: fixed`, so a menu in a table row, card or any other container that clips its overflow is no longer cut off. It follows its trigger on scroll and resize, and Tab continues from the trigger.
- `NFileExplorer`: downloading a file adds the temporary link with `appendChild` instead of `append`, so apps that load the Cloudflare Workers types next to the DOM types no longer get a type error from the HTMLRewriter `Element.append` overload.

## [1.5.0] - 2026-11-21

### Added

- `NAuthForm`: a `clear` prop. Toggling it empties the inputs and clears the errors, e.g. after a failed sign in. With `form` it calls that form's `reset()`.
- `NAuthForm`: `AuthField` accepts `icon` and `trailingIcon`, shown before and after the text of the input.
- `NAuthForm`: `AuthField` accepts `revealable` on a `password` field, which adds an eye button that shows or hides the text.

### Fixed

- `NHeader`: the `buttons` and the `right` slot, e.g. an avatar menu, stay in the bar on phones instead of moving into the mobile menu, which now holds only the navigation. The menu button shows only when there are `items` or a `nav` or `mobile` slot.
- `NFileExplorer`: toolbar actions, including Sort and List/Grid view controls, wrap without overflowing on mobile.

## [1.4.1] - 2026-11-19

### Fixed

- `NFileExplorer`: a click no longer selects an item. Folders and files open with a double click or `Enter`. Ctrl/Cmd-click, Shift-click and `Space` still select.
- `NFileExplorer`: starting a drag no longer selects the dragged item. It still moves that item, or the whole selection if the item is already selected.
- `NFileExplorer`: dragging several selected items shows one stacked "N items" badge beside the pointer instead of only the row under it.
- `NFileExplorer`: using any toolbar button (New folder, Paste, Upload, Select, Sort, List or Grid view) clears the selection.
- `NFileExplorer`: the Sort menu is shown in the list view too, not only in the grid, and every row has its own icon with the current choice in the primary color and a check at the end.

### Added

- `NFileExplorer`: a Select button in the toolbar (`v-model:selecting`) turns on click-to-select. While it is on, the button reads Done in the primary color, the explorer gets a primary outline and rows show a pointer cursor. Turning it off clears the selection.

## [1.4.0] - 2026-11-19

### Added

- `NContextMenu`: wraps an area and opens a menu at the pointer on right click, on long press for touch, and with `Shift+F10` or the context menu key. It takes the same `items` as `NMenu` and stays inside the viewport.
- `NPopover`: anchored floating panel with `click`, `hover` or `manual` triggers, 12 placements that flip and shift to stay in the viewport, optional arrow, `offset`, `delay` and `hideDelay`, `maxWidth`, dismissal on `Escape` or outside interaction, teleport target, and `v-model:open`.
- `NTree`: accessible, keyboard-navigable tree with single or multiple selection, `checkable` checkboxes, search, lazy `loadChildren`, `droppable` rows, and `v-model` for `selected`, `expanded`, `checked` and `search`. Items support `description`, `icon`, `badge` and `disabled`.
- `NFileExplorer`: file manager with list and grid views, a folder tree, breadcrumbs, search, sorting by name, size or modified (folders first), multi-select, drag-and-drop moves, lazy folder loading, and an optional Upload button that also accepts files dropped from the computer. Built-in actions (`new-folder`, `download`, `copy`, `cut`, `paste`, `rename`, `delete`) are configurable with `actions`. It only reports changes: `open`, `rename`, `delete`, `download`, `upload`, `move`, `copy`, `create-folder` and `load` are events you apply to `items`.
- Exported types and constants: `ContextMenuProps`, `PopoverProps`, `PopoverPlacement`, `PopoverTrigger`, `POPOVER_PLACEMENTS`, `POPOVER_TRIGGERS`, `TreeItem`, `TreeProps`, `TreeSelection`, `TreeValue`, `FileItem`, `FileExplorerProps`, `FileExplorerView`, `FileExplorerSort`, `FileExplorerSortKey`, `FileExplorerSortDirection`, `FileExplorerAction`, `FILE_EXPLORER_SORT_KEYS` and `FILE_EXPLORER_ACTIONS`.
- `NContextMenu`, `NPopover`, `NTree` and `NFileExplorer` are auto-imported by the `noofpi-ui/vite` plugin and their styles are included in `index.css`.

### Changed

- `NHeader`, `NSidebar` and `NFooter` mark only one link as current. A link matching the current URL takes priority over the `active` fallback, so a stale `active: true` no longer stays highlighted next to the real page. `NFooter` now marks its current link too (`aria-current="page"`, `data-active`).

- `NAuthForm` is generic over its `schema`: the `submit` event carries the schema's output type instead of `unknown`, so a handler typed with `z.infer<typeof schema>` no longer fails type checking. Without a `schema`, or with a `form`, the payload is still `unknown`.

## [1.3.0] - 2026-11-18

### Added

- `secondary` follows the Color Theme Studio export: `--ui-secondary-*` reads `--color-theme-secondary-50` … `--color-theme-secondary-950` (set via the studio's Secondary Color panel) and switches with `ColorTheme.change()` like `primary`. Without them it stays blue.

## [1.2.0] - 2026-11-18

### Added

- `secondary` color (blue by default) next to `primary`, `neutral`, `success`, `info`, `warning` and `error`. Set its shades with the `--ui-secondary-50` … `--ui-secondary-950` variables; `bg-secondary-*`, `text-secondary-*` and the other Tailwind color utilities are available.
- `color="secondary"` on every component that has a `color` prop.
- `color` prop on `NTabs`, `NPagination`, `NStepper`, `NCheckbox`, `NCalendar` and `NDatePicker` (default `primary`) for the selected or active state. `NCalendar` and `NDatePicker` also color the focus ring and today marker.

### Changed

- The active-state tokens `--n-calendar-range`, `--n-calendar-selected-bg`, `--n-calendar-selected-fg`, `--n-stepper-active-*` and `--n-pagination-active-*` are now defined on `.n-calendar`, `.n-stepper` and `.n-pagination` instead of `:root`. Override them there.

## [1.1.0] - 2026-11-18

### Added

- `NTooltip` with accessible hover and keyboard-focus behavior, collision-aware placement, solid and soft variants, custom content, delays, controlled open state, and reduced-motion support.
- `NEmptyState` with configurable media, semantic colors, actions, sizes, and slots.
- `NCommandPalette` with fuzzy-style local search, grouped commands, keyboard navigation, disabled items, shortcuts, and accessible dialog semantics.
- `NFileUpload` with drag-and-drop, previews, single or multiple selection, accept filters, size/count validation, removal, and form integration.

### Changed

- Soft buttons now use the same light tint as soft badges, with consistent hover and pressed shades.

## [1.0.1] - 2026-11-17

### Changed

- The fallback `primary` palette (used when no Color Theme Studio `theme.css` is imported) is now the noofpi brand green (`#effaf5` to `#0a2a1f`). The previous, more saturated green made the hover and pressed fills of the outline, ghost, subtle and soft variants look too heavy.
- The `noofpi` theme in the playground `theme.css` uses the same palette.

## [1.0.0] - 2026-11-17

### Added

- First release: Tailwind v4 components for noofpi, auto-imported through the `noofpi-ui/vite` plugin and themed with `--ui-*` CSS variables and Color Theme Studio.
