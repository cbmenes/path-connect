/** The short callout on an ordinary win: how tidy the fix was against the board's own par. */
export function winCallout(turns: number, par: number): { tone: "clean" | "solid" | "done"; text: string } {
  const safeTurns = Math.max(0, Math.floor(turns));
  const safePar = Number.isFinite(par) && par > 0 ? par : safeTurns;
  const count = `${safeTurns} ${safeTurns === 1 ? "turn" : "turns"}`;
  if (safeTurns <= safePar) return { tone: "clean", text: `Clean fix · ${count}` };
  if (safeTurns <= Math.ceil(safePar * 1.5)) return { tone: "solid", text: `Solid fix · ${count}` };
  return { tone: "done", text: `Fixed · ${count}` };
}
