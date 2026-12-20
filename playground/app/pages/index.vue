<script setup lang="ts">
import { ref } from "vue";

const art = (from: string, to: string, label: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient></defs><rect width="1600" height="1000" fill="url(#g)"/><circle cx="1250" cy="250" r="220" fill="white" fill-opacity=".12"/><circle cx="300" cy="800" r="320" fill="white" fill-opacity=".1"/><text x="800" y="540" font-family="sans-serif" font-size="120" font-weight="700" fill="white" fill-opacity=".85" text-anchor="middle">${label}</text></svg>`,
  )}`;

const sunset = art("#f97316", "#7c3aed", "Sunset");
const ocean = art("#06b6d4", "#1e3a8a", "Ocean");
const forest = art("#22c55e", "#064e3b", "Forest");

const verifiedOn = {
  icon: "i-lucide-badge-check",
  color: "success",
  label: "Verified",
} as const;
const verifiedOff = {
  icon: "i-lucide-badge-alert",
  color: "warning",
  label: "Needs verification",
} as const;

const confirmed = ref("nothing");
const slowOpen = ref(false);
const slowLoading = ref(false);
const confirmSlow = () => {
  slowLoading.value = true;
  setTimeout(() => {
    slowLoading.value = false;
    slowOpen.value = false;
    confirmed.value = "banned";
  }, 2000);
};

const cards = [
  {
    title: "Plan",
    text: "Sketch the idea and list what it needs.",
    color: "#6366f1",
  },
  {
    title: "Build",
    text: "Write the smallest thing that works.",
    color: "#0ea5e9",
  },
  {
    title: "Ship",
    text: "Release it and watch how it is used.",
    color: "#10b981",
  },
  { title: "Learn", text: "Read the feedback and go again.", color: "#f59e0b" },
];

const steps = [
  {
    title: "Install",
    description: "Add the package and import its styles.",
    image: sunset,
    alt: "Sunset",
  },
  {
    title: "Use",
    description: "Drop the components in your pages.",
    image: ocean,
    alt: "Ocean",
  },
  {
    title: "Theme",
    description: "Change the tokens to match your brand.",
    image: forest,
    alt: "Forest",
  },
];

const active = ref(0);
const effects = [
  "fade",
  "slide-up",
  "slide-down",
  "slide-left",
  "slide-right",
  "scale",
  "blur",
] as const;
</script>

<template>
  <main>
    <section class="mx-auto max-w-3xl space-y-4 px-6 py-12">
      <h2 class="text-2xl font-semibold">Square avatar upload</h2>
      <NAvatarUpload
        alt="Jane Doe"
        size="xl"
        shape="square"
        badge-icon="i-lucide-pencil"
        badge-color="success"
        overlay-icon="i-lucide-upload"
      />
    </section>

    <section class="mx-auto max-w-3xl space-y-4 px-6 py-12">
      <h2 class="text-2xl font-semibold">NStatusIcon</h2>
      <div class="flex items-center gap-6 text-xl">
        <NStatusIcon :value="true" :on="verifiedOn" :off="verifiedOff" />
        <NStatusIcon :value="false" :on="verifiedOn" :off="verifiedOff" />
        <NStatusIcon
          :value="false"
          :on="verifiedOn"
          :off="verifiedOff"
          class="text-3xl"
        />
        <NStatusIcon :on="verifiedOn" :off="verifiedOff" />
      </div>
    </section>

    <section class="mx-auto max-w-3xl space-y-4 px-6 py-12">
      <h2 class="text-2xl font-semibold">NDataList truncate + copyable</h2>
      <div class="w-80 rounded-xl border border-neutral-300 p-4">
        <NDataList
          title="Account"
          icon="i-lucide-user"
          truncate
          copy-color="neutral"
          :items="[
            { label: 'Name', value: 'Jane Doe' },
            {
              label: 'Email',
              value:
                'jane.doe.with.a.very.long.address@example-company-domain.com',
              copyable: true,
            },
            {
              label: 'Address',
              value:
                '1234 Extremely Long Street Name, Apartment 56B, Springfield',
            },
          ]"
        />
      </div>
    </section>

    <section class="mx-auto max-w-3xl space-y-4 px-6 py-12">
      <h2 class="text-2xl font-semibold">NConfirm</h2>
      <div class="flex items-center gap-4">
        <NConfirm
          title="Delete user?"
          description="This can't be undone."
          confirm-label="Delete"
          color="error"
          @confirm="confirmed = 'deleted'"
        >
          <NButton
            icon="i-lucide-trash"
            variant="ghost"
            color="error"
            aria-label="Delete user"
          />
        </NConfirm>
        <NConfirm
          v-model:open="slowOpen"
          title="Ban user?"
          description="Confirm takes two seconds, then closes."
          confirm-label="Ban"
          color="warning"
          :loading="slowLoading"
          :close-on-confirm="false"
          @confirm="confirmSlow"
        >
          <NButton label="Slow action" variant="outline" color="warning" />
        </NConfirm>
        <span class="text-sm text-neutral-500">last: {{ confirmed }}</span>
      </div>
    </section>

    <header
      class="mx-auto grid min-h-screen max-w-3xl place-content-center px-6 text-center"
    >
      <h1 class="text-4xl font-bold">Scroll effects</h1>
      <p class="mt-3 text-neutral-500">
        NScrollReveal, NScrollStack, NScrollBackground, NParallax and
        NScrollSteps. Scroll down.
      </p>
    </header>

    <!-- NScrollReveal -->
    <section class="mx-auto max-w-4xl space-y-32 px-6 py-24">
      <h2 class="text-2xl font-semibold">NScrollReveal</h2>
      <NScrollReveal
        v-for="effect in effects"
        :key="effect"
        :effect="effect"
        :duration="1500"
      >
        <div
          class="rounded-xl border border-neutral-300 p-16 text-center text-xl dark:border-neutral-700"
        >
          <code>effect="{{ effect }}"</code>
        </div>
      </NScrollReveal>

      <h3 class="pt-8 text-lg font-semibold">stagger</h3>
      <NScrollReveal
        :stagger="120"
        effect="scale"
        class="grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        <div
          v-for="n in 8"
          :key="n"
          class="grid h-24 place-items-center rounded-xl bg-(--ui-primary-500) font-semibold text-white"
        >
          {{ n }}
        </div>
      </NScrollReveal>

      <h3 class="pt-8 text-lg font-semibold">
        once="false" (hides again when it leaves)
      </h3>
      <NScrollReveal :once="false" effect="blur" :duration="800">
        <div
          class="rounded-xl bg-(--ui-secondary-500) p-10 text-center text-white"
        >
          Comes and goes
        </div>
      </NScrollReveal>
    </section>

    <!-- NScrollStack -->
    <section class="mx-auto max-w-3xl px-6 py-24">
      <h2 class="mb-10 text-2xl font-semibold">NScrollStack</h2>
      <NScrollStack :top="96" :offset="20" :scale="0.05" :dim="0.1" :blur="1">
        <div
          v-for="card in cards"
          :key="card.title"
          class="flex h-72 flex-col justify-end rounded-2xl p-8 text-white shadow-xl"
          :style="{ background: card.color }"
        >
          <h3 class="text-3xl font-bold">{{ card.title }}</h3>
          <p class="mt-2 opacity-90">{{ card.text }}</p>
        </div>
      </NScrollStack>
    </section>

    <!-- NScrollBackground -->
    <NScrollBackground
      :src="sunset"
      effect="fade"
      :overlay="0.3"
      class="text-white"
    >
      <div
        class="mx-auto flex max-w-3xl flex-col justify-center gap-6 px-6 py-40"
      >
        <h2 class="text-4xl font-bold">NScrollBackground · fade</h2>
        <p class="text-lg">
          The image appears as this section comes in and goes as it leaves.
        </p>
        <p class="text-lg">
          The text scrolls over a background that stays in place.
        </p>
        <p class="text-lg">Keep scrolling.</p>
      </div>
    </NScrollBackground>

    <div class="grid h-40 place-items-center text-neutral-500">· · ·</div>

    <NScrollBackground
      :src="ocean"
      effect="zoom"
      :overlay="0.35"
      :blur="2"
      class="text-white"
    >
      <div
        class="mx-auto flex max-w-3xl flex-col justify-center gap-6 px-6 py-40"
      >
        <h2 class="text-4xl font-bold">zoom + blur</h2>
        <p class="text-lg">The image settles from a close-up as it comes in.</p>
      </div>
    </NScrollBackground>

    <NScrollBackground
      :src="forest"
      effect="parallax"
      :distance="120"
      :overlay="0.25"
      class="text-white"
    >
      <div
        class="mx-auto flex max-w-3xl flex-col justify-center gap-6 px-6 py-60"
      >
        <h2 class="text-4xl font-bold">parallax</h2>
        <p class="text-lg">The image drifts slower than the content.</p>
      </div>
    </NScrollBackground>

    <NScrollBackground effect="fade" :overlay="0" class="text-white">
      <template #background>
        <div
          class="size-full bg-linear-to-br from-fuchsia-600 via-indigo-600 to-cyan-500"
        />
      </template>
      <div
        class="mx-auto flex max-w-3xl flex-col justify-center gap-6 px-6 py-40"
      >
        <h2 class="text-4xl font-bold">background slot</h2>
        <p class="text-lg">
          Any element works as the background: a gradient, a video, a canvas.
        </p>
      </div>
    </NScrollBackground>

    <!-- NParallax -->
    <section class="mx-auto max-w-5xl px-6 py-32">
      <h2 class="mb-16 text-2xl font-semibold">NParallax</h2>
      <div class="grid items-center gap-10 md:grid-cols-3">
        <NParallax :speed="0.3">
          <div
            class="grid h-60 place-items-center rounded-2xl bg-(--ui-primary-500) text-white"
          >
            speed 0.3 (slower)
          </div>
        </NParallax>
        <NParallax :speed="0">
          <div
            class="grid h-60 place-items-center rounded-2xl bg-neutral-500 text-white"
          >
            speed 0
          </div>
        </NParallax>
        <NParallax :speed="-0.3">
          <div
            class="grid h-60 place-items-center rounded-2xl bg-(--ui-secondary-500) text-white"
          >
            speed -0.3 (faster)
          </div>
        </NParallax>
      </div>
      <div class="mt-24 overflow-hidden">
        <NParallax axis="x" :speed="0.4">
          <div
            class="grid h-32 place-items-center rounded-2xl bg-amber-500 text-xl font-semibold text-white"
          >
            axis="x"
          </div>
        </NParallax>
      </div>
    </section>

    <!-- NScrollSteps -->
    <section class="mx-auto max-w-5xl px-6 py-24">
      <h2 class="mb-10 text-2xl font-semibold">
        NScrollSteps (active: {{ active }})
      </h2>
      <NScrollSteps v-model="active" :steps="steps" :top="96" />
    </section>

    <section class="mx-auto max-w-5xl px-6 py-24">
      <h2 class="mb-10 text-2xl font-semibold">
        NScrollSteps · side="start" with custom slots
      </h2>
      <NScrollSteps :steps="steps" side="start" :top="96">
        <template #step="{ step, index, active: isActive }">
          <NBadge
            :label="`Step ${index + 1}`"
            :color="isActive ? 'primary' : 'neutral'"
          />
          <h3 class="text-2xl font-semibold">{{ step.title }}</h3>
          <p class="text-neutral-500">{{ step.description }}</p>
        </template>
        <template #visual="{ index }">
          <div
            class="grid size-full place-items-center text-7xl font-bold text-white transition-colors duration-500"
            :class="['bg-indigo-600', 'bg-emerald-600', 'bg-rose-600'][index]"
          >
            {{ index + 1 }}
          </div>
        </template>
      </NScrollSteps>
    </section>

    <div class="h-40" />
  </main>
</template>
