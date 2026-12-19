import { missionParapet } from "./harmony-shapes";
import { useBuilding, wornPaint } from "./building";
import type { BuildingProps } from "./building";
import { CrackedPane, WindowGlow } from "./cedar-hollow-kit";
import {
  CITRUS,
  CITRUS_DARK,
  HARMONY_SKY,
  LEMON,
  MISSION_STUCCO,
  MISSION_STUCCO_DEEP,
  MISSION_STUCCO_SHADE,
  PALM_DARK,
  POLICE_BLUE,
  TILE_RED,
  TILE_RED_DARK,
  TILE_RED_LIGHT,
} from "./harmony";
import {
  CitrusTree,
  DryWeeds,
  HARMONY_FESTIVE,
  HarmonyBuildingSvg,
  NEON_CITRUS,
  NEON_CROSS,
  Oleander,
  PalmTree,
  PeriodSedan,
  SANS,
  SERIF,
  StuccoCracks,
  TileRoof,
} from "./harmony-kit";
import { Bunting } from "./bluebird-lake-kit";
import {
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
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  Intercom,
  NeonWord,
  Pendant,
  PullStation,
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
  type GlassState,
} from "./parts";
import { Tumbleweed } from "./sagebrush-flats-kit";

/**
 * Harmony buildings 27–30 in miniature: the same `0 0 320 280` contract as the full building
 * art (run-down base, `overlay-1`…`overlay-8` in paint order), drawn with fewer details so the
 * town map is complete until each full building lands. Each mini's overlays follow its eight
 * job labels in `harmony.ts`; job 1 repaints the building, and job 8 always adds the signature
 * finish and sweeps the grounds.
 */

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const PLANK = "#a99c86";
const CONDUIT = "#b23a2e";
const APRON = "#e9dcc4";
const APRON_WORN = "#cfc2aa";
const WALK = "M10 236H312L316 252H4Z";

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

function useMini(completedJobs: number) {
  const ids = useBuilding(completedJobs);
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  return { ids, until, palmWear: r2(1 - ids.jobs / 8) };
}

const STUCCO = {
  wall: MISSION_STUCCO,
  shade: MISSION_STUCCO_SHADE,
  deep: MISSION_STUCCO_DEEP,
  trim: TILE_RED_DARK,
  letter: TILE_RED_DARK,
  door: "#7a4e32",
  doorDark: "#5e3a24",
  frame: "#6b4a34",
  iron: "#2f3336",
  accent: PALM_DARK,
};
type Paint = typeof STUCCO;
const STUCCO_WORN = wornPaint(STUCCO);

function WornApron() {
  return (
    <g>
      <path d={WALK} fill={APRON_WORN} />
      <path d="M10 236H312" stroke={GRAY} strokeWidth="1.2" />
      <path
        d="M46 238l5 5 4-1 3 7M150 237l-3 6 5 5M238 240l6 3 2 7M292 238l-4 6"
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
        opacity="0.65"
      />
    </g>
  );
}

function FreshApron() {
  return (
    <g>
      <path d={WALK} fill={APRON} />
      <path d="M10 236H312" stroke="#d4c4a6" strokeWidth="1.6" />
      <path
        d="M60 236l-2 16M120 236l-1 16M180 236l1 16M240 236l2 16M296 236l3 16"
        stroke="#d4c4a6"
        strokeWidth="0.6"
      />
      <path d="M12 236.6h298" stroke="white" strokeWidth="0.6" opacity="0.5" />
    </g>
  );
}

function DryScrub({ spots }: { spots: [number, number, number][] }) {
  return (
    <g>
      {spots.map(([x, y, s], i) =>
        i % 3 === 2 ? (
          <Tumbleweed key={`${x}-${y}`} x={x} y={y} s={s * 0.8} />
        ) : (
          <DryWeeds key={`${x}-${y}`} x={x} y={y} s={s * 1.4} flip={i % 2 === 1} />
        ),
      )}
    </g>
  );
}

/** A dead neon word with one burned-out letter (`ghost`) left as a ghost inside one `<text>`. */
function DeadNeon({
  x,
  y,
  text,
  size,
  ghost,
  font = SANS,
  spacing,
}: {
  x: number;
  y: number;
  text: string;
  size: number;
  ghost: number;
  font?: string;
  spacing?: number;
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize={size}
      fontWeight="800"
      fontFamily={font}
      letterSpacing={spacing}
      fill="none"
      stroke={GRAY_LIGHT}
      strokeWidth="1.1"
      opacity="0.8"
    >
      {text.slice(0, ghost)}
      <tspan strokeOpacity="0.15">{text[ghost]}</tspan>
      {text.slice(ghost + 1)}
    </text>
  );
}

/** A square-headed window in a deep stucco reveal. */
function Win({
  x,
  y,
  w,
  h,
  p,
  worn,
  muntins = "cross",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  p: Paint;
  worn?: boolean;
  muntins?: "cross" | "vertical" | "horizontal" | "none" | "grid";
}) {
  return (
    <g>
      <rect x={x - 1.6} y={y - 1.6} width={w + 3.2} height={h + 1.6} fill={p.deep} />
      <Sash x={x} y={y} w={w} h={h} frame={p.frame} state={glassOf(worn)} muntins={muntins} />
      <rect x={x - 2.4} y={y + h} width={w + 4.8} height="2" fill={p.shade} />
    </g>
  );
}

/** An arched-head window outline from `top` to `sill`, `w` wide at `x`. */
const arch = (x: number, w: number, top: number, sill: number) =>
  `M${x} ${sill}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${sill}Z`;

