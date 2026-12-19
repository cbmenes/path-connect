import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { ChippedPaint, CrackedPane } from "./cedar-hollow-kit";
import {
  BRASS,
  BROWN,
  CHROME,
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
  NeonWord,
  Pendant,
  PullStation,
  Sash,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
} from "./parts";
import {
  ASPHALT,
  CABIN_YELLOW,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  DUSK_PINK,
  MESA,
  MESA_DARK,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";
import {
  CactusPot,
  DeadNeon,
  DesertBuildingSvg,
  DesertGrass,
  NEON_TURQUOISE,
  NeonStar,
  OilStain,
  PricklyPear,
  SANS,
  SERIF,
  Sagebrush,
  SandDrift,
  TrailwaysCoach,
  Tumbleweed,
} from "./sagebrush-flats-kit";

const FRESH = {
  wall: STUCCO,
  wallShade: STUCCO_SHADE,
  cap: DESERT_TURQUOISE,
  capDark: DESERT_TURQUOISE_DARK,
  capLight: DESERT_TURQUOISE_LIGHT,
  letter: MESA,
  letterDark: MESA_DARK,
  door: DESERT_TURQUOISE_DARK,
  block: "#cfe6e3",
  blockLine: "#9fc7c2",
  post: "#d9d6cf",
  postDark: "#b7b2a8",
  slab: "#f4ebdc",
  disc: MESA,
  ring: CREAM_LIGHT,
  cooler: "#b9c0c0",
  coolerDark: "#8f9898",
  walk: "#e8dcc6",
  walkLine: STUCCO_SHADE,
  curb: "#d6c9b2",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";

const G = 236;
const CAP = 140;
const BODY = { x: 44, r: 210 };
const BROW = 174;
const WAIT = { x: 62, y: 186, w: 68, h: 38 };
const DOOR = { x: 136, y: 184, w: 26 };
const DRIVERS = { x: 170, y: 188, w: 20, h: 16 };
const WASH = { x: 197, y: 188, w: 9, h: 10 };
const BOARD = { x: 168, y: 212, w: 38, h: 16 };
const DISC = { x: 28, y: 82, r: 17 };
const PLATFORM_LAMPS = [234, 266, 298] as const;

/** The top of the boarding canopy slab at `x`: it climbs gently away from the station. */
const slabTop = (x: number) => r2(166 - (12 * (x - BODY.r)) / 108);

/* ---------------------------------------------------------------------------------------------
 * Station
 * -------------------------------------------------------------------------------------------*/

/** The rooftop evaporative cooler, the desert's swamp cooler, with its louvered sides. */
function Cooler({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(-6 186 140)" : undefined}>
      <rect x="176" y="124" width="22" height="16" rx="1" fill={p.cooler} />
      <rect x="175" y="122" width="24" height="3" rx="0.8" fill={p.coolerDark} />
      <path
        d={Array.from({ length: 5 }, (_, i) => `M${179 + i * 4} 128v9`).join("")}
        stroke={p.coolerDark}
        strokeWidth="1"
      />
      <path d="M176.6 125.4h20.8" stroke="white" strokeWidth="0.6" opacity={worn ? 0.15 : 0.45} />
      <rect x="164" y="132" width="12" height="6" fill={p.coolerDark} />
      {worn && (
        <path
          d="M180 128v8M190 126v10M196 130v6"
          stroke="#8a5a3a"
          strokeWidth="1.6"
          opacity="0.5"
        />
      )}
    </g>
  );
}

/** The ticket and waiting room behind the plate window: benches, clock, board and counter. */
function WaitingRoom({ lit }: { lit?: boolean }) {
  const { x, y, w, h } = WAIT;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={lit ? "#f6e2c2" : "#dccfbb"} />
      <rect x={x} y={y + 22} width={w} height={h - 22} fill={lit ? "#7fc3bd" : "#9fb2ae"} />
      <rect x={x} y={y + h - 4} width={w} height="4" fill={lit ? "#e9d9be" : "#c4b9a6"} />
      <path
        d={`M${x + 4} ${y + h - 2.6}h2M${x + 14} ${y + h - 1.6}h1.6M${x + 28} ${y + h - 2.4}h2M${x + 46} ${y + h - 1.8}h1.6M${x + 58} ${y + h - 2.6}h2`}
        stroke={lit ? MESA : GRAY}
        strokeWidth="0.8"
        opacity="0.6"
      />
      <circle
        cx={x + 12}
        cy={y + 10}
        r="4"
        fill={lit ? CREAM_LIGHT : "#c4bcae"}
        stroke={lit ? DESERT_TURQUOISE_DARK : GRAY}
        strokeWidth="0.9"
      />
      <path d={`M${x + 12} ${y + 7.4}v2.6l1.8 1.2`} stroke={BROWN} strokeWidth="0.6" fill="none" />
      <rect
        x={x + 37}
        y={y + 3}
        width="18"
        height="11"
        rx="0.6"
        fill={lit ? "#33403d" : "#6a6862"}
      />
      <text
        x={x + 46}
        y={y + 6.4}
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        letterSpacing="0.2"
        fill={lit ? CABIN_YELLOW : GRAY_LIGHT}
        fontFamily={SANS}
      >
        DEPARTS
      </text>
      <path
        d={`M${x + 39} ${y + 8.8}h8M${x + 49} ${y + 8.8}h4M${x + 39} ${y + 11.4}h7M${x + 49} ${y + 11.4}h4`}
        stroke={lit ? CREAM_LIGHT : GRAY_LIGHT}
        strokeWidth="0.7"
        opacity="0.85"
      />
      {[x + 4, x + 17].map((bx) => (
        <g key={bx}>
          <rect x={bx} y={y + 22} width="12" height="7" rx="1.4" fill={lit ? WOOD : "#9a8b78"} />
          <rect
            x={bx - 1}
            y={y + 29}
            width="14"
            height="2.4"
            rx="0.8"
            fill={lit ? WOOD_DARK : "#857a6a"}
          />
          <path
            d={`M${bx + 1} ${y + 31.4}v4M${bx + 11} ${y + 31.4}v4`}
            stroke={BROWN}
            strokeWidth="0.9"
          />
          <path d={`M${bx + 1} ${y + 24.4}h10`} stroke="white" strokeWidth="0.5" opacity="0.4" />
        </g>
      ))}
      <rect x={x + 40} y={y + 24} width={w - 40} height={h - 28} fill={lit ? MESA : "#a6948a"} />
      <rect
        x={x + 39}
        y={y + 22}
        width={w - 39}
        height="2.6"
        fill={lit ? CREAM_LIGHT : GRAY_LIGHT}
      />
      <path
        d={`M${x + 44} ${y + 27}v6M${x + 52} ${y + 27}v6M${x + 60} ${y + 27}v6`}
        stroke={lit ? MESA_DARK : GRAY}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <rect
        x={x + 54}
        y={y + 15}
        width="12"
        height="4"
        rx="0.6"
        fill={lit ? DESERT_TURQUOISE_DARK : GRAY}
      />
      <text
        x={x + 60}
        y={y + 18}
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        letterSpacing="0.2"
        fill={CREAM_LIGHT}
        fontFamily={SANS}
      >
        TICKETS
      </text>
      <path
        d={`M${x + 56} ${y + 19.4}v2.6M${x + 58.6} ${y + 19.4}v2.6M${x + 61.2} ${y + 19.4}v2.6M${x + 63.8} ${y + 19.4}v2.6`}
        stroke={lit ? BRASS : GRAY}
        strokeWidth="0.5"
      />
      <rect
        x={x + 44}
        y={y + 18}
        width="6"
        height="4"
        rx="0.6"
        fill={lit ? CABIN_YELLOW : GRAY_LIGHT}
      />
    </g>
  );
}

/** The drivers' dressing room: a bulb-ringed vanity mirror and a uniform cap on its hook. */
function DressingRoom() {
  const { x, y, w, h } = DRIVERS;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#f6e4c4" />
      <rect x={x} y={y + h - 4} width={w} height="4" fill={WOOD} />
      <rect
        x={x + 3}
        y={y + 2.6}
        width="9"
        height="8"
        rx="1"
        fill="#dfeceb"
        stroke={WOOD_DARK}
        strokeWidth="0.6"
      />
      {[0, 1, 2, 3].map((k) => (
        <circle
          key={k}
          cx={x + 4 + k * 2.4}
          cy={y + 2.2}
          r="0.7"
          fill={GLOW_SOFT}
          stroke={GLOW_DEEP}
          strokeWidth="0.3"
        />
      ))}
      <path d={`M${x + 15} ${y + 4}v2`} stroke={BROWN} strokeWidth="0.6" />
      <path d={`M${x + 12.6} ${y + 8.6}q2.4 -3 4.8 0z`} fill="#33403d" />
      <path d={`M${x + 12.2} ${y + 8.6}h5.6`} stroke={BRASS} strokeWidth="0.7" />
    </g>
  );
}

