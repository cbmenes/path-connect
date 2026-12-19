import { useBuilding, wornPaint, type BuildingProps } from "./building";
import { Bunting, BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { CrackedPane } from "./cedar-hollow-kit";
import { PalmTree, PeriodSedan } from "./harmony-kit";
import { BROWN, CHROME, GLOW, GLOW_DEEP, GLOW_SOFT, GRAY, SHADOW } from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  Intercom,
  NeonWord,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
} from "./parts";
import { StringLights } from "./riverton-kit";
import { CITY_CREAM, MARQUEE_RED, MIDNIGHT_LIGHT, PACIFIC_SHALLOW } from "./pacific-city";
import {
  CITY_FESTIVE,
  CityBuildingSvg,
  DECO_GLASS_DIM,
  DECO_PAINT,
  DecoFountain,
  DecoPlanter,
  DecoStreetlight,
  NEON_GOLD,
  NEON_RED,
  NEON_TEAL,
  SANS,
  SERIF,
  StoneCracks,
} from "./pacific-city-kit";
import { PerchedGull, Seagull } from "./starlight-beach-kit";

/**
 * Pacific City buildings 37–40 in miniature: the same `0 0 320 280` contract as the full
 * building art (run-down base, `overlay-1`…`overlay-8` in paint order), drawn with fewer details
 * so the town map is complete until each full building lands. Each mini's overlays follow its
 * eight job labels in `pacific-city.ts`; job 1 repaints the building, and job 8 always adds the
 * signature finish and sweeps the sidewalk.
 */

const r2 = (n: number) => +n.toFixed(2);
const GROUND = 232;
const CONDUIT = "#b23a2e";
const HOLE = "#5b4f45";
const BOARD = "#a99c86";
const BOARD_DARK = "#8f826d";
const LIT = "#f6dda4";

function useMini(completedJobs: number) {
  const ids = useBuilding(completedJobs);
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  return { ids, until, palmWear: r2(1 - ids.jobs / 8) };
}

const BASE_PAINT = {
  ...DECO_PAINT,
  door: "#6d5233",
  board: "#f3efe4",
  ink: "#1f2430",
};
type Paint = Record<keyof typeof BASE_PAINT, string>;
const FRESH: Paint = BASE_PAINT;
const WORN: Paint = {
  ...wornPaint(FRESH),
  glass: DECO_GLASS_DIM,
  board: "#c9c3b6",
  ink: "#5d5a55",
};

/** Letters in a single `<text>`, the missing ones left as faint `<tspan>` ghosts. */
function Lettering({
  x,
  y,
  text,
  size,
  fill,
  ghosts = [],
  spacing = 0,
  font = SANS,
  weight = 800,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  fill: string;
  ghosts?: number[];
  spacing?: number;
  font?: string;
  weight?: number;
}) {
  return (
    <text
      x={x + spacing / 2}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight={weight}
      letterSpacing={spacing || undefined}
      fill={fill}
      fontFamily={font}
    >
      {text.split("").map((ch, i) => (
        <tspan key={`${ch}-${i}`} fillOpacity={ghosts.includes(i) ? 0.12 : undefined}>
          {ch}
        </tspan>
      ))}
    </text>
  );
}

/** Unlit neon tubing in a single `<text>`; the broken letters are ghost `<tspan>`s. */
function DeadNeon({
  x,
  y,
  text,
  size,
  ghosts,
  spacing = 0,
  font = SANS,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  ghosts: number[];
  spacing?: number;
  font?: string;
}) {
  return (
    <text
      x={x + spacing / 2}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight="800"
      letterSpacing={spacing || undefined}
      fill="none"
      stroke={GRAY}
      strokeWidth="1.1"
      opacity="0.8"
      fontFamily={font}
    >
      {text.split("").map((ch, i) => (
        <tspan key={`${ch}-${i}`} strokeOpacity={ghosts.includes(i) ? 0.15 : undefined}>
          {ch}
        </tspan>
      ))}
    </text>
  );
}

/** A warm lit pane over the window rectangle, with its glow. */
function LitPane({
  x,
  y,
  w,
  h,
  glow,
  fill = LIT,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  glow: string;
  fill?: string;
}) {
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={y + h / 2} r={Math.max(w, h) * 0.9} glow={glow} />
      <rect x={x} y={y} width={w} height={h} fill={fill} />
    </g>
  );
}

/** A row of gold chevrons, the deco frieze, across (`x`, `y`) for `w`. */
function Chevrons({
  x,
  y,
  w,
  color,
  step = 6,
}: {
  x: number;
  y: number;
  w: number;
  color: string;
  step?: number;
}) {
  const n = Math.floor(w / step);
  const d = Array.from(
    { length: n },
    (_, i) => `M${r2(x + i * step)} ${y}l${step / 2} -2.4l${step / 2} 2.4`,
  ).join("");
  return <path d={d} stroke={color} strokeWidth="0.8" fill="none" />;
}

/** A cast-stone bench seen from the front, seat center (`x`, `y` on the ground). */
function Bench({ x, y, worn }: { x: number; y: number; worn?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.4} rx="11" ry="1.4" fill={SHADOW} />
      <path
        d={`M${x - 9} ${y}v-5h3v5zM${x + 6} ${y}v-5h3v5z`}
        fill={worn ? "#9f9a90" : FRESH.shade}
      />
      <rect
        x={x - 11}
        y={y - 7}
        width="22"
        height="2.4"
        rx="0.8"
        fill={worn ? "#b1aca2" : FRESH.light}
      />
      <rect x={x - 10} y={y - 12} width="20" height="2" rx="0.6" fill={worn ? BROWN : FRESH.teal} />
      {worn && <path d={`M${x + 2} ${y - 12}l3 1.6`} stroke={HOLE} strokeWidth="0.6" />}
    </g>
  );
}

/* =============================================================================================
 * Building 37: Bijou Picture Palace
 * ===========================================================================================*/

const BJ = { x0: 72, x1: 248, top: 96 };
const BLADE = { x: 148, w: 24, top: 26, bottom: 150 };
const BLADE_Y = [50, 72, 94, 116, 138];
const MARQ = { x: 90, w: 140, deck: 148, top: 152, bottom: 178 };
const BJ_DOORS = [98, 112, 126, 180, 194, 208];
const BJ_WIN: [number, number][] = [
  [92, 112],
  [216, 112],
];
const MARQ_BULBS: [number, number][] = Array.from(
  { length: 23 },
  (_, i) => [94 + i * 6, 152.6] as [number, number],
).concat(Array.from({ length: 23 }, (_, i) => [94 + i * 6, 176.4] as [number, number]));
const BLADE_BULBS: [number, number][] = Array.from(
  { length: 15 },
  (_, i) => [150.4, 31 + i * 8] as [number, number],
).concat(Array.from({ length: 15 }, (_, i) => [169.6, 31 + i * 8] as [number, number]));

