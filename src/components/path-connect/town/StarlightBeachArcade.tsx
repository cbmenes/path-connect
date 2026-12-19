import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { Bunting, BulbRow, PennantFlag } from "./bluebird-lake-kit";
import { PalmTree } from "./harmony-kit";
import { BROWN, CHROME, CREAM_LIGHT, GLOW, GLOW_SOFT, GRAY, SHADOW } from "./palette";
import {
  AlarmBell,
  GlowSpot,
  Grime,
  NeonWord,
  PullStation,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WallSpeaker,
  WaterPipe,
} from "./parts";
import { StringLights } from "./riverton-kit";
import {
  BEACH_CORAL,
  BEACH_CORAL_DARK,
  BEACH_CORAL_LIGHT,
  BOARDWALK,
  BOARDWALK_DARK,
  BOARDWALK_LIGHT,
  SEA,
  SEA_DARK,
  SEA_DEEP,
  SEA_LIGHT,
  SEASIDE_STUCCO,
  SEASIDE_STUCCO_DEEP,
  SEASIDE_STUCCO_SHADE,
  SUNSET,
  SUNSET_DARK,
  SUNSET_LIGHT,
} from "./starlight-beach";
import {
  BEACH_FESTIVE,
  BeachBuildingSvg,
  BeachLitter,
  BoardwalkLamp,
  DuneGrass,
  GhostNeon,
  LitPane,
  NEON_CORAL,
  NEON_SEA,
  NEON_SUNSET,
  PeeledStucco,
  PerchedGull,
  SANS,
  SERIF,
  Seagull,
} from "./starlight-beach-kit";

const FRESH = {
  wall: SEASIDE_STUCCO,
  shade: SEASIDE_STUCCO_SHADE,
  deep: SEASIDE_STUCCO_DEEP,
  trim: SEA_DARK,
  trimLight: SEA,
  accent: BEACH_CORAL,
  accentDark: BEACH_CORAL_DARK,
  letter: SEA_DEEP,
  board: SEA_DEEP,
  boardEdge: SEA_LIGHT,
  frame: "#2f6f6c",
  door: "#2f6f6c",
  doorDark: "#225452",
  glass: "#cfe6e6",
  bay: "#6f5a48",
  star: SUNSET,
  starEdge: BEACH_CORAL_DARK,
};
type Paint = typeof FRESH;
const WORN: Paint = { ...wornPaint(FRESH), glass: "#8f968f", bay: "#5f5a52" };

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";
const RUST = "#a8754e";

const GROUND = 232;
/** The long arcade front: wall from `X0` to `X1`, its parapet cap at `TOP`. */
const X0 = 14;
const X1 = 306;
const TOP = 120;
/** The crested false front over the middle bays and its STARLIGHT BEACH / ARCADE lettering. */
const FRONT = { x0: 84, x1: 236, top: 72 };
const FRONT_D = `M${FRONT.x0} ${TOP}V86Q${FRONT.x0} ${FRONT.top} 98 ${FRONT.top}H138Q146 ${FRONT.top} 149 64Q160 46 171 64Q174 ${FRONT.top} 182 ${FRONT.top}H222Q${FRONT.x1} ${FRONT.top} ${FRONT.x1} 86V${TOP}Z`;
const NAME_Y = 89;
const ARCADE_Y = 113;
/** Five open game bays, `BAY_W` wide from `BAY_TOP`, between pilasters, under striped awnings. */
const BAYS = [34, 86, 138, 190, 242] as const;
const BAY_W = 44;
const BAY_TOP = 170;
const AWNING_Y = 156;
const PILASTERS = [78, 130, 182, 234] as const;
/** The game-booth sign boards over the bays. */
const SIGN_Y = 127;
const SIGN_H = 16;
const BOOTHS = [
  { text: "SKEE-BALL", neon: NEON_SEA },
  { text: "CRANES", neon: NEON_SUNSET },
  { text: "CHANGE", neon: NEON_CORAL },
  { text: "PINBALL", neon: NEON_SEA },
  { text: "SNO-CONE", neon: NEON_SUNSET },
] as const;
/** End piers: the rest-room door and frosted window (west), the office door (east). */
const WASH = { x: 18, y: 172, w: 12, h: 13 };
const WEST_DOOR = { x: 18, y: 196, w: 12 };
const EAST_DOOR = { x: 290, y: 196, w: 12 };

const bayCx = (i: number) => BAYS[i]! + BAY_W / 2;
const bayArch = (x: number) =>
  `M${x} ${GROUND}V${BAY_TOP + 8}Q${x} ${BAY_TOP} ${x + 8} ${BAY_TOP}H${x + BAY_W - 8}Q${x + BAY_W} ${BAY_TOP} ${x + BAY_W} ${BAY_TOP + 8}V${GROUND}Z`;

