<script setup lang="ts">
import { computed, type PropType } from "vue";
import { highlightLines, resolveLanguage } from "../utils/highlight";
import NCopyButton from "./NCopyButton.vue";

defineOptions({ name: "NCodeBlock" });

const props = defineProps({
  code: { type: String, default: undefined },
  // Any JSON value, `null` included, so there is no runtime type to check
  json: { type: null as unknown as PropType<any>, default: undefined },
  language: { type: String, default: undefined },
  title: { type: String, default: undefined },
  copyable: { type: Boolean, default: true },
  lineNumbers: { type: Boolean, default: false },
  wrap: { type: Boolean, default: false },
  maxHeight: { type: String, default: undefined },
  copyLabel: { type: String, default: "Copy" },
  copiedLabel: { type: String, default: "Copied" },
});

const source = computed(() => {
  if (props.json === undefined) return props.code ?? "";
  try {
    return JSON.stringify(props.json, null, 2) ?? String(props.json);
  } catch {
    return String(props.json);
  }
});

const highlighter = computed(() =>
  resolveLanguage(props.language ?? (props.json === undefined ? "" : "json")),
);

const lines = computed(() =>
  highlightLines(
    source.value.replace(/\r\n?/g, "\n").replace(/\n$/, ""),
    highlighter.value,
  ),
);

const header = computed(() => props.title ?? props.language);
</script>

<template>
  <div
    class="n-code-block"
    :data-wrap="wrap ? '' : undefined"
    :data-line-numbers="lineNumbers ? '' : undefined"
    :data-header="header ? '' : undefined"
  >
    <div v-if="header" class="n-code-block-header">
      <span class="n-code-block-title">{{ header }}</span>
      <NCopyButton
        v-if="copyable"
        :text="source"
        size="xs"
        color="neutral"
        :aria-label="copyLabel"
        :copied-label="copiedLabel"
      />
    </div>
    <NCopyButton
      v-else-if="copyable"
      class="n-code-block-copy"
      :text="source"
      size="xs"
      color="neutral"
      :aria-label="copyLabel"
      :copied-label="copiedLabel"
    />
    <div
      class="n-code-block-scroll"
      role="region"
      tabindex="0"
      :aria-label="header ?? 'Code'"
      :style="{
        maxHeight,
        '--n-code-digits': String(lines.length).length,
      }"
    >
      <code class="n-code-block-code"
        ><span v-for="(line, index) in lines" :key="index" class="n-code-line"
          ><span class="n-code-line-text"
            ><template v-for="(token, i) in line" :key="i"
              ><span
                v-if="token.type"
                class="n-token"
                :data-token="token.type"
                >{{ token.text }}</span
              ><template v-else>{{ token.text }}</template></template
            ></span
          ></span
        ></code
      >
    </div>
  </div>
</template>
