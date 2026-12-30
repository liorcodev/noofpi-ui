<script setup lang="ts">
import { inject, provide, useId, type PropType } from "vue";
import { FIELD_KEY } from "../internal/form-context";
import {
  configDefault,
  defaultSize,
  glassAttr,
  globalGlass,
  passedGlassProps,
  toGlobalSize,
} from "../internal/config";
import type {
  ButtonColor,
  ButtonSize,
  ButtonVariant,
  ChoiceItem,
  ChoiceOrientation,
} from "../types";
import NButton from "./NButton.vue";

defineOptions({ name: "NRadioGroup" });

const props = defineProps({
  ...passedGlassProps("radioGroup"),
  items: { type: Array as PropType<readonly ChoiceItem[]>, required: true },
  orientation: {
    type: String as PropType<ChoiceOrientation>,
    default: "vertical",
  },
  /** Render each item as a toggle button instead of a radio */
  buttons: { type: Boolean, default: false },
  /** Native `name` shared by the radios (not in `buttons` mode). Default: generated */
  name: { type: String, default: undefined },
  /** Mark invalid without an `NFormField` around it */
  invalid: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  /** Accent of the radios; in button mode the color of the buttons, see `NButton` */
  color: {
    type: String as PropType<ButtonColor>,
    default: () => configDefault("radioGroup", "color"),
  },
  size: {
    type: String as PropType<ButtonSize>,
    default: () => configDefault("radioGroup", "size"),
  },
  variant: {
    type: String as PropType<ButtonVariant>,
    default: () => configDefault("radioGroup", "variant") ?? "outline",
  },
  /** The variant of the selected button */
  checkedVariant: {
    type: String as PropType<ButtonVariant>,
    default: () => configDefault("radioGroup", "checkedVariant") ?? "solid",
  },
});

const model = defineModel<unknown>();
const field = inject(FIELD_KEY, null);
provide(FIELD_KEY, null);
const groupName = `n-radio-${useId()}`;
const globalSize = defaultSize();
const providerGlass = globalGlass();
</script>

<template>
  <fieldset
    class="n-choice-group"
    :id="field?.id"
    :disabled="disabled"
    role="radiogroup"
    :data-color="color ?? 'primary'"
    :data-orientation="orientation"
    :aria-invalid="invalid || field?.invalid.value ? 'true' : undefined"
    :aria-describedby="field?.describedBy.value"
  >
    <template v-for="item in items" :key="String(item.value)">
      <NButton
        v-if="buttons"
        role="radio"
        :aria-checked="model === item.value ? 'true' : 'false'"
        :data-checked="model === item.value ? '' : undefined"
        :label="item.label"
        :disabled="item.disabled"
        :color="color"
        :size="size"
        :variant="model === item.value ? checkedVariant : variant"
        :glass="glass"
        :glass-shadow="glassShadow"
        :glass-sheen="glassSheen"
        @click="model = item.value"
      />
      <div v-else class="n-choice">
        <label
          class="n-checkbox"
          :data-size="size ? toGlobalSize(size) : globalSize"
        >
          <input
            v-model="model"
            class="n-checkbox-input"
            type="radio"
            :data-glass="
              glassAttr(
                glass ?? providerGlass?.enable ?? false,
                glassShadow ?? providerGlass?.shadow ?? true,
              )
            "
            :name="name ?? groupName"
            :value="item.value"
            :disabled="item.disabled"
            :aria-invalid="invalid || field?.invalid.value ? 'true' : undefined"
          />
          <span class="n-checkbox-label">{{ item.label }}</span>
        </label>
        <p v-if="item.description" class="n-choice-description">
          {{ item.description }}
        </p>
      </div>
    </template>
  </fieldset>
</template>