const FRONT_BULBS: [number, number][] = [
  ...[114, 106, 98, 90].map((y): [number, number] => [FRONT.x0 + 3, y]),
  ...[100, 110, 120, 130, 140].map((x): [number, number] => [x, FRONT.top + 2.4]),
  ...[150, 155, 160, 165, 170].map((x): [number, number] => [
    x,
    r2(66 - Math.sqrt(Math.max(0, 140 - (x - 160) ** 2)) * 1.25 + 2),
  ]),
  ...[180, 190, 200, 210, 220].map((x): [number, number] => [x, FRONT.top + 2.4]),
  ...[90, 98, 106, 114].map((y): [number, number] => [FRONT.x1 - 3, y]),
];
const ROOF_BULBS: [number, number][] = [
  ...Array.from({ length: 7 }, (_, i): [number, number] => [r2(18 + i * 10), TOP - 2.6]),
  ...Array.from({ length: 7 }, (_, i): [number, number] => [r2(242 + i * 10), TOP - 2.6]),
];
const PILASTER_BULBS: [number, number][] = PILASTERS.flatMap((x) =>
  [174, 184, 194, 204, 214].map((y): [number, number] => [x + 4, y]),
);

/* ---------------------------------------------------------------------------------------------
 * The arcade front
 * -------------------------------------------------------------------------------------------*/

/** The star finial on the crest; worn, it is bent over and tarnished. */
function Star({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(-16 160 50)" : undefined}>
      <path d="M160 50v-4" stroke={worn ? DIM : p.frame} strokeWidth="1" />
      <path
        d="M160 31l1.8 4.6 4.8-1.4-2.8 4 4.2 2.8-5 0.4 0.4 5-3.4-3.6-3.4 3.6 0.4-5-5-0.4 4.2-2.8-2.8-4 4.8 1.4z"
        fill={worn ? "#c9c0b0" : p.star}
        stroke={worn ? DIM : p.starEdge}
        strokeWidth="0.5"
      />
    </g>
  );
}

