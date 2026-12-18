import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  CEDAR,
  CEDAR_DARK,
  CEDAR_LIGHT,
  MILLSTONE,
  MILLSTONE_DARK,
  MILLSTONE_LIGHT,
  POND,
  POND_DARK,
  POND_LIGHT,
  TURQUOISE,
  TURQUOISE_DEEP,
  TURQUOISE_SOFT,
} from "./cedar-hollow";
import {
  CedarTree,
  CrackedPane,
  Fieldstone,
  MissingShingles,
  Overgrowth,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BRASS_LIGHT,
  BRICK,
  BROWN,
  CHROME,
  CORAL,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  MAPLE,
  MAPLE_DARK,
  NEON_PINK,
  NEON_PINK_SOFT,
  SHADOW,
  TIRE,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  BuildingSvg,
  GlowSpot,
  Grime,
  HeatDetector,
  Intercom,
  NeonWord,
  Pendant,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WallSpeaker,
  WaterPipe,
  Weeds,
  type GlassState,
} from "./parts";

/**
 * Cedar Hollow's buildings 7–10 in miniature: the same `0 0 320 280` contract as the full
 * building art (run-down base, `overlay-1`…`overlay-8` in paint order), drawn with fewer details
 * so the town map is complete until each full building lands.
 *
 * Every mini paints its jobs the same way: 4 the side wing, 3 the main body, 1 the room lights,
 * 2 the outdoor lamp, 5 and 6 the PA pieces, 7 the alarm seen through a window, then 8 the
 * signature finish and the swept street.
 */

const SERIF = "Fraunces, Georgia, serif";
const HOLE = "#5b4535";
const SIDEWALK = "M22 236H302L310 252H14Z";

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

/** Warm light filling a window from inside; translucent so the room details still read. */
function WindowGlow({
  x,
  y,
  w,
  h,
  glow,
  pendants = 1,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  glow: string;
  pendants?: number;
}) {
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={y + h / 2} r={Math.max(w, h) * 0.75} glow={glow} />
      <rect x={x} y={y} width={w} height={h} fill={GLOW_SOFT} opacity="0.42" />
      <rect x={x} y={y + h * 0.6} width={w} height={h * 0.4} fill={GLOW_DEEP} opacity="0.22" />
      {Array.from({ length: pendants }, (_, i) => (
        <Pendant key={i} x={x + ((i + 1) * w) / (pendants + 1)} y={y} len={3} lit />
      ))}
    </g>
  );
}

function WornSidewalk() {
  return (
    <g>
      <path d={SIDEWALK} fill="#cfc6b6" />
      <path
        d="M60 238l6 6 8 2M200 240l-4 6 6 4M150 236l2 5M270 238l-3 7"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
    </g>
  );
}

function FreshSidewalk() {
  return (
    <g>
      <path d={SIDEWALK} fill={CREAM_SHADE} />
      <path d="M22 236H302" stroke={CREAM_LIGHT} strokeWidth="1.4" />
      <path d="M80 236l-3 16M150 236v16M220 236l3 16" stroke={CREAM_EDGE} strokeWidth="1" />
    </g>
  );
}

function Litter() {
  return (
    <g>
      <path d="M120 246c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
      <path d="M232 248l8-2 3 3-9 2z" fill={GRAY_LIGHT} />
    </g>
  );
}

function Bench({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="14" ry="2" fill={SHADOW} />
      <rect x={x - 12} y={y - 12} width="24" height="3" rx="1" fill={CEDAR} />
      <rect x={x - 12} y={y - 7} width="24" height="2.6" rx="1" fill={CEDAR_LIGHT} />
      <path
        d={`M${x - 10} ${y - 4.4}v4.4M${x + 10} ${y - 4.4}v4.4M${x - 10} ${y - 9}v2M${x + 10} ${y - 9}v2`}
        stroke={BROWN}
        strokeWidth="1.4"
      />
    </g>
  );
}

/** A 1950s flag: red and cream stripes with a blue canton, flying from (`x`, `y`). */
function Flag({ x, y, w = 26 }: { x: number; y: number; w?: number }) {
  const h = w * 0.58;
  return (
    <g>
      <path
        d={`M${x} ${y}c${w * 0.3} -2 ${w * 0.6} 2 ${w} 0v${h}c-${w * 0.4} 2-${w * 0.7}-2-${w} 0z`}
        fill={CREAM_LIGHT}
      />
      {Array.from({ length: 4 }, (_, i) => (
        <path
          key={i}
          d={`M${x} ${y + (i * 2 * h) / 7}c${w * 0.3} -2 ${w * 0.6} 2 ${w} 0v${h / 7}c-${w * 0.4} 2-${w * 0.7}-2-${w} 0z`}
          fill={BRICK}
        />
      ))}
      <rect x={x} y={y} width={w * 0.42} height={h * 0.56} fill="#3f5f86" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`${r}-${c}`}
            cx={x + 1.8 + c * w * 0.13}
            cy={y + 1.8 + r * h * 0.17}
            r="0.6"
            fill={CREAM_LIGHT}
          />
        )),
      )}
    </g>
  );
}

