import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import iconify from "@iconify/tailwind4";
import plugin from "tailwindcss/plugin";

// Tailwind plugin: every installed `@iconify-json/<set>` becomes `i-<set>-<icon>` classes (`i-lucide-plus`).
// Only the icons used in your code are emitted. Lucide ships with noofpi-ui; any other set just needs installing.
// Icons with their own colors (flags, logos) are drawn as a background image instead of a mask.

const parents = (dir) => {
  const dirs = [];
  for (let current = dir; ; current = path.dirname(current)) {
    dirs.push(current);
    if (path.dirname(current) === current) return dirs;
  }
};

export function findIconSets() {
  const roots = new Set([
    ...parents(process.cwd()),
    ...parents(path.dirname(fileURLToPath(import.meta.url))),
  ]);
  const sets = new Map();
  for (const root of roots) {
    const dir = path.join(root, "node_modules", "@iconify-json");
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir)) {
      const source = path.join(dir, name, "icons.json");
      if (!sets.has(name) && existsSync(source)) sets.set(name, source);
    }
  }
  return sets;
}

// Iconify paints a monotone icon black in its data URI; any other fill or stroke means the icon has its own colors
const isColored = (rules) =>
  /(?:fill|stroke|stop-color)='(?!none'|black'|currentColor')/.test(
    String(rules["--svg"] ?? ""),
  );

export function iconRules(prefixes) {
  let rules = {};
  iconify({
    prefix: false,
    prefixes,
    iconSelector: ".i-{prefix}-{name}",
    maskSelector: "",
    backgroundSelector: "",
  }).handler({
    matchComponents() {},
    addComponents() {},
    addUtilities(added) {
      rules = added;
    },
  });
  for (const rule of Object.values(rules)) {
    if (!isColored(rule)) continue;
    rule["--n-icon-bg"] = "transparent";
    rule["--n-icon-mask"] = "none";
    rule["background-image"] = "var(--svg)";
    rule["background-repeat"] = "no-repeat";
    rule["background-size"] = "100% 100%";
  }
  return rules;
}

export default plugin((api) =>
  api.addUtilities(
    iconRules(
      [...findIconSets()].map(([prefix, source]) => ({ prefix, source })),
    ),
  ),
);
