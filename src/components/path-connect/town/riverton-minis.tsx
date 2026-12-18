import type { ReactNode, SVGProps } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { Ripples } from "./bluebird-lake-kit";
import {
  ChippedPaint,
  CrackedPane,
  MissingShingles,
  Overgrowth,
  ScrubTuft,
  WindowGlow,
} from "./cedar-hollow-kit";
import { LampPost } from "./kit";
import {
  AQUA,
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  WATER,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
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
  NeonWord,
  Pendant,
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WallSpeaker,
  WaterPipe,
  type GlassState,
} from "./parts";
import {
  BRICK_RED,
  BRICK_RED_DARK,
  NAVY,
  NAVY_DARK,
  NAVY_LIGHT,
  RIVER,
  RIVER_DARK,
  RIVER_LIGHT,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import {
  Barrel,
  Bollard,
  CargoCrate,
  CobbleRows,
  CottonBale,
  MooringLine,
  Paddlewheeler,
  PrairieTuft,
  RopeCoil,
  SANS,
  SERIF,
  StringLights,
  Wharf,
} from "./riverton-kit";

/**
 * Riverton's buildings 17–20 in miniature: the same `0 0 320 280` contract as the full building
 * art (run-down base, `overlay-1`…`overlay-8` in paint order), drawn with fewer details so the
 * town map is complete until each full building lands. Each mini's overlays follow its eight
 * job labels in `riverton.ts`; job 8 always adds the signature finish and sweeps the grounds.
 */

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const PLANK = "#a99c86";
const MURK = "#7f8a78";
const MURK_DARK = "#6d7866";
const SCUM = "#8f9a62";
const MORTAR = "#e3c3ad";
const WALK = "M10 236H312L316 252H4Z";

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

function useMini(completedJobs: number) {
  const ids = useBuilding(completedJobs);
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  return { ids, until };
}

function Weedy({ spots }: { spots: [number, number, number][] }) {
  return (
    <g>
      {spots.map(([x, y, s], i) =>
        i % 2 ? (
          <PrairieTuft key={`${x}-${y}`} x={x} y={y} s={s} dry flip />
        ) : (
          <ScrubTuft key={`${x}-${y}`} x={x} y={y} s={s} />
        ),
      )}
    </g>
  );
}

function WornWalk() {
  return (
    <g>
      <CobbleRows d={WALK} worn />
      <path d="M10 236H312" stroke={GRAY} strokeWidth="1.2" />
      <path
        d="M50 240l6 4 4-1 4 5M160 238l-3 6 4 4M250 241l7 3 3 6"
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path d="M110 242h12l1 6h-13zM270 244h9l-1 5h-8z" fill="#8a8070" />
    </g>
  );
}

function FreshWalk() {
  return (
    <g>
      <CobbleRows d={WALK} />
      <path d="M10 236H312" stroke={STEAMBOAT_SHADE} strokeWidth="1.6" />
      <path d="M12 236.6h298" stroke="white" strokeWidth="0.6" opacity="0.5" />
    </g>
  );
}

/** A brick wall panel with mortar courses, `x`, `y`, `w`, `h`. */
function Brick({
  x,
  y,
  w,
  h,
  color,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} />
      <BrickCourses x={x} y={y} w={w} h={h} color={MORTAR} />
    </g>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Riverton Steamboat Landing
 * --------------------------------------------------------------------------------------------*/

const LAND = {
  board: STEAMBOAT,
  batten: STEAMBOAT_SHADE,
  trim: NAVY,
  roof: NAVY_DARK,
  roofLine: NAVY,
  door: BRICK_RED,
  sign: NAVY,
  pump: BRICK_RED,
  pumpDark: BRICK_RED_DARK,
};
type LandPaint = typeof LAND;
const LAND_WORN = wornPaint(LAND);

function LandingWater({ murky }: { murky?: boolean }) {
  return (
    <g>
      <path d="M0 222H320V252C276 272 210 280 160 280S44 272 0 252Z" fill={murky ? MURK : RIVER} />
      <path d="M0 222H320V227H0Z" fill={murky ? MURK_DARK : RIVER_DARK} opacity="0.6" />
      {murky ? (
        <path
          d="M30 252c10-3 22-2 28 2-8 3-20 3-28-2zM210 262c12-3 22-2 28 2-8 3-20 3-28-2zM290 246c6-2 12-1 16 1-5 2-11 2-16-1z"
          fill={SCUM}
          opacity="0.8"
        />
      ) : (
        <Ripples
          lines={[
            [24, 248, 18],
            [104, 262, 22],
            [190, 250, 16],
            [262, 266, 20],
            [150, 274, 14],
          ]}
          color={RIVER_LIGHT}
        />
      )}
    </g>
  );
}

function LandingDeck({ worn }: { worn?: boolean }) {
  return (
    <g>
      <Wharf
        x={14}
        y={210}
        w={292}
        depth={8}
        legs={14}
        worn={worn}
        broken={worn ? [6, 7, 22, 30] : []}
        water={worn ? MURK_DARK : RIVER_DARK}
      />
      {[24, 150, 296].map((bx) => (
        <Bollard key={bx} x={bx} y={212} worn={worn} s={0.8} />
      ))}
    </g>
  );
}

function LandingOffice({ p, worn }: { p: LandPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="40" y="150" width="76" height="60" fill={p.board} />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M40 ${156 + i * 6}h76`).join("")}
        stroke={p.batten}
        strokeWidth="1.1"
      />
      <path d="M32 152L56 128H100L124 152Z" fill={p.roof} />
      <path d="M32 152L56 128H100L124 152" stroke={p.roofLine} strokeWidth="1.2" fill="none" />
      <path d="M36 148L57 129" stroke="white" strokeWidth="0.7" opacity={worn ? 0.15 : 0.35} />
      <rect x="30" y="150" width="96" height="3" rx="1" fill={p.batten} />
      <Sash x={48} y={164} w={20} h={18} frame={p.trim} state={glassOf(worn)} muntins="cross" />
      <rect x="44" y="184" width="28" height="2.6" rx="0.8" fill={p.batten} />
      <rect x="78" y="166" width="16" height="44" rx="1" fill={p.trim} />
      <rect x="80" y="168" width="12" height="42" fill={p.door} />
      <rect x="82" y="170" width="8" height="12" rx="0.6" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <circle cx="90" cy="192" r="0.9" fill={worn ? GRAY : BRASS} />
      <Sash x={99} y={166} w={12} h={14} frame={p.trim} state={glassOf(worn)} muntins="none" />
      <rect x="97" y="182" width="16" height="2.4" rx="0.8" fill={p.batten} />
      <path d="M56 128V118M100 128V118" stroke={worn ? GRAY : WOOD_DARK} strokeWidth="1.4" />
      {worn ? (
        <>
          <Boards x={48} y={164} w={20} h={18} />
          <CrackedPane x={99} y={166} w={12} h={14} />
          <path d="M80 168l12 42M92 168l-12 42" stroke={PLANK} strokeWidth="1.6" />
          <MissingShingles x={62} y={134} w={16} h={6} angle={-4} />
          <Grime streaks="M44 154v50M112 154v50" flecks={[[70, 196]]} />
          <ChippedPaint
            spots={[
              [52, 192, 0.6],
              [104, 196, 0.5],
            ]}
          />
        </>
      ) : null}
    </g>
  );
}

function LandingSign({ worn }: { worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(-5 78 116)" : undefined}>
      <rect
        x="40"
        y="106"
        width="76"
        height="14"
        rx="2"
        fill={worn ? LAND_WORN.board : STEAMBOAT}
      />
      <rect x="42" y="108" width="72" height="10" rx="1.4" fill={worn ? LAND_WORN.sign : NAVY} />
      <text
        x="78"
        y="115.4"
        textAnchor="middle"
        fontSize="5.6"
        fontWeight="800"
        letterSpacing="0.4"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.6 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            RIVERTON LAND<tspan fillOpacity="0.15">I</tspan>NG
          </>
        ) : (
          "RIVERTON LANDING"
        )}
      </text>
    </g>
  );
}

function LandingWashroom({ p, worn }: { p: LandPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="116" y="174" width="18" height="36" fill={p.board} />
      <path
        d="M116 180h18M116 186h18M116 192h18M116 198h18M116 204h18"
        stroke={p.batten}
        strokeWidth="1"
      />
      <path d="M134 174v36" stroke={p.trim} strokeWidth="1.6" />
      <path d="M114 168L138 174V178L114 172Z" fill={p.roof} />
      <Sash x={120} y={184} w={10} h={9} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && <Sink x={125.4} y={191} w={7} />}
      </Sash>
      {worn ? (
        <Boards x={120} y={184} w={10} h={9} />
      ) : (
        <WaterPipe d="M135 210v-24h-1" valve={[135, 202]} />
      )}
    </g>
  );
}

function FuelPump({ worn }: { worn?: boolean }) {
  const body = worn ? LAND_WORN.pump : BRICK_RED;
  return (
    <g transform={worn ? "rotate(-6 28 210)" : undefined}>
      <ellipse cx="28" cy="210.6" rx="6" ry="1.4" fill={SHADOW} />
      <rect x="23" y="186" width="10" height="24" rx="2" fill={body} />
      <rect x="24.6" y="190" width="6.8" height="6" rx="1" fill={worn ? "#7d786e" : CREAM_LIGHT} />
      <path d="M25.4 192.4h5.2M25.4 194.2h4" stroke={worn ? GRAY : BROWN} strokeWidth="0.5" />
      <circle cx="28" cy="182.6" r="4" fill={worn ? GRAY_LIGHT : STEAMBOAT} />
      <path d="M24 182.6h8" stroke={worn ? GRAY : NAVY} strokeWidth="1.4" />
      <path d="M33 198c3 0 4 3 4 6v4" stroke={TIRE_HOSE} strokeWidth="1" fill="none" />
      <rect x="35.4" y="196" width="3" height="5" rx="0.6" fill={worn ? GRAY : CHROME} />
      <text
        x="28"
        y="205"
        textAnchor="middle"
        fontSize="2.4"
        fontWeight="800"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        fontFamily={SANS}
      >
        GAS
      </text>
    </g>
  );
}

const TIRE_HOSE = "#3a3530";

/** The building frame without its lawn, for a landing set straight onto a map's river. */
function RiverFrame({
  ids,
  name: _name,
  svg,
  children,
}: {
  name: string;
  ids: BuildingIds;
  svg: Omit<SVGProps<SVGSVGElement>, "children">;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      textRendering="geometricPrecision"
      aria-label={`Riverton Steamboat Landing, ${ids.jobs} of 8 jobs done`}
      {...svg}
    >
      <defs>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.neon} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      {children}
    </svg>
  );
}

/**
 * Building 17: Riverton's steamboat landing, a white board-and-batten landing office with a
 * navy hip roof on a plank wharf, the PRAIRIE BELLE paddle-wheel excursion boat tied up
 * alongside with its twin stacks and stern wheel, a marine gas pump and the gangplank down.
 * Restored, the boat is strung with lights and the RIVERTON LANDING sign is lit.
 */
export function RivertonSteamboatLanding({
  completedJobs = 8,
  water = true,
  boat = true,
  ...svg
}: BuildingProps & {
  /** Draw the landing's own patch of river; off when a map supplies the water around it. */
  water?: boolean;
  /** Moor the PRAIRIE BELLE alongside; off when a map moors its own boat. */
  boat?: boolean;
}) {
  const { ids, until } = useMini(completedJobs);
  const { glow, overlay, layer } = ids;
  const Frame = water ? BuildingSvg : RiverFrame;
  return (
    <Frame name="Riverton Steamboat Landing" ids={ids} svg={svg}>
      {water && <LandingWater murky />}
      <g {...layer(8)}>{water && <LandingWater />}</g>
      <LandingWashroom p={LAND_WORN} worn />
      <LandingOffice p={LAND_WORN} worn />
      <LandingDeck worn />
      <g {...until(8)}>
        <FuelPump worn />
        <LandingSign worn />
      </g>

      <g {...overlay(1)}>
        <LandingDeck />
        <LampPost x={16} y={212} lit scale={0.5} />
        <LampPost x={304} y={212} lit scale={0.5} />
      </g>
      <g {...overlay(3)}>
        <LandingWashroom p={LAND} />
      </g>
      <g {...overlay(2)}>
        <LandingOffice p={LAND} />
        <WindowGlow x={48} y={164} w={20} h={18} glow={glow} />
        <WindowGlow x={99} y={166} w={12} h={14} glow={glow} />
        <Lantern x={75} y={168} lit glow={glow} s={0.5} />
      </g>
      <g {...overlay(4)}>
        <WaterPipe d="M140 218v-8h4v-4" valve={[140, 214]} />
        <path d="M144 206h2v2" stroke={BRASS} strokeWidth="1" fill="none" />
        <ellipse cx="126" cy="214" rx="7" ry="2" fill="none" stroke="#4f7d6a" strokeWidth="1.4" />
        <ellipse cx="126" cy="214" rx="4" ry="1.1" fill="none" stroke="#4f7d6a" strokeWidth="1.2" />
        <path
          d="M146 208c3 2 4 5 3 8"
          stroke={AQUA}
          strokeWidth="0.9"
          strokeDasharray="1 1"
          fill="none"
        />
      </g>
      <g {...overlay(5)}>
        <g transform="translate(51 172)">
          <rect x="0" y="0" width="12" height="8" rx="1.4" fill="#8a5a3a" />
          <rect x="1.4" y="1.2" width="5.4" height="3.6" rx="0.6" fill={GOLD} />
          <circle cx="9.2" cy="2.6" r="1" fill={CREAM_LIGHT} />
          <path d="M1.6 6.4h8.8" stroke={CREAM_LIGHT} strokeWidth="0.6" />
        </g>
        <path d="M60 128l-3 -24" stroke={CHROME} strokeWidth="0.8" />
        <circle cx="57" cy="104" r="1" fill={BRICK_RED} />
      </g>
      <g {...overlay(6)}>
        <path d="M122 152v-22" stroke={NAVY} strokeWidth="1.4" />
        <SpeakerHorn x={124} y={132} s={0.55} />
      </g>
      <g {...overlay(7)}>
        <AlarmBell x={108} y={196} s={0.48} />
      </g>

      {boat && (
        <g {...until(8)}>
          <Paddlewheeler x={210} y={256} s={0.78} wear={1} />
          <MooringLine x1={150} y1={204} x2={136} y2={244} sag={2} width={1.2} frayed />
          <MooringLine x1={296} y1={204} x2={284} y2={238} sag={2} width={1.2} frayed />
          <path d="M146 220l4 22" stroke={PLANK} strokeWidth="3" transform="rotate(14 146 220)" />
        </g>
      )}
      <g {...layer(8)}>{boat && <Paddlewheeler x={210} y={256} s={0.78} lit glow={glow} />}</g>

      <g {...ids.clutter()}>
        <Weedy
          spots={[
            [40, 211, 0.5],
            [116, 211, 0.45],
          ]}
        />
        <Barrel x={140} y={210} s={0.7} worn tipped />
        <CargoCrate x={100} y={210} w={12} h={9} worn />
      </g>
      <g {...overlay(8)}>
        <FuelPump />
        <g transform="translate(16 186)">
          <path d="M0 24V4" stroke={NAVY} strokeWidth="1.2" />
          <AlarmBell x={0} y={4} s={0.36} />
          <circle cx="0" cy="-3.6" r="1.8" fill="#e8483a" />
          <circle cx="0" cy="-3.6" r="4.4" fill={`url(#${glow})`} />
        </g>
        {boat && (
          <g>
            <MooringLine x1={150} y1={204} x2={136} y2={244} sag={1.4} width={1.2} />
            <MooringLine x1={296} y1={204} x2={284} y2={238} sag={1.4} width={1.2} />
            <path d="M144 220l8 24" stroke={WOOD} strokeWidth="4" />
            <path d="M140 213l8 24M148 211l8 24" stroke={STEAMBOAT} strokeWidth="0.7" />
          </g>
        )}
        <LandingSign />
        {Array.from({ length: 13 }, (_, i) => (
          <g key={i}>
            <circle cx={42 + i * 6} cy="104.6" r="1.1" fill={GLOW_SOFT} />
            <circle cx={42 + i * 6} cy="121.4" r="1.1" fill={GLOW_SOFT} />
          </g>
        ))}
        <GlowSpot cx={78} cy={113} r={30} glow={glow} />
        <CottonBale x={104} y={210} s={0.7} />
        <CottonBale x={114} y={210} s={0.7} />
        <RopeCoil x={40} y={213} s={0.7} />
      </g>
    </Frame>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Riverton Fish Market
 * --------------------------------------------------------------------------------------------*/

const FISH = {
  brick: BRICK_RED,
  brickDark: BRICK_RED_DARK,
  coping: STEAMBOAT_SHADE,
  band: NAVY,
  cold: STEAMBOAT_SHADE,
  coldDark: "#cfc5b4",
  trim: NAVY,
  porch: STEAMBOAT,
  porchRoof: RIVER_DARK,
  screen: "#9fb0ab",
  shutter: "#9aa0a2",
};
type FishPaint = typeof FISH;
const FISH_WORN = wornPaint(FISH);
const NEON_BLUE = "#6fd3ff";
const NEON_BLUE_CORE = "#e6f8ff";

function ColdRoom({ p, worn }: { p: FishPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="14" y="166" width="52" height="70" fill={p.cold} />
      <BrickCourses x={14} y={166} w={52} h={70} color={p.coldDark} opacity={0.6} />
      <rect x="12" y="162" width="56" height="5" rx="1" fill={p.coldDark} />
      <text
        x="40"
        y="182"
        textAnchor="middle"
        fontSize="11"
        fontWeight="800"
        letterSpacing="1.4"
        fill={worn ? GRAY : NAVY}
        opacity={worn ? 0.5 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            I<tspan fillOpacity="0.2">C</tspan>E
          </>
        ) : (
          "ICE"
        )}
      </text>
      <rect x="28" y="190" width="24" height="46" rx="1.4" fill={worn ? "#a7a49c" : CHROME} />
      <rect x="30" y="192" width="20" height="42" rx="1" fill={worn ? "#b9b5ab" : "#f2f0ea"} />
      <rect x="44" y="208" width="5" height="3" rx="1" fill={worn ? GRAY : "#8f8f8f"} />
      <path d="M32 200h4M32 226h4" stroke={worn ? GRAY : "#8f8f8f"} strokeWidth="2" />
      {worn && (
        <>
          <Grime streaks="M18 170v60M62 172v58" flecks={[[22, 212]]} />
          <path d="M30 192l20 42" stroke={HOLE} strokeWidth="0.8" opacity="0.4" />
        </>
      )}
    </g>
  );
}

function CleaningSink({ worn }: { worn?: boolean }) {
  const steel = worn ? "#a7a49c" : CHROME;
  return (
    <g>
      <ellipse cx="294" cy="236.6" rx="16" ry="2" fill={SHADOW} />
      <path d="M282 236v-14M306 236v-14" stroke={worn ? GRAY : "#8f8f8f"} strokeWidth="1.4" />
      <rect x="278" y="218" width="32" height="5" rx="1" fill={steel} />
      <rect x="288" y="219" width="12" height="3" rx="1" fill={worn ? "#7d786e" : "#c9d8dc"} />
      {!worn && (
        <>
          <path d="M294 219v-6c0-2 4-2 4 0v2" stroke={WATER} strokeWidth="1.2" fill="none" />
          <path d="M298 216c-0.6 1-0.6 1.6 0 2 0.6-0.4 0.6-1 0-2z" fill={AQUA} />
          <path d="M281 218l6-2h-6z" fill="#c9ccd0" />
          <WaterPipe d="M308 236v-12h-4" valve={[308, 230]} />
        </>
      )}
    </g>
  );
}

function Market({ p, worn }: { p: FishPaint; worn?: boolean }) {
  return (
    <g>
      <path d="M64 236V110H110V100H168V110H216V236Z" fill={p.brick} />
      <BrickCourses x={64} y={100} w={152} h={136} color={MORTAR} />
      <path d="M62 110H110V100H168V110H218" stroke={p.coping} strokeWidth="3.2" fill="none" />
      <rect x="74" y="116" width="132" height="14" rx="1.4" fill={p.band} />
      <text
        x="140"
        y="126"
        textAnchor="middle"
        fontSize="7"
        fontWeight="800"
        letterSpacing="0.6"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.6 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            RIVERTON F<tspan fillOpacity="0.15">I</tspan>SH MARKET
          </>
        ) : (
          "RIVERTON FISH MARKET"
        )}
      </text>
      <rect x="76" y="148" width="128" height="88" fill={p.trim} />
      {worn && (
        <>
          <path d="M150 100h10l-2 4h-7z" fill="#d6dad3" />
          <path d="M80 136h8v4h-8zM196 190h6v4h-6zM70 214h6v4h-6z" fill={HOLE} opacity="0.5" />
          <Grime streaks="M86 130v20M196 130v20M210 116v110" />
        </>
      )}
    </g>
  );
}

/** The open market front: tiled back wall, the slanted ice bed of catfish and a hanging scale. */
function IceCounter({ lit }: { lit?: boolean }) {
  return (
    <g>
      <rect x="80" y="152" width="120" height="84" fill={lit ? "#eef0ea" : "#c9ccc4"} />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M80 ${158 + i * 6}h120`).join("")}
        stroke={lit ? "#d8dcd4" : "#b5b8b0"}
        strokeWidth="0.6"
      />
      <rect x="90" y="158" width="38" height="16" rx="1" fill="#33403a" />
      <text
        x="109"
        y="165"
        textAnchor="middle"
        fontSize="4"
        fontWeight="700"
        fill={CREAM_LIGHT}
        fontFamily={SANS}
      >
        CATFISH
      </text>
      <text
        x="109"
        y="171"
        textAnchor="middle"
        fontSize="4"
        fontWeight="700"
        fill={GOLD}
        fontFamily={SANS}
      >
        39¢ LB
      </text>
      <path d="M170 152v10" stroke={BROWN} strokeWidth="0.6" />
      <circle cx="170" cy="166" r="4" fill={CHROME} stroke={GRAY} strokeWidth="0.6" />
      <path d="M166 170h8l-1 2h-6z" fill={CHROME} />
      <path d="M82 214L198 214L198 204L82 208Z" fill={lit ? "#dff1f5" : "#c3cdc9"} />
      {[90, 104, 118, 132, 146, 160, 174, 186].map((fx, i) => (
        <g
          key={fx}
          transform={`translate(${fx} ${208 - i * 0.4}) rotate(${i % 2 ? -6 : 4}) scale(1.4)`}
        >
          <path
            d="M-5 0c2-2 6-2 8 0-2 2-6 2-8 0zM3 0l3-2v4z"
            fill={i % 3 ? "#9ea7a8" : "#b7a98c"}
          />
          <circle cx="-3.2" cy="-0.3" r="0.4" fill={BROWN} />
        </g>
      ))}
      <rect x="80" y="214" width="120" height="22" fill={STEAMBOAT_SHADE} />
      <path d="M80 214h120M80 220h120" stroke={CHROME} strokeWidth="0.8" />
      <rect x="80" y="222" width="120" height="14" fill={NAVY} opacity="0.85" />
    </g>
  );
}

function RollShutter() {
  return (
    <g>
      <rect x="80" y="152" width="120" height="84" fill="#a3a49e" />
      <path
        d={Array.from({ length: 20 }, (_, i) => `M80 ${155 + i * 4}h120`).join("")}
        stroke="#8a8b85"
        strokeWidth="1"
      />
      <path d="M120 176l20 30M150 160l-10 18" stroke="#8a5a3a" strokeWidth="2" opacity="0.45" />
      <path d="M180 226c6-2 10 0 14 4" stroke={HOLE} strokeWidth="1" fill="none" opacity="0.5" />
      <Boards x={86} y={180} w={40} h={30} />
    </g>
  );
}

function SunPorch({ p, worn }: { p: FishPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="216" y="168" width="84" height="68" fill={p.screen} opacity={worn ? 0.5 : 0.7} />
      <path d="M212 170L304 162V168L212 176Z" fill={p.porchRoof} />
      <rect x="216" y="214" width="84" height="22" fill={p.porch} />
      <path d="M216 220h84M216 226h84M216 232h84" stroke={STEAMBOAT_SHADE} strokeWidth="0.8" />
      {[218, 238, 258, 278, 298].map((x) => (
        <rect key={x} x={x - 1.6} y="170" width="3.2" height="44" fill={p.porch} />
      ))}
      <path d="M216 192h84" stroke={p.porch} strokeWidth="1.6" />
      <rect
        x="290"
        y="176"
        width="10"
        height="9"
        fill={worn ? "#7d786e" : "#e6efee"}
        stroke={p.trim}
        strokeWidth="1"
      />
      {worn && (
        <>
          <path
            d="M222 178l12 30M244 172l8 14M268 196l-4 16"
            stroke={HOLE}
            strokeWidth="0.7"
            opacity="0.6"
          />
          <path d="M240 176h16v14h-16z" fill={HOLE} opacity="0.35" />
          <CrackedPane x={290} y={176} w={10} h={9} />
          <MissingShingles x={240} y={166} w={20} h={4} angle={-5} />
        </>
      )}
    </g>
  );
}

function FishNeon({ lit, neon }: { lit: boolean; neon?: string }) {
  return (
    <g>
      <path d="M118 100V94M162 100V94" stroke={GRAY} strokeWidth="1.4" />
      <rect x="104" y="72" width="72" height="24" rx="12" fill={lit ? NAVY_DARK : "#6f7378"} />
      <rect
        x="104"
        y="72"
        width="72"
        height="24"
        rx="12"
        fill="none"
        stroke={lit ? STEAMBOAT : GRAY_LIGHT}
        strokeWidth="1.4"
      />
      {lit ? (
        <NeonWord
          x={132}
          y={90}
          text="FISH"
          size={15}
          spacing={1.4}
          lit
          neon={neon}
          tube={NEON_BLUE}
          core={NEON_BLUE_CORE}
        />
      ) : (
        <text
          x="132.7"
          y="90"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          letterSpacing="1.4"
          fill="none"
          stroke={GRAY}
          strokeWidth="1.3"
          opacity="0.75"
          fontFamily={SERIF}
        >
          F<tspan strokeOpacity="0.2">I</tspan>SH
        </text>
      )}
      <path
        d="M156 84c3-4 9-4 13 0-4 4-10 4-13 0zM169 84l4-3v6z"
        fill="none"
        stroke={lit ? NEON_BLUE : GRAY}
        strokeWidth={lit ? 1.4 : 1}
        filter={lit && neon ? `url(#${neon})` : undefined}
      />
      {lit && (
        <path
          d="M156 84c3-4 9-4 13 0-4 4-10 4-13 0zM169 84l4-3v6z"
          fill="none"
          stroke={NEON_BLUE_CORE}
          strokeWidth="0.5"
        />
      )}
    </g>
  );
}

/**
 * Building 18: Riverton Fish Market, a brick market house on the wharf with a stepped parapet, an
 * open front onto an ice counter of channel catfish, a white-brick ICE cold room and a screened
 * sun porch. Restored, the neon FISH sign glows over a striped awning and the ice counter shines.
 */
export function RivertonFishMarket({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <BuildingSvg name="Riverton Fish Market" ids={ids} svg={svg}>
      <SunPorch p={FISH_WORN} worn />
      <ColdRoom p={FISH_WORN} worn />
      <Market p={FISH_WORN} worn />
      <FishNeon lit={false} />
      <CleaningSink worn />
      <g {...until(1)}>
        <RollShutter />
        <StripedAwning
          x={78}
          y={138}
          w={124}
          h={11}
          stripes={13}
          a={RIVER}
          b={STEAMBOAT}
          lean={4}
          worn
        />
      </g>

      <g {...overlay(2)}>
        <SunPorch p={FISH} />
        <rect x="218" y="172" width="80" height="40" fill={GLOW_SOFT} opacity="0.4" />
        {[228, 248, 268, 288].map((x) => (
          <Pendant key={x} x={x} y={170} len={3} lit />
        ))}
        <GlowSpot cx={258} cy={190} r={34} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <CleaningSink />
      </g>
      <g {...overlay(4)}>
        <rect x="290" y="176" width="10" height="9" fill="#e6efee" stroke={NAVY} strokeWidth="1" />
        <Sink x={295.4} y={183.6} w={6} />
      </g>
      <g {...overlay(7)}>
        <ColdRoom p={FISH} />
        <Market p={FISH} />
      </g>
      <g {...overlay(1)}>
        <IceCounter lit />
        <rect x="80" y="152" width="120" height="62" fill={GLOW_SOFT} opacity="0.2" />
        {[100, 140, 180].map((x) => (
          <Pendant key={x} x={x} y={152} len={4} lit />
        ))}
        <StripedAwning
          x={78}
          y={138}
          w={124}
          h={11}
          stripes={13}
          a={RIVER}
          b={STEAMBOAT}
          lean={4}
        />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={74} y={152} dir={-1} s={0.55} />
      </g>
      <g {...overlay(6)}>
        <Intercom x={190} y={196} s={0.55} />
        <SoundWaves x={196} y={196} s={0.4} />
      </g>
      <g {...layer(7)}>
        <SmokeAlarm x={160} y={153.4} r={2.4} />
      </g>

      <WornWalk />
      <g {...ids.clutter()}>
        <Overgrowth x={64} y={236} h={40} />
        <Overgrowth x={216} y={236} h={30} flip />
        <Weedy
          spots={[
            [20, 240, 0.7],
            [108, 244, 0.6],
            [176, 240, 0.6],
            [252, 242, 0.7],
          ]}
        />
        <Barrel x={238} y={248} s={0.9} worn tipped />
        <CargoCrate x={140} y={250} w={14} h={10} worn />
      </g>
      <g {...overlay(8)}>
        <FreshWalk />
        <FishNeon lit neon={neon} />
        <AlarmBell x={58} y={194} s={0.42} />
        <path
          d="M84 206h112"
          stroke={AQUA}
          strokeWidth="3"
          opacity="0.7"
          filter={`url(#${neon})`}
        />
        <rect x="82" y="200" width="116" height="14" fill="#dff1f5" opacity="0.35" />
        <GlowSpot cx={140} cy={204} r={44} glow={glow} />
        <CargoCrate x={226} y={250} w={16} h={11} />
        <CargoCrate x={244} y={250} w={14} h={9} />
        <Barrel x={30} y={250} s={0.9} />
        <Bollard x={300} y={250} />
      </g>
    </BuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Riverton Inn
 * --------------------------------------------------------------------------------------------*/

const INN = {
  brick: BRICK_RED,
  brickDark: BRICK_RED_DARK,
  cornice: STEAMBOAT,
  trim: NAVY,
  sash: STEAMBOAT,
  porch: STEAMBOAT,
  porchRoof: NAVY,
  deck: WOOD_LIGHT,
  door: NAVY,
};
type InnPaint = typeof INN;
const INN_WORN = wornPaint(INN);
const INN_UP = [64, 96, 128, 160, 192] as const;
const NEON_RED = "#ff6f5a";
const NEON_RED_CORE = "#ffe1d6";
const NEON_AMBER = "#ffcf5a";
const NEON_AMBER_CORE = "#fff4cf";

function InnWing({ p, worn }: { p: InnPaint; worn?: boolean }) {
  return (
    <g>
      <Brick x={222} y={132} w={50} h={104} color={p.brick} />
      <path d="M220 132h54" stroke={p.cornice} strokeWidth="3" />
      <Sash
        x={234}
        y={146}
        w={14}
        h={18}
        frame={p.sash}
        state={glassOf(worn)}
        muntins="horizontal"
      />
      <Sash
        x={234}
        y={192}
        w={14}
        h={18}
        frame={p.sash}
        state={glassOf(worn)}
        muntins="horizontal"
      />
      {worn && (
        <>
          <Boards x={234} y={192} w={14} h={18} />
          <CrackedPane x={234} y={146} w={14} h={18} />
          <Grime streaks="M226 140v90M268 140v90" />
        </>
      )}
    </g>
  );
}

function InnMain({ p, worn }: { p: InnPaint; worn?: boolean }) {
  return (
    <g>
      <Brick x={52} y={100} w={172} h={136} color={p.brick} />
      <rect x="48" y="94" width="180" height="7" fill={p.cornice} />
      <path
        d={Array.from({ length: 16 }, (_, i) => `M${54 + i * 11.2} 101v3`).join("")}
        stroke={p.cornice}
        strokeWidth="2.4"
      />
      {INN_UP.map((x) => (
        <g key={x}>
          <Sash
            x={x}
            y={114}
            w={18}
            h={24}
            frame={p.sash}
            state={glassOf(worn)}
            muntins="horizontal"
          />
          <rect x={x - 3} y="140" width="24" height="2.6" fill={p.cornice} />
          <rect x={x - 2} y="109" width="22" height="3" fill={p.brickDark} opacity="0.5" />
        </g>
      ))}
      {[64, 96, 168, 200].map((x) => (
        <Sash
          key={x}
          x={x}
          y={182}
          w={12}
          h={30}
          frame={p.sash}
          state={glassOf(worn)}
          muntins="horizontal"
        />
      ))}
      <rect x="124" y="178" width="28" height="48" rx="1" fill={p.sash} />
      <rect x="127" y="181" width="22" height="45" fill={p.door} />
      <rect x="130" y="184" width="16" height="18" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <circle cx="145" cy="210" r="1" fill={worn ? GRAY : BRASS} />
      {worn && (
        <>
          {[64, 128, 192].map((x) => (
            <Boards key={x} x={x} y={114} w={18} h={24} />
          ))}
          <CrackedPane x={96} y={114} w={18} h={24} />
          <Boards x={64} y={182} w={12} h={30} />
          <Boards x={200} y={182} w={12} h={30} />
          <Boards x={128} y={184} w={20} h={36} />
          <path d="M150 94h12v4h-12z" fill="#d6dad3" />
          <path d="M90 146h8v4h-8zM180 160h6v4h-6z" fill={HOLE} opacity="0.5" />
          <Grime streaks="M60 104v120M118 104v60M186 104v70M218 104v120" flecks={[[84, 150]]} />
        </>
      )}
    </g>
  );
}

function InnPorch({ p, worn }: { p: InnPaint; worn?: boolean }) {
  return (
    <g>
      <rect x="44" y="226" width="186" height="10" fill={p.deck} />
      <path d="M44 229h186" stroke={WOOD} strokeWidth="0.8" />
      <rect x="116" y="232" width="44" height="4" fill={WOOD} />
      <path d="M40 168H236V174H40Z" fill={p.porchRoof} />
      <rect x="38" y="164" width="200" height="4.6" rx="1" fill={p.porch} />
      {[48, 84, 120, 156, 192, 226].map((x, i) => (
        <rect
          key={x}
          x={x - 2}
          y="174"
          width="4"
          height="52"
          fill={p.porch}
          transform={worn && i === 4 ? `rotate(6 ${x} 226)` : undefined}
        />
      ))}
      <path d="M46 212h70M160 212h68" stroke={p.porch} strokeWidth="1.6" />
      <path
        d={[
          ...Array.from({ length: 12 }, (_, i) => `M${52 + i * 5.6} 212v14`),
          ...Array.from({ length: 12 }, (_, i) => `M${164 + i * 5.6} 212v14`),
        ].join("")}
        stroke={p.porch}
        strokeWidth="1"
      />
      {worn && (
        <>
          <path d="M70 212h16v14H70zM182 226h14v10h-14z" fill={HOLE} opacity="0.55" />
          <path d="M64 168l-6 18" stroke={GRAY_LIGHT} strokeWidth="2" />
        </>
      )}
    </g>
  );
}

function InnRoofSign({ lit, neon }: { lit: boolean; neon?: string }) {
  return (
    <g>
      <path d="M88 94V84M188 94V84M88 90l100-4M188 90l-100-4" stroke={GRAY} strokeWidth="1.2" />
      {lit ? (
        <NeonWord
          x={138}
          y={82}
          text="RIVERTON INN"
          size={15}
          spacing={0.6}
          lit
          neon={neon}
          tube={NEON_RED}
          core={NEON_RED_CORE}
        />
      ) : (
        <text
          x="138.3"
          y="82"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          letterSpacing="0.6"
          fill="none"
          stroke={GRAY}
          strokeWidth="1.3"
          opacity="0.75"
          fontFamily={SERIF}
        >
          RIVERT<tspan strokeOpacity="0.2">O</tspan>N I
          <tspan dy="3" rotate="12">
            N
          </tspan>
          N
        </text>
      )}
    </g>
  );
}

/** The roadside pole sign: an arrow board pointing at the porch with VACANCY in neon. */
function VacancyArrow({ lit, neon, worn }: { lit: boolean; neon?: string; worn?: boolean }) {
  const arrow = "M276 138H306V132L318 147L306 162V156H276Z";
  return (
    <g transform={worn ? "rotate(-7 296 236)" : undefined}>
      <rect x="294" y="140" width="4" height="96" fill={worn ? GRAY : NAVY} />
      <g transform="translate(594 0) scale(-1 1)">
        <path d={arrow} fill={worn ? "#7d7a74" : NAVY_DARK} />
        <path
          d={arrow}
          fill="none"
          stroke={lit ? NEON_AMBER : worn ? GRAY_LIGHT : STEAMBOAT}
          strokeWidth="1.2"
        />
        {lit && neon && (
          <path
            d={arrow}
            fill="none"
            stroke={NEON_AMBER}
            strokeWidth="2.6"
            filter={`url(#${neon})`}
          />
        )}
        {lit && <path d={arrow} fill="none" stroke={NEON_AMBER_CORE} strokeWidth="0.4" />}
      </g>
      {lit ? (
        <NeonWord
          x={300}
          y={149.6}
          text="VACANCY"
          size={5.6}
          spacing={0.3}
          lit
          neon={neon}
          tube={NEON_RED}
          core={NEON_RED_CORE}
          font={SANS}
        />
      ) : (
        <text
          x="300.15"
          y="149.6"
          textAnchor="middle"
          fontSize="5.6"
          fontWeight="800"
          letterSpacing="0.3"
          fill="none"
          stroke={GRAY_LIGHT}
          strokeWidth="0.6"
          opacity="0.75"
          fontFamily={SANS}
        >
          {worn ? (
            <>
              VAC<tspan strokeOpacity="0.2">A</tspan>NCY
            </>
          ) : (
            "VACANCY"
          )}
        </text>
      )}
      {lit &&
        [282, 290, 298, 306, 314].map((bx) => (
          <circle key={bx} cx={bx} cy="158.6" r="0.9" fill={GLOW_SOFT} />
        ))}
    </g>
  );
}

/**
 * Building 19: the Riverton Inn, a two-story 1909 brick railroad hotel with a white bracketed
 * cornice, a full-width front porch, a rear wing and a roadside pole sign. Restored, the neon
 * RIVERTON INN sign glows on the roof, the VACANCY arrow points at the door and the porch is lit.
 */
export function RivertonInn({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until } = useMini(completedJobs);
  const { glow, neon, overlay } = ids;
  return (
    <BuildingSvg name="Riverton Inn" ids={ids} svg={svg}>
      <InnWing p={INN_WORN} worn />
      <InnMain p={INN_WORN} worn />
      <InnRoofSign lit={false} />
      <InnPorch p={INN_WORN} worn />
      <g {...until(8)}>
        <VacancyArrow lit={false} worn />
      </g>

      <g {...overlay(3)}>
        <InnWing p={INN} />
        <Sink x={241.4} y={207} w={8} />
        <rect x="236" y="194" width="6" height="7" fill={STEAMBOAT_SHADE} />
      </g>
      <g {...overlay(4)}>
        <rect x="234" y="146" width="14" height="18" fill="#e6efee" />
        <path
          d="M235 160h12c0 3-2 4-6 4s-6-1-6-4z"
          fill={STEAMBOAT}
          stroke={CHROME}
          strokeWidth="0.6"
        />
        <path d="M246 160v-6h-2" stroke={CHROME} strokeWidth="0.8" fill="none" />
        <path d="M234 155h14" stroke={INN.sash} strokeWidth="2" />
      </g>
      <g {...overlay(1)}>
        <InnMain p={INN} />
        {[64, 96, 168, 200].map((x) => (
          <WindowGlow key={x} x={x} y={182} w={12} h={30} glow={glow} />
        ))}
        <rect x="130" y="184" width="16" height="18" rx="1" fill={GLOW_SOFT} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={70} y={202} s={0.4} />
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={206} y={188} r={2.6} />
        <SoundWaves x={210} y={188} s={0.35} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={137} y={115.6} r={2.4} />
        <WindowGlow x={128} y={114} w={18} h={24} glow={glow} pendants={0} />
      </g>
      <g {...overlay(2)}>
        <InnPorch p={INN} />
        {[84, 192].map((x) => (
          <Lantern key={x} x={x + 4} y={180} lit glow={glow} s={0.6} />
        ))}
        <Pendant x={138} y={174} len={2} lit />
      </g>

      <WornWalk />
      <g {...ids.clutter()}>
        <Overgrowth x={52} y={226} h={48} />
        <Overgrowth x={272} y={236} h={40} flip />
        <Weedy
          spots={[
            [30, 240, 0.7],
            [104, 244, 0.6],
            [176, 240, 0.6],
            [270, 242, 0.7],
          ]}
        />
        <path d="M120 248c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
      </g>
      <g {...overlay(8)}>
        <FreshWalk />
        <InnRoofSign lit neon={neon} />
        <GlowSpot cx={138} cy={78} r={60} glow={glow} />
        <VacancyArrow lit neon={neon} />
        <AlarmBell x={116} y={190} s={0.42} />
        <StringLights x1={40} y1={166} x2={236} y2={166} sag={3} count={16} lit glow={glow} r={1} />
        {[
          [30, 250],
          [254, 250],
        ].map(([x, y]) => (
          <g key={x}>
            <ellipse cx={x} cy={y! + 0.6} rx="8" ry="1.8" fill={SHADOW} />
            <path d={`M${x! - 6} ${y}h12l-1.6-5h-8.8z`} fill={BRICK_RED} />
            <circle cx={x! - 2.4} cy={y! - 7} r="3.4" fill="#7f9a58" />
            <circle cx={x! + 2.6} cy={y! - 7.6} r="3.6" fill="#617c45" />
            <circle cx={x} cy={y! - 10} r="1.4" fill={GOLD} />
          </g>
        ))}
      </g>
    </BuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Riverton Depot
 * --------------------------------------------------------------------------------------------*/

const DEPOT = {
  brick: BRICK_RED,
  brickDark: BRICK_RED_DARK,
  roof: "#4d5a5c",
  roofLine: "#3b4648",
  roofLight: "#6f7c7e",
  trim: STEAMBOAT,
  sash: NAVY,
  door: NAVY,
  bracket: STEAMBOAT_SHADE,
  freight: WOOD_DARK,
  platform: "#c58f78",
};
type DepotPaint = typeof DEPOT;
const DEPOT_WORN = wornPaint(DEPOT);
const WAIT_WINDOWS = [40, 62, 84, 106] as const;

function DepotBody({ p, worn }: { p: DepotPaint; worn?: boolean }) {
  return (
    <g>
      <Brick x={30} y={150} w={260} h={86} color={p.brick} />
      <rect x="30" y="226" width="260" height="10" fill={p.brickDark} opacity="0.35" />
      {WAIT_WINDOWS.map((x) => (
        <g key={x}>
          <Sash
            x={x}
            y={164}
            w={14}
            h={34}
            frame={p.sash}
            state={glassOf(worn)}
            muntins="horizontal"
          />
          <rect x={x - 2} y="200" width="18" height="2.6" fill={p.trim} />
        </g>
      ))}
      <rect x="124" y="170" width="16" height="56" rx="1" fill={p.trim} />
      <rect x="126" y="172" width="12" height="54" fill={p.door} />
      <rect x="128" y="175" width="8" height="18" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <path d="M142 150h40v86h-40z" fill={p.brickDark} opacity="0.25" />
      <path d="M140 160h44l6 6v60h-56v-60z" fill={p.brick} />
      <BrickCourses x={134} y={160} w={56} h={66} color={MORTAR} />
      {[138, 154, 170].map((x, i) => (
        <Sash
          key={x}
          x={x + (i === 1 ? 2 : 0)}
          y={170}
          w={i === 1 ? 16 : 12}
          h={30}
          frame={p.sash}
          state={glassOf(worn)}
          muntins="horizontal"
        />
      ))}
      <rect x="132" y="156" width="60" height="5" fill={p.trim} />
      <rect x="208" y="166" width="62" height="60" fill={p.freight} />
      <path
        d={Array.from({ length: 10 }, (_, i) => `M${212 + i * 6} 168v56`).join("")}
        stroke={worn ? "#7d6f60" : WOOD}
        strokeWidth="1"
      />
      <path
        d="M208 166l31 30 31-30M208 226l31-30 31 30"
        stroke={worn ? "#7d6f60" : WOOD}
        strokeWidth="1.2"
        fill="none"
      />
      <rect x="204" y="162" width="70" height="4" fill={GRAY} />
      <Sash x={278} y={168} w={8} h={10} frame={p.sash} state={glassOf(worn)} muntins="none" />
      {worn && (
        <>
          <Boards x={40} y={164} w={14} h={34} />
          <Boards x={84} y={164} w={14} h={34} />
          <CrackedPane x={62} y={164} w={14} h={34} />
          <Boards x={126} y={176} w={12} h={40} />
          <Boards x={154} y={170} w={18} h={30} />
          <CrackedPane x={278} y={168} w={8} h={10} />
          <path d="M239 196l20 30" stroke={HOLE} strokeWidth="1.4" opacity="0.5" />
          <path d="M70 210h8v4h-8zM196 180h6v4h-6zM34 170h6v4h-6z" fill={HOLE} opacity="0.5" />
          <Grime streaks="M36 156v66M120 156v66M200 156v66M286 156v66" flecks={[[100, 212]]} />
        </>
      )}
    </g>
  );
}

function DepotRoof({ p, worn }: { p: DepotPaint; worn?: boolean }) {
  return (
    <g>
      <path d="M14 152L70 110H250L306 152Z" fill={p.roof} />
      <path
        d={Array.from({ length: 7 }, (_, i) => {
          const y = 116 + i * 6;
          const k = (y - 110) / 42;
          return `M${r2(70 - 56 * k)} ${y}H${r2(250 + 56 * k)}`;
        }).join("")}
        stroke={p.roofLine}
        strokeWidth="0.8"
        opacity="0.6"
      />
      <path d="M18 149L71 111" stroke={p.roofLight} strokeWidth="1" opacity={worn ? 0.2 : 0.6} />
      <rect x="12" y="150" width="296" height="4" rx="1" fill={p.trim} />
      {(
        [
          [33, -1],
          [199, 1],
          [287, 1],
        ] as const
      ).map(([x, dir]) => {
        return (
          <path
            key={x}
            d={`M${x} 168v-14M${x} 164l${dir * 8} -10`}
            stroke={p.bracket}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        );
      })}
      <path d="M136 132L160 96L184 132Z" fill={p.brick} />
      <path
        d="M132 134L160 92L188 134"
        stroke={p.roof}
        strokeWidth="5"
        fill="none"
        strokeLinejoin="round"
      />
      <circle cx="160" cy="118" r="9" fill={p.trim} />
      <circle cx="160" cy="118" r="7.4" fill={worn ? "#bdb5a6" : CREAM_LIGHT} />
      <path d="M160 112v6l4 2" stroke={BROWN} strokeWidth="1" strokeLinecap="round" fill="none" />
      {[0, 3, 6, 9].map((h) => {
        const a = (h / 12) * Math.PI * 2;
        return (
          <circle
            key={h}
            cx={r2(160 + Math.sin(a) * 6)}
            cy={r2(118 - Math.cos(a) * 6)}
            r="0.6"
            fill={BROWN}
          />
        );
      })}
      <rect x="80" y="136" width="160" height="13" rx="1.6" fill={p.trim} />
      <rect x="82" y="138" width="156" height="9" rx="1.2" fill={worn ? DEPOT_WORN.sash : NAVY} />
      <text
        x="160"
        y="145.2"
        textAnchor="middle"
        fontSize="7"
        fontWeight="800"
        letterSpacing="1.6"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.6 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            UN<tspan fillOpacity="0.15">I</tspan>ON DEP<tspan fillOpacity="0.15">O</tspan>T
          </>
        ) : (
          "UNION DEPOT"
        )}
      </text>
      <path d="M262 110v-20M256 92h12" stroke={GRAY} strokeWidth="1.2" />
      <rect
        x="252"
        y="98"
        width="20"
        height="3"
        fill={worn ? GRAY : BRICK_RED}
        transform={worn ? "rotate(-30 262 99)" : "rotate(-12 262 99)"}
      />
      {worn && (
        <>
          <MissingShingles x={40} y={138} w={20} h={6} angle={-20} />
          <MissingShingles x={226} y={124} w={18} h={6} angle={18} />
          <path d="M160 112l3 6-2 5" stroke={HOLE} strokeWidth="0.6" fill="none" />
        </>
      )}
    </g>
  );
}

function Platform({ worn }: { worn?: boolean }) {
  const top = worn ? "#b9a698" : DEPOT.platform;
  return (
    <g>
      <path d="M8 236H312L316 252H4Z" fill={top} />
      <path
        d={
          Array.from(
            { length: 3 },
            (_, i) => `M${8 - i * 1.4} ${240 + i * 4}H${312 + i * 1.4}`,
          ).join("") +
          Array.from({ length: 38 }, (_, i) => `M${10 + i * 8} ${236 + (i % 2) * 4}v4`).join("")
        }
        stroke={worn ? "#9f8c7e" : "#a8725e"}
        strokeWidth="0.6"
      />
      <path d="M4 252H316" stroke={worn ? GRAY : STEAMBOAT_SHADE} strokeWidth="1.6" />
    </g>
  );
}

function DrinkingFountain({ x, worn }: { x: number; worn?: boolean }) {
  return (
    <g>
      <ellipse cx={x} cy="244.6" rx="5" ry="1.4" fill={SHADOW} />
      <rect x={x - 2} y="230" width="4" height="14" fill={worn ? GRAY : "#8f8f8f"} />
      <path d={`M${x - 5} 226h10l-1.4 4h-7.2z`} fill={worn ? GRAY_LIGHT : CHROME} />
      {!worn && (
        <path d={`M${x - 1} 226c1-3 3-4 5-2`} stroke={AQUA} strokeWidth="0.9" fill="none" />
      )}
    </g>
  );
}

function BaggageCart() {
  return (
    <g>
      <ellipse cx="236" cy="249" rx="18" ry="1.8" fill={SHADOW} />
      <rect x="220" y="240" width="32" height="3" fill={GREEN_CART} />
      <circle cx="226" cy="246" r="3" fill="#3a3530" />
      <circle cx="246" cy="246" r="3" fill="#3a3530" />
      <path d="M252 241l8 -6" stroke={GREEN_CART} strokeWidth="1.2" />
      <rect x="222" y="231" width="12" height="9" rx="1" fill="#8a5a3a" />
      <path d="M222 235h12" stroke={BRASS} strokeWidth="0.8" />
      <rect x="236" y="233" width="14" height="7" rx="1" fill={NAVY_LIGHT} />
      <rect x="226" y="226" width="8" height="5" rx="1" fill={GOLD} />
    </g>
  );
}

const GREEN_CART = "#4f7d6a";

/**
 * Building 20: Riverton's union depot, a long 1910 brick passenger-and-freight station under a
 * deep hipped roof on white knee braces, with the agent's bay window, a dormer clock, a train-
 * order semaphore and a board-and-batten freight room. Restored, the UNION DEPOT sign is lit,
 * the platform lamps burn and the clock face glows.
 */
export function RivertonDepot({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids } = useMini(completedJobs);
  const { glow, overlay } = ids;
  return (
    <BuildingSvg name="Riverton Depot" ids={ids} svg={svg}>
      <DepotBody p={DEPOT_WORN} worn />
      <DepotRoof p={DEPOT_WORN} worn />
      <Platform worn />
      <DrinkingFountain x={22} worn />

      <g {...overlay(5)}>
        <DepotBody p={DEPOT} />
        <DepotRoof p={DEPOT} />
        <SpeakerHorn x={128} y={160} dir={-1} s={0.5} />
      </g>
      <g {...overlay(1)}>
        {WAIT_WINDOWS.map((x) => (
          <WindowGlow key={x} x={x} y={164} w={14} h={34} glow={glow} />
        ))}
      </g>
      <g {...overlay(3)}>
        <rect x="278" y="168" width="8" height="10" fill="#e6efee" />
        <Sink x={282.4} y={176} w={6} />
        <WaterPipe d="M292 236v-50h-4" valve={[292, 214]} />
      </g>
      <g {...overlay(6)}>
        <WindowGlow x={156} y={170} w={16} h={30} glow={glow} pendants={0} />
        <Intercom x={164} y={190} s={0.45} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={69} y={165.6} r={2.2} />
      </g>
      <g {...overlay(2)}>
        <Platform />
        {[16, 304].map((x) => (
          <LampPost key={x} x={x} y={248} lit scale={0.62} />
        ))}
      </g>
      <g {...overlay(4)}>
        <DrinkingFountain x={22} />
      </g>

      <g {...ids.clutter()}>
        <Overgrowth x={30} y={236} h={40} />
        <Overgrowth x={290} y={236} h={36} flip />
        <Weedy
          spots={[
            [54, 240, 0.7],
            [150, 244, 0.6],
            [220, 240, 0.6],
            [280, 246, 0.7],
          ]}
        />
        <path d="M186 248c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
      </g>
      <g {...overlay(8)}>
        <AlarmBell x={214} y={156} s={0.4} />
        <GlowSpot cx={160} cy={118} r={20} glow={glow} />
        <circle cx="160" cy="118" r="7.4" fill={GLOW_SOFT} />
        <path d="M160 112v6l4 2" stroke={BROWN} strokeWidth="1" strokeLinecap="round" fill="none" />
        {[0, 3, 6, 9].map((h) => {
          const a = (h / 12) * Math.PI * 2;
          return (
            <circle
              key={h}
              cx={r2(160 + Math.sin(a) * 6)}
              cy={r2(118 - Math.cos(a) * 6)}
              r="0.6"
              fill={BROWN}
            />
          );
        })}
        {[96, 128, 160, 192, 224].map((x) => (
          <g key={x}>
            <path d={`M${x} 135v-3c0-2 3-2 4-1`} stroke={NAVY} strokeWidth="0.9" fill="none" />
            <path d={`M${x + 2} 131h5l-1.4 -2h-2.2z`} fill={NAVY} />
            <ellipse cx={x + 4.6} cy="133" rx="3" ry="2" fill={GLOW_SOFT} opacity="0.9" />
          </g>
        ))}
        <GlowSpot cx={160} cy={142} r={56} glow={glow} />
        <rect
          x="252"
          y="98"
          width="20"
          height="3"
          fill={GREEN_CART}
          transform="rotate(-45 262 99)"
        />
        <circle cx="262" cy="92" r="1.6" fill="#8ff08a" />
        <BaggageCart />
      </g>
    </BuildingSvg>
  );
}

export const RIVERTON_MINIS = {
  "riverton-steamboat-landing": RivertonSteamboatLanding,
  "riverton-fish-market": RivertonFishMarket,
  "riverton-inn": RivertonInn,
  "riverton-depot": RivertonDepot,
} as const;