/** The streamline stucco depot: rounded turquoise cap, speed lines, eyebrow and storefront. */
function Station({ p, worn }: { p: Paint; worn?: boolean }) {
  const glass = worn ? "grime" : "clean";
  return (
    <g>
      <path d={`M${BODY.x} ${G}V164Q${BODY.x} 148 60 148H${BODY.r}V${G}Z`} fill={p.wall} />
      <rect x={BODY.r - 6} y="148" width="6" height={G - 148} fill={p.wallShade} opacity="0.6" />
      <rect x={BODY.x} y={G - 8} width={BODY.r - BODY.x} height="8" fill={p.wallShade} />
      <path
        d={`M${BODY.x - 4} 164Q${BODY.x - 4} ${CAP} 60 ${CAP}H${BODY.r + 2}V148H60Q${BODY.x + 2} 148 ${BODY.x + 2} 164Z`}
        fill={p.cap}
      />
      <path
        d={`M${BODY.x - 2} 163Q${BODY.x - 2} ${CAP + 2} 60 ${CAP + 2}H${BODY.r + 1}`}
        stroke={p.capLight}
        strokeWidth="0.9"
        fill="none"
        opacity={worn ? 0.25 : 0.8}
      />
      {[156, 160, 164].map((ly) => (
        <path
          key={ly}
          d={`M54 ${ly}H90M180 ${ly}H204`}
          stroke={p.cap}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray={worn ? "10 3 14 6" : undefined}
        />
      ))}
      <text
        x="135"
        y="165"
        textAnchor="middle"
        fontSize="14"
        fontStyle="italic"
        fontWeight="800"
        letterSpacing="0.4"
        fontFamily={SERIF}
        fill={p.letter}
        opacity={worn ? 0.7 : 1}
      >
        {worn ? (
          <>
            Trail<tspan fillOpacity="0.14">w</tspan>ays
          </>
        ) : (
          "Trailways"
        )}
      </text>
      <path
        d={`M${BODY.x - 3} ${BROW}H${BODY.r + 2}L${BODY.r} ${BROW + 5}H${BODY.x - 1}Z`}
        fill={p.slab}
      />
      <path d={`M${BODY.x - 1} ${BROW + 5}H${BODY.r}`} stroke={p.capDark} strokeWidth="1.4" />
      <path
        d={`M${BODY.x - 2} ${BROW + 0.6}H${BODY.r + 1}`}
        stroke="white"
        strokeWidth="0.6"
        opacity={worn ? 0.2 : 0.6}
      />

      <rect x="47" y="184" width="10" height="44" rx="0.8" fill={p.block} />
      <path
        d={`M52 184v44${Array.from({ length: 7 }, (_, i) => `M47 ${r2(190.3 + i * 6.3)}h10`).join("")}`}
        stroke={p.blockLine}
        strokeWidth="0.7"
      />
      <Sash
        x={WAIT.x}
        y={WAIT.y}
        w={WAIT.w}
        h={WAIT.h}
        frame={p.capDark}
        state={glass}
        muntins="vertical"
      >
        {!worn && <WaitingRoom />}
      </Sash>
      <rect
        x={WAIT.x - 4}
        y={WAIT.y + WAIT.h + 3}
        width={WAIT.w + 8}
        height="3"
        rx="0.8"
        fill={p.wallShade}
      />

      <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={G - DOOR.y} rx="1" fill={p.capDark} />
      {[DOOR.x + 2, DOOR.x + DOOR.w / 2 + 0.6].map((dx) => (
        <g key={dx}>
          <rect
            x={dx}
            y={DOOR.y + 2}
            width={DOOR.w / 2 - 2.6}
            height={G - DOOR.y - 2}
            fill={p.door}
          />
          <rect
            x={dx + 1.4}
            y={DOOR.y + 5}
            width={DOOR.w / 2 - 5.4}
            height="32"
            rx="0.6"
            fill={worn ? DIM : "#d3e8e3"}
          />
        </g>
      ))}
      <path
        d={`M${DOOR.x + 9} 222h3.4M${DOOR.x + 13.6} 222h3.4`}
        stroke={worn ? GRAY : CHROME}
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      <Sash
        x={DRIVERS.x}
        y={DRIVERS.y}
        w={DRIVERS.w}
        h={DRIVERS.h}
        frame={p.capDark}
        state={glass}
        muntins="none"
      />
      <Sash
        x={WASH.x}
        y={WASH.y}
        w={WASH.w}
        h={WASH.h}
        frame={p.capDark}
        state={glass}
        muntins="none"
        clear="#e6efee"
      />
      <text
        x={DRIVERS.x + DRIVERS.w / 2}
        y={DRIVERS.y + DRIVERS.h + 6.6}
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.5"
        fontFamily={SANS}
        fill={p.capDark}
        opacity={worn ? 0.5 : 0.95}
      >
        DRIVERS
      </text>
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx="1" fill={p.letterDark} />
      <rect
        x={BOARD.x + 1.6}
        y={BOARD.y + 1.6}
        width={BOARD.w - 3.2}
        height={BOARD.h - 3.2}
        rx="0.6"
        fill={p.wall}
      />
      <text
        x={BOARD.x + BOARD.w / 2}
        y={BOARD.y + 5.6}
        textAnchor="middle"
        fontSize="3"
        fontWeight="800"
        letterSpacing="0.3"
        fontFamily={SANS}
        fill={p.letterDark}
        opacity={worn ? 0.55 : 1}
      >
        SCHEDULE
      </text>
      <path
        d={`M${BOARD.x + 4} ${BOARD.y + 8.4}h18M${BOARD.x + 26} ${BOARD.y + 8.4}h8M${BOARD.x + 4} ${BOARD.y + 11}h16M${BOARD.x + 26} ${BOARD.y + 11}h8`}
        stroke={p.capDark}
        strokeWidth="0.7"
        opacity={worn ? 0.35 : 0.8}
      />

      {worn && (
        <>
          <path
            d="M80 148l-3 8 4 5-2 6M196 150l3 7-2 5M46 196l4 6-2 8"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          <path d="M150 150h10l-1 5h-10z" fill={HOLE} opacity="0.45" />
          <path d="M108 232h14v4h-14zM186 230h10v6h-10z" fill="#c4b49a" />
          <path d="M120 140h12v4h-12z" fill="#8a8a82" opacity="0.7" />
          <path
            d={`M${BOARD.x + 20} ${BOARD.y + 2}l8 1-1 9-8 1z`}
            fill="#d9cfbd"
            transform={`rotate(14 ${BOARD.x + 24} ${BOARD.y + 2})`}
          />
          <path d="M51 196h2v2h-2zM48 210h3v3h-3z" fill={HOLE} opacity="0.7" />
          <CrackedPane x={WASH.x} y={WASH.y} w={WASH.w} h={WASH.h} />
          <Grime
            streaks="M70 176v8M120 176v8M168 180v40M204 176v44M58 228v6"
            flecks={[
              [90, 230],
              [200, 152],
            ]}
          />
          <ChippedPaint
            spots={[
              [64, 168, 0.7],
              [182, 166, 0.6],
              [140, 230, 0.5],
            ]}
          />
        </>
      )}
    </g>
  );
}

