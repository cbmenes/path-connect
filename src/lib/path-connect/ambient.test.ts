import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  buildingAmbient,
  highwayShimmer,
  skylineAmbient,
  townStopAmbient,
} from "./ambient.ts";

test("0-job buildings stay still", () => {
  assert.deepEqual(buildingAmbient("starlight-diner", 0), []);
  assert.deepEqual(buildingAmbient("henderson-cottage", 0), []);
});

test("partially restored buildings wake with a spark", () => {
  assert.deepEqual(buildingAmbient("starlight-diner", 1), ["spark"]);
  assert.deepEqual(buildingAmbient("starlight-diner", 7), ["spark"]);
  assert.deepEqual(buildingAmbient("henderson-cottage", 3), ["spark"]);
});

test("a restored diner glows, steams, and shimmers", () => {
  assert.deepEqual(buildingAmbient("starlight-diner", 8), ["glow", "steam", "shimmer"]);
});

test("a restored cottage glows, steams, and shimmers", () => {
  assert.deepEqual(buildingAmbient("henderson-cottage", 8), ["glow", "steam", "shimmer"]);
  assert.deepEqual(buildingAmbient("miller-house", 8), ["glow", "steam", "shimmer"]);
  assert.deepEqual(buildingAmbient("oak-street-house", 8), ["glow", "steam", "shimmer"]);
});

test("every restored building gets a warm glow", () => {
  for (const id of ["starlight-motor-court", "ferris-wheel-carousel", "county-museum", "henderson-cottage"]) {
    assert.ok(buildingAmbient(id, 8).includes("glow"), `${id} stayed dark`);
    assert.ok(buildingAmbient(id, 8).includes("shimmer"), `${id} had no window shimmer`);
  }
});

test("highway shimmer follows lit road, never dormant road", () => {
  assert.equal(highwayShimmer(0), false);
  assert.equal(highwayShimmer(0.4), true);
  assert.equal(highwayShimmer(1), true);
});

test("only finished Route 66 towns and a lit skyline come alive", () => {
  assert.equal(townStopAmbient("locked"), false);
  assert.equal(townStopAmbient("current"), false);
  assert.equal(townStopAmbient("finished"), true);
  assert.equal(skylineAmbient(false), false);
  assert.equal(skylineAmbient(true), true);
});

test("ambient CSS is transform/opacity only and respects reduced motion", () => {
  const css = readFileSync(new URL("../../styles.css", import.meta.url), "utf8");
  assert.match(css, /@keyframes pc-ambient-spark/);
  assert.match(css, /@keyframes pc-ambient-glow/);
  assert.match(css, /@keyframes pc-ambient-steam/);
  assert.match(css, /@keyframes pc-highway-shimmer/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.pc-ambient-glow[\s\S]*animation:\s*none\s*!important/);
  assert.match(css, /\.pc-ambient-spark[\s\S]*animation:\s*none\s*!important/);
  const steam = css.slice(css.indexOf("@keyframes pc-ambient-steam"), css.indexOf("@keyframes pc-highway-shimmer"));
  assert.match(steam, /opacity:/);
  assert.match(steam, /transform:/);
  assert.doesNotMatch(steam, /(?:^|[^-])(top|left|width|height|filter):/m);
  const spark = css.slice(css.indexOf("@keyframes pc-ambient-spark"), css.indexOf("@keyframes pc-ambient-glow"));
  assert.match(spark, /opacity:/);
  assert.doesNotMatch(spark, /(?:^|[^-])(top|left|width|height|filter):/m);
});
