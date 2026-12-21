import assert from "node:assert/strict";
import test from "node:test";
import { boardCells, LEVELS } from "./levels.ts";
import { energizedNewPower, liveCells } from "./pipe-feedback.ts";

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
});
