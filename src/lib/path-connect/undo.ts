/**
 * Undo for the current attempt. Every turn is one quarter turn of one tile, so the stack only
 * needs the tile index: undoing spins that tile back a quarter and gives the turn back.
 * The stack lives in component state and is dropped on Restart or a new board.
 */
export type UndoStack = readonly number[];

export const EMPTY_UNDO: UndoStack = [];

export function pushTurn(stack: UndoStack, index: number): UndoStack {
  return [...stack, index];
}

export interface UndoStep {
  spins: number[];
  stack: UndoStack;
  /** The tile that turned back. */
  index: number;
}

/** Reverts the latest turn, or returns null when there is nothing to undo. */
export function undoTurn(spins: readonly number[], stack: UndoStack): UndoStep | null {
  const index = stack[stack.length - 1];
  if (index === undefined || index < 0 || index >= spins.length) return null;
  return {
    spins: spins.map((spin, i) => (i === index ? spin - 1 : spin)),
    stack: stack.slice(0, -1),
    index,
  };
}
