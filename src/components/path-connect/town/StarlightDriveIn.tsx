import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { ChippedPaint, CrackedPane } from "./cedar-hollow-kit";
import {
  AQUA,
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  WATER,
} from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  HeatDetector,
  Intercom,
  Pendant,
  PullStation,
  Sash,
  Sink,
  SoundWaves,
  WaterPipe,
} from "./parts";
import {
  CABIN_YELLOW,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  DUSK_PINK,
  MESA,
  MESA_DARK,
  MESA_LIGHT,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";
import {
  CarRear,
  DeadNeon,
  DesertBuildingSvg,
  DesertGrass,
  FinnedSedan,
  NEON_ROSE,
  NeonStar,
  PricklyPear,
  SANS,
  Sagebrush,
  SandDrift,
  Starburst,
  Tumbleweed,
} from "./sagebrush-flats-kit";

const FRESH = {
  screen: "#f7f1e6",
  screenShade: "#e9dfcd",
  frame: DESERT_TURQUOISE,
  frameDark: DESERT_TURQUOISE_DARK,
  frameLight: DESERT_TURQUOISE_LIGHT,
  timber: "#9a7a5a",
  timberDark: "#7a5e44",
  stucco: STUCCO,
  stuccoShade: STUCCO_SHADE,
  slab: MESA,
  slabDark: MESA_DARK,
  slabLight: MESA_LIGHT,
  header: MESA,
  headerRim: CREAM_LIGHT,
  board: "#fbf4e6",
  boardRim: DESERT_TURQUOISE_DARK,
  post: "#d4d6d4",
  postDark: "#a9adab",
  door: DESERT_TURQUOISE_DARK,
  booth: CABIN_YELLOW,
  ramp: "#cdbb98",
  rampLine: "#b9a27c",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";
const LETTER = "#2f2a26";

const G = 236;
const SCREEN = { x: 140, y: 52, w: 172, h: 96 };
const PANELS = 6;
const PANEL_W = SCREEN.w / PANELS;
const LEGS = [150, 192, 234, 276, 304] as const;
const LEG_FOOT = 222;
const SNACK = { x: 98, r: 202, top: 196 };
const SERVE = [
  { x: 104, y: 206, w: 20, h: 16 },
  { x: 128, y: 206, w: 20, h: 16 },
] as const;
const SNACK_DOOR = { x: 154, y: 204, w: 12 };
const REST = { x: 186, y: 206, w: 11 };
const REST_WIN = { x: 172, y: 206, w: 8, h: 6 };
const BOOTH = { x: 124, y: 172, w: 34, h: 18 };
const SPEAKERS = [116, 176, 236, 296] as const;
const SPEAKER_Y = 258;
const LOT_LAMPS = [92, 314] as const;

/** Ghost the letter at `ghost` when worn; otherwise the plain word. */
function Worded({ text, ghost, worn }: { text: string; ghost: number; worn?: boolean }) {
  if (!worn) return <>{text}</>;
  return (
    <>
      {text.slice(0, ghost)}
      <tspan fillOpacity="0.14">{text[ghost]}</tspan>
      {text.slice(ghost + 1)}
    </>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Screen tower
 * -------------------------------------------------------------------------------------------*/

/** The timber truss legs and raking braces that hold the screen up against the desert wind. */
function Trusses({ p, worn }: { p: Paint; worn?: boolean }) {
  const top = SCREEN.y + SCREEN.h;
  return (
    <g>
      {LEGS.map((lx, i) => (
        <g key={lx} transform={worn && i === 3 ? `rotate(-5 ${lx} ${LEG_FOOT})` : undefined}>
          <rect x={lx - 2} y={top} width="4" height={LEG_FOOT - top} fill={p.timber} />
          <rect x={lx - 2} y={top} width="1.4" height={LEG_FOOT - top} fill="white" opacity="0.2" />
        </g>
      ))}
      <path
        d={LEGS.slice(1)
          .map(
            (lx, i) =>
              `M${LEGS[i]} ${LEG_FOOT - 4}L${lx} ${top + 6}M${LEGS[i]} ${top + 6}L${lx} ${LEG_FOOT - 4}`,
          )
          .join("")}
        stroke={p.timberDark}
        strokeWidth="1.4"
        opacity={worn ? 0.55 : 0.85}
        strokeDasharray={worn ? "26 6 40 12" : undefined}
      />
      <path
        d={`M${LEGS[0] - 4} ${top + 30}H${LEGS[4] + 4}`}
        stroke={p.timberDark}
        strokeWidth="1.6"
      />
      <path
        d={`M${LEGS[0] - 6} ${LEG_FOOT}H${LEGS[4] + 6}`}
        stroke={p.timberDark}
        strokeWidth="2"
        opacity="0.5"
      />
    </g>
  );
}

/** The flying-saucer feature on the lit screen: dusk sky, mesas, a saucer and its beam. */
function Feature() {
  const { x, y, w, h } = SCREEN;
  return (
    <g>
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} fill="#f5d9b8" />
      <rect x={x + 4} y={y + 4} width={w - 8} height={(h - 8) * 0.55} fill="#e9c7c4" />
      <circle cx={x + 128} cy={y + 52} r="14" fill="#fbe7b6" />
      <path
        d={`M${x + 4} ${y + h - 4}V${y + 66}H${x + 26}L${x + 30} ${y + 58}H${x + 58}L${x + 62} ${y + 66}H${x + 84}L${x + 90} ${y + 74}H${x + 118}L${x + 122} ${y + 62}H${x + 150}L${x + 156} ${y + 70}H${x + w - 4}V${y + h - 4}Z`}
        fill={DUSK_PINK}
        opacity="0.85"
      />
      <path
        d={`M${x + 4} ${y + h - 4}V${y + 80}H${x + w - 4}V${y + h - 4}Z`}
        fill={MESA_LIGHT}
        opacity="0.7"
      />
      <path
        d={`M${x + 70} ${y + 44}L${x + 60} ${y + 78}H${x + 96}L${x + 86} ${y + 44}Z`}
        fill={GLOW_SOFT}
        opacity="0.75"
      />
      <ellipse cx={x + 78} cy={y + 40} rx="20" ry="5" fill="#8f9ba0" />
      <ellipse cx={x + 78} cy={y + 38.4} rx="20" ry="2.6" fill="#c4cdd0" />
      <path d={`M${x + 68} ${y + 37}a10 7 0 0 1 20 0z`} fill={DESERT_TURQUOISE_LIGHT} />
      <path
        d={`M${x + 71} ${y + 35}a6 4 0 0 1 6 -3`}
        stroke="white"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />
      {[x + 64, x + 72, x + 80, x + 88].map((lx) => (
        <circle key={lx} cx={lx} cy={y + 41.6} r="1.1" fill={CABIN_YELLOW} />
      ))}
      {[
        [x + 20, y + 16],
        [x + 44, y + 24],
        [x + 110, y + 14],
        [x + 152, y + 22],
        [x + 34, y + 36],
      ].map(([sx, sy]) => (
        <circle key={`${sx}-${sy}`} cx={sx} cy={sy} r="0.9" fill="white" opacity="0.8" />
      ))}
      <rect x={x + 4} y={y + 4} width={w - 8} height={h - 8} fill={GLOW_SOFT} opacity="0.25" />
    </g>
  );
}

/** The screen face: six painted panels in a turquoise frame with a cream cap. */
function Screen({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, y, w, h } = SCREEN;
  return (
    <g>
      <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx="1.4" fill={p.frame} />
      <rect x={x - 6} y={y - 9} width={w + 12} height="6" rx="1.4" fill={p.headerRim} />
      <path
        d={`M${x - 4} ${y - 3}H${x + w + 4}`}
        stroke={p.frameLight}
        strokeWidth="0.9"
        opacity={worn ? 0.25 : 0.7}
      />
      <path d={`M${x - 4} ${y + h + 4}H${x + w + 4}`} stroke={p.frameDark} strokeWidth="1.6" />
      <rect x={x} y={y} width={w} height={h} fill={p.screen} />
      <path
        d={Array.from(
          { length: PANELS - 1 },
          (_, i) => `M${r2(x + (i + 1) * PANEL_W)} ${y}v${h}`,
        ).join("")}
        stroke={p.screenShade}
        strokeWidth="0.8"
      />
      <rect x={x} y={y + h - 10} width={w} height="10" fill={p.screenShade} opacity="0.5" />
      {worn && (
        <>
          <g>
            <rect x={r2(x + PANEL_W)} y={y + 18} width={r2(PANEL_W)} height="52" fill="#6f5d4a" />
            <path
              d={`M${r2(x + PANEL_W)} ${y + 22}l${r2(PANEL_W)} 44M${r2(x + PANEL_W * 2)} ${y + 22}l${-r2(PANEL_W)} 44M${r2(x + PANEL_W)} ${y + 44}h${r2(PANEL_W)}`}
              stroke={p.timber}
              strokeWidth="1.4"
            />
          </g>
          <g transform={`rotate(14 ${r2(x + PANEL_W)} ${y + 18})`}>
            <rect
              x={r2(x + PANEL_W)}
              y={y + 18}
              width={r2(PANEL_W - 2)}
              height="30"
              fill={p.screenShade}
            />
            <path
              d={`M${r2(x + PANEL_W + 4)} ${y + 22}v22`}
              stroke={GRAY_LIGHT}
              strokeWidth="0.6"
            />
          </g>
          <path
            d={`M${r2(x + PANEL_W * 4)} ${y + h}V${y + 54}l6 -6 4 8 5 -4 v${h - 50}Z`}
            fill="#6f5d4a"
            opacity="0.85"
          />
          <path
            d={`M${x + 20} ${y}v${h}M${x + 92} ${y}v60M${x + 112} ${y}v${h}M${x + 160} ${y}v70`}
            stroke="#b5aa98"
            strokeWidth="3"
            opacity="0.35"
          />
          <path
            d={`M${x + 50} ${y + 30}l8 10-4 6 6 8M${x + 136} ${y + 20}l-6 8 5 6`}
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.5"
          />
          <path d={`M${x + 126} ${y - 9}h16v6h-16z`} fill="#8a5a3a" opacity="0.45" />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Marquee
 * -------------------------------------------------------------------------------------------*/

const HEADER_D = "M6 70L98 58L98 82L6 92Z";
const LBOARD = { x: 10, y: 96, w: 84, h: 30 };
const MARQUEE_BULBS = [
  ...Array.from({ length: 13 }, (_, i) => [r2(LBOARD.x + 2 + i * 6.66), LBOARD.y + 1.8] as const),
  ...Array.from(
    { length: 13 },
    (_, i) => [r2(LBOARD.x + 2 + i * 6.66), LBOARD.y + LBOARD.h - 1.8] as const,
  ),
];

function Marquee({
  p,
  worn,
  lit,
  neon,
  glow,
}: {
  p: Paint;
  worn?: boolean;
  lit?: boolean;
  neon?: string;
  glow?: string;
}) {
  const header = {
    x: 52.6,
    y: 81,
    textAnchor: "middle" as const,
    fontSize: 13.6,
    fontWeight: 800,
    letterSpacing: 1.4,
    fontFamily: SANS,
  };
  return (
    <g>
      {[24, 80].map((px) => (
        <g key={px}>
          <rect x={px - 2.6} y="80" width="5.2" height={G - 80} fill={p.post} />
          <rect
            x={px - 2.6}
            y="80"
            width="1.6"
            height={G - 80}
            fill="white"
            opacity={worn ? 0.15 : 0.45}
          />
        </g>
      ))}
      {worn && <path d="M23 150v24M80 180v20" stroke="#8a5a3a" strokeWidth="1.4" opacity="0.5" />}
      <g transform={worn ? "rotate(4 52 92)" : undefined}>
        {lit && glow && <GlowSpot cx={52} cy={88} r={64} glow={glow} />}
        <path d={HEADER_D} fill={p.headerRim} />
        <path d="M9.4 72.6L94.6 61.6V79.6L9.4 89Z" fill={p.header} />
        <g transform="rotate(-7 52 76)">
          {lit ? (
            <g>
              {neon && (
                <text
                  {...header}
                  fill={NEON_ROSE.tube}
                  stroke={NEON_ROSE.tube}
                  strokeWidth="3"
                  filter={`url(#${neon})`}
                >
                  STARLIGHT
                </text>
              )}
              <text {...header} fill="none" stroke={NEON_ROSE.tube} strokeWidth="1.8">
                STARLIGHT
              </text>
              <text {...header} fill="none" stroke={NEON_ROSE.core} strokeWidth="0.6">
                STARLIGHT
              </text>
            </g>
          ) : worn ? (
            <DeadNeon
              x={header.x}
              y={header.y}
              text="STARLIGHT"
              size={13.6}
              ghost={2}
              spacing={1.4}
            />
          ) : (
            <text {...header} fill="none" stroke={GRAY_LIGHT} strokeWidth="1.2" opacity="0.85">
              STARLIGHT
            </text>
          )}
        </g>
      </g>
      <path d="M92 60V44" stroke={p.postDark} strokeWidth="1.4" />
      <Starburst x={92} y={worn ? 46 : 40} r={9} color={worn ? GRAY : p.frame} lit={lit} />
      <NeonStar
        x={12}
        y={worn ? 66 : 60}
        r={6}
        lit={lit}
        neon={neon}
        tube={NEON_ROSE.tube}
        core={NEON_ROSE.core}
        broken={worn}
      />

      <g transform={worn ? "rotate(-2 52 126)" : undefined}>
        <rect
          x={LBOARD.x - 2}
          y={LBOARD.y - 2}
          width={LBOARD.w + 4}
          height={LBOARD.h + 4}
          rx="1.6"
          fill={p.boardRim}
        />
        <rect x={LBOARD.x} y={LBOARD.y} width={LBOARD.w} height={LBOARD.h} rx="1" fill={p.board} />
        {lit && (
          <rect
            x={LBOARD.x}
            y={LBOARD.y}
            width={LBOARD.w}
            height={LBOARD.h}
            fill={GLOW_SOFT}
            opacity="0.55"
          />
        )}
        <text
          x="52.3"
          y={LBOARD.y + 11.6}
          textAnchor="middle"
          fontSize="6"
          fontWeight="800"
          letterSpacing="0.6"
          fontFamily={SANS}
          fill={worn ? GRAY : MESA}
        >
          <Worded text="DRIVE-IN THEATRE" ghost={12} worn={worn} />
        </text>
        <text
          x="52.2"
          y={LBOARD.y + 22.4}
          textAnchor="middle"
          fontSize={worn ? 8 : 6.2}
          fontWeight="800"
          letterSpacing={worn ? 2.4 : 0.4}
          fontFamily={SANS}
          fill={worn ? "#6a645c" : LETTER}
          transform={worn ? `rotate(3 52 ${LBOARD.y + 20})` : undefined}
        >
          {worn ? (
            <>
              CL<tspan fillOpacity="0.12">O</tspan>SED
            </>
          ) : (
            "TONIGHT · 2 FEATURES"
          )}
        </text>
        {MARQUEE_BULBS.map(([bx, by], i) =>
          worn && i % 3 === 1 ? (
            <circle key={`${bx}-${by}`} cx={bx} cy={by} r="0.5" fill={HOLE} opacity="0.6" />
          ) : (
            <circle
              key={`${bx}-${by}`}
              cx={bx}
              cy={by}
              r="0.9"
              fill={lit ? GLOW_SOFT : worn ? DIM : GRAY_LIGHT}
            />
          ),
        )}
      </g>
    </g>
  );
}

/** The little ticket booth between the marquee posts. */
function TicketBooth({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="34" y="206" width="36" height={G - 206} fill={p.booth} />
      <rect x="34" y="206" width="4" height={G - 206} fill={BROWN} opacity="0.08" />
      <path d="M29 206L75 200V204L29 210Z" fill={p.slab} />
      <path d="M29 210L75 204" stroke={p.slabDark} strokeWidth="1" />
      <Sash
        x={40}
        y={212}
        w={24}
        h={11}
        frame={p.frameDark}
        state={worn ? "grime" : "clean"}
        muntins="vertical"
      />
      <rect x="38" y="226" width="28" height="3" rx="0.8" fill={p.stuccoShade} />
      <text
        x="52.2"
        y="233.6"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.5"
        fontFamily={SANS}
        fill={p.frameDark}
        opacity={worn ? 0.5 : 1}
      >
        <Worded text="TICKETS" ghost={3} worn={worn} />
      </text>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Concession and projection building
 * -------------------------------------------------------------------------------------------*/

/** The snack bar counter seen through a service window: popcorn machine, hot dogs, sodas. */
function SnackCounter({ i, lit }: { i: number; lit?: boolean }) {
  const { x, y, w, h } = SERVE[i]!;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={lit ? "#f6e3c3" : "#dacdb8"} />
      <rect x={x} y={y + h - 4} width={w} height="4" fill={lit ? MESA : "#a6948a"} />
      {i === 0 ? (
        <g>
          <rect
            x={x + 3}
            y={y + 3}
            width="9"
            height="9"
            rx="0.6"
            fill={lit ? "#fff6d8" : GRAY_LIGHT}
            stroke={lit ? MESA : GRAY}
            strokeWidth="0.7"
          />
          <circle cx={x + 6} cy={y + 9} r="1" fill={CABIN_YELLOW} />
          <circle cx={x + 8.4} cy={y + 8.4} r="1" fill={CABIN_YELLOW} />
          <circle cx={x + 7} cy={y + 6.6} r="1" fill={CABIN_YELLOW} />
          <rect x={x + 14} y={y + 7} width="4" height="5" rx="0.6" fill={lit ? CHROME : GRAY} />
        </g>
      ) : (
        <g>
          <rect
            x={x + 2}
            y={y + 2}
            width="10"
            height="6"
            rx="0.6"
            fill={lit ? "#3f4a44" : "#6f6a62"}
          />
          <path
            d={`M${x + 3.4} ${y + 4}h7M${x + 3.4} ${y + 6}h5`}
            stroke={CREAM_LIGHT}
            strokeWidth="0.5"
            opacity="0.8"
          />
          {[x + 13, x + 16].map((cx) => (
            <rect
              key={cx}
              x={cx}
              y={y + 8}
              width="2"
              height="4"
              rx="0.4"
              fill={lit ? DUSK_PINK : GRAY}
            />
          ))}
        </g>
      )}
    </g>
  );
}

function Concession({ p, worn }: { p: Paint; worn?: boolean }) {
  const glass = worn ? "grime" : "clean";
  return (
    <g>
      <rect x={BOOTH.x} y={BOOTH.y} width={BOOTH.w} height={BOOTH.h + 8} fill={p.stucco} />
      <rect
        x={BOOTH.x}
        y={BOOTH.y}
        width="4"
        height={BOOTH.h + 8}
        fill={p.stuccoShade}
        opacity="0.7"
      />
      <rect
        x={BOOTH.x - 2}
        y={BOOTH.y - 3}
        width={BOOTH.w + 4}
        height="3"
        rx="0.8"
        fill={p.frameDark}
      />
      {[BOOTH.x + 8, BOOTH.x + 22].map((px) => (
        <rect
          key={px}
          x={px}
          y={BOOTH.y + 6}
          width="5"
          height="4"
          rx="0.6"
          fill={worn ? DIM : "#3f4a44"}
        />
      ))}
      <rect x={BOOTH.x + 28} y={BOOTH.y - 8} width="3" height="5" fill={p.postDark} />

      <rect
        x={SNACK.x}
        y={SNACK.top}
        width={SNACK.r - SNACK.x}
        height={G - SNACK.top}
        fill={p.stucco}
      />
      <rect
        x={SNACK.x}
        y={SNACK.top}
        width="5"
        height={G - SNACK.top}
        fill={p.stuccoShade}
        opacity="0.7"
      />
      <rect x={SNACK.x} y={G - 6} width={SNACK.r - SNACK.x} height="6" fill={p.stuccoShade} />
      <path d={`M92 198L208 186V193L92 205Z`} fill={p.slab} />
      <path d={`M92 205L208 193L206 196L96 207.4Z`} fill={p.slabDark} />
      <path
        d="M92 198.4L208 186.4"
        stroke={p.slabLight}
        strokeWidth="0.9"
        opacity={worn ? 0.25 : 0.7}
      />
      <g transform="rotate(-5.9 150 196)">
        <text
          x="138"
          y="201.8"
          textAnchor="middle"
          fontSize="5"
          fontWeight="800"
          letterSpacing="1"
          fontFamily={SANS}
          fill={CREAM_LIGHT}
          opacity={worn ? 0.5 : 1}
        >
          <Worded text="SNACK BAR" ghost={3} worn={worn} />
        </text>
      </g>
      {SERVE.map((sv, i) => (
        <Sash
          key={sv.x}
          x={sv.x}
          y={sv.y}
          w={sv.w}
          h={sv.h}
          frame={p.frameDark}
          state={glass}
          muntins="none"
        >
          {!worn && <SnackCounter i={i} />}
        </Sash>
      ))}
      <rect
        x={SERVE[0].x - 3}
        y={SERVE[0].y + SERVE[0].h + 2.6}
        width="50"
        height="3"
        rx="0.8"
        fill={p.stuccoShade}
      />
      <rect
        x={SNACK_DOOR.x - 1.4}
        y={SNACK_DOOR.y - 1.4}
        width={SNACK_DOOR.w + 2.8}
        height={G - SNACK_DOOR.y + 1.4}
        rx="0.8"
        fill={p.frameDark}
      />
      <rect
        x={SNACK_DOOR.x}
        y={SNACK_DOOR.y}
        width={SNACK_DOOR.w}
        height={G - SNACK_DOOR.y}
        fill={p.door}
      />
      <rect
        x={SNACK_DOOR.x + 2}
        y={SNACK_DOOR.y + 3}
        width={SNACK_DOOR.w - 4}
        height="12"
        rx="0.6"
        fill={worn ? DIM : "#d3e8e3"}
      />
      <circle cx={SNACK_DOOR.x + SNACK_DOOR.w - 2.4} cy="222" r="0.8" fill={worn ? GRAY : BRASS} />
      <Sash
        x={REST_WIN.x}
        y={REST_WIN.y}
        w={REST_WIN.w}
        h={REST_WIN.h}
        frame={p.frameDark}
        state={glass}
        muntins="none"
        clear="#e6efee"
      />
      <rect x={REST.x} y={REST.y} width={REST.w} height={G - REST.y} fill={p.slab} />
      <path
        d={`M${REST.x + 2} ${REST.y + 4}h7v10h-7z`}
        stroke={p.slabDark}
        strokeWidth="0.6"
        fill="none"
      />
      <circle cx={REST.x + REST.w - 2.2} cy="222" r="0.8" fill={worn ? GRAY : BRASS} />
      <rect
        x={REST.x - 6}
        y={REST.y - 8}
        width={REST.w + 12}
        height="5.6"
        rx="0.8"
        fill={p.frameDark}
      />
      <text
        x={REST.x + REST.w / 2 + 0.2}
        y={REST.y - 3.8}
        textAnchor="middle"
        fontSize="3"
        fontWeight="800"
        letterSpacing="0.3"
        fontFamily={SANS}
        fill={CREAM_LIGHT}
        opacity={worn ? 0.55 : 1}
      >
        REST ROOMS
      </text>
      {worn && (
        <>
          <path
            d="M112 200l-3 7 4 4M196 196l3 8-2 4M100 220l4 5"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          <path d="M102 226h10v6h-10zM168 222h8v8h-8z" fill="#d9c8ac" />
          <path d="M150 188l10 -1 1 4-10 1z" fill="#8a5a3a" opacity="0.4" />
          <Grime streaks="M106 206v24M152 206v26M200 200v30M136 178v12" flecks={[[180, 230]]} />
          <ChippedPaint
            spots={[
              [160, 210, 0.5],
              [114, 228, 0.5],
            ]}
          />
          <CrackedPane x={REST_WIN.x} y={REST_WIN.y} w={REST_WIN.w} h={REST_WIN.h} />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lot
 * -------------------------------------------------------------------------------------------*/

/** The gravel ramps where cars park facing the screen, each row raked by a low hump. */
function Ramps({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M8 238H314Q316 254 298 266H22Q6 254 8 238Z" fill={p.ramp} />
      <path d="M8 238H314" stroke={p.rampLine} strokeWidth="1.2" />
      <path
        d="M14 250Q160 244 312 250"
        stroke={p.rampLine}
        strokeWidth="1.6"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M14 251Q160 245 312 251"
        stroke="white"
        strokeWidth="0.6"
        fill="none"
        opacity={worn ? 0.15 : 0.4}
      />
      <path
        d="M40 244h2M70 258h2M100 242h2M140 262h2M200 258h2M250 242h2M280 262h2"
        stroke={p.rampLine}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {worn && (
        <>
          <path
            d="M60 242l5 4 3-1 4 6M160 240l-3 6 5 4M260 244l6 3 2 6"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.65"
          />
          <ellipse cx="206" cy="246" rx="9" ry="2" fill="#a8977a" />
          <ellipse cx="84" cy="258" rx="7" ry="1.6" fill="#a8977a" />
        </>
      )}
    </g>
  );
}

/** A ramp speaker post with a pair of window speakers hung on it, ground at (`x`, `SPEAKER_Y`). */
function SpeakerPost({ x, worn, i }: { x: number; worn?: boolean; i: number }) {
  const y = SPEAKER_Y;
  if (worn) {
    return (
      <g transform={`rotate(${i % 2 ? 14 : -9} ${x} ${y})`}>
        <ellipse cx={x} cy={y + 0.4} rx="3" ry="0.8" fill={SHADOW} />
        <path d={`M${x} ${y}V${y - 15}`} stroke={GRAY} strokeWidth="1.6" />
        <path d={`M${x - 4} ${y - 14}h8`} stroke={GRAY} strokeWidth="1" />
        {i % 2 === 0 && (
          <g>
            <path
              d={`M${x + 4} ${y - 14}q2 6 -1 10`}
              stroke={BROWN}
              strokeWidth="0.5"
              fill="none"
            />
            <rect
              x={x + 1}
              y={y - 5}
              width="5"
              height="4"
              rx="1"
              fill="#8f8a80"
              transform={`rotate(40 ${x + 3} ${y - 3})`}
            />
          </g>
        )}
      </g>
    );
  }
  return (
    <g>
      <ellipse cx={x} cy={y + 0.4} rx="4" ry="1" fill={SHADOW} />
      <path d={`M${x} ${y}V${y - 16}`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="1.6" />
      <path d={`M${x - 2} ${y}h4`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="1.6" />
      <path d={`M${x - 5} ${y - 15}h10`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="1" />
      {[-1, 1].map((d) => (
        <g key={d}>
          <rect x={x + d * 5 - 2.6} y={y - 15} width="5.2" height="5.6" rx="1.2" fill={CHROME} />
          <circle cx={x + d * 5} cy={y - 12.2} r="1.6" fill={GRAY} />
          <path d={`M${x + d * 5 - 1.4} ${y - 12.2}h2.8`} stroke={CHROME} strokeWidth="0.4" />
        </g>
      ))}
    </g>
  );
}

/** A tall lot lamp on a steel pole, ground at (`x`, `G`), its head reaching toward the lot. */
function LotLamp({
  x,
  lit,
  glow,
  worn,
}: {
  x: number;
  lit?: boolean;
  glow?: string;
  worn?: boolean;
}) {
  const top = 176;
  const dir = x > 160 ? -1 : 1;
  return (
    <g transform={worn ? `rotate(${dir * -7} ${x} ${G})` : undefined}>
      {lit && glow && <GlowSpot cx={x + 7 * dir} cy={top + 4} r={20} glow={glow} />}
      {lit && (
        <path
          d={`M${x + 4 * dir} ${top + 4}L${x - 6 * dir} ${G}H${x + 22 * dir}L${x + 10 * dir} ${top + 4}Z`}
          fill={GLOW_SOFT}
          opacity="0.14"
        />
      )}
      <ellipse cx={x} cy={G + 0.4} rx="3" ry="0.8" fill={SHADOW} />
      <path d={`M${x} ${G}V${top}`} stroke={worn ? GRAY : "#7d8386"} strokeWidth="1.6" />
      <path
        d={`M${x} ${top}q0 -2 ${3 * dir} -2h${4 * dir}`}
        stroke={worn ? GRAY : "#7d8386"}
        strokeWidth="1.2"
        fill="none"
      />
      {worn ? (
        <path d={`M${x + 6 * dir} ${top - 2}l${2 * dir} 5`} stroke={GRAY} strokeWidth="1" />
      ) : (
        <g>
          <path
            d={`M${x + 3 * dir} ${top + 2}h${8 * dir}l${-1.6 * dir} -3h${-4.8 * dir}z`}
            fill={lit ? DESERT_TURQUOISE : GRAY}
          />
          <ellipse cx={x + 7 * dir} cy={top + 2.4} rx="2.4" ry="0.9" fill={lit ? GLOW_SOFT : DIM} />
        </g>
      )}
    </g>
  );
}

function WornGrounds({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SandDrift x1={96} x2={152} y={238} h={6} />
      <SandDrift x1={176} x2={210} y={238} h={5} />
      <SandDrift x1={14} x2={56} y={240} h={5} />
      <Tumbleweed x={142} y={262} s={0.9} />
      <Tumbleweed x={262} y={250} s={0.7} />
      <Tumbleweed x={60} y={250} s={0.7} />
      <DesertGrass x={30} y={262} s={0.8} />
      <DesertGrass x={204} y={264} s={0.7} flip />
      <DesertGrass x={246} y={240} s={0.6} />
      <DesertGrass x={300} y={246} s={0.6} flip />
      <Sagebrush x={18} y={252} s={0.6} dry />
      <Sagebrush x={276} y={268} s={0.6} dry flip />
      <PricklyPear x={308} y={258} s={0.6} dry />
      {[
        [30, 248, -20, "E"],
        [66, 254, 30, "T"],
      ].map(([lx, ly, rot, ch]) => (
        <g key={`${lx}`} transform={`rotate(${rot} ${lx} ${ly})`}>
          <rect
            x={Number(lx) - 3}
            y={Number(ly) - 4}
            width="6"
            height="7"
            rx="0.6"
            fill="#e6ddcc"
          />
          <text
            x={lx}
            y={Number(ly) + 2}
            textAnchor="middle"
            fontSize="6"
            fontWeight="800"
            fill="#6a645c"
            fontFamily={SANS}
          >
            {ch}
          </text>
        </g>
      ))}
      <path d="M110 262l8-2 3 3-9 2zM228 266l7-1 1 2-7 1z" fill={GRAY_LIGHT} />
    </g>
  );
}

function FreshGrounds() {
  return (
    <g>
      <FinnedSedan x={46} y={252} scale={0.5} body={DUSK_PINK} top={CREAM_LIGHT} />
      <CarRear x={146} y={264} s={1.3} body={DESERT_TURQUOISE} lit />
      <CarRear x={266} y={264} s={1.3} body={MESA} top={CREAM_LIGHT} lit />
      <PricklyPear x={10} y={260} s={0.7} bloom />
      <Sagebrush x={206} y={268} s={0.6} />
      <DesertGrass x={300} y={262} s={0.6} green />
    </g>
  );
}

/**
 * Building 24: the Starlight Drive-In, a big six-panel screen tower in a turquoise frame on
 * timber truss legs, the stucco snack bar with its up-swept mesa roof slab and the projection
 * booth on top, rest rooms at the end, the Googie roadside marquee (STARLIGHT neon header,
 * bulb-lined letter board, starburst) over the ticket booth, and gravel ramps lined with
 * window-speaker posts. Run-down, the screen is torn open to its lattice, the marquee reads
 * CLOSED with letters on the ground and the speakers are down; restored, the marquee glows,
 * the screen lights up with a flying-saucer feature and finned cars are parked on the ramps.
 */
export function StarlightDriveIn({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <DesertBuildingSvg name="Starlight Drive-In" ids={ids} svg={svg}>
      <Ramps p={WORN} worn />
      <g {...layer(8)}>
        <Ramps p={FRESH} />
      </g>
      <g {...until(5)}>
        <Trusses p={WORN} worn />
        <Screen p={WORN} worn />
        <Marquee p={WORN} worn />
      </g>
      <TicketBooth p={WORN} worn />
      <Concession p={WORN} worn />
      <g {...until(1)}>
        {LOT_LAMPS.map((x) => (
          <LotLamp key={x} x={x} worn />
        ))}
      </g>
      <g {...until(2)}>
        {SERVE.map((sv) => (
          <Boards key={sv.x} x={sv.x} y={sv.y} w={sv.w} h={sv.h} />
        ))}
        <Boards x={40} y={212} w={24} h={11} />
        <path
          d={`M${SNACK_DOOR.x} ${SNACK_DOOR.y + 6}l${SNACK_DOOR.w} 22M${SNACK_DOOR.x + SNACK_DOOR.w} ${SNACK_DOOR.y + 6}l${-SNACK_DOOR.w} 22`}
          stroke="#a99c86"
          strokeWidth="2.2"
        />
      </g>
      <g {...until(5)}>
        {SPEAKERS.map((x, i) => (
          <SpeakerPost key={x} x={x} i={i} worn />
        ))}
      </g>

      <g {...overlay(5)}>
        <Trusses p={FRESH} />
        <Screen p={FRESH} />
        <g {...until(8)}>
          <Marquee p={FRESH} />
        </g>
        <TicketBooth p={FRESH} />
        <Concession p={FRESH} />
        {SPEAKERS.map((x, i) => (
          <SpeakerPost key={x} x={x} i={i} />
        ))}
        <path
          d={`M${SPEAKERS[0]} ${SPEAKER_Y + 1}Q${r2((SPEAKERS[0] + SPEAKERS[3]) / 2)} ${SPEAKER_Y + 4} ${SPEAKERS[3]} ${SPEAKER_Y + 1}`}
          stroke={BROWN}
          strokeWidth="0.5"
          fill="none"
          opacity="0.45"
        />
      </g>
      <g {...overlay(1)}>
        {LOT_LAMPS.map((x) => (
          <LotLamp key={x} x={x} lit glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        {SERVE.map((sv, i) => (
          <g key={sv.x}>
            <GlowSpot cx={sv.x + sv.w / 2} cy={sv.y + 8} r={18} glow={glow} />
            <Sash
              x={sv.x}
              y={sv.y}
              w={sv.w}
              h={sv.h}
              frame={DESERT_TURQUOISE_DARK}
              state="clean"
              muntins="none"
            >
              <SnackCounter i={i} lit />
              <rect x={sv.x} y={sv.y} width={sv.w} height={sv.h} fill={GLOW_SOFT} opacity="0.26" />
              <Pendant x={sv.x + sv.w / 2} y={sv.y} len={1.4} lit />
            </Sash>
          </g>
        ))}
        <rect
          x={SNACK_DOOR.x + 2}
          y={SNACK_DOOR.y + 3}
          width={SNACK_DOOR.w - 4}
          height="12"
          rx="0.6"
          fill={GLOW_SOFT}
          opacity="0.9"
        />
        <rect x={40} y={212} width={24} height={11} rx="1" fill={GLOW_SOFT} opacity="0.75" />
        <path d="M104 207.4H148" stroke={GLOW} strokeWidth="1.4" opacity="0.5" />
      </g>
      <g {...overlay(3)}>
        <g transform={`translate(${SERVE[1].x + 15} ${SERVE[1].y + SERVE[1].h - 4}) scale(0.5)`}>
          <Sink x={0} y={0} w={12} />
        </g>
        <WaterPipe
          d={`M${SNACK_DOOR.x - 3} ${G}V${SERVE[1].y + SERVE[1].h + 2}`}
          valve={[SNACK_DOOR.x - 3, 228]}
        />
      </g>
      <g {...overlay(4)}>
        <rect x={REST_WIN.x} y={REST_WIN.y} width={REST_WIN.w} height={REST_WIN.h} fill="#e6efee" />
        <rect
          x={REST_WIN.x}
          y={REST_WIN.y}
          width={REST_WIN.w}
          height={REST_WIN.h}
          fill={GLOW_SOFT}
          opacity="0.55"
        />
        <path d={`M${REST_WIN.x + 1} ${REST_WIN.y + 4.4}h6`} stroke={AQUA} strokeWidth="1" />
        <rect x="192" y="180" width="3" height="10" fill="#7d7a74" />
        <path d="M191 180h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <WaterPipe d={`M${REST.x + REST.w + 3} ${G}V214h-3`} valve={[REST.x + REST.w + 3, 226]} />
        <path d={`M${REST_WIN.x + 4} ${REST_WIN.y + 1}v-1`} stroke={WATER} strokeWidth="0.6" />
      </g>
      <g {...overlay(6)}>
        <Intercom x={SERVE[1].x + SERVE[1].w + 3} y={214} s={0.42} />
        <SoundWaves x={SERVE[1].x + SERVE[1].w + 5.6} y={213} s={0.3} />
      </g>
      <g {...layer(5)}>
        {SPEAKERS.map((x) => (
          <SoundWaves key={x} x={x + 8} y={SPEAKER_Y - 12.2} s={0.3} />
        ))}
      </g>
      <g {...overlay(7)}>
        <path
          d={`M${BOOTH.x + BOOTH.w - 4} ${BOOTH.y + 4}v6`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <AlarmBell x={BOOTH.x + BOOTH.w - 4} y={BOOTH.y + 14} s={0.38} />
        <path
          d={`M${SNACK_DOOR.x + SNACK_DOOR.w + 3} ${G}v-18`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={SNACK_DOOR.x + SNACK_DOOR.w + 3} y={216} />
      </g>

      <WornGrounds clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <GlowSpot cx={SCREEN.x + SCREEN.w / 2} cy={SCREEN.y + SCREEN.h / 2} r={112} glow={glow} />
        <Feature />
        <rect
          x={SCREEN.x}
          y={SCREEN.y}
          width={SCREEN.w}
          height={SCREEN.h}
          fill="none"
          stroke={GLOW_SOFT}
          strokeWidth="1.4"
          opacity="0.6"
        />
        {[BOOTH.x + 10.5, BOOTH.x + 24.5].map((px) => (
          <g key={px}>
            <rect x={px - 2.5} y={BOOTH.y + 6} width="5" height="4" rx="0.6" fill={GLOW_SOFT} />
            <GlowSpot cx={px} cy={BOOTH.y + 8} r={8} glow={glow} />
          </g>
        ))}
        <g transform={`translate(${SERVE[0].x + 6} ${SERVE[0].y + 1.6})`}>
          <HeatDetector x={0} y={0} r={2} />
        </g>
        <Marquee p={FRESH} lit neon={neon} glow={glow} />
        <FreshGrounds />
      </g>
    </DesertBuildingSvg>
  );
}
