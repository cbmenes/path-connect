/**
 * Interstitial breaks follow the completed campaign level, so the schedule
 * stays the same if a player replays a board or jumps ahead.
 *
 * Levels 1–4 never break. The first breaks come early, after levels 5, 8 and 11.
 * Levels 12–40 then break every third completion (13, 16, 19 … 40). From 41 on,
 * every even level breaks (42, 44, 46 …).
 */
export const EARLY_INTERSTITIAL_LEVELS: readonly number[] = [5, 8, 11];

export function interstitialAfterLevel(levelId: number): boolean {
  if (!Number.isInteger(levelId) || levelId <= 0) return false;
  if (EARLY_INTERSTITIAL_LEVELS.includes(levelId)) return true;
  if (levelId <= 10) return false;
  if (levelId <= 40) return (levelId - 10) % 3 === 0;
  return levelId % 2 === 0;
}

/** A Remove Ads purchase turns every interstitial off. */
export function shouldShowInterstitial(levelId: number, adsRemoved: boolean): boolean {
  if (adsRemoved) return false;
  return interstitialAfterLevel(levelId);
}

export type InterstitialStep = "none" | "hold" | "show";

/**
 * When a break comes due. The schedule above decides whether there is one; a building or town
 * celebration that is queued or on screen only delays it until the celebration closes.
 */
export function interstitialStep(levelId: number, adsRemoved: boolean, celebrating: boolean): InterstitialStep {
  if (!shouldShowInterstitial(levelId, adsRemoved)) return "none";
  return celebrating ? "hold" : "show";
}
