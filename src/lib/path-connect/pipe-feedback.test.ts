import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { boardCells, LEVELS } from "./levels.ts";
import { energizedNewPower, liveCells, newlyEnergizedIndices } from "./pipe-feedback.ts";

test("the source is live even before any pipe turns", () => {
  const level = LEVELS[0]!;
  const cells = boardCells(
    level,
    level.tiles.map((tile) => tile.initial),
  );
  const live = liveCells(cells, level.cols);
  const start = cells.findIndex((cell) => cell.role === "start");
  assert.ok(live.has(start));
});

test("solving the first board newly energizes tiles and fixtures", () => {
  const level = LEVELS[0]!;
  const initial = level.tiles.map((tile) => tile.initial);
  const solved = level.tiles.map((tile) => tile.solution);
  assert.equal(energizedNewPower(boardCells(level, initial), boardCells(level, solved), level.cols), true);
  const live = liveCells(boardCells(level, solved), level.cols);
  for (const [index, cell] of boardCells(level, solved).entries()) {
    if (cell.role === "end") assert.ok(live.has(index), `fixture ${index} stayed dark`);
  }
});

test("a turn that does not grow the live run is not a lock", () => {
  const level = LEVELS[0]!;
  const spins = level.tiles.map((tile) => tile.initial);
  const cells = boardCells(level, spins);
  assert.equal(energizedNewPower(cells, cells, level.cols), false);
  assert.deepEqual(newlyEnergizedIndices(cells, cells, level.cols), []);
});

test("newlyEnergizedIndices lists only tiles that just gained power", () => {
  const level = LEVELS[0]!;
  const initial = boardCells(
    level,
    level.tiles.map((tile) => tile.initial),
  );
  const solved = boardCells(
    level,
    level.tiles.map((tile) => tile.solution),
  );
  const gained = newlyEnergizedIndices(initial, solved, level.cols);
  const before = liveCells(initial, level.cols);
  const after = liveCells(solved, level.cols);
  assert.ok(gained.length > 0);
  assert.deepEqual(gained, [...gained].sort((a, b) => a - b));
  for (const index of gained) {
    assert.equal(before.has(index), false);
    assert.equal(after.has(index), true);
  }
  for (const index of after) {
    if (!before.has(index)) assert.ok(gained.includes(index));
  }
  assert.deepEqual(newlyEnergizedIndices(solved, solved, level.cols), []);
});

test("board tactile CSS bounces, sparks, and respects reduced motion", () => {
  const css = readFileSync(new URL("../../styles.css", import.meta.url), "utf8");
  assert.match(css, /@keyframes pc-tile-tap-odd/);
  assert.match(css, /scale:\s*0\.92/);
  assert.match(css, /scale:\s*1\.04/);
  assert.match(css, /@keyframes pc-lock-ring/);
  assert.match(css, /@keyframes pc-lock-spark/);
  assert.match(css, /@keyframes pc-energize-odd/);
  assert.match(css, /\.pc-lock-burst[\s\S]*pointer-events:\s*none/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.pc-tile\[data-tap\][\s\S]*animation:\s*none\s*!important/);
  assert.match(css, /\.pc-lock-burst[\s\S]*display:\s*none/);
});
