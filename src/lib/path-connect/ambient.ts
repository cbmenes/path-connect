/**
 * Which living-town ambient effects a building or Route 66 stop may show.
 * Dark 0-job buildings stay still. Partial jobs wake a faint spark; a full
 * restoration is richer so the town visibly comes alive as work progresses.
 */

export const JOBS_TO_RESTORE = 8;

export type AmbientEffect = "glow" | "steam" | "shimmer" | "spark";

export type TownStopState = "locked" | "current" | "finished";

const STEAM_IDS = new Set([
  "main-street-bakery",
  "corner-grocery",
  "starlight-diner",
  "corner-drugstore",
  "riverside-cafe",
  "riverton-fish-market",
  "lakeside-swimming-pool",
  "cedar-hollow-school",
]);

const GLOW_IDS = new Set([
  "starlight-diner",
  "riverside-cafe",
  "riverton-inn",
  "riverton-fish-market",
  "riverton-steamboat-landing",
  "riverton-depot",
  "trailways-bus-station",
  "starlight-motor-court",
  "starlight-drive-in",
  "khmy-radio-station",
  "starlight-beach-ballroom",
  "roller-rink",
  "starlight-beach-arcade",
  "ferris-wheel-carousel",
  "boardwalk-grandstand",
  "grand-hotel",
  "bijou-picture-palace",
  "civic-auditorium",
  "pacific-city-town-square",
  "lakeside-dance-pavilion",
  "bluebird-lake-bandstand",
  "county-fairgrounds",
  "harmony-town-hall",
  "freight-house",
]);

/** Ambient layers for one building. Empty at 0 jobs; spark while waking; full set at 8/8. */
export function buildingAmbient(buildingId: string, jobs: number): readonly AmbientEffect[] {
  if (jobs <= 0) return [];
  if (jobs < JOBS_TO_RESTORE) return ["spark"];
  const effects: AmbientEffect[] = [];
  if (GLOW_IDS.has(buildingId)) effects.push("glow");
  if (STEAM_IDS.has(buildingId)) effects.push("steam");
  effects.push("shimmer");
  return effects;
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
