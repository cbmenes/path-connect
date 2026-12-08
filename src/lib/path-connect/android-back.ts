import { isAndroidApp } from "./admob.ts";

/**
 * Surfaces that the Android back button can close, from the topmost overlay
 * down to the main board. The main board is the app's home screen, so back
 * there asks before leaving. There is no separate lobby.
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
}

export type AndroidBackAction =
  | "dismiss-exit"
  | "close-remove-ads"
  | "close-interstitial"
  | "ignore-native-ad"
  | "close-hint-ad"
  | "close-lesson"
  | "close-menu"
  | "close-picker"
  | "close-source-tip"
  | "confirm-exit";

export function androidBackAction(state: AndroidBackState): AndroidBackAction {
  if (state.exitConfirm) return "dismiss-exit";
  if (state.removeOffer) return "close-remove-ads";
  if (state.interstitialPlaceholder) return "close-interstitial";
  if (state.nativeAdOpen) return "ignore-native-ad";
  if (state.hintAd) return "close-hint-ad";
  if (state.lesson) return "close-lesson";
  if (state.menuOpen) return "close-menu";
  if (state.pickerOpen) return "close-picker";
  if (state.sourceTip) return "close-source-tip";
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
