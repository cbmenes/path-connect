import { registerPlugin } from "@capacitor/core";
import { isAdMobApp, isAndroidApp } from "./admob.ts";

/** The app's Google Play listing. Share links to it, and Android opens it when the in-app review cannot show. */
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.cbmenes.pathconnect";

/** The automatic rating prompt comes once, after the player completes this level. */
export const REVIEW_PROMPT_LEVEL = 15;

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
): boolean {
  if (!native || prompted) return false;
  return Number.isInteger(completedLevel) && completedLevel >= REVIEW_PROMPT_LEVEL;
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

