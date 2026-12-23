export interface ChartPoint {
  x: number;
  y: number;
}

/** A finite number, or `null` for a missing value */
export function toChartValue(value: unknown): number | null {
  if (typeof value !== "number" && typeof value !== "string") return null;
  if (typeof value === "string" && !value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

/** Round tick values that cover `min` to `max` in about `count` ticks */
export function niceTicks(min: number, max: number, count = 5): number[] {
  if (min === max) {
    if (min > 0) min = 0;
    else if (min < 0) max = 0;
    else max = 1;
  }
  const raw = (max - min) / Math.max(1, count - 1);
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const step =
    ([1, 2, 2.5, 5].find((n) => n * magnitude >= raw) ?? 10) * magnitude;
  const first = Math.floor(min / step + 1e-9);
  const last = Math.ceil(max / step - 1e-9);
  return Array.from({ length: last - first + 1 }, (_, i) =>
    Number(((first + i) * step).toPrecision(12)),
  );
}

/**
 * `[from, to]` of every value of stacked series (`values[series][row]`).
 * Positive and negative values pile up separately.
 */
export function stackValues(
  values: (number | null)[][],
): ([number, number] | null)[][] {
  const up: number[] = [];
  const down: number[] = [];
  return values.map((list) =>
    list.map((value, row) => {
      if (value === null) return null;
      const totals = value < 0 ? down : up;
      const from = totals[row] ?? 0;
      totals[row] = from + value;
      return [from, from + value];
    }),
  );
}

const fixed = (value: number) => Math.round(value * 100) / 100;

/** The runs of items between the gaps */
function segments<T>(items: (T | null)[]): T[][] {
  const runs: T[][] = [[]];
  for (const item of items) {
    if (item === null) runs.push([]);
    else runs[runs.length - 1]!.push(item);
  }
  return runs.filter((run) => run.length);
}

/** Slopes of a monotone cubic curve, which never overshoots its points */
function slopes(points: ChartPoint[]): number[] {
  const secants = points
    .slice(1)
    .map((p, i) => (p.y - points[i]!.y) / (p.x - points[i]!.x || 1));
  const result = points.map((_, i) => {
    const before = secants[i - 1] ?? secants[i] ?? 0;
    const after = secants[i] ?? before;
    return before * after <= 0 ? 0 : (before + after) / 2;
  });
  secants.forEach((secant, i) => {
    if (!secant) {
      result[i] = result[i + 1] = 0;
      return;
    }
    const a = result[i]! / secant;
    const b = result[i + 1]! / secant;
    const length = Math.hypot(a, b);
    if (length > 3) {
      result[i] = (3 / length) * a * secant;
      result[i + 1] = (3 / length) * b * secant;
    }
  });
  return result;
}

function trace(points: ChartPoint[], curve: boolean): string {
  const tangents = curve ? slopes(points) : [];
  return points
    .map((point, i) => {
      const end = `${fixed(point.x)},${fixed(point.y)}`;
      if (!i) return `M${end}`;
      if (!curve) return `L${end}`;
      const from = points[i - 1]!;
      const third = (point.x - from.x) / 3;
      return `C${fixed(from.x + third)},${fixed(from.y + tangents[i - 1]! * third)} ${fixed(point.x - third)},${fixed(point.y - tangents[i]! * third)} ${end}`;
    })
    .join("");
}

/** An SVG path through the points. A `null` point leaves a gap */
export function linePath(points: (ChartPoint | null)[], curve = false): string {
  return segments(points)
    .map((run) => trace(run, curve))
    .join("");
}

/** A closed SVG path between the `top` and `bottom` points, which have their gaps in the same places */
export function areaPath(
  top: (ChartPoint | null)[],
  bottom: (ChartPoint | null)[],
  curve = false,
): string {
  const pairs = top.map((point, i) => {
    const base = bottom[i];
    return point && base ? { top: point, base } : null;
  });
  return segments(pairs)
    .map((run) => {
      const back = run.map((pair) => pair.base).reverse();
      return `${trace(
        run.map((pair) => pair.top),
        curve,
      )}L${trace(back, curve).slice(1)}Z`;
    })
    .join("");
}

/**
 * A slice of a pie, or of a donut with an `inner` radius, centered at `center,center`.
 * `start` and `end` are shares of a turn (0 to 1), clockwise from the top. Fill it with `evenodd`
 */
export function slicePath(
  start: number,
  end: number,
  radius: number,
  inner = 0,
  center = radius,
): string {
  // An arc can't start and end at the same point, so a full circle is two half circles
  if (end - start >= 0.99999) {
    const circle = (r: number) =>
      `M${center},${center - r}A${r},${r} 0 1 1 ${center},${center + r}A${r},${r} 0 1 1 ${center},${center - r}Z`;
    return circle(radius) + (inner ? circle(inner) : "");
  }
  const point = (turn: number, r: number) => {
    const angle = turn * Math.PI * 2;
    return `${fixed(center + r * Math.sin(angle))},${fixed(center - r * Math.cos(angle))}`;
  };
  const large = end - start > 0.5 ? 1 : 0;
  const outer = `A${radius},${radius} 0 ${large} 1 ${point(end, radius)}`;
  if (!inner) return `M${center},${center}L${point(start, radius)}${outer}Z`;
  return `M${point(start, radius)}${outer}L${point(end, inner)}A${inner},${inner} 0 ${large} 0 ${point(start, inner)}Z`;
}
