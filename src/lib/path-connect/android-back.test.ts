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

test("back walks puzzle off the board, then town map to road map, then asks before exiting", () => {
  assert.equal(androidBackAction({ ...clear, screen: "puzzle" }), "leave-puzzle");
  assert.equal(androidBackAction({ ...clear, screen: "town" }), "to-road-map");
  assert.equal(androidBackAction({ ...clear, screen: "road" }), "confirm-exit");
});

test("back closes the Rally, streak calendar, and Daily reminder before navigating", () => {
  assert.equal(androidBackAction({ ...clear, rallyOpen: true, screen: "town" }), "close-rally");
  assert.equal(androidBackAction({ ...clear, calendarOpen: true, screen: "puzzle" }), "close-calendar");
  assert.equal(androidBackAction({ ...clear, reminderOffer: true, screen: "road" }), "close-reminder");
  assert.equal(
    androidBackAction({ ...clear, reminderOffer: true, calendarOpen: true, rallyOpen: true, screen: "puzzle" }),
    "close-reminder",
  );
  assert.equal(androidBackAction({ ...clear, calendarOpen: true, rallyOpen: true, menuOpen: true }), "close-calendar");
  assert.equal(androidBackAction({ ...clear, rallyOpen: true, menuOpen: true, screen: "town" }), "close-rally");
});

test("back from Surge returns toward its origin, and a live run ends in place", () => {
  assert.equal(androidBackAction({ ...clear, surgeOpen: true, screen: "town" }), "exit-surge");
  assert.equal(androidBackAction({ ...clear, surgeOpen: true, screen: "road" }), "exit-surge");
  assert.equal(androidBackAction({ ...clear, surgeOpen: true, screen: "puzzle" }), "exit-surge");
  assert.equal(androidBackAction({ ...clear, surgeOpen: true, surgeInRun: true, screen: "puzzle" }), "end-surge-run");
  assert.equal(
    androidBackAction({ ...clear, surgeOpen: true, rallyOpen: true, calendarOpen: true, reminderOffer: true }),
    "close-reminder",
  );
  assert.equal(androidBackAction({ ...clear, surgeOpen: true, surgeInRun: true, gloveboxOpen: true }), "close-glovebox");
});

test("back skips the intro, an arrival or a celebration first", () => {
  assert.equal(androidBackAction({ ...clear, townMoment: true, screen: "puzzle", lesson: true }), "skip-town-moment");
  assert.equal(androidBackAction({ ...clear, townMoment: true, buildingCard: true, screen: "town" }), "skip-town-moment");
  assert.equal(androidBackAction({ ...clear, townMoment: true, interstitialPlaceholder: true }), "close-interstitial");
});

test("back closes the building card and the job list back to the town map", () => {
  assert.equal(androidBackAction({ ...clear, buildingCard: true, screen: "town" }), "close-building-card");
  assert.equal(androidBackAction({ ...clear, jobList: true, buildingCard: true, screen: "town" }), "close-job-list");
  assert.equal(androidBackAction({ ...clear, menuOpen: true, jobList: true, screen: "town" }), "close-menu");
  assert.equal(androidBackAction({ ...clear, sourceTip: true, screen: "puzzle" }), "close-source-tip");
});
