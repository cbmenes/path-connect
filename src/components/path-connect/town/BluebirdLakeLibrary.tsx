import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingProps } from "./building";
import { BIRCH, BIRCH_SHADE, LAKE, LAKE_DARK, PENNANT, PINE_DARK } from "./bluebird-lake";
import { PineTree, RedDirt, SERIF } from "./bluebird-lake-kit";
import {
  Bench,
  ChippedPaint,
  CrackedPane,
  MissingShingles,
  Overgrowth,
  ScrubTuft,
  TaperedShingles,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BRASS_LIGHT,
  BROWN,
  CHROME,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  BuildingSvg,
  GlowSpot,
  Grime,
  Intercom,
  Lantern,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  WallSpeaker,
  WaterPipe,
} from "./parts";

const FRESH = {
  brick: "#b25a45",
  brickShade: "#9c4c3a",
  mortar: "#e6d3c0",
  stone: "#efe6d6",
  stoneShade: "#ddd1bd",
  stoneLine: "#cbbca4",
  trim: BIRCH,
  trimShade: BIRCH_SHADE,
  roof: "#56666f",
  roofLine: "#43525a",
  roofLight: "#7d8d95",
  door: "#7a4e2e",
  doorDark: "#5c3a22",
  frame: LAKE_DARK,
  step: "#d9d1c3",
  stepShade: "#c4baa8",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);
const HOLE = "#5b4535";
const TARNISH = "#8a8462";
const LAMP_GREEN = "#2f6b45";

const WIN_X = [60, 94, 204, 238] as const;
const WIN_W = 22;
const WIN_TOP = 128;
const WIN_BOTTOM = 204;

const arch = (x: number, top: number, w: number, bottom: number) =>
  `M${x} ${bottom}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${bottom}Z`;

/** A tall arched reading-room window: birch surround, keystone, sill and the room seen within. */
function ReadingWindow({ x, p, worn }: { x: number; p: Paint; worn?: boolean }) {
  const cx = x + WIN_W / 2;
  const spring = WIN_TOP + WIN_W / 2;
  return (
    <g>
      <path d={arch(x - 4, WIN_TOP - 4, WIN_W + 8, WIN_BOTTOM + 2)} fill={p.trim} />
      <path d={`M${cx - 3} ${WIN_TOP - 5}h6l-1 7h-4z`} fill={p.trimShade} />
      <path d={arch(x, WIN_TOP, WIN_W, WIN_BOTTOM)} fill={worn ? "#8f8b82" : "#f1d79f"} />
      {!worn && (
        <g>
          <path d={`M${x} 160h${WIN_W}V${WIN_BOTTOM}H${x}Z`} fill="#e9c27e" />
          <path d={`M${x} 186h${WIN_W}V${WIN_BOTTOM}H${x}Z`} fill="#6b4a32" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={i}
              x={x + 1 + i * 2.6}
              y={188 + (i % 3)}
              width="2"
              height={7 - (i % 3)}
              fill={[PENNANT, LAKE, GOLD, PINE_DARK, CREAM_LIGHT][i % 5]}
            />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect
              key={`b${i}`}
              x={x + 1.4 + i * 2.6}
              y={197 + (i % 2)}
              width="2"
              height={6 - (i % 2)}
              fill={[LAKE_DARK, GOLD, PENNANT, BIRCH_SHADE][i % 4]}
            />
          ))}
          <path d={`M${x} 195.6h${WIN_W}M${x} 186h${WIN_W}`} stroke="#4a3322" strokeWidth="1" />
          <path d={`M${cx} ${WIN_TOP}v14`} stroke={BROWN} strokeWidth="0.6" opacity="0.7" />
          <circle cx={cx} cy={WIN_TOP + 16} r="3.2" fill={GLOW_SOFT} />
          <circle cx={cx} cy={WIN_TOP + 16.6} r="1.6" fill={GLOW_DEEP} />
        </g>
      )}
      <path
        d={`M${cx} ${WIN_TOP}V${WIN_BOTTOM}M${x} 150h${WIN_W}M${x} 168h${WIN_W}M${x} ${spring}h${WIN_W}M${cx} ${spring}L${x + 3} ${spring - 7}M${cx} ${spring}L${x + WIN_W - 3} ${spring - 7}`}
        stroke={p.frame}
        strokeWidth="1.4"
      />
      <path
        d={arch(x, WIN_TOP, WIN_W, WIN_BOTTOM)}
        fill="none"
        stroke={p.frame}
        strokeWidth="1.6"
      />
      {worn ? (
        <path
          d={`M${x + 4} 176l6-10M${x + 6} 196l9-14`}
          stroke={GRAY_LIGHT}
          strokeWidth="1"
          opacity="0.6"
        />
      ) : (
        <path
          d={`M${x + 3} 182l7-12M${x + 13} 156l5-8`}
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.35"
        />
      )}
      <rect
        x={x - 6}
        y={WIN_BOTTOM + 1}
        width={WIN_W + 12}
        height="3.6"
        rx="0.8"
        fill={p.trimShade}
      />
    </g>
  );
}

