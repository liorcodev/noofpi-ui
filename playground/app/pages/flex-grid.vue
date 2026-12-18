<script setup lang="ts">
const tags = [
  "Vue",
  "Nuxt",
  "Tailwind",
  "TypeScript",
  "Vite",
  "Vitest",
  "Bun",
  "Prettier",
  "ESLint",
  "Playwright",
];

const box = "rounded-md bg-neutral-100 px-3 py-2 text-sm dark:bg-neutral-800";
const cell =
  "grid place-items-center rounded-md bg-(--ui-primary-500) py-6 text-sm font-semibold text-white";
</script>

<template>
  <main class="mx-auto max-w-4xl space-y-16 px-6 py-16">
    <header>
      <h1 class="text-3xl font-bold">NFlex and NGrid</h1>
      <p class="mt-2 text-neutral-500">
        Resize the window to see the responsive values change.
      </p>
    </header>

    <section class="space-y-10">
      <h2 class="text-2xl font-semibold">NFlex</h2>

      <div class="space-y-2">
        <h3 class="font-medium">default (row, no gap)</h3>
        <NFlex>
          <div :class="box">A</div>
          <div :class="box">B</div>
          <div :class="box">C</div>
        </NFlex>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">gap="4" align="center"</h3>
        <NFlex gap="4" align="center">
          <NButton label="One" />
          <NButton label="Two" variant="outline" size="lg" />
          <NButton label="Three" variant="ghost" />
        </NFlex>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">
          :direction="{ base: 'column', md: 'row' }" :gap="{ base: 2, md: 6 }"
        </h3>
        <NFlex
          :direction="{ base: 'column', md: 'row' }"
          :gap="{ base: 2, md: 6 }"
          :align="{ md: 'center' }"
        >
          <div :class="box">Column below md</div>
          <div :class="box">row from md up</div>
          <div :class="box">wider gap from md up</div>
        </NFlex>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">justify (between, center, end, evenly)</h3>
        <NFlex
          v-for="justify in ['between', 'center', 'end', 'evenly'] as const"
          :key="justify"
          :justify="justify"
          class="rounded-md border border-neutral-200 p-2 dark:border-neutral-800"
        >
          <div :class="box">A</div>
          <div :class="box">B</div>
          <div :class="box">C</div>
        </NFlex>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">wrap :gap="2"</h3>
        <NFlex wrap :gap="2">
          <NBadge
            v-for="tag in tags"
            :key="tag"
            :label="tag"
            variant="subtle"
          />
        </NFlex>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">
          wrap="reverse" row-gap="1rem" column-gap="4px"
        </h3>
        <NFlex wrap="reverse" row-gap="1rem" column-gap="4px">
          <NBadge
            v-for="tag in tags"
            :key="tag"
            :label="tag"
            variant="subtle"
          />
        </NFlex>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">direction="column" gap="12px" (CSS length)</h3>
        <NFlex direction="column" gap="12px" class="max-w-xs">
          <NInput placeholder="Name" />
          <NInput placeholder="Email" />
        </NFlex>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">inline, as="ul"</h3>
        <p>
          Text before
          <NFlex inline :gap="2" as="ul" class="align-middle">
            <li :class="box">one</li>
            <li :class="box">two</li>
          </NFlex>
          text after.
        </p>
      </div>
    </section>

    <section class="space-y-10">
      <h2 class="text-2xl font-semibold">NGrid</h2>

      <div class="space-y-2">
        <h3 class="font-medium">:columns="3" :gap="4"</h3>
        <NGrid :columns="3" :gap="4">
          <NCard v-for="n in 6" :key="n">
            <div class="p-4 text-sm">Card {{ n }}</div>
          </NCard>
        </NGrid>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">
          :columns="{ base: 1, sm: 2, lg: 4 }" :gap="{ base: 2, md: 4 }"
        </h3>
        <NGrid :columns="{ base: 1, sm: 2, lg: 4 }" :gap="{ base: 2, md: 4 }">
          <div v-for="n in 8" :key="n" :class="cell">{{ n }}</div>
        </NGrid>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">min-item-width="10rem" (auto-fit)</h3>
        <NGrid min-item-width="10rem" :gap="3">
          <div v-for="n in 7" :key="n" :class="cell">{{ n }}</div>
        </NGrid>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">
          :columns="2" row-gap="1rem" column-gap="2" align="center"
        </h3>
        <NGrid :columns="2" row-gap="1rem" :column-gap="2" align="center">
          <div :class="cell" class="h-24">tall</div>
          <div :class="box">centered</div>
          <div :class="box">centered</div>
          <div :class="cell" class="h-24">tall</div>
        </NGrid>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">:columns="2" justify="center"</h3>
        <NGrid :columns="2" justify="center">
          <div :class="box">centered in its cell</div>
          <div :class="box">centered in its cell</div>
        </NGrid>
      </div>

      <div class="space-y-2">
        <h3 class="font-medium">NFlex inside NGrid cells</h3>
        <NGrid :columns="{ base: 1, md: 2 }" :gap="4">
          <NCard v-for="n in 2" :key="n">
            <NFlex direction="column" :gap="3" class="p-4">
              <span class="font-medium">Panel {{ n }}</span>
              <NInput placeholder="Value" />
              <NFlex justify="end" :gap="2">
                <NButton label="Cancel" variant="ghost" />
                <NButton label="Save" />
              </NFlex>
            </NFlex>
          </NCard>
        </NGrid>
      </div>
    </section>
  </main>
</template>
