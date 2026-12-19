import { Bunting } from "./bluebird-lake-kit";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { CrackedPane } from "./cedar-hollow-kit";
import {
  CITRUS,
  CITRUS_DARK,
  CITRUS_LIGHT,
  CIVIC_LAWN,
  CIVIC_LAWN_DARK,
  HARMONY_SKY,
  HARMONY_SKY_LIGHT,
  LEMON,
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
  HARMONY_FESTIVE,
  HarmonyBuildingSvg,
  NEON_CITRUS,
  Oleander,
  PalmTree,
  SANS,
  SERIF,
  StuccoCracks,
  TileRoof,
} from "./harmony-kit";
import { missionParapet } from "./harmony-shapes";
import {
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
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
  Intercom,
  Lantern,
  NeonWord,
  Pendant,
  PullStation,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
import { DeadNeon, Tumbleweed } from "./sagebrush-flats-kit";

const FRESH = {
  stucco: MISSION_STUCCO,
  shade: MISSION_STUCCO_SHADE,
  deep: MISSION_STUCCO_DEEP,
  trim: TILE_RED_DARK,
  letter: TILE_RED_DARK,
  arch: HARMONY_SKY,
  archLight: HARMONY_SKY_LIGHT,
  tile: CITRUS,
  door: "#7a4e32",
  doorDark: "#5e3a24",
  iron: "#2f3336",
  frame: "#6b4a34",
  glass: "#cfe0e6",
  steel: "#e4dfd4",
  steelDark: "#c9c2b4",
  dirt: "#e2c9a0",
  hedge: PALM,
  hedgeDark: PALM_DARK,
  lawn: CIVIC_LAWN,
  lawnDark: CIVIC_LAWN_DARK,
  walk: "#e9dcc4",
  walkLine: "#d4c4a6",
};
type Paint = typeof FRESH;
const WORN = {
  ...wornPaint(FRESH),
  lawn: "#bfae86",
  lawnDark: "#a8966e",
  glass: "#8f968f",
  steel: "#bdb5a6",
  steelDark: "#a39b8c",
  dirt: "#d8c6a4",
};

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const CONDUIT = "#b23a2e";
const LAMPLIGHT = "#f6dfaa";

const GROUND = 234;
const CX = 160;
/** The two gate pylons, with mission parapets cresting at `PYLON_TOP - 16`. */
const PYLONS = [
  { x: 84, w: 28 },
  { x: 208, w: 28 },
] as const;
const PYLON_TOP = 112;
const pyCx = (i: 0 | 1) => PYLONS[i]!.x + PYLONS[i]!.w / 2;
/** The great arch: a quadratic from the pylon tops, cresting near `ARCH_CREST`. */
const ARCH = { x1: 98, x2: 222, y: 112, cy: 4 };
const archAt = (t: number): [number, number] => {
  const u = 1 - t;
  return [
    r2(u * u * ARCH.x1 + 2 * u * t * CX + t * t * ARCH.x2),
    r2(u * u * ARCH.y + 2 * u * t * ARCH.cy + t * t * ARCH.y),
  ];
};
const ARCH_D = `M${ARCH.x1} ${ARCH.y}Q${CX} ${ARCH.cy} ${ARCH.x2} ${ARCH.y}`;
const BULBS = Array.from({ length: 17 }, (_, i) => archAt((i + 1) / 18));
const LINTEL = { x: 106, w: 108, y: 128, h: 18 };
const FAIR_Y = 110;
const GATE = { x: 112, w: 96, top: LINTEL.y + LINTEL.h };
/** Ticket booths on each side of the gate, under small tile hip roofs. */
const BOOTHS = [
  { x: 34, w: 36 },
  { x: 244, w: 36 },
] as const;
const BOOTH_EAVE = 196;
const TICKET = { dx: 7, w: 22, top: 207, sill: 220 };
const HALL = { x: 8, w: 104, eave: 160 };
const HALL_WINS = [14, 28, 42, 56, 70] as const;
const REST = { x: 286, w: 28, eave: 202 };
const WHEEL = { cx: 258, cy: 94, r: 50 };
const GONDOLAS = 10;

const bulbFill = (i: number) => (i % 2 ? GLOW : GLOW_DEEP);

/* ---------------------------------------------------------------------------------------------
 * Ferris wheel, exhibit hall and the midway seen through the gate
 * -------------------------------------------------------------------------------------------*/

/** The Ferris wheel behind the gate on its A-frame; worn, it is faded with gondolas missing. */
function FerrisWheel({ p, worn }: { p: Paint; worn?: boolean }) {
  const { cx, cy, r } = WHEEL;
  return (
    <g>
      <path
        d={`M${cx - 30} ${GROUND}L${cx} ${cy}L${cx + 30} ${GROUND}M${cx - 22} ${GROUND}L${cx} ${cy + 6}L${cx + 22} ${GROUND}`}
        stroke={p.steelDark}
        strokeWidth="2"
        fill="none"
      />
      <path d={`M${cx - 26} ${GROUND - 40}h52`} stroke={p.steelDark} strokeWidth="1.2" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={p.steel} strokeWidth="2.2" />
      <circle cx={cx} cy={cy} r={r - 6} fill="none" stroke={p.steel} strokeWidth="1" />
      {Array.from({ length: GONDOLAS }, (_, i) => {
        const a = (i / GONDOLAS) * Math.PI * 2 + 0.16;
        const ex = r2(cx + Math.cos(a) * r);
        const ey = r2(cy + Math.sin(a) * r);
        return <path key={i} d={`M${cx} ${cy}L${ex} ${ey}`} stroke={p.steel} strokeWidth="0.8" />;
      })}
      {Array.from({ length: GONDOLAS }, (_, i) => {
        const a = (i / GONDOLAS) * Math.PI * 2 + 0.16;
        const ex = r2(cx + Math.cos(a) * r);
        const ey = r2(cy + Math.sin(a) * r);
        if (worn && (i === 2 || i === 6)) return null;
        const tilt = worn && i === 8 ? 24 : 0;
        return (
          <g key={i} transform={tilt ? `rotate(${tilt} ${ex} ${ey})` : undefined}>
            <path d={`M${ex} ${ey}v3`} stroke={p.iron} strokeWidth="0.6" />
            <path
              d={`M${ex - 4.6} ${ey + 3}h9.2l-1.2 6.6h-6.8z`}
              fill={worn ? GRAY : HARMONY_FESTIVE[i % 4]}
            />
            <path
              d={`M${ex - 5} ${ey + 3}h10`}
              stroke={worn ? "#7a756c" : CREAM_LIGHT}
              strokeWidth="1"
            />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r="4" fill={p.steelDark} />
      <circle cx={cx} cy={cy} r="1.6" fill={worn ? "#7a756c" : TILE_RED} />
    </g>
  );
}

/** The wheel's rim and spoke bulbs, lit with the gate for opening night. */
function WheelLights() {
  const { cx, cy, r } = WHEEL;
  return (
    <g>
      {Array.from({ length: GONDOLAS * 2 }, (_, i) => {
        const a = (i / (GONDOLAS * 2)) * Math.PI * 2 + 0.16;
        return (
          <circle
            key={i}
            cx={r2(cx + Math.cos(a) * (r - 3))}
            cy={r2(cy + Math.sin(a) * (r - 3))}
            r="1.1"
            fill={bulbFill(i)}
          />
        );
      })}
      {Array.from({ length: GONDOLAS }, (_, i) => {
        const a = (i / GONDOLAS) * Math.PI * 2 + 0.16;
        return (
          <circle
            key={i}
            cx={r2(cx + Math.cos(a) * r * 0.5)}
            cy={r2(cy + Math.sin(a) * r * 0.5)}
            r="0.9"
            fill={GLOW_SOFT}
          />
        );
      })}
      <circle cx={cx} cy={cy} r="7" fill={GLOW} opacity="0.4" />
    </g>
  );
}

/** The long exhibit hall behind the left booth, with a mission gable and clerestory windows. */
function ExhibitHall({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, eave } = HALL;
  const gx = x + 44;
  return (
    <g>
      <path d={missionParapet(gx, eave, 70, 24)} fill={p.stucco} />
      <path d={missionParapet(gx, eave, 70, 24)} stroke={p.shade} strokeWidth="1.4" fill="none" />
      <rect x={x} y={eave} width={w} height={GROUND - eave} fill={p.stucco} />
      <rect x={x} y={eave} width={w} height="3" fill={p.shade} />
      <rect x={x} y={eave} width="3" height={GROUND - eave} fill={p.shade} />
      <text
        x={gx}
        y={eave - 4}
        textAnchor="middle"
        fontSize="5.6"
        fontWeight="800"
        letterSpacing="0.8"
        fill={worn ? GRAY : p.letter}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            EXHI<tspan fillOpacity="0.18">B</tspan>ITS
          </>
        ) : (
          "EXHIBITS"
        )}
      </text>
      {HALL_WINS.map((wx) => (
        <g key={wx}>
          <rect x={wx - 1.2} y={170.8} width="12.4" height="16.4" fill={p.deep} />
          <rect x={wx} y={172} width="10" height="14" fill={p.glass} />
          <path d={`M${wx + 5} 172v14M${wx} 179h10`} stroke={p.frame} strokeWidth="0.7" />
        </g>
      ))}
      <rect x={x} y={GROUND - 6} width={w} height="6" fill={p.deep} />
      {worn && (
        <g>
          <StuccoCracks x={x + 8} y={eave + 6} s={0.9} />
          <StuccoCracks x={x + 66} y={eave + 2} s={0.8} />
          <Grime streaks={`M${x + 20} ${eave + 4}v60M${x + 60} ${eave + 4}v50`} />
          <CrackedPane x={HALL_WINS[1]} y={172} w={10} h={14} />
          <path d={`M${HALL_WINS[3]} 172h10v14h-10z`} fill="#4f4338" opacity="0.85" />
        </g>
      )}
    </g>
  );
}

/** The midway seen through the gate: the dirt path and two striped tents. */
function Midway({ p, worn }: { p: Paint; worn?: boolean }) {
  const stripe = worn ? "#c9bfae" : CITRUS;
  const stripe2 = worn ? "#b8ad9a" : TILE_RED;
  return (
    <g>
      <rect
        x={GATE.x}
        y={GATE.top}
        width={GATE.w}
        height={GROUND - GATE.top}
        fill={worn ? "#efe7d8" : "#f4ecdc"}
      />
      <path
        d={`M${GATE.x} ${GROUND}L${CX - 10} 206h20L${GATE.x + GATE.w} ${GROUND}Z`}
        fill={p.dirt}
      />
      {[
        { x: 132, c: stripe },
        { x: 188, c: stripe2 },
      ].map(({ x, c }, k) => (
        <g key={x} transform={worn && k === 1 ? `rotate(6 ${x} 206)` : undefined}>
          <path d={`M${x - 14} 206l14 -16 14 16z`} fill={worn ? "#ddd4c4" : CREAM_LIGHT} />
          <path
            d={`M${x - 14} 206l14 -16 -4.6 16zM${x + 4.6} 206l-4.6 -16 14 16z`}
            fill={c}
            opacity={worn ? 0.6 : 1}
          />
          <rect x={x - 13} y="206" width="26" height="12" fill={worn ? "#ddd4c4" : CREAM_LIGHT} />
          <path d={`M${x - 13} 206h26`} stroke={c} strokeWidth="2" opacity={worn ? 0.6 : 1} />
          <rect x={x - 4} y="210" width="8" height="8" fill={worn ? "#9a8f7e" : "#8a5a3a"} />
          <path d={`M${x} 190v-5`} stroke={p.iron} strokeWidth="0.6" />
          {!worn && <path d={`M${x} 185h5l-5 2.4z`} fill={k ? CITRUS : PALM} />}
        </g>
      ))}
      {worn && <path d="M174 206l9 -12" stroke="#b8ad9a" strokeWidth="1.4" />}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Gate, booths, restrooms and grounds
 * -------------------------------------------------------------------------------------------*/

/** The two stucco pylons, the great arch between them and the HARMONY COUNTY FAIR lintel. */
function Gate({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d={ARCH_D} stroke={p.shade} strokeWidth="11" fill="none" />
      <path d={ARCH_D} stroke={p.arch} strokeWidth="7.6" fill="none" />
      <path d={ARCH_D} stroke={p.archLight} strokeWidth="1" fill="none" opacity="0.8" />
      {BULBS.map(([bx, by], i) =>
        worn && i % 4 === 1 ? (
          <circle key={i} cx={bx} cy={by} r="0.7" fill="#7a756c" />
        ) : (
          <circle key={i} cx={bx} cy={by} r="1.5" fill={worn ? GRAY_LIGHT : "#f4ecd8"} />
        ),
      )}
      {PYLONS.map(({ x, w }, i) => {
        const cx = pyCx(i as 0 | 1);
        return (
          <g key={x}>
            <path d={missionParapet(cx, PYLON_TOP, w + 6, 18)} fill={p.stucco} />
            <path
              d={missionParapet(cx, PYLON_TOP, w + 6, 18)}
              stroke={p.shade}
              strokeWidth="1.2"
              fill="none"
            />
            <circle cx={cx} cy={PYLON_TOP - 19.4} r="2" fill={worn ? GRAY : CITRUS} />
            <rect x={x} y={PYLON_TOP} width={w} height={GROUND - PYLON_TOP} fill={p.stucco} />
            {i === 0 ? (
              <rect x={x} y={PYLON_TOP} width="4" height={GROUND - PYLON_TOP} fill={p.shade} />
            ) : (
              <rect
                x={x + w - 4}
                y={PYLON_TOP}
                width="4"
                height={GROUND - PYLON_TOP}
                fill={p.deep}
                opacity="0.4"
              />
            )}
            <rect x={x - 3} y={PYLON_TOP - 1} width={w + 6} height="4" fill={p.shade} />
            <rect x={x - 2} y={GROUND - 10} width={w + 4} height="10" fill={p.deep} />
            <path d={`M${x - 2} ${GROUND - 10}h${w + 4}`} stroke={p.shade} strokeWidth="0.8" />
            <rect x={cx - 8} y={PYLON_TOP + 10} width="16" height="16" fill={p.shade} />
            <path d={`M${cx} ${PYLON_TOP + 11}l7 7 -7 7 -7 -7z`} fill={worn ? "#c9bfae" : p.tile} />
            <path
              d={`M${cx} ${PYLON_TOP + 14.4}l3.6 3.6 -3.6 3.6 -3.6 -3.6z`}
              fill={worn ? "#b8ad9a" : p.arch}
            />
            {worn && (
              <g>
                <StuccoCracks x={x + 4} y={PYLON_TOP + 34} s={0.8} />
                <Grime
                  streaks={`M${x + 6} ${PYLON_TOP + 4}v80M${x + w - 6} ${PYLON_TOP + 30}v60`}
                />
                <path d={`M${x + 8} ${GROUND - 24}h9v8h-9z`} fill={p.deep} opacity="0.9" />
              </g>
            )}
          </g>
        );
      })}
      <rect x={LINTEL.x} y={LINTEL.y} width={LINTEL.w} height={LINTEL.h} fill={p.shade} />
      <rect
        x={LINTEL.x + 2}
        y={LINTEL.y + 2}
        width={LINTEL.w - 4}
        height={LINTEL.h - 4}
        fill={p.stucco}
      />
      <path d={`M${LINTEL.x} ${LINTEL.y + LINTEL.h}h${LINTEL.w}`} stroke={p.deep} strokeWidth="1" />
      <text
        x={CX + 0.4}
        y={LINTEL.y + 11.8}
        textAnchor="middle"
        fontSize="7"
        fontWeight="800"
        letterSpacing="0.8"
        fill={worn ? GRAY : p.letter}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            HARMONY C<tspan fillOpacity="0.18">O</tspan>UNTY FAIR
          </>
        ) : (
          "HARMONY COUNTY FAIR"
        )}
      </text>
      {worn && <StuccoCracks x={LINTEL.x + 76} y={LINTEL.y + 3} s={0.6} />}
    </g>
  );
}

/** One ticket booth: a little stucco kiosk under a tile hip roof with its TICKETS window. */
function Booth({ side, p, worn }: { side: 0 | 1; p: Paint; worn?: boolean }) {
  const { x, w } = BOOTHS[side]!;
  const wx = x + TICKET.dx;
  return (
    <g>
      <TileRoof
        x1={x - 4}
        x2={x + w + 4}
        y={BOOTH_EAVE + 2}
        h={13}
        inset={10}
        wear={worn ? 1 : 0}
        broken={worn}
        pitch={2.6}
      />
      <rect x={x} y={BOOTH_EAVE} width={w} height={GROUND - BOOTH_EAVE} fill={p.stucco} />
      <rect x={x} y={BOOTH_EAVE} width={w} height="3" fill={p.shade} />
      <rect x={x} y={BOOTH_EAVE} width="3" height={GROUND - BOOTH_EAVE} fill={p.shade} />
      <rect
        x={wx - 2}
        y={BOOTH_EAVE + 3.4}
        width={TICKET.w + 4}
        height="6"
        rx="0.8"
        fill={worn ? "#d9d0c0" : CREAM_LIGHT}
        stroke={p.trim}
        strokeWidth="0.5"
      />
      <text
        x={wx + TICKET.w / 2}
        y={BOOTH_EAVE + 7.9}
        textAnchor="middle"
        fontSize="4"
        fontWeight="800"
        letterSpacing="0.5"
        fill={worn ? GRAY : TILE_RED_DARK}
        fontFamily={SANS}
      >
        {worn && side === 0 ? (
          <>
            TICK<tspan fillOpacity="0.2">E</tspan>TS
          </>
        ) : (
          "TICKETS"
        )}
      </text>
      <rect
        x={wx - 1.6}
        y={TICKET.top - 1.6}
        width={TICKET.w + 3.2}
        height={TICKET.sill - TICKET.top + 1.6}
        fill={p.deep}
      />
      <rect
        x={wx}
        y={TICKET.top}
        width={TICKET.w}
        height={TICKET.sill - TICKET.top}
        fill={p.glass}
      />
      <path
        d={`M${wx + TICKET.w / 2} ${TICKET.top}V${TICKET.sill}`}
        stroke={p.frame}
        strokeWidth="0.8"
      />
      <path d={`M${wx + TICKET.w / 2 - 3} ${TICKET.sill}a3 2.4 0 0 1 6 0`} fill={p.deep} />
      <rect x={wx - 3} y={TICKET.sill} width={TICKET.w + 6} height="2.6" fill={WOOD} />
      <rect x={x + 3} y={GROUND - 10} width={w - 3} height="10" fill={p.deep} />
      {[0, 1, 2].map((k) => (
        <rect key={k} x={x + 6 + k * 10} y={GROUND - 8} width="7" height="6" fill={p.shade} />
      ))}
      {worn && (
        <g>
          <StuccoCracks x={x + w - 12} y={BOOTH_EAVE + 14} s={0.6} />
          <Grime streaks={`M${x + 5} ${BOOTH_EAVE + 4}v24M${x + w - 4} ${BOOTH_EAVE + 4}v28`} />
        </g>
      )}
    </g>
  );
}

/** The REST ROOMS block at the east end, with a frosted vent window. */
function RestRooms({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w, eave } = REST;
  return (
    <g>
      <rect x={x - 1.6} y={eave - 3} width={w + 3.2} height="4" fill={p.shade} />
      <rect x={x} y={eave} width={w} height={GROUND - eave} fill={p.stucco} />
      <rect x={x + w - 3} y={eave} width="3" height={GROUND - eave} fill={p.deep} opacity="0.4" />
      <text
        x={x + w / 2}
        y={eave + 6.4}
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.3"
        fill={worn ? GRAY : p.letter}
        fontFamily={SANS}
      >
        REST ROOMS
      </text>
      <rect x={x + 4} y={eave + 9} width="6" height="5" fill={p.deep} />
      <rect x={x + 4.6} y={eave + 9.6} width="4.8" height="3.8" fill={p.glass} />
      <rect x={x + 13} y={eave + 11} width="11" height={GROUND - eave - 11} fill={p.door} />
      <path d={`M${x + 18.5} ${eave + 11}V${GROUND}`} stroke={p.doorDark} strokeWidth="0.6" />
      {worn && <Grime streaks={`M${x + 5} ${eave + 16}v14`} />}
    </g>
  );
}

function Grounds({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M8 234H312L316 238H4Z" fill={p.lawn} />
      <path d="M4 238H316L320 254H0Z" fill={p.walk} />
      <path d="M4 238H316" stroke={p.walkLine} strokeWidth="1.2" />
      <path
        d="M40 238l-2 16M92 238l-1 16M228 238l1 16M280 238l2 16"
        stroke={p.walkLine}
        strokeWidth="0.6"
      />
      <path d={`M${GATE.x} 234h${GATE.w}l8 20h-${GATE.w + 16}z`} fill={p.dirt} />
      {worn && (
        <path
          d={`M${CX - 20} ${GROUND + 6}l6 3 4 -1M${CX + 16} ${GROUND + 10}l-4 4M62 241l4 6 -2 5M236 243l-3 5 4 5`}
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Lit pieces and yards
 * -------------------------------------------------------------------------------------------*/

/** A lit ticket window: a ticket roll, the cash box and a pendant over the counter. */
function TicketWindow({ side, glow }: { side: 0 | 1; glow: string }) {
  const wx = BOOTHS[side]!.x + TICKET.dx;
  return (
    <g>
      <GlowSpot cx={wx + TICKET.w / 2} cy={TICKET.top + 7} r={16} glow={glow} />
      <rect
        x={wx}
        y={TICKET.top}
        width={TICKET.w}
        height={TICKET.sill - TICKET.top}
        fill={LAMPLIGHT}
      />
      <Pendant x={wx + TICKET.w / 2} y={TICKET.top} len={2} lit />
      <rect
        x={wx + 2}
        y={TICKET.sill - 4}
        width="5"
        height="4"
        rx="0.6"
        fill={side ? CITRUS : TILE_RED}
      />
      <circle cx={wx + 4.5} cy={TICKET.sill - 2} r="1.2" fill={CREAM_LIGHT} />
      <rect x={wx + TICKET.w - 8} y={TICKET.sill - 3.6} width="6" height="3.6" fill={WOOD_DARK} />
      <path
        d={`M${wx + TICKET.w / 2} ${TICKET.top}V${TICKET.sill}`}
        stroke={FRESH.frame}
        strokeWidth="0.8"
      />
      <path d={`M${wx + TICKET.w / 2 - 3} ${TICKET.sill}a3 2.4 0 0 1 6 0`} fill="#c9a06a" />
    </g>
  );
}

/** The arch bulbs lit, alternating warm and deep gold so the row reads as chasing marquee lights. */
function LitBulbs({ glow }: { glow: string }) {
  return (
    <g>
      {BULBS.map(([bx, by], i) => (
        <g key={i}>
          {i % 2 === 0 && <circle cx={bx} cy={by} r="6" fill={`url(#${glow})`} />}
          <circle cx={bx} cy={by} r="1.8" fill={GLOW_SOFT} />
          <circle cx={bx} cy={by} r="1" fill={bulbFill(i)} />
        </g>
      ))}
    </g>
  );
}

/** The chained, rusted gates across the entrance, with the CLOSED card and a torn poster. */
function ClosedGates() {
  const bars = Array.from({ length: 13 }, (_, k) => GATE.x + 4 + k * 7.4);
  return (
    <g>
      <path
        d={`M${GATE.x} 160h${GATE.w}M${GATE.x} 228h${GATE.w}`}
        stroke="#6f655a"
        strokeWidth="1.6"
      />
      <path d={bars.map((bx) => `M${r2(bx)} 158V232`).join("")} stroke="#6f655a" strokeWidth="1" />
      <path d={`M${CX} 156V234`} stroke="#5b5148" strokeWidth="1.6" />
      <path
        d={`M${CX - 12} 190q12 8 24 0`}
        stroke="#8a8378"
        strokeWidth="1.2"
        fill="none"
        strokeDasharray="2 1"
      />
      <rect x={CX - 2.6} y="194" width="5.2" height="5" rx="0.8" fill="#7a6a54" />
      <g transform={`rotate(-4 ${CX} 176)`}>
        <rect x={CX - 14} y="170" width="28" height="11" rx="1" fill={CREAM_SHADE} />
        <text
          x={CX}
          y="177.6"
          textAnchor="middle"
          fontSize="4.8"
          fontWeight="800"
          letterSpacing="0.3"
          fill={TILE_RED_DARK}
          fontFamily={SANS}
        >
          CLOSED
        </text>
      </g>
      <g transform={`rotate(3 ${pyCx(0)} 176)`}>
        <rect x={pyCx(0) - 9} y="164" width="18" height="24" fill="#e4dccb" />
        <path d={`M${pyCx(0) - 9} 188l4 -5 3 5 4 -3 3 3 5 -4v4z`} fill="#f3e6cf" />
        <text
          x={pyCx(0)}
          y="172"
          textAnchor="middle"
          fontSize="3.6"
          fontWeight="800"
          fill="#b8a890"
          fontFamily={SERIF}
        >
          FAIR
        </text>
        <text
          x={pyCx(0)}
          y="178"
          textAnchor="middle"
          fontSize="3.2"
          fontWeight="700"
          fill="#c4b49c"
          fontFamily={SANS}
        >
          AUG &apos;59
        </text>
      </g>
    </g>
  );
}

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <ClosedGates />
      <DryWeeds x={30} y={233} s={0.9} />
      <DryWeeds x={116} y={233} s={0.7} flip />
      <DryWeeds x={204} y={233} s={0.8} />
      <DryWeeds x={284} y={233} s={0.9} flip />
      <DryWeeds x={10} y={242} s={0.8} />
      <Tumbleweed x={88} y={250} s={0.8} />
      <Tumbleweed x={238} y={251} s={0.9} />
      <Bunting
        x1={70}
        y1={196}
        x2={86}
        y2={170}
        sag={3}
        count={3}
        size={4}
        colors={[GRAY, GRAY_LIGHT]}
        torn={1}
      />
      <g transform="translate(196 250) rotate(-14)">
        <rect x="-5" y="-3" width="10" height="3" fill="#c9bfae" />
        <path d="M-5 -3l2 -2h6l2 2" fill="#b8ad9a" />
      </g>
      <g transform="translate(134 251) rotate(-8)">
        <rect x="-8" y="-4" width="16" height="4" fill="#e4dccb" />
        <path d="M-6 -2.6h9M-6 -1.2h12" stroke="#a89e8c" strokeWidth="0.5" />
      </g>
    </g>
  );
}

/** Opening night: gates swung open, pennants strung, and a citrus stand by the walk. */
function FreshYard() {
  return (
    <g>
      {[GATE.x, GATE.x + GATE.w].map((gx, i) => (
        <g key={gx}>
          <path
            d={`M${gx} 158h${i ? -10 : 10}v74h${i ? 10 : -10}`}
            stroke={FRESH.iron}
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d={[2.6, 5.2, 7.8].map((k) => `M${gx + (i ? -k : k)} 158v74`).join("")}
            stroke={FRESH.iron}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <Bunting
        x1={GATE.x + 2}
        y1={GATE.top + 3}
        x2={GATE.x + GATE.w - 2}
        y2={GATE.top + 3}
        sag={4}
        count={9}
        size={4.4}
        colors={HARMONY_FESTIVE}
      />
      <Bunting
        x1={56}
        y1={186}
        x2={86}
        y2={150}
        sag={3}
        count={5}
        size={4}
        colors={HARMONY_FESTIVE}
      />
      <Bunting
        x1={234}
        y1={150}
        x2={264}
        y2={186}
        sag={3}
        count={5}
        size={4}
        colors={HARMONY_FESTIVE}
      />
      <Oleander x={24} y={244} s={0.7} bloom />
      <Oleander x={298} y={244} s={0.7} bloom />
      <CitrusStand x={94} y={252} />
      <CitrusStand x={226} y={252} sign={false} />
    </g>
  );
}

/** A little crate stand piled with oranges and lemons; with `sign`, a FRESH OJ card. */
function CitrusStand({ x, y, sign = true }: { x: number; y: number; sign?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.4" rx="10" ry="1.6" fill={SHADOW} />
      <rect x="-9" y="-8" width="18" height="8" fill={WOOD} />
      <path d="M-9 -4h18M-3 -8v8M3 -8v8" stroke={WOOD_DARK} strokeWidth="0.5" />
      {[-6, -2, 2, 6, -4, 0, 4].map((ox, k) => (
        <circle
          key={k}
          cx={ox}
          cy={k < 4 ? -9.6 : -12.4}
          r="2"
          fill={k % 3 === 2 ? LEMON : CITRUS}
        />
      ))}
      <circle cx="-1" cy="-10.6" r="0.6" fill={CITRUS_LIGHT} />
      {sign && (
        <g>
          <path d="M10 0v-16" stroke={WOOD_DARK} strokeWidth="0.8" />
          <rect
            x="8"
            y="-22"
            width="14"
            height="7"
            rx="0.8"
            fill={CREAM_LIGHT}
            stroke={CITRUS_DARK}
            strokeWidth="0.5"
          />
          <text
            x="15"
            y="-17.2"
            textAnchor="middle"
            fontSize="3.4"
            fontWeight="800"
            fill={CITRUS_DARK}
            fontFamily={SANS}
          >
            OJ 5¢
          </text>
        </g>
      )}
    </g>
  );
}

/**
 * Building 30: the Harmony County Fairgrounds at the top of the map, the 1950s fair gate on the
 * edge of the groves: two stucco pylons with mission parapets and tile medallions carrying a great
 * sky-blue arch ringed with marquee bulbs, the FAIR neon under its crest and the cast HARMONY
 * COUNTY FAIR lintel; tile-roofed ticket booths at each side, the exhibit hall behind, the rest
 * rooms and the Ferris wheel over the midway. Run-down, the gates are chained with a CLOSED card
 * and a faded poster, bulbs are broken, the wheel is missing gondolas and the neon is dead;
 * restored, the arch chases with light, FAIR glows citrus, the wheel is lit and pennants fly.
 */
export function CountyFairgrounds({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);

  return (
    <HarmonyBuildingSvg name="County Fairgrounds" ids={ids} svg={svg}>
      <g {...until(5)}>
        <FerrisWheel p={WORN} worn />
      </g>
      <g {...layer(5)}>
        <FerrisWheel p={FRESH} />
      </g>
      <g {...layer(8)}>
        <WheelLights />
      </g>
      <PalmTree x={30} y={232} s={0.9} height={1.62} wear={palmWear} lean={-4} />
      <ExhibitHall p={WORN} worn />
      <g {...layer(3)}>
        <ExhibitHall p={FRESH} />
      </g>
      <g {...until(8)}>
        <Midway p={WORN} worn />
      </g>
      <g {...layer(8)}>
        <Midway p={FRESH} />
      </g>
      <Gate p={WORN} worn />
      <g {...layer(5)}>
        <Gate p={FRESH} />
      </g>
      <Booth side={0} p={WORN} worn />
      <Booth side={1} p={WORN} worn />
      <RestRooms p={WORN} worn />
      <g {...layer(3)}>
        <Booth side={0} p={FRESH} />
        <Booth side={1} p={FRESH} />
        <RestRooms p={FRESH} />
      </g>
      <Grounds p={WORN} worn />
      <g {...layer(3)}>
        <Grounds p={FRESH} />
      </g>
      <g {...until(8)}>
        <DeadNeon x={CX} y={FAIR_Y} text="FAIR" size={22} ghost={2} spacing={3} font={SERIF} />
      </g>
      <g {...until(2)}>
        {BOOTHS.map(({ x }) => (
          <Boards
            key={x}
            x={x + TICKET.dx}
            y={TICKET.top}
            w={TICKET.w}
            h={TICKET.sill - TICKET.top}
          />
        ))}
        <Boards x={HALL_WINS[0]} y={172} w={10} h={14} />
        <Boards x={HALL_WINS[4]} y={172} w={10} h={14} />
      </g>

      <g {...overlay(1)}>
        {PYLONS.map((_, i) => (
          <Lantern key={i} x={pyCx(i as 0 | 1)} y={PYLON_TOP + 34} lit glow={glow} s={0.7} />
        ))}
        <path
          d={`M${LINTEL.x + 6} ${LINTEL.y + LINTEL.h + 1}h${LINTEL.w - 12}`}
          stroke={GLOW}
          strokeWidth="1.6"
          opacity="0.6"
        />
      </g>
      <g {...layer(1)}>
        {PYLONS.map((_, i) => (
          <path
            key={i}
            d={`M${pyCx(i as 0 | 1)} ${PYLON_TOP + 31}v3`}
            stroke={FRESH.iron}
            strokeWidth="0.8"
          />
        ))}
      </g>
      <g {...overlay(2)}>
        <TicketWindow side={0} glow={glow} />
        <TicketWindow side={1} glow={glow} />
        {HALL_WINS.map((wx) => (
          <rect key={wx} x={wx} y={172} width="10" height="14" fill="#f6e2b4" />
        ))}
        {HALL_WINS.map((wx) => (
          <path
            key={wx}
            d={`M${wx + 5} 172v14M${wx} 179h10`}
            stroke={FRESH.frame}
            strokeWidth="0.7"
          />
        ))}
      </g>
      <g {...overlay(3)}>
        <rect x={REST.x + 4.6} y={REST.eave + 9.6} width="4.8" height="3.8" fill="#eef4f4" />
        <rect x={REST.x + 20} y={REST.eave - 10} width="2.6" height="8" fill="#7d7a74" />
        <path d={`M${REST.x + 19.4} ${REST.eave - 10}h3.8l-0.5 -1.6h-2.8z`} fill="#7d7a74" />
        <WaterPipe d={`M${REST.x + 2} 234v-18h3`} valve={[REST.x + 2, 226]} />
      </g>
      <g {...overlay(4)}>
        <g transform={`translate(${BOOTHS[1].x - 2} ${GROUND})`}>
          <rect x="-3" y="-14" width="6" height="14" fill={MISSION_STUCCO_SHADE} />
          <path d="M-4.6 -14h9.2l-1 -2.4h-7.2z" fill={MISSION_STUCCO_DEEP} />
          <path d="M0 -16.4q2 -3.6 3.6 -1.4" stroke="#7fa9a3" strokeWidth="0.8" fill="none" />
          <circle cx="3.6" cy="-17" r="0.7" fill="#a6e2e8" />
        </g>
        <WaterPipe d={`M${BOOTHS[0].x - 3} 234v-14h3`} valve={[BOOTHS[0].x - 3, 226]} />
      </g>
      <g {...overlay(5)}>
        <SpeakerHorn x={PYLONS[0].x - 2} y={PYLON_TOP + 4} dir={-1} s={0.5} />
        <SpeakerHorn x={PYLONS[1].x + PYLONS[1].w + 2} y={PYLON_TOP + 4} s={0.5} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={PYLONS[0].x - 11} y={PYLON_TOP + 4} dir={-1} s={0.5} />
        <SoundWaves x={PYLONS[1].x + PYLONS[1].w + 11} y={PYLON_TOP + 4} s={0.5} />
      </g>
      <g {...overlay(6)}>
        {BOOTHS.map(({ x, w }) => (
          <Intercom key={x} x={x + w - 4} y={TICKET.top + 6} s={0.5} />
        ))}
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={BOOTHS[0].x + TICKET.dx + 5} y={TICKET.top + 1.6} r={1.6} />
        <SmokeAlarm x={BOOTHS[1].x + TICKET.dx + 5} y={TICKET.top + 1.6} r={1.6} />
        <path
          d={`M${PYLONS[0].x + 6} ${GROUND}V${GROUND - 26}`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={PYLONS[0].x + 6} y={GROUND - 30} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path
          d={`M${PYLONS[1].x + 22} ${GROUND - 40}v8`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.7"
        />
        <AlarmBell x={PYLONS[1].x + 22} y={GROUND - 30} s={0.34} />
        <LitBulbs glow={glow} />
        <GlowSpot cx={CX} cy={FAIR_Y - 8} r={34} glow={glow} />
        <NeonWord
          x={CX}
          y={FAIR_Y}
          text="FAIR"
          size={22}
          spacing={3}
          lit
          neon={neon}
          tube={NEON_CITRUS.tube}
          core={NEON_CITRUS.core}
          font={SERIF}
        />
        <FreshYard />
      </g>
    </HarmonyBuildingSvg>
  );
}