function BijouFacade({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={BJ.x0} y={BJ.top} width={BJ.x1 - BJ.x0} height={GROUND - BJ.top} fill={p.wall} />
      <path d="M118 96V80H128V72H192V80H202V96Z" fill={p.wall} />
      <path d="M116 81h14M126 73h68M190 81h14" stroke={p.gold} strokeWidth="2" />
      <rect x={BJ.x0 - 2} y={BJ.top - 3} width={BJ.x1 - BJ.x0 + 4} height="3.4" fill={p.gold} />
      <path d="M72 93V86h8v7zM240 93V86h8v7z" fill={p.wall} />
      <path d="M71 86h10M239 86h10" stroke={p.gold} strokeWidth="1.6" />
      {[72, 118, 196, 242].map((x) => (
        <rect key={x} x={x} y={BJ.top} width="6" height={MARQ.deck - BJ.top} fill={p.teal} />
      ))}
      {[84, 208].map((x) => (
        <g key={x}>
          <rect x={x} y={104} width="28" height="40" fill={p.teal} />
          <rect
            x={x + 2}
            y={106}
            width="24"
            height="36"
            fill="none"
            stroke={p.gold}
            strokeWidth="0.7"
          />
          <Chevrons x={x + 3} y={134} w={22} color={p.gold} step={5.5} />
          <Chevrons x={x + 3} y={139} w={22} color={p.gold} step={5.5} />
        </g>
      ))}
      {BJ_WIN.map(([x, y]) => (
        <g key={x}>
          <rect x={x - 1} y={y - 1} width="14" height="16" fill={p.gold} />
          <rect x={x} y={y} width="12" height="14" fill={p.glass} />
          <path d={`M${x + 6} ${y}v14`} stroke={p.tealDark} strokeWidth="0.6" />
        </g>
      ))}
      <rect
        x={BJ.x0}
        y={MARQ.bottom}
        width={BJ.x1 - BJ.x0}
        height={GROUND - MARQ.bottom}
        fill={p.stone}
      />
      <rect x={BJ.x0} y={GROUND - 6} width={BJ.x1 - BJ.x0} height="6" fill={p.deep} />
      {[76, 228].map((x) => (
        <g key={x}>
          <rect x={x} y={188} width="16" height="34" fill={p.gold} />
          <rect
            x={x + 1.6}
            y={189.6}
            width="12.8"
            height="30.8"
            fill={worn ? "#8c8a86" : p.midnight}
          />
          {!worn && (
            <g>
              <rect x={x + 3} y={192} width="10" height="18" fill={x < 160 ? p.red : p.tealLight} />
              <circle cx={x + 8} cy={198} r="3" fill={p.goldLight} />
              <path
                d={`M${x + 4} ${213}h8M${x + 4} ${216}h6`}
                stroke={p.goldLight}
                strokeWidth="0.9"
              />
            </g>
          )}
        </g>
      ))}
      {BJ_DOORS.map((x) => (
        <g key={x}>
          <rect x={x} y={190} width="14" height={GROUND - 190} fill={p.gold} />
          <rect x={x + 1.6} y={192} width="10.8" height={GROUND - 194} fill={p.glass} />
          <path
            d={`M${x + 7} 192v${GROUND - 194}M${x + 1.6} 212h10.8`}
            stroke={p.goldDark}
            strokeWidth="0.6"
          />
        </g>
      ))}
      <path d="M148 232V196Q148 188 160 188Q172 188 172 196V232Z" fill={p.midnight} />
      <path
        d="M148 196Q148 188 160 188Q172 188 172 196"
        stroke={p.gold}
        strokeWidth="1.2"
        fill="none"
      />
      <rect x="151" y="198" width="18" height="14" rx="1" fill={p.glass} />
      <rect x="149" y="214" width="22" height="2" fill={p.gold} />
      <text
        x="160"
        y="195.4"
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        letterSpacing="0.4"
        fill={p.goldLight}
        fontFamily={SANS}
      >
        TICKETS
      </text>
    </g>
  );
}

function Marquee({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d={`M86 ${MARQ.deck}H234L230 ${MARQ.top}H90Z`} fill={p.goldDark} />
      <rect
        x={MARQ.x}
        y={MARQ.top}
        width={MARQ.w}
        height={MARQ.bottom - MARQ.top}
        fill={p.midnight}
      />
      <rect x={MARQ.x} y={MARQ.top} width={MARQ.w} height="2.2" fill={p.red} />
      <rect x={MARQ.x} y={MARQ.bottom - 2.2} width={MARQ.w} height="2.2" fill={p.red} />
      <rect x="98" y="156.4" width="124" height="17.2" fill={p.board} />
      <rect x={MARQ.x} y={MARQ.bottom} width={MARQ.w} height="3" fill={p.midnightDark} />
      {worn ? (
        <g>
          <Lettering
            x={160}
            y={163.6}
            text="NOW SHOWING"
            size={6}
            spacing={1}
            fill={p.ink}
            ghosts={[1, 8]}
          />
          <Lettering
            x={160}
            y={171.6}
            text="FOR LEASE"
            size={6}
            spacing={1}
            fill={MARQUEE_RED}
            ghosts={[5]}
          />
        </g>
      ) : (
        <g>
          <Lettering x={160} y={163.6} text="NOW SHOWING" size={6} spacing={1} fill={p.ink} />
          <Lettering x={160} y={171.6} text="PACIFIC MOON" size={6} spacing={1} fill={p.red} />
        </g>
      )}
    </g>
  );
}

function Blade({ p }: { p: Paint }) {
  return (
    <g>
      <path d="M150 26L152 19H156L158 11H162L164 19H168L170 26Z" fill={p.gold} />
      <path d="M160 11V4" stroke={p.goldDark} strokeWidth="1" />
      <circle cx="160" cy="3.6" r="1.6" fill={p.gold} />
      <rect
        x={BLADE.x}
        y={BLADE.top}
        width={BLADE.w}
        height={BLADE.bottom - BLADE.top}
        fill={p.midnight}
      />
      <rect
        x={BLADE.x + 0.6}
        y={BLADE.top + 0.6}
        width={BLADE.w - 1.2}
        height={BLADE.bottom - BLADE.top - 1.2}
        fill="none"
        stroke={p.gold}
        strokeWidth="1.2"
      />
      <rect
        x={BLADE.x + 3}
        y={BLADE.top + 2}
        width={BLADE.w - 6}
        height={BLADE.bottom - BLADE.top - 4}
        fill={p.midnightDark}
      />
    </g>
  );
}

function BladeDead() {
  return (
    <text
      textAnchor="middle"
      fontSize="17"
      fontWeight="800"
      fill="none"
      stroke={GRAY}
      strokeWidth="1.1"
      opacity="0.8"
      fontFamily={SERIF}
    >
      {"BIJOU".split("").map((ch, i) => (
        <tspan
          key={ch + i}
          x="160"
          y={BLADE_Y[i]}
          strokeOpacity={i === 1 || i === 3 ? 0.15 : undefined}
        >
          {ch}
        </tspan>
      ))}
    </text>
  );
}