/** The arcade's stucco front: wings, crested false front, frieze, bays, pilasters and end piers. */
function Front({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={X0} y={TOP} width={X1 - X0} height={GROUND - TOP} fill={p.wall} />
      <rect x={X0 - 2} y={TOP - 3} width={X1 - X0 + 4} height="4" rx="1" fill={p.trim} />
      <path d={FRONT_D} fill={p.wall} />
      <path d={FRONT_D} stroke={p.trimLight} strokeWidth="2.4" fill="none" />
      <path
        d={`M${FRONT.x0 + 5} ${TOP - 4}V88Q${FRONT.x0 + 5} ${FRONT.top + 5} 99 ${FRONT.top + 5}H137`}
        stroke={p.shade}
        strokeWidth="1.2"
        fill="none"
      />
      <circle cx="160" cy="63" r="6.4" fill={p.accent} />
      <circle cx="160" cy="63" r="4.4" fill={p.wall} />
      <path d="M160 58.6v8.8M155.6 63h8.8" stroke={p.accentDark} strokeWidth="0.8" />
      <text
        x="160.8"
        y={NAME_Y}
        textAnchor="middle"
        fontSize="8.4"
        fontWeight="800"
        letterSpacing="1.6"
        fill={p.letter}
        fontFamily={SERIF}
        opacity={worn ? 0.7 : 1}
      >
        {worn ? (
          <>
            ST<tspan fillOpacity="0.12">A</tspan>RLIGHT BE<tspan fillOpacity="0.12">A</tspan>CH
          </>
        ) : (
          "STARLIGHT BEACH"
        )}
      </text>
      <path d={`M100 ${NAME_Y + 4}h120`} stroke={p.accent} strokeWidth="1" opacity="0.8" />
      <rect x={X0} y={TOP + 1} width="5" height={GROUND - TOP - 1} fill="white" opacity={worn ? 0.05 : 0.2} />
      <rect x={X1 - 6} y={TOP + 1} width="6" height={GROUND - TOP - 1} fill={p.deep} opacity="0.5" />
      <rect x={X0} y={SIGN_Y - 4} width={X1 - X0} height="1.6" fill={p.shade} />
      {BAYS.map((x, i) => (
        <g key={x} transform={worn && i === 3 ? `rotate(7 ${x + 2} ${SIGN_Y})` : undefined}>
          <rect x={x} y={SIGN_Y} width={BAY_W} height={SIGN_H} rx="2" fill={p.board} />
          <rect
            x={x + 1.4}
            y={SIGN_Y + 1.4}
            width={BAY_W - 2.8}
            height={SIGN_H - 2.8}
            rx="1.4"
            stroke={p.boardEdge}
            strokeWidth="0.6"
            fill="none"
            opacity="0.6"
          />
        </g>
      ))}
      <rect x={X0} y={AWNING_Y - 7} width={X1 - X0} height="4" fill={p.trimLight} />
      <path d={`M${X0} ${AWNING_Y - 3}H${X1}`} stroke={p.trim} strokeWidth="0.8" />
      {BAYS.map((x) => (
        <g key={x}>
          <path d={bayArch(x - 2)} transform="translate(0 -2)" fill={p.trim} />
          <path d={bayArch(x)} fill={p.bay} />
          <path d={`M${x} ${GROUND - 3}h${BAY_W}`} stroke={p.deep} strokeWidth="1.4" />
        </g>
      ))}
      {PILASTERS.map((x) => (
        <g key={x}>
          <rect x={x} y={AWNING_Y + 10} width="8" height={GROUND - AWNING_Y - 10} fill={p.shade} />
          <rect x={x} y={AWNING_Y + 10} width="2" height={GROUND - AWNING_Y - 10} fill="white" opacity={worn ? 0.05 : 0.25} />
          <rect x={x - 1} y={GROUND - 8} width="10" height="8" fill={p.deep} />
        </g>
      ))}
      {[WEST_DOOR, EAST_DOOR].map((d) => (
        <g key={d.x}>
          <rect x={d.x - 1.6} y={d.y - 1.6} width={d.w + 3.2} height={GROUND - d.y + 1.6} fill={p.trim} />
          <rect x={d.x} y={d.y} width={d.w} height={GROUND - d.y} fill={p.door} />
          <rect x={d.x + 2} y={d.y + 3} width={d.w - 4} height="8" rx="1" fill={p.glass} />
          <circle cx={d.x + d.w - 2.4} cy={d.y + 20} r="0.8" fill={worn ? DIM : "#e3c27a"} />
        </g>
      ))}
      <rect x={WASH.x - 1.6} y={WASH.y - 1.6} width={WASH.w + 3.2} height={WASH.h + 3.2} rx="1" fill={p.trim} />
      <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={p.glass} />
      <path d={`M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`} stroke={p.frame} strokeWidth="0.6" />
      <text
        x={EAST_DOOR.x + EAST_DOOR.w / 2}
        y={EAST_DOOR.y - 5}
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        letterSpacing="0.3"
        fill={p.letter}
        fontFamily={SANS}
      >
        OFFICE
      </text>
      <rect x={X0} y={GROUND - 5} width={X1 - X0} height="5" fill={p.deep} />
      {worn && (
        <g>
          <PeeledStucco x={92} y={98} s={0.6} wall={p.deep} />
          <PeeledStucco x={206} y={78} s={0.7} wall={p.deep} />
          <PeeledStucco x={18} y={146} s={0.6} wall={p.deep} />
          <PeeledStucco x={290} y={124} s={0.6} wall={p.deep} />
          <Grime
            streaks="M30 124v20M96 96v22M150 124v22M224 96v22M292 124v60M80 168v50M236 168v50"
            flecks={[
              [116, 98],
              [274, 112],
            ]}
          />
          <path
            d="M104 78l-3 6 3 4-2 5M214 96l3 5-2 5M24 158l4 4-1 5"
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
            opacity="0.7"
          />
          <path d={`M${BAYS[3]! + 2} ${SIGN_Y}l-2 -3M${BAYS[3]! + BAY_W - 2} ${SIGN_Y + 6}l2 -9`} stroke={DIM} strokeWidth="0.5" />
        </g>
      )}
    </g>
  );
}

