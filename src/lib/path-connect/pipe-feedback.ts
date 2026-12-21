/**
 * Detects when a quarter-turn newly feeds tiles or fixtures from the source.
 * Uses the same mutual-opening rule as the board, without changing `logic.ts`.
 */

import {
  boardSpan,
  cellMask,
  DIRS,
  rowCol,
  type Cell,
} from "./logic.ts";

/** Cells the source can currently power, including the source itself. */
export function liveCells(cells: readonly Cell[], cols?: number): Set<number> {
  const live = new Set<number>();
  const start = cells.findIndex((cell) => cell.role === "start");
  if (start < 0) return live;
  const span = boardSpan(cells.length, cols);
  live.add(start);
  const queue = [start];
  while (queue.length > 0) {
    const current = queue.shift()!;
    const mask = cellMask(cells[current]!);
    const { row, col } = rowCol(current, span.cols);
    for (const dir of DIRS) {
      if ((mask & dir.bit) === 0) continue;
      const nr = row + dir.dr;
      const nc = col + dir.dc;
      if (nr < 0 || nc < 0 || nr >= span.rows || nc >= span.cols) continue;
      const next = nr * span.cols + nc;
      if (live.has(next)) continue;
      if ((cellMask(cells[next]!) & dir.opposite) === 0) continue;
      live.add(next);
      queue.push(next);
    }
  }
  return live;
}

/** Indices of tiles that just gained power on this turn, in board order. */
export function newlyEnergizedIndices(
  prevCells: readonly Cell[],
  nextCells: readonly Cell[],
  cols?: number,
): number[] {
  const previous = liveCells(prevCells, cols);
  const next = liveCells(nextCells, cols);
  const indices: number[] = [];
  for (const index of next) {
    if (!previous.has(index)) indices.push(index);
  }
  indices.sort((a, b) => a - b);
  return indices;
}

/** True when the turn newly powers at least one tile or fixture. */
export function energizedNewPower(
  before: readonly Cell[],
  after: readonly Cell[],
  cols?: number,
): boolean {
  return newlyEnergizedIndices(before, after, cols).length > 0;
}