/** The brick reading-room block under its slate hipped roof, cornice and two chimneys. */
function Hall({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {[100, 214].map((x) => (
        <g key={x}>
          <rect x={x} y="58" width="12" height="22" fill={p.brick} />
          <rect x={x - 1.4} y="55" width="14.8" height="4" rx="0.8" fill={p.stone} />
          <BrickCourses x={x} y={59} w={12} h={21} color={p.mortar} course={4} brick={6} />
        </g>
      ))}
      <path d="M40 104L92 74H228L280 104Z" fill={p.roof} />
      <TaperedShingles
        y={74}
        h={30}
        top={[92, 228]}
        bottom={[40, 280]}
        color={p.roofLine}
        course={5}
      />
      <path d="M44 101L93 74.6" stroke={p.roofLight} strokeWidth="1" opacity={worn ? 0.2 : 0.6} />
      <rect x="88" y="72" width="144" height="3" rx="1" fill={p.roofLine} />
      <rect x="46" y="108" width="228" height="108" fill={p.brick} />
      <BrickCourses x={46} y={108} w={228} h={108} color={p.mortar} opacity={0.4} />
      <rect x="46" y="108" width="6" height="108" fill={p.brickShade} opacity="0.6" />
      <rect x="268" y="108" width="6" height="108" fill={p.brickShade} opacity="0.6" />
      <rect x="36" y="100" width="248" height="6" rx="1" fill={p.trim} />
      <path
        d={Array.from({ length: 41 }, (_, i) => `M${44 + i * 5.8} 106h3v3h-3z`).join("")}
        fill={p.trimShade}
      />
      <rect x="42" y="106" width="236" height="2" fill={p.trimShade} />
      <rect x="44" y="214" width="232" height="22" fill={p.stone} />
      <path d="M44 214h232M44 225h232" stroke={p.stoneLine} strokeWidth="0.8" />
      <path
        d={Array.from({ length: 12 }, (_, i) => `M${54 + i * 20} ${i % 2 ? 214 : 225}v11`).join("")}
        stroke={p.stoneLine}
        strokeWidth="0.7"
      />
      <path d="M46 160h228" stroke={p.stone} strokeWidth="3" />
      {WIN_X.map((x) => (
        <ReadingWindow key={x} x={x} p={p} worn={worn} />
      ))}
      {worn ? (
        <>
          <Boards x={60} y={136} w={22} h={28} />
          <Boards x={60} y={170} w={22} h={28} />
          <Boards x={238} y={140} w={22} h={56} />
          <CrackedPane x={94} y={150} w={22} h={30} />
          <CrackedPane x={204} y={168} w={22} h={28} />
          <MissingShingles x={56} y={92} w={20} h={6} angle={-24} />
          <MissingShingles x={150} y={80} w={18} h={6} />
          <MissingShingles x={238} y={88} w={16} h={6} angle={22} />
          <path d="M120 100h20v6h-20z" fill={HOLE} opacity="0.55" />
          <Grime
            streaks="M54 110v100M90 112v90M122 112v40M200 112v40M234 112v92M266 110v100"
            flecks={[
              [84, 120],
              [262, 190],
            ]}
          />
          <path
            d="M50 140l4 6-2 5M266 176l-4 8 3 4M146 120l3 4"
            stroke={HOLE}
            strokeWidth="0.9"
            fill="none"
            opacity="0.7"
          />
          <ChippedPaint
            spots={[
              [40, 101, 0.5],
              [180, 101, 0.5],
              [228, 205, 0.5],
            ]}
          />
          <path d="M60 227l8 4 4 5M240 220l-6 6" stroke={HOLE} strokeWidth="0.9" fill="none" />
        </>
      ) : (
        <path d="M37 101.4h246" stroke="white" strokeWidth="0.8" opacity="0.6" />
      )}
    </g>
  );
}

