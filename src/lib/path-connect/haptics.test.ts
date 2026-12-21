import assert from "node:assert/strict";
import test from "node:test";
import { hapticChannel, pulseHaptic } from "./haptics.ts";

test("mute skips every haptic channel", () => {
  assert.equal(hapticChannel({ muted: true, nativePlugin: true, vibrateAvailable: true }), "skip");
  assert.equal(hapticChannel({ muted: true, nativePlugin: false, vibrateAvailable: false }), "skip");
});

test("native plugin wins over web vibrate", () => {
  assert.equal(hapticChannel({ muted: false, nativePlugin: true, vibrateAvailable: true }), "plugin");
});

test("the website falls back to vibrate, then a silent no-op", () => {
  assert.equal(hapticChannel({ muted: false, nativePlugin: false, vibrateAvailable: true }), "vibrate");
  assert.equal(hapticChannel({ muted: false, nativePlugin: false, vibrateAvailable: false }), "noop");
});

test("pulseHaptic never throws when muted or when hardware is missing", () => {
  assert.doesNotThrow(() => pulseHaptic("click", true));
  assert.doesNotThrow(() => pulseHaptic("lock", true));
  assert.doesNotThrow(() => pulseHaptic("win", false));
  assert.doesNotThrow(() => pulseHaptic("click", false));
});