/** A corrugated roll-down shutter over bay `x`: dented, rust-streaked and padlocked to the sill. */
function Shutter({ x, i }: { x: number; i: number }) {
  const jammed = i === 2;
  const drop = jammed ? 16 : 0;
  const streaks = [
    [7, 6, 30],
    [19, 14, 22],
    [31, 4, 44],
    [38, 20, 18],
  ].filter((_, k) => (k + i) % 3 !== 0);
  return (
    <g>
      {jammed && <path d={bayArch(x)} fill="#3f3832" />}
      <g transform={jammed ? `rotate(-3 ${x} ${BAY_TOP})` : undefined}>
        <path
          d={`M${x} ${GROUND - drop}V${BAY_TOP + 8}Q${x} ${BAY_TOP} ${x + 8} ${BAY_TOP}H${x + BAY_W - 8}Q${x + BAY_W} ${BAY_TOP} ${x + BAY_W} ${BAY_TOP + 8}V${GROUND - drop}Z`}
          fill="#9c968b"
        />
        <path
          d={Array.from(
            { length: Math.floor((GROUND - drop - BAY_TOP - 6) / 4.4) },
            (_, i) => `M${x} ${r2(BAY_TOP + 6 + i * 4.4)}h${BAY_W}`,
          ).join("")}
          stroke="#7f796f"
          strokeWidth="0.8"
        />
        <path
          d={streaks.map(([dx, dy, len]) => `M${x + dx!} ${BAY_TOP + dy!}v${len}`).join("")}
          stroke={RUST}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.45"
        />
        <path
          d={`M${x + 4 + ((i * 11) % 26)} ${BAY_TOP + 34 + (i % 2) * 12}l6 1.4-1 3-5.4-0.6z`}
          fill="#857f74"
        />
        <rect x={x} y={GROUND - drop - 4} width={BAY_W} height="4" fill="#857f74" />
        {!jammed && (
          <g>
            <rect x={x + BAY_W / 2 - 2} y={GROUND - 8} width="4" height="4.4" rx="0.6" fill="#6f6a62" />
            <path d={`M${x + BAY_W / 2 - 1.2} ${GROUND - 8}v-1.6a1.2 1.2 0 0 1 2.4 0v1.6`} stroke="#6f6a62" strokeWidth="0.6" fill="none" />
          </g>
        )}
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * The games
 * -------------------------------------------------------------------------------------------*/

/** Skee-ball: three maple lanes ramping up to the ringed targets, a score lamp over each. */
function SkeeBall({ x }: { x: number }) {
  return (
    <g>
      {[0, 1, 2].map((k) => {
        const lx = x + 3 + k * 13.4;
        return (
          <g key={k}>
            <path d={`M${lx} ${GROUND}l2.6 -24h7.6l2.6 24z`} fill={BOARDWALK_LIGHT} />
            <path d={`M${lx + 1.6} ${GROUND - 10}h10M${lx + 2.4} ${GROUND - 17}h8.4`} stroke={BOARDWALK_DARK} strokeWidth="0.5" />
            <rect x={lx + 1} y={GROUND - 40} width="11" height="16" rx="1.4" fill={k === 1 ? BEACH_CORAL : SEA} />
            <circle cx={lx + 6.5} cy={GROUND - 31} r="4.4" fill="#3f3a36" />
            <circle cx={lx + 6.5} cy={GROUND - 31} r="3" fill="none" stroke={SUNSET_LIGHT} strokeWidth="0.6" />
            <circle cx={lx + 6.5} cy={GROUND - 31} r="1.2" fill={SUNSET} />
            <rect x={lx + 2.4} y={GROUND - 44} width="8.2" height="3.4" rx="0.6" fill="#3f3a36" />
            <circle cx={lx + 6.5} cy={GROUND - 42.3} r="1" fill={GLOW} />
            <circle cx={lx + 4} cy={GROUND - 4} r="1.2" fill="#8a5a3a" />
          </g>
        );
      })}
    </g>
  );
}

/** Two glass-topped crane machines full of plush prizes, the claw hanging over the pile. */
function Cranes({ x }: { x: number }) {
  return (
    <g>
      {[0, 1].map((k) => {
        const cx = x + 4 + k * 20;
        const prizes = [BEACH_CORAL_LIGHT, SEA_LIGHT, SUNSET_LIGHT, "#f6efe2", "#c98f68"];
        return (
          <g key={k}>
            <rect x={cx} y={BAY_TOP + 10} width="16" height="52" rx="1.6" fill={k ? SEA : BEACH_CORAL} />
            <rect x={cx + 1} y={BAY_TOP + 8} width="14" height="4" rx="1" fill={k ? SEA_DARK : BEACH_CORAL_DARK} />
            <rect x={cx + 2} y={BAY_TOP + 14} width="12" height="22" fill="#e8f4f2" />
            {prizes.map((c, j) => (
              <circle key={c} cx={cx + 3.6 + (j % 3) * 4.2} cy={BAY_TOP + 33 - Math.floor(j / 3) * 3.4} r="2" fill={c} />
            ))}
            <path
              d={`M${cx + 8} ${BAY_TOP + 14}v8M${cx + 6} ${BAY_TOP + 25}l2 -3 2 3`}
              stroke={CHROME}
              strokeWidth="0.8"
              fill="none"
            />
            <path d={`M${cx + 2} ${BAY_TOP + 14}h12`} stroke="#9aa4a6" strokeWidth="0.6" />
            <rect x={cx + 2} y={BAY_TOP + 39} width="12" height="5" rx="0.8" fill="#3f3a36" />
            <circle cx={cx + 5} cy={BAY_TOP + 41.4} r="1.3" fill={SUNSET} />
            <circle cx={cx + 11} cy={BAY_TOP + 41.4} r="1" fill={CREAM_LIGHT} />
            <path d={`M${cx + 8} ${BAY_TOP + 41.4}v-3`} stroke="#3f3a36" strokeWidth="0.9" strokeLinecap="round" />
            <rect x={cx + 5} y={BAY_TOP + 48} width="6" height="4" rx="0.6" fill="#3f3a36" />
          </g>
        );
      })}
    </g>
  );
}

/** The change booth: a varnished kiosk with a brass grille and the change-maker at the counter. */
function ChangeBooth({ x }: { x: number }) {
  const cx = x + BAY_W / 2;
  return (
    <g>
      <rect x={x + 8} y={BAY_TOP + 22} width="28" height="40" fill={BOARDWALK_DARK} />
      <rect x={x + 6} y={BAY_TOP + 18} width="32" height="5" rx="1" fill={BOARDWALK} />
      <rect x={x + 11} y={BAY_TOP + 25} width="22" height="16" fill="#e8f4f2" />
      <path
        d={`M${x + 15} ${BAY_TOP + 25}v16M${x + 19} ${BAY_TOP + 25}v16M${x + 23} ${BAY_TOP + 25}v16M${x + 27} ${BAY_TOP + 25}v16`}
        stroke="#c9953f"
        strokeWidth="0.6"
      />
      <g fill="#6a4a3a" opacity="0.8">
        <circle cx={cx} cy={BAY_TOP + 31} r="2.2" />
        <path d={`M${cx - 3.6} ${BAY_TOP + 41}q0 -6 3.6 -6.4q3.6 0.4 3.6 6.4z`} fill={SEA_DARK} />
        <path d={`M${cx - 3} ${BAY_TOP + 29.6}h6l-0.8 -1.8h-4.4z`} fill={BROWN} />
      </g>
      <rect x={x + 9} y={BAY_TOP + 41} width="26" height="3" fill={BOARDWALK_LIGHT} />
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={x + 16 + k * 3} cy={BAY_TOP + 40.4} r="1" fill="#d9b860" />
      ))}
      <text
        x={cx}
        y={BAY_TOP + 53}
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        fill={GLOW_SOFT}
        fontFamily={SERIF}
      >
        5¢
      </text>
    </g>
  );
}