/** A lit warm pane laid into the arched opening at `x`. */
function LitArch({
  x,
  w,
  top,
  sill,
  glow,
}: {
  x: number;
  w: number;
  top: number;
  sill: number;
  glow: string;
}) {
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={(top + sill) / 2} r={w * 1.1} glow={glow} />
      <path d={arch(x, w, top, sill)} fill="#f6dfaa" />
      <path
        d={`M${x + w / 2} ${top}V${sill}M${x} ${top + w / 2 + 2}h${w}`}
        stroke={STUCCO.frame}
        strokeWidth="0.9"
      />
    </g>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Harmony Hospital
 * --------------------------------------------------------------------------------------------*/

const WARD_X = [42, 66, 90, 214, 238, 262] as const;
const WARD_ROWS = [130, 178] as const;
const WARD_W = 16;
const WARD_H = 22;

function HospitalBody({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <TileRoof x1={24} x2={136} y={118} h={14} inset={12} wear={worn ? 1 : 0} broken={worn} />
      <TileRoof x1={184} x2={296} y={118} h={14} inset={12} wear={worn ? 1 : 0} broken={worn} />
      <rect x="30" y="116" width="100" height="120" fill={p.wall} />
      <rect x="190" y="116" width="100" height="120" fill={p.wall} />
      <rect x="30" y="116" width="4" height="120" fill={p.shade} />
      <rect x="286" y="116" width="4" height="120" fill={p.deep} opacity="0.4" />
      <rect x="28" y="164" width="104" height="3" fill={p.shade} />
      <rect x="188" y="164" width="104" height="3" fill={p.shade} />
      {WARD_ROWS.map((wy) =>
        WARD_X.map((wx) => (
          <Win key={`${wx}-${wy}`} x={wx} y={wy} w={WARD_W} h={WARD_H} p={p} worn={worn} />
        )),
      )}

      <rect x="124" y="104" width="72" height="132" fill={p.wall} />
      <rect x="124" y="104" width="4" height="132" fill={p.shade} />
      <path d={missionParapet(160, 104, 78, 22)} fill={p.wall} />
      <path d={missionParapet(160, 104, 78, 22)} stroke={p.shade} strokeWidth="1.4" fill="none" />
      <rect x="146" y="62" width="28" height="22" fill={p.wall} />
      <rect x="146" y="62" width="3" height="22" fill={p.shade} />
      {[150, 158.6, 167.2].map((lx) => (
        <path key={lx} d={arch(lx, 5.6, 66, 80)} fill={worn ? "#5f5448" : "#9fb8c6"} />
      ))}
      <TileRoof x1={142} x2={178} y={63} h={12} inset={16} wear={worn ? 1 : 0} pitch={2.4} />
      <circle cx="160" cy="49" r="1.8" fill={p.trim} />
      <rect x="130" y="110" width="60" height="11" rx="1" fill={p.shade} />
      <text
        x="160"
        y="118.4"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="800"
        letterSpacing="1"
        fill={p.letter}
        opacity={worn ? 0.6 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            HOSP<tspan fillOpacity="0.15">I</tspan>TAL
          </>
        ) : (
          "HOSPITAL"
        )}
      </text>
      {[136, 172].map((wx) => (
        <g key={wx}>
          <path d={arch(wx - 2, 16, 126, 156)} fill={p.deep} />
          <path d={arch(wx, 12, 128, 156)} fill={worn ? GRAY : "#cfe0e6"} />
          <path d={`M${wx + 6} 134V156`} stroke={p.frame} strokeWidth="0.8" />
        </g>
      ))}
      <path d={arch(148, 24, 196, 236)} fill={p.deep} />
      <path d={arch(151, 18, 199, 236)} fill={p.door} />
      <path d={`M160 208V236`} stroke={p.doorDark} strokeWidth="1" />
      <rect x="152.6" y="212" width="5.6" height="10" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <rect x="161.8" y="212" width="5.6" height="10" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <path d="M136 192H184L180 186H140Z" fill={p.trim} />
      <path d="M136 192H184" stroke={p.doorDark} strokeWidth="0.8" />
      <rect x="138" y="192" width="2.6" height="44" fill={p.shade} />
      <rect x="179.4" y="192" width="2.6" height="44" fill={p.shade} />
      <Win x={132} y={206} w={10} h={14} p={p} worn={worn} muntins="none" />
      <g>
        <rect
          x="153"
          y="164"
          width="14"
          height="14"
          rx="1"
          fill={worn ? "#d9d0c0" : CREAM_LIGHT}
          stroke={p.shade}
          strokeWidth="1"
        />
        <path
          d="M158 166.6h4v3.4h3.4v4h-3.4v3.4h-4v-3.4h-3.4v-4h3.4z"
          fill={worn ? GRAY : "#c9a39a"}
        />
      </g>
      {worn && (
        <g>
          <StuccoCracks x={48} y={120} s={1} />
          <StuccoCracks x={252} y={168} s={1} />
          <StuccoCracks x={182} y={130} s={0.8} />
          <path d="M100 150h10v7h-10zM206 204h9v6h-9z" fill={p.deep} />
          <CrackedPane x={66} y={130} w={WARD_W} h={WARD_H} />
          <CrackedPane x={262} y={178} w={WARD_W} h={WARD_H} />
          <Grime streaks="M36 170v60M128 140v80M284 120v100" flecks={[[110, 228]]} />
          <path d="M152 204l16 30M168 204l-16 30" stroke={PLANK} strokeWidth="2.4" />
        </g>
      )}
    </g>
  );
}

function RedCross({
  lit,
  neon,
  glow,
  worn,
}: {
  lit?: boolean;
  neon?: string;
  glow?: string;
  worn?: boolean;
}) {
  const d = "M156 164h8v7h7v8h-7v7h-8v-7h-7v-8h7z";
  return (
    <g transform={worn ? "rotate(-8 160 175)" : undefined}>
      {lit && glow && <GlowSpot cx={160} cy={175} r={26} glow={glow} />}
      <rect
        x="146"
        y="161"
        width="28"
        height="28"
        rx="2"
        fill={worn ? "#d3c9b8" : CREAM_LIGHT}
        stroke={STUCCO.shade}
        strokeWidth="1.2"
      />
      {lit ? (
        <g>
          {neon && <path d={d} fill={NEON_CROSS.tube} filter={`url(#${neon})`} opacity="0.9" />}
          <path d={d} fill={NEON_CROSS.tube} />
          <path d={d} fill="none" stroke={NEON_CROSS.core} strokeWidth="0.8" />
        </g>
      ) : (
        <path d={d} fill={worn ? GRAY : "#c9a39a"} opacity={worn ? 0.6 : 1} />
      )}
    </g>
  );
}

/** A white 1950s ambulance with a red cross on the side, ground point (`x`, `y`). */
function Ambulance({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g>
      <PeriodSedan x={x} y={y} scale={s} body="#f4f1ea" top="#f4f1ea" />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path
          d="M-10 -14h4v-3.2h3.2v-4h-3.2v-3.2h-4v3.2h-3.2v4h3.2z"
          fill="#c9392d"
          transform="translate(-4 4)"
        />
        <rect x="1.4" y="-28" width="4.4" height="2.4" rx="1" fill="#e2402f" />
      </g>
    </g>
  );
}

/**
 * Building 27: Harmony Hospital, a mission-revival county hospital with two long ward wings
 * under red tile, a raised center block with a curving parapet and an arcaded lantern cupola,
 * and an entrance canopy under the red-cross sign. Restored, the red cross is lit over the
 * entrance, the ward windows are warm and the white ambulance waits at the door.
 */
