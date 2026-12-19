/** Geometry helpers for the Route 66 art: star outlines and perspective roads. */
import { CREAM_LIGHT, GOLD_DARK, WOOD_LIGHT } from "./palette";

const r2 = (n: number) => +n.toFixed(2);

/** A `points`-pointed star outline centered on (`cx`, `cy`). */
export function starPath(cx: number, cy: number, outer: number, inner: number, points = 5) {
  return (
    Array.from({ length: points * 2 }, (_, i) => {
      const a = (i * Math.PI) / points - Math.PI / 2;
      const rad = i % 2 ? inner : outer;
      return `${i ? "L" : "M"}${r2(cx + Math.cos(a) * rad)} ${r2(cy + Math.sin(a) * rad)}`;
    }).join("") + "Z"
  );
}

/* ------------------------------------------------------------------------------------------ *
 * A perspective road: a centerline of cubic segments, its width a function of depth (`y`).
 * ------------------------------------------------------------------------------------------ */

type Pt = readonly [number, number];
export type RoadCurve = readonly [Pt, Pt, Pt, Pt];

export interface RoadSample {
  x: number;
  y: number;
  /** Unit tangent. */
  tx: number;
  ty: number;
  w: number;
}

function cubic([a, b, c, d]: RoadCurve, t: number) {
  const u = 1 - t;
  return {
    x: u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    y: u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
    dx: 3 * u * u * (b[0] - a[0]) + 6 * u * t * (c[0] - b[0]) + 3 * t * t * (d[0] - c[0]),
    dy: 3 * u * u * (b[1] - a[1]) + 6 * u * t * (c[1] - b[1]) + 3 * t * t * (d[1] - c[1]),
  };
}

/** Sample the road roughly every `step` units of arc length. */
export function sampleRoad(
  curves: readonly RoadCurve[],
  width: (y: number) => number,
  step = 3,
): RoadSample[] {
  const out: RoadSample[] = [];
  curves.forEach((curve, ci) => {
    const [a, , , d] = curve;
    const n = Math.max(4, Math.ceil(Math.hypot(d[0] - a[0], d[1] - a[1]) / step) * 2);
    for (let i = ci ? 1 : 0; i <= n; i++) {
      const p = cubic(curve, i / n);
      const len = Math.hypot(p.dx, p.dy) || 1;
      out.push({ x: p.x, y: p.y, tx: p.dx / len, ty: p.dy / len, w: width(p.y) });
    }
  });
  return out;
}

/** The road's outline as a filled polygon, `extra` wider than the asphalt on each side. */
export function roadOutline(samples: readonly RoadSample[], extra = 0): string {
  const side = (k: 1 | -1) =>
    samples.map((p) => {
      const h = p.w / 2 + extra;
      return `${r2(p.x - p.ty * h * k)} ${r2(p.y + p.tx * h * k)}`;
    });
  const left = side(1);
  const right = side(-1).reverse();
  return `M${left.join("L")}L${right.join("L")}Z`;
}

/** An edge line `offset` (fraction of the half-width, signed) from the centerline. */
export function roadLine(samples: readonly RoadSample[], offset: number): string {
  return `M${samples
    .map((p) => {
      const h = (p.w / 2) * offset;
      return `${r2(p.x - p.ty * h)} ${r2(p.y + p.tx * h)}`;
    })
    .join("L")}`;
}

/** Center dashes that shrink with distance: one dash every `every` road-widths of travel. */
export function roadDashes(samples: readonly RoadSample[], every = 1.1): string {
  let d = "";
  let travelled = 0;
  for (let i = 1; i < samples.length; i++) {
    const a = samples[i - 1]!;
    const b = samples[i]!;
    travelled += Math.hypot(b.x - a.x, b.y - a.y);
    const gap = Math.max(3, b.w * every);
    if (travelled >= gap) {
      travelled = 0;
      const len = Math.max(1.2, b.w * 0.36);
      d += `M${r2(b.x)} ${r2(b.y)}l${r2(b.tx * len)} ${r2(b.ty * len)}`;
    }
  }
  return d;
}

/** Timber deck and rails for the stretch of road between `y0` and `y1` (a bridge over water). */
export function roadBridge(samples: readonly RoadSample[], y0: number, y1: number) {
  const span = samples.filter((p) => p.y >= y0 && p.y <= y1);
  return span.length > 1 ? span : null;
}

export const ROAD_TONES = {
  asphalt: "#8a8178",
  shoulder: "#d9c9ad",
  dash: CREAM_LIGHT,
  worn: "#a9a194",
  crack: "#6f675e",
  wood: WOOD_LIGHT,
  rail: GOLD_DARK,
} as const;
