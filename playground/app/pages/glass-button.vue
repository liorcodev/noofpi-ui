<script setup lang="ts">
const colors = [
  "primary",
  "secondary",
  "success",
  "info",
  "warning",
  "error",
  "neutral",
] as const;
const variants = ["solid", "soft", "subtle", "outline"] as const;
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

function toggleDark() {
  document.documentElement.classList.toggle("dark");
}
</script>

<template>
  <main class="mx-auto max-w-4xl space-y-12 px-6 py-16">
    <header class="flex items-center justify-between gap-4">
      <h1 class="text-3xl font-bold">Glass buttons</h1>
      <NButton
        label="Light / dark"
        variant="outline"
        color="neutral"
        @click="toggleDark"
      />
    </header>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold">Current</h2>
      <div class="flex flex-wrap gap-3">
        <NButton v-for="c in colors" :key="c" :color="c" :label="c" />
      </div>
      <h2 class="pt-3 text-xl font-semibold">Glass</h2>
      <div class="flex flex-wrap gap-3">
        <NButton v-for="c in colors" :key="c" glass :color="c" :label="c" />
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold">Variants</h2>
      <div v-for="v in variants" :key="v" class="flex flex-wrap gap-3">
        <NButton
          v-for="c in colors"
          :key="c"
          glass
          :variant="v"
          :color="c"
          :label="v"
        />
      </div>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold">
        NConfigProvider :button="{ glass: true, shape: 'pill' }"
      </h2>
      <NConfigProvider :button="{ glass: true, shape: 'pill' }">
        <div class="flex flex-wrap items-center gap-3">
          <NButton v-for="s in sizes" :key="s" :size="s" :label="`Size ${s}`" />
        </div>
        <div class="mt-3 flex flex-wrap items-center gap-3">
          <NButton label="Launch" icon="i-lucide-rocket" />
          <NButton label="Continue" trailing-icon="i-lucide-arrow-right" />
          <NButton shape="circle" icon="i-lucide-plus" aria-label="Add" />
          <NButton label="Loading" loading />
          <NButton label="Disabled" disabled />
          <NButton label="Own props win" :glass="false" shape="rounded" />
        </div>
      </NConfigProvider>
    </section>

    <section class="space-y-3">
      <h2 class="text-xl font-semibold">Over a colorful background</h2>
      <div class="stage flex flex-wrap gap-3 rounded-2xl p-10">
        <NButton
          v-for="v in variants"
          :key="v"
          glass
          size="lg"
          :variant="v"
          :label="v"
        />
        <NButton glass size="lg" color="error" label="Delete" />
        <NButton glass size="lg" color="secondary" label="Share" />
      </div>
    </section>
  </main>
</template>

<style>
.stage {
  background:
    radial-gradient(circle at 15% 20%, #7c3aed 0, transparent 45%),
    radial-gradient(circle at 85% 30%, #0ea5e9 0, transparent 45%),
    radial-gradient(circle at 50% 110%, #f59e0b 0, transparent 55%), #0f172a;
}
</style>
