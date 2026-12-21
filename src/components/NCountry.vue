<script setup lang="ts">
import { computed, type PropType } from "vue";
import type { ComponentSize, CountryLocale } from "../types";
import { defaultSize } from "../internal/config";
import { countries, flagBody, flagViewBox } from "../internal/countries";

defineOptions({ name: "NCountry" });

// Needs the optional peers `i18n-iso-countries` and `@iconify-json/circle-flags`, so it is exported from `noofpi-ui/countries`
const props = defineProps({
  code: { type: String, default: undefined },
  locale: { type: String as PropType<CountryLocale>, default: "en" },
  flagOnly: { type: Boolean, default: false },
  nameOnly: { type: Boolean, default: false },
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  iconClass: { type: String, default: undefined },
});

const code = computed(() => props.code?.trim().toUpperCase() ?? "");
const flag = computed(() => flagBody(code.value));
const name = computed(
  () => countries.getName(code.value, props.locale) ?? code.value,
);
// Without a flag to show, the name stays so the country is never blank
const showName = computed(() => !props.flagOnly || !flag.value);
</script>

<template>
  <span
    v-if="code"
    class="n-country"
    :data-size="size"
    :role="showName ? undefined : 'img'"
    :aria-label="showName ? undefined : name"
    :title="showName ? undefined : name"
  >
    <svg
      v-if="flag && !nameOnly"
      class="n-country-flag"
      :class="iconClass"
      :viewBox="flagViewBox"
      aria-hidden="true"
      v-html="flag"
    />
    <span v-if="showName" class="n-country-name">{{ name }}</span>
  </span>
</template>
