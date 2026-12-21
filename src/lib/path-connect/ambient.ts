/**
 * Which living-town ambient effects a building or Route 66 stop may show.
 * Buildings stay exactly as drawn until fully restored; then a hearth with a
 * real chimney sends up a curl of smoke from its flue. Nothing is laid over
 * the illustrations themselves.
 */

export const JOBS_TO_RESTORE = 8;

export type AmbientEffect = "smoke";

export type TownStopState = "locked" | "current" | "finished";

/** Every building's art shares this viewBox, and slots keep its aspect ratio. */
export const ART_WIDTH = 320;
export const ART_HEIGHT = 280;

/**
 * Flue tops, in the building art's 320×280 viewBox, for each slot building
 * whose restored illustration draws a chimney. Smoke rises from these points.
 */
export const CHIMNEY_FLUES: Readonly<Record<string, readonly (readonly [x: number, y: number])[]>> = {
  "henderson-cottage": [[177, 45.5]],
  "miller-house": [[177.5, 46]],
  "oak-street-house": [[105, 50]],
  "main-street-bakery": [[196, 30]],
  "riverside-cafe": [[29.5, 134]],
  "bluebird-lake-library": [
    [106, 55],
    [220, 55],
  ],
};

export function chimneyFlues(buildingId: string): readonly (readonly [number, number])[] {
  return CHIMNEY_FLUES[buildingId] ?? [];
}

/** Ambient layers for one building: chimney smoke at 8/8 where there is a chimney, otherwise none. */
export function buildingAmbient(buildingId: string, jobs: number): readonly AmbientEffect[] {
  if (jobs < JOBS_TO_RESTORE) return [];
  return chimneyFlues(buildingId).length > 0 ? ["smoke"] : [];
}

/**
 * Maps a flue from art coordinates to the town map, given where the art is
 * drawn (`left`, `top`) and at what width.
 */
export function flueOnMap(
  flue: readonly [number, number],
  left: number,
  top: number,
  width: number,
): { x: number; y: number; scale: number } {
  const scale = width / ART_WIDTH;
  return { x: left + flue[0] * scale, y: top + flue[1] * scale, scale };
}

/** Lit highway segments get a slow headlight shimmer; dormant road stays still. */
export function highwayShimmer(litFraction: number): boolean {
  return litFraction > 0;
}

/** Finished Route 66 towns breathe; locked and in-progress stops do not. */
export function townStopAmbient(state: TownStopState): boolean {
  return state === "finished";
}

/** Pacific City's skyline windows shimmer only after the city is restored. */
export function skylineAmbient(lit: boolean): boolean {
  return lit;
}
