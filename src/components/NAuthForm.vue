<script setup lang="ts" generic="T = unknown">
import { computed, reactive, ref, watch, type PropType } from "vue";
import type {
  AlertPlacement,
  AuthField,
  AuthFormUi,
  AuthProvider,
  ButtonIcon,
  ButtonVariant,
  ComponentSize,
  FieldErrorLayout,
  FormErrors,
  FormSchema,
  NoofpiFormLike,
} from "../types";
import { defaultSize } from "../internal/config";
import NButton from "./NButton.vue";
import NCheckbox from "./NCheckbox.vue";
import NForm from "./NForm.vue";
import NFormField from "./NFormField.vue";
import NIcon from "./NIcon.vue";
import NInput from "./NInput.vue";

defineOptions({ name: "NAuthForm" });

const props = defineProps({
  size: { type: String as PropType<ComponentSize>, default: defaultSize },
  /** The inputs, in order: `{ name: "email", type: "email", label: "Email" }` */
  fields: { type: Array as PropType<readonly AuthField[]>, required: true },
  title: { type: String, default: undefined },
  description: { type: String, default: undefined },
  icon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  /** Buttons above the fields, e.g. "Continue with GitHub" */
  providers: { type: Array as PropType<AuthProvider[]>, default: () => [] },
  /** Text between the providers and the fields */
  separator: { type: String, default: "or" },
  submitLabel: { type: String, default: "Continue" },
  /** Icon before the label of the submit button, e.g. `"i-lucide-log-in"` */
  submitIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: undefined,
  },
  /** Variant of the submit button. Default: the `button.variant` of the `NConfigProvider`, or `solid` */
  submitVariant: {
    type: String as PropType<ButtonVariant>,
    default: undefined,
  },
  /** Extra classes for the inner elements: `{ title: "text-2xl", alert: "text-center", submit: "mt-5" }` */
  ui: { type: Object as PropType<AuthFormUi>, default: undefined },
  /** Accessible name of the button that shows a `revealable` password */
  showPasswordLabel: { type: String, default: "Show password" },
  /** Accessible name of the button that hides a `revealable` password */
  hidePasswordLabel: { type: String, default: "Hide password" },
  /** Spinner on the submit button and no resubmitting, for a submit handled outside `form` */
  loading: { type: Boolean, default: false },
  /** A failure to show above the submit button (see `alertPlacement`), e.g. "Wrong email or password" */
  error: { type: String, default: undefined },
  /** How the errors of the fields take room: `push`, `float` or `reserve`. Default: `push` */
  fieldErrors: {
    type: String as PropType<FieldErrorLayout>,
    default: undefined,
  },
  /** Where `error` goes: `push` above the submit button, `reserve` the same with its space always kept, `below` under it */
  alertPlacement: {
    type: String as PropType<AlertPlacement>,
    default: "push",
  },
  /** Toggle it (`true` to `false` or back) to empty the inputs and clear the errors, e.g. after a failed sign in. With `form`, calls its `reset()` */
  clear: { type: Boolean, default: false },
  /** The result of `useDoofpiForm()`; its `values` are the inputs' state */
  form: {
    type: Object as PropType<NoofpiFormLike & { values: object }>,
    default: undefined,
  },
  /** A Zod schema validated on submit. Ignored with `form` */
  /** A Zod schema validated on submit. Ignored with `form`. Its output type is the type of `submit`'s data */
  schema: { type: Object as PropType<FormSchema<T>>, default: undefined },
});

const emit = defineEmits<{
  /** The parsed data (`schema`), what `onSubmit` returned (`form`), or the plain values with neither */
  submit: [data: T];
  error: [errors: FormErrors];
}>();

const emptyValues = () =>
  Object.fromEntries(
    props.fields.map((field) => [
      field.name,
      field.type === "checkbox" ? false : "",
    ]),
  );
const own = reactive<Record<string, unknown>>(emptyValues());
const values = computed(
  () => (props.form?.values ?? own) as Record<string, unknown>,
);