function Flagpole({ x, top, worn }: { x: number; top: number; worn?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy={236.6} rx="7" ry="1.8" fill={SHADOW} />
      <rect x={x - 5} y={230} width="10" height="6" rx="1" fill={worn ? GRAY_LIGHT : CREAM_SHADE} />
      <rect x={x - 1} y={top} width="2" height={236 - top - 6} fill={worn ? GRAY : CHROME} />
      <circle cx={x} cy={top - 1.4} r="2" fill={worn ? GRAY : GOLD} />
      <path
        d={`M${x + 1.4} ${top + 2}c3 40 3 80 0 ${236 - top - 30}`}
        stroke={worn ? GRAY_LIGHT : CREAM_LIGHT}
        strokeWidth="0.5"
        fill="none"
      />
    </g>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Al's Barber Shop
 * --------------------------------------------------------------------------------------------*/

const BARBER = {
  wall: CREAM_LIGHT,
  siding: CREAM_SHADE,
  gable: CEDAR_LIGHT,
  gableLine: CEDAR,
  roof: CEDAR_DARK,
  frame: POND_DARK,
  door: MAPLE,
  sign: CEDAR_DARK,
  annex: CEDAR_LIGHT,
  batten: CEDAR,
  stone: MILLSTONE_LIGHT,
  mortar: MILLSTONE,
  stoneShade: MILLSTONE_DARK,
};
type BarberPaint = typeof BARBER;
const BARBER_WORN = wornPaint(BARBER);

function BarberAnnex({ p, worn }: { p: BarberPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="216" y="172" width="66" height="64" fill={p.annex} />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M${220 + i * 7.4} 172v56`).join("")}
        stroke={p.batten}
        strokeWidth="1.6"
      />
      <Fieldstone
        x={216}
        y={228}
        w={66}
        h={8}
        course={4}
        stone={p.stone}
        mortar={p.mortar}
        shade={p.stoneShade}
      />
      <path d="M212 166L288 176V181L212 171Z" fill={p.roof} />
      <Sash x={238} y={186} w={16} h={16} frame={CREAM_LIGHT} state={glassOf(worn)} muntins="none">
        {!worn && <Sink x={246} y={198} w={10} />}
      </Sash>
      <rect x="262" y="192" width="14" height="36" rx="1" fill={p.frame} />
      <circle cx="273" cy="211" r="1" fill={worn ? GRAY : BRASS} />
      {worn ? (
        <>
          <Grime streaks="M222 176v40M280 178v30" />
          <Boards x={238} y={186} w={16} h={16} />
          <Overgrowth x={278} y={236} h={34} flip />
        </>
      ) : (
        <WaterPipe d="M232 236v-20h6" valve={[232, 224]} />
      )}
    </g>
  );
}

const GABLE_BOARDS = Array.from({ length: 17 }, (_, i) => {
  const x = 86 + i * 8;
  const top = 128 - 56 * (1 - Math.abs(x - 150) / 70);
  return `M${x} ${top.toFixed(1)}V128`;
}).join("");

function BarberBody({ p, worn }: { p: BarberPaint; worn?: boolean }) {
  return (
    <g>
      <path d="M80 128L150 72L220 128Z" fill={p.gable} />
      <path d={GABLE_BOARDS} stroke={p.gableLine} strokeWidth="1.2" />
      <Sash
        x={140}
        y={94}
        w={20}
        h={22}
        frame={CREAM_LIGHT}
        state={glassOf(worn)}
        muntins="cross"
      />
      <path
        d="M70 136L150 68L230 136"
        stroke={p.roof}
        strokeWidth="9"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M72 132L150 66L228 132"
        stroke={CEDAR_LIGHT}
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <rect x="80" y="128" width="140" height="98" fill={p.wall} />
      <path
        d={Array.from({ length: 13 }, (_, i) => `M80 ${134 + i * 7}h140`).join("")}
        stroke={p.siding}
        strokeWidth="1.2"
      />
      <rect x="214" y="128" width="6" height="98" fill={BROWN} opacity="0.1" />
      <Fieldstone
        x={80}
        y={226}
        w={140}
        h={10}
        course={5}
        stone={p.stone}
        mortar={p.mortar}
        shade={p.stoneShade}
      />
      <rect x="90" y="134" width="120" height="16" rx="2" fill={CREAM} />
      <rect x="92" y="136" width="116" height="12" rx="1.4" fill={p.sign} />
      <rect x="90" y="156" width="66" height="58" rx="1" fill={p.frame} />
      <Sash x={94} y={160} w={58} h={46} frame={p.frame} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="94" y="160" width="58" height="46" fill="#efe4d2" />
            <rect x="98" y="164" width="50" height="14" rx="1" fill={POND_LIGHT} />
            <path d="M102 166l6 10M128 166l5 9" stroke="white" strokeWidth="1" opacity="0.5" />
            <rect x="96" y="179" width="54" height="2" fill={CEDAR} />
            <path d="M108 204h10l-2-8h-6z" fill={CHROME} />
            <rect x="104" y="190" width="18" height="7" rx="2" fill={MAPLE} />
            <rect x="106" y="182" width="14" height="10" rx="3" fill={MAPLE} />
            <path d="M104 193h18" stroke={CREAM_LIGHT} strokeWidth="1" />
            <rect x="101" y="189" width="4" height="2" rx="1" fill={CHROME} />
            <rect x="121" y="189" width="4" height="2" rx="1" fill={CHROME} />
            <Sink x={140} y={192} w={12} />
          </>
        )}
      </Sash>
      <rect x="90" y="206" width="66" height="8" fill={CREAM} />
      <rect x="166" y="158" width="30" height="68" rx="1" fill={CREAM} />
      <rect x="169" y="161" width="24" height="65" fill={p.door} />
      <rect x="172" y="166" width="18" height="26" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <circle cx="189" cy="204" r="1.4" fill={worn ? GRAY : BRASS} />
      {worn && (
        <>
          <Boards x={140} y={94} w={20} h={22} />
          <CrackedPane x={118} y={160} w={34} h={46} />
          <Boards x={172} y={166} w={18} h={26} />
          <MissingShingles x={184} y={101} w={16} h={6} angle={40} />
          <MissingShingles x={100} y={97} w={14} h={6} angle={-40} />
          <path d="M100 168l12 14-6 6 10 12" stroke={GRAY_LIGHT} strokeWidth="1" fill="none" />
          <Overgrowth x={84} y={236} h={44} />
          <Grime streaks="M86 132v40M160 156v4M212 134v60" flecks={[[200, 150]]} />
        </>
      )}
    </g>
  );
}

function BarberPole({ lit, glow }: { lit: boolean; glow?: string }) {
  const red = lit ? MAPLE : "#b9a49a";
  const blue = lit ? "#3f5f86" : "#9aa0a6";
  return (
    <g>
      {lit && glow && <GlowSpot cx={206} cy={158} r={18} glow={glow} />}
      <path d="M200 182h-4" stroke={lit ? CHROME : GRAY} strokeWidth="2" />
      <rect x="201" y="160" width="10" height="4" rx="1.4" fill={lit ? CHROME : GRAY} />
      <circle cx="206" cy="155.6" r="5" fill={lit ? GLOW_SOFT : GRAY_LIGHT} />
      {lit && <circle cx="206" cy="155.6" r="2.4" fill={GLOW_DEEP} />}
      <rect x="202" y="164" width="8" height="34" fill={CREAM_LIGHT} />
      {[168, 176, 184, 192].map((y) => (
        <g key={y}>
          <path d={`M202 ${y}L210 ${y - 4}V${y - 1.4}L202 ${y + 2.6}Z`} fill={red} />
          <path d={`M202 ${y + 4}L210 ${y}V${y + 2.6}L202 ${y + 6.6}Z`} fill={blue} />
        </g>
      ))}
      <path d="M203.4 165v32" stroke="white" strokeWidth="1" opacity={lit ? 0.7 : 0.3} />
      <rect x="201" y="198" width="10" height="4" rx="1.4" fill={lit ? CHROME : GRAY} />
      <circle cx="206" cy="204" r="1.6" fill={lit ? CHROME : GRAY} />
      {!lit && (
        <path d="M204 170l3 6-2 4" stroke="white" strokeWidth="0.7" fill="none" opacity="0.6" />
      )}
    </g>
  );
}

/** Building 7: Al's Barber Shop, a front-gabled clapboard shop with a striped barber pole. */
export function AlsBarberShop({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;
  return (
    <BuildingSvg name="Al's Barber Shop" ids={ids} svg={svg}>
      <BarberAnnex p={BARBER_WORN} worn />
      <BarberBody p={BARBER_WORN} worn />
      <BarberPole lit={false} />

      <g {...overlay(4)}>
        <BarberAnnex p={BARBER} />
      </g>
      <g {...overlay(3)}>
        <BarberBody p={BARBER} />
      </g>
      <g {...overlay(1)}>
        <WindowGlow x={94} y={160} w={58} h={46} glow={glow} pendants={2} />
        <WindowGlow x={140} y={94} w={20} h={22} glow={glow} pendants={0} />
      </g>
      <g {...overlay(2)}>
        <BarberPole lit glow={glow} />
      </g>
      <g {...overlay(5)}>
        <rect x="128" y="172" width="12" height="7" rx="2" fill={CREAM} />
        <circle cx="131.4" cy="175.4" r="2" fill={CEDAR} />
        <path d="M135 174h3.4M135 176.4h3.4" stroke={CEDAR_DARK} strokeWidth="0.7" />
        <SoundWaves x={141} y={174} s={0.5} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={84} y={146} dir={-1} s={0.8} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={124} y={161} r={3} />
      </g>

      <WornStreet clutter={ids.clutter()}>
        <g transform="rotate(6 93 137)">
          <rect x="92" y="136" width="116" height="12" rx="1.4" fill={BARBER_WORN.sign} />
          <text
            x="150"
            y="145.4"
            textAnchor="middle"
            fontSize="7.4"
            fontWeight="800"
            fill={GRAY_LIGHT}
            opacity="0.55"
            fontFamily={SERIF}
          >
            AL S BA BER SH P
          </text>
        </g>
        <g transform="rotate(5 92 152)">
          <StripedAwning
            x={92}
            y={152}
            w={62}
            h={8}
            stripes={8}
            a={MAPLE}
            b={CREAM_LIGHT}
            lean={4}
            worn
          />
        </g>
      </WornStreet>
      <g {...overlay(8)}>
        <FreshSidewalk />
        <text
          x="150"
          y="145.4"
          textAnchor="middle"
          fontSize="7.4"
          fontWeight="800"
          letterSpacing="0.5"
          textLength="104"
          lengthAdjust="spacingAndGlyphs"
          fill={CREAM_LIGHT}
          fontFamily={SERIF}
        >
          AL&apos;S BARBER SHOP
        </text>
        <StripedAwning x={92} y={152} w={62} h={8} stripes={8} a={MAPLE} b={CREAM_LIGHT} lean={4} />
        <rect x="174" y="172" width="14" height="6" rx="1" fill={CREAM_LIGHT} />
        <text
          x="181"
          y="176.6"
          textAnchor="middle"
          fontSize="3.6"
          fontWeight="800"
          fill={MAPLE_DARK}
          fontFamily="inherit"
        >
          OPEN
        </text>
        <AlarmBell x={228} y={190} s={0.7} />
        <Bench x={56} y={248} />
        <Shrub x={30} y={242} r={8} flowers={[CORAL, GOLD]} />
        <Shrub x={296} y={242} r={8} flowers={[MAPLE, GOLD]} />
        <CedarTree x={306} y={246} scale={0.5} />
      </g>
    </BuildingSvg>
  );
}

function WornStreet({
  clutter,
  children,
}: {
  clutter: ReturnType<BuildingIds["clutter"]>;
  children?: ReactNode;
}) {
  return (
    <g>
      <WornSidewalk />
      <g {...clutter}>
        {children}
        <Weeds
          spots={[
            [40, 238, 1.1],
            [52, 240, 0.8],
            [130, 238, 0.9],
            [176, 237, 0.7],
            [210, 238, 0.8],
            [250, 238, 1.2],
            [262, 240, 0.8],
            [300, 238, 1.1],
            [18, 240, 1],
            [94, 246, 0.6],
            [196, 249, 0.6],
          ]}
        />
        <Litter />
      </g>
    </g>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Millbrook Post Office
 * --------------------------------------------------------------------------------------------*/

const POST = {
  stone: "#d3cdbf",
  stoneLine: MILLSTONE,
  cornice: CREAM,
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  frame: POND_DARK,
  door: POND_DARK,
  roof: CEDAR_DARK,
  wing: CEDAR_LIGHT,
  batten: CEDAR,
  step: CREAM_SHADE,
  fieldstone: MILLSTONE_LIGHT,
  fieldMortar: MILLSTONE,
  fieldShade: MILLSTONE_DARK,
};
type PostPaint = typeof POST;
const POST_WORN = wornPaint(POST);
const POST_WINDOWS = [76, 102, 200, 226];

function PostWing({ p, worn }: { p: PostPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="24" y="174" width="42" height="54" fill={p.wing} />
      <path
        d="M28 174v54M35 174v54M42 174v54M49 174v54M56 174v54"
        stroke={p.batten}
        strokeWidth="1.4"
      />
      <path d="M20 168L68 172V177L20 173Z" fill={p.roof} />
      <Sash x={34} y={186} w={14} h={14} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && <Sink x={41} y={196} w={9} />}
      </Sash>
      <rect x="18" y="226" width="48" height="10" rx="1" fill={worn ? "#b3a690" : WOOD} />
      <rect x="18" y="232" width="48" height="4" fill={worn ? "#9a8e79" : WOOD_DARK} />
      {worn ? (
        <>
          <Grime streaks="M30 178v40M60 178v30" />
          <Boards x={34} y={186} w={14} h={14} />
          <Overgrowth x={26} y={226} h={30} />
        </>
      ) : (
        <WaterPipe d="M60 226v-16h-8" valve={[60, 218]} />
      )}
    </g>
  );
}

function BrassLamp({ x, lit, glow }: { x: number; lit: boolean; glow?: string }) {
  const metal = lit ? BRASS : GRAY;
  return (
    <g>
      {lit && glow && <GlowSpot cx={x} cy={202} r={16} glow={glow} />}
      <rect x={x - 1.2} y="206" width="2.4" height="20" fill={metal} />
      <rect x={x - 3} y="204" width="6" height="2.6" rx="1" fill={metal} />
      <circle cx={x} cy="200" r="4.4" fill={lit ? GLOW_SOFT : "#a29d93"} />
      {lit && <circle cx={x} cy="200.6" r="2" fill={GLOW_DEEP} />}
      <path d={`M${x - 2} 195.4h4`} stroke={metal} strokeWidth="1.4" strokeLinecap="round" />
      {lit && (
        <path
          d={`M${x - 2.4} 199a2.6 2.6 0 0 1 1.6-2.4`}
          stroke="white"
          strokeWidth="0.8"
          fill="none"
        />
      )}
    </g>
  );
}

function PostBody({ p, worn }: { p: PostPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="64" y="124" width="192" height="102" fill={p.stone} />
      <BrickCourses
        x={64}
        y={140}
        w={192}
        h={86}
        color={p.stoneLine}
        course={8}
        brick={20}
        opacity={0.5}
      />
      <rect x="250" y="124" width="6" height="102" fill={BROWN} opacity="0.1" />
      <rect x="124" y="104" width="72" height="22" fill={p.stone} />
      <path d="M118 106L160 82L202 106Z" fill={p.cornice} />
      <path d="M126 104L160 86L194 104Z" fill={p.trimShade} />
      <circle cx="160" cy="97" r="4.4" fill={worn ? GRAY : GOLD} />
      <path d="M156 97h8M160 93v8" stroke={worn ? GRAY_LIGHT : CREAM_LIGHT} strokeWidth="0.8" />
      <rect x="120" y="105" width="80" height="4" rx="1" fill={p.cornice} />
      <rect x="60" y="120" width="200" height="6" rx="1" fill={p.cornice} />
      <rect x="64" y="128" width="192" height="12" fill={p.trim} />
      <text
        x="160"
        y="136.8"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="800"
        letterSpacing="0.8"
        textLength="160"
        lengthAdjust="spacingAndGlyphs"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        {worn ? "UNI ED STATES POST OFF CE" : "UNITED STATES POST OFFICE"}
      </text>
      {POST_WINDOWS.map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y="154" width="24" height="4" rx="1" fill={p.trim} />
          <rect x={x + 7} y="152" width="4" height="6" fill={p.trimShade} />
          <Sash x={x} y={160} w={18} h={44} frame={p.trim} state={glassOf(worn)} muntins="grid">
            {!worn && i === 0 && <Sink x={x + 9} y={194} w={10} />}
            {!worn && i === 1 && (
              <path
                d={`M${x} 196h18M${x + 2} 196v8M${x + 16} 196v8`}
                stroke={CEDAR}
                strokeWidth="1.4"
              />
            )}
          </Sash>
          <rect x={x - 3} y="205" width="24" height="3.4" rx="1" fill={p.trimShade} />
        </g>
      ))}
      <path d="M146 178a14 14 0 0 1 28 0z" fill={p.trim} />
      <path d="M149 178a11 11 0 0 1 22 0z" fill={worn ? "#7d786e" : GLOW_SOFT} />
      <path d="M160 167v11M152 171l8 7 8-7" stroke={p.trim} strokeWidth="1" fill="none" />
      <rect x="146" y="178" width="28" height="48" fill={p.trim} />
      <rect x="149" y="180" width="10.6" height="46" fill={p.door} />
      <rect x="160.4" y="180" width="10.6" height="46" fill={p.door} />
      <rect x="151" y="184" width="6.6" height="18" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <rect x="162.4" y="184" width="6.6" height="18" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <rect x="152" y="208" width="5" height="2" rx="0.6" fill={worn ? GRAY : BRASS} />
      <rect x="163" y="208" width="5" height="2" rx="0.6" fill={worn ? GRAY : BRASS} />
      <Fieldstone
        x={64}
        y={226}
        w={192}
        h={10}
        course={5}
        stone={p.fieldstone}
        mortar={p.fieldMortar}
        shade={p.fieldShade}
      />
      <rect x="132" y="226" width="56" height="4" fill={p.step} />
      <rect x="128" y="230" width="64" height="6" fill={p.trim} />
      {worn && (
        <>
          <Boards x={202} y={160} w={14} h={44} />
          <Boards x={149} y={184} w={22} h={22} />
          <Boards x={76} y={160} w={18} h={44} />
          <CrackedPane x={226} y={160} w={18} h={44} />
          <CrackedPane x={102} y={160} w={18} h={22} />
          <Overgrowth x={68} y={236} h={64} />
          <Overgrowth x={252} y={236} h={44} flip />
          <Overgrowth x={128} y={230} h={20} flip />
          <Grime
            streaks="M70 128v60M120 140v40M196 140v60M246 128v70"
            flecks={[
              [90, 214],
              [240, 150],
            ]}
          />
        </>
      )}
    </g>
  );
}

function Mailbox({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="8" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 5} ${y}v-4M${x + 5} ${y}v-4`} stroke="#3f5f86" strokeWidth="1.6" />
      <path d={`M${x - 7} ${y - 4}v-14a7 5 0 0 1 14 0v14z`} fill="#3f5f86" />
      <path d={`M${x - 7} ${y - 18}a7 5 0 0 1 14 0z`} fill={BRICK} />
      <rect x={x - 4.4} y={y - 15.4} width="8.8" height="2" rx="0.6" fill={CREAM_LIGHT} />
      <text
        x={x}
        y={y - 8}
        textAnchor="middle"
        fontSize="2.8"
        fontWeight="800"
        fill={CREAM_LIGHT}
        fontFamily="inherit"
      >
        U.S. MAIL
      </text>
    </g>
  );
}

/** Building 8: Millbrook Post Office, a small dressed-stone civic block with brass door lamps. */
export function MillbrookPostOffice({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;
  return (
    <BuildingSvg name="Millbrook Post Office" ids={ids} svg={svg}>
      <PostWing p={POST_WORN} worn />
      <PostBody p={POST_WORN} worn />
      <BrassLamp x={136} lit={false} />
      <BrassLamp x={184} lit={false} />

      <g {...overlay(4)}>
        <PostWing p={POST} />
      </g>
      <g {...overlay(3)}>
        <PostBody p={POST} />
      </g>
      <g {...overlay(1)}>
        {POST_WINDOWS.map((x) => (
          <WindowGlow key={x} x={x} y={160} w={18} h={44} glow={glow} />
        ))}
        <path d="M149 178a11 11 0 0 1 22 0z" fill={GLOW_DEEP} opacity="0.5" />
      </g>
      <g {...overlay(2)}>
        <BrassLamp x={136} lit glow={glow} />
        <BrassLamp x={184} lit glow={glow} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={235} y={190} s={0.6} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={22} y={186} dir={-1} s={0.8} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={111} y={161} r={3} />
      </g>

      <WornStreet clutter={ids.clutter()}>
        <g transform="rotate(5 290 236)">
          <Flagpole x={290} top={62} worn />
          <path d="M291 64c4 30 2 60-2 90" stroke={GRAY} strokeWidth="0.8" fill="none" />
        </g>
      </WornStreet>
      <g {...overlay(8)}>
        <FreshSidewalk />
        <Flagpole x={290} top={62} />
        <Flag x={291} y={64} w={26} />
        <AlarmBell x={236} y={146} s={0.66} />
        <Mailbox x={210} y={250} />
        <Shrub x={92} y={240} r={9} flowers={[GOLD, CORAL]} />
        <Shrub x={230} y={240} r={9} flowers={[CORAL, GOLD]} />
        <path d="M70 230h50M200 230h50" stroke="white" strokeWidth="0.8" opacity="0.5" />
        <CedarTree x={308} y={248} scale={0.5} />
      </g>
    </BuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Starlight Diner
 * --------------------------------------------------------------------------------------------*/

const DINER = {
  steel: CHROME,
  steelLine: "#cfcac0",
  steelShade: "#b9b4aa",
  band: TURQUOISE_DEEP,
  bandLight: TURQUOISE,
  skirt: "#e9a3b4",
  skirtLine: "#d58a9c",
  roof: "#d9d4ca",
  frame: "#8f9a97",
  annex: CREAM,
  annexLine: CREAM_SHADE,
  vestibule: CREAM_LIGHT,
};
type DinerPaint = typeof DINER;
const DINER_WORN = wornPaint(DINER);
const DINER_BODY =
  "M60 136H232a24 24 0 0 1 24 24V214a10 10 0 0 1-10 10H46a10 10 0 0 1-10-10V160a24 24 0 0 1 24-24Z";
const DINER_PANES: [number, number][] = [
  [50, 82],
  [180, 64],
];

function DinerAnnex({ p, worn }: { p: DinerPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="246" y="150" width="54" height="86" fill={p.annex} />
      <BrickCourses
        x={246}
        y={150}
        w={54}
        h={86}
        color={p.annexLine}
        course={7}
        brick={16}
        opacity={0.8}
      />
      <rect x="244" y="146" width="58" height="5" rx="1" fill={p.steelShade} />
      <rect x="282" y="126" width="8" height="20" fill={p.steelShade} />
      <rect x="280" y="122" width="12" height="5" rx="1" fill={p.steel} />
      <Sash x={266} y={166} w={24} h={18} frame={p.frame} state={glassOf(worn)} muntins="vertical">
        {!worn && (
          <>
            <Sink x={272} y={180} w={10} />
            <Sink x={284} y={180} w={10} />
          </>
        )}
      </Sash>
      <rect x="270" y="196" width="18" height="40" rx="1" fill={p.frame} />
      {worn ? (
        <>
          <Grime streaks="M252 154v60M296 160v50" />
          <CrackedPane x={266} y={166} w={24} h={18} />
          <Overgrowth x={298} y={236} h={52} flip />
        </>
      ) : (
        <WaterPipe d="M262 236v-30h4" valve={[262, 220]} />
      )}
    </g>
  );
}

function DinerBody({ p, worn }: { p: DinerPaint; worn?: boolean }) {
  return (
    <g>
      <path d="M48 138c18-14 178-14 196 0z" fill={p.roof} />
      <path d={DINER_BODY} fill={p.steel} />
      <path
        d={Array.from({ length: 7 }, (_, i) => `M40 ${202 + i * 3}H252`).join("")}
        stroke={p.steelLine}
        strokeWidth="1"
      />
      <rect x="36" y="188" width="220" height="8" fill={p.band} />
      <path d="M36 189.6H256" stroke={p.bandLight} strokeWidth="1.4" />
      {DINER_PANES.map(([x, w]) => (
        <g key={x}>
          <rect x={x - 3} y="147" width={w + 6} height="38" rx="8" fill={p.frame} />
          <Sash x={x} y={150} w={w} h={32} frame={p.frame} state={glassOf(worn)} muntins="none">
            {!worn && (
              <>
                <rect x={x} y="150" width={w} height="32" fill="#f3e3d4" />
                {Array.from({ length: Math.floor(w / 20) }, (_, i) => (
                  <g key={i}>
                    <rect x={x + 3 + i * 20} y="166" width="5" height="16" rx="2" fill={CORAL} />
                    <rect x={x + 15 + i * 20} y="166" width="5" height="16" rx="2" fill={CORAL} />
                    <rect x={x + 7 + i * 20} y="172" width="9" height="2" fill={CHROME} />
                  </g>
                ))}
              </>
            )}
          </Sash>
          <path
            d={Array.from(
              { length: Math.floor(w / 16) },
              (_, i) => `M${x + 16 + i * 16} 150v32`,
            ).join("")}
            stroke={p.frame}
            strokeWidth="1.6"
          />
        </g>
      ))}
      <rect x="40" y="224" width="212" height="12" fill={p.skirt} />
      <path
        d={Array.from({ length: 21 }, (_, i) => `M${46 + i * 10} 224v12`).join("")}
        stroke={p.skirtLine}
        strokeWidth="0.9"
      />
      <rect x="136" y="142" width="40" height="94" rx="2" fill={p.vestibule} />
      <rect x="132" y="138" width="48" height="6" rx="2" fill={p.steelShade} />
      <rect x="144" y="160" width="24" height="66" rx="1" fill={p.frame} />
      <rect x="147" y="164" width="18" height="38" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <path d="M149 210h14" stroke={p.steelShade} strokeWidth="1.6" strokeLinecap="round" />
      <rect x="140" y="226" width="32" height="10" fill={p.steelShade} />
      <path d="M142 230h28" stroke={p.steel} strokeWidth="1" />
      {worn && (
        <>
          <Boards x={196} y={150} w={30} h={32} />
          <CrackedPane x={50} y={150} w={44} h={32} />
          <Boards x={147} y={164} w={18} h={38} />
          <rect x="96" y="224" width="20" height="12" fill={HOLE} opacity="0.75" />
          <rect x="176" y="226" width="10" height="10" fill={HOLE} opacity="0.6" />
          <Overgrowth x={42} y={236} h={26} />
          <path d="M70 152l8 12-5 4 7 10" stroke={GRAY_LIGHT} strokeWidth="1" fill="none" />
          <path
            d="M90 206c4 2 6 6 4 9-4-1-6-4-4-9zM210 210c3 1 5 4 4 7-3 0-5-3-4-7z"
            fill={GRAY}
            opacity="0.4"
          />
          <Grime streaks="M60 186v30M120 190v30M230 186v30" />
        </>
      )}
    </g>
  );
}

function Starburst({
  x,
  y,
  r,
  lit,
  neon,
}: {
  x: number;
  y: number;
  r: number;
  lit: boolean;
  neon?: string;
}) {
  const d = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const len = i % 2 ? r * 0.6 : r;
    return `M${(x + Math.cos(a) * r * 0.2).toFixed(2)} ${(y + Math.sin(a) * r * 0.2).toFixed(2)}L${(x + Math.cos(a) * len).toFixed(2)} ${(y + Math.sin(a) * len).toFixed(2)}`;
  }).join("");
  return (
    <g>
      {lit && neon && <path d={d} stroke={TURQUOISE} strokeWidth="3.4" filter={`url(#${neon})`} />}
      <path d={d} stroke={lit ? TURQUOISE : GRAY} strokeWidth="1.6" strokeLinecap="round" />
      {lit && <path d={d} stroke={TURQUOISE_SOFT} strokeWidth="0.6" strokeLinecap="round" />}
      <circle cx={x} cy={y} r={r * 0.18} fill={lit ? NEON_PINK : GRAY} />
      {lit && <circle cx={x} cy={y} r={r * 0.08} fill={NEON_PINK_SOFT} />}
    </g>
  );
}

function DinerSign({ lit, bulbs, neon }: { lit: boolean; bulbs: boolean; neon?: string }) {
  const face = lit || bulbs ? "#24504c" : "#7d7b74";
  return (
    <g>
      <path
        d="M96 124V100M204 124V100"
        stroke={lit || bulbs ? MILLSTONE_DARK : GRAY}
        strokeWidth="2.4"
      />
      <rect x="66" y="66" width="168" height="36" rx="12" fill={lit || bulbs ? CHROME : GRAY} />
      <rect x="69" y="69" width="162" height="30" rx="10" fill={face} />
      {bulbs &&
        Array.from({ length: 17 }, (_, i) => (
          <g key={i}>
            <circle cx={78 + i * 9} cy="71.4" r="1" fill={GLOW_SOFT} />
            <circle cx={78 + i * 9} cy="96.6" r="1" fill={GLOW_SOFT} />
          </g>
        ))}
      <NeonWord
        x={146}
        y={91}
        text="STARLIGHT"
        size={17}
        width={120}
        lit={lit}
        neon={neon}
        font={SERIF}
      />
      <Starburst x={222} y={66} r={14} lit={lit} neon={neon} />
      <Starburst x={78} y={100} r={8} lit={lit} neon={neon} />
      <rect x="128" y="104" width="44" height="12" rx="6" fill={lit || bulbs ? CHROME : GRAY} />
      <rect x="130" y="106" width="40" height="8" rx="4" fill={face} />
      <NeonWord
        x={150}
        y={112.6}
        text="DINER"
        size={7}
        width={26}
        lit={lit}
        neon={neon}
        tube={TURQUOISE}
        core={TURQUOISE_SOFT}
      />
    </g>
  );
}

/** Building 9: the Starlight Diner, a streamlined steel diner under a pink-and-turquoise sign. */
export function StarlightDiner({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay } = ids;
  return (
    <BuildingSvg name="Starlight Diner" ids={ids} svg={svg}>
      <DinerAnnex p={DINER_WORN} worn />
      <DinerBody p={DINER_WORN} worn />

      <g {...overlay(4)}>
        <DinerAnnex p={DINER} />
      </g>
      <g {...overlay(3)}>
        <DinerBody p={DINER} />
        <Sink x={234} y={178} w={10} />
      </g>
      <g {...overlay(1)}>
        {DINER_PANES.map(([x, w]) => (
          <WindowGlow
            key={x}
            x={x}
            y={150}
            w={w}
            h={32}
            glow={glow}
            pendants={Math.round(w / 22)}
          />
        ))}
      </g>
      <g {...overlay(5)}>
        <Intercom x={186} y={210} s={0.6} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={46} y={132} dir={-1} s={0.8} />
      </g>
      <g {...overlay(7)}>
        <HeatDetector x={120} y={151} r={3} />
      </g>

      <WornStreet clutter={ids.clutter()}>
        <g transform="rotate(7 96 102)" opacity={ids.jobs >= 2 ? 0 : 1}>
          <DinerSign lit={false} bulbs={false} />
        </g>
      </WornStreet>
      <g {...overlay(2)}>
        <g opacity={ids.jobs >= 8 ? 0 : 1} style={{ transition: "opacity 600ms ease" }}>
          <DinerSign lit={false} bulbs />
        </g>
      </g>
      <g {...overlay(8)}>
        <FreshSidewalk />
        <DinerSign lit bulbs neon={neon} />
        <GlowSpot cx={150} cy={86} r={60} glow={glow} />
        <path
          d="M44 200H248M60 140c40-4 140-4 172 0"
          stroke="white"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <AlarmBell x={256} y={196} s={0.66} />
        <Shrub x={30} y={242} r={8} flowers={[NEON_PINK, GOLD]} />
        <Shrub x={110} y={242} r={7} flowers={[CORAL, GOLD]} />
        <Shrub x={210} y={242} r={7} flowers={[NEON_PINK, CORAL]} />
        <CedarTree x={308} y={248} scale={0.5} />
      </g>
    </BuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Cedar Hollow School
 * --------------------------------------------------------------------------------------------*/

const SCHOOL = {
  brick: "#b5563f",
  mortar: "#ecd3bb",
  roof: CEDAR,
  roofLine: CEDAR_DARK,
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  door: POND_DARK,
  cupola: CREAM_LIGHT,
  cupolaRoof: CEDAR_DARK,
  wing: CEDAR_LIGHT,
  batten: CEDAR,
  stone: MILLSTONE_LIGHT,
  mortarStone: MILLSTONE,
  stoneShade: MILLSTONE_DARK,
};
type SchoolPaint = typeof SCHOOL;
const SCHOOL_WORN = wornPaint(SCHOOL);
const SCHOOL_WINDOWS = [72, 100, 200, 228];

const ROOF_COURSES = (() => {
  let d = "";
  for (let y = 98, row = 0; y < 136; y += 6, row++) {
    const inset = ((136 - y) * 46) / 44;
    const left = 48 + inset;
    const right = 272 - inset;
    d += `M${left.toFixed(1)} ${y}H${right.toFixed(1)}`;
    for (let x = left + (row % 2 ? 3 : 6); x < right - 2; x += 5.4)
      d += `M${x.toFixed(1)} ${y - 6}v6`;
  }
  return d;
})();

function SchoolWing({ p, worn }: { p: SchoolPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="258" y="174" width="44" height="62" fill={p.wing} />
      <path
        d="M262 174v54M269 174v54M276 174v54M283 174v54M290 174v54M297 174v54"
        stroke={p.batten}
        strokeWidth="1.4"
      />
      <path d="M254 168L306 176V181L254 173Z" fill={p.cupolaRoof} />
      <Sash x={272} y={186} w={16} h={16} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && <Sink x={280} y={198} w={10} />}
      </Sash>
      <Fieldstone
        x={258}
        y={228}
        w={44}
        h={8}
        course={4}
        stone={p.stone}
        mortar={p.mortarStone}
        shade={p.stoneShade}
      />
      {worn ? (
        <>
          <Grime streaks="M264 178v40M298 180v30" />
          <Boards x={272} y={186} w={16} h={16} />
          <Overgrowth x={300} y={236} h={44} flip />
        </>
      ) : (
        <WaterPipe d="M296 228v-24h-6" valve={[296, 216]} />
      )}
    </g>
  );
}

function SchoolBody({ p, worn }: { p: SchoolPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="58" y="132" width="204" height="94" fill={p.brick} />
      <BrickCourses x={58} y={132} w={204} h={94} color={p.mortar} />
      <path d="M48 136L94 92H226L272 136Z" fill={p.roof} />
      <path d={ROOF_COURSES} stroke={p.roofLine} strokeWidth="0.8" opacity="0.5" />
      <path d="M46 136H274" stroke={p.roofLine} strokeWidth="3" />
      <path d="M94 92H226" stroke={CEDAR_LIGHT} strokeWidth="1.2" opacity="0.6" />
      {SCHOOL_WINDOWS.map((x, i) => (
        <g key={x}>
          <rect x={x - 3} y="150" width="26" height="4" rx="1" fill={p.trim} />
          <Sash x={x} y={156} w={20} h={48} frame={p.trim} state={glassOf(worn)} muntins="grid">
            {!worn && i === 1 && (
              <>
                <rect x={x + 2} y={160} width="16" height="9" fill="#3f5a4c" />
                <path d={`M${x + 4} 163h8M${x + 4} 166h5`} stroke={CREAM_LIGHT} strokeWidth="0.6" />
              </>
            )}
            {!worn && i === 3 && (
              <>
                <rect x={x + 2} y={160} width="16" height="9" fill="#3f5a4c" />
                <path d={`M${x + 4} 163h10`} stroke={CREAM_LIGHT} strokeWidth="0.6" />
              </>
            )}
          </Sash>
          <rect x={x - 3} y="205" width="26" height="3.4" rx="1" fill={p.trimShade} />
        </g>
      ))}
      <Fieldstone
        x={58}
        y={226}
        w={204}
        h={10}
        course={5}
        stone={p.stone}
        mortar={p.mortarStone}
        shade={p.stoneShade}
      />
      <rect x="134" y="144" width="52" height="82" fill={p.brick} />
      <BrickCourses x={134} y={144} w={52} h={82} color={p.mortar} />
      <path d="M128 146L160 118L192 146Z" fill={p.trim} />
      <path d="M134 144L160 122L186 144Z" fill={p.trimShade} />
      <text
        x="160"
        y="140"
        textAnchor="middle"
        fontSize="6"
        fontWeight="800"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        1921
      </text>
      <rect x="136" y="148" width="48" height="10" rx="1.4" fill={p.trim} />
      <text
        x="160"
        y="155"
        textAnchor="middle"
        fontSize="4.6"
        fontWeight="800"
        textLength="42"
        lengthAdjust="spacingAndGlyphs"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        {worn ? "CED R HOLL W SCH OL" : "CEDAR HOLLOW SCHOOL"}
      </text>
      <rect x="148" y="166" width="24" height="60" rx="1" fill={p.trim} />
      <rect x="151" y="174" width="18" height="52" fill={p.door} />
      <rect x="151" y="168" width="18" height="5" fill={worn ? "#7d786e" : GLOW_SOFT} />
      <rect x="154" y="178" width="12" height="16" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <circle cx="166" cy="204" r="1.2" fill={worn ? GRAY : BRASS} />
      <rect x="140" y="226" width="40" height="4" fill={p.trimShade} />
      <rect x="136" y="230" width="48" height="6" fill={p.trim} />
      {worn && (
        <>
          <Boards x={200} y={156} w={20} h={48} />
          <Boards x={72} y={156} w={20} h={48} />
          <CrackedPane x={228} y={156} w={20} h={48} />
          <CrackedPane x={100} y={156} w={20} h={24} />
          <MissingShingles x={100} y={99} w={18} h={7} />
          <MissingShingles x={186} y={111} w={16} h={7} />
          <MissingShingles x={66} y={125} w={14} h={6} />
          <MissingShingles x={232} y={123} w={14} h={6} />
          <Overgrowth x={62} y={236} h={74} />
          <Overgrowth x={136} y={230} h={30} />
          <Grime
            streaks="M64 140v60M126 140v40M194 140v50M256 140v70"
            flecks={[
              [90, 214],
              [250, 150],
            ]}
          />
        </>
      )}
    </g>
  );
}

function Cupola({
  p,
  bell,
  lit,
  glow,
}: {
  p: SchoolPaint;
  bell: string;
  lit?: boolean;
  glow?: string;
}) {
  return (
    <g>
      <rect x="148" y="76" width="24" height="18" fill={p.cupola} />
      <path d="M151 80h18M151 84h18M151 88h18" stroke={p.trimShade} strokeWidth="1.2" />
      <rect x="146" y="74" width="28" height="3" rx="1" fill={p.trimShade} />
      <rect x="148" y="56" width="24" height="18" fill={lit ? GLOW_SOFT : "#6f665c"} />
      {lit && glow && <GlowSpot cx={160} cy={64} r={18} glow={glow} />}
      <path d={`M155 70c0-6 2-9 5-9s5 3 5 9z`} fill={bell} />
      <rect x="154" y="70" width="12" height="1.8" rx="0.8" fill={bell} />
      <circle cx="160" cy="72.6" r="1.2" fill={bell} />
      <rect x="148" y="56" width="3" height="18" fill={p.cupola} />
      <rect x="169" y="56" width="3" height="18" fill={p.cupola} />
      <rect x="146" y="54" width="28" height="3" rx="1" fill={p.trimShade} />
      <path d="M144 55L160 36L176 55Z" fill={p.cupolaRoof} />
      <path d="M160 36L176 55H170Z" fill={BROWN} opacity="0.2" />
      <path
        d="M160 36v-8M156 30h8"
        stroke={lit ? BRASS : GRAY}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </g>
  );
}

function Hopscotch() {
  return (
    <g stroke={CREAM_LIGHT} strokeWidth="0.9" fill="none" opacity="0.9">
      <path d="M220 248h10v-4h-10zM220 244h10v-4h-10zM216 240h9v-3h-9zM225 240h9v-3h-9z" />
      <path d="M220 237h10v-2.4h-10z" />
    </g>
  );
}

function Wagon({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="10" ry="1.6" fill={SHADOW} />
      <rect x={x - 9} y={y - 9} width="18" height="5" rx="1" fill={MAPLE} />
      <path d={`M${x + 9} ${y - 6}l7-6`} stroke={BROWN} strokeWidth="1" strokeLinecap="round" />
      {[x - 5, x + 5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={y - 2.6} r="2.6" fill={TIRE} />
          <circle cx={cx} cy={y - 2.6} r="1" fill={CHROME} />
        </g>
      ))}
    </g>
  );
}

/** Building 10, the top of the hill: Cedar Hollow School, brick under cedar with a bell cupola. */
export function CedarHollowSchool({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;
  return (
    <BuildingSvg name="Cedar Hollow School" ids={ids} svg={svg}>
      <SchoolWing p={SCHOOL_WORN} worn />
      <SchoolBody p={SCHOOL_WORN} worn />
      <Cupola p={SCHOOL_WORN} bell="#8f8f7c" />

      <g {...overlay(4)}>
        <SchoolWing p={SCHOOL} />
      </g>
      <g {...overlay(3)}>
        <SchoolBody p={SCHOOL} />
        <g>
          <rect x="174" y="196" width="7" height="12" rx="1.6" fill={CREAM_LIGHT} />
          <path d="M174 198h7" stroke={CREAM_SHADE} strokeWidth="1" />
          <path d="M177.4 196c0-2 1-3 2-3" stroke={POND} strokeWidth="1" fill="none" />
          <path
            d="M176 194.4c0.6-1.6 1.6-2.6 3-2.8"
            stroke={POND_LIGHT}
            strokeWidth="0.8"
            fill="none"
          />
        </g>
      </g>
      <g {...overlay(1)}>
        {SCHOOL_WINDOWS.map((x) => (
          <WindowGlow key={x} x={x} y={156} w={20} h={48} glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        <Cupola p={SCHOOL} bell="#a3906b" lit glow={glow} />
      </g>
      <g {...overlay(5)}>
        <WallSpeaker x={238} y={186} r={3.4} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={192} y={150} dir={1} s={0.8} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={82} y={157} r={3} />
      </g>

      <WornStreet clutter={ids.clutter()}>
        <g transform="rotate(-6 30 236)">
          <Flagpole x={30} top={70} worn />
        </g>
      </WornStreet>
      <g {...overlay(8)}>
        <FreshSidewalk />
        <Cupola p={SCHOOL} bell={BRASS} lit glow={glow} />
        <path d="M155.6 69c0-5 1.6-7.6 3.6-8.4" stroke={BRASS_LIGHT} strokeWidth="1" fill="none" />
        <Flagpole x={30} top={70} />
        <Flag x={31} y={72} w={24} />
        <AlarmBell x={128} y={178} s={0.66} />
        <Hopscotch />
        <Wagon x={262} y={249} />
        <Shrub x={70} y={240} r={8} flowers={[GOLD, CORAL]} />
        <Shrub x={250} y={240} r={8} flowers={[CORAL, GOLD]} />
        <CedarTree x={306} y={248} scale={0.5} />
        <path d="M60 228h70M190 228h70" stroke="white" strokeWidth="0.8" opacity="0.4" />
      </g>
    </BuildingSvg>
  );
}

export const CEDAR_HOLLOW_MINIS = {
  "als-barber-shop": AlsBarberShop,
  "millbrook-post-office": MillbrookPostOffice,
  "starlight-diner": StarlightDiner,
  "cedar-hollow-school": CedarHollowSchool,
} as const;
