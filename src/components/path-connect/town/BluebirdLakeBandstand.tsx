import { useBuilding, wornPaint, type BuildingProps } from "./building";
import {
  BIRCH,
  BIRCH_SHADE,
  LAKE,
  LAKE_DARK,
  LAKE_LIGHT,
  PENNANT,
  PENNANT_DARK,
  PINE,
  PINE_DARK,
  PINE_LIGHT,
} from "./bluebird-lake";
import { BulbRow, Bunting, PennantFlag, PostOak, RedDirt, SERIF } from "./bluebird-lake-kit";
import { Bench, ChippedPaint, MissingShingles, Overgrowth, ScrubTuft } from "./cedar-hollow-kit";
import { LampPost } from "./kit";
import {
  AQUA,
  BRASS,
  BRICK,
  BRICK_DARK,
  BROWN,
  CHROME,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
} from "./palette";
import {
  AlarmBell,
  BuildingSvg,
  GlowSpot,
  Grime,
  Pendant,
  Shrub,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";

type Pt = [number, number];

const r2 = (n: number) => +n.toFixed(2);
const lerp = (a: Pt, b: Pt, t: number): Pt => [
  r2(a[0] + (b[0] - a[0]) * t),
  r2(a[1] + (b[1] - a[1]) * t),
];

const FRESH = {
  post: BIRCH,
  postShade: BIRCH_SHADE,
  rail: BIRCH,
  roof: PINE_DARK,
  roofSide: "#3f6240",
  roofFront: "#4f774c",
  roofLine: "#35553a",
  cap: BIRCH,
  inside: "#7b6b58",
  insideDark: "#5f5040",
  backRail: "#a39380",
  floor: WOOD,
  floorDark: WOOD_DARK,
  stone: "#b9694b",
  stoneSide: "#a35a3f",
  stoneLine: "#8a4632",
  lattice: BIRCH_SHADE,
  underFloor: "#5b4535",
  step: WOOD_LIGHT,
  stepShade: WOOD,
  board: LAKE_DARK,
  cupola: BIRCH,
  louver: LAKE_DARK,
  basin: "#cfc2ac",
  basinShade: "#b3a690",
  column: "#d8ccb6",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);
const HOLE = "#5b4535";

const APEX: Pt = [150, 74];
/** The eave corners of the three octagon faces turned toward us, left to right. */
const EAVE: Pt[] = [
  [56, 128],
  [106, 137],
  [194, 137],
  [244, 128],
];
const POSTS = [66, 115, 185, 234] as const;
const FLOOR_Y = 198;

function eaveY(x: number): number {
  for (let i = 0; i < EAVE.length - 1; i++) {
    const [x0, y0] = EAVE[i]!;
    const [x1, y1] = EAVE[i + 1]!;
    if (x >= x0 && x <= x1) return r2(y0 + ((y1 - y0) * (x - x0)) / (x1 - x0));
  }
  return EAVE[0]![1];
}

function along(points: Pt[], step: number, inset = 0): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i]!;
    const b = points[i + 1]!;
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.round((len - inset * 2) / step));
    for (let k = 0; k <= n; k++) {
      if (i > 0 && k === 0) continue;
      out.push(lerp(a, b, (inset + ((len - inset * 2) * k) / n) / len));
    }
  }
  return out;
}

const EAVE_BULBS = along(
  EAVE.map(([x, y]) => [x, y + 1.6] as Pt),
  11,
  3,
);
const RIDGE_BULBS: Pt[] = EAVE.flatMap((corner) =>
  [0.3, 0.46, 0.62, 0.78].map((t) => lerp([APEX[0], APEX[1] + 4], corner, t)),
);

