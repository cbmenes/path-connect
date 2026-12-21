import { buildingAmbient, chimneyFlues, flueOnMap } from "@/lib/path-connect/ambient";

const PUFF =
  "M-5.2 0.6c-2.4-0.1-3-3.1-0.9-4.1c-0.3-2.7 2.7-4.1 4.6-2.5c1.3-2.5 5.2-2.2 5.8 0.7c2.5-0.1 3.7 2.7 1.8 4.1c0.6 2.1-1.7 3.3-3.3 2.2c-1.5 1.4-4.1 1.4-5.1 0c-1.1 0.6-2.5 0.3-2.9-0.4z";
const CURL = "M-2.6-1.2c0.8-1.7 3.4-1.9 4.2-0.2";

/** Five puffs evenly staggered keep one unbroken wisp; sizes vary so it reads hand-drawn. */
const PUFFS = [0.82, 1, 0.9, 1.08, 0.94];
const CYCLE_S = 5;

/**
 * Curling 1950s storybook smoke from each chimney of a fully restored
 * building. Anchored to the flue drawn in the building art, so it rises
 * straight out of the chimney. Renders nothing for any other building.
 */
export function RestoredAmbient({
  buildingId,
  jobs,
  cx,
  top,
  width,
}: {
  buildingId: string;
  jobs: number;
  cx: number;
  top: number;
  width: number;
  height: number;
}) {
  const effects = buildingAmbient(buildingId, jobs);
  if (!effects.includes("smoke")) return null;
  const left = cx - width / 2;
  return (
    <g className="pc-chimney-smoke" data-ambient="smoke" pointerEvents="none" aria-hidden="true">
      {chimneyFlues(buildingId).map((flue, f) => {
        const { x, y, scale } = flueOnMap(flue, left, top, width);
        return (
          <g
            key={f}
            className="pc-smoke-wisp"
            data-flue={`${x.toFixed(2)},${y.toFixed(2)}`}
            transform={`translate(${x} ${y}) scale(${scale})`}
          >
            {PUFFS.map((size, i) => (
              <g
                key={i}
                className="pc-smoke-puff"
                style={{ animationDelay: `${-((i + f * 0.5) * CYCLE_S) / PUFFS.length}s` }}
              >
                <g transform={`translate(0 -2.6) scale(${size})`}>
                  <path d={PUFF} fill="#f8f3ea" stroke="#d8ccb6" strokeWidth="0.7" strokeLinejoin="round" />
                  <path d={CURL} fill="none" stroke="#e2d7c4" strokeWidth="0.7" strokeLinecap="round" />
                </g>
              </g>
            ))}
          </g>
        );
      })}
    </g>
  );
}
