import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  ART_HEIGHT,
  ART_WIDTH,
  CHIMNEY_FLUES,
  buildingAmbient,
  chimneyFlues,
  flueOnMap,
  highwayShimmer,
  skylineAmbient,
  townStopAmbient,
} from "./ambient.ts";

const CHIMNEY_BUILDINGS = [
  "henderson-cottage",
  "miller-house",
  "oak-street-house",
  "main-street-bakery",
  "riverside-cafe",
  "bluebird-lake-library",
];

test("dormant and partially restored buildings stay exactly as drawn", () => {
  for (const id of [...CHIMNEY_BUILDINGS, "starlight-diner", "county-museum"]) {
    for (const jobs of [0, 1, 3, 7]) assert.deepEqual(buildingAmbient(id, jobs), [], `${id} at ${jobs}`);
  }
});

test("restored buildings with a chimney send up smoke", () => {
  for (const id of CHIMNEY_BUILDINGS) assert.deepEqual(buildingAmbient(id, 8), ["smoke"], id);
});

test("restored buildings without a chimney get no overlay at all", () => {
  for (const id of ["starlight-diner", "starlight-motor-court", "ferris-wheel-carousel", "county-museum"]) {
    assert.deepEqual(buildingAmbient(id, 8), [], id);
  }
});

test("flues sit inside the building art and map onto the slot", () => {
  for (const [id, flues] of Object.entries(CHIMNEY_FLUES)) {
    assert.ok(flues.length > 0, id);
    for (const [x, y] of flues) {
      assert.ok(x > 0 && x < ART_WIDTH && y > 0 && y < ART_HEIGHT, `${id} flue ${x},${y}`);
    }
  }
  assert.deepEqual(chimneyFlues("henderson-cottage"), [[177, 45.5]]);
  assert.equal(chimneyFlues("bluebird-lake-library").length, 2);
  assert.deepEqual(chimneyFlues("starlight-diner"), []);
  assert.deepEqual(flueOnMap([160, 140], 100, 50, 160), { x: 180, y: 120, scale: 0.5 });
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

test("the building ambient draws no generic shapes over the art", () => {
  const tsx = readFileSync(new URL("../../components/path-connect/town/ambient.tsx", import.meta.url), "utf8");
  assert.doesNotMatch(tsx, /<(ellipse|rect|circle)\b/);
  const css = readFileSync(new URL("../../styles.css", import.meta.url), "utf8");
  assert.doesNotMatch(css, /pc-ambient-(glow|shimmer|spark|steam)/);
});

test("smoke CSS is transform/opacity only and respects reduced motion", () => {
  const css = readFileSync(new URL("../../styles.css", import.meta.url), "utf8");
  const smoke = css.slice(css.indexOf("@keyframes pc-chimney-smoke"), css.indexOf("@keyframes pc-highway-shimmer"));
  assert.ok(smoke.length > 0);
  assert.match(smoke, /opacity:/);
  assert.match(smoke, /transform:/);
  assert.doesNotMatch(smoke, /(?:^|[^-])(top|left|width|height|filter):/m);
  assert.match(css, /prefers-reduced-motion:\s*reduce[\s\S]*\.pc-smoke-puff[\s\S]*animation:\s*none\s*!important/);
  assert.match(css, /@keyframes pc-highway-shimmer/);
});
