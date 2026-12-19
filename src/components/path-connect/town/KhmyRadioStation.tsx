import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { CrackedPane } from "./cedar-hollow-kit";
import {
  CITRUS,
  CITRUS_DARK,
  CIVIC_LAWN,
  CIVIC_LAWN_DARK,
  HARMONY_SKY,
  MISSION_STUCCO,
  MISSION_STUCCO_DEEP,
  MISSION_STUCCO_SHADE,
  PALM,
  PALM_DARK,
  TILE_RED,
  TILE_RED_DARK,
} from "./harmony";
import {
  DryWeeds,
  HarmonyBuildingSvg,
  NEON_CITRUS,
  Oleander,
  PalmTree,
  SANS,
  StuccoCracks,
  TileRoof,
} from "./harmony-kit";
import {
  BROWN,
  CHROME,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_SOFT,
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
  NeonWord,
  Pendant,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
} from "./parts";
import { DeadNeon, FinnedSedan, Tumbleweed } from "./sagebrush-flats-kit";

const FRESH = {
  stucco: MISSION_STUCCO,
  shade: MISSION_STUCCO_SHADE,
  deep: MISSION_STUCCO_DEEP,
  band: HARMONY_SKY,
  bandDark: "#5f8fb3",
  bandLight: "#cfe2ee",
  letter: TILE_RED_DARK,
  fin: TILE_RED,
  finDark: TILE_RED_DARK,
  stone: "#c8b49a",
  stoneDark: "#a8927a",
  alum: "#c9ccc8",
  door: "#7a4e32",
  iron: "#2f3336",
  glass: "#cfe0e6",
  block: "#d8ecf0",
  towerRed: "#c9503f",
  towerWhite: "#f4f1ea",
  lawn: CIVIC_LAWN,
  lawnDark: CIVIC_LAWN_DARK,
  walk: "#e9dcc4",
  walkLine: "#d4c4a6",
};
type Paint = typeof FRESH;
const WORN = { ...wornPaint(FRESH), lawn: "#bfae86", lawnDark: "#a8966e", glass: "#8f968f" };

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";
const PLANK = "#a99c86";
const ON_AIR = "#e2402f";

const GROUND = 234;
const EAVE = 132;
const BODY = { x: 24, r: 208 };
const STUDIO = { x: 68, y: 166, w: 56, h: 36 };
const LOBBY = { x: 34, w: 20, top: 180 };
const AIR = { x: 31, y: 159, w: 26, h: 8 };
const DARK = { x: 166, y: 156, w: 10, h: 13 };
const WASH = { x: 166, y: 186, w: 10, h: 11 };
const BLOCK = { x: 182, y: 146, cols: 4, rows: 9, size: 5.6 };
const FIN = { x: 136, w: 24, top: 40 };
const FIN_CX = FIN.x + FIN.w / 2;
const LETTERS = ["K", "H", "M", "Y"] as const;
const LETTER_Y = [80, 96, 112, 128] as const;
const HUT = { x: 210, w: 40, eave: 186 };
const STAFF = { x: 214, y: 204, w: 12, h: 10 };
const TX = 276;
const TOWER_TOP = 32;
const TIERS = [32, 56, 80, 104, 128, 154, 180, 206, 234] as const;

/** Half-width of the transmitter tower at height `y`, tapering to a mast at the top. */
const towerHalf = (y: number) => r2(1.6 + ((y - TOWER_TOP) / (GROUND - TOWER_TOP)) * 12.4);

/* ---------------------------------------------------------------------------------------------
 * Tower, studio block, KHMY fin and transmitter hut
 * -------------------------------------------------------------------------------------------*/