const LETTERS = {
  x: 160,
  y: 106.6,
  textAnchor: "middle" as const,
  fontSize: 8.4,
  fontWeight: 800,
  letterSpacing: 1.6,
  fontFamily: SERIF,
};

/** Raised brass LIBRARY letters on the entablature: tarnished and gap-toothed, dull, or gleaming. */
function Lettering({ state }: { state: "worn" | "dull" | "gleam" }) {
  if (state === "worn") {
    return (
      <g>
        <text {...LETTERS} x={160.6} y={107.2} fill={BROWN} opacity="0.25">
          LIB<tspan fillOpacity="0">R</tspan>AR
          <tspan dy="1.8" rotate="16">
            Y
          </tspan>
        </text>
        <text {...LETTERS} fill={TARNISH}>
          LIB<tspan fillOpacity="0.14">R</tspan>AR
          <tspan dy="1.8" rotate="16">
            Y
          </tspan>
        </text>
      </g>
    );
  }
  return (
    <g>
      <text {...LETTERS} x={160.7} y={107.3} fill={BROWN} opacity="0.35">
        LIBRARY
      </text>
      <text
        {...LETTERS}
        fill={state === "gleam" ? GOLD : BRASS}
        stroke={state === "gleam" ? BRASS_LIGHT : undefined}
        strokeWidth={state === "gleam" ? 0.4 : undefined}
      >
        LIBRARY
      </text>
    </g>
  );
}

/** The limestone entry portico: pediment, pilasters, arched oak doors and the granite steps. */
function Entry({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="122" y="108" width="76" height="108" fill={p.stone} />
      <path
        d="M122 130h76M122 152h76M122 174h76M122 196h76"
        stroke={p.stoneLine}
        strokeWidth="0.7"
      />
      {[124, 188].map((x) => (
        <g key={x}>
          <rect x={x} y="110" width="8" height="106" fill={p.trim} />
          <rect x={x - 1.6} y="110" width="11.2" height="4" fill={p.trimShade} />
          <rect x={x - 1.6} y="210" width="11.2" height="6" fill={p.trimShade} />
          <path d={`M${x + 2.6} 116v92M${x + 5.4} 116v92`} stroke={p.trimShade} strokeWidth="0.7" />
        </g>
      ))}
      <rect x="116" y="96" width="88" height="14" fill={p.trim} />
      <path d="M116 109.4h88" stroke={p.trimShade} strokeWidth="1.4" />
      <path d="M114 97L160 69L206 97Z" fill={p.trim} />
      <path d="M123 95L160 73.4L197 95Z" fill={p.trimShade} />
      <circle cx="160" cy="86" r="6" fill={p.trim} />
      <circle cx="160" cy="86" r="4.6" fill={worn ? GRAY : LAKE} />
      <path
        d="M157.4 86.6c1-1.6 2.6-2 4-1.4l1.6-1.4c0 1.6-0.6 2.6-1.2 3.2 0.4 0.8 0.2 1.6-0.8 2-1.6 0.4-3-0.4-3.6-2.4z"
        fill={worn ? GRAY_LIGHT : BIRCH}
      />
      <path d={arch(140, 145, 40, 216)} fill={p.trim} />
      <path d={arch(144, 149, 32, 216)} fill={worn ? "#6f6a62" : "#3f3328"} />
      <path d="M144 165a16 16 0 0 1 32 0z" fill={worn ? "#8f8b82" : GLOW_SOFT} />
      <path
        d="M160 165V149M160 165l-11-11M160 165l11-11M160 165h-16M160 165h16"
        stroke={p.frame}
        strokeWidth="1"
      />
      <rect x="144" y="166" width="15.6" height="50" fill={p.door} />
      <rect x="160.4" y="166" width="15.6" height="50" fill={p.door} />
      {[144, 160.4].map((x) => (
        <g key={x}>
          <rect
            x={x + 3}
            y="170"
            width="9.6"
            height="18"
            rx="1"
            fill={worn ? "#7d786e" : "#e8cf96"}
          />
          <path d={`M${x + 7.8} 170v18M${x + 3} 179h9.6`} stroke={p.doorDark} strokeWidth="0.7" />
          <rect
            x={x + 3}
            y="193"
            width="9.6"
            height="19"
            rx="1"
            fill="none"
            stroke={p.doorDark}
            strokeWidth="0.9"
          />
        </g>
      ))}
      <rect x="157.2" y="190" width="1.4" height="8" rx="0.6" fill={worn ? GRAY : BRASS} />
      <rect x="161.4" y="190" width="1.4" height="8" rx="0.6" fill={worn ? GRAY : BRASS} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={136 - i * 6}
            y={216 + i * 6.7}
            width={48 + i * 12}
            height="6.7"
            fill={i % 2 ? p.stepShade : p.step}
          />
          <path
            d={`M${136 - i * 6} ${216.6 + i * 6.7}h${48 + i * 12}`}
            stroke="white"
            strokeWidth="0.6"
            opacity={worn ? 0.15 : 0.6}
          />
        </g>
      ))}
      {[112, 198].map((x) => (
        <g key={x}>
          <rect x={x} y="206" width="10" height="30" fill={p.stone} />
          <rect x={x - 1} y="204" width="12" height="3" rx="0.8" fill={p.trimShade} />
        </g>
      ))}
      {worn && (
        <>
          <Boards x={146} y={168} w={28} h={44} />
          <path d="M142 224l10 3 6 -2 8 5M168 218l6 4" stroke={HOLE} strokeWidth="1" fill="none" />
          <path d="M184 229h12v7h-14z" fill={HOLE} opacity="0.55" />
          <path d="M124 222.7l-4 6.6h5z" fill={HOLE} opacity="0.6" />
          <path d="M196 98l-6 10M130 160l3 8-2 6" stroke={HOLE} strokeWidth="0.9" fill="none" />
          <Grime streaks="M128 116v90M192 116v92M146 112v30M176 112v30" />
          <ChippedPaint
            spots={[
              [122, 99, 0.5],
              [188, 140, 0.5],
            ]}
          />
        </>
      )}
    </g>
  );
}