/** Two pinball machines: lit backglasses over the slanted playfields on their chrome legs. */
function Pinball({ x }: { x: number }) {
  return (
    <g>
      {[0, 1].map((k) => {
        const px = x + 4 + k * 20;
        return (
          <g key={k}>
            <rect x={px + 1} y={BAY_TOP + 14} width="14" height="16" rx="1" fill="#3f3a36" />
            <rect x={px + 2.4} y={BAY_TOP + 15.4} width="11.2" height="13" fill={k ? SUNSET : SEA_DARK} />
            <circle cx={px + 8} cy={BAY_TOP + 20} r="2.6" fill={k ? BEACH_CORAL_LIGHT : SUNSET_LIGHT} />
            <path d={`M${px + 4} ${BAY_TOP + 26}h8`} stroke={CREAM_LIGHT} strokeWidth="0.8" />
            <path d={`M${px} ${BAY_TOP + 44}l2 -14h12l2 14z`} fill="#3f3a36" />
            <path d={`M${px + 2.6} ${BAY_TOP + 42}l1.6 -10h7.6l1.6 10z`} fill={k ? SEA_LIGHT : BEACH_CORAL_LIGHT} />
            <circle cx={px + 6} cy={BAY_TOP + 35} r="1" fill={SUNSET} />
            <circle cx={px + 10} cy={BAY_TOP + 37} r="1" fill={CREAM_LIGHT} />
            <path d={`M${px + 1} ${BAY_TOP + 44}v18M${px + 15} ${BAY_TOP + 44}v18`} stroke={CHROME} strokeWidth="1" />
          </g>
        );
      })}
    </g>
  );
}

/** The sno-cone stand: a counter with the shaved-ice machine, syrup bottles and cones up top. */
function SnoCone({ x }: { x: number }) {
  return (
    <g>
      <rect x={x + 3} y={BAY_TOP + 12} width="38" height="9" rx="1" fill={SEA_DEEP} />
      <text
        x={x + 22}
        y={BAY_TOP + 18.4}
        textAnchor="middle"
        fontSize="4"
        fontWeight="800"
        letterSpacing="0.3"
        fill={GLOW_SOFT}
        fontFamily={SANS}
      >
        SNO-CONES 10¢
      </text>
      <rect x={x + 3} y={BAY_TOP + 38} width="38" height="24" fill={BOARDWALK} />
      <path d={`M${x + 3} ${BAY_TOP + 38}h38`} stroke={BOARDWALK_DARK} strokeWidth="1.2" />
      <path d={`M${x + 3} ${BAY_TOP + 48}h38`} stroke={BOARDWALK_DARK} strokeWidth="0.5" opacity="0.6" />
      <rect x={x + 6} y={BAY_TOP + 26} width="10" height="12" rx="1" fill="#e8f4f2" stroke="#9aa4a6" strokeWidth="0.4" />
      <path d={`M${x + 7} ${BAY_TOP + 34}q4 -3 8 0v3h-8z`} fill="white" />
      {[BEACH_CORAL, SEA, SUNSET].map((c, k) => (
        <g key={c}>
          <rect x={x + 30 + k * 3.4} y={BAY_TOP + 30} width="2.4" height="8" rx="0.6" fill={c} />
          <rect x={x + 30.4 + k * 3.4} y={BAY_TOP + 28.6} width="1.6" height="1.6" fill={CHROME} />
        </g>
      ))}
      {[0, 1].map((k) => (
        <g key={k}>
          <path d={`M${x + 20 + k * 5} ${BAY_TOP + 38}l-1.6 -5h3.2z`} fill="#f6efe2" />
          <circle cx={x + 20 + k * 5} cy={BAY_TOP + 32.4} r="2" fill={k ? SEA_LIGHT : BEACH_CORAL_LIGHT} />
        </g>
      ))}
    </g>
  );
}