export function HarmonyHospital({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <HarmonyBuildingSvg name="Harmony Hospital" ids={ids} svg={svg}>
      <PalmTree x={18} y={232} s={1.3} wear={palmWear} lean={-4} />
      <PalmTree x={304} y={232} s={1.2} wear={palmWear} lean={4} flip />
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <HospitalBody p={STUCCO_WORN} worn />
      <g {...until(8)}>
        <RedCross worn />
      </g>
      <g {...until(1)}>
        {WARD_X.filter((_, i) => i % 2 === 0).map((wx) => (
          <Boards key={wx} x={wx} y={178} w={WARD_W} h={WARD_H} />
        ))}
      </g>

      <g {...overlay(1)}>
        <HospitalBody p={STUCCO} />
        <RedCross />
        {[150, 158.6, 167.2].map((lx) => (
          <path key={lx} d={arch(lx, 5.6, 66, 80)} fill="#f6dfaa" />
        ))}
        <GlowSpot cx={160} cy={73} r={20} glow={glow} />
      </g>
      <g {...overlay(2)}>
        {WARD_ROWS.map((wy) =>
          WARD_X.map((wx) => (
            <WindowGlow key={`${wx}-${wy}`} x={wx} y={wy} w={WARD_W} h={WARD_H} glow={glow} />
          )),
        )}
      </g>
      <g {...overlay(3)}>
        <rect x="56" y="104" width="3" height="10" fill="#7d7a74" />
        <rect x="262" y="104" width="3" height="10" fill="#7d7a74" />
        <WaterPipe d="M34 236v-60h6" valve={[34, 214]} />
      </g>
      <g {...overlay(4)}>
        <rect x="132" y="206" width="10" height="14" fill="#f0dcae" />
        <g transform="translate(132.6 214) scale(0.6)">
          <Sink x={0} y={0} w={14} />
        </g>
        <GlowSpot cx={137} cy={212} r={9} glow={glow} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={188} y={212} s={0.7} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={193} y={210} s={0.36} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={286} y={150} dir={-1} s={0.5} />
        <path d="M290 146v8" stroke={STUCCO.iron} strokeWidth="0.8" />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={50} y={131.4} r={2} />
        <SmokeAlarm x={246} y={131.4} r={2} />
        <path d="M120 236v-24" stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={120} y={208} />
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [24, 236, 0.5],
            [108, 238, 0.5],
            [212, 236, 0.4],
            [300, 238, 0.5],
            [252, 246, 0.6],
          ]}
        />
      </g>
      <g {...overlay(8)}>
        <path d="M188 180v8" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={188} y={192} s={0.36} />
        <RedCross lit neon={neon} glow={glow} />
        <path d="M140 193h40" stroke={GLOW} strokeWidth="2" opacity="0.4" />
        <Oleander x={46} y={238} s={0.7} bloom />
        <Oleander x={112} y={238} s={0.6} bloom />
        <Oleander x={208} y={238} s={0.6} bloom />
        <Ambulance x={250} y={250} s={0.72} />
      </g>
    </HarmonyBuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * KHMY Radio Station
 * --------------------------------------------------------------------------------------------*/

const RADIO = {
  ...STUCCO,
  band: HARMONY_SKY,
  bandDark: "#5f8fb3",
  fin: TILE_RED,
  finDark: TILE_RED_DARK,
  tower: "#c9503f",
  towerLight: "#f4f1ea",
};
type RadioPaint = typeof RADIO;
const RADIO_WORN = wornPaint(RADIO);
const STUDIO = { x: 72, y: 168, w: 54, h: 34 };
const DARK = { x: 136, y: 172, w: 12, h: 14 };

function Tower({ p, worn }: { p: RadioPaint; worn?: boolean }) {
  const legs = (y: number) => r2(16 - (y - 30) * 0.06);
  const tiers = [40, 70, 100, 130, 160, 190, 220];
  return (
    <g transform={worn ? "rotate(3 266 236)" : undefined}>
      <path
        d={`M${266 - 16} 236L264 28H268L${266 + 16} 236`}
        stroke={p.tower}
        strokeWidth="1.8"
        fill="none"
      />
      {tiers.map((ty, i) => (
        <g key={ty}>
          <path
            d={`M${r2(266 - legs(ty) * (ty / 236))} ${ty}H${r2(266 + legs(ty) * (ty / 236))}`}
            stroke={i % 2 ? p.towerLight : p.tower}
            strokeWidth="2.4"
          />
          {i < tiers.length - 1 && (
            <path
              d={`M${r2(266 - legs(ty) * (ty / 236))} ${ty}L${r2(266 + legs(tiers[i + 1]!) * (tiers[i + 1]! / 236))} ${tiers[i + 1]}M${r2(266 + legs(ty) * (ty / 236))} ${ty}L${r2(266 - legs(tiers[i + 1]!) * (tiers[i + 1]! / 236))} ${tiers[i + 1]}`}
              stroke={p.tower}
              strokeWidth="0.7"
              opacity="0.8"
            />
          )}
        </g>
      ))}
      {worn ? (
        <path d="M266 28l6 -8 4 2" stroke={p.tower} strokeWidth="1.2" fill="none" />
      ) : (
        <path d="M266 28V12" stroke={p.tower} strokeWidth="1.2" />
      )}
      <circle cx="266" cy={worn ? 22 : 12} r="1.8" fill={worn ? GRAY : "#8a3a30"} />
    </g>
  );
}

function RadioBody({ p, worn }: { p: RadioPaint; worn?: boolean }) {
  return (
    <g>
      <path d="M30 236V136H182Q202 136 202 156V236Z" fill={p.wall} />
      <rect x="30" y="136" width="4" height="100" fill={p.shade} />
      <path d="M26 136H184Q206 136 206 158V162H202V156Q202 140 182 140H26Z" fill={p.band} />
      <path d="M26 140H182Q202 140 202 160" stroke={p.bandDark} strokeWidth="0.8" fill="none" />
      {[146, 150, 154].map((ly) => (
        <path
          key={ly}
          d={`M40 ${ly}H66M180 ${ly}Q196 ${ly} 198 ${ly + 6}`}
          stroke={p.band}
          strokeWidth="1.4"
          strokeDasharray={worn ? "10 3 16 5" : undefined}
          fill="none"
        />
      ))}
      <TileRoof x1={70} x2={170} y={137} h={10} inset={6} wear={worn ? 1 : 0} broken={worn} />
      <text
        x="120"
        y="158.6"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="800"
        letterSpacing="1.4"
        fill={p.letter}
        opacity={worn ? 0.6 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            RADIO 1<tspan fillOpacity="0.15">4</tspan>50
          </>
        ) : (
          "RADIO 1450"
        )}
      </text>
      <rect
        x={STUDIO.x - 3}
        y={STUDIO.y - 3}
        width={STUDIO.w + 6}
        height={STUDIO.h + 5}
        rx="2"
        fill={p.deep}
      />
      <Sash
        x={STUDIO.x}
        y={STUDIO.y}
        w={STUDIO.w}
        h={STUDIO.h}
        frame={p.bandDark}
        state={glassOf(worn)}
        muntins="vertical"
      />
      <Win x={DARK.x} y={DARK.y} w={DARK.w} h={DARK.h} p={p} worn={worn} muntins="none" />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 3 }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={184 + c * 5.4}
            y={168 + r * 6}
            width="4.6"
            height="5.2"
            rx="0.6"
            fill={worn ? "#bdb6a6" : "#cfe6ee"}
            opacity="0.9"
          />
        )),
      )}
      <rect x="40" y="186" width="24" height="50" rx="1" fill={p.band} />
      <rect x="42" y="188" width="20" height="48" fill={p.door} />
      <rect x="44.6" y="192" width="14.8" height="18" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <circle cx="58" cy="216" r="0.9" fill={worn ? GRAY : CHROME} />
      <rect x="38" y="180" width="28" height="3" fill={p.bandDark} />
      <Win x={154} y={206} w={10} h={10} p={p} worn={worn} muntins="none" />
      <rect x="170" y="206" width="20" height="30" fill={p.deep} />
      <text
        x="180"
        y="203"
        textAnchor="middle"
        fontSize="3"
        fontWeight="800"
        fill={p.letter}
        fontFamily={SANS}
        opacity={worn ? 0.5 : 0.9}
      >
        TRANSMITTER
      </text>
      <rect x="172" y="208" width="16" height="28" fill={p.door} />
      {worn && (
        <g>
          <Boards x={STUDIO.x + 2} y={STUDIO.y} w={STUDIO.w - 4} h={STUDIO.h} />
          <CrackedPane x={DARK.x} y={DARK.y} w={DARK.w} h={DARK.h} />
          <StuccoCracks x={36} y={150} s={1} />
          <StuccoCracks x={150} y={190} s={0.9} />
          <path d="M98 214h12v8H98z" fill={p.deep} />
          <path d="M44 196l16 26M60 196l-16 26" stroke={PLANK} strokeWidth="2.4" />
          <Grime streaks="M34 160v70M130 170v60M196 180v50" flecks={[[110, 228]]} />
        </g>
      )}
    </g>
  );
}