const passthrough: FormSchema<unknown> = {
  safeParse: (value) => ({ success: true, data: { ...(value as object) } }),
};

const revealed = reactive<Record<string, boolean>>({});
const isRevealable = (field: AuthField) =>
  field.type === "password" && Boolean(field.revealable);
const inputType = (field: AuthField) =>
  isRevealable(field) && revealed[field.name] ? "text" : (field.type ?? "text");

const formRef = ref<InstanceType<typeof NForm>>();

watch(
  () => props.clear,
  () => {
    if (!props.form) Object.assign(own, emptyValues());
    formRef.value?.reset();
  },
);
</script>

<template>
  <NForm
    ref="formRef"
    class="n-auth"
    :data-size="size"
    :data-alert="alertPlacement === 'push' ? undefined : alertPlacement"
    :field-errors="fieldErrors"
    :form="form"
    :schema="schema ?? passthrough"
    :state="values"
    :disabled="loading"
    @submit="emit('submit', $event as T)"
    @error="emit('error', $event)"
  >
    <template #default="{ failure, submitting }">
      <div
        v-if="title || description || icon || $slots.header"
        class="n-auth-header"
      >
        <slot name="header">
          <NIcon v-if="icon" :name="icon" class="n-auth-icon" />
          <h2 v-if="title" class="n-auth-title" :class="ui?.title">
            {{ title }}
          </h2>
          <p
            v-if="description"
            class="n-auth-description"
            :class="ui?.description"
          >
            {{ description }}
          </p>
        </slot>
      </div>

      <template v-if="providers.length">
        <div class="n-auth-providers">
          <NButton
            v-for="provider in providers"
            :key="provider.label"
            :size="size"
            variant="outline"
            color="neutral"
            block
            :icon="provider.icon"
            :label="provider.label"
            :disabled="provider.disabled"
            @click="provider.onClick?.()"
          />
        </div>
        <div v-if="fields.length" class="n-auth-separator" role="separator">
          {{ separator }}
        </div>
      </template>

      <NFormField
        v-for="field in fields"
        :key="field.name"
        :size="size"
        :name="field.name"
        :label="field.type === 'checkbox' ? undefined : field.label"
        :description="field.description"
        :help="field.help"
        :required="field.required"
      >
        <template #default>
          <NCheckbox
            v-if="field.type === 'checkbox'"
            :size="size"
            v-model="values[field.name] as boolean"
            :name="field.name"
            :label="field.label"
          />
          <NInput
            v-else
            :size="size"
            :model-value="values[field.name] as string"
            :type="inputType(field)"
            :name="field.name"
            :placeholder="field.placeholder"
            :autocomplete="field.autocomplete"
            :icon="field.icon"
            :trailing-icon="
              isRevealable(field) ? undefined : field.trailingIcon
            "
            @update:model-value="values[field.name] = $event"
          >
            <template v-if="isRevealable(field)" #trailing>
              <button
                type="button"
                class="n-auth-reveal"
                :aria-label="
                  revealed[field.name] ? hidePasswordLabel : showPasswordLabel
                "
                :aria-pressed="revealed[field.name] ? 'true' : 'false'"
                @click="revealed[field.name] = !revealed[field.name]"
              >
                <NIcon
                  :name="
                    revealed[field.name] ? 'i-lucide-eye-off' : 'i-lucide-eye'
                  "
                />
              </button>
            </template>
          </NInput>
        </template>
      </NFormField>

      <p
        v-if="error || failure"
        class="n-auth-alert"
        :class="ui?.alert"
        role="alert"
      >
        {{ error || failure }}
      </p>
      <div
        v-else-if="alertPlacement === 'reserve'"
        class="n-auth-alert-space"
        aria-hidden="true"
      />

      <NButton
        type="submit"
        :class="ui?.submit"
        :size="size"
        block
        :variant="submitVariant"
        :icon="submitIcon"
        :label="submitLabel"
        :loading="loading || submitting"
      />

      <div v-if="$slots.footer" class="n-auth-footer">
        <slot name="footer" />
      </div>
    </template>
  </NForm>
</template>
