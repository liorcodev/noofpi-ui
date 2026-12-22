<script setup lang="ts">
import { computed, type PropType } from "vue";
import type { InputSize } from "../types";
import { defaultSize } from "../internal/config";
import NButton from "./NButton.vue";
import NCopyButton from "./NCopyButton.vue";
import NInput from "./NInput.vue";

defineOptions({ name: "NSecretInput", inheritAttrs: false });

const props = defineProps({
  size: { type: String as PropType<InputSize>, default: defaultSize },
  /** Mark invalid without an `NFormField` around it */
  invalid: { type: Boolean, default: false },
  /** Shows a button that reveals and hides the secret */
  revealable: { type: Boolean, default: true },
  /** Shows a button that copies the secret */
  copyable: { type: Boolean, default: true },
  revealLabel: { type: String, default: "Show" },
  hideLabel: { type: String, default: "Hide" },
  copyLabel: { type: String, default: "Copy" },
  copiedLabel: { type: String, default: "Copied" },
});

const model = defineModel<string | number | null>();
/** The secret is shown as text instead of dots (`v-model:revealed`) */
const revealed = defineModel<boolean>("revealed", { default: false });

const text = computed(() => (model.value == null ? "" : String(model.value)));
const actions = computed(
  () => Number(props.revealable) + Number(props.copyable && text.value !== ""),
);
</script>

<template>
  <NInput
    v-bind="$attrs"
    v-model="model"
    class="n-secret-input"
    :class="actions ? `n-secret-input-pad-${actions}` : undefined"
    autocomplete="off"
    :type="revealed ? 'text' : 'password'"
    :size="size"
    :invalid="invalid"
  >
    <template v-if="actions" #trailing>
      <span class="n-secret-input-actions">
        <NButton
          v-if="revealable"
          size="xs"
          variant="ghost"
          color="neutral"
          :icon="revealed ? 'i-lucide-eye-off' : 'i-lucide-eye'"
          :aria-label="revealed ? hideLabel : revealLabel"
          :title="revealed ? hideLabel : revealLabel"
          :aria-pressed="revealed ? 'true' : 'false'"
          @click="revealed = !revealed"
        />
        <NCopyButton
          v-if="copyable && text !== ''"
          size="xs"
          color="neutral"
          :text="text"
          :aria-label="copyLabel"
          :copied-label="copiedLabel"
        />
      </span>
    </template>
  </NInput>
</template>