function KhmyFin({ worn, lit, neon }: { worn?: boolean; lit?: boolean; neon?: string }) {
  const p = worn ? RADIO_WORN : RADIO;
  return (
    <g>
      <path d="M104 136V64L118 54L132 64V136Z" fill={p.fin} />
      <path d="M104 64L118 54L132 64" stroke={p.finDark} strokeWidth="1.4" fill="none" />
      <path d="M106 66V134" stroke="white" strokeWidth="0.7" opacity="0.35" />
      <rect x="108" y="68" width="20" height="62" rx="2" fill={p.finDark} />
      {(["K", "H", "M", "Y"] as const).map((ch, i) =>
        lit ? (
          <NeonWord
            key={ch}
            x={118}
            y={83 + i * 14}
            text={ch}
            size={12}
            lit
            neon={neon}
            tube={NEON_CITRUS.tube}
            core={NEON_CITRUS.core}
            font={SANS}
          />
        ) : worn && i === 2 ? (
          <DeadNeon key={ch} x={118} y={83 + i * 14} text={ch} size={12} ghost={0} />
        ) : (
          <NeonWord key={ch} x={118} y={83 + i * 14} text={ch} size={12} lit={false} font={SANS} />
        ),
      )}
      <circle cx="118" cy="50" r="4" fill={lit ? GLOW_SOFT : worn ? DIM : GRAY_LIGHT} />
    </g>
  );
}