/** The boards, the CLOSED card and the padlock on the shut-down storefront. */
function Shutters() {
  return (
    <g>
      <Boards x={WAIT.x} y={WAIT.y} w={WAIT.w / 2 - 2} h={WAIT.h} />
      <Boards x={WAIT.x + WAIT.w / 2 + 2} y={WAIT.y} w={WAIT.w / 2 - 2} h={WAIT.h} />
      <path
        d={`M${DOOR.x + 2} ${DOOR.y + 12}L${DOOR.x + DOOR.w - 2} ${DOOR.y + 36}M${DOOR.x + DOOR.w - 2} ${DOOR.y + 12}L${DOOR.x + 2} ${DOOR.y + 36}`}
        stroke="#a99c86"
        strokeWidth="2.6"
      />
      <g transform={`rotate(-5 ${DOOR.x + 13} ${DOOR.y + 44})`}>
        <rect x={DOOR.x + 2} y={DOOR.y + 40} width="22" height="8" rx="1" fill={CREAM_SHADE} />
        <text
          x={DOOR.x + 13}
          y={DOOR.y + 45.8}
          textAnchor="middle"
          fontSize="4.4"
          fontWeight="800"
          letterSpacing="0.3"
          fill={MESA_DARK}
          fontFamily={SANS}
        >
          CLOSED
        </text>
      </g>
      <path d={`M${DOOR.x + 12} 220h4v4h-4z`} fill={GRAY} />
      <path
        d={`M${DOOR.x + 12.6} 220v-1.6a1.4 1.4 0 0 1 2.8 0V220`}
        stroke={GRAY}
        strokeWidth="0.7"
        fill="none"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Pylon fin and BUS disc
 * -------------------------------------------------------------------------------------------*/

/** The Googie fin at the corner, TRAILWAYS running up it, carrying the round BUS sign. */
function Fin({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M14 236V112L40 100V236Z" fill={p.cap} />
      <path d="M40 100V236" stroke={p.capDark} strokeWidth="1.6" />
      <path d="M16.4 114V234" stroke={p.capLight} strokeWidth="0.8" opacity={worn ? 0.25 : 0.7} />
      <text
        transform="translate(29.6 178) rotate(-90)"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        letterSpacing="1.4"
        fontFamily={SANS}
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        opacity={worn ? 0.7 : 1}
      >
        {worn ? (
          <>
            TRAILWA<tspan fillOpacity="0.15">Y</tspan>S
          </>
        ) : (
          "TRAILWAYS"
        )}
      </text>
      {worn && (
        <path
          d="M22 130v20M34 196v24M18 210v10"
          stroke="#8a5a3a"
          strokeWidth="1.6"
          opacity="0.45"
        />
      )}
    </g>
  );
}

/** The round BUS disc atop the fin, ringed with chaser bulbs, with a Googie star above. */
function BusDisc({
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
  const { x, y, r } = DISC;
  return (
    <g>
      <path
        d={`M${x - 3} ${y + r - 1}L${x - 4} 106M${x + 3} ${y + r - 1}L${x + 4} 104`}
        stroke={p.postDark}
        strokeWidth="1.6"
      />
      <g transform={worn ? `rotate(18 ${x} ${y + r})` : undefined}>
        {lit && glow && <GlowSpot cx={x} cy={y} r={40} glow={glow} />}
        <circle cx={x} cy={y} r={r} fill={p.ring} />
        <circle cx={x} cy={y} r={r - 2.4} fill={p.disc} />
        <circle
          cx={x}
          cy={y}
          r={r - 4.4}
          fill="none"
          stroke={p.letterDark}
          strokeWidth="0.6"
          opacity="0.6"
        />
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i / 14) * Math.PI * 2;
          const gone = worn && i % 4 === 1;
          return (
            <circle
              key={i}
              cx={r2(x + Math.cos(a) * (r - 1.2))}
              cy={r2(y + Math.sin(a) * (r - 1.2))}
              r={gone ? 0.5 : 0.9}
              fill={lit ? GLOW_SOFT : gone ? HOLE : DIM}
            />
          );
        })}
        {lit ? (
          <NeonWord
            x={x}
            y={y + 4.2}
            text="BUS"
            size={12.6}
            spacing={0.6}
            lit
            neon={neon}
            tube={NEON_TURQUOISE.tube}
            core={NEON_TURQUOISE.core}
            font={SANS}
          />
        ) : worn ? (
          <DeadNeon x={x + 0.3} y={y + 4.2} text="BUS" size={12.6} ghost={1} spacing={0.6} />
        ) : (
          <NeonWord
            x={x}
            y={y + 4.2}
            text="BUS"
            size={12.6}
            spacing={0.6}
            lit={false}
            font={SANS}
          />
        )}
      </g>
      <NeonStar
        x={x + (worn ? 6 : 0)}
        y={y - r - 12}
        r={7}
        lit={lit}
        neon={neon}
        tube={NEON_TURQUOISE.tube}
        core={NEON_TURQUOISE.core}
        broken={worn}
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Boarding canopy
 * -------------------------------------------------------------------------------------------*/

function Canopy({ p, worn }: { p: Paint; worn?: boolean }) {
  const end = 318;
  const posts = worn ? [254] : [254, 302];
  return (
    <g>
      {posts.map((px) => (
        <g key={px}>
          <path
            d={`M${px - 1.4} ${G}L${px - 5} ${slabTop(px) + 6}H${px - 2}L${px + 0.6} ${G}Z`}
            fill={p.post}
          />
          <path
            d={`M${px + 1.4} ${G}L${px + 5} ${slabTop(px) + 6}H${px + 2}L${px - 0.6} ${G}Z`}
            fill={p.postDark}
          />
        </g>
      ))}
      {worn && (
        <g>
          <path d="M300 236l4 -24" stroke={p.postDark} strokeWidth="2.6" />
          <path d="M296 236l-14 -4" stroke={p.post} strokeWidth="2.6" />
        </g>
      )}
      <g transform={worn ? `rotate(3.4 ${BODY.r} ${slabTop(BODY.r)})` : undefined}>
        <path
          d={`M${BODY.r} ${slabTop(BODY.r)}L${end} ${slabTop(end)}V${slabTop(end) + 5}L${BODY.r} ${slabTop(BODY.r) + 5}Z`}
          fill={p.slab}
        />
        <path
          d={`M${BODY.r} ${slabTop(BODY.r) + 5}L${end} ${slabTop(end) + 5}V${slabTop(end) + 9}L${BODY.r} ${slabTop(BODY.r) + 9}Z`}
          fill={p.cap}
        />
        <path
          d={`M${BODY.r} ${slabTop(BODY.r) + 9}L${end} ${slabTop(end) + 9}`}
          stroke={p.capDark}
          strokeWidth="0.9"
        />
        <path
          d={`M${BODY.r} ${slabTop(BODY.r) + 0.6}L${end} ${slabTop(end) + 0.6}`}
          stroke="white"
          strokeWidth="0.6"
          opacity={worn ? 0.2 : 0.6}
        />
        {worn && (
          <>
            <path d="M286 160h12l-1 8h-11z" fill="#8a5a3a" opacity="0.45" />
            <path d="M238 161l-3 7M270 158l2 8" stroke={HOLE} strokeWidth="0.8" opacity="0.6" />
          </>
        )}
      </g>
    </g>
  );
}

/** One enameled platform lamp hung under the canopy at `x`. */
function PlatformLamp({ x, lit, glow }: { x: number; lit?: boolean; glow?: string }) {
  const y = r2(slabTop(x) + 9);
  return (
    <g>
      {lit && glow && <GlowSpot cx={x} cy={y + 14} r={24} glow={glow} />}
      {lit && (
        <path
          d={`M${x - 4} ${y + 6}L${x - 13} ${G}H${x + 13}L${x + 4} ${y + 6}Z`}
          fill={GLOW_SOFT}
          opacity="0.16"
        />
      )}
      <path d={`M${x} ${y}v3`} stroke={FRESH.capDark} strokeWidth="0.8" />
      <path d={`M${x - 4.6} ${y + 6}h9.2l-2.4 -3h-4.4z`} fill={lit ? DESERT_TURQUOISE : GRAY} />
      <ellipse cx={x} cy={y + 6.4} rx="2.2" ry="1" fill={lit ? GLOW_SOFT : DIM} />
      {lit && <ellipse cx={x} cy={y + 6.6} rx="1.2" ry="0.5" fill={GLOW_DEEP} />}
    </g>
  );
}

function DeadPlatformLamps() {
  return (
    <g transform={`rotate(3.4 ${BODY.r} ${slabTop(BODY.r)})`}>
      <PlatformLamp x={PLATFORM_LAMPS[0]} />
      <path
        d={`M${PLATFORM_LAMPS[1]} ${r2(slabTop(PLATFORM_LAMPS[1]) + 9)}q2 6 -1 12`}
        stroke={FRESH.capDark}
        strokeWidth="0.6"
        fill="none"
      />
      <g transform={`rotate(32 ${PLATFORM_LAMPS[1] - 1} ${r2(slabTop(PLATFORM_LAMPS[1]) + 21)})`}>
        <path
          d={`M${PLATFORM_LAMPS[1] - 5.6} ${r2(slabTop(PLATFORM_LAMPS[1]) + 24)}h9.2l-2.4 -3h-4.4z`}
          fill={GRAY}
        />
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function Pavement({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M8 236H206L204 246H6Z" fill={p.walk} />
      <path d="M8 236H206" stroke={p.walkLine} strokeWidth="1.4" />
      <path
        d="M48 236l-1 10M96 236l-1 10M144 236l-0.6 10M190 236l0 10"
        stroke={p.walkLine}
        strokeWidth="0.6"
      />
      <path d="M206 236H314Q314 252 296 263H204Z" fill={worn ? "#a49c90" : ASPHALT} />
      <rect x="206" y="231" width="112" height="5" fill={p.curb} />
      <path d="M206 231h112" stroke="white" strokeWidth="0.6" opacity={worn ? 0.2 : 0.5} />
      <path
        d="M206 236H318"
        stroke={worn ? "#c9b98a" : CABIN_YELLOW}
        strokeWidth="1.2"
        strokeDasharray={worn ? "14 8 6 12" : undefined}
        opacity={worn ? 0.5 : 0.95}
      />
      {!worn && (
        <path d="M212 260l3 -22M304 258l3 -20" stroke="#ece4d4" strokeWidth="0.8" opacity="0.7" />
      )}
      {worn && (
        <>
          <path
            d="M226 244l6 4 3-1 4 6M262 240l-3 7 5 5M296 246l6 2 2 8M30 238l4 5M150 239l-3 6"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.7"
          />
          <OilStain x={262} y={250} rx={22} ry={4} />
          <path d="M240 233h10v3h-10z" fill={HOLE} opacity="0.55" />
        </>
      )}
    </g>
  );
}

function WornGrounds({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SandDrift x1={8} x2={70} y={246} h={7} />
      <SandDrift x1={150} x2={204} y={246} h={5} />
      <SandDrift x1={238} x2={300} y={262} h={6} />
      <Tumbleweed x={226} y={252} s={0.9} />
      <Tumbleweed x={96} y={248} s={0.7} />
      <Tumbleweed x={306} y={268} s={0.8} />
      <DesertGrass x={58} y={252} s={0.8} />
      <DesertGrass x={176} y={248} s={0.6} flip />
      <DesertGrass x={278} y={248} s={0.7} />
      <DesertGrass x={210} y={240} s={0.6} flip />
      <Sagebrush x={28} y={268} s={0.7} dry />
      <Sagebrush x={136} y={266} s={0.6} dry flip />
      <PricklyPear x={8} y={256} s={0.7} dry />
      <g transform="translate(120 246) rotate(-8)">
        <rect x="-12" y="-5" width="24" height="2.4" rx="0.8" fill="#a3957e" />
        <path d="M-10 -2.6v3M10 -2.6v3" stroke="#8f826c" strokeWidth="1.2" />
      </g>
      <path d="M78 258l8-2 3 3-9 2zM196 262l7-1 1 2-7 1z" fill={GRAY_LIGHT} />
    </g>
  );
}

/** A pair of 1950s hard-shell suitcases waiting at the door. */
function Luggage({ x }: { x: number }) {
  return (
    <g>
      <ellipse cx={x + 5} cy="236.6" rx="10" ry="1.4" fill={SHADOW} />
      <rect x={x} y="226" width="9" height="10" rx="1.2" fill={DUSK_PINK} />
      <rect x={x + 7} y="229" width="8" height="7" rx="1.2" fill={DESERT_TURQUOISE} />
      <path
        d={`M${x + 3} 226v-1.6h3V226M${x + 9.6} 229v-1.4h2.8V229`}
        stroke={BROWN}
        strokeWidth="0.7"
        fill="none"
      />
      <path
        d={`M${x} 231h9M${x + 7} 232.4h8`}
        stroke={CREAM_LIGHT}
        strokeWidth="0.6"
        opacity="0.7"
      />
    </g>
  );
}

function FreshGrounds() {
  return (
    <g>
      <CactusPot x={60} y={236} />
      <CactusPot x={124} y={236} s={0.9} />
      <Luggage x={172} />
      <PricklyPear x={10} y={258} s={0.8} bloom />
      <Sagebrush x={34} y={266} s={0.7} />
      <Sagebrush x={150} y={264} s={0.6} flip />
      <DesertGrass x={190} y={262} s={0.7} green />
    </g>
  );
}

/** The bus-wash bay at the end of the platform: standpipe, hose reel, bucket and brush. */
function WashBay() {
  return (
    <g>
      <WaterPipe d="M314 236V200h-6" valve={[314, 214]} />
      <circle cx="308" cy="204" r="5" fill={DESERT_TURQUOISE_DARK} />
      <circle cx="308" cy="204" r="3.4" fill="none" stroke="#5e9c8e" strokeWidth="1.6" />
      <circle cx="308" cy="204" r="1" fill={BRASS} />
      <path d="M308 209q-4 14 2 24t-8 18" stroke="#5e9c8e" strokeWidth="1.3" fill="none" />
      <ellipse cx="300" cy="262" rx="16" ry="2.6" fill="#a6e2e8" opacity="0.55" />
      <g>
        <path d="M306 266l-1 -7h8l-1 7z" fill="#9aa0a2" />
        <path d="M305 259h8" stroke="#7d8386" strokeWidth="0.8" />
        <path d="M306 260q3 -4 6 0" stroke="#7d8386" strokeWidth="0.5" fill="none" />
        <path d="M312 258l5 -10" stroke={WOOD_DARK} strokeWidth="1" />
        <rect
          x="315"
          y="245"
          width="5"
          height="3"
          rx="0.6"
          fill={CABIN_YELLOW}
          transform="rotate(-64 317 246)"
        />
      </g>
    </g>
  );
}

/**
 * Building 22: the Trailways bus station, a streamline stucco depot with a rounded turquoise
 * cap, speed lines and the script Trailways name, a glass-block corner, a ticket and waiting
 * room behind the plate window, the drivers' dressing room, and a cantilevered boarding canopy
 * on V-posts over the bus bay. A Googie fin at the corner carries the round BUS sign.
 * Run-down, it is boarded and padlocked, the canopy sags on one post, the cooler has slipped
 * and the BUS disc hangs crooked and dark; restored, the BUS disc glows turquoise, the platform
 * lamps are lit and a red-and-cream Trailways coach is pulled in under the canopy.
 */
export function TrailwaysBusStation({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <DesertBuildingSvg name="Trailways Bus Station" ids={ids} svg={svg}>
      <Pavement p={WORN} worn />
      <g {...layer(8)}>
        <Pavement p={FRESH} />
      </g>
      <g {...until(5)}>
        <Canopy p={WORN} worn />
        <Cooler p={WORN} worn />
      </g>
      <Station p={WORN} worn />
      <Fin p={WORN} worn />
      <g {...until(5)}>
        <BusDisc p={WORN} worn />
      </g>
      <g {...until(1)}>
        <Shutters />
      </g>
      <g {...until(2)}>
        <Boards x={DRIVERS.x} y={DRIVERS.y} w={DRIVERS.w} h={DRIVERS.h} />
      </g>
      <g {...until(5)}>
        <DeadPlatformLamps />
      </g>

      <g {...overlay(5)}>
        <Canopy p={FRESH} />
        <Cooler p={FRESH} />
        <Station p={FRESH} />
        <Fin p={FRESH} />
        <g {...until(8)}>
          <BusDisc p={FRESH} />
          {PLATFORM_LAMPS.map((x) => (
            <PlatformLamp key={x} x={x} />
          ))}
        </g>
        <path d="M252 177v-8" stroke={FRESH.capDark} strokeWidth="0.8" />
        <SpeakerHorn x={258} y={180} s={0.6} />
        <path
          d={`M${BODY.r} 186h40`}
          stroke={DESERT_TURQUOISE_DARK}
          strokeWidth="0.6"
          opacity="0.7"
        />
      </g>
      <g {...overlay(1)}>
        <GlowSpot cx={WAIT.x + WAIT.w / 2} cy={WAIT.y + 18} r={46} glow={glow} />
        <Sash
          x={WAIT.x}
          y={WAIT.y}
          w={WAIT.w}
          h={WAIT.h}
          frame={DESERT_TURQUOISE_DARK}
          state="clean"
          muntins="vertical"
        >
          <WaitingRoom lit />
          <rect
            x={WAIT.x}
            y={WAIT.y}
            width={WAIT.w}
            height={WAIT.h}
            fill={GLOW_SOFT}
            opacity="0.26"
          />
          <Pendant x={WAIT.x + 24} y={WAIT.y} len={2} lit />
          <Pendant x={WAIT.x + 63} y={WAIT.y} len={2} lit />
        </Sash>
        {[DOOR.x + 3.4, DOOR.x + DOOR.w / 2 + 2].map((dx) => (
          <rect
            key={dx}
            x={dx}
            y={DOOR.y + 5}
            width={DOOR.w / 2 - 5.4}
            height="32"
            rx="0.6"
            fill={GLOW_SOFT}
            opacity="0.85"
          />
        ))}
        <path
          d={`M${BODY.x + 8} ${BROW + 5.4}H${BODY.r - 6}`}
          stroke={GLOW}
          strokeWidth="1.6"
          opacity="0.5"
        />
      </g>
      <g {...overlay(3)}>
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill="#e6efee" />
        <rect
          x={WASH.x}
          y={WASH.y}
          width={WASH.w}
          height={WASH.h}
          fill={GLOW_SOFT}
          opacity="0.55"
        />
        <path
          d={`M${WASH.x + 1.4} ${WASH.y + 7}h6.2`}
          stroke={DESERT_TURQUOISE_LIGHT}
          strokeWidth="1.2"
        />
        <path
          d={`M${WASH.x + 4.6} ${WASH.y + 7}v-3c0-1.2 1.6-1.2 1.6 0`}
          stroke={CHROME}
          strokeWidth="0.7"
          fill="none"
        />
        <rect x="202" y="128" width="3" height="12" fill="#7d7a74" />
        <path d="M201 128h5l-0.6-2h-3.8z" fill="#7d7a74" />
        <WaterPipe d="M208 236v-32h-4" valve={[208, 220]} />
      </g>
      <g {...overlay(4)}>
        <WashBay />
      </g>
      <g {...overlay(2)}>
        <GlowSpot cx={DRIVERS.x + DRIVERS.w / 2} cy={DRIVERS.y + 8} r={20} glow={glow} />
        <Sash
          x={DRIVERS.x}
          y={DRIVERS.y}
          w={DRIVERS.w}
          h={DRIVERS.h}
          frame={DESERT_TURQUOISE_DARK}
          state="clean"
          muntins="none"
        >
          <DressingRoom />
          <rect
            x={DRIVERS.x}
            y={DRIVERS.y}
            width={DRIVERS.w}
            height={DRIVERS.h}
            fill={GLOW_SOFT}
            opacity="0.25"
          />
        </Sash>
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={WAIT.x + 59.6} y={WAIT.y + 10.6} r={2.2} />
        <SoundWaves x={WAIT.x + 57} y={WAIT.y + 10.6} dir={-1} s={0.28} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={274} y={180} s={0.45} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={WAIT.x + 27} y={WAIT.y + 1.6} r={2.4} />
        <path
          d={`M${DOOR.x + DOOR.w + 3} ${G - 8}v-20`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={DOOR.x + DOOR.w + 3} y={206} />
      </g>

      <WornGrounds clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path
          d={`M${BODY.r + 4} ${slabTop(BODY.r) + 10}V184`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <AlarmBell x={BODY.r + 4} y={190} s={0.48} />
        <BusDisc p={FRESH} lit neon={neon} glow={glow} />
        {PLATFORM_LAMPS.map((x) => (
          <PlatformLamp key={x} x={x} lit glow={glow} />
        ))}
        <TrailwaysCoach x={258} y={256} s={0.86} lit />
        <FreshGrounds />
      </g>
    </DesertBuildingSvg>
  );
}