export function BijouPicturePalace({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <CityBuildingSvg name="Bijou Picture Palace" ids={ids} svg={svg}>
      <BijouFacade p={WORN} worn />
      <g>
        {BJ_WIN.map(([x, y]) => (
          <CrackedPane key={x} x={x} y={y} w={12} h={14} />
        ))}
        <StoneCracks x={98} y={120} s={0.7} />
        <StoneCracks x={232} y={196} s={0.7} />
        <Grime streaks="M80 98v44M126 100v40M200 100v42M244 98v46" />
      </g>
      <g {...until(1)}>
        <g transform="rotate(-2 160 150)">
          <Blade p={WORN} />
          <BladeDead />
        </g>
        <g transform="rotate(1.2 90 160)">
          <Marquee p={WORN} worn />
          <BulbRow points={MARQ_BULBS} lit={false} r={0.9} />
        </g>
        <path d="M80 194l6 10-4 6M232 192l8 12" stroke={HOLE} strokeWidth="0.7" fill="none" />
      </g>
      <g {...until(2)}>
        {BJ_DOORS.map((x) => (
          <Boards key={x} x={x + 0.6} y={194} w={12.8} h={34} />
        ))}
        <rect x="150" y="197" width="20" height="16" fill={BOARD} />
        <path d="M150 203h20M150 208h20" stroke={BOARD_DARK} strokeWidth="0.6" />
      </g>
      <DecoFountain x={268} y={246} s={0.52} dry />

      <g {...overlay(1)}>
        <BijouFacade p={FRESH} />
        <Blade p={FRESH} />
        {"BIJOU".split("").map((ch, i) => (
          <NeonWord
            key={ch + i}
            x={160}
            y={BLADE_Y[i]}
            text={ch}
            size={17}
            lit={false}
            font={SERIF}
          />
        ))}
        <BulbRow points={BLADE_BULBS} lit={false} r={0.8} />
        <Marquee p={FRESH} />
        <GlowSpot cx={160} cy={165} r={46} glow={glow} />
        <BulbRow points={MARQ_BULBS} lit glow={glow} r={0.9} />
      </g>
      <g {...overlay(2)}>
        {BJ_DOORS.map((x) => (
          <LitPane key={x} x={x + 1.6} y={192} w={10.8} h={GROUND - 194} glow={glow} />
        ))}
        <LitPane x={151} y={198} w={18} h={14} glow={glow} />
        <path d="M157 207h6" stroke={FRESH.midnight} strokeWidth="1.4" />
        {BJ_DOORS.map((x) => (
          <path
            key={x}
            d={`M${x + 7} 192v${GROUND - 194}M${x + 1.6} 212h10.8`}
            stroke={FRESH.goldDark}
            strokeWidth="0.6"
          />
        ))}
        <rect x={MARQ.x} y={MARQ.bottom} width={MARQ.w} height="3" fill={GLOW} opacity="0.8" />
      </g>
      <g {...overlay(3)}>
        <rect x={92} y={112} width="12" height="14" fill="#e3f1f2" />
        <path d="M92 121h12M92 123.4h12" stroke={PACIFIC_SHALLOW} strokeWidth="1" />
        <rect x={92} y={112} width="12" height="14" fill={GLOW_SOFT} opacity="0.5" />
        <path d="M98 112v14" stroke={FRESH.tealDark} strokeWidth="0.6" />
        <GlowSpot cx={98} cy={119} r={10} glow={glow} />
        <WaterPipe d={`M68 ${GROUND}V119H90.4`} valve={[68, 216]} />
      </g>
      <g {...overlay(4)}>
        <DecoFountain x={268} y={246} s={0.52} lit glow={glow} />
        <WaterPipe d={`M252 ${GROUND}v-6h6`} valve={[252, 228]} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={121} y={110} dir={-1} s={0.42} />
        <SpeakerHorn x={199} y={110} s={0.42} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={113} y={110} dir={-1} s={0.36} />
        <SoundWaves x={207} y={110} s={0.36} />
      </g>
      <g {...overlay(6)}>
        <Intercom x={160} y={222} s={0.42} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={112} y={184.6} r={1.8} />
        <path d={`M176 ${GROUND}V220`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={176} y={216} />
      </g>

      <PalmTree x={22} y={240} s={1.04} height={1.24} wear={palmWear} lean={-4} />
      <PalmTree x={298} y={240} s={1} height={1.2} wear={palmWear} lean={4} flip />
      <g {...ids.clutter()}>
        <path d="M112 236l12 2-4 6zM196 240l9-1 1 6z" fill="#b8b0a2" opacity="0.8" />
        <PerchedGull x={204} y={BJ.top - 3} s={0.8} flip />
      </g>

      <g {...overlay(8)}>
        <path d="M240 186v3" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={240} y={192} s={0.34} />
        <path d="M106 92L52 0H76ZM214 92L250 0H274Z" fill={GLOW_SOFT} opacity="0.22" />
        <GlowSpot cx={160} cy={90} r={40} glow={glow} />
        {"BIJOU".split("").map((ch, i) => (
          <NeonWord
            key={ch + i}
            x={160}
            y={BLADE_Y[i]}
            text={ch}
            size={17}
            lit
            neon={neon}
            tube={NEON_RED.tube}
            core={NEON_RED.core}
            font={SERIF}
          />
        ))}
        <BulbRow points={BLADE_BULBS} lit glow={glow} r={0.8} />
        <path d="M100 178h120" stroke={GLOW_DEEP} strokeWidth="5" opacity="0.2" />
        {[76, 244].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 86V74`} stroke={CHROME} strokeWidth="0.7" />
            <PennantFlag x={x + 0.3} y={74} w={10} h={5} color={i ? FRESH.teal : FRESH.red} />
          </g>
        ))}
        <DecoPlanter x={86} y={238} s={0.8} />
        <DecoPlanter x={234} y={238} s={0.8} />
        <Seagull x={60} y={40} s={0.9} flap={0.5} />
        <path d="M100 234h120" stroke={GLOW} strokeWidth="2" opacity="0.35" />
      </g>
    </CityBuildingSvg>
  );
}

/* =============================================================================================
 * Building 38: County Museum
 * ===========================================================================================*/

const MU = {
  wx0: 36,
  wx1: 284,
  wingTop: 122,
  cx0: 100,
  cx1: 220,
  top: 94,
  frieze: 118,
  colTop: 122,
  colBot: 204,
};
const MU_COLS = [110, 130, 150, 170, 190, 210];
const MU_BAYS = [114, 134, 174, 194];
const MU_GALLERY = [46, 72, 236, 262];
const MU_STEPS = [204, 211, 218, 225];

function MuseumFront({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect
        x={MU.wx0}
        y={MU.wingTop}
        width={MU.wx1 - MU.wx0}
        height={GROUND - MU.wingTop}
        fill={p.stone}
      />
      <rect
        x={MU.wx0 - 2}
        y={MU.wingTop - 4}
        width={MU.wx1 - MU.wx0 + 4}
        height="5"
        fill={p.light}
      />
      <path
        d={`M${MU.wx0 - 2} ${MU.wingTop - 4}h${MU.wx1 - MU.wx0 + 4}`}
        stroke={p.gold}
        strokeWidth="1.2"
      />
      <rect x={MU.wx0} y={214} width={MU.wx1 - MU.wx0} height={GROUND - 214} fill={p.shade} />
      {MU_GALLERY.map((x) => (
        <g key={x}>
          <Chevrons x={x - 1} y={133} w={14} color={p.gold} step={4.6} />
          <rect x={x - 1.4} y={136.6} width="14.8" height="58.8" fill={p.light} />
          <rect x={x} y={138} width="12" height="56" fill={p.glass} />
          <path
            d={`M${x + 6} 138v56M${x} 152h12M${x} 166h12M${x} 180h12`}
            stroke={p.tealDark}
            strokeWidth="0.6"
          />
        </g>
      ))}
      <rect x={262} y={200} width="10" height="10" fill={p.glass} />
      <path d="M267 200v10" stroke={p.tealDark} strokeWidth="0.5" />
      <rect
        x={MU.cx0}
        y={MU.top}
        width={MU.cx1 - MU.cx0}
        height={MU.colBot - MU.top}
        fill={p.shade}
      />
      <rect
        x={MU.cx0}
        y={MU.top}
        width={MU.cx1 - MU.cx0}
        height={MU.frieze - MU.top + 4}
        fill={p.light}
      />
      <path d="M138 94V86H182V94Z" fill={p.light} />
      <path d="M136 86h48" stroke={p.gold} strokeWidth="1.6" />
      <path d={`M${MU.cx0 - 2} ${MU.top}h${MU.cx1 - MU.cx0 + 4}`} stroke={p.gold} strokeWidth="2" />
      <path
        d={`M${MU.cx0} ${MU.frieze + 4}h${MU.cx1 - MU.cx0}`}
        stroke={p.gold}
        strokeWidth="1.2"
      />
      <Chevrons x={146} y={92} w={28} color={p.goldDark} step={4.6} />
      {MU_BAYS.map((x) => (
        <g key={x}>
          <rect x={x} y={132} width="12" height="66" fill={p.midnight} />
          <rect x={x + 1.4} y={134} width="9.2" height="62" fill={p.glass} />
          <path
            d={`M${x + 6} 134v62M${x + 1.4} 156h9.2M${x + 1.4} 176h9.2`}
            stroke={p.midnightDark}
            strokeWidth="0.6"
          />
        </g>
      ))}
      <rect x="154" y="128" width="12" height="76" fill={p.midnight} />
      <rect x="155.4" y="130" width="9.2" height="34" fill={p.glass} />
      <path d="M160 130v34" stroke={p.midnightDark} strokeWidth="0.6" />
      <rect x="155" y="168" width="10" height="36" fill={p.door} />
      <path d="M160 168v36M156.6 172h2.2M161.2 172h2.2" stroke={p.goldDark} strokeWidth="0.7" />
      {MU_COLS.map((cx) => (
        <g key={cx}>
          <rect x={cx - 4} y={MU.colTop} width="8" height={MU.colBot - MU.colTop} fill={p.light} />
          <path
            d={`M${cx - 2} ${MU.colTop + 4}V${MU.colBot - 3}M${cx} ${MU.colTop + 4}V${MU.colBot - 3}M${cx + 2} ${MU.colTop + 4}V${MU.colBot - 3}`}
            stroke={p.shade}
            strokeWidth="0.5"
          />
          <rect x={cx - 5.2} y={MU.colTop} width="10.4" height="3.6" fill={p.gold} />
          <rect x={cx - 5.2} y={MU.colBot - 3} width="10.4" height="3" fill={p.stone} />
        </g>
      ))}
      {MU_STEPS.map((y, i) => (
        <g key={y}>
          <rect
            x={MU.cx0 - 4 - i * 4}
            y={y}
            width={MU.cx1 - MU.cx0 + 8 + i * 8}
            height={GROUND - y}
            fill={i % 2 ? p.light : p.stone}
          />
          <path
            d={`M${MU.cx0 - 4 - i * 4} ${y}h${MU.cx1 - MU.cx0 + 8 + i * 8}`}
            stroke="white"
            strokeWidth="0.5"
            opacity={worn ? 0.2 : 0.6}
          />
        </g>
      ))}
      {[84, 236].map((x) => (
        <g key={x}>
          <rect x={x} y={208} width="12" height={GROUND - 208} fill={p.light} />
          <rect x={x - 1} y={206} width="14" height="3" fill={p.gold} />
        </g>
      ))}
    </g>
  );
}

export function CountyMuseum({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <CityBuildingSvg name="County Museum" ids={ids} svg={svg}>
      <MuseumFront p={WORN} worn />
      <g>
        <path
          d="M128 140l3 6-2 5 3 6M190 160l-2 7 3 4M60 210l4 4"
          stroke={HOLE}
          strokeWidth="0.6"
          fill="none"
        />
        <StoneCracks x={150} y={214} s={0.8} />
        <StoneCracks x={52} y={126} s={0.7} />
        <Grime streaks="M44 120v40M98 120v80M222 120v70M276 120v40M140 118v20M182 118v24" />
      </g>
      <g {...until(1)}>
        <Lettering
          x={160}
          y={111}
          text="COUNTY MUSEUM"
          size={9}
          spacing={1.4}
          font={SERIF}
          fill={WORN.goldDark}
          ghosts={[2, 9]}
        />
        <CrackedPane x={262} y={200} w={10} h={10} />
        {MU_GALLERY.map((x, i) =>
          i % 2 ? (
            <Boards key={x} x={x - 0.4} y={140} w={12.8} h={40} />
          ) : (
            <CrackedPane key={x} x={x} y={150} w={12} h={18} />
          ),
        )}
      </g>
      <g {...until(2)}>
        {MU_BAYS.map((x) => (
          <Boards key={x} x={x + 0.8} y={150} w={10.4} h={40} />
        ))}
        <path d="M155 184h10M155 188h10" stroke={CHROME} strokeWidth="0.8" />
        <rect x="157.6" y="185" width="4.8" height="4.4" rx="0.8" fill={GRAY} />
      </g>
      <DecoFountain x={56} y={248} s={0.62} dry />

      <g {...overlay(1)}>
        <MuseumFront p={FRESH} />
        <NeonWord
          x={160}
          y={111}
          text="COUNTY MUSEUM"
          size={9}
          spacing={1.4}
          lit={false}
          font={SERIF}
        />
        {MU_GALLERY.map((x) => (
          <g key={x}>
            <LitPane x={x} y={138} w={12} h={56} glow={glow} />
            <path
              d={`M${x + 6} 138v56M${x} 152h12M${x} 166h12M${x} 180h12`}
              stroke={FRESH.tealDark}
              strokeWidth="0.6"
            />
          </g>
        ))}
      </g>
      <g {...overlay(2)}>
        {MU_BAYS.map((x) => (
          <g key={x}>
            <LitPane x={x + 1.4} y={134} w={9.2} h={62} glow={glow} />
            <path
              d={`M${x + 6} 134v62M${x + 1.4} 156h9.2M${x + 1.4} 176h9.2`}
              stroke={FRESH.midnightDark}
              strokeWidth="0.6"
            />
          </g>
        ))}
        <LitPane x={155.4} y={130} w={9.2} h={34} glow={glow} />
        <path d="M160 130v34" stroke={FRESH.midnightDark} strokeWidth="0.6" />
      </g>
      <g {...overlay(3)}>
        <rect x={262} y={200} width="10" height="10" fill="#e3f1f2" />
        <path d="M262 206h10M262 208h10" stroke={PACIFIC_SHALLOW} strokeWidth="0.9" />
        <path d="M267 200v10" stroke={FRESH.tealDark} strokeWidth="0.5" />
        <GlowSpot cx={267} cy={205} r={9} glow={glow} />
        <WaterPipe d={`M280 ${GROUND}V205H273.6`} valve={[280, 222]} />
      </g>
      <g {...overlay(4)}>
        <DecoFountain x={56} y={248} s={0.62} lit glow={glow} />
        <WaterPipe d={`M40 ${GROUND}v-8h6`} valve={[40, 228]} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={105} y={140} dir={-1} s={0.4} />
        <SpeakerHorn x={215} y={140} s={0.4} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={97} y={140} dir={-1} s={0.34} />
        <SoundWaves x={223} y={140} s={0.34} />
      </g>
      <g {...overlay(6)}>
        <Intercom x={150} y={186} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={160} y={126} r={1.8} />
        <path d={`M92 ${GROUND - 24}V196`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={92} y={194} />
      </g>

      <PalmTree x={14} y={240} s={1} height={1.2} wear={palmWear} lean={-4} />
      <PalmTree x={306} y={240} s={0.96} height={1.16} wear={palmWear} lean={4} flip />
      <g {...ids.clutter()}>
        <path
          d="M110 206l3 -4 1 4M196 214l2 -5 2 5M134 220l2 -4 1 4"
          stroke="#8c8a5c"
          strokeWidth="0.8"
          fill="none"
        />
        <path d="M176 222l8 1-3 5zM120 228l7-2 1 4z" fill="#b8b0a2" opacity="0.8" />
      </g>

      <g {...overlay(8)}>
        <path d="M228 196v3" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={228} y={202} s={0.32} />
        {MU_COLS.map((cx) => (
          <g key={cx}>
            <rect
              x={cx - 4}
              y={MU.colTop + 4}
              width="8"
              height={MU.colBot - MU.colTop - 7}
              fill={GLOW_SOFT}
              opacity="0.32"
            />
            <GlowSpot cx={cx} cy={MU.colBot - 6} r={12} glow={glow} />
          </g>
        ))}
        <GlowSpot cx={160} cy={106} r={44} glow={glow} />
        <NeonWord
          x={160}
          y={111}
          text="COUNTY MUSEUM"
          size={9}
          spacing={1.4}
          lit
          neon={neon}
          tube={NEON_GOLD.tube}
          core={NEON_GOLD.core}
          font={SERIF}
        />
        {[130, 190].map((x, i) => (
          <g key={x}>
            <path d={`M${x - 5} 130h10v34l-5 -4 -5 4z`} fill={i ? FRESH.teal : FRESH.red} />
            <path
              d={`M${x - 3.6} 134h7.2M${x - 3.6} 156h7.2`}
              stroke={FRESH.goldLight}
              strokeWidth="0.8"
            />
            <circle cx={x} cy={145} r="3" fill="none" stroke={FRESH.goldLight} strokeWidth="0.8" />
          </g>
        ))}
        <DecoStreetlight x={90} y={210} s={0.5} lit glow={glow} />
        <DecoStreetlight x={242} y={210} s={0.5} lit glow={glow} />
        {[140, 180].map((x, i) => (
          <g key={x}>
            <path d={`M${x} 86V72`} stroke={CHROME} strokeWidth="0.7" />
            <PennantFlag x={x + 0.3} y={72} w={10} h={5} color={i ? FRESH.teal : FRESH.red} />
          </g>
        ))}
        <Seagull x={250} y={70} s={0.9} flap={0.3} />
        <path d="M108 233h104" stroke={GLOW} strokeWidth="2" opacity="0.35" />
      </g>
    </CityBuildingSvg>
  );
}

/* =============================================================================================
 * Building 39: Civic Auditorium
 * ===========================================================================================*/

const AU = { wx0: 30, wx1: 290, wingTop: 124, pyL: 96, pyR: 208, pyW: 16, pyTop: 56, cTop: 74 };
const AU_ARCH = { x0: 120, x1: 200, spring: 122, base: 182 };
const AU_MARQ = { x: 106, w: 108, deck: 182, top: 186, bottom: 200 };
const AU_DOORS = [124, 139, 154, 169, 184];
const AU_WIN_L = [40, 58, 76];
const AU_WIN_R = [270, 252, 234];
const AU_BULBS: [number, number][] = Array.from(
  { length: 21 },
  (_, i) => [110 + i * 5, 186.8] as [number, number],
).concat(Array.from({ length: 21 }, (_, i) => [110 + i * 5, 198.6] as [number, number]));
const ARCH_PATH = `M${AU_ARCH.x0} ${AU_ARCH.base}V${AU_ARCH.spring}A40 40 0 0 1 ${AU_ARCH.x1} ${AU_ARCH.spring}V${AU_ARCH.base}Z`;

function ArchMuntins({ color }: { color: string }) {
  const rays = [-60, -30, 0, 30, 60].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return `M160 ${AU_ARCH.spring}L${r2(160 + Math.sin(a) * 40)} ${r2(AU_ARCH.spring - Math.cos(a) * 40)}`;
  });
  return (
    <path
      d={`${rays.join("")}M120 ${AU_ARCH.spring}H200M120 146H200M120 166H200M140 122V182M160 122V182M180 122V182`}
      stroke={color}
      strokeWidth="0.8"
      fill="none"
    />
  );
}

function AuditoriumFront({ p }: { p: Paint }) {
  return (
    <g>
      <path d="M60 124Q160 24 260 124Z" fill={p.deep} />
      <rect
        x={AU.wx0}
        y={AU.wingTop}
        width={AU.wx1 - AU.wx0}
        height={GROUND - AU.wingTop}
        fill={p.wall}
      />
      <rect
        x={AU.wx0 - 2}
        y={AU.wingTop - 3}
        width={AU.wx1 - AU.wx0 + 4}
        height="4"
        fill={p.gold}
      />
      <Chevrons x={AU.wx0 + 2} y={132} w={62} color={p.goldDark} step={5} />
      <Chevrons x={226} y={132} w={62} color={p.goldDark} step={5} />
      <rect x={AU.wx0} y={214} width={AU.wx1 - AU.wx0} height={GROUND - 214} fill={p.stone} />
      {[...AU_WIN_L, ...AU_WIN_R].map((x) => (
        <g key={x}>
          <rect x={x - 1.2} y={138.8} width="12.4" height="60.4" fill={p.teal} />
          <rect x={x} y={140} width="10" height="58" fill={p.glass} />
          <path
            d={`M${x + 5} 140v58M${x} 160h10M${x} 180h10`}
            stroke={p.tealDark}
            strokeWidth="0.6"
          />
        </g>
      ))}
      <rect
        x={AU.pyL + AU.pyW}
        y={AU.cTop}
        width={AU.pyR - AU.pyL - AU.pyW}
        height={GROUND - AU.cTop}
        fill={p.wall}
      />
      <rect
        x={AU.pyL + AU.pyW}
        y={AU.cTop}
        width={AU.pyR - AU.pyL - AU.pyW}
        height="4"
        fill={p.gold}
      />
      <Chevrons x={114} y={84} w={92} color={p.gold} step={5.5} />
      <path
        d={ARCH_PATH}
        fill={p.gold}
        transform="translate(160 152) scale(1.06) translate(-160 -152)"
      />
      <path d={ARCH_PATH} fill={p.glass} />
      <ArchMuntins color={p.tealDark} />
      {[AU.pyL, AU.pyR].map((x) => (
        <g key={x}>
          <rect x={x} y={AU.pyTop} width={AU.pyW} height={GROUND - AU.pyTop} fill={p.light} />
          <path
            d={`M${x + 2} ${AU.pyTop}V${AU.pyTop - 6}H${x + 14}V${AU.pyTop}ZM${x + 5} ${AU.pyTop - 6}V${AU.pyTop - 12}H${x + 11}V${AU.pyTop - 6}Z`}
            fill={p.light}
          />
          <path
            d={`M${x + 1} ${AU.pyTop}h14M${x + 4} ${AU.pyTop - 6}h8M${x + 6} ${AU.pyTop - 12}h4`}
            stroke={p.gold}
            strokeWidth="1.4"
          />
          <path
            d={`M${x + 4} ${AU.pyTop + 6}V178M${x + 8} ${AU.pyTop + 4}V178M${x + 12} ${AU.pyTop + 6}V178`}
            stroke={p.gold}
            strokeWidth="1"
          />
        </g>
      ))}
      <rect x={100} y={204} width="8" height="12" fill={p.glass} />
      <rect x={212} y={204} width="8" height="12" fill={p.glass} />
      {AU_DOORS.map((x) => (
        <g key={x}>
          <rect x={x} y={204} width="12" height={GROUND - 204} fill={p.gold} />
          <rect x={x + 1.4} y={205.6} width="9.2" height={GROUND - 206} fill={p.glass} />
          <path d={`M${x + 6} 205.6v${GROUND - 206}`} stroke={p.goldDark} strokeWidth="0.6" />
        </g>
      ))}
    </g>
  );
}

function AuditoriumMarquee({ p }: { p: Paint }) {
  return (
    <g>
      <path d={`M102 ${AU_MARQ.deck}H218L214 ${AU_MARQ.top}H106Z`} fill={p.goldDark} />
      <rect
        x={AU_MARQ.x}
        y={AU_MARQ.top}
        width={AU_MARQ.w}
        height={AU_MARQ.bottom - AU_MARQ.top}
        fill={p.midnight}
      />
      <rect x={AU_MARQ.x} y={AU_MARQ.top} width={AU_MARQ.w} height="1.6" fill={p.teal} />
      <rect x={AU_MARQ.x} y={AU_MARQ.bottom - 1.6} width={AU_MARQ.w} height="1.6" fill={p.teal} />
      <rect x={AU_MARQ.x} y={AU_MARQ.bottom} width={AU_MARQ.w} height="2.4" fill={p.midnightDark} />
    </g>
  );
}

function AuditoriumMic() {
  const x = 160;
  const y = 230;
  return (
    <g>
      <path d={`M${x - 4} ${y}h8`} stroke="#4a4a48" strokeWidth="1.1" strokeLinecap="round" />
      <path d={`M${x} ${y}V${y - 15}`} stroke="#8e8e8a" strokeWidth="0.8" />
      <rect
        x={x - 2.2}
        y={y - 21}
        width="4.4"
        height="6.4"
        rx="2"
        fill="#d9d8d2"
        stroke="#6b6b66"
        strokeWidth="0.5"
      />
      <path
        d={`M${x - 1.4} ${y - 19.4}h2.8M${x - 1.4} ${y - 18}h2.8M${x - 1.4} ${y - 16.6}h2.8`}
        stroke="#6b6b66"
        strokeWidth="0.4"
      />
    </g>
  );
}

export function CivicAuditorium({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <CityBuildingSvg name="Civic Auditorium" ids={ids} svg={svg}>
      <AuditoriumFront p={WORN} />
      <g>
        <CrackedPane x={130} y={150} w={16} h={14} />
        <CrackedPane x={172} y={128} w={14} h={16} />
        <CrackedPane x={100} y={204} w={8} h={12} />
        <StoneCracks x={66} y={206} s={0.8} />
        <StoneCracks x={252} y={128} s={0.7} />
        <Grime streaks="M36 126v60M94 126v80M112 80v60M206 80v70M226 126v70M286 126v50" />
      </g>
      <g {...until(1)}>
        <g transform="rotate(1.4 106 192)">
          <AuditoriumMarquee p={WORN} />
          <DeadNeon x={160} y={196.6} text="AUDITORIUM" size={9} spacing={1.2} ghosts={[2, 7]} />
          <BulbRow points={AU_BULBS} lit={false} r={0.8} />
        </g>
        {AU_WIN_L.map((x, i) => (
          <Boards key={x} x={x - 0.4} y={146 + i * 6} w={10.8} h={36} />
        ))}
        <DecoStreetlight x={22} y={250} s={0.9} worn />
        <DecoStreetlight x={298} y={250} s={0.9} worn />
      </g>
      <g {...until(2)}>
        {AU_WIN_R.map((x) => (
          <Boards key={x} x={x - 0.4} y={150} w={10.8} h={34} />
        ))}
        {AU_DOORS.map((x) => (
          <rect key={x} x={x + 0.6} y={205} width="10.8" height={GROUND - 205} fill={BOARD} />
        ))}
        <path d="M124 214h72M124 222h72" stroke={BOARD_DARK} strokeWidth="0.6" />
      </g>

      <g {...overlay(1)}>
        <AuditoriumFront p={FRESH} />
        <AuditoriumMarquee p={FRESH} />
        <NeonWord x={160} y={196.6} text="AUDITORIUM" size={9} spacing={1.2} lit={false} />
        <BulbRow points={AU_BULBS} lit={false} r={0.8} />
        <DecoStreetlight x={22} y={250} s={0.9} />
        <DecoStreetlight x={298} y={250} s={0.9} />
        {AU_WIN_L.map((x) => (
          <g key={x}>
            <LitPane x={x} y={140} w={10} h={58} glow={glow} />
            <path
              d={`M${x + 5} 140v58M${x} 160h10M${x} 180h10`}
              stroke={FRESH.tealDark}
              strokeWidth="0.6"
            />
          </g>
        ))}
      </g>
      <g {...overlay(2)}>
        {AU_WIN_R.map((x) => (
          <g key={x}>
            <LitPane x={x} y={140} w={10} h={58} glow={glow} />
            <path
              d={`M${x + 5} 140v58M${x} 160h10M${x} 180h10`}
              stroke={FRESH.tealDark}
              strokeWidth="0.6"
            />
          </g>
        ))}
      </g>
      <g {...overlay(3)}>
        <rect x={100} y={204} width="8" height="12" fill="#e3f1f2" />
        <path d="M100 211h8M100 213h8" stroke={PACIFIC_SHALLOW} strokeWidth="0.9" />
        <GlowSpot cx={104} cy={210} r={8} glow={glow} />
        <WaterPipe d={`M92 ${GROUND}V210H98.4`} valve={[92, 224]} />
      </g>
      <g {...overlay(4)}>
        <rect x={212} y={204} width="8" height="12" fill="#f3ead8" />
        <GlowSpot cx={216} cy={209} r={8} glow={glow} />
        <g transform="translate(212.6 212) scale(0.48)">
          <Sink x={0} y={0} w={14} />
        </g>
        <WaterPipe d={`M228 ${GROUND}V210H221.6`} valve={[228, 224]} />
      </g>
      <g {...overlay(5)}>
        {AU_DOORS.map((x) => (
          <LitPane key={x} x={x + 1.4} y={205.6} w={9.2} h={GROUND - 206} glow={glow} />
        ))}
        <AuditoriumMic />
        {AU_DOORS.map((x) => (
          <path
            key={x}
            d={`M${x + 6} 205.6v${GROUND - 206}`}
            stroke={FRESH.goldDark}
            strokeWidth="0.6"
          />
        ))}
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={95} y={150} dir={-1} s={0.42} />
        <SpeakerHorn x={225} y={150} s={0.42} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={87} y={150} dir={-1} s={0.36} />
        <SoundWaves x={233} y={150} s={0.36} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={116} y={205} r={1.7} />
        <path d={`M202 ${GROUND}V222`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={202} y={218} />
      </g>

      <g {...ids.clutter()}>
        <path d="M60 236l10 2-4 6zM244 240l9-1 1 6z" fill="#b8b0a2" opacity="0.8" />
        <path d="M70 124l6 -3M250 124l5 -4" stroke={HOLE} strokeWidth="0.6" />
        <PerchedGull x={104} y={AU.pyTop - 12} s={0.8} />
      </g>

      <g {...overlay(8)}>
        <path d="M104 180v3" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={104} y={186} s={0.32} />
        <GlowSpot cx={160} cy={150} r={58} glow={glow} />
        <path d={ARCH_PATH} fill={LIT} opacity="0.9" />
        <ArchMuntins color={FRESH.goldDark} />
        <AuditoriumMarquee p={FRESH} />
        <GlowSpot cx={160} cy={193} r={40} glow={glow} />
        <NeonWord
          x={160}
          y={196.6}
          text="AUDITORIUM"
          size={9}
          spacing={1.2}
          lit
          neon={neon}
          tube={NEON_TEAL.tube}
          core={NEON_TEAL.core}
        />
        <BulbRow points={AU_BULBS} lit glow={glow} r={0.8} />
        <rect
          x={AU_MARQ.x}
          y={AU_MARQ.bottom}
          width={AU_MARQ.w}
          height="2.4"
          fill={GLOW}
          opacity="0.8"
        />
        {[AU.pyL + 8, AU.pyR + 8].map((x, i) => (
          <g key={x}>
            <path d={`M${x} ${AU.pyTop - 12}V${AU.pyTop - 30}`} stroke={CHROME} strokeWidth="0.8" />
            <PennantFlag
              x={x + 0.4}
              y={AU.pyTop - 30}
              w={11}
              h={6}
              color={i ? FRESH.teal : FRESH.red}
            />
          </g>
        ))}
        <DecoStreetlight x={22} y={250} s={0.9} lit glow={glow} />
        <DecoStreetlight x={298} y={250} s={0.9} lit glow={glow} />
        <DecoPlanter x={50} y={238} s={0.86} />
        <DecoPlanter x={270} y={238} s={0.86} />
        <PeriodSedan x={248} y={254} scale={0.56} body={MIDNIGHT_LIGHT} top={CITY_CREAM} flip />
        <path d="M120 234h80" stroke={GLOW} strokeWidth="2" opacity="0.4" />
      </g>
    </CityBuildingSvg>
  );
}

/* =============================================================================================
 * Building 40: Pacific City Town Square
 * ===========================================================================================*/

const SQ = { rail: 186, base: 206, plaza: 208 };
const BALUSTERS = Array.from({ length: 51 }, (_, i) => 9 + i * 6);
const BROKEN_BALUSTERS = new Set([4, 5, 12, 27, 28, 29, 40, 46]);
const TOWER = { cx: 160, clock: 86 };
const BAND = { cx: 66, floor: 222, eave: 184, apex: 160 };
const SQ_LAMPS = [14, 126, 194, 306];

function Balustrade({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="6" y={SQ.rail} width="308" height="3.6" rx="1" fill={p.light} />
      <path d={`M6 ${SQ.rail + 3.6}h308`} stroke={p.shade} strokeWidth="0.8" />
      {BALUSTERS.map((x, i) =>
        worn && BROKEN_BALUSTERS.has(i) ? null : (
          <path
            key={x}
            d={`M${x - 1.6} ${SQ.rail + 4}h3.2l-0.8 4 1.2 4 -1.2 4 0.6 2h-3.2l0.6 -2 -1.2 -4 1.2 -4z`}
            fill={p.stone}
          />
        ),
      )}
      <rect x="6" y={SQ.base - 2} width="308" height="4" fill={p.shade} />
      {[6, 80, 236, 310].map((x) => (
        <rect
          key={x}
          x={x - 3}
          y={SQ.rail - 4}
          width="10"
          height={SQ.base - SQ.rail + 6}
          fill={p.light}
        />
      ))}
      <rect x="0" y={SQ.plaza} width="320" height={GROUND - SQ.plaza} fill={p.light} />
      <path
        d="M0 214H320M0 222H320M40 208L20 232M100 208L90 232M160 208V232M220 208L230 232M280 208L300 232"
        stroke={p.shade}
        strokeWidth="0.6"
        opacity="0.8"
      />
    </g>
  );
}

function ClockTower({ p }: { p: Paint }) {
  const { cx } = TOWER;
  return (
    <g>
      <rect x={cx - 24} y={226} width="48" height="6" fill={p.shade} />
      <rect x={cx - 20} y={220} width="40" height="6" fill={p.stone} />
      <rect x={cx - 16} y={176} width="32" height="44" fill={p.stone} />
      <rect x={cx - 17} y={176} width="34" height="3" fill={p.gold} />
      <Chevrons x={cx - 14} y={212} w={28} color={p.goldDark} step={4.6} />
      <rect x={cx - 10} y={100} width="20" height="76" fill={p.wall} />
      <path
        d={`M${cx - 5} 104V172M${cx} 102V174M${cx + 5} 104V172`}
        stroke={p.teal}
        strokeWidth="1.4"
      />
      <rect x={cx - 16} y={72} width="32" height="28" fill={p.teal} />
      <rect x={cx - 17} y={70} width="34" height="3" fill={p.gold} />
      <rect x={cx - 17} y={99} width="34" height="2.4" fill={p.gold} />
      <circle cx={cx} cy={TOWER.clock} r="11" fill={p.gold} />
      <circle cx={cx} cy={TOWER.clock} r="9.6" fill={p.board} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        return (
          <path
            key={i}
            d={`M${r2(cx + Math.sin(a) * 8.2)} ${r2(TOWER.clock - Math.cos(a) * 8.2)}L${r2(cx + Math.sin(a) * 9)} ${r2(TOWER.clock - Math.cos(a) * 9)}`}
            stroke={p.ink}
            strokeWidth="0.8"
          />
        );
      })}
      <rect x={cx - 12} y={50} width="24" height="20" fill={p.wall} />
      <path
        d={`M${cx - 7} 70V58Q${cx - 7} 53 ${cx} 53Q${cx + 7} 53 ${cx + 7} 58V70Z`}
        fill={p.midnightDark}
      />
      <path
        d={`M${cx - 13} 50h26M${cx - 9} 44h18M${cx - 6} 37h12`}
        stroke={p.gold}
        strokeWidth="1.4"
      />
      <path
        d={`M${cx - 10} 50V44H${cx + 10}V50ZM${cx - 7} 44V37H${cx + 7}V44ZM${cx - 4} 37V30H${cx + 4}V37Z`}
        fill={p.light}
      />
      <path d={`M${cx} 30V16`} stroke={p.goldDark} strokeWidth="1" />
      <circle cx={cx} cy="15.4" r="1.8" fill={p.gold} />
    </g>
  );
}

function Bandstand({ p, worn }: { p: Paint; worn?: boolean }) {
  const { cx, floor, eave, apex } = BAND;
  return (
    <g>
      <ellipse cx={cx} cy={floor + 6} rx="36" ry="3" fill={SHADOW} />
      <rect x={cx - 32} y={floor - 8} width="64" height="12" fill={p.stone} />
      <rect x={cx - 34} y={floor - 10} width="68" height="3" fill={p.light} />
      <path d={`M${cx - 8} ${floor + 4}h16v4h-16z`} fill={p.shade} />
      {[-28, -14, 0, 14, 28].map((dx) => (
        <rect
          key={dx}
          x={cx + dx - 1}
          y={eave}
          width="2"
          height={floor - 10 - eave}
          fill={p.wall}
        />
      ))}
      <path
        d={`M${cx - 28} ${floor - 18}h56M${cx - 28} ${floor - 14}h56`}
        stroke={p.wall}
        strokeWidth="1"
        strokeDasharray={worn ? "10 4 6 8" : undefined}
      />
      <path d={`M${cx - 38} ${eave}L${cx} ${apex}L${cx + 38} ${eave}Z`} fill={p.teal} />
      <path d={`M${cx - 38} ${eave}h76`} stroke={p.gold} strokeWidth="2" />
      <path
        d={`M${cx - 24} ${eave - 2}L${cx} ${apex + 4}L${cx + 24} ${eave - 2}`}
        stroke={p.tealLight}
        strokeWidth="0.8"
        fill="none"
      />
      <path d={`M${cx} ${apex}V${apex - 8}`} stroke={p.goldDark} strokeWidth="1" />
      <circle cx={cx} cy={apex - 8.6} r="1.6" fill={p.gold} />
      {worn && <path d={`M${cx + 6} ${apex + 8}l8 5 -5 3 6 6 -10 -2z`} fill={HOLE} opacity="0.7" />}
    </g>
  );
}

function DrinkingFountain({
  x,
  y,
  p,
  running,
}: {
  x: number;
  y: number;
  p: Paint;
  running?: boolean;
}) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.4} rx="5" ry="1.2" fill={SHADOW} />
      <path d={`M${x - 3} ${y}V${y - 14}H${x + 3}V${y}Z`} fill={p.stone} />
      <path d={`M${x - 5} ${y - 14}h10l-1.6 -3h-6.8z`} fill={p.light} />
      <path d={`M${x - 4} ${y - 15.6}h8`} stroke={p.gold} strokeWidth="0.8" />
      {running && (
        <path
          d={`M${x - 1} ${y - 17}q2 -5 4 -0.6`}
          stroke="#9fd8f2"
          strokeWidth="0.8"
          fill="none"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function AlarmBox({ x, y, lit, glow }: { x: number; y: number; lit?: boolean; glow?: string }) {
  return (
    <g>
      <path d={`M${x - 0.8} ${y}V${y - 24}h1.6V${y}z`} fill={GRAY} />
      <rect x={x - 5} y={y - 36} width="10" height="12" rx="1.4" fill={MARQUEE_RED} />
      <rect x={x - 3.4} y={y - 33} width="6.8" height="5" fill="#f3efe4" />
      <text
        x={x}
        y={y - 29.4}
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        fill={MARQUEE_RED}
        fontFamily={SANS}
      >
        FIRE
      </text>
      {lit && glow && <GlowSpot cx={x} cy={y - 38} r={6} glow={glow} />}
      <circle cx={x} cy={y - 37.6} r="1.4" fill={lit ? "#ffb59a" : "#8f6a62"} />
    </g>
  );
}

export function PacificCityTownSquare({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, overlay, layer } = ids;
  return (
    <CityBuildingSvg name="Pacific City Town Square" ids={ids} svg={svg}>
      <Balustrade p={WORN} worn />
      <ClockTower p={WORN} />
      <Bandstand p={WORN} worn />
      <g>
        <path
          d={`M${TOWER.cx} ${TOWER.clock}l-4 -5M${TOWER.cx} ${TOWER.clock}l6 2`}
          stroke={WORN.ink}
          strokeWidth="0.9"
        />
        <path
          d={`M${TOWER.cx - 6} ${TOWER.clock - 6}l4 5 -2 4 5 4`}
          stroke={HOLE}
          strokeWidth="0.6"
          fill="none"
        />
        <StoneCracks x={150} y={196} s={0.7} />
        <Grime streaks="M154 104v60M168 110v50M148 180v30" />
        <PalmTree x={240} y={228} s={1} height={1.2} wear={palmWear} lean={3} />
        <PalmTree x={290} y={230} s={0.9} height={1.1} wear={palmWear} lean={-3} flip />
      </g>
      <g {...until(1)}>
        {SQ_LAMPS.map((x) => (
          <DecoStreetlight key={x} x={x} y={238} s={0.8} worn />
        ))}
        <Bench x={210} y={228} worn />
        <Bench x={110} y={228} worn />
      </g>
      <g {...until(3)}>
        <DecoFountain x={TOWER.cx} y={250} s={1} dry />
      </g>
      <DrinkingFountain x={226} y={230} p={WORN} />
      <AlarmBox x={96} y={230} />

      <g {...overlay(1)}>
        <Balustrade p={FRESH} />
        <ClockTower p={FRESH} />
        <path
          d={`M${TOWER.cx} ${TOWER.clock}V${TOWER.clock - 6.4}M${TOWER.cx} ${TOWER.clock}l4.4 2.4`}
          stroke={FRESH.ink}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <Bandstand p={FRESH} />
        <PalmTree x={240} y={228} s={1} height={1.2} wear={palmWear} lean={3} />
        <PalmTree x={290} y={230} s={0.9} height={1.1} wear={palmWear} lean={-3} flip />
        <Bench x={210} y={228} />
        <Bench x={110} y={228} />
        <DrinkingFountain x={226} y={230} p={FRESH} />
        <AlarmBox x={96} y={230} />
        {SQ_LAMPS.map((x) => (
          <DecoStreetlight key={x} x={x} y={238} s={0.8} lit glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        <StringLights x1={14} y1={202} x2={126} y2={202} sag={5} count={12} lit glow={glow} r={1} />
        <StringLights
          x1={194}
          y1={202}
          x2={306}
          y2={202}
          sag={5}
          count={12}
          lit
          glow={glow}
          r={1}
        />
        <StringLights x1={126} y1={202} x2={144} y2={178} sag={1} count={3} lit glow={glow} r={1} />
        <StringLights x1={176} y1={178} x2={194} y2={202} sag={1} count={3} lit glow={glow} r={1} />
      </g>
      <g {...overlay(3)}>
        <DecoFountain x={TOWER.cx} y={250} s={1} lit glow={glow} />
      </g>
      <g {...overlay(4)}>
        <DrinkingFountain x={226} y={230} p={FRESH} running />
        <WaterPipe d={`M232 ${GROUND}v-2`} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={150} y={112} dir={-1} s={0.4} />
        <SpeakerHorn x={170} y={112} s={0.4} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={142} y={112} dir={-1} s={0.34} />
        <SoundWaves x={178} y={112} s={0.34} />
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={BAND.cx - 22} y={BAND.eave + 5} r={2.6} />
        <WallSpeaker x={BAND.cx + 22} y={BAND.eave + 5} r={2.6} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={BAND.cx - 26} y={BAND.eave + 5} dir={-1} s={0.3} />
        <SoundWaves x={BAND.cx + 26} y={BAND.eave + 5} s={0.3} />
      </g>
      <g {...overlay(7)}>
        <AlarmBox x={96} y={230} lit glow={glow} />
      </g>

      <g {...ids.clutter()}>
        <path
          d="M44 214l3 -4 1 4M196 216l2 -5 2 5M270 212l2 -4 1 4"
          stroke="#8c8a5c"
          strokeWidth="0.8"
          fill="none"
        />
        <path d="M120 214l10 1-3 5zM250 220l7-2 1 4z" fill="#b8b0a2" opacity="0.8" />
        <PerchedGull x={30} y={SQ.rail} s={0.8} />
      </g>

      <g {...overlay(8)}>
        <path d={`M${TOWER.cx - 4} 58h8l1.6 8h-11.2z`} fill={FRESH.gold} />
        <circle cx={TOWER.cx} cy={67.4} r="1.4" fill={FRESH.goldDark} />
        <GlowSpot cx={TOWER.cx} cy={TOWER.clock} r={26} glow={glow} />
        <circle cx={TOWER.cx} cy={TOWER.clock} r="9.6" fill="#fff4d8" />
        <circle cx={TOWER.cx} cy={TOWER.clock} r="9.6" fill={GLOW_SOFT} opacity="0.5" />
        <path
          d={`M${TOWER.cx} ${TOWER.clock}V${TOWER.clock - 6.4}M${TOWER.cx} ${TOWER.clock}l4.4 2.4`}
          stroke={FRESH.ink}
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <GlowSpot cx={TOWER.cx} cy={240} r={30} glow={glow} />
        <path d={`M${TOWER.cx} 16V4`} stroke={CHROME} strokeWidth="0.6" />
        <PennantFlag x={TOWER.cx + 0.3} y={4} w={12} h={6} color={FRESH.red} />
        <PennantFlag x={BAND.cx + 0.3} y={BAND.apex - 10} w={10} h={5} color={FRESH.teal} />
        <Bunting
          x1={BAND.cx}
          y1={BAND.apex - 6}
          x2={TOWER.cx - 10}
          y2={120}
          sag={5}
          count={8}
          size={3.4}
          colors={CITY_FESTIVE}
        />
        <Bunting
          x1={TOWER.cx + 10}
          y1={120}
          x2={290}
          y2={170}
          sag={6}
          count={10}
          size={3.4}
          colors={CITY_FESTIVE}
        />
        <DecoPlanter x={140} y={238} s={0.7} />
        <DecoPlanter x={180} y={238} s={0.7} />
        <Seagull x={250} y={60} s={1} flap={0.4} />
        <Seagull x={60} y={80} s={0.8} flap={0.8} />
        <path d="M120 233h80" stroke={GLOW} strokeWidth="2" opacity="0.35" />
      </g>
    </CityBuildingSvg>
  );
}

/** Temporary minis for buildings 37–40, keyed by building id, until the full art lands. */
export const PACIFIC_CITY_MINIS = {
  "bijou-picture-palace": BijouPicturePalace,
  "county-museum": CountyMuseum,
  "civic-auditorium": CivicAuditorium,
  "pacific-city-town-square": PacificCityTownSquare,
} as const;