/** The lit interior of bay `i` with its game. */
function BayInterior({ i, glow }: { i: number; glow: string }) {
  const x = BAYS[i]!;
  return (
    <g>
      <GlowSpot cx={bayCx(i)} cy={BAY_TOP + 26} r={34} glow={glow} />
      <path d={bayArch(x)} fill="#f4d9a2" />
      <path d={`M${x} ${GROUND - 14}h${BAY_W}V${GROUND}H${x}Z`} fill="#d9b27a" />
      <path
        d={`M${x + 4} ${GROUND - 14}l-4 14M${x + 16} ${GROUND - 14}l-2 14M${x + 28} ${GROUND - 14}l2 14M${x + 40} ${GROUND - 14}l4 14`}
        stroke="#c39b62"
        strokeWidth="0.5"
      />
      <path d={`M${bayCx(i)} ${BAY_TOP}v3`} stroke={BROWN} strokeWidth="0.4" />
      <circle cx={bayCx(i)} cy={BAY_TOP + 4.4} r="1.8" fill={GLOW_SOFT} />
      {i === 0 && <SkeeBall x={x} />}
      {i === 1 && <Cranes x={x} />}
      {i === 2 && <ChangeBooth x={x} />}
      {i === 3 && <Pinball x={x} />}
      {i === 4 && <SnoCone x={x} />}
    </g>
  );
}

/** Boardwalk-goers at play once the arcade is open, in 1950s summer clothes. */
function Players() {
  const person = (x: number, y: number, top: string, bottom: string, dress?: boolean, hair = "#6a4a3a") => (
    <g>
      <ellipse cx={x} cy={y + 0.4} rx="3" ry="0.8" fill={SHADOW} />
      {dress ? (
        <path d={`M${x - 3.2} ${y - 4}l1.2 -7h4l1.2 7z`} fill={bottom} />
      ) : (
        <path d={`M${x - 1.8} ${y}v-6h3.6v6M${x - 1.8} ${y - 6}h3.6`} stroke={bottom} strokeWidth="1.6" fill="none" />
      )}
      <path d={`M${x - 2.2} ${y - (dress ? 10 : 6)}v-5.6h4.4v5.6z`} fill={top} />
      {dress && <path d={`M${x - 1.4} ${y - 4}v4M${x + 1.4} ${y - 4}v4`} stroke="#e0b48e" strokeWidth="0.8" />}
      <circle cx={x} cy={y - (dress ? 17.8 : 13.8)} r="2" fill="#e7b68f" />
      <path
        d={`M${x - 2.2} ${y - (dress ? 18 : 14)}q2.2 -3 4.4 0`}
        fill={hair}
      />
    </g>
  );
  return (
    <g>
      {person(BAYS[0]! + 14, GROUND - 1, SUNSET, SEA_DEEP)}
      {person(BAYS[1]! + 34, GROUND - 1, CREAM_LIGHT, BEACH_CORAL, true, "#8a5a3a")}
      {person(BAYS[3]! + 30, GROUND - 1, SEA_LIGHT, "#4a5a6a")}
      {person(104, 246, BEACH_CORAL_LIGHT, SEA, true, "#c9a06a")}
      {person(112, 247, "#f6efe2", "#5a6a7a")}
      {person(226, 248, SEA, SUNSET_DARK, true)}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <DuneGrass x={8} y={236} s={1} dry />
      <DuneGrass x={312} y={236} s={1} dry flip />
      <DuneGrass x={84} y={234} s={0.7} dry flip />
      <DuneGrass x={236} y={234} s={0.8} dry />
      <BeachLitter x={150} y={248} s={0.9} />
      <BeachLitter x={262} y={252} s={0.8} />
      <BeachLitter x={52} y={250} s={0.7} />
      <g transform="translate(186 252) rotate(16)">
        <text
          x="0"
          y="0"
          textAnchor="middle"
          fontSize="10"
          fontWeight="800"
          fill="none"
          stroke={GRAY}
          strokeWidth="1"
          fontFamily={SERIF}
        >
          A
        </text>
      </g>
      <PerchedGull x={FRONT.x0 + 10} y={FRONT.top} s={1} />
      <PerchedGull x={204} y={FRONT.top} s={0.9} flip />
      <PerchedGull x={268} y={AWNING_Y - 7} s={0.9} />
    </g>
  );
}