/** A one-story brick side wing from `x`, its small window showing `children` once restored. */
function Wing({
  x,
  p,
  worn,
  children,
}: {
  x: number;
  p: Paint;
  worn?: boolean;
  children?: ReactNode;
}) {
  return (
    <g>
      <rect x={x} y="166" width="38" height="70" fill={p.brick} />
      <BrickCourses x={x} y={166} w={38} h={60} color={p.mortar} opacity={0.4} />
      <rect x={x - 2} y="162" width="42" height="5" rx="1" fill={p.trim} />
      <rect x={x} y="226" width="38" height="10" fill={p.stone} />
      <Sash
        x={x + 11}
        y={184}
        w={16}
        h={14}
        frame={p.trim}
        state={worn ? "grime" : "clean"}
        muntins="none"
      >
        {!worn && children}
      </Sash>
      <rect x={x + 8} y="199.6" width="22" height="3" rx="0.6" fill={p.trimShade} />
      {worn && (
        <>
          <Boards x={x + 11} y={184} w={16} h={14} />
          <Grime streaks={`M${x + 6} 170v52M${x + 32} 170v50`} />
          <path d={`M${x + 4} 162h12v4h-12z`} fill={HOLE} opacity="0.5" />
        </>
      )}
    </g>
  );
}

/** A green-shaded banker's lamp on the reading table, seen through window `x`. */
function ReadingLamp({ x, glow }: { x: number; glow: string }) {
  const cx = x + WIN_W / 2;
  return (
    <g>
      <GlowSpot cx={cx} cy={182} r={12} glow={glow} />
      <rect x={x} y="184.6" width={WIN_W} height="2" fill={WOOD_DARK} />
      <path d={`M${cx} 184.6v-4`} stroke={BRASS} strokeWidth="0.9" />
      <ellipse cx={cx} cy="184.6" rx="2.6" ry="0.8" fill={BRASS} />
      <path d={`M${cx - 5} 180.6a5 3.4 0 0 1 10 0z`} fill={LAMP_GREEN} />
      <path d={`M${cx - 5} 180.6h10`} stroke={BRASS_LIGHT} strokeWidth="0.6" />
      <ellipse cx={cx} cy="181.4" rx="4" ry="0.9" fill={GLOW} />
      <path
        d={`M${cx - 3.4} 178.6q3.4-2 6.8 0`}
        stroke="white"
        strokeWidth="0.5"
        fill="none"
        opacity="0.5"
      />
    </g>
  );
}

