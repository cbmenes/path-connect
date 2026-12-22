import assert from "node:assert/strict";
import test from "node:test";
import { EMPTY_SURGE_DISCOVERY, markSurgeOpened } from "./streak.ts";
import {
  captureOrigin,
  destinationFor,
  originBackLabel,
  puzzleReturnTarget,
  rallyStripVisible,
  surgeAmberDotVisible,
  surgeReturnTarget,
} from "./navigation.ts";

test("opening Daily or Surge records the screen and mode it came from", () => {
  assert.equal(captureOrigin({ screen: "town", mode: "levels" }), "town");
  assert.equal(captureOrigin({ screen: "road", mode: "levels" }), "road");
  assert.equal(captureOrigin({ screen: "puzzle", mode: "levels" }), "campaign");
  assert.equal(captureOrigin({ screen: "puzzle", mode: "daily" }), "daily");
  assert.equal(captureOrigin({ screen: "town", mode: "daily" }), "town");
  assert.equal(captureOrigin({ screen: "road", mode: "daily" }), "road");
});

test("puzzle back returns campaign to Town and Daily to the screen that opened it", () => {
  assert.equal(puzzleReturnTarget({ mode: "levels", dailyOrigin: "road" }), "town");
  assert.equal(puzzleReturnTarget({ mode: "levels", dailyOrigin: "campaign" }), "town");
  assert.equal(puzzleReturnTarget({ mode: "daily", dailyOrigin: "town" }), "town");
  assert.equal(puzzleReturnTarget({ mode: "daily", dailyOrigin: "road" }), "road");
  assert.equal(puzzleReturnTarget({ mode: "daily", dailyOrigin: "campaign" }), "campaign");
  assert.equal(puzzleReturnTarget({ mode: "daily", dailyOrigin: "daily" }), "town");
});

test("Surge returns to the recorded origin, with a label for each screen", () => {
  for (const origin of ["town", "road", "campaign", "daily"] as const) {
    assert.equal(surgeReturnTarget(origin), origin);
  }
  assert.deepEqual(destinationFor("town"), { screen: "town", mode: "levels" });
  assert.deepEqual(destinationFor("road"), { screen: "road", mode: "levels" });
  assert.deepEqual(destinationFor("campaign"), { screen: "puzzle", mode: "levels" });
  assert.deepEqual(destinationFor("daily"), { screen: "puzzle", mode: "daily" });
  assert.equal(originBackLabel("town"), "Back to Town");
  assert.equal(originBackLabel("road"), "Back to Route 66");
  assert.equal(originBackLabel("campaign"), "Back to Campaign");
  assert.equal(originBackLabel("daily"), "Back to Daily");
});

test("the Rally strip and Surge amber dot wait until three campaign levels are solved", () => {
  assert.equal(rallyStripVisible({ active: true, preview: false, completed: 0 }), false);
  assert.equal(rallyStripVisible({ active: true, preview: false, completed: 2 }), false);
  assert.equal(rallyStripVisible({ active: true, preview: false, completed: 3 }), true);
  assert.equal(rallyStripVisible({ active: false, preview: false, completed: 8 }), false);

  assert.equal(
    surgeAmberDotVisible({ discovery: EMPTY_SURGE_DISCOVERY, totalRuns: 0, completed: 0 }),
    false,
  );
  assert.equal(
    surgeAmberDotVisible({ discovery: EMPTY_SURGE_DISCOVERY, totalRuns: 0, completed: 2 }),
    false,
  );
  assert.equal(
    surgeAmberDotVisible({ discovery: EMPTY_SURGE_DISCOVERY, totalRuns: 0, completed: 3 }),
    true,
  );
  assert.equal(
    surgeAmberDotVisible({
      discovery: markSurgeOpened(EMPTY_SURGE_DISCOVERY),
      totalRuns: 0,
      completed: 6,
    }),
    false,
  );
});

test("?rally=1 still forces the Rally strip before three levels are solved", () => {
  assert.equal(rallyStripVisible({ active: false, preview: true, completed: 0 }), true);
  assert.equal(rallyStripVisible({ active: false, preview: true, completed: 2 }), true);
  assert.equal(rallyStripVisible({ active: true, preview: true, completed: 1 }), true);
});