/** The red-and-white guyed lattice tower; worn, it is faded and its top section is snapped over. */
function Tower({ p, worn }: { p: Paint; worn?: boolean }) {
  const segment = (i: number) => {
    const y0 = TIERS[i]!;
    const y1 = TIERS[i + 1]!;
    const a = towerHalf(y0);
    const b = towerHalf(y1);
    const color = i % 2 === 0 ? p.towerRed : p.towerWhite;
    return (
      <g key={i}>
        <path
          d={`M${r2(TX - a)} ${y0}L${r2(TX - b)} ${y1}M${r2(TX + a)} ${y0}L${r2(TX + b)} ${y1}`}
          stroke={color}
          strokeWidth="1.8"
        />
        <path
          d={`M${r2(TX - a)} ${y0}L${r2(TX + b)} ${y1}M${r2(TX + a)} ${y0}L${r2(TX - b)} ${y1}`}
          stroke={color}
          strokeWidth="0.7"
        />
        <path d={`M${r2(TX - b)} ${y1}H${r2(TX + b)}`} stroke={color} strokeWidth="1.2" />
      </g>
    );
  };
  const lower = Array.from({ length: TIERS.length - 1 }, (_, i) => i).filter((i) => i >= 2);
  return (
    <g>
      <path
        d={`M${TX} 96L236 ${GROUND - 2}M${TX} 96L314 ${GROUND - 2}`}
        stroke="#6a6f72"
        strokeWidth="0.4"
        fill="none"
        opacity={worn ? 0.5 : 0.8}
      />
      {worn && (
        <path
          d={`M${TX} 56q-14 40 -20 ${GROUND - 58}`}
          stroke="#6a6f72"
          strokeWidth="0.4"
          fill="none"
          opacity="0.6"
        />
      )}
      {!worn && (
        <path
          d={`M${TX} 56L246 ${GROUND - 2}M${TX} 56L306 ${GROUND - 2}`}
          stroke="#6a6f72"
          strokeWidth="0.4"
          fill="none"
          opacity="0.8"
        />
      )}
      {lower.map(segment)}
      <g transform={worn ? `rotate(-136 ${TX} 80)` : undefined}>
        {segment(0)}
        {segment(1)}
        <path d={`M${TX} ${TOWER_TOP}V${TOWER_TOP - 12}`} stroke={p.towerRed} strokeWidth="1.2" />
        <rect
          x={TX - 2}
          y={TOWER_TOP - 15}
          width="4"
          height="3.4"
          rx="1"
          fill={worn ? "#6d5a52" : "#8a3a30"}
        />
      </g>
      {[80, 154].map((y) => (
        <rect
          key={y}
          x={TX - 1.6}
          y={y - 1.6}
          width="3.2"
          height="2.8"
          rx="0.8"
          fill={worn ? "#6d5a52" : "#8a3a30"}
        />
      ))}
      <rect x={TX - 16} y={GROUND - 3} width="32" height="3" fill={p.deep} />
      {worn && (
        <path
          d={`M${TX - 9} 196l4 6M${TX + 7} 168l-3 4M${TX - 6} 120l2 5`}
          stroke="#8a5a3a"
          strokeWidth="1.2"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/** The low streamline studio block with its rounded corner, cantilevered eave and stone base. */
function Studio({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, r } = BODY;
  return (
    <g>
      <path
        d={`M${x} ${GROUND}V${EAVE}H${r - 18}Q${r} ${EAVE} ${r} ${EAVE + 18}V${GROUND}Z`}
        fill={p.stucco}
      />
      <rect x={x} y={EAVE} width="4" height={GROUND - EAVE} fill={p.shade} />
      <path
        d={`M${r - 8} ${EAVE + 4}Q${r - 2} ${EAVE + 8} ${r - 2} ${EAVE + 18}V${GROUND}H${r}V${EAVE + 18}Q${r} ${EAVE} ${r - 18} ${EAVE}Z`}
        fill={p.deep}
        opacity="0.35"
      />
      <path
        d={`M${x - 6} ${EAVE - 8}H${r - 16}Q${r + 6} ${EAVE - 8} ${r + 6} ${EAVE + 14}V${EAVE + 18}H${r}V${EAVE + 18}Q${r} ${EAVE} ${r - 18} ${EAVE}H${x - 6}Z`}
        fill={p.band}
      />
      <path
        d={`M${x - 6} ${EAVE - 0.6}H${r - 18}Q${r - 0.6} ${EAVE - 0.6} ${r - 0.6} ${EAVE + 17}`}
        stroke={p.bandDark}
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d={`M${x - 6} ${EAVE - 7}H${r - 16}Q${r + 5} ${EAVE - 7} ${r + 5} ${EAVE + 12}`}
        stroke={p.bandLight}
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      {[EAVE + 6, EAVE + 10, EAVE + 14].map((ly) => (
        <path
          key={ly}
          d={`M164 ${ly}H${r - 20 + (ly - EAVE)}Q${r - 2} ${ly} ${r - 1.4} ${ly + 8}`}
          stroke={p.band}
          strokeWidth="1.4"
          strokeDasharray={worn ? "8 3 14 5" : undefined}
          fill="none"
        />
      ))}
      <text
        x="78"
        y={EAVE + 20}
        textAnchor="middle"
        fontSize="9.4"
        fontWeight="800"
        letterSpacing="1.8"
        fill={p.letter}
        opacity={worn ? 0.66 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            RADIO 1<tspan fillOpacity="0.14">4</tspan>50
          </>
        ) : (
          "RADIO 1450"
        )}
      </text>

      <rect x={x} y="210" width={r - x} height={GROUND - 210} fill={p.stone} />
      {[214, 220, 226].map((sy, i) => (
        <path
          key={sy}
          d={Array.from(
            { length: 14 },
            (_, k) => `M${r2(x + 2 + k * 13 + (i % 2) * 6)} ${sy}h${9 - (k % 3)}`,
          ).join("")}
          stroke={p.stoneDark}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
      <path d={`M${x} 210H${r}`} stroke={p.shade} strokeWidth="1.4" />

      <rect
        x={AIR.x - 1}
        y={AIR.y - 1}
        width={AIR.w + 2}
        height={AIR.h + 2}
        rx="1.6"
        fill={p.iron}
      />
      <rect
        x={AIR.x}
        y={AIR.y}
        width={AIR.w}
        height={AIR.h}
        rx="1.2"
        fill={worn ? "#8a6a62" : "#9a4a40"}
      />
      <text
        x={AIR.x + AIR.w / 2}
        y={AIR.y + 5.9}
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        letterSpacing="0.6"
        fill={worn ? "#b9a8a0" : "#d9b0a8"}
        fontFamily={SANS}
      >
        ON AIR
      </text>
      <path
        d={`M${LOBBY.x - 8} ${LOBBY.top - 6}h${LOBBY.w + 16}v3.4h-${LOBBY.w + 16}z`}
        fill={p.band}
      />
      <path
        d={`M${LOBBY.x - 8} ${LOBBY.top - 2.6}h${LOBBY.w + 16}`}
        stroke={p.bandDark}
        strokeWidth="0.8"
      />
      <rect
        x={LOBBY.x - 2}
        y={LOBBY.top - 1}
        width={LOBBY.w + 4}
        height={GROUND - LOBBY.top + 1}
        fill={p.alum}
      />
      {[LOBBY.x, LOBBY.x + LOBBY.w / 2 + 0.6].map((dx) => (
        <rect
          key={dx}
          x={dx}
          y={LOBBY.top + 1}
          width={LOBBY.w / 2 - 0.6}
          height={GROUND - LOBBY.top - 2}
          fill={p.glass}
        />
      ))}
      <path
        d={`M${LOBBY.x + 5} ${LOBBY.top + 28}h3M${LOBBY.x + LOBBY.w - 8} ${LOBBY.top + 28}h3`}
        stroke={worn ? GRAY : CHROME}
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      <rect
        x={STUDIO.x - 8}
        y={STUDIO.y - 9}
        width={STUDIO.w + 16}
        height="5"
        rx="1"
        fill={p.band}
      />
      <path
        d={`M${STUDIO.x - 8} ${STUDIO.y - 4}h${STUDIO.w + 16}`}
        stroke={p.bandDark}
        strokeWidth="0.8"
      />
      <rect
        x={STUDIO.x - 4}
        y={STUDIO.y - 4}
        width={STUDIO.w + 8}
        height={STUDIO.h + 8}
        fill={p.alum}
      />
      <rect x={STUDIO.x} y={STUDIO.y} width={STUDIO.w} height={STUDIO.h} fill={p.glass} />
      <path
        d={`M${r2(STUDIO.x + STUDIO.w / 3)} ${STUDIO.y}v${STUDIO.h}M${r2(STUDIO.x + (2 * STUDIO.w) / 3)} ${STUDIO.y}v${STUDIO.h}`}
        stroke={p.alum}
        strokeWidth="1.8"
      />
      <path
        d={`M${STUDIO.x + 4} ${STUDIO.y + STUDIO.h - 4}l14 -24M${STUDIO.x + 24} ${STUDIO.y + STUDIO.h - 4}l9 -16`}
        stroke="white"
        strokeWidth="1.2"
        opacity="0.35"
      />
      <rect
        x={STUDIO.x - 6}
        y={STUDIO.y + STUDIO.h + 4}
        width={STUDIO.w + 12}
        height="4"
        fill={p.shade}
      />

      <rect
        x={DARK.x - 1.6}
        y={DARK.y - 1.6}
        width={DARK.w + 3.2}
        height={DARK.h + 3.2}
        fill={p.deep}
      />
      <rect
        x={DARK.x}
        y={DARK.y}
        width={DARK.w}
        height={DARK.h}
        fill={worn ? "#5a5048" : "#4a4440"}
      />
      <rect
        x={WASH.x - 1.6}
        y={WASH.y - 1.6}
        width={WASH.w + 3.2}
        height={WASH.h + 3.2}
        fill={p.deep}
      />
      <rect
        x={WASH.x}
        y={WASH.y}
        width={WASH.w}
        height={WASH.h}
        fill={worn ? p.glass : "#e4ecec"}
      />
      <path d={`M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`} stroke={p.alum} strokeWidth="0.8" />
      <rect
        x={BLOCK.x - 1.6}
        y={BLOCK.y - 1.6}
        width={BLOCK.cols * BLOCK.size + 3.2}
        height={BLOCK.rows * BLOCK.size + 3.2}
        fill={p.deep}
      />
      {Array.from({ length: BLOCK.rows }, (_, row) =>
        Array.from({ length: BLOCK.cols }, (_, col) => (
          <rect
            key={`${row}-${col}`}
            x={r2(BLOCK.x + col * BLOCK.size + 0.4)}
            y={r2(BLOCK.y + row * BLOCK.size + 0.4)}
            width={r2(BLOCK.size - 0.8)}
            height={r2(BLOCK.size - 0.8)}
            rx="0.8"
            fill={worn && (row * 3 + col) % 7 === 2 ? "#6d6258" : p.block}
          />
        )),
      )}
      {worn && (
        <g>
          <StuccoCracks x={x + 8} y={EAVE + 30} s={1} />
          <StuccoCracks x={150} y={EAVE + 46} s={0.9} />
          <StuccoCracks x={r - 10} y={EAVE + 26} s={0.8} />
          <path d={`M${x + 70} 154h12v6h-12zM${r - 40} 176h9v7h-9z`} fill={p.deep} opacity="0.9" />
          <path
            d={`M${x + 20} ${EAVE - 8}h10l-2 4h-6zM${r - 40} ${EAVE - 8}h14l-1 5h-10z`}
            fill={p.stucco}
          />
          <path
            d={`M${x + 22} ${EAVE - 4}l2 6M${r - 34} ${EAVE - 3}l-1 7`}
            stroke={p.bandDark}
            strokeWidth="1"
          />
          <Grime
            streaks={`M${x + 6} ${EAVE + 8}v70M${STUDIO.x + 30} 212v18M${r - 4} ${EAVE + 24}v70`}
            flecks={[[x + 50, 196]]}
          />
          <CrackedPane x={DARK.x} y={DARK.y} w={DARK.w} h={DARK.h} />
          <CrackedPane
            x={LOBBY.x + LOBBY.w / 2 + 0.6}
            y={LOBBY.top + 1}
            w={LOBBY.w / 2 - 0.6}
            h={24}
          />
          <path
            d={`M${x + 40} 214l4 10M${x + 120} 216l-3 8`}
            stroke={HOLE}
            strokeWidth="0.7"
            opacity="0.6"
          />
        </g>
      )}
    </g>
  );
}

/** The tall KHMY fin with its rounded crown and radio-wave globe; worn, the M is burned out. */
function Fin({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, top } = FIN;
  return (
    <g>
      <path
        d={`M${x} ${GROUND}V${top + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${GROUND}Z`}
        fill={p.fin}
      />
      <path
        d={`M${x + 2} ${GROUND}V${top + w / 2}a${w / 2 - 2} ${w / 2 - 2} 0 0 1 ${w / 2 - 2} -${w / 2 - 2}`}
        stroke="white"
        strokeWidth="0.8"
        fill="none"
        opacity="0.3"
      />
      <rect
        x={x + w - 3}
        y={top + w / 2}
        width="3"
        height={GROUND - top - w / 2}
        fill={p.finDark}
        opacity="0.45"
      />
      <rect x={x + 4} y={66} width={w - 8} height={70} rx="2" fill={p.finDark} />
      <circle cx={FIN_CX} cy={top + 13} r="6.4" fill={p.finDark} />
      <circle cx={FIN_CX} cy={top + 13} r="4.2" fill={worn ? DIM : CITRUS} />
      <path
        d={`M${FIN_CX - 9} ${top + 7}a10 10 0 0 0 0 12M${FIN_CX + 9} ${top + 7}a10 10 0 0 1 0 12`}
        stroke={worn ? GRAY : CREAM_LIGHT}
        strokeWidth="0.9"
        fill="none"
        opacity="0.8"
      />
      <rect x={x - 2} y="210" width={w + 4} height={GROUND - 210} fill={p.stone} />
      <path
        d={`M${x} 216h8M${x + 12} 222h10M${x + 3} 228h9`}
        stroke={p.stoneDark}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {LETTERS.map((ch, i) =>
        worn && i === 2 ? (
          <DeadNeon
            key={ch}
            x={FIN_CX}
            y={LETTER_Y[i]!}
            text={ch}
            size={13.6}
            ghost={0}
            font={SANS}
          />
        ) : (
          <NeonWord
            key={ch}
            x={FIN_CX}
            y={LETTER_Y[i]!}
            text={ch}
            size={13.6}
            lit={false}
            font={SANS}
          />
        ),
      )}
      {worn && (
        <g>
          <StuccoCracks x={x + 6} y={150} s={0.8} />
          <path d={`M${x + 4} 174h8v6h-8z`} fill={p.finDark} />
          <path d={`M${FIN_CX + 2} ${top + 10}l3 5`} stroke={HOLE} strokeWidth="0.8" />
        </g>
      )}
    </g>
  );
}

/** The transmitter house beside the tower: tile-coped, a steel door and the staff-room window. */
function Hut({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, eave } = HUT;
  return (
    <g>
      <rect x={x} y={eave} width={w} height={GROUND - eave} fill={p.stucco} />
      <rect x={x + w - 4} y={eave} width="4" height={GROUND - eave} fill={p.deep} opacity="0.35" />
      <TileRoof
        x1={x - 3}
        x2={x + w + 3}
        y={eave + 1}
        h={7}
        inset={2}
        wear={worn ? 1 : 0}
        broken={worn}
        pitch={2.6}
      />
      <rect x={x + 3} y={eave + 4} width={w - 6} height="6.4" rx="1" fill={p.shade} />
      <text
        x={x + w / 2}
        y={eave + 8.9}
        textAnchor="middle"
        fontSize="3.9"
        fontWeight="800"
        letterSpacing="0.3"
        fill={p.letter}
        opacity={worn ? 0.6 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            TRANSMI<tspan fillOpacity="0.18">T</tspan>TER
          </>
        ) : (
          "TRANSMITTER"
        )}
      </text>
      <rect
        x={STAFF.x - 1.4}
        y={STAFF.y - 1.4}
        width={STAFF.w + 2.8}
        height={STAFF.h + 2.8}
        fill={p.deep}
      />
      <rect x={STAFF.x} y={STAFF.y} width={STAFF.w} height={STAFF.h} fill={p.glass} />
      <path
        d={`M${STAFF.x + STAFF.w / 2} ${STAFF.y}v${STAFF.h}`}
        stroke={p.alum}
        strokeWidth="0.8"
      />
      <rect x={x + 22} y={eave + 16} width="16" height={GROUND - eave - 16} fill={p.deep} />
      <rect
        x={x + 23.4}
        y={eave + 17.4}
        width="13.2"
        height={GROUND - eave - 17.4}
        fill={worn ? "#8a8a82" : "#9aa3a0"}
      />
      <path
        d={`M${x + 25} ${eave + 22}h10M${x + 25} ${eave + 25}h10M${x + 25} ${eave + 28}h10`}
        stroke={worn ? "#7a7a72" : "#7f8885"}
        strokeWidth="0.8"
      />
      <circle cx={x + 34.6} cy={eave + 34} r="0.9" fill={worn ? GRAY : CHROME} />
      <rect x={x} y={GROUND - 5} width={w} height="5" fill={p.stone} />
      {worn && (
        <g>
          <StuccoCracks x={x + 4} y={eave + 16} s={0.7} />
          <CrackedPane x={STAFF.x} y={STAFF.y} w={STAFF.w} h={STAFF.h} />
          <path d={`M${x + 28} ${eave + 36}l6 4`} stroke="#8a5a3a" strokeWidth="1" opacity="0.6" />
        </g>
      )}
    </g>
  );
}

function Grounds({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M6 234H314L318 238H2Z" fill={p.lawn} />
      <path d="M2 238H318L322 254H-2Z" fill={p.walk} />
      <path d="M2 238H318" stroke={p.walkLine} strokeWidth="1.2" />
      <path
        d="M40 238l-2 16M110 238l-1 16M190 238l1 16M250 238l2 16M300 238l3 16"
        stroke={p.walkLine}
        strokeWidth="0.6"
      />
      {worn && (
        <path
          d="M60 240l4 6 -2 5M168 242l-3 5 4 6M232 240l5 4 1 8"
          stroke={HOLE}
          strokeWidth="0.8"
          fill="none"
          opacity="0.6"
        />
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Studio interior and props
 * -------------------------------------------------------------------------------------------*/

/** The lit studio seen through the bay: acoustic tile, a clock, turntables and the announcer. */
function LitStudio({ glow }: { glow: string }) {
  const { x, y, w, h } = STUDIO;
  return (
    <g>
      <GlowSpot cx={x + w / 2} cy={y + h / 2} r={40} glow={glow} />
      <rect x={x} y={y} width={w} height={h} fill="#f3dcaa" />
      <path
        d={Array.from({ length: 6 }, (_, k) => `M${x} ${y + 2 + k * 2.2}h${w}`).join("")}
        stroke="#e4c690"
        strokeWidth="0.5"
      />
      <rect x={x} y={y + 14} width={w} height={h - 14} fill="#c99a68" />
      <path
        d={Array.from({ length: 8 }, (_, k) => `M${r2(x + 3 + k * 7)} ${y + 14}v${h - 14}`).join(
          "",
        )}
        stroke="#b4855a"
        strokeWidth="0.6"
      />
      <Pendant x={x + 12} y={y} len={2} lit />
      <Pendant x={x + 44} y={y} len={2} lit />
      <circle cx={x + 28} cy={y + 8} r="3.4" fill={CREAM_LIGHT} stroke={BROWN} strokeWidth="0.5" />
      <path
        d={`M${x + 28} ${y + 8}v-2.2M${x + 28} ${y + 8}l1.6 0.8`}
        stroke={BROWN}
        strokeWidth="0.5"
      />
      <circle cx={x + 32} cy={y + 20} r="3.4" fill="#e9c9a4" />
      <path
        d={`M${x + 28.6} ${y + 19.4}q3.4 -5.4 6.8 0q-1 -2.6 -3.4 -2.8q-2.4 0.2 -3.4 2.8z`}
        fill="#3a2a20"
      />
      <path
        d={`M${x + 28.4} ${y + 18.6}q3.6 -4 7.2 0`}
        stroke="#2f3336"
        strokeWidth="0.8"
        fill="none"
      />
      <path d={`M${x + 25} ${y + 30}q7 -8 14 0z`} fill="white" />
      <path d={`M${x + 32} ${y + 24.4}l-1 5.6h2z`} fill={TILE_RED_DARK} />
      <rect x={x + 2} y={y + h - 8} width={w - 4} height="8" fill={WOOD} />
      <path d={`M${x + 2} ${y + h - 8}h${w - 4}`} stroke={WOOD_DARK} strokeWidth="1" />
      {[x + 8, x + 48].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy={y + h - 9} rx="4.6" ry="1.4" fill="#2a2724" />
          <circle cx={cx} cy={y + h - 9} r="0.7" fill={TILE_RED} />
        </g>
      ))}
      <rect x={x + 38} y={y + 18} width="8" height="9" rx="1" fill="#6f6a62" />
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={x + 40 + k * 2} cy={y + 21} r="0.7" fill={CREAM_LIGHT} />
      ))}
      <path
        d={`M${r2(x + w / 3)} ${y}v${h}M${r2(x + (2 * w) / 3)} ${y}v${h}`}
        stroke={FRESH.alum}
        strokeWidth="1.8"
      />
    </g>
  );
}

/** A 1950s chrome ribbon microphone on a desk stand, base at (`x`, `y`). */
function Microphone({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 3} ${y}h6`} stroke={CHROME} strokeWidth="1.2" />
      <path d={`M${x} ${y}v-5`} stroke={CHROME} strokeWidth="0.8" />
      <rect
        x={x - 2.2}
        y={y - 11}
        width="4.4"
        height="6.2"
        rx="2.2"
        fill={CHROME}
        stroke="#8a8a86"
        strokeWidth="0.4"
      />
      <path
        d={`M${x - 1.4} ${y - 9.2}h2.8M${x - 1.4} ${y - 7.6}h2.8`}
        stroke="#8a8a86"
        strokeWidth="0.4"
      />
    </g>
  );
}

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <DryWeeds x={30} y={233} s={0.9} />
      <DryWeeds x={128} y={233} s={0.7} flip />
      <DryWeeds x={198} y={233} s={0.8} />
      <DryWeeds x={256} y={233} s={0.9} flip />
      <DryWeeds x={300} y={238} s={0.8} />
      <Tumbleweed x={98} y={250} s={0.8} />
      <Tumbleweed x={232} y={249} s={0.9} />
      <g transform="translate(170 250) rotate(-24)">
        <path
          d="M-5 2V-8l5 5 5-5V2"
          stroke={GRAY_LIGHT}
          strokeWidth="1.6"
          strokeLinejoin="round"
          fill="none"
          opacity="0.9"
        />
      </g>
      <g transform="translate(62 251)">
        <ellipse cx="0" cy="0" rx="6.4" ry="2" fill="#2a2724" />
        <ellipse cx="0" cy="0" rx="1.8" ry="0.6" fill={TILE_RED} />
        <path d="M2 -1.6l3 2.4" stroke="#e4dccb" strokeWidth="0.6" />
      </g>
      <g transform="rotate(-5 44 206)">
        <rect x="33" y="200" width="22" height="9" rx="1" fill={CREAM_SHADE} />
        <text
          x="44"
          y="206.4"
          textAnchor="middle"
          fontSize="4.2"
          fontWeight="800"
          letterSpacing="0.3"
          fill={TILE_RED_DARK}
          fontFamily={SANS}
        >
          CLOSED
        </text>
      </g>
      <path
        d={`M${LOBBY.x - 1} 186l${LOBBY.w + 2} 26M${LOBBY.x - 1} 226l${LOBBY.w + 2} -14`}
        stroke={PLANK}
        strokeWidth="3"
      />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      <Oleander x={128} y={240} s={0.62} bloom />
      <Oleander x={196} y={240} s={0.6} bloom />
      <Oleander x={16} y={244} s={0.7} bloom />
      <g>
        <ellipse cx="148" cy="210.6" rx="9" ry="1.2" fill={SHADOW} />
        <circle cx="143" cy="206" r="3" fill={PALM} />
        <circle cx="149" cy="205" r="3.4" fill={PALM_DARK} />
        <circle cx="154" cy="206.4" r="2.6" fill={PALM} />
        <circle cx="146" cy="203.6" r="0.9" fill="#f2a0b0" />
        <circle cx="152" cy="203.4" r="0.9" fill="#f2a0b0" />
      </g>
    </g>
  );
}

/**
 * Building 28: KHMY Radio Station, RADIO 1450 on the AM dial: a low desert-modern streamline
 * studio in cream stucco with a sky-blue cantilevered eave wrapping a rounded glass-block
 * corner, a ledgestone base, a projecting studio bay window with its ON AIR lamp over the lobby
 * door, a tall tile-red fin spelling KHMY in neon under a radio-wave globe, a tile-coped
 * transmitter house and the red-and-white guyed tower behind. Run-down, the eave is chipped, the
 * stucco cracked, the bay boarded, glass blocks broken, the M burned out and fallen into the
 * weeds and the tower snapped over; restored, KHMY glows citrus orange, ON AIR is lit, the red
 * beacon shines atop the tower and a two-tone 1950s hardtop is parked out front.
 */
export function KhmyRadioStation({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);

  return (
    <HarmonyBuildingSvg name="KHMY Radio Station" ids={ids} svg={svg}>
      <g {...until(5)}>
        <Tower p={WORN} worn />
      </g>
      <g {...layer(5)}>
        <Tower p={FRESH} />
      </g>
      <PalmTree x={32} y={232} s={1} height={1.42} wear={palmWear} lean={-5} />
      <Hut p={WORN} worn />
      <g {...layer(4)}>
        <Hut p={FRESH} />
      </g>
      <Studio p={WORN} worn />
      <g {...layer(3)}>
        <Studio p={FRESH} />
      </g>
      <Fin p={WORN} worn />
      <g {...layer(5)}>
        <Fin p={FRESH} />
      </g>
      <Grounds p={WORN} worn />
      <g {...layer(8)}>
        <Grounds p={FRESH} />
      </g>
      <g {...until(1)}>
        <Boards x={STUDIO.x} y={STUDIO.y} w={STUDIO.w / 2 - 2} h={STUDIO.h} />
        <Boards x={STUDIO.x + STUDIO.w / 2 + 2} y={STUDIO.y} w={STUDIO.w / 2 - 2} h={STUDIO.h} />
      </g>

      <g {...overlay(1)}>
        <LitStudio glow={glow} />
        {Array.from({ length: BLOCK.rows }, (_, row) =>
          Array.from({ length: BLOCK.cols }, (_, col) => (
            <rect
              key={`${row}-${col}`}
              x={r2(BLOCK.x + col * BLOCK.size + 0.4)}
              y={r2(BLOCK.y + row * BLOCK.size + 0.4)}
              width={r2(BLOCK.size - 0.8)}
              height={r2(BLOCK.size - 0.8)}
              rx="0.8"
              fill={(row + col) % 3 === 0 ? "#fbe6b8" : GLOW_SOFT}
            />
          )),
        )}
        <GlowSpot cx={BLOCK.x + 11} cy={BLOCK.y + 25} r={22} glow={glow} />
      </g>
      <g {...overlay(2)}>
        <rect x={DARK.x} y={DARK.y} width={DARK.w} height={DARK.h} fill="#d9564a" />
        <circle cx={DARK.x + DARK.w / 2} cy={DARK.y + 4} r="1.6" fill="#ffb0a0" />
        <circle cx={DARK.x + DARK.w / 2} cy={DARK.y + 6} r="9" fill={ON_AIR} opacity="0.22" />
        <path
          d={`M${DARK.x} ${DARK.y + DARK.h - 3}h${DARK.w}`}
          stroke="#8a2a22"
          strokeWidth="1.2"
        />
        {[LOBBY.x, LOBBY.x + LOBBY.w / 2 + 0.6].map((dx) => (
          <rect
            key={dx}
            x={dx}
            y={LOBBY.top + 1}
            width={LOBBY.w / 2 - 0.6}
            height={GROUND - LOBBY.top - 2}
            fill="#f6e2b4"
          />
        ))}
        <path
          d={`M${LOBBY.x + LOBBY.w / 2} ${LOBBY.top}V${GROUND}`}
          stroke={FRESH.alum}
          strokeWidth="1.2"
        />
        <GlowSpot cx={LOBBY.x + LOBBY.w / 2} cy={LOBBY.top + 4} r={16} glow={glow} />
        <path
          d={`M${LOBBY.x - 2} ${LOBBY.top - 2}h${LOBBY.w + 4}`}
          stroke={GLOW}
          strokeWidth="1.6"
          opacity="0.7"
        />
      </g>
      <g {...overlay(3)}>
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill="#eef3ef" />
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={GLOW_SOFT} opacity="0.6" />
        <path
          d={`M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`}
          stroke={FRESH.alum}
          strokeWidth="0.8"
        />
        <GlowSpot cx={WASH.x + WASH.w / 2} cy={WASH.y + WASH.h / 2} r={9} glow={glow} />
        <rect x="170" y="112" width="3" height="12" fill="#7d7a74" />
        <path d="M169 112h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <WaterPipe d="M163 234v-34h3" valve={[163, 222]} />
      </g>
      <g {...overlay(4)}>
        <rect x={STAFF.x} y={STAFF.y} width={STAFF.w} height={STAFF.h} fill="#f0dcae" />
        <GlowSpot cx={STAFF.x + STAFF.w / 2} cy={STAFF.y + 4} r={9} glow={glow} />
        <g transform={`translate(${STAFF.x + 7} ${STAFF.y + 8}) scale(0.5)`}>
          <Sink x={0} y={0} w={12} />
        </g>
        <path
          d={`M${STAFF.x + STAFF.w / 2} ${STAFF.y}v${STAFF.h}`}
          stroke={FRESH.alum}
          strokeWidth="0.8"
        />
        <WaterPipe d={`M${HUT.x + 2} 234v-16h3`} valve={[HUT.x + 2, 228]} />
      </g>
      <g {...overlay(5)}>
        <Microphone x={STUDIO.x + 21} y={STUDIO.y + STUDIO.h - 8} />
        <GlowSpot cx={AIR.x + AIR.w / 2} cy={AIR.y + AIR.h / 2} r={14} glow={glow} />
        <rect
          x={AIR.x - 3}
          y={AIR.y - 3}
          width={AIR.w + 6}
          height={AIR.h + 6}
          rx="3"
          fill={ON_AIR}
          opacity="0.3"
          filter={`url(#${neon})`}
        />
        <rect x={AIR.x} y={AIR.y} width={AIR.w} height={AIR.h} rx="1.2" fill={ON_AIR} />
        <text
          x={AIR.x + AIR.w / 2}
          y={AIR.y + 5.9}
          textAnchor="middle"
          fontSize="5"
          fontWeight="800"
          letterSpacing="0.6"
          fill="white"
          fontFamily={SANS}
        >
          ON AIR
        </text>
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={62} y={174} r={2.8} />
        <SpeakerHorn x={BODY.x + 10} y={EAVE - 14} dir={-1} s={0.5} />
        <path d={`M${BODY.x + 12} ${EAVE - 8}v-10`} stroke={FRESH.iron} strokeWidth="0.8" />
      </g>
      <g {...layer(6)}>
        <SoundWaves x={67} y={174} s={0.42} />
        <SoundWaves x={TX + 8} y={TOWER_TOP - 14} s={0.6} />
        <SoundWaves x={TX - 8} y={TOWER_TOP - 14} dir={-1} s={0.6} />
        <SoundWaves x={TX + 14} y={TOWER_TOP - 14} s={0.9} />
        <SoundWaves x={TX - 14} y={TOWER_TOP - 14} dir={-1} s={0.9} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={STUDIO.x + 46} y={STUDIO.y + 1.6} r={2.2} />
        <path
          d={`M${STUDIO.x - 6} ${GROUND}V${STUDIO.y + 24}`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={STUDIO.x - 6} y={STUDIO.y + 20} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path
          d={`M${HUT.x + 8} ${HUT.eave + 12}v6`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.7"
        />
        <AlarmBell x={HUT.x + 8} y={HUT.eave + 22} s={0.32} />
        <GlowSpot cx={FIN_CX} cy={104} r={44} glow={glow} />
        {LETTERS.map((ch, i) => (
          <NeonWord
            key={ch}
            x={FIN_CX}
            y={LETTER_Y[i]!}
            text={ch}
            size={13.6}
            lit
            neon={neon}
            tube={NEON_CITRUS.tube}
            core={NEON_CITRUS.core}
            font={SANS}
          />
        ))}
        <circle
          cx={FIN_CX}
          cy={FIN.top + 13}
          r="7"
          fill={NEON_CITRUS.tube}
          opacity="0.4"
          filter={`url(#${neon})`}
        />
        <circle cx={FIN_CX} cy={FIN.top + 13} r="4.2" fill={NEON_CITRUS.tube} />
        <circle cx={FIN_CX} cy={FIN.top + 13} r="2" fill={NEON_CITRUS.core} />
        <circle
          cx={TX}
          cy={TOWER_TOP - 13}
          r="11"
          fill="#ff5a46"
          opacity="0.35"
          filter={`url(#${neon})`}
        />
        <rect x={TX - 2} y={TOWER_TOP - 15} width="4" height="3.4" rx="1" fill="#ff6a50" />
        <circle cx={TX} cy={TOWER_TOP - 13.4} r="1" fill="#ffd4cc" />
        {[80, 154].map((y) => (
          <g key={y}>
            <circle cx={TX} cy={y} r="5" fill="#ff5a46" opacity="0.3" />
            <rect x={TX - 1.6} y={y - 1.6} width="3.2" height="2.8" rx="0.8" fill="#ff6a50" />
          </g>
        ))}
        <FreshYard />
        <FinnedSedan
          x={266}
          y={254}
          scale={0.66}
          body={CITRUS}
          bodyDark={CITRUS_DARK}
          top={CREAM_LIGHT}
        />
      </g>
    </HarmonyBuildingSvg>
  );
}
