<script setup lang="ts">
defineOptions({ name: "NMain" });

defineProps({
  container: { type: Boolean, default: true },
});
</script>

<template>
  <main class="n-main" :data-container="container ? '' : undefined">
    <slot />
  </main>
</template>