/** The octagonal sandstone plinth, its lattice skirt and the front steps down to the green. */
function Plinth({ p, worn }: { p: Paint; worn?: boolean }) {
  const courses = [212, 219, 226, 233]
    .map((y, i) => {
      let d = `M60 ${y}h180`;
      for (let x = 60 + (i % 2 ? 8 : 16); x < 240; x += 16) d += `M${x} ${y - 7}v7`;
      return d;
    })
    .join("");
  return (
    <g>
      <rect x="60" y="205" width="180" height="31" fill={p.stone} />
      <rect x="60" y="205" width="53" height="31" fill={p.stoneSide} />
      <rect x="187" y="205" width="53" height="31" fill={p.stoneSide} />
      <path d={courses} stroke={p.stoneLine} strokeWidth="0.7" opacity="0.55" />
      {[
        [66, 108],
        [192, 234],
      ].map(([x0, x1]) => (
        <g key={x0}>
          <rect x={x0} y="210" width={x1! - x0!} height="21" fill={p.underFloor} />
          <path
            d={Array.from({ length: 8 }, (_, i) => {
              const x = x0! - 10 + i * 7;
              return `M${x} 210l14 21M${x + 14} 210l-14 21`;
            }).join("")}
            stroke={p.lattice}
            strokeWidth="1.3"
          />
          <rect
            x={x0}
            y="210"
            width={x1! - x0!}
            height="21"
            fill="none"
            stroke={p.stone}
            strokeWidth="2"
          />
        </g>
      ))}
      <path d="M58 198h184l-2 7H60z" fill={p.floor} />
      <path d="M58 198h184" stroke={worn ? GRAY : CREAM_LIGHT} strokeWidth="0.8" opacity="0.6" />
      <path d="M60 205h180" stroke={p.floorDark} strokeWidth="1" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={128 - i * 4}
            y={205 + i * 10.4}
            width={44 + i * 8}
            height="10.4"
            fill={i % 2 ? p.stepShade : p.step}
          />
          <path
            d={`M${128 - i * 4} ${205.6 + i * 10.4}h${44 + i * 8}`}
            stroke="white"
            strokeWidth="0.6"
            opacity={worn ? 0.15 : 0.5}
          />
        </g>
      ))}
      <path d="M126 189L119.6 226M174 189L180.4 226" stroke={p.rail} strokeWidth="1.8" />
      {[
        [126, 186, 20],
        [174, 186, 20],
        [119.6, 222, 14],
        [180.4, 222, 14],
      ].map(([x, y, h]) => (
        <g key={x}>
          <rect x={x! - 2.2} y={y} width="4.4" height={h} fill={p.post} />
          <circle cx={x} cy={y! - 1} r="2.6" fill={p.post} />
        </g>
      ))}
      {worn && (
        <>
          <path d="M70 212l10 6-4 8 9 5H66v-19z" fill={HOLE} opacity="0.8" />
          <path d="M212 214h14l-3 8 6 9h-17z" fill={HOLE} opacity="0.75" />
          <path d="M82 214l5 10M220 216l-4 9" stroke={p.lattice} strokeWidth="1.3" />
          <path d="M140 215h22l-2 6h-17z" fill={HOLE} opacity="0.7" />
          <path
            d="M150 226l4 3-2 3 4 4M100 205l3 8-2 5M200 205l-3 10"
            stroke={HOLE}
            strokeWidth="0.9"
            fill="none"
          />
          <path d="M184 196l12 28" stroke={GRAY_LIGHT} strokeWidth="1.8" />
          <rect
            x="240"
            y="226"
            width="6"
            height="10"
            fill={p.stoneSide}
            transform="rotate(18 240 236)"
          />
        </>
      )}
    </g>
  );
}

