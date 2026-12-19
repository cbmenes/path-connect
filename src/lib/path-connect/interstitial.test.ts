import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { interstitialAds } from "./interstitial-ad.ts";
import { createCelebrationHold } from "./celebration-hold.ts";
import { interstitialAfterLevel, interstitialStep, shouldShowInterstitial } from "./interstitial.ts";
import { readAdsRemoved, writeAdsRemoved } from "./remove-ads.ts";

describe("interstitial schedule", () => {
  it("stays quiet through level 4 and breaks after 5, 8 and 11", () => {
    const shown: number[] = [];
    for (let level = 1; level <= 12; level++) {
      if (interstitialAfterLevel(level)) shown.push(level);
    }
    assert.deepEqual(shown, [5, 8, 11]);
  });

  it("breaks every third completion from 13 through 40", () => {
    const shown: number[] = [];
    for (let level = 12; level <= 40; level++) {
      if (interstitialAfterLevel(level)) shown.push(level);
    }
    assert.deepEqual(shown, [13, 16, 19, 22, 25, 28, 31, 34, 37, 40]);
  });

  it("breaks every second completion from 41 on", () => {
    const shown: number[] = [];
    for (let level = 41; level <= 50; level++) {
      if (interstitialAfterLevel(level)) shown.push(level);
    }
    assert.deepEqual(shown, [42, 44, 46, 48, 50]);
    assert.equal(interstitialAfterLevel(41), false);
    assert.equal(interstitialAfterLevel(250), true);
    assert.equal(interstitialAfterLevel(249), false);
  });

  it("holds a due break while a celebration plays, without moving the schedule", () => {
    for (let level = 1; level <= 320; level++) {
      const due = interstitialAfterLevel(level);
      assert.equal(interstitialStep(level, false, false), due ? "show" : "none", `level ${level}`);
      assert.equal(interstitialStep(level, false, true), due ? "hold" : "none", `level ${level}`);
      assert.equal(interstitialStep(level, true, true), "none");
    }
    assert.equal(interstitialStep(8, false, true), "hold");
    assert.equal(interstitialStep(40, false, true), "hold");
  });

  it("shows the held break only after the celebration ends", () => {
    const hold = createCelebrationHold();
    const shown: number[] = [];
    hold.begin();
    hold.whenClear(() => shown.push(40));
    assert.equal(hold.active, true);
    assert.equal(shown.length, 0);
    hold.end();
    assert.deepEqual(shown, [40]);
    hold.whenClear(() => shown.push(42));
    assert.deepEqual(shown, [40, 42]);
    hold.end();
    assert.deepEqual(shown, [40, 42]);
  });

  it("drops a held break when the player leaves for a new board", () => {
    const hold = createCelebrationHold();
    const shown: number[] = [];
    hold.begin();
    hold.whenClear(() => shown.push(8));
    hold.clear();
    hold.end();
    assert.deepEqual(shown, []);
  });

  it("skips the break after Remove Ads", () => {
    assert.equal(shouldShowInterstitial(13, false), true);
    assert.equal(shouldShowInterstitial(13, true), false);
    assert.equal(shouldShowInterstitial(42, true), false);
    assert.equal(shouldShowInterstitial(12, false), false);
  });
});

describe("remove ads purchase", () => {
  afterEach(() => {
    delete (globalThis as { localStorage?: unknown }).localStorage;
  });

  it("starts unsold and stays sold after a restart", () => {
    assert.equal(readAdsRemoved(), false);
    const data = new Map<string, string>();
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => void data.set(key, value),
    };
    assert.equal(readAdsRemoved(), false);
    writeAdsRemoved();
    writeAdsRemoved();
    assert.equal(readAdsRemoved(), true);
    assert.equal(data.get("path-connect-remove-ads"), "1");
  });

  it("treats damaged storage as unsold", () => {
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    assert.equal(readAdsRemoved(), false);
    assert.doesNotThrow(() => writeAdsRemoved());
  });
});

describe("interstitial placeholder", () => {
  it("logs the completed level", () => {
    const lines: unknown[][] = [];
    const original = console.info;
    console.info = (...args: unknown[]) => {
      lines.push(args);
    };
    try {
      interstitialAds.show(16);
    } finally {
      console.info = original;
    }
    assert.equal(interstitialAds.placeholder, true);
    assert.match(String(lines[0]?.[0]), /after level 16/);
  });
});
