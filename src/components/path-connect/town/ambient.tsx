import { buildingAmbient } from "@/lib/path-connect/ambient";

/**
 * Soft 1950s overlays for a town-map building.
 * 0-job buildings render nothing. Partial jobs show a faint waking spark.
 * Fully restored buildings get a warm golden glow, lit windows, and chimney
 * steam where the building has a hearth. Motion is CSS transform/opacity only.
 */
export function RestoredAmbient({
  buildingId,
  jobs,
  cx,
  top,
  width,
  height,
}: {
  buildingId: string;
  jobs: number;
  cx: number;
  top: number;
  width: number;
  height: number;
}) {
  const effects = buildingAmbient(buildingId, jobs);
  if (effects.length === 0) return null;
  const glow = effects.includes("glow");
  const steam = effects.includes("steam");
  const shimmer = effects.includes("shimmer");
  const spark = effects.includes("spark");
  const left = cx - width / 2;
  return (
    <g
      className="pc-ambient"
      data-ambient={effects.join(" ")}
      pointerEvents="none"
      aria-hidden="true"
    >
      {spark && (
        <>
          <ellipse
            className="pc-ambient-spark"
            cx={cx}
            cy={top + height * 0.4}
            rx={width * 0.3}
            ry={height * 0.16}
            fill="#ffd166"
          />
          <rect
            className="pc-ambient-spark-window"
            x={left + width * 0.38}
            y={top + height * 0.44}
            width={width * 0.14}
            height={height * 0.1}
            rx="0.8"
            fill="#ffb703"
          />
        </>
      )}
      {glow && (
        <ellipse
          className="pc-ambient-glow"
          cx={cx}
          cy={top + height * 0.4}
          rx={width * 0.5}
          ry={height * 0.28}
          fill="#ffd166"
        />
      )}
      {shimmer && (
        <>
          <rect
            className="pc-ambient-shimmer"
            x={left + width * 0.2}
            y={top + height * 0.4}
            width={width * 0.16}
            height={height * 0.12}
            rx="0.8"
            fill="#ffd166"
          />
          <rect
            className="pc-ambient-shimmer pc-ambient-shimmer-late"
            x={left + width * 0.6}
            y={top + height * 0.44}
            width={width * 0.14}
            height={height * 0.11}
            rx="0.8"
            fill="#ffb703"
          />
        </>
      )}
      {steam && (
        <>
          <ellipse
            className="pc-ambient-steam"
            cx={cx - width * 0.1}
            cy={top + height * 0.02}
            rx={width * 0.07}
            ry={height * 0.07}
            fill="#f4efe6"
          />
          <ellipse
            className="pc-ambient-steam pc-ambient-steam-late"
            cx={cx + width * 0.04}
            cy={top - height * 0.02}
            rx={width * 0.058}
            ry={height * 0.06}
            fill="#efe6d6"
          />
        </>
      )}
    </g>
  );
}
