<script setup lang="ts">
import { computed, type PropType } from "vue";
import { defaultSize } from "../internal/config";
import type {
  AvatarProps,
  AvatarSize,
  BadgeProps,
  MenuItem,
  MenuPlacement,
  UserMenuProps,
} from "../types";
import NAvatar from "./NAvatar.vue";
import NMenu from "./NMenu.vue";

defineOptions({ name: "NUserMenu" });

const props = defineProps({
  name: { type: String, default: undefined },
  description: { type: String, default: undefined },
  badge: { type: Object as PropType<BadgeProps>, default: undefined },
  avatar: { type: Object as PropType<AvatarProps>, default: undefined },
  size: { type: String as PropType<AvatarSize>, default: defaultSize },
  items: {
    type: Array as PropType<MenuItem[] | MenuItem[][]>,
    default: () => [],
  },
  label: { type: String, default: "User menu" },
  placement: { type: String as PropType<MenuPlacement>, default: "bottom-end" },
  width: { type: String, default: "16rem" },
  gap: { type: String, default: undefined },
  linkAs: {
    type: [String, Object, Function] as PropType<UserMenuProps["linkAs"]>,
    default: "a",
  },
  to: {
    type: [String, Object, Boolean] as PropType<UserMenuProps["to"]>,
    default: "body",
  },
  disabled: { type: Boolean, default: false },
});

const open = defineModel<boolean>("open", { default: false });

const emit = defineEmits<{ select: [item: MenuItem] }>();

defineSlots<{
  /** The trigger, instead of the avatar button. Give it a name with `aria-label`, since the menu opens from it */
  default?: (props: { open: boolean }) => unknown;
}>();

// The signed-in user is the first group of the menu, divided from the items by `NMenu`
const groups = computed<MenuItem[][]>(() => {
  const given = props.items.some(Array.isArray)
    ? (props.items as MenuItem[][])
    : [props.items as MenuItem[]];
  const header: MenuItem[] =
    props.name || props.description || props.badge
      ? [
          {
            type: "label",
            label: props.name,
            description: props.description,
            badge: props.badge,
          },
        ]
      : [];
  return [header, ...given].filter((group) => group.length);
});
</script>

<template>
  <NMenu
    v-model:open="open"
    class="n-user-menu"
    :items="groups"
    :label="label"
    :placement="placement"
    :width="width"
    :gap="gap"
    :link-as="linkAs"
    :to="to"
    :disabled="disabled"
    @select="emit('select', $event)"
  >
    <slot :open="open">
      <button
        type="button"
        class="n-user-menu-trigger"
        :data-shape="avatar?.shape ?? 'circle'"
        :disabled="disabled"
        :aria-label="label"
        :title="name ?? label"
      >
        <NAvatar
          v-bind="avatar"
          :alt="avatar?.alt ?? name"
          :size="avatar?.size ?? size"
        />
      </button>
    </slot>
  </NMenu>
</template>
