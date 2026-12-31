<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  ref,
  useId,
  watch,
  type FunctionalComponent,
  type PropType,
} from "vue";
import { defaultSize } from "../internal/config";
import type {
  AvatarProps,
  AvatarShape,
  ButtonColor,
  ButtonIcon,
  FileUploadError,
  GlowProps,
} from "../types";
import { fillMessage, matchesAccept } from "../utils/file";
import NAvatar from "./NAvatar.vue";
import NButton from "./NButton.vue";
import NGlow from "./NGlow.vue";
import NIcon from "./NIcon.vue";

defineOptions({ name: "NAvatarUpload" });

const NoGlow: FunctionalComponent = (_, { slots }) => slots.default?.();

const props = defineProps({
  src: { type: String, default: undefined },
  alt: { type: String, default: undefined },
  text: { type: String, default: undefined },
  icon: {
    type: [String, Object, Function] as PropType<AvatarProps["icon"]>,
    default: undefined,
  },
  size: { type: String as PropType<AvatarProps["size"]>, default: defaultSize },
  shape: { type: String as PropType<AvatarShape>, default: "circle" },
  color: { type: String as PropType<ButtonColor>, default: "neutral" },
  accept: { type: String, default: "image/jpeg,image/png,image/webp" },
  maxSize: { type: Number, default: undefined },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  removable: { type: Boolean, default: true },
  badge: { type: Boolean, default: true },
  badgeIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: "i-lucide-camera",
  },
  badgeColor: { type: String as PropType<ButtonColor>, default: "primary" },
  overlayIcon: {
    type: [String, Object, Function] as PropType<ButtonIcon>,
    default: "i-lucide-camera",
  },
  badgeSize: { type: String, default: undefined },
  overlayIconSize: { type: String, default: undefined },
  changeLabel: { type: String, default: "Change picture" },
  removeLabel: { type: String, default: "Remove picture" },
  acceptError: {
    type: String,
    default: "{name} is not an accepted image type.",
  },
  sizeError: { type: String, default: "{name} is too large." },
  hideError: { type: Boolean, default: false },
  glow: { type: Object as PropType<GlowProps>, default: undefined },
});

const emit = defineEmits<{
  select: [file: File];
  remove: [];
  error: [error: FileUploadError];
}>();

const input = ref<HTMLInputElement>();
const preview = ref<string>();
const error = ref<FileUploadError | null>(null);
const dragging = ref(false);
const id = useId();

const busy = computed(() => props.disabled || props.loading);
const style = computed(() => ({
  ...(props.badgeSize && { "--n-avatar-upload-badge-size": props.badgeSize }),
  ...(props.overlayIconSize && {
    "--n-avatar-upload-overlay-icon-size": props.overlayIconSize,
  }),
}));
const shownSrc = computed(() => preview.value ?? props.src);

function setPreview(file?: File) {
  if (preview.value) URL.revokeObjectURL(preview.value);
  preview.value =
    file && typeof URL.createObjectURL === "function"
      ? URL.createObjectURL(file)
      : undefined;
}

// A new `src` means the app applied the change, so the local preview is no longer needed
watch(
  () => props.src,
  () => setPreview(),
);
onBeforeUnmount(() => setPreview());

function pick(file: File | undefined) {
  if (!file || busy.value) return;
  if (!matchesAccept(file, props.accept)) {
    error.value = {
      type: "accept",
      file,
      message: fillMessage(props.acceptError, file),
    };
  } else if (props.maxSize != null && file.size > props.maxSize) {
    error.value = {
      type: "size",
      file,
      message: fillMessage(props.sizeError, file),
    };
  } else {
    error.value = null;
    setPreview(file);
    emit("select", file);
    return;
  }
  emit("error", error.value);
}

function onChange(event: Event) {
  const element = event.target as HTMLInputElement;
  pick(element.files?.[0]);
  element.value = "";
}

function onDrop(event: DragEvent) {
  event.preventDefault();
  dragging.value = false;
  pick(event.dataTransfer?.files?.[0]);
}

function remove() {
  if (busy.value) return;
  setPreview();
  error.value = null;
  emit("remove");
}

defineExpose({
  /** Drops the local preview and shows `src` again, e.g. after a failed upload */
  reset: () => setPreview(),
});
</script>

<template>
  <div
    class="n-avatar-upload"
    :style="style"
    :data-shape="shape"
    :data-disabled="disabled ? '' : undefined"
    :data-loading="loading ? '' : undefined"
    :data-dragging="dragging ? '' : undefined"
  >
    <component :is="glow ? NGlow : NoGlow" v-bind="glow">
      <div class="n-avatar-upload-frame">
        <input
          ref="input"
          class="n-avatar-upload-input"
          type="file"
          :accept="accept"
          :disabled="busy"
          hidden
          @change="onChange"
        />
        <NAvatar
          :src="shownSrc"
          :alt="alt"
          :text="text"
          :icon="icon"
          :size="size"
          :shape="shape"
          :color="color"
        />
        <button
          type="button"
          class="n-avatar-upload-trigger"
          :disabled="busy"
          :aria-label="changeLabel"
          :aria-busy="loading ? 'true' : undefined"
          :aria-describedby="error ? `${id}-error` : undefined"
          :title="changeLabel"
          @click="input?.click()"
          @dragenter.prevent="!busy && (dragging = true)"
          @dragover.prevent
          @dragleave.prevent="dragging = false"
          @drop="onDrop"
        >
          <svg
            v-if="loading"
            class="n-avatar-upload-icon n-spin"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" opacity=".25" />
            <path d="M21 12a9 9 0 0 0-9-9" />
          </svg>
          <NIcon v-else :name="overlayIcon" class="n-avatar-upload-icon" />
        </button>
        <span
          v-if="badge"
          class="n-avatar-upload-badge"
          :data-color="badgeColor"
          aria-hidden="true"
        >
          <NIcon :name="badgeIcon" />
        </span>
        <NButton
          v-if="removable && shownSrc"
          class="n-avatar-upload-remove"
          type="button"
          size="xs"
          shape="circle"
          color="neutral"
          icon="i-lucide-x"
          :disabled="busy"
          :aria-label="removeLabel"
          :title="removeLabel"
          @click="remove"
        />
      </div>
    </component>
    <span
      v-if="error"
      :id="`${id}-error`"
      class="n-avatar-upload-error"
      :data-hidden="hideError ? '' : undefined"
      role="alert"
    >
      {{ error.message }}
    </span>
  </div>
</template>
