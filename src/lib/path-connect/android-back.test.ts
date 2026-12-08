import assert from "node:assert/strict";
import test from "node:test";
import { androidBackAction, type AndroidBackState } from "./android-back.ts";

const clear: AndroidBackState = {
  exitConfirm: false,
  removeOffer: false,
  interstitialPlaceholder: false,
  nativeAdOpen: false,
  hintAd: false,
  lesson: false,
  menuOpen: false,
  pickerOpen: false,
  sourceTip: false,
};

test("back on the main board asks before exiting", () => {
  assert.equal(androidBackAction(clear), "confirm-exit");
});

test("back dismisses the exit confirm instead of leaving", () => {
  assert.equal(androidBackAction({ ...clear, exitConfirm: true }), "dismiss-exit");
});

test("back closes the topmost overlay before asking to exit", () => {
  assert.equal(androidBackAction({ ...clear, removeOffer: true, menuOpen: true }), "close-remove-ads");
  assert.equal(androidBackAction({ ...clear, interstitialPlaceholder: true }), "close-interstitial");
  assert.equal(androidBackAction({ ...clear, hintAd: true }), "close-hint-ad");
  assert.equal(androidBackAction({ ...clear, lesson: true, pickerOpen: true }), "close-lesson");
  assert.equal(androidBackAction({ ...clear, menuOpen: true, pickerOpen: true }), "close-menu");
  assert.equal(androidBackAction({ ...clear, pickerOpen: true, sourceTip: true }), "close-picker");
  assert.equal(androidBackAction({ ...clear, sourceTip: true }), "close-source-tip");
});

test("back does not exit or skip a native interstitial", () => {
  assert.equal(androidBackAction({ ...clear, nativeAdOpen: true }), "ignore-native-ad");
});
