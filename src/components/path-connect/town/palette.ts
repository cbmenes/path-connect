/** Shared colors for the Route 66 town art, matched to `surroundings.tsx`. */

import { useId } from "react";

export const SHADOW = "rgb(92 58 36 / 0.16)";

export const CREAM = "#f6efe4";
export const CREAM_LIGHT = "#fbf6ee";
export const CREAM_SHADE = "#e8dcc6";
export const CREAM_EDGE = "#d9c9ad";
export const BROWN = "#5c3a24";
export const BROWN_SOFT = "#4a3b30";
export const COPPER = "#c4793f";
export const COPPER_LIGHT = "#eab58a";
export const WOOD = "#b98a5e";
export const WOOD_DARK = "#94683f";
export const WOOD_LIGHT = "#d9b38a";
export const CORAL = "#e39a82";
export const CORAL_DARK = "#c97f68";
export const CORAL_LIGHT = "#f4c2b2";
export const SAGE = "#729760";
export const SAGE_DARK = "#5c7d4e";
export const SAGE_LIGHT = "#a3b88e";
export const LAWN = "#b7c69a";
export const LAWN_DARK = "#9fb383";

export const MAPLE = "#c0563b";
export const MAPLE_DARK = "#9e4630";
export const GOLD = "#e3bd6c";
export const GOLD_DARK = "#c69f4e";
export const PUMPKIN = "#d9773f";

export const GRAY = "#9a9488";
export const GRAY_LIGHT = "#d9d2c6";
export const GRIME = "#8f8b82";

export const GLOW = "#ffe6a6";
export const GLOW_DEEP = "#ffcf7a";
export const GLOW_SOFT = "#fff1c2";

export const WATER = "#5e9c8e";
export const WATER_SOFT = "#7fa9a3";
export const AQUA = "#a6e2e8";

export const PA = "#9dbcb6";
export const PA_DARK = "#2f6b65";

export const BRICK = "#c4473a";
export const BRICK_DARK = "#b23a2e";
export const BRASS = "#c9953f";
export const BRASS_LIGHT = "#f0cf86";

export const NEON_PINK = "#f07f9c";
export const NEON_PINK_DEEP = "#d9607f";
export const NEON_PINK_SOFT = "#ffd0dc";

export const CHROME = "#e9e6df";
export const TIRE = "#3a3530";

function channels(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mix(a: string, b: string, t: number): string {
  const from = channels(a);
  const to = channels(b);
  return `#${from
    .map((v, i) =>
      Math.round(v + (to[i]! - v) * t)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

/** Run-down paint: the same hue pulled toward the dusty grays, light colors to the light gray. */
export function weathered(hex: string, amount = 0.7): string {
  const [r, g, b] = channels(hex);
  const light = (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62;
  return mix(hex, light ? GRAY_LIGHT : GRAY, amount);
}

/** Paint that freshens from run-down (`t = 0`) to restored (`t = 1`). */
export function restoring(hex: string, t: number): string {
  return mix(weathered(hex), hex, Math.max(0, Math.min(1, t)));
}

/** `useId` output made safe for `url(#…)` references. */
export function svgId(raw: string): string {
  return `pc-town-${raw.replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

/**
 * Def-id prefix for a town map at `levels` solved. `useId()` restarts in every React root, so
 * two maps rendered by separate roots on one page (0/40 beside 40/40) would otherwise share
 * ids, and `url(#…)` resolves to the first match: the restored map would paint with the
 * run-down map's sky, ground and desaturating tint. A map's defs depend only on its town and
 * level count, so keying the prefix on both leaves any remaining clash between identical defs.
 */
export function useMapSvgId(town: string, levels: number): string {
  return svgId(`${town}-${levels}-${useId()}`);
}