/** The open octagon: its shadowed inside, the far railing, the posts and the near railings. */
function Pavilion({ p, worn }: { p: Paint; worn?: boolean }) {
  const faces: [number, number][] = [
    [66, 115],
    [115, 128],
    [172, 185],
    [185, 234],
  ];
  return (
    <g>
      <path d="M56 128L106 137H194L244 128V198H56Z" fill={p.inside} />
      <path d="M56 128L106 137H194L244 128V146L194 152H106L56 146Z" fill={p.insideDark} />
      <path
        d={[86, 118, 150, 182, 214].map((x) => `M${x} ${eaveY(x) + 2}L150 160`).join("")}
        stroke={p.insideDark}
        strokeWidth="1.4"
        opacity="0.6"
      />
      <path d="M70 172H230M70 188H230" stroke={p.backRail} strokeWidth="1.8" />
      <path
        d={Array.from({ length: 33 }, (_, i) => `M${72 + i * 5} 173v14`).join("")}
        stroke={p.backRail}
        strokeWidth="1"
        opacity="0.8"
      />
      {faces.map(([x0, x1], f) => {
        const brokenTop = worn && f === 0;
        const brokenBottom = worn && f === 3;
        return (
          <g key={x0}>
            {brokenTop ? (
              <>
                <rect x={x0} y="174" width="18" height="2.8" fill={p.rail} />
                <rect
                  x={x0 + 26}
                  y="174"
                  width={x1 - x0 - 26}
                  height="2.8"
                  fill={p.rail}
                  transform={`rotate(16 ${x1} 175)`}
                />
              </>
            ) : (
              <rect x={x0} y="174" width={x1 - x0} height="2.8" fill={p.rail} />
            )}
            {brokenBottom ? (
              <rect x={x0} y="193" width="20" height="2.4" fill={p.rail} />
            ) : (
              <rect x={x0} y="193" width={x1 - x0} height="2.4" fill={p.rail} />
            )}
            {Array.from({ length: Math.floor((x1 - x0 - 2) / 4.4) }, (_, k) => {
              const bx = x0 + 3 + k * 4.4;
              if (worn && f === 0 && k > 3 && k < 8) return null;
              if (worn && f === 3 && (k === 6 || k === 7)) return null;
              const lean = worn && f === 3 && k === 8 ? 18 : 0;
              return (
                <g key={k} transform={lean ? `rotate(${lean} ${bx} 193)` : undefined}>
                  <rect x={bx - 0.8} y="177" width="1.6" height="16" fill={p.rail} />
                  <ellipse cx={bx} cy="185" rx="1.3" ry="1.8" fill={p.rail} />
                </g>
              );
            })}
          </g>
        );
      })}
      {POSTS.map((x) => {
        const top = eaveY(x) + 1;
        return (
          <g key={x}>
            <rect x={x - 2.8} y={top} width="5.6" height={r2(FLOOR_Y - top)} fill={p.post} />
            <path
              d={`M${x + 1.6} ${top + 4}V${FLOOR_Y - 2}`}
              stroke={BROWN}
              strokeWidth="0.8"
              opacity="0.14"
            />
            <path
              d={`M${x - 11} ${top + 1}q8 2 8.2 12h5.6q0.2-10 8.2-12z`}
              fill={p.post}
              opacity="0.95"
            />
            <rect x={x - 3.8} y={FLOOR_Y - 4} width="7.6" height="4" fill={p.postShade} />
          </g>
        );
      })}
      {worn && (
        <>
          <ChippedPaint
            spots={[
              [63.6, 154, 0.5],
              [112.6, 168, 0.5],
              [182.6, 150, 0.45],
              [231.6, 176, 0.5],
              [150, 174.6, 0.5],
            ]}
          />
          <Grime streaks="M66 150v40M115 156v36M185 156v38M234 148v44" />
          <path d="M96 174l8 9" stroke={p.rail} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

/** A face-by-face octagonal shingle roof with its scalloped valance and the louvered cupola. */
function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  const facets = [p.roofSide, p.roofFront, p.roofSide];
  let courses = "";
  for (let k = 1; k <= 9; k++) {
    const row = EAVE.map((c) => lerp(APEX, c, k / 10));
    const prev = EAVE.map((c) => lerp(APEX, c, (k - 1) / 10));
    courses += `M${row.map((pt) => pt.join(" ")).join("L")}`;
    for (let f = 0; f < 3; f++) {
      const n = 2 + k;
      for (let j = 1; j < n; j++) {
        const u = (j - (k % 2 ? 0.5 : 0)) / n;
        if (u <= 0.02 || u >= 0.98) continue;
        const a = lerp(row[f]!, row[f + 1]!, u);
        const b = lerp(prev[f]!, prev[f + 1]!, u);
        const mid = lerp(a, b, 0.55);
        courses += `M${a.join(" ")}L${mid.join(" ")}`;
      }
    }
  }
  const valance = EAVE.slice(0, -1)
    .map((a, i) => {
      const b = EAVE[i + 1]!;
      const n = i === 1 ? 8 : 5;
      let d = "";
      for (let k = 0; k < n; k++) {
        const s = lerp(a, b, k / n);
        const e = lerp(a, b, (k + 1) / n);
        d += `M${s[0]} ${s[1] + 2}Q${r2((s[0] + e[0]) / 2)} ${r2((s[1] + e[1]) / 2 + 8)} ${e[0]} ${e[1] + 2}`;
      }
      return d;
    })
    .join("");
  return (
    <g>
      {facets.map((fill, i) => (
        <path
          key={i}
          d={`M${APEX.join(" ")}L${EAVE[i]!.join(" ")}L${EAVE[i + 1]!.join(" ")}Z`}
          fill={fill}
        />
      ))}
      <path d={courses} stroke={p.roofLine} strokeWidth="0.8" opacity="0.55" fill="none" />
      <path
        d={EAVE.map((c) => `M${APEX.join(" ")}L${c.join(" ")}`).join("")}
        stroke={p.cap}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity={worn ? 0.55 : 0.95}
      />
      <path
        d={`M${EAVE.map((c) => `${c[0]} ${c[1] + 0.6}`).join("L")}`}
        stroke={p.cap}
        strokeWidth="3.4"
        fill="none"
        strokeLinejoin="round"
      />
      <path d={valance} stroke={p.cap} strokeWidth="1.5" fill="none" />
      <path
        d={`M${APEX[0] - 2} ${APEX[1] + 6}L${EAVE[1]![0] + 8} ${EAVE[1]![1] - 3}`}
        stroke={PINE_LIGHT}
        strokeWidth="1"
        opacity={worn ? 0.15 : 0.45}
      />
      <rect x="140" y="58" width="20" height="19" fill={p.cupola} />
      <rect x="136" y="56" width="28" height="3" rx="1" fill={p.cupola} />
      <rect x="138" y="75" width="24" height="3" rx="1" fill={p.cupola} />
      {[143, 152].map((x) => (
        <g key={x}>
          <rect x={x} y="61" width="5" height="12" rx="1" fill={p.louver} />
          <path
            d={`M${x} 63.4h5M${x} 65.8h5M${x} 68.2h5M${x} 70.6h5`}
            stroke={p.cupola}
            strokeWidth="0.7"
            opacity="0.8"
          />
        </g>
      ))}
      <path d="M134 57L150 43L166 57Z" fill={p.roof} />
      <path d="M134 57L150 43L166 57" stroke={p.cap} strokeWidth="1.2" fill="none" />
      <rect x="149.3" y="26" width="1.4" height="18" fill={worn ? GRAY : BRASS} />
      <circle cx="150" cy="26" r="1.8" fill={worn ? GRAY : GOLD} />
      {worn ? (
        <>
          <MissingShingles x={72} y={116} w={18} h={7} angle={10} />
          <MissingShingles x={140} y={104} w={16} h={7} />
          <MissingShingles x={200} y={112} w={14} h={6} angle={-12} />
          <MissingShingles x={124} y={124} w={10} h={5} />
          <path d="M143 61l5 12M152 61l5 12" stroke={HOLE} strokeWidth="1.2" opacity="0.7" />
          <path d="M226 130l6 10-2 4" stroke={p.cap} strokeWidth="1.5" fill="none" />
          <PennantFlag x={150.7} y={28} w={12} h={6} color={LAKE} worn />
          <path
            d="M98 120l4 6-3 5M182 112l-4 7"
            stroke={GRAY}
            strokeWidth="0.8"
            fill="none"
            opacity="0.8"
          />
        </>
      ) : (
        <PennantFlag x={150.7} y={28} w={15} h={7} color={LAKE} />
      )}
    </g>
  );
}

function SignBoard({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(5 150 145)" : undefined}>
      <rect x="122" y="138.6" width="56" height="12" rx="2" fill={p.cap} />
      <rect x="124" y="140.4" width="52" height="8.4" rx="1.4" fill={p.board} />
      <text
        x="150"
        y="146.9"
        textAnchor="middle"
        fontSize="6"
        fontWeight="800"
        letterSpacing="0.6"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        opacity={worn ? 0.7 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            BAND<tspan fillOpacity="0.16">S</tspan>TAN
            <tspan dy="1.6" rotate="14">
              D
            </tspan>
          </>
        ) : (
          "BANDSTAND"
        )}
      </text>
      {worn && (
        <ChippedPaint
          spots={[
            [125, 141, 0.4],
            [168, 145, 0.35],
          ]}
        />
      )}
    </g>
  );
}

/** A fluted concrete pedestal drinking fountain with a porcelain bowl, ground at (`x`, 244). */
function DrinkingFountain({ x, worn }: { x: number; worn?: boolean }) {
  const p = worn ? WORN : FRESH;
  return (
    <g>
      <ellipse cx={x} cy="244.6" rx="9" ry="2" fill={SHADOW} />
      <rect x={x - 6} y="240" width="12" height="4.6" rx="1" fill={p.basinShade} />
      <path d={`M${x - 4} 240l1-22h6l1 22z`} fill={p.column} />
      <path d={`M${x - 1.4} 238v-18M${x + 1.4} 238v-18`} stroke={p.basinShade} strokeWidth="0.8" />
      <path d={`M${x - 8} 214h16l-2.4 4.6h-11.2z`} fill={worn ? GRAY_LIGHT : CREAM_LIGHT} />
      <ellipse cx={x} cy="214" rx="8" ry="1.8" fill={worn ? GRAY : "#cfe3ea"} />
      <rect x={x - 1} y="211" width="2" height="3" rx="0.6" fill={worn ? GRAY : CHROME} />
      <rect x={x + 5} y="216" width="3.4" height="2" rx="0.6" fill={worn ? GRAY : BRASS} />
      {worn ? (
        <>
          <path d={`M${x - 8} 214l3 1.6 1-1.6`} fill={HOLE} />
          <path d={`M${x - 2} 220l2 5-1.6 4 2 5`} stroke={HOLE} strokeWidth="0.8" fill="none" />
          <path d={`M${x + 1} 218v6`} stroke="#a37848" strokeWidth="1.4" opacity="0.6" />
        </>
      ) : (
        <>
          <path
            d={`M${x} 211c1.4-5 4.6-6 6.4-2.6`}
            stroke={AQUA}
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx={x + 6.4} cy="210.4" r="0.8" fill={AQUA} />
          <path d={`M${x - 5} 213.4h10`} stroke="white" strokeWidth="0.6" opacity="0.7" />
        </>
      )}
    </g>
  );
}

/** The village green's two-tier fountain in its round basin, basin centered on (`x`, 232). */
function Fountain({ x, worn }: { x: number; worn?: boolean }) {
  const p = worn ? WORN : FRESH;
  return (
    <g>
      <ellipse cx={x} cy="245" rx="30" ry="4" fill={SHADOW} />
      <path d={`M${x - 28} 232v10a28 4 0 0 0 56 0v-10z`} fill={p.basinShade} />
      <ellipse cx={x} cy="232" rx="28" ry="6" fill={p.basin} />
      <ellipse cx={x} cy="232.6" rx="24.6" ry="4.6" fill={worn ? "#a49a86" : LAKE} />
      <path d={`M${x - 3} 232v-18h6v18z`} fill={p.column} />
      <path d={`M${x - 11} 212a11 3.6 0 0 0 22 0z`} fill={p.basin} />
      <ellipse cx={x} cy="212" rx="11" ry="2.4" fill={worn ? "#a49a86" : LAKE_LIGHT} />
      <rect x={x - 1.4} y="204" width="2.8" height="8" rx="1" fill={p.column} />
      <circle cx={x} cy="203.4" r="2" fill={p.column} />
      <path
        d={`M${x - 26} 238.4a28 4 0 0 0 52 0`}
        stroke="white"
        strokeWidth="0.6"
        fill="none"
        opacity={worn ? 0.15 : 0.45}
      />
      {worn ? (
        <>
          <path
            d={`M${x - 14} 233l4 2 4-1 5 2M${x + 8} 232l3 2`}
            stroke="#6e6a56"
            strokeWidth="0.8"
            fill="none"
          />
          <path
            d={`M${x + 10} 237l2 3-1 3 2 2M${x - 18} 236l-1 4 2 3`}
            stroke={HOLE}
            strokeWidth="0.9"
            fill="none"
          />
          <path d={`M${x + 18} 226.4l6 0.8-1 3.4-5.6-1z`} fill={HOLE} opacity="0.75" />
          <path d={`M${x + 7} 210.6l4 1-2 2.4z`} fill={HOLE} opacity="0.75" />
          {[
            [x - 10, 233],
            [x + 4, 234],
            [x + 14, 232],
          ].map(([lx, ly], i) => (
            <ellipse
              key={i}
              cx={lx}
              cy={ly}
              rx="2.2"
              ry="1"
              fill="#a57a4a"
              transform={`rotate(${i * 40 - 20} ${lx} ${ly})`}
            />
          ))}
          <path d={`M${x - 4} 232c-1-3 0-5 2-6`} stroke="#7d8a5a" strokeWidth="0.9" fill="none" />
        </>
      ) : (
        <>
          <path
            d={`M${x} 203c-2-6-7-6-9 2M${x} 203c2-6 7-6 9 2M${x} 203v-5`}
            stroke={AQUA}
            strokeWidth="1"
            fill="none"
            strokeLinecap="round"
            opacity="0.9"
          />
          <path
            d={`M${x - 10} 213c-2 4-3 10-3 17M${x + 10} 213c2 4 3 10 3 17M${x - 5} 214c-1 4-1 9-1 16M${x + 5} 214c1 4 1 9 1 16`}
            stroke={AQUA}
            strokeWidth="0.8"
            fill="none"
            strokeDasharray="2 1.4"
            opacity="0.85"
          />
          <path
            d={`M${x - 18} 233q3-1.4 6 0M${x + 12} 234q3-1.4 6 0M${x - 4} 235.6q3-1.4 6 0`}
            stroke="white"
            strokeWidth="0.7"
            fill="none"
            opacity="0.75"
          />
          <path d={`M${x - 20} 231.4h40`} stroke={LAKE_LIGHT} strokeWidth="0.8" opacity="0.6" />
        </>
      )}
    </g>
  );
}

/** A 1950s red Gamewell street fire-alarm box on its post, with the red lamp on top. */
function AlarmBox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="5" ry="1.4" fill={SHADOW} />
      <rect x={x - 3.4} y={y - 4} width="6.8" height="4" rx="0.6" fill={BRICK_DARK} />
      <rect x={x - 1.3} y={y - 36} width="2.6" height="32" fill={BRICK} />
      <path d={`M${x - 0.5} ${y - 34}v28`} stroke={CREAM_LIGHT} strokeWidth="0.5" opacity="0.4" />
      <path d={`M${x - 5} ${y - 35}h10l-1.4 -12h-7.2z`} fill={BRICK} />
      <rect x={x - 5.4} y={y - 36} width="10.8" height="2" rx="0.6" fill={BRICK_DARK} />
      <path d={`M${x - 3} ${y - 45}h6v7.6h-6z`} fill={GOLD} opacity="0.85" />
      <path d={`M${x - 2} ${y - 44}l4 5`} stroke={BRASS} strokeWidth="0.9" />
      <rect x={x - 2.6} y={y - 53} width="5.2" height="5" rx="2.4" fill={BRICK} />
      <circle cx={x} cy={y - 50.4} r="1.6" fill={PENNANT_DARK} />
      <path d={`M${x - 3.4} ${y - 53}h6.8l-3.4-2.4z`} fill={BRICK_DARK} />
    </g>
  );
}

