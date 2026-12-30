<script setup lang="ts">
import {
  computed,
  inject,
  provide,
  ref,
  useAttrs,
  watch,
  type ComponentPublicInstance,
  type PropType,
} from "vue";
import type { CountryLocale, InputSize, SelectItem } from "../types";
import { defaultSize } from "../internal/config";
import { countries as countryNames, flagIcon } from "../internal/countries";
import {
  DIAL_CODES,
  KEEPS_ZERO,
  MAIN_COUNTRIES,
  dialCodeOf,
} from "../internal/dial-codes";
import { FIELD_KEY } from "../internal/form-context";
import NInput from "./NInput.vue";
import NSelect from "./NSelect.vue";

// Needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`, so it is exported from `noofpi-ui/countries`
defineOptions({ name: "NPhoneInput", inheritAttrs: false });

const props = defineProps({
  countries: {
    type: Array as PropType<readonly string[]>,
    default: undefined,
  },
  locale: { type: String as PropType<CountryLocale>, default: "en" },
  size: { type: String as PropType<InputSize>, default: defaultSize },
  placeholder: { type: String, default: undefined },
  name: { type: String, default: undefined },
  invalid: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: "Phone number" },
  countryLabel: { type: String, default: "Country" },
});

const model = defineModel<string | null>({ default: null });
const country = defineModel<string>("country", { default: "US" });

const field = inject(FIELD_KEY, null);
// The field's id and messages belong to the number field, not to the country dropdown
provide(FIELD_KEY, null);

// `class` and `style` go on the wrapper, every other attribute on the number field
const attrs = useAttrs();
const inputAttrs = computed(() => {
  const { class: _class, style: _style, ...rest } = attrs;
  return rest;
});
const readonly = computed(
  () => attrs.readonly !== undefined && attrs.readonly !== false,
);

const allowed = computed(() => {
  const codes = (props.countries ?? [])
    .map((code) => code.toUpperCase())
    .filter((code) => DIAL_CODES[code]);
  return codes.length ? codes : Object.keys(DIAL_CODES);
});

const resolve = (code: string) => {
  const upper = code.toUpperCase();
  return allowed.value.includes(upper) ? upper : allowed.value[0]!;
};

const selected = ref(resolve(country.value));
if (selected.value !== country.value) country.value = selected.value;

const dialCode = computed(() => DIAL_CODES[selected.value]!);

const items = computed<SelectItem[]>(() =>
  allowed.value
    .map((code) => ({
      value: code,
      label: countryNames.getName(code, props.locale) ?? code,
      description: `+${DIAL_CODES[code]}`,
      icon: flagIcon(code),
    }))
    .sort((a, b) => a.label.localeCompare(b.label, props.locale)),
);

/** What the number field shows */
const text = ref("");
// The last value this component read or wrote, to tell a change from outside apart from its own
let known: string | null = null;

function select(code: string) {
  selected.value = code;
  if (country.value !== code) country.value = code;
}

// Keeps the current country when it has the code, so `+1` doesn't turn Canada into the US
function countryFor(code: string) {
  const matches = allowed.value.filter((item) => DIAL_CODES[item] === code);
  if (matches.includes(selected.value)) return selected.value;
  const main = MAIN_COUNTRIES[code];
  return main && matches.includes(main) ? main : matches[0];
}

const isInternational = (value: string) => /^(\+|\s*00)/.test(value);

/** `value` cut before its digit number `max + 1` */
function limitDigits(value: string, max: number) {
  let digits = 0;
  for (let index = 0; index < value.length; index++)
    if (/\d/.test(value[index]!) && ++digits > max)
      return value.slice(0, index);
  return value;
}

/** `value` without its first `count` digits and the separators around them */
function dropDigits(value: string, count: number) {
  let index = 0;
  for (let digits = 0; digits < count; index++)
    if (/\d/.test(value[index]!)) digits++;
  return value.slice(index).replace(/^[^\d]+/, "");
}

const hasTrunkZero = (digits: string) =>
  !KEEPS_ZERO.has(selected.value) && digits.startsWith("0");

function setValue(value: string | null) {
  known = value;
  model.value = value;
}

// The value of a national number, within the 15 digits of E.164
function setNational(value: string) {
  const digits = value.replace(/\D/g, "");
  const max = 15 - dialCode.value.length + (hasTrunkZero(digits) ? 1 : 0);
  text.value = limitDigits(value, max);
  let national = digits.slice(0, max);
  if (hasTrunkZero(national)) national = national.slice(1);
  setValue(national ? `+${dialCode.value}${national}` : null);
}

// A value from outside is only split, never rewritten
function read(value: string | null) {
  known = value;
  const compact = value?.replace(/[\s().-]/g, "") ?? "";
  if (/^\+\d+$/.test(compact)) {
    const code = dialCodeOf(compact.slice(1));
    const target = code && countryFor(code);
    if (code && target) {
      select(target);
      text.value = compact.slice(1 + code.length);
      return;
    }
  }
  text.value = value ?? "";
}

function type(raw: string) {
  const plus = /^\s*\+/.test(raw);
  let next = (plus ? "+" : "") + raw.replace(/[^\d ().-]/g, "");
  if (isInternational(next)) {
    const prefix = plus ? 0 : 2;
    const code = dialCodeOf(next.replace(/\D/g, "").slice(prefix));
    const target = code && countryFor(code);
    if (!code || !target) {
      text.value = limitDigits(next, 15 + prefix);
      setValue(null);
      return;
    }
    select(target);
    next = dropDigits(next, prefix + code.length);
  }
  setNational(next);
}

const update = () => {
  if (text.value && !isInternational(text.value)) setNational(text.value);
};

function choose(code: unknown) {
  select(code as string);
  update();
}

read(model.value);
watch(model, (value) => {
  if (value !== known) read(value);
});
watch([country, allowed], () => {
  const next = resolve(country.value);
  if (next !== selected.value) {
    select(next);
    update();
  } else if (next !== country.value) country.value = next;
});

const input = ref<ComponentPublicInstance>();

function onType(value: string | number | null | undefined) {
  const element = (input.value?.$el as HTMLElement).querySelector("input")!;
  const caret = element.selectionStart ?? 0;
  const typed = String(value ?? "");
  type(typed);
  // Vue doesn't patch the input when the text ends up as it was, e.g. after typing a letter
  if (element.value === text.value) return;
  element.value = text.value;
  const position = Math.max(0, caret - (typed.length - text.value.length));
  element.setSelectionRange(position, position);
}
</script>

<template>
  <div
    class="n-phone-input"
    dir="ltr"
    :class="attrs.class"
    :style="attrs.style as any"
    :data-size="size"
  >
    <NSelect
      class="n-phone-input-country"
      :model-value="selected"
      :items="items"
      :size="size"
      :label="countryLabel"
      :disabled="disabled || readonly"
      :list-min-width="280"
      @update:model-value="choose"
    />
    <NInput
      ref="input"
      class="n-phone-input-number"
      type="tel"
      autocomplete="tel"
      :id="field?.id"
      :model-value="text"
      :size="size"
      :prepend="`+${dialCode}`"
      :placeholder="placeholder"
      :disabled="disabled"
      :invalid="invalid || field?.invalid.value"
      :aria-label="field?.labelled.value ? undefined : label"
      :aria-describedby="field?.describedBy.value"
      v-bind="inputAttrs"
      @update:model-value="onType"
    />
    <input
      v-if="name"
      type="hidden"
      :name="name"
      :value="model ?? ''"
      :disabled="disabled"
    />
  </div>
</template>