function FreshYard() {
  return (
    <g>
      {[FRONT.x0 + 2, FRONT.x1 - 2].map((x, i) => (
        <g key={x}>
          <path d={`M${x} ${i ? 86 : 86}V62`} stroke={FRESH.frame} strokeWidth="0.8" />
          <circle cx={x} cy="61.4" r="0.9" fill={SUNSET} />
          <PennantFlag x={x} y={63} w={14} h={7} color={i ? SEA : BEACH_CORAL} />
        </g>
      ))}
      <Bunting x1={X0 + 2} y1={TOP} x2={FRONT.x0} y2={TOP - 2} sag={3} count={6} size={3.4} colors={BEACH_FESTIVE} />
      <Bunting x1={FRONT.x1} y1={TOP - 2} x2={X1 - 2} y2={TOP} sag={3} count={6} size={3.4} colors={BEACH_FESTIVE} />
      <Seagull x={44} y={70} s={1.1} flap={0.4} />
      <Seagull x={280} y={58} s={0.9} flap={0.8} />
      <Seagull x={252} y={40} s={0.7} flap={0.2} />
    </g>
  );
}

/**
 * Building 33 on the Starlight Beach boardwalk: the Starlight Beach Arcade, a long 1950s penny
 * arcade of cream stucco with a crested false front (a star finial and medallion over the painted
 * STARLIGHT BEACH and the ARCADE neon), a frieze of teal game-booth boards (SKEE-BALL, CRANES,
 * CHANGE, PINBALL, SNO-CONE) and five open bays under alternating coral and turquoise striped
 * awnings: skee-ball lanes, crane machines, the change booth, pinball and the sno-cone stand, with
 * rest rooms and the office in the end piers. Run-down, every bay is behind a rolled-down rusted
 * shutter (one jammed half-open), the awnings sag torn, the bulbs are dead or missing, the paint
 * has ghost letters, the PINBALL board hangs askew, the neon has a letter gone (it lies on the
 * cracked boardwalk) and gulls own the roof; restored, the bays are full of games and players,
 * bulbs trace the false front, roofline and pilasters, the booth signs glow in neon under a
 * blazing ARCADE, string lights swag the walk and pennants and bunting fly.
 */
