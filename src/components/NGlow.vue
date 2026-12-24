<script setup lang="ts">
import { computed, type PropType } from "vue";
import type {
  GlowEffect,
  GlowProps,
  GlowRingStyle,
  GlowShape,
  GlowSparkleShape,
} from "../types";
import { clamp, createRandom, resolveColor, round } from "../utils/background";

defineOptions({ name: "NGlow" });

const props = defineProps({
  as: {
    type: [String, Object, Function] as PropType<GlowProps["as"]>,
    default: "div",
  },
  block: { type: Boolean, default: false },
  effects: {
    type: Array as PropType<GlowEffect[]>,
    default: () => ["glow"],
  },
  color: { type: String, default: "primary" },
  colors: { type: Array as PropType<string[]>, default: undefined },
  shade: { type: Number, default: 500 },
  shape: { type: String as PropType<GlowShape>, default: "circle" },
  size: { type: Number, default: 1.6 },
  blur: { type: Number, default: 12 },
  opacity: { type: Number, default: 0.6 },
  ringStyle: { type: String as PropType<GlowRingStyle>, default: "pulse" },
  ringGap: { type: Number, default: undefined },
  ringWidth: { type: Number, default: undefined },
  orbitGap: { type: Number, default: undefined },
  sparkleCount: { type: Number, default: 8 },
  sparkleShape: {
    type: String as PropType<GlowSparkleShape>,
    default: "plus",
  },
  particleCount: { type: Number, default: 12 },
  seed: { type: Number, default: 1 },
  animate: { type: Boolean, default: true },
  duration: { type: Number, default: 3 },
});

const has = (effect: GlowEffect) => props.effects.includes(effect);

const palette = computed(() => {
  const list = props.colors?.length ? props.colors : [props.color, "secondary"];
  return list.map((color) => resolveColor(color, props.shade));
});

const style = computed(() => ({
  "--n-glow-color": resolveColor(props.color, props.shade),
  ...(props.ringGap !== undefined && {
    "--n-glow-ring-gap": `${Math.max(0, props.ringGap)}px`,
  }),
  ...(props.ringWidth !== undefined && {
    "--n-glow-ring-width": `${Math.max(0, props.ringWidth)}px`,
  }),
  ...(props.orbitGap !== undefined && {
    "--n-glow-orbit-gap": `${Math.max(0, props.orbitGap)}px`,
  }),
  "--n-glow-conic": `${palette.value.join(", ")}, ${palette.value[0]}`,
  "--n-glow-size": `${clamp(props.size, 1, 4)}`,
  "--n-glow-blur": `${Math.max(0, props.blur)}px`,
  "--n-glow-opacity": `${clamp(props.opacity, 0, 1)}`,
  "--n-glow-duration": `${Math.max(0.2, props.duration)}s`,
}));

// Spread around the content: an angle, and a distance between its edge and the edge of the halo
const sparkles = computed(() => {
  const rand = createRandom(props.seed);
  const reach = Math.max(clamp(props.size, 1, 4), 1.2) * 50;
  return Array.from(
    { length: Math.round(clamp(props.sparkleCount, 0, 40)) },
    () => {
      const angle = rand() * Math.PI * 2;
      const distance = 54 + rand() * (reach - 54);
      // Behind a full-width content sparkles only show above and below it
      const x = props.block ? Math.cos(angle) * 45 : Math.cos(angle) * distance;
      const y = props.block
        ? Math.sign(Math.sin(angle)) * distance
        : Math.sin(angle) * distance;
      return {
        left: `${round(50 + x)}%`,
        top: `${round(50 + y)}%`,
        "--n-spark-size": `${Math.round(6 + rand() * 8)}px`,
        "--n-spark-duration": `${round(1.2 + rand() * 2.2)}s`,
        "--n-spark-delay": `${round(-rand() * 3)}s`,
      };
    },
  );
});

const particles = computed(() => {
  const rand = createRandom(props.seed + 101);
  return Array.from(
    { length: Math.round(clamp(props.particleCount, 0, 40)) },
    () => ({
      left: `${round(10 + rand() * 80)}%`,
      "--n-part-size": `${Math.round(3 + rand() * 4)}px`,
      "--n-part-rise": `${Math.round(40 + rand() * 60)}px`,
      "--n-part-duration": `${round(2 + rand() * 3)}s`,
      "--n-part-delay": `${round(-rand() * 5)}s`,
    }),
  );
});

const clouds = computed(() => {
  const rand = createRandom(props.seed + 202);
  return Array.from({ length: 3 }, (_, i) => ({
    "--n-cloud-color": palette.value[i % palette.value.length],
    left: `${round(15 + rand() * 40)}%`,
    top: `${round(15 + rand() * 40)}%`,
    "--n-cloud-dx": `${round((rand() - 0.5) * 50)}%`,
    "--n-cloud-dy": `${round((rand() - 0.5) * 50)}%`,
    "--n-cloud-duration": `${round(4 + rand() * 4)}s`,
    "--n-cloud-delay": `${round(-rand() * 6)}s`,
  }));
});

function onPointerMove(event: PointerEvent) {
  if (!has("spotlight")) return;
  const target = event.currentTarget as HTMLElement;
  const box = target.getBoundingClientRect();
  if (!box.width || !box.height) return;
  target.style.setProperty(
    "--n-glow-x",
    `${round(((event.clientX - box.left) / box.width) * 100)}%`,
  );
  target.style.setProperty(
    "--n-glow-y",
    `${round(((event.clientY - box.top) / box.height) * 100)}%`,
  );
}
</script>

<template>
  <component
    :is="as"
    class="n-glow"
    :data-block="block ? '' : undefined"
    :data-shape="shape"
    :data-animate="animate || undefined"
    :style="style"
    @pointermove="onPointerMove"
  >
    <div class="n-glow-layer" aria-hidden="true">
      <span v-if="has('glow')" class="n-glow-halo" />
      <span v-if="has('gradient')" class="n-glow-gradient" />
      <div v-if="has('aurora')" class="n-glow-aurora">
        <span
          v-for="(cloud, i) in clouds"
          :key="i"
          class="n-glow-cloud"
          :style="cloud"
        />
      </div>
      <span v-if="has('blur')" class="n-glow-frost" />
      <span v-if="has('ring')" class="n-glow-ring" :data-ring="ringStyle" />
      <span v-if="has('orbit')" class="n-glow-orbit" />
      <div
        v-if="has('sparkles') && sparkles.length"
        class="n-glow-sparkles"
        :data-spark="sparkleShape"
      >
        <span
          v-for="(sparkle, i) in sparkles"
          :key="i"
          class="n-glow-spark"
          :style="sparkle"
        />
      </div>
      <div v-if="has('particles') && particles.length" class="n-glow-particles">
        <span
          v-for="(particle, i) in particles"
          :key="i"
          class="n-glow-particle"
          :style="particle"
        />
      </div>
    </div>
    <div class="n-glow-content">
      <slot />
      <span v-if="has('shine')" class="n-glow-shine" aria-hidden="true" />
      <span
        v-if="has('spotlight')"
        class="n-glow-spotlight"
        aria-hidden="true"
      />
    </div>
  </component>
</template>