/** A 1950s ribbon microphone on a desk stand, base at (`x`, `y`). */
function Microphone({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 3} ${y}h6`} stroke={CHROME} strokeWidth="1.2" />
      <path d={`M${x} ${y}v-6`} stroke={CHROME} strokeWidth="0.8" />
      <rect
        x={x - 2.4}
        y={y - 12}
        width="4.8"
        height="6.4"
        rx="2.4"
        fill={CHROME}
        stroke="#8a8a86"
        strokeWidth="0.4"
      />
      <path
        d={`M${x - 1.6} ${y - 10}h3.2M${x - 1.6} ${y - 8.4}h3.2`}
        stroke="#8a8a86"
        strokeWidth="0.4"
      />
    </g>
  );
}

/**
 * Building 28: KHMY Radio Station, a streamline stucco studio with a rounded sky-blue band,
 * glass-block corner and a big studio window, a red tile-capped fin spelling KHMY in neon,
 * and the red-and-white transmitter tower beside it. Restored, the KHMY sign glows citrus
 * orange, ON AIR is lit and the antenna light shines red at the top of the tower.
 */
export function KhmyRadioStation({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <HarmonyBuildingSvg name="KHMY Radio Station" ids={ids} svg={svg}>
      <PalmTree x={18} y={234} s={1.08} wear={palmWear} lean={-4} />
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <g {...until(1)}>
        <Tower p={RADIO_WORN} worn />
      </g>
      <RadioBody p={RADIO_WORN} worn />
      <g {...until(8)}>
        <KhmyFin worn />
      </g>

      <g {...overlay(1)}>
        <Tower p={RADIO} />
        <RadioBody p={RADIO} />
        <KhmyFin />
        <GlowSpot cx={STUDIO.x + STUDIO.w / 2} cy={STUDIO.y + 16} r={34} glow={glow} />
        <Sash
          x={STUDIO.x}
          y={STUDIO.y}
          w={STUDIO.w}
          h={STUDIO.h}
          frame={RADIO.bandDark}
          state="lit"
          muntins="vertical"
        >
          <rect x={STUDIO.x} y={STUDIO.y + 22} width={STUDIO.w} height="12" fill={WOOD} />
          <path
            d={`M${STUDIO.x} ${STUDIO.y + 22}h${STUDIO.w}`}
            stroke={WOOD_DARK}
            strokeWidth="1"
          />
          <rect x={STUDIO.x + 30} y={STUDIO.y + 12} width="16" height="10" rx="1" fill="#6f6a62" />
          {[0, 1, 2, 3].map((k) => (
            <circle
              key={k}
              cx={STUDIO.x + 33 + k * 3.4}
              cy={STUDIO.y + 16}
              r="1"
              fill={CREAM_LIGHT}
            />
          ))}
          <rect
            x={STUDIO.x + 6}
            y={STUDIO.y + 4}
            width="12"
            height="9"
            rx="1"
            fill={CREAM_LIGHT}
            stroke={BROWN}
            strokeWidth="0.4"
          />
          <circle cx={STUDIO.x + 9} cy={STUDIO.y + 8.6} r="2.4" fill="#3a3530" />
          <circle cx={STUDIO.x + 15} cy={STUDIO.y + 8.6} r="2.4" fill="#3a3530" />
        </Sash>
      </g>
      <g {...overlay(2)}>
        <rect x={DARK.x} y={DARK.y} width={DARK.w} height={DARK.h} fill="#d9564a" />
        <circle cx={DARK.x + DARK.w / 2} cy={DARK.y + 5} r="1.6" fill="#ffb0a0" />
        <circle cx={DARK.x + DARK.w / 2} cy={DARK.y + 7} r="8" fill="#e2402f" opacity="0.25" />
      </g>
      <g {...overlay(3)}>
        <rect x="154" y="206" width="10" height="10" fill="#eef3ef" />
        <rect x="154" y="206" width="10" height="10" fill={GLOW_SOFT} opacity="0.5" />
        <rect x="158" y="124" width="3" height="12" fill="#7d7a74" />
        <WaterPipe d="M150 236v-20h4" valve={[150, 228]} />
      </g>
      <g {...overlay(4)}>
        <g transform="translate(154.6 213) scale(0.55)">
          <Sink x={0} y={0} w={14} />
        </g>
        <WaterPipe d="M166 236v-14h-2" valve={[166, 230]} />
      </g>
      <g {...overlay(5)}>
        <Microphone x={STUDIO.x + 22} y={STUDIO.y + 22} />
        <rect x="80" y="160" width="20" height="6" rx="1" fill="#c9392d" />
        <text
          x="90"
          y="164.6"
          textAnchor="middle"
          fontSize="3.8"
          fontWeight="800"
          letterSpacing="0.4"
          fill="white"
          fontFamily={SANS}
        >
          ON AIR
        </text>
        <GlowSpot cx={90} cy={163} r={10} glow={glow} />
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={168} y={180} r={3.4} />
        <SpeakerHorn x={196} y={128} s={0.55} />
        <path d="M192 136v-12" stroke={RADIO.iron} strokeWidth="0.8" />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={174} y={180} s={0.42} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={STUDIO.x + 46} y={STUDIO.y + 1.6} r={2.2} />
        <path d="M68 236v-30" stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={68} y={202} />
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [28, 236, 0.5],
            [96, 238, 0.5],
            [210, 236, 0.5],
            [300, 238, 0.5],
            [236, 246, 0.6],
          ]}
        />
        <path d="M222 236l10-4 12 2" stroke="#8a8070" strokeWidth="1.2" fill="none" />
      </g>
      <g {...overlay(8)}>
        <path d="M180 196v6" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={180} y={192} s={0.32} />
        <KhmyFin lit neon={neon} />
        <GlowSpot cx={118} cy={100} r={40} glow={glow} />
        <circle cx="266" cy="12" r="10" fill="#ff5a46" opacity="0.3" filter={`url(#${neon})`} />
        <circle cx="266" cy="12" r="2.2" fill="#ff6a50" />
        <circle cx="266" cy="70" r="1.4" fill="#ff6a50" />
        <circle cx="266" cy="130" r="1.4" fill="#ff6a50" />
        <Oleander x={226} y={238} s={0.6} bloom />
        <PeriodSedan x={258} y={252} scale={0.6} body={CITRUS} top={CREAM_LIGHT} />
      </g>
    </HarmonyBuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Harmony Town Hall
 * --------------------------------------------------------------------------------------------*/

const ARCADE = [56, 92, 128, 176, 212, 248] as const;
const UP_ARCH = [60, 96, 212, 248] as const;
const PRINT = { x: 30, y: 196, w: 14, h: 18 };

function HallBody({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <TileRoof x1={14} x2={306} y={128} h={18} inset={30} wear={worn ? 1 : 0} broken={worn} />
      <rect x="22" y="126" width="276" height="110" fill={p.wall} />
      <rect x="22" y="126" width="4" height="110" fill={p.shade} />
      <rect x="294" y="126" width="4" height="110" fill={p.deep} opacity="0.4" />
      <rect x="20" y="176" width="280" height="4" fill={p.shade} />
      <rect x="40" y="181" width="240" height="10" rx="1" fill={p.trim} />
      <path d="M40 181.6h240" stroke="white" strokeWidth="0.5" opacity="0.25" />
      <text
        x="160"
        y="188.6"
        textAnchor="middle"
        fontSize="6.6"
        fontWeight="800"
        letterSpacing="2.6"
        fill={worn ? "#d8ccb8" : CREAM_LIGHT}
        opacity={worn ? 0.55 : 0.9}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            TOWN H<tspan fillOpacity="0.14">A</tspan>LL
          </>
        ) : (
          "TOWN HALL"
        )}
      </text>
      {ARCADE.map((ax) => (
        <g key={ax}>
          <path d={arch(ax, 22, 194, 236)} fill={worn ? "#6f6255" : "#86705a"} />
          <path d={`M${ax} 205a11 11 0 0 1 22 0`} stroke={p.shade} strokeWidth="1.4" fill="none" />
        </g>
      ))}
      <path d="M144 236V200a16 16 0 0 1 32 0V236Z" fill={p.deep} />
      <path d="M148 236V202a12 12 0 0 1 24 0V236Z" fill={p.door} />
      <path d="M160 206V236" stroke={p.doorDark} strokeWidth="1" />
      {UP_ARCH.map((ux) => (
        <g key={ux}>
          <path d={arch(ux - 2, 18, 134, 170)} fill={p.deep} />
          <path d={arch(ux, 14, 136, 170)} fill={worn ? GRAY : "#cfe0e6"} />
          <path d={`M${ux + 7} 143V170M${ux} 152h14`} stroke={p.frame} strokeWidth="0.8" />
          <rect x={ux - 3} y="170" width="20" height="2.4" fill={p.shade} />
        </g>
      ))}
      <Win x={PRINT.x} y={PRINT.y} w={PRINT.w} h={PRINT.h} p={p} worn={worn} />
      <Win x={282} y={198} w={9} h={9} p={p} worn={worn} muntins="none" />
      {worn && (
        <g>
          <StuccoCracks x={40} y={140} s={1} />
          <StuccoCracks x={270} y={150} s={1} />
          <StuccoCracks x={112} y={196} s={0.8} />
          <path d="M84 140h12v8H84zM236 186h10v6h-10z" fill={p.deep} />
          <CrackedPane x={UP_ARCH[1]} y={144} w={14} h={26} />
          <Boards x={PRINT.x} y={PRINT.y} w={PRINT.w} h={PRINT.h} />
          <path d="M148 206l24 26M172 206l-24 26" stroke={PLANK} strokeWidth="2.6" />
          <Grime streaks="M26 140v90M134 140v40M292 136v94" flecks={[[200, 170]]} />
        </g>
      )}
    </g>
  );
}

function ClockTower({
  p,
  worn,
  lit,
  glow,
}: {
  p: Paint;
  worn?: boolean;
  lit?: boolean;
  glow?: string;
}) {
  return (
    <g>
      <rect x="138" y="70" width="44" height="110" fill={p.wall} />
      <rect x="138" y="70" width="4" height="110" fill={p.shade} />
      <rect x="134" y="118" width="52" height="4" fill={p.shade} />
      <rect x="134" y="70" width="52" height="4" fill={p.shade} />
      {lit && glow && <GlowSpot cx={160} cy={96} r={26} glow={glow} />}
      <circle cx="160" cy="96" r="12.4" fill={p.shade} />
      <circle
        cx="160"
        cy="96"
        r="10.4"
        fill={lit ? GLOW_SOFT : worn ? "#d3c9b8" : CREAM_LIGHT}
        stroke={p.trim}
        strokeWidth="0.9"
      />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={r2(160 + Math.cos(a) * 8.4)}
            cy={r2(96 + Math.sin(a) * 8.4)}
            r="0.6"
            fill={BROWN}
            opacity={worn && i % 4 === 1 ? 0.2 : 0.8}
          />
        );
      })}
      <path
        d={worn ? "M160 96l-5 3M160 96l1 -6" : "M160 96v-7M160 96l5 2"}
        stroke={BROWN}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path d={arch(148, 24, 128, 170)} fill={p.deep} />
      <path d={arch(151, 18, 131, 170)} fill={worn ? GRAY : "#cfe0e6"} />
      <path d="M160 140V170M151 152h18" stroke={p.frame} strokeWidth="0.8" />
      <rect x="146" y="40" width="28" height="30" fill={p.wall} />
      <rect x="146" y="40" width="3" height="30" fill={p.shade} />
      <path d={arch(152, 16, 44, 68)} fill="#5e4e42" />
      <path d="M157.4 55h5.2l1 4.6h-7.2z" fill={worn ? "#9a8a6c" : GOLD} />
      <TileRoof
        x1={142}
        x2={178}
        y={41}
        h={16}
        inset={16}
        wear={worn ? 1 : 0}
        broken={worn}
        pitch={2.4}
      />
      <circle cx="160" cy="23" r="2" fill={p.trim} />
      <path d="M160 21v-8" stroke={p.iron} strokeWidth="0.8" />
      {worn && <StuccoCracks x={168} y={104} s={0.8} />}
    </g>
  );
}

