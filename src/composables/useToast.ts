import { computed, shallowRef } from "vue";
import type { ButtonColor, Toast, ToastOptions } from "../types";

// Shared by every `useToast()` caller and the `NToaster` that renders it
const toasts = shallowRef<Toast[]>([]);
const list = computed(() => toasts.value);
let counter = 0;

function add(options: ToastOptions): Toast {
  const id = options.id ?? `n-toast-${++counter}`;
  const toast: Toast = { ...options, id };
  // This store is module-level, so on a server it would be shared by every request and leak toasts between them
  if (typeof window === "undefined") return toast;
  const index = toasts.value.findIndex((item) => item.id === id);
  toasts.value =
    index === -1
      ? [...toasts.value, toast]
      : toasts.value.map((item, i) => (i === index ? toast : item));
  return toast;
}

function update(id: Toast["id"], patch: Partial<ToastOptions>) {
  toasts.value = toasts.value.map((item) =>
    item.id === id ? { ...item, ...patch, id } : item,
  );
}

function remove(id: Toast["id"]) {
  const toast = toasts.value.find((item) => item.id === id);
  if (!toast) return;
  toasts.value = toasts.value.filter((item) => item.id !== id);
  toast.onClose?.();
}

function clear() {
  const removed = toasts.value;
  toasts.value = [];
  for (const toast of removed) toast.onClose?.();
}

// A caught value is `unknown`: a string or an `Error` (or anything with a `message`) becomes the description
function describe(detail: unknown): string | undefined {
  if (typeof detail === "string") return detail;
  const message = (detail as { message?: unknown } | null | undefined)?.message;
  return typeof message === "string" ? message : undefined;
}

function shortcut(color: ButtonColor) {
  return (title: string, detail?: unknown, options?: ToastOptions): Toast =>
    add({
      ...options,
      title,
      description: describe(detail) ?? options?.description,
      color,
    });
}

/**
 * Shows toasts rendered by `<NToaster />` (mount it once, e.g. in `app.vue`):
 * `toast.add({ title: "Saved", color: "success" })`
 *
 * `success`, `error`, `warning` and `info` are shortcuts for `add` with that color:
 * `toast.error("Upload failed", error)`. The second argument is the description: a string, or anything with a
 * `message` (like a caught `Error`); the third is more `ToastOptions`.
 *
 * Imported bindings are typed correctly in templates by vue-tsc, unlike a local `const toast = useToast()`
 * read through a property (`toast.add`), so prefer importing `toast` there.
 */
export const toast = {
  toasts: list,
  add,
  update,
  remove,
  clear,
  success: shortcut("success"),
  error: shortcut("error"),
  warning: shortcut("warning"),
  info: shortcut("info"),
};

/** Same object as `toast`, for code that prefers a composable */
export function useToast() {
  return toast;
}