function MusicStands() {
  return (
    <g>
      {[92, 112, 188, 208].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 174v-8`} stroke={BROWN} strokeWidth="0.7" />
          <path d={`M${x - 3.4} 162h6.8l-0.8 4.4h-5.2z`} fill={i % 2 ? LAKE_DARK : BROWN} />
          <rect x={x - 2.6} y="162.4" width="5.2" height="2.8" fill={CREAM_LIGHT} opacity="0.9" />
        </g>
      ))}
      <ellipse cx="150" cy="190" rx="9" ry="9" fill={BIRCH} />
      <ellipse cx="150" cy="190" rx="9" ry="9" fill="none" stroke={LAKE_DARK} strokeWidth="1.8" />
      <path d="M143 184l14 12M157 184l-14 12" stroke={GOLD} strokeWidth="0.6" opacity="0.8" />
      <ellipse cx="150" cy="190" rx="3.6" ry="3.6" fill={LAKE} opacity="0.85" />
    </g>
  );
}

/** A pleated half-round bunting fan hung on the railing, centered on (`x`, `y`). */
function BuntingFan({ x, y, w }: { x: number; y: number; w: number }) {
  const n = 7;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a0 = Math.PI * (i / n);
        const a1 = Math.PI * ((i + 1) / n);
        return (
          <path
            key={i}
            d={`M${x} ${y}L${r2(x - Math.cos(a0) * w)} ${r2(y + Math.sin(a0) * w * 0.8)}L${r2(x - Math.cos(a1) * w)} ${r2(y + Math.sin(a1) * w * 0.8)}Z`}
            fill={i % 2 ? BIRCH : LAKE}
          />
        );
      })}
      <path
        d={`M${x - w} ${y}a${w} ${w * 0.8} 0 0 0 ${w * 2} 0`}
        stroke={LAKE_DARK}
        strokeWidth="0.8"
        fill="none"
      />
      <circle cx={x} cy={y + 0.6} r="1.8" fill={GOLD} />
    </g>
  );
}

function WornGreen({
  clutter,
}: {
  clutter: ReturnType<ReturnType<typeof useBuilding>["clutter"]>;
}) {
  return (
    <g {...clutter}>
      <path d="M128 236h44l14 16h-72z" fill="#cdbfa6" />
      <path d="M134 240l6 5 7 2M160 239l-3 6 5 4" stroke={GRAY} strokeWidth="0.8" fill="none" />
      <RedDirt x={84} y={246} rx={22} ry={4} />
      <RedDirt x={214} y={250} rx={16} ry={3.4} />
      <RedDirt x={30} y={250} rx={12} ry={2.6} />
      <Bunting
        x1={56}
        y1={131}
        x2={150}
        y2={139}
        sag={6}
        count={10}
        size={5.4}
        colors={[LAKE, BIRCH]}
        torn={1}
      />
      <Bunting
        x1={194}
        y1={139}
        x2={244}
        y2={131}
        sag={8}
        count={6}
        size={5.4}
        colors={[BIRCH, LAKE]}
        torn={0.8}
      />
      <path d="M244 208v-14M246 208h-4" stroke="#8d7c66" strokeWidth="1.6" />
      <rect x="241.6" y="206" width="5" height="3" fill="#7d786e" />
      <Overgrowth x={62} y={236} h={22} />
      <Overgrowth x={238} y={236} h={26} flip />
      {(
        [
          [108, 238, 0.8],
          [120, 240, 0.6, true],
          [186, 238, 0.7],
          [16, 246, 0.8, true],
          [48, 242, 0.6],
          [258, 248, 0.7, true],
          [306, 246, 0.8],
          [276, 232, 0.5],
        ] as [number, number, number, boolean?][]
      ).map(([x, y, s, flip]) => (
        <ScrubTuft key={`${x}-${y}`} x={x} y={y} s={s} flip={flip} />
      ))}
      <path d="M148 248l6-2 2 3-6 2zM100 250l5 1-1 3-5-1z" fill={CREAM_SHADE} />
      <g transform="rotate(64 196 248)">
        <path
          d="M196 248v-10M192 238h8l-1 4h-6z"
          stroke={GRAY}
          strokeWidth="0.8"
          fill={GRAY_LIGHT}
        />
      </g>
      <path d="M92 256c4-2 10-2 13 1-4 2-10 2-13-1z" fill="#b3a690" />
    </g>
  );
}

function FreshGreen({ glow }: { glow: string }) {
  return (
    <g>
      <path d="M128 236h44l14 16h-72z" fill={CREAM_SHADE} />
      <path d="M128 236h44l14 16h-72z" fill="none" stroke={CREAM_EDGE} strokeWidth="0.8" />
      <path d="M150 238v13" stroke={CREAM_EDGE} strokeWidth="0.6" strokeDasharray="2 2" />
      <MusicStands />
      <BuntingFan x={90} y={176} w={13} />
      <BuntingFan x={210} y={176} w={13} />
      {[0, 2].map((i) => {
        const a = EAVE[i]!;
        const b = EAVE[i + 1]!;
        return (
          <Bunting
            key={i}
            x1={a[0] + 2}
            y1={a[1] + 3}
            x2={b[0] - 2}
            y2={b[1] + 3}
            sag={3}
            count={6}
            size={5}
            colors={[LAKE, BIRCH]}
          />
        );
      })}
      <Bunting
        x1={117}
        y1={153}
        x2={183}
        y2={153}
        sag={3}
        count={9}
        size={5}
        colors={[LAKE, BIRCH]}
      />
      <BulbRow points={RIDGE_BULBS} lit glow={glow} r={1.2} />
      <GlowSpot cx={150} cy={168} r={40} glow={glow} />
      <AlarmBox x={248} y={250} />
      <Shrub x={112} y={246} r={7} flowers={[LAKE, BIRCH, LAKE_LIGHT]} />
      <Shrub x={190} y={246} r={7} flowers={[BIRCH, LAKE, LAKE_LIGHT]} />
      <Shrub x={50} y={242} r={6} flowers={[PENNANT, GOLD]} />
      <Bench x={78} y={258} />
      <PostOak x={308} y={256} scale={0.56} />
      <path d="M20 252c40 6 240 6 282 0" stroke={PINE} strokeWidth="1" opacity="0.35" fill="none" />
    </g>
  );
}

/**
 * Building 12: the village-green bandstand, a white octagonal 1920s gazebo on a red sandstone
 * plinth under a pine-shingled roof and louvered cupola, with a two-tier fountain beside it and a
 * pedestal drinking fountain on the green. Restored, bulbs ring the whole octagonal roof, lake-blue
 * and birch bunting swags every eave, the fountain bubbles and the path lamps glow.
 */
export function BluebirdLakeBandstand({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <BuildingSvg name="Bluebird Lake Bandstand" ids={ids} svg={svg}>
      <Fountain x={280} worn />
      <DrinkingFountain x={26} worn />
      <Pavilion p={WORN} worn />
      <Plinth p={WORN} worn />
      <Roof p={WORN} worn />
      <SignBoard p={WORN} worn />
      <BulbRow points={EAVE_BULBS} lit={false} r={1.3} />
      <g {...until(2)}>
        <g transform="rotate(-13 100 254)">
          <LampPost x={100} y={254} lit={false} scale={0.5} />
        </g>
        <LampPost x={200} y={254} lit={false} scale={0.5} />
        <path d="M197.6 225.6l2 -3 3 2" stroke={GRAY} strokeWidth="0.8" fill="none" />
      </g>

      <g {...overlay(3)}>
        <Fountain x={280} />
        <WaterPipe d="M309 246v-8h-1" valve={[309, 242]} />
      </g>
      <g {...overlay(4)}>
        <DrinkingFountain x={26} />
      </g>
      <g {...overlay(5)}>
        <Pavilion p={FRESH} />
        <Plinth p={FRESH} />
        <SpeakerHorn x={63} y={150} dir={-1} s={0.55} />
        <SpeakerHorn x={237} y={150} s={0.55} />
      </g>
      <g {...overlay(6)}>
        <Roof p={FRESH} />
        <SignBoard p={FRESH} />
        <BulbRow points={EAVE_BULBS} lit={false} r={1.3} />
        <SpeakerHorn x={139} y={66} dir={-1} s={0.62} />
        <SoundWaves x={168} y={66} s={0.5} />
      </g>
      <g {...overlay(1)}>
        <GlowSpot cx={150} cy={160} r={30} glow={glow} />
        <Pendant x={150} y={146} len={8} lit shade={LAKE_LIGHT} />
        <BulbRow points={EAVE_BULBS} lit glow={glow} r={1.3} />
      </g>
      <g {...overlay(2)}>
        <ellipse cx="150" cy="250" rx="60" ry="6" fill={GLOW} opacity="0.25" />
        <LampPost x={100} y={254} lit scale={0.5} />
        <LampPost x={200} y={254} lit scale={0.5} />
      </g>
      <g {...overlay(7)}>
        <AlarmBell x={115} y={162} s={0.5} />
      </g>

      <WornGreen clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshGreen glow={glow} />
      </g>
    </BuildingSvg>
  );
}