export function StarlightBeachArcade({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const palmWear = r2(1 - ids.jobs / 8);
  const awnings = (worn?: boolean) =>
    BAYS.map((x, i) => (
      <g
        key={x}
        transform={worn && i % 2 === 0 ? `rotate(${i === 0 ? 4 : i === 2 ? -3 : 5} ${x + (i === 2 ? BAY_W : 0)} ${AWNING_Y})` : undefined}
      >
        <StripedAwning
          x={x - 1}
          y={AWNING_Y}
          w={BAY_W + 2}
          h={9}
          stripes={7}
          a={i % 2 ? (worn ? WORN.trimLight : SEA) : worn ? WORN.accent : BEACH_CORAL}
          b={worn ? "#e9e3d6" : "#fbf6ee"}
          lean={3}
          worn={worn}
        />
      </g>
    ));
  const boothSigns = (lit: boolean) =>
    BOOTHS.map((b, i) =>
      lit ? (
        <NeonWord
          key={b.text}
          x={bayCx(i)}
          y={SIGN_Y + 11}
          text={b.text}
          size={7}
          spacing={0.4}
          lit
          neon={neon}
          tube={b.neon.tube}
          core={b.neon.core}
          font={SANS}
        />
      ) : (
        <NeonWord key={b.text} x={bayCx(i)} y={SIGN_Y + 11} text={b.text} size={7} spacing={0.4} lit={false} font={SANS} />
      ),
    );

  return (
    <BeachBuildingSvg name="Starlight Beach Arcade" ids={ids} svg={svg}>
      <PalmTree x={6} y={236} s={0.8} height={1.3} wear={palmWear} lean={-3} />
      <PalmTree x={314} y={236} s={0.78} height={1.24} wear={palmWear} lean={3} flip />

      <Front p={WORN} worn />
      <g {...until(1)}>
        {BAYS.map((x, i) => (
          <Shutter key={x} x={x} i={i} />
        ))}
      </g>
      <g {...until(5)}>
        <Star p={WORN} worn />
        <GhostNeon x={160} y={ARCADE_Y} text="ARCADE" size={20} spacing={2} ghosts={[2]} font={SERIF} />
        {BOOTHS.map((b, i) => (
          <g key={b.text} transform={i === 3 ? `rotate(7 ${BAYS[3]! + 2} ${SIGN_Y})` : undefined}>
            <GhostNeon x={bayCx(i)} y={SIGN_Y + 11} text={b.text} size={7} spacing={0.4} ghosts={[(i * 2 + 1) % b.text.length]} />
          </g>
        ))}
        {awnings(true)}
        <BulbRow points={FRONT_BULBS} lit={false} r={1.2} />
        <BulbRow points={ROOF_BULBS} lit={false} r={1.1} />
        <BoardwalkLamp x={60} y={248} s={0.86} worn />
        <BoardwalkLamp x={260} y={248} s={0.86} worn />
      </g>

      <g {...overlay(5)}>
        <Front p={FRESH} />
        <Star p={FRESH} />
        <NeonWord x={160} y={ARCADE_Y} text="ARCADE" size={20} spacing={2} lit={false} font={SERIF} />
        {boothSigns(false)}
        {awnings()}
        <BulbRow points={FRONT_BULBS} lit={false} r={1.2} />
        <BulbRow points={ROOF_BULBS} lit={false} r={1.1} />
      </g>
      <g {...overlay(1)}>
        {BAYS.map((x, i) => (
          <BayInterior key={x} i={i} glow={glow} />
        ))}
      </g>
      <g {...overlay(2)}>
        <BoardwalkLamp x={60} y={248} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={160} y={250} s={0.86} lit glow={glow} />
        <BoardwalkLamp x={260} y={248} s={0.86} lit glow={glow} />
        <StringLights x1={60} y1={214} x2={160} y2={216} sag={4} count={9} lit glow={glow} r={1} />
        <StringLights x1={160} y1={216} x2={260} y2={214} sag={4} count={9} lit glow={glow} r={1} />
      </g>
      <g {...overlay(3)}>
        <LitPane x={WASH.x} y={WASH.y} w={WASH.w} h={WASH.h} glow={glow} fill="#eef3ef" />
        <path d={`M${WASH.x} ${WASH.y + 9}h${WASH.w}M${WASH.x} ${WASH.y + 11}h${WASH.w}`} stroke={SEA_LIGHT} strokeWidth="1" />
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill={GLOW_SOFT} opacity="0.45" />
        <path d={`M${WASH.x} ${WASH.y + WASH.h / 2}h${WASH.w}`} stroke={FRESH.frame} strokeWidth="0.6" />
        <text
          x={WEST_DOOR.x + WEST_DOOR.w / 2}
          y={WEST_DOOR.y - 4}
          textAnchor="middle"
          fontSize="3.2"
          fontWeight="800"
          fill={SEA_DEEP}
          fontFamily={SANS}
        >
          REST
        </text>
        <WaterPipe d={`M${X0 + 2} ${GROUND}v-${GROUND - WASH.y - 9}h${WASH.x - X0 - 3.6}`} valve={[X0 + 2, 214]} />
      </g>
      <g {...overlay(4)}>
        <g transform={`translate(${BAYS[4]! + 12} ${BAY_TOP + 38}) scale(0.8)`}>
          <Sink x={0} y={0} w={12} />
        </g>
        <WaterPipe d={`M${X1 - 3} ${GROUND}v-${GROUND - BAY_TOP - 44}h-${X1 - 3 - BAYS[4]! - BAY_W - 0.4}`} valve={[X1 - 3, 222]} />
      </g>
      <g {...layer(5)}>
        <SpeakerHorn x={FRONT.x0 - 2} y={100} dir={-1} s={0.5} />
        <SpeakerHorn x={FRONT.x1 + 2} y={100} s={0.5} />
        <SoundWaves x={FRONT.x0 - 10} y={100} dir={-1} s={0.4} />
        <SoundWaves x={FRONT.x1 + 10} y={100} s={0.4} />
      </g>
      <g {...overlay(6)}>
        {PILASTERS.map((x) => (
          <WallSpeaker key={x} x={x + 4} y={GROUND - 16} r={2.2} />
        ))}
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={bayCx(1)} y={BAY_TOP + 1.6} r={2} />
        <SmokeAlarm x={bayCx(3)} y={BAY_TOP + 1.6} r={2} />
        <path d={`M${EAST_DOOR.x - 2.4} ${GROUND}V${EAST_DOOR.y + 14}`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={EAST_DOOR.x - 2.4} y={EAST_DOOR.y + 10} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M${EAST_DOOR.x + 6} ${WASH.y - 6}v4`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={EAST_DOOR.x + 6} y={WASH.y + 2} s={0.32} />
        <Players />
        <GlowSpot cx={160} cy={ARCADE_Y - 8} r={52} glow={glow} />
        <NeonWord
          x={160}
          y={ARCADE_Y}
          text="ARCADE"
          size={20}
          spacing={2}
          lit
          neon={neon}
          tube={NEON_SUNSET.tube}
          core={NEON_SUNSET.core}
          font={SERIF}
        />
        <GlowSpot cx={160} cy={SIGN_Y + 8} r={60} glow={glow} />
        {boothSigns(true)}
        <BulbRow points={FRONT_BULBS} lit glow={glow} r={1.2} />
        <BulbRow points={ROOF_BULBS} lit glow={glow} r={1.1} />
        <BulbRow points={PILASTER_BULBS} lit glow={glow} r={0.9} />
        <FreshYard />
        <path d={`M${X0 + 20} ${GROUND + 1.6}H${X1 - 20}`} stroke={GLOW} strokeWidth="2" opacity="0.3" />
      </g>
    </BeachBuildingSvg>
  );
}
