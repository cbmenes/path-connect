import { registerPlugin } from "@capacitor/core";
import { isAdMobApp, isAndroidApp } from "./admob.ts";

/** The app's Google Play listing. Share links to it, and Android opens it when the in-app review cannot show. */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.cbmenes.pathconnect";

/** The iOS automatic rating prompt comes once, after the player completes this level. */
export const REVIEW_PROMPT_LEVEL = 15;

/** Android asks once, after a win that is not an ad break, from a player who is clearly enjoying the game. */
export const ANDROID_REVIEW_RETURN_LEVELS = 7;
export const ANDROID_REVIEW_ANY_LEVELS = 12;

const PLAY_DAYS_KEY = "path-connect-play-days";

const PROMPTED_KEY = "path-connect-review-prompted";

/**
 * A review flow that closes sooner than this did not show a dialog, which is how Google and Apple
 * limit how often it appears. Nobody reads and answers the dialog in under this long.
 */
const NO_DIALOG_MS = 600;

interface InAppReviewPlugin {
  requestReview(): Promise<void>;
}

/** Kept local like the AdMob bridge, so the web build never imports the plugin package. */
const InAppReview = registerPlugin<InAppReviewPlugin>("InAppReview");

/** The rating item and the automatic prompt exist only in the iOS and Android apps. */
export function isReviewAvailable(): boolean {
  return isAdMobApp();
}

export function reviewPrompted(): boolean {
  if (typeof localStorage === "undefined") return false;
  try {
    return localStorage.getItem(PROMPTED_KEY) === "1";
  } catch {
    return false;
  }
}

export function markReviewPrompted(): void {
  if (typeof localStorage === "undefined") return;
  try {
    localStorage.setItem(PROMPTED_KEY, "1");
  } catch {
    // Storage can be refused. The prompt then waits for the next launch at worst.
  }
}

/**
 * True once the player has completed REVIEW_PROMPT_LEVEL or a later level and has not been asked yet.
 * The two extra arguments exist so tests can set the state; the game passes neither.
 */
export function shouldAutoPromptReview(
  completedLevel: number,
  native: boolean = isReviewAvailable(),
  prompted: boolean = reviewPrompted(),
  android: boolean = isAndroidApp(),
): boolean {
  // Android has its own rule, shouldAutoPromptAndroidReview.
  if (android || !native || prompted) return false;
  return Number.isInteger(completedLevel) && completedLevel >= REVIEW_PROMPT_LEVEL;
}

/** Today as a local calendar date, like 2026-12-15. */
export function localDateKey(now: Date = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return now.getFullYear() + "-" + month + "-" + day;
}

export interface PlayDays {
  /** The first calendar day a puzzle was won after this record began. */
  first: string;
  /** True once a puzzle was won on a later calendar day than the first. */
  returned: boolean;
}

export function readPlayDays(): PlayDays | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const raw = localStorage.getItem(PLAY_DAYS_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlayDays>;
    if (typeof parsed.first !== "string" || !parsed.first) return null;
    return { first: parsed.first, returned: parsed.returned === true };
  } catch {
    return null;
  }
}

/**
 * Notes that the player won a puzzle today. Android only, since only Android uses it, and it
 * never throws. Returns the record so callers and tests can see it.
 */
export function recordPlayDay(
  today: string = localDateKey(),
  android: boolean = isAndroidApp(),
): PlayDays | null {
  if (!android) return null;
  const saved = readPlayDays();
  const next: PlayDays = !saved
    ? { first: today, returned: false }
    : saved.returned || saved.first === today
      ? saved
      : { first: saved.first, returned: true };
  if (next !== saved) {
    try {
      localStorage.setItem(PLAY_DAYS_KEY, JSON.stringify(next));
    } catch {
      // Storage can be refused. The prompt then just waits.
    }
  }
  return next;
}

export interface AndroidReviewState {
  /** The level that was just won. */
  completedLevel: number;
  /** How many campaign levels the player has completed so far. */
  completedCount: number;
  /** True when this win is followed by an interstitial. */
  adBreak: boolean;
  /** True when the player took a hint on this level. */
  hintUsed: boolean;
  /** True when the player has won on a second or later calendar day. */
  returned: boolean;
  prompted: boolean;
  android: boolean;
}

/**
 * Android's automatic rating prompt. Never on a win that has an ad break, never after a hint on
 * that level, and only once. Then either 12 or more levels completed, or 7 or more completed
 * with a return visit on another calendar day.
 */
export function shouldAutoPromptAndroidReview(state: AndroidReviewState): boolean {
  if (!state.android || state.prompted || state.adBreak || state.hintUsed) return false;
  if (!Number.isInteger(state.completedLevel) || !Number.isInteger(state.completedCount)) return false;
  if (state.completedCount >= ANDROID_REVIEW_ANY_LEVELS) return true;
  return state.completedCount >= ANDROID_REVIEW_RETURN_LEVELS && state.returned;
}

export interface ReviewMoment {
  /** The win screen, or the town screens it leads to, is still up for the won level. */
  won: boolean;
  campaign: boolean;
  lesson: boolean;
  /** A building or town celebration is queued or on screen. */
  celebrating: boolean;
  /** An ad, the menu or another panel is open. */
  busy: boolean;
}

export type ReviewStep = "drop" | "wait" | "retry" | "prompt";

/**
 * Whether a queued rating prompt can fire now. A celebration makes it `wait` until the
 * celebration closes without using up a retry; an open panel makes it `retry` shortly.
 */
export function reviewPromptStep(moment: ReviewMoment): ReviewStep {
  if (!moment.campaign || moment.lesson) return "drop";
  if (moment.celebrating) return "wait";
  if (!moment.won) return "drop";
  return moment.busy ? "retry" : "prompt";
}

/** Opens the Play listing in the browser or the Play app. */
export function openPlayListing(): void {
  window.open(PLAY_STORE_URL, "_system");
}

/**
 * Asks the store's own review sheet to open. The store decides whether to show it, and does
 * not say whether it did. Resolves true if the sheet may have been shown.
 */
export async function requestReview(): Promise<boolean> {
  if (!isReviewAvailable()) return false;
  const started = Date.now();
  try {
    await InAppReview.requestReview();
  } catch {
    return false;
  }
  return Date.now() - started >= NO_DIALOG_MS;
}

/**
 * The menu's Rate item. Android falls back to the Play listing when the review sheet did not show
 * (Google limits it, and it needs an install from Play). iOS has no listing link in the app, so it
 * uses the review sheet only.
 */
export async function rateApp(): Promise<void> {
  const shown = await requestReview();
  if (!shown && isAndroidApp()) openPlayListing();
}