/**
 * Building 29: Harmony Town Hall on the courthouse square, a broad two-story mission-revival
 * hall with a six-arch arcade, cast TOWN HALL lettering, arched council-chamber windows and a
 * tall clock tower with a belfry and tiled cap. Restored, the clock face and belfry are lit,
 * the TOWN HALL lettering glows and red, orange, green and blue bunting swags the arcade.
 */
export function HarmonyTownHall({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <HarmonyBuildingSvg name="Harmony Town Hall" ids={ids} svg={svg}>
      <PalmTree x={10} y={226} s={1.2} wear={palmWear} lean={-5} />
      <PalmTree x={310} y={226} s={1.14} wear={palmWear} lean={5} flip />
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <HallBody p={STUCCO_WORN} worn />
      <ClockTower p={STUCCO_WORN} worn />
      <g {...until(8)}>
        <path d="M160 23v-10" stroke={GRAY} strokeWidth="0.6" />
      </g>

      <g {...overlay(1)}>
        <HallBody p={STUCCO} />
        <ClockTower p={STUCCO} />
        <GlowSpot cx={PRINT.x + PRINT.w / 2} cy={PRINT.y + 9} r={16} glow={glow} />
        <Sash
          x={PRINT.x}
          y={PRINT.y}
          w={PRINT.w}
          h={PRINT.h}
          frame={STUCCO.frame}
          state="lit"
          muntins="cross"
        >
          <Pendant x={PRINT.x + PRINT.w / 2} y={PRINT.y} len={2} lit />
        </Sash>
      </g>
      <g {...overlay(2)}>
        {UP_ARCH.map((ux) => (
          <LitArch key={ux} x={ux} w={14} top={136} sill={170} glow={glow} />
        ))}
        <LitArch x={151} w={18} top={131} sill={170} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <rect x="282" y="198" width="9" height="9" fill="#eef3ef" />
        <rect x="282" y="198" width="9" height="9" fill={GLOW_SOFT} opacity="0.5" />
        <rect x="270" y="104" width="3" height="12" fill="#7d7a74" />
        <WaterPipe d="M296 236v-30h-4" valve={[296, 222]} />
      </g>
      <g {...overlay(4)}>
        <rect x="18" y="214" width="4" height="22" fill={STUCCO.deep} />
        <g transform="translate(6 222) scale(0.6)">
          <Sink x={0} y={0} w={14} />
        </g>
        <WaterPipe d="M10 236v-8" valve={[10, 232]} />
      </g>
      <g {...overlay(5)}>
        <WallSpeaker x={67} y={145} r={2.6} />
        <WallSpeaker x={255} y={145} r={2.6} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={186} y={112} s={0.5} />
        <SpeakerHorn x={134} y={112} dir={-1} s={0.5} />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={194} y={112} s={0.4} />
        <SoundWaves x={126} y={112} dir={-1} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={103} y={146} r={2} />
        <SmokeAlarm x={219} y={146} r={2} />
        <path d="M134 236v-24" stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={134} y={208} />
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [30, 238, 0.5],
            [100, 238, 0.5],
            [200, 238, 0.4],
            [290, 238, 0.5],
            [250, 246, 0.6],
          ]}
        />
      </g>
      <g {...overlay(8)}>
        <path d="M186 196v6" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={188} y={206} s={0.34} />
        <ClockTower p={STUCCO} lit glow={glow} />
        <LitArch x={151} w={18} top={131} sill={170} glow={glow} />
        <path d={arch(152, 16, 44, 68)} fill="#f6dfaa" />
        <path d="M157.4 55h5.2l1 4.6h-7.2z" fill={GOLD} />
        <GlowSpot cx={160} cy={56} r={18} glow={glow} />
        <text
          x="160"
          y="188.6"
          textAnchor="middle"
          fontSize="6.6"
          fontWeight="800"
          letterSpacing="2.6"
          fill={GLOW}
          stroke={GLOW}
          strokeWidth="2.4"
          opacity="0.75"
          filter={`url(#${neon})`}
          fontFamily={SERIF}
        >
          TOWN HALL
        </text>
        <text
          x="160"
          y="188.6"
          textAnchor="middle"
          fontSize="6.6"
          fontWeight="800"
          letterSpacing="2.6"
          fill="#fff2c8"
          fontFamily={SERIF}
        >
          TOWN HALL
        </text>
        <Bunting
          x1={26}
          y1={173}
          x2={136}
          y2={173}
          sag={3}
          count={9}
          size={3.4}
          colors={HARMONY_FESTIVE}
        />
        <Bunting
          x1={184}
          y1={173}
          x2={294}
          y2={173}
          sag={3}
          count={9}
          size={3.4}
          colors={HARMONY_FESTIVE}
        />
        <g>
          <path d="M160 13v-12" stroke={CHROME} strokeWidth="0.8" />
          <path d="M160.6 1h12v7h-12z" fill="#f6f4ef" />
          <path d="M160.6 1h12M160.6 3.4h12M160.6 5.8h12" stroke="#b8372e" strokeWidth="1" />
          <rect x="160.6" y="1" width="5" height="3.8" fill={POLICE_BLUE} />
        </g>
        <Oleander x={44} y={240} s={0.7} bloom />
        <Oleander x={276} y={240} s={0.7} bloom />
      </g>
    </HarmonyBuildingSvg>
  );
}

/* ----------------------------------------------------------------------------------------------
 * County Fairgrounds
 * --------------------------------------------------------------------------------------------*/

const PYLONS = [50, 270] as const;
const PYLON_W = 40;
const BOOTH = { y: 186, w: 18, h: 16 };
const FAIR_ARCH = "M70 122Q160 60 250 122";
const FAIR_ARCH_IN = "M70 132Q160 74 250 132";
const ARCH_BULBS = Array.from({ length: 15 }, (_, i) => {
  const t = (i + 1) / 16;
  return [
    r2(70 + 180 * t),
    r2((1 - t) * (1 - t) * 122 + 2 * (1 - t) * t * 60 + t * t * 122),
  ] as const;
});

