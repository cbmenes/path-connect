import { Capacitor, registerPlugin } from "@capacitor/core";

/**
 * Hides the launch splash once the game has painted. Shared by Android and iOS.
 * Kept local like the AdMob bridge, so the web build never imports the plugin package.
 * The website has no splash, so every call here does nothing outside the native app.
 */
interface SplashScreenPlugin {
  hide(options?: { fadeOutDuration?: number }): Promise<void>;
}

declare global {
  interface Window {
    /** Added by MainActivity.java. It removes the splash art the activity draws over the page. */
    PathConnectSplash?: { hide(): void };
    /** WebKit's script bridge. On iOS, PathConnectViewController registers the "pcSplash" handler. */
    webkit?: { messageHandlers?: { pcSplash?: { postMessage(message: string): void } } };
  }
}

const SplashScreen = registerPlugin<SplashScreenPlugin>("SplashScreen");

/** Longest the splash may stay if the game never reports it is ready. */
export const SPLASH_SAFETY_MS = 5000;

let hidden = false;

function isNative(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

/** Safe to call any number of times. Only the first call does anything. */
export function hideSplash(): void {
  if (hidden || !isNative()) return;
  hidden = true;
  try {
    window.PathConnectSplash?.hide();
  } catch {
    // The activity's own timer removes it.
  }
  try {
    // iOS: removes the launch art the view controller draws over the page. Android has no window.webkit.
    window.webkit?.messageHandlers?.pcSplash?.postMessage("hide");
  } catch {
    // The view controller's own timer removes it.
  }
  SplashScreen.hide({ fadeOutDuration: 250 }).catch(() => {});
}

/** Hides the splash after `ms` even if the game never asks. Returns a function that cancels it. */
export function armSplashWatchdog(ms: number = SPLASH_SAFETY_MS): () => void {
  if (!isNative()) return () => {};
  const id = window.setTimeout(hideSplash, ms);
  return () => window.clearTimeout(id);
}

/** Hides the splash after the next two frames, which is when the first board has been drawn. */
export function hideSplashAfterPaint(): void {
  if (!isNative()) return;
  window.requestAnimationFrame(() => window.requestAnimationFrame(hideSplash));
}

