import { surgeDotVisible, type SurgeDiscovery } from "./streak.ts";

/**
 * Where a player can open Daily or Power Surge from, and where Back returns.
 * Campaign is the story puzzle (the old "Levels" mode).
 */
export type NavOrigin = "town" | "road" | "campaign" | "daily";

export type NavScreen = "puzzle" | "town" | "road";

export type NavMode = "levels" | "daily";

/** Surge screens. Only `play` is an active ticking run. */
export type SurgeVisitPhase = "intro" | "play" | "overtime" | "ad" | "summary" | "break";

/**
 * Rally strip and the Surge amber dot stay quiet until this many campaign
 * levels are solved. Level 3's win card is the first Surge nudge, so the dot
 * appears with it — not before.
 */
export const EARLY_QUIET_COMPLETED = 3;

export interface OriginDestination {
  screen: NavScreen;
  mode: NavMode;
}

/** The place on screen right now, before Daily or Surge covers it. */
export function captureOrigin(input: { screen: NavScreen; mode: NavMode }): NavOrigin {
  if (input.screen === "town") return "town";
  if (input.screen === "road") return "road";
  return input.mode === "daily" ? "daily" : "campaign";
}

/**
 * Header back on a puzzle. Campaign returns to Town Hub. Daily returns to
 * wherever it was opened, and Town Hub if that place was Daily itself.
 */
export function puzzleReturnTarget(input: { mode: NavMode; dailyOrigin: NavOrigin }): NavOrigin {
  if (input.mode !== "daily") return "town";
  return input.dailyOrigin === "daily" ? "town" : input.dailyOrigin;
}

/** Power Surge intro and summary return to the screen that opened Surge. */
export function surgeReturnTarget(origin: NavOrigin): NavOrigin {
  return origin;
}

export function destinationFor(origin: NavOrigin): OriginDestination {
  switch (origin) {
    case "town":
      return { screen: "town", mode: "levels" };
    case "road":
      return { screen: "road", mode: "levels" };
    case "campaign":
      return { screen: "puzzle", mode: "levels" };
    case "daily":
      return { screen: "puzzle", mode: "daily" };
  }
}

export function originBackLabel(origin: NavOrigin): string {
  switch (origin) {
    case "town":
      return "Back to Town";
    case "road":
      return "Back to Route 66";
    case "campaign":
      return "Back to Campaign";
    case "daily":
      return "Back to Daily";
  }
}

/**
 * Weekend Road Rally strip. `preview` is `?rally=1`, which forces the strip
 * even during a brand-new player's first levels.
 */
export function rallyStripVisible(input: { active: boolean; preview: boolean; completed: number }): boolean {
  if (input.preview) return true;
  return input.active && input.completed >= EARLY_QUIET_COMPLETED;
}

/** Amber Surge discovery dot. Held until Level 3 is solved, then until Surge is opened. */
export function surgeAmberDotVisible(input: {
  discovery: SurgeDiscovery;
  totalRuns: number;
  completed: number;
}): boolean {
  if (input.completed < EARLY_QUIET_COMPLETED) return false;
  return surgeDotVisible(input.discovery, input.totalRuns);
}

/** Glovebox stays available on Surge intro and summary. The ticking run hides it. */
export function gloveboxBlockedBySurge(surgeOpen: boolean, phase: SurgeVisitPhase | null): boolean {
  return surgeOpen && phase === "play";
}

/** Overtime and the ad are still this run. Intro, summary, and the break are not. */
export function surgeInRun(phase: SurgeVisitPhase | null): boolean {
  return phase === "play" || phase === "overtime" || phase === "ad";
}
