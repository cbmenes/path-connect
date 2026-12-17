import { Capacitor, registerPlugin } from "@capacitor/core";

/**
 * Google Analytics for Firebase, Android only.
 *
 * Only the Capacitor core bridge is imported here, like admob.ts, so the web
 * build never pulls in the plugin's JavaScript or the Firebase web SDK. The
 * native plugin (@capacitor-firebase/analytics) answers on Android. On the web
 * and on iOS every call here is a silent no-op. If the build has no
 * google-services.json the native call fails and the failure is swallowed.
 * Firebase logs first_open, session_start and app_open on its own.
 */
interface FirebaseAnalyticsPlugin {
  logEvent(options: { name: string; params?: Record<string, string | number | boolean> }): Promise<void>;
}

const FirebaseAnalytics = registerPlugin<FirebaseAnalyticsPlugin>("FirebaseAnalytics");

/** Level numbers that also log a named milestone event, easy to import into Google Ads as conversions. */
export const MILESTONE_LEVELS: readonly number[] = [3, 5, 10, 20];

function onAndroid(): boolean {
  try {
    return Capacitor.getPlatform() === "android";
  } catch {
    return false;
  }
}

/** Sends one event to Firebase. Never throws and never rejects. */
export function logNativeEvent(name: string, params?: Record<string, string | number | boolean>): void {
  if (!onAndroid()) return;
  try {
    FirebaseAnalytics.logEvent({ name, params }).catch(() => {});
  } catch {
    // Analytics must never affect the game.
  }
}

/** The app opened and the game mounted. Android only. */
export function logGameStart(): void {
  logNativeEvent("game_start");
}

/** Logs level_N_complete when a milestone level is finished for the first time this launch. */
const sentMilestones = new Set<number>();
export function logLevelMilestone(level: number): void {
  if (!MILESTONE_LEVELS.includes(level) || sentMilestones.has(level)) return;
  sentMilestones.add(level);
  logNativeEvent(`level_${level}_complete`, { level });
}
