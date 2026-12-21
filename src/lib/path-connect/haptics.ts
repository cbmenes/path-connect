/**
 * Micro-haptics for pipe turns. Native iOS/Android use Capacitor Haptics when
 * that plugin is already on the device; the website falls back to
 * `navigator.vibrate`. Missing APIs, a muted player, or a thrown bridge call
 * all become a silent no-op — never an exception.
 *
 * The native plugin is reached through Capacitor's JS bridge only. This file
 * does not import `@capacitor/haptics` and does not change `android/` or `ios/`.
 */

import { Capacitor, registerPlugin } from "@capacitor/core";

export type HapticKind = "click" | "lock" | "win";
export type HapticChannel = "skip" | "plugin" | "vibrate" | "noop";

interface HapticsPlugin {
  impact(options: { style: "LIGHT" | "MEDIUM" | "HEAVY" }): Promise<void>;
  notification(options: { type: "SUCCESS" | "WARNING" | "ERROR" }): Promise<void>;
  vibrate(options?: { duration?: number }): Promise<void>;
}

const Haptics = registerPlugin<HapticsPlugin>("Haptics");

const WEB_PATTERN: Record<HapticKind, number | number[]> = {
  click: 8,
  lock: [12, 18, 16],
  win: [16, 28, 18],
};

/** Where a pulse would go, without touching hardware. Used by tests and `pulseHaptic`. */
export function hapticChannel(opts: {
  muted: boolean;
  nativePlugin: boolean;
  vibrateAvailable: boolean;
}): HapticChannel {
  if (opts.muted) return "skip";
  if (opts.nativePlugin) return "plugin";
  if (opts.vibrateAvailable) return "vibrate";
  return "noop";
}

function nativeHapticsReady(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.isPluginAvailable("Haptics");
  } catch {
    return false;
  }
}

function vibrateAvailable(): boolean {
  try {
    return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
  } catch {
    return false;
  }
}

function webVibrate(kind: HapticKind): void {
  try {
    navigator.vibrate?.(WEB_PATTERN[kind]);
  } catch {
    // Some browsers expose vibrate and then refuse it.
  }
}

function pluginPulse(kind: HapticKind): Promise<void> {
  if (kind === "click") return Haptics.impact({ style: "LIGHT" });
  if (kind === "lock") return Haptics.impact({ style: "MEDIUM" });
  return Haptics.notification({ type: "SUCCESS" });
}

/**
 * Fire a short confirmation pulse. `muted` is the player's existing Sound
 * preference: sound off also silences haptics.
 */
export function pulseHaptic(kind: HapticKind, muted: boolean): void {
  try {
    const channel = hapticChannel({
      muted,
      nativePlugin: nativeHapticsReady(),
      vibrateAvailable: vibrateAvailable(),
    });
    if (channel === "skip" || channel === "noop") return;
    if (channel === "plugin") {
      void pluginPulse(kind).catch(() => webVibrate(kind));
      return;
    }
    webVibrate(kind);
  } catch {
    // A missing bridge must never interrupt a turn.
  }
}