function FerrisWheel({ worn, lit }: { worn?: boolean; lit?: boolean }) {
  const steel = worn ? "#b9b2a4" : "#d7d2c6";
  return (
    <g opacity="0.85">
      <path d="M140 180L160 108L180 180" stroke={steel} strokeWidth="1.6" fill="none" />
      <circle cx="160" cy="108" r="38" fill="none" stroke={steel} strokeWidth="1.4" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        const cx = r2(160 + Math.cos(a) * 38);
        const cy = r2(108 + Math.sin(a) * 38);
        return (
          <g key={i}>
            <path d={`M160 108L${cx} ${cy}`} stroke={steel} strokeWidth="0.6" />
            {!(worn && i % 3 === 1) && (
              <rect
                x={cx - 3}
                y={cy}
                width="6"
                height="4.4"
                rx="1"
                fill={worn ? GRAY : HARMONY_FESTIVE[i % 4]}
              />
            )}
            {lit && <circle cx={cx} cy={cy} r="1.2" fill={GLOW_SOFT} />}
          </g>
        );
      })}
      <circle cx="160" cy="108" r="3" fill={steel} />
    </g>
  );
}

function FairGate({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <TileRoof x1={96} x2={224} y={190} h={12} inset={10} wear={worn ? 1 : 0} broken={worn} />
      <rect x="100" y="188" width="120" height="48" fill={p.wall} />
      <rect x="100" y="188" width="120" height="3" fill={p.shade} />
      {[112, 148, 184].map((ax) => (
        <path key={ax} d={arch(ax, 24, 196, 236)} fill={worn ? "#6f6255" : "#9c8a74"} />
      ))}
      {PYLONS.map((px) => (
        <g key={px}>
          <rect x={px - PYLON_W / 2} y="120" width={PYLON_W} height="116" fill={p.wall} />
          <rect x={px - PYLON_W / 2} y="120" width="4" height="116" fill={p.shade} />
          <path d={missionParapet(px, 120, PYLON_W + 4, 18)} fill={p.wall} />
          <path
            d={missionParapet(px, 120, PYLON_W + 4, 18)}
            stroke={p.shade}
            strokeWidth="1.2"
            fill="none"
          />
          <TileRoof
            x1={px - 24}
            x2={px + 24}
            y={122}
            h={6}
            inset={2}
            wear={worn ? 1 : 0}
            pitch={2.6}
          />
          <circle cx={px} cy="110" r="4.4" fill={worn ? GRAY : CITRUS} />
          <rect
            x={px - BOOTH.w / 2 - 2}
            y={BOOTH.y - 2}
            width={BOOTH.w + 4}
            height={BOOTH.h + 4}
            fill={p.deep}
          />
          <Sash
            x={px - BOOTH.w / 2}
            y={BOOTH.y}
            w={BOOTH.w}
            h={BOOTH.h}
            frame={p.frame}
            state={glassOf(worn)}
            muntins="vertical"
          />
          <rect
            x={px - BOOTH.w / 2 - 3}
            y={BOOTH.y + BOOTH.h + 2}
            width={BOOTH.w + 6}
            height="3"
            fill={p.shade}
          />
          <rect x={px - 10} y="170" width="20" height="7" rx="1" fill={p.shade} />
          <text
            x={px}
            y="175.4"
            textAnchor="middle"
            fontSize="4.2"
            fontWeight="800"
            letterSpacing="0.6"
            fill={p.letter}
            fontFamily={SANS}
            opacity={worn ? 0.55 : 1}
          >
            TICKETS
          </text>
        </g>
      ))}
      <path d={`${FAIR_ARCH}L250 132Q160 74 70 132Z`} fill={p.trim} />
      <path d={FAIR_ARCH} stroke={p.shade} strokeWidth="1.2" fill="none" />
      <path
        d={FAIR_ARCH_IN}
        stroke={TILE_RED_LIGHT}
        strokeWidth="0.8"
        fill="none"
        opacity={worn ? 0.3 : 0.7}
      />
      <text
        textAnchor="middle"
        fontSize="6"
        fontWeight="800"
        letterSpacing="1.6"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        fontFamily={SANS}
      >
        <textPath href="#harmony-fair-arch" startOffset="50%">
          {worn ? (
            <>
              HARMONY COUNTY <tspan fillOpacity="0.2">F</tspan>AIR
            </>
          ) : (
            "HARMONY COUNTY FAIR"
          )}
        </textPath>
      </text>
      {worn && (
        <g>
          <StuccoCracks x={40} y={140} s={1} />
          <StuccoCracks x={278} y={196} s={1} />
          <path d="M260 150h10v8h-10zM112 200h8v6h-8z" fill={p.deep} />
          <Boards x={PYLONS[1] - BOOTH.w / 2} y={BOOTH.y} w={BOOTH.w} h={BOOTH.h} />
          <CrackedPane x={PYLONS[0] - BOOTH.w / 2} y={BOOTH.y} w={BOOTH.w} h={BOOTH.h} />
          <Grime streaks="M36 150v80M284 150v80M110 196v36" flecks={[[60, 226]]} />
        </g>
      )}
    </g>
  );
}