function Urn({ x, y, planted }: { x: number; y: number; planted?: boolean }) {
  return (
    <g>
      {planted && (
        <g>
          <circle cx={x - 3} cy={y - 7} r="3.4" fill="#5f8a5a" />
          <circle cx={x + 3} cy={y - 7.6} r="3.6" fill="#476d45" />
          <circle cx={x} cy={y - 10} r="3.4" fill="#5f8a5a" />
          {[
            [x - 3.6, y - 9, PENNANT],
            [x + 2.6, y - 11, GOLD],
            [x + 3.6, y - 6.6, PENNANT],
            [x - 0.6, y - 12.4, CREAM_LIGHT],
          ].map(([fx, fy, c]) => (
            <circle
              key={`${fx}-${fy}`}
              cx={fx as number}
              cy={fy as number}
              r="1.3"
              fill={c as string}
            />
          ))}
        </g>
      )}
      <path d={`M${x - 5} ${y - 5}h10l-2 5h-6z`} fill={planted ? CREAM_LIGHT : GRAY_LIGHT} />
      <rect
        x={x - 5.6}
        y={y - 6}
        width="11.2"
        height="1.8"
        rx="0.6"
        fill={planted ? CREAM_SHADE : GRAY}
      />
    </g>
  );
}

function WornGrounds({
  clutter,
}: {
  clutter: ReturnType<ReturnType<typeof useBuilding>["clutter"]>;
}) {
  return (
    <g {...clutter}>
      <path d="M124 236h72l12 18H112z" fill="#cdbfa6" />
      <path d="M140 240l5 6 8 2M176 239l-4 8 6 4" stroke={GRAY} strokeWidth="0.8" fill="none" />
      <Overgrowth x={50} y={214} h={92} />
      <Overgrowth x={88} y={210} h={56} flip />
      <Overgrowth x={270} y={214} h={80} flip />
      <Overgrowth x={234} y={210} h={40} />
      <Overgrowth x={12} y={236} h={52} />
      <Overgrowth x={306} y={236} h={60} flip />
      <path
        d="M46 150c6 4 10 2 14 6M266 120c-4 6-10 6-12 12M52 108c4 6 2 12 6 18"
        stroke="#6f7a4a"
        strokeWidth="1.2"
        fill="none"
      />
      {[
        [56, 124],
        [60, 150],
        [262, 126],
        [256, 132],
        [50, 132],
      ].map(([x, y]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="2.6" ry="1.6" fill="#8a8f5a" />
      ))}
      <RedDirt x={70} y={248} rx={22} ry={4} />
      <RedDirt x={250} y={250} rx={18} ry={3.6} />
      {(
        [
          [100, 238, 0.8],
          [210, 238, 0.7, true],
          [30, 244, 0.7],
          [290, 246, 0.8, true],
          [150, 246, 0.5],
          [126, 236, 0.5, true],
        ] as [number, number, number, boolean?][]
      ).map(([x, y, s, flip]) => (
        <ScrubTuft key={`${x}-${y}`} x={x} y={y} s={s} flip={flip} />
      ))}
      <g transform="rotate(16 228 250)">
        <rect x="220" y="244" width="14" height="5" rx="0.6" fill="#a67f6a" />
        <rect x="220" y="244" width="14" height="1.4" fill={CREAM_SHADE} />
      </g>
      <path d="M160 250l6-2 2 3-6 2z" fill={GRAY_LIGHT} />
    </g>
  );
}

