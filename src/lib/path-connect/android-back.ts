import { isAndroidApp } from "./admob.ts";

/** The game's main screens, from the puzzle board out to the Route 66 road map. */
export type GameScreen = "puzzle" | "town" | "road";

/**
 * Surfaces that the Android back button can close, from the topmost overlay
 * down to the screens. Back leaves the puzzle for its origin, then Town Map →
 * Route 66 Road Map, and on the road map it asks before leaving.
 */
export interface AndroidBackState {
  exitConfirm: boolean;
  removeOffer: boolean;
  interstitialPlaceholder: boolean;
  nativeAdOpen: boolean;
  hintAd: boolean;
  lesson: boolean;
  menuOpen: boolean;
  pickerOpen: boolean;
  sourceTip: boolean;
  /** The intro, a town arrival, or a building or town celebration is playing. */
  townMoment?: boolean;
  /** A building's 8-job card is open over the town map. */
  buildingCard?: boolean;
  /** The Town → Building → Job list is open. */
  jobList?: boolean;
  /** Weekend Road Rally sheet. */
  rallyOpen?: boolean;
  /** Daily streak calendar. */
  calendarOpen?: boolean;
  /** The one-time "remind me tomorrow" offer. */
  reminderOffer?: boolean;
  /** The Glovebox sheet. */
  gloveboxOpen?: boolean;
  /** Power Surge is covering the screen that opened it. */
  surgeOpen?: boolean;
  /** Surge clock, Overtime, or the Overtime ad — back ends the run instead of leaving. */
  surgeInRun?: boolean;
  /** Omitted reads as the road map, the outermost screen. */
  screen?: GameScreen;
}

export type AndroidBackAction =
  | "dismiss-exit"
  | "close-remove-ads"
  | "close-interstitial"
  | "ignore-native-ad"
  | "skip-town-moment"
  | "close-hint-ad"
  | "close-lesson"
  | "close-menu"
  | "close-picker"
  | "close-job-list"
  | "close-building-card"
  | "close-source-tip"
  | "close-rally"
  | "close-calendar"
  | "close-reminder"
  | "close-glovebox"
  | "end-surge-run"
  | "exit-surge"
  | "leave-puzzle"
  | "to-road-map"
  | "confirm-exit";

export function androidBackAction(state: AndroidBackState): AndroidBackAction {
  if (state.exitConfirm) return "dismiss-exit";
  if (state.removeOffer) return "close-remove-ads";
  if (state.reminderOffer) return "close-reminder";
  if (state.interstitialPlaceholder) return "close-interstitial";
  if (state.nativeAdOpen) return "ignore-native-ad";
  if (state.townMoment) return "skip-town-moment";
  if (state.hintAd) return "close-hint-ad";
  if (state.lesson) return "close-lesson";
  if (state.calendarOpen) return "close-calendar";
  if (state.gloveboxOpen) return "close-glovebox";
  if (state.rallyOpen) return "close-rally";
  if (state.menuOpen) return "close-menu";
  if (state.pickerOpen) return "close-picker";
  if (state.jobList) return "close-job-list";
  if (state.buildingCard) return "close-building-card";
  if (state.sourceTip) return "close-source-tip";
  if (state.surgeOpen && state.surgeInRun) return "end-surge-run";
  if (state.surgeOpen) return "exit-surge";
  if (state.screen === "puzzle") return "leave-puzzle";
  if (state.screen === "town") return "to-road-map";
  return "confirm-exit";
}

type BackHandler = () => boolean;

let gameHandler: BackHandler | null = null;

/** The game registers this while the main board is mounted. Return true if back was handled. */
export function setAndroidBackHandler(handler: BackHandler | null): void {
  gameHandler = handler;
}

export async function exitAndroidApp(): Promise<void> {
  const { App } = await import("@capacitor/app");
  await App.exitApp();
}

/**
 * Android only. Lets the game close overlays or confirm exit, and otherwise
 * goes back from a sub-page such as Privacy. Never used on iOS or the web.
 */
export async function listenAndroidBackButton(): Promise<() => void> {
  if (!isAndroidApp()) return () => {};
  const { App } = await import("@capacitor/app");
  const handle = await App.addListener("backButton", ({ canGoBack }) => {
    if (gameHandler?.()) return;
    if (canGoBack) {
      window.history.back();
      return;
    }
    const path = window.location.pathname.replace(/\/+$/, "") || "/";
    if (path !== "/") {
      window.history.back();
    }
  });
  return () => {
    void handle.remove();
  };
}