function GateLamp({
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
  return (
    <g transform={worn ? `rotate(14 ${x} 150)` : undefined}>
      {lit && glow && <GlowSpot cx={x} cy={154} r={16} glow={glow} />}
      <path d={`M${x} 146v4`} stroke={STUCCO.iron} strokeWidth="1" />
      <path
        d={`M${x - 3.6} 150h7.2l-1 8h-5.2z`}
        fill={lit ? GLOW_SOFT : worn ? DIM : GRAY_LIGHT}
        stroke={STUCCO.iron}
        strokeWidth="0.6"
      />
      <path d={`M${x - 4} 150h8l-1.6 -2.4h-4.8z`} fill={STUCCO.iron} />
    </g>
  );
}

/** A small stucco restroom block with a frosted window and a drinking fountain beside it. */
function Restrooms({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="290" y="206" width="28" height="30" fill={p.wall} />
      <TileRoof x1={287} x2={320} y={207} h={6} inset={3} wear={worn ? 1 : 0} pitch={2.6} />
      <rect x="296" y="212" width="8" height="7" fill={worn ? GRAY : "#e4ecec"} />
      <rect x="306" y="216" width="8" height="20" fill={p.door} />
    </g>
  );
}

/**
 * Building 30: the County Fairgrounds gate at the edge of town, two mission-stucco ticket
 * pylons under red-tile caps joined by a great arch reading HARMONY COUNTY FAIR, an arcaded
 * gatehouse between them, the Ferris wheel and pennants beyond, and a restroom block beside.
 * Restored, the FAIR neon arch is lit over the gate, the bulbs chase and the wheel is lit.
 */
export function CountyFairgrounds({ completedJobs = 8, ...svg }: BuildingProps) {
  const { ids, until, palmWear } = useMini(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  return (
    <HarmonyBuildingSvg name="County Fairgrounds" ids={ids} svg={svg}>
      <defs>
        <path id="harmony-fair-arch" d="M78 129.4Q160 73 242 129.4" />
      </defs>
      <PalmTree x={8} y={228} s={1.14} wear={palmWear} lean={-4} />
      <WornApron />
      <g {...layer(8)}>
        <FreshApron />
      </g>
      <g {...until(8)}>
        <FerrisWheel worn />
      </g>
      <g {...layer(8)}>
        <FerrisWheel lit />
      </g>
      <FairGate p={STUCCO_WORN} worn />
      <Restrooms p={STUCCO_WORN} worn />
      <g {...until(8)}>
        <g transform="translate(160 76)">
          <DeadNeon x={0} y={4} text="FAIR" size={16} ghost={2} spacing={1.6} />
        </g>
        {ARCH_BULBS.map(([bx, by], i) =>
          i % 4 === 1 ? null : <circle key={bx} cx={bx} cy={by} r="1" fill={DIM} />,
        )}
        <path d="M124 222h72M124 226h72" stroke="#8a8070" strokeWidth="1.2" />
        <rect x="154" y="218" width="12" height="10" rx="1" fill="#8a8070" />
      </g>
      <g {...until(1)}>
        <GateLamp x={PYLONS[0] + 14} worn />
        <GateLamp x={PYLONS[1] - 14} worn />
      </g>

      <g {...overlay(1)}>
        <FairGate p={STUCCO} />
        <Restrooms p={STUCCO} />
        <GateLamp x={PYLONS[0] + 14} lit glow={glow} />
        <GateLamp x={PYLONS[1] - 14} lit glow={glow} />
        {[124, 160, 196].map((ax) => (
          <ellipse key={ax} cx={ax} cy="234" rx="12" ry="3" fill={GLOW} opacity="0.3" />
        ))}
      </g>
      <g {...overlay(2)}>
        {PYLONS.map((px) => (
          <g key={px}>
            <GlowSpot cx={px} cy={BOOTH.y + 8} r={18} glow={glow} />
            <Sash
              x={px - BOOTH.w / 2}
              y={BOOTH.y}
              w={BOOTH.w}
              h={BOOTH.h}
              frame={STUCCO.frame}
              state="lit"
              muntins="vertical"
            >
              <Pendant x={px} y={BOOTH.y} len={2} lit />
            </Sash>
          </g>
        ))}
      </g>
      <g {...overlay(3)}>
        <rect x="296" y="212" width="8" height="7" fill="#eef3ef" />
        <rect x="296" y="212" width="8" height="7" fill={GLOW_SOFT} opacity="0.6" />
        <rect x="312" y="196" width="2.6" height="10" fill="#7d7a74" />
      </g>
      <g {...overlay(4)}>
        <path d="M282 236v-14h6v14" stroke={CHROME} strokeWidth="1.4" fill="none" />
        <rect x="280" y="219" width="10" height="4" rx="1" fill={CHROME} />
        <path d="M285 219q2-5 4-1" stroke="#9fd0e6" strokeWidth="0.8" fill="none" />
        <WaterPipe d="M292 236v-6" valve={[292, 232]} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={PYLONS[0] + 18} y={132} s={0.5} />
        <SpeakerHorn x={PYLONS[1] - 18} y={132} dir={-1} s={0.5} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={PYLONS[0] + 26} y={132} s={0.4} />
        <SoundWaves x={PYLONS[1] - 26} y={132} dir={-1} s={0.4} />
      </g>
      <g {...overlay(6)}>
        {PYLONS.map((px) => (
          <g key={px}>
            <circle
              cx={px}
              cy={BOOTH.y + BOOTH.h + 8}
              r="2.6"
              fill={CHROME}
              stroke="#8a8a86"
              strokeWidth="0.5"
            />
            <path
              d={`M${px - 1.4} ${BOOTH.y + BOOTH.h + 8}h2.8M${px} ${BOOTH.y + BOOTH.h + 6.6}v2.8`}
              stroke="#6f6a62"
              strokeWidth="0.5"
            />
          </g>
        ))}
      </g>
      <g {...overlay(7)}>
        <path d="M30 236v-28" stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={30} y={204} />
        <SmokeAlarm x={PYLONS[0] - 5} y={BOOTH.y + 1.6} r={1.8} />
      </g>

      <g {...ids.clutter()}>
        <DryScrub
          spots={[
            [22, 238, 0.5],
            [96, 238, 0.5],
            [228, 238, 0.4],
            [300, 240, 0.5],
            [150, 246, 0.7],
          ]}
        />
        <path d="M110 120l4 10-2 6M200 116l-3 8" stroke="#a89880" strokeWidth="1.4" fill="none" />
      </g>
      <g {...overlay(8)}>
        <path d="M232 210v-8" stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={232} y={214} s={0.34} />
        <GlowSpot cx={160} cy={84} r={46} glow={glow} />
        <NeonWord
          x={160}
          y={80}
          text="FAIR"
          size={16}
          spacing={1.6}
          lit
          neon={neon}
          tube={NEON_CITRUS.tube}
          core={NEON_CITRUS.core}
          font={SANS}
        />
        {ARCH_BULBS.map(([bx, by]) => (
          <g key={bx}>
            <circle cx={bx} cy={by} r="2.4" fill={GLOW_DEEP} opacity="0.4" />
            <circle cx={bx} cy={by} r="1.1" fill={GLOW_SOFT} />
          </g>
        ))}
        <Bunting
          x1={104}
          y1={192}
          x2={216}
          y2={192}
          sag={5}
          count={10}
          size={3.6}
          colors={HARMONY_FESTIVE}
        />
        <CitrusTree x={92} y={238} s={0.6} />
        <CitrusTree x={230} y={238} s={0.6} fruit="lemon" />
        <g>
          <ellipse cx="140" cy="244.6" rx="10" ry="1.4" fill={SHADOW} />
          {[0, 1, 2].map((k) => (
            <rect
              key={k}
              x={132 + k * 2}
              y={236 - k * 5}
              width={16 - k * 4}
              height="5"
              fill={k % 2 ? WOOD : WOOD_DARK}
            />
          ))}
          {[134, 138, 142, 146].map((cx, i) => (
            <circle key={cx} cx={cx} cy="235" r="1.6" fill={i % 2 ? LEMON : CITRUS} />
          ))}
          <circle cx="140" cy="230" r="1.6" fill={CITRUS_DARK} />
        </g>
        <path d="M120 200h80" stroke={GLOW} strokeWidth="2" opacity="0.3" />
      </g>
    </HarmonyBuildingSvg>
  );
}

/** Temporary minis for buildings 27–30, keyed by building id, until the full art lands. */
export const HARMONY_MINIS = {
  "harmony-hospital": HarmonyHospital,
  "khmy-radio-station": KhmyRadioStation,
  "harmony-town-hall": HarmonyTownHall,
  "county-fairgrounds": CountyFairgrounds,
} as const;
