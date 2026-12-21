import { buildingAmbient } from "@/lib/path-connect/ambient";

/**
 * Soft 1950s overlays for a town-map building.
 * 0-job buildings render nothing. Partial jobs show a faint waking spark.
 * Fully restored buildings glow, steam, and shimmer. Motion is CSS transform/opacity only.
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
            fill="#ffe6a6"
          />
          <rect
            className="pc-ambient-spark-window"
            x={left + width * 0.38}
            y={top + height * 0.44}
            width={width * 0.14}
            height={height * 0.1}
            rx="0.8"
            fill="#fff4cc"
          />
        </>
      )}
      {glow && (
        <ellipse
          className="pc-ambient-glow"
          cx={cx}
          cy={top + height * 0.38}
          rx={width * 0.46}
          ry={height * 0.24}
          fill="#ffe6a6"
        />
      )}
      {shimmer && (
        <>
          <rect
            className="pc-ambient-shimmer"
            x={left + width * 0.22}
            y={top + height * 0.42}
            width={width * 0.14}
            height={height * 0.11}
            rx="0.8"
            fill="#fff4cc"
          />
          <rect
            className="pc-ambient-shimmer pc-ambient-shimmer-late"
            x={left + width * 0.62}
            y={top + height * 0.46}
            width={width * 0.12}
            height={height * 0.1}
            rx="0.8"
            fill="#ffe7b0"
          />
        </>
      )}
      {steam && (
        <>
          <ellipse
            className="pc-ambient-steam"
            cx={cx - width * 0.08}
            cy={top + height * 0.12}
            rx={width * 0.055}
            ry={height * 0.058}
            fill="#f7f1e4"
          />
          <ellipse
            className="pc-ambient-steam pc-ambient-steam-late"
            cx={cx + width * 0.06}
            cy={top + height * 0.1}
            rx={width * 0.046}
            ry={height * 0.05}
            fill="#f3ead8"
          />
        </>
      )}
    </g>
  );
}