function FreshGrounds({ glow }: { glow: string }) {
  return (
    <g>
      <path d="M124 236h72l12 18H112z" fill={CREAM_SHADE} />
      <path d="M124 236h72l12 18H112z" fill="none" stroke={CREAM_EDGE} strokeWidth="0.8" />
      <path d="M118 245h84" stroke={CREAM_EDGE} strokeWidth="0.6" />
      <GlowSpot cx={136} cy={176} r={22} glow={glow} />
      <GlowSpot cx={184} cy={176} r={22} glow={glow} />
      <GlowSpot cx={160} cy={102} r={30} glow={glow} />
      <Lettering state="gleam" />
      <Lantern x={136} y={166} lit glow={glow} s={0.72} />
      <g transform="translate(368 0) scale(-1 1)">
        <Lantern x={184} y={166} lit glow={glow} s={0.72} />
      </g>
      <Urn x={117} y={204} planted />
      <Urn x={203} y={204} planted />
      <Shrub x={60} y={240} r={8} flowers={[PENNANT, GOLD, BIRCH]} />
      <Shrub x={90} y={240} r={7} />
      <Shrub x={230} y={240} r={7} />
      <Shrub x={262} y={240} r={8} flowers={[GOLD, PENNANT, BIRCH]} />
      <Bench x={286} y={254} />
      <PineTree x={14} y={254} scale={0.66} />
      <path d="M44 236h76M200 236h76" stroke="#5f8a5a" strokeWidth="1.2" opacity="0.5" />
    </g>
  );
}

/**
 * Building 14: the lake's public library, a 1920s red-brick civic reading hall under a slate hipped
 * roof with tall arched reading-room windows, a limestone portico with brass LIBRARY letters and
 * oak doors up granite steps, and two one-story wings for the washroom and the staff kitchen.
 * Restored, the reading room glows gold with green-shaded lamps on the tables, brass sconces light
 * the gleaming lettering and planted urns flank the swept steps.
 */
export function BluebirdLakeLibrary({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;

  return (
    <BuildingSvg name="Bluebird Lake Library" ids={ids} svg={svg}>
      <Wing x={8} p={WORN} worn />
      <Wing x={274} p={WORN} worn />
      <Hall p={WORN} worn />

      <g {...overlay(3)}>
        <Wing x={274} p={FRESH}>
          <rect x="285" y="184" width="16" height="14" fill={BIRCH_SHADE} />
          <path d="M286 188h6M294 188h6" stroke={WOOD_DARK} strokeWidth="0.8" />
          <rect x="287" y="185.4" width="2.4" height="2.6" rx="0.6" fill={LAKE} />
          <rect x="296" y="185.4" width="2.4" height="2.6" rx="0.6" fill={PENNANT} />
          <Sink x={293} y={196} w={10} />
        </Wing>
        <WaterPipe d="M313.6 236v-30h-2" valve={[313.6, 224]} />
      </g>
      <g {...overlay(4)}>
        <Wing x={8} p={FRESH}>
          <rect x="19" y="184" width="16" height="14" fill="#e4eef0" />
          <path d="M19 191h16" stroke={CHROME} strokeWidth="0.6" opacity="0.8" />
          <Sink x={27} y={196} w={9} />
        </Wing>
        <WaterPipe d="M6.4 236v-28h2" valve={[6.4, 222]} />
      </g>
      <g {...overlay(1)}>
        <Hall p={FRESH} />
        {WIN_X.map((x) => (
          <g key={x}>
            <GlowSpot cx={x + WIN_W / 2} cy={166} r={28} glow={glow} />
            <path d={arch(x, WIN_TOP, WIN_W, WIN_BOTTOM)} fill={GLOW_SOFT} opacity="0.3" />
          </g>
        ))}
      </g>
      <g {...overlay(2)}>
        {WIN_X.map((x) => (
          <ReadingLamp key={x} x={x} glow={glow} />
        ))}
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={249} y={141} r={2.6} />
        <SoundWaves x={253} y={141} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={71} y={136} r={2.4} />
      </g>
      <Entry p={WORN} worn />
      <Lettering state="worn" />
      <Lantern x={136} y={166} lit={false} s={0.72} />
      <g transform="translate(368 0) scale(-1 1)">
        <g transform="rotate(18 184 166)">
          <Lantern x={184} y={166} lit={false} s={0.72} />
        </g>
      </g>
      <Urn x={117} y={204} />

      <g {...overlay(5)}>
        <Entry p={FRESH} />
        <Lettering state="dull" />
        <Lantern x={136} y={166} lit={false} s={0.72} />
        <g transform="translate(368 0) scale(-1 1)">
          <Lantern x={184} y={166} lit={false} s={0.72} />
        </g>
        <Intercom x={192} y={196} s={0.42} />
      </g>

      <WornGrounds clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshGrounds glow={glow} />
        <AlarmBell x={293} y={175} s={0.55} />
      </g>
    </BuildingSvg>
  );
}
