import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { CrackedPane, MissingShingles, Overgrowth, ScrubTuft } from "./cedar-hollow-kit";
import { LampPost } from "./kit";
import {
  AQUA,
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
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
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
import {
  BRICK_RED,
  BRICK_RED_DARK,
  BRICK_RED_LIGHT,
  NAVY,
  NAVY_DARK,
  NAVY_LIGHT,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import { PrairieTuft, SANS, SERIF } from "./riverton-kit";

const FRESH = {
  brick: BRICK_RED,
  brickDark: BRICK_RED_DARK,
  brickLight: BRICK_RED_LIGHT,
  mortar: "#e3c3ad",
  roof: "#4d5a5c",
  roofLine: "#3b4648",
  roofLight: "#6f7c7e",
  trim: STEAMBOAT,
  trimShade: STEAMBOAT_SHADE,
  sash: NAVY,
  door: NAVY,
  doorDark: NAVY_DARK,
  freight: WOOD_DARK,
  freightLine: WOOD,
  platform: "#c58f78",
  platformLine: "#a8725e",
  iron: "#4a4d52",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CART = "#4f7d6a";

const EAVE = 152;
const WAIT_WINDOWS = [34, 56, 78] as const;
const WAIT_Y = 166;
const WAIT_W = 14;
const WAIT_H = 34;
const BAY = { x: 136, w: 52 };
const TICKET = { x: 150, y: 172, w: 20, h: 24 };
const BRACES: [x: number, dir: 1 | -1][] = [
  [28, -1],
  [100, -1],
  [196, 1],
  [290, 1],
];
const EAVE_LIGHTS = [64, 128, 232, 270] as const;
const SIGN_LAMPS = [96, 124, 196, 224] as const;
const SIGN_BULBS = Array.from({ length: 22 }, (_, i) => r2(86 + i * 7.05));

/* ---------------------------------------------------------------------------------------------
 * Body
 * -------------------------------------------------------------------------------------------*/

/** Oak benches, a wall clock and the timetable through a waiting-room window at `x`. */
function WaitingInterior({ x, lit, board }: { x: number; lit?: boolean; board?: boolean }) {
  const y = WAIT_Y;
  return (
    <g>
      <rect x={x} y={y} width={WAIT_W} height={WAIT_H} fill={lit ? "#f1e4c4" : "#d6cbb4"} />
      <rect
        x={x}
        y={y + 20}
        width={WAIT_W}
        height={WAIT_H - 20}
        fill={lit ? "#b88a5c" : "#9a8b78"}
      />
      <path d={`M${x} ${y + 20}h${WAIT_W}`} stroke={lit ? WOOD_DARK : GRAY} strokeWidth="0.8" />
      {board ? (
        <g>
          <rect x={x + 2} y={y + 4} width="10" height="12" rx="0.6" fill="#33403a" />
          <path
            d={`M${x + 3.4} ${y + 7}h7M${x + 3.4} ${y + 9.4}h5M${x + 3.4} ${y + 11.8}h7M${x + 3.4} ${y + 14.2}h4`}
            stroke={CREAM_LIGHT}
            strokeWidth="0.5"
          />
        </g>
      ) : (
        <g>
          <circle
            cx={x + 7}
            cy={y + 9}
            r="3.6"
            fill={lit ? STEAMBOAT : "#bdb5a6"}
            stroke={WOOD_DARK}
            strokeWidth="0.8"
          />
          <path d={`M${x + 7} ${y + 7}v2l1.4 1`} stroke={BROWN} strokeWidth="0.5" fill="none" />
        </g>
      )}
      <rect x={x} y={y + 24} width={WAIT_W} height="2" fill={lit ? WOOD : "#8d7c66"} />
      <path
        d={`M${x + 2} ${y + 26}v6M${x + 12} ${y + 26}v6`}
        stroke={lit ? WOOD_DARK : "#6f6458"}
        strokeWidth="0.8"
      />
      <rect x={x} y={y + 19} width={WAIT_W} height="1.6" fill={lit ? WOOD : "#8d7c66"} />
    </g>
  );
}

/** The long brick depot: waiting room, the agent's bay, freight room and washroom. */
function DepotBody({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="26" y={EAVE} width="266" height={236 - EAVE} fill={p.brick} />
      <BrickCourses x={26} y={EAVE} w={266} h={236 - EAVE} color={p.mortar} />
      <rect x="26" y="226" width="266" height="10" fill={p.brickDark} opacity="0.4" />
      <path d="M26 224h266" stroke={p.trimShade} strokeWidth="1.6" />
      <rect x="26" y={EAVE} width="266" height="6" fill={p.brickDark} opacity="0.35" />
      {WAIT_WINDOWS.map((x) => (
        <g key={x}>
          <rect x={x - 3} y={WAIT_Y - 6} width={WAIT_W + 6} height="3" fill={p.trim} />
          <Sash
            x={x}
            y={WAIT_Y}
            w={WAIT_W}
            h={WAIT_H}
            frame={p.sash}
            state={worn ? "grime" : "clean"}
            muntins="horizontal"
          >
            {!worn && <WaitingInterior x={x} board={x === 56} />}
          </Sash>
          <rect x={x - 3} y={WAIT_Y + WAIT_H + 3} width={WAIT_W + 6} height="2.6" fill={p.trim} />
        </g>
      ))}
      <rect x="101" y="158" width="26" height="6" rx="0.6" fill={p.sash} />
      <text
        x="114"
        y="162.4"
        textAnchor="middle"
        fontSize="3"
        fontWeight="800"
        letterSpacing="0.2"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.5 : 1}
        fontFamily={SANS}
      >
        WAITING
      </text>
      <rect x="103" y="166" width="22" height="70" rx="1" fill={p.trim} />
      <rect x="105" y="168" width="18" height="5" fill={worn ? DIM : "#d3e8e3"} />
      <rect x="105" y="174" width="18" height="62" fill={p.door} />
      <rect x="107.4" y="176.4" width="13.2" height="20" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <rect
        x="107.4"
        y="202"
        width="13.2"
        height="20"
        rx="0.6"
        fill="none"
        stroke={p.doorDark}
        strokeWidth="0.8"
      />
      <circle cx="120.4" cy="200" r="1" fill={worn ? GRAY : BRASS} />

      {[BAY.x, BAY.x + BAY.w - 10].map((fx) => (
        <g key={fx}>
          <rect x={fx} y="158" width="10" height="66" fill={p.brickDark} />
          <BrickCourses x={fx} y={158} w={10} h={66} color={p.mortar} opacity={0.4} />
        </g>
      ))}
      <path d={`M${BAY.x - 1} 224h${BAY.w + 2}`} stroke={p.trimShade} strokeWidth="2" />
      <path d={`M${BAY.x - 2} 158h${BAY.w + 4}l-2 3h-${BAY.w}z`} fill={p.trim} />
      <Sash
        x={138.6}
        y={TICKET.y}
        w={5.6}
        h={TICKET.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="none"
      />
      <Sash
        x={179.8}
        y={TICKET.y}
        w={5.6}
        h={TICKET.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="none"
      />
      <rect x="148" y="162" width="24" height="6.4" rx="0.8" fill={p.sash} />
      <text
        x="160"
        y="166.8"
        textAnchor="middle"
        fontSize="4.2"
        fontWeight="800"
        letterSpacing="0.4"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.5 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            RIVER<tspan fillOpacity="0.15">T</tspan>ON
          </>
        ) : (
          "RIVERTON"
        )}
      </text>
      <Sash
        x={TICKET.x}
        y={TICKET.y}
        w={TICKET.w}
        h={TICKET.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="none"
      />
      <path
        d={Array.from(
          { length: 5 },
          (_, i) => `M${TICKET.x + 3 + i * 3.5} ${TICKET.y + 8}v${TICKET.h - 8}`,
        ).join("")}
        stroke={worn ? GRAY : BRASS}
        strokeWidth="0.5"
      />
      <path
        d={`M${TICKET.x} ${TICKET.y + 8}h${TICKET.w}`}
        stroke={worn ? GRAY : BRASS}
        strokeWidth="0.8"
      />
      <rect
        x={TICKET.x - 4}
        y={TICKET.y + TICKET.h + 3}
        width={TICKET.w + 8}
        height="3"
        rx="0.6"
        fill={p.trim}
      />
      <rect
        x={TICKET.x - 2}
        y={TICKET.y + TICKET.h + 6}
        width={TICKET.w + 4}
        height="2"
        fill={WOOD}
      />

      <rect x="204" y="166" width="62" height="2" fill={p.trim} />
      <text
        x="235"
        y="164"
        textAnchor="middle"
        fontSize="4.6"
        fontWeight="800"
        letterSpacing="0.8"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.45 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            FRE<tspan fillOpacity="0.15">I</tspan>GHT · EXPRESS
          </>
        ) : (
          "FREIGHT · EXPRESS"
        )}
      </text>
      <rect x="206" y="170" width="58" height="56" fill={p.freight} />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M${210 + i * 6.4} 171v54`).join("")}
        stroke={p.freightLine}
        strokeWidth="1"
      />
      <path
        d="M206 170l29 28 29-28M206 226l29-28 29 28"
        stroke={p.freightLine}
        strokeWidth="1.4"
        fill="none"
      />
      <path d="M202 170h66" stroke={p.iron} strokeWidth="1.6" />
      {[214, 256].map((wx) => (
        <circle key={wx} cx={wx} cy="170" r="1.4" fill={p.iron} />
      ))}
      <rect x="252" y="196" width="4" height="6" rx="0.8" fill={p.iron} />

      <rect x="278" y="174" width="9" height="11" fill={p.trim} />
      <Sash
        x={279.4}
        y={175.4}
        w={6.2}
        h={8.2}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="none"
        clear="#e6efee"
      />
      <rect x="276" y="190" width="14" height="46" rx="0.8" fill={p.trim} />
      <rect x="278" y="192" width="10" height="44" fill={p.door} />
      <circle cx="286" cy="214" r="0.8" fill={worn ? GRAY : BRASS} />

      {worn && (
        <>
          <Boards x={WAIT_WINDOWS[0]} y={WAIT_Y} w={WAIT_W} h={WAIT_H} />
          <Boards x={WAIT_WINDOWS[2]} y={WAIT_Y} w={WAIT_W} h={WAIT_H} />
          <CrackedPane x={WAIT_WINDOWS[1]} y={WAIT_Y} w={WAIT_W} h={WAIT_H} />
          <Boards x={105} y={178} w={18} h={44} />
          <Boards x={TICKET.x} y={TICKET.y} w={TICKET.w} h={TICKET.h} />
          <CrackedPane x={279.4} y={175.4} w={6.2} h={8.2} />
          <Boards x={278} y={198} w={10} h={24} />
          <path d="M235 198l20 28" stroke={HOLE} strokeWidth="1.4" opacity="0.5" />
          <path d="M222 216h10l-2 10h-8z" fill={HOLE} opacity="0.55" />
          <path
            d="M70 214h8v4h-8zM194 186h6v4h-6zM30 180h6v4h-6zM270 210h4v4h-4z"
            fill={HOLE}
            opacity="0.5"
          />
          <Grime
            streaks="M32 158v62M98 158v62M132 158v40M198 158v66M290 158v62"
            flecks={[[96, 214]]}
          />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Roof
 * -------------------------------------------------------------------------------------------*/

/** The clock face in the dormer gable, glowing when `lit`. */
function ClockFace({ p, worn, lit }: { p: Paint; worn?: boolean; lit?: boolean }) {
  return (
    <g>
      <circle cx="160" cy="116" r="10" fill={p.trim} />
      <circle cx="160" cy="116" r="8.4" fill={lit ? GLOW_SOFT : worn ? "#bdb5a6" : CREAM_LIGHT} />
      {Array.from({ length: 12 }, (_, h) => {
        const a = (h / 12) * Math.PI * 2;
        return (
          <circle
            key={h}
            cx={r2(160 + Math.sin(a) * 6.6)}
            cy={r2(116 - Math.cos(a) * 6.6)}
            r={h % 3 ? 0.35 : 0.7}
            fill={BROWN}
          />
        );
      })}
      <path
        d={worn ? "M160 116l-3 2M160 116l1 4" : "M160 111v5l3.6 2"}
        stroke={BROWN}
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="160" cy="116" r="0.8" fill={BROWN} />
      {worn && <path d="M154 110l4 5-1 5 4 3" stroke={HOLE} strokeWidth="0.5" fill="none" />}
    </g>
  );
}

/** The UNION DEPOT board on the roof face, trimmed white on navy. */
function DepotSign({ p, worn, lit }: { p: Paint; worn?: boolean; lit?: boolean }) {
  return (
    <g transform={worn ? "rotate(-2 160 141)" : undefined}>
      <rect x="82" y="133" width="156" height="15" rx="1.6" fill={p.trim} />
      <rect
        x="84.4"
        y="135.4"
        width="151.2"
        height="10.2"
        rx="1.2"
        fill={worn ? WORN.sash : NAVY}
      />
      <text
        x="160"
        y="143.6"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        letterSpacing="2.4"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.6 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            UN<tspan fillOpacity="0.14">I</tspan>ON DEP<tspan fillOpacity="0.14">O</tspan>T
          </>
        ) : (
          "UNION DEPOT"
        )}
      </text>
      {lit &&
        SIGN_BULBS.map((bx) => <circle key={bx} cx={bx} cy="146.6" r="0.9" fill={GLOW_SOFT} />)}
      {worn && (
        <path d="M84 146l-3 6M226 146l2 5" stroke="#8a5a3a" strokeWidth="1.2" opacity="0.5" />
      )}
    </g>
  );
}

/** Deep hipped slate roof on white knee braces, the brick clock dormer and the order board. */
function DepotRoof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M10 154L68 110H252L310 154Z" fill={p.roof} />
      <path
        d={Array.from({ length: 7 }, (_, i) => {
          const y = 116 + i * 6;
          const k = (y - 110) / 44;
          return `M${r2(68 - 58 * k)} ${y}H${r2(252 + 58 * k)}`;
        }).join("")}
        stroke={p.roofLine}
        strokeWidth="0.8"
        opacity="0.6"
      />
      <path
        d={Array.from({ length: 30 }, (_, i) => `M${20 + i * 10} ${146 + (i % 2) * 2}v6`).join("")}
        stroke={p.roofLine}
        strokeWidth="0.5"
        opacity="0.5"
      />
      <path d="M14 151L69 111" stroke={p.roofLight} strokeWidth="1" opacity={worn ? 0.2 : 0.6} />
      <path d="M68 110H252" stroke={p.roofLight} strokeWidth="1.6" />
      <rect x="8" y={EAVE - 1} width="304" height="4" rx="1" fill={p.trim} />
      {BRACES.map(([x, dir]) => (
        <path
          key={x}
          d={`M${x} 172v-17M${x} 168l${dir * 10} -13M${x - 1.4} 160h2.8`}
          stroke={p.trimShade}
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
      <rect x="226" y="98" width="6" height="14" fill={p.brick} />
      <rect x="225" y="96" width="8" height="3" fill={p.brickDark} />
      <path d="M134 134L160 94L186 134Z" fill={p.brick} />
      <BrickCourses x={140} y={100} w={40} h={34} color={p.mortar} opacity={0.5} />
      <path
        d="M130 136L160 90L190 136"
        stroke={p.roof}
        strokeWidth="5"
        fill="none"
        strokeLinejoin="round"
      />
      <path
        d="M130.6 134.4L160 89.4"
        stroke={p.roofLight}
        strokeWidth="1"
        opacity={worn ? 0.2 : 0.6}
      />
      <circle cx="160" cy="88" r="1.6" fill={p.iron} />
      <ClockFace p={p} worn={worn} />
      <DepotSign p={p} worn={worn} />
      {worn && (
        <>
          <MissingShingles x={40} y={138} w={20} h={6} angle={-20} />
          <MissingShingles x={236} y={124} w={18} h={6} angle={18} />
          <MissingShingles x={100} y={116} w={14} h={5} angle={0} />
          <path d="M226 98l2-4M231 96l-1 4" stroke={GRAY} strokeWidth="0.7" />
        </>
      )}
    </g>
  );
}

/** The train-order semaphore on its mast above the roof: arm dropped, or set clear and lit. */
function OrderBoard({ worn, lit }: { worn?: boolean; lit?: boolean }) {
  return (
    <g>
      <path d="M266 121V84M260 86h12" stroke={worn ? GRAY : "#3a3d42"} strokeWidth="1.3" />
      <path d="M263 90h6" stroke={worn ? GRAY : "#3a3d42"} strokeWidth="0.8" />
      <rect
        x="256"
        y="94"
        width="20"
        height="3.2"
        fill={worn ? GRAY : lit ? CART : BRICK_RED}
        transform={worn ? "rotate(-34 266 95)" : lit ? "rotate(-45 266 95)" : "rotate(-12 266 95)"}
      />
      <circle cx="266" cy="95.4" r="1.8" fill={worn ? "#6f6a62" : "#3a3d42"} />
      {lit && (
        <>
          <circle cx="266" cy="95.4" r="1.2" fill="#8ff08a" />
          <circle cx="266" cy="95.4" r="4" fill="#8ff08a" opacity="0.25" />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Platform
 * -------------------------------------------------------------------------------------------*/

/** The brick passenger platform with its white safety edge. */
function Platform({ worn }: { worn?: boolean }) {
  const top = worn ? "#b9a698" : FRESH.platform;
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
        stroke={worn ? "#9f8c7e" : FRESH.platformLine}
        strokeWidth="0.6"
      />
      <path d="M4 252H316" stroke={worn ? GRAY : STEAMBOAT_SHADE} strokeWidth="1.6" />
      <path
        d="M4 250.6H316"
        stroke={worn ? GRAY_LIGHT : "#f4e9a8"}
        strokeWidth="0.8"
        opacity={worn ? 0.4 : 0.9}
      />
      {worn && (
        <>
          <path
            d="M60 240l5 4 3-1 4 5M180 238l-3 6 4 4M262 241l6 3 2 5"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.7"
          />
          <path d="M120 242h12l1 6h-13zM228 244h9l-1 5h-8z" fill="#8a8070" />
        </>
      )}
    </g>
  );
}

/** The porcelain wall drinking fountain beside the waiting-room door. */
function DrinkingFountain({ worn }: { worn?: boolean }) {
  return (
    <g>
      <rect x="95" y="210" width="6" height="12" rx="1" fill={worn ? GRAY : "#d8dcd8"} />
      <path
        d="M92 208h12l-1.4 4h-9.2z"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        stroke={worn ? GRAY : CHROME}
        strokeWidth="0.5"
      />
      <circle cx="101" cy="211" r="0.8" fill={worn ? GRAY : CHROME} />
      {worn ? (
        <path
          d="M96 212c0 3-1 6 0 8"
          stroke="#8a5a3a"
          strokeWidth="0.8"
          fill="none"
          opacity="0.6"
        />
      ) : (
        <>
          <path d="M97 208c1-3 3-4 5-2" stroke={AQUA} strokeWidth="0.9" fill="none" />
          <WaterPipe d="M98 236v-14" />
        </>
      )}
    </g>
  );
}

/** A green four-wheel baggage cart with a trunk, a valise and mail sacks. */
function BaggageCart() {
  return (
    <g>
      <ellipse cx="236" cy="249" rx="18" ry="1.8" fill={SHADOW} />
      <rect x="220" y="240" width="32" height="3" fill={CART} />
      <circle cx="226" cy="246" r="3" fill="#3a3530" />
      <circle cx="246" cy="246" r="3" fill="#3a3530" />
      <circle cx="226" cy="246" r="1" fill={CHROME} />
      <circle cx="246" cy="246" r="1" fill={CHROME} />
      <path d="M252 241l8 -6" stroke={CART} strokeWidth="1.2" />
      <rect x="222" y="231" width="12" height="9" rx="1" fill="#8a5a3a" />
      <path d="M222 235h12M228 231v9" stroke={BRASS} strokeWidth="0.8" />
      <rect x="236" y="233" width="14" height="7" rx="1" fill={NAVY_LIGHT} />
      <path d="M241 233v-1.6h4v1.6" stroke={BROWN} strokeWidth="0.6" fill="none" />
      <rect x="226" y="226" width="8" height="5" rx="1" fill={GOLD} />
      <path d="M238 233c-1-4 3-6 5-4 1-3 6-2 5 2z" fill="#c9b48a" />
    </g>
  );
}

/** Steel cream cans waiting for the morning local. */
function CreamCans({ x }: { x: number }) {
  return (
    <g>
      <ellipse cx={x + 5} cy="249" rx="10" ry="1.6" fill={SHADOW} />
      {[0, 7].map((dx) => (
        <g key={dx}>
          <path d={`M${x + dx} 248v-9l1-2h4l1 2v9z`} fill="#c3c8cc" />
          <rect x={x + dx + 1.4} y="235" width="3.2" height="2.4" rx="0.6" fill="#9aa0a6" />
          <path d={`M${x + dx} 242h6`} stroke="#9aa0a6" strokeWidth="0.6" />
        </g>
      ))}
    </g>
  );
}

function WornGrounds({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <Overgrowth x={26} y={236} h={40} />
      <Overgrowth x={292} y={236} h={36} flip />
      <ScrubTuft x={54} y={240} s={0.7} />
      <PrairieTuft x={150} y={244} s={0.6} dry flip />
      <ScrubTuft x={206} y={240} s={0.6} />
      <PrairieTuft x={280} y={246} s={0.7} dry />
      <path d="M186 248c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
      <g transform="translate(250 246) rotate(18)">
        <rect x="-16" y="-3" width="30" height="3" fill="#8d8a7a" />
        <circle cx="-10" cy="2" r="3" fill="#5a524a" />
      </g>
      <path d="M76 246l10-2 2 3-10 2zM132 250l8-1 1 2-8 1z" fill={GRAY_LIGHT} />
    </g>
  );
}

/**
 * Building 20: Riverton's union depot, a long 1910 brick passenger-and-freight station under a
 * deep hipped slate roof on white knee braces, with an oak-benched waiting room, the agent's bay
 * with its RIVERTON nameboard and ticket grille, a brick clock dormer, a train-order semaphore,
 * a board-and-batten freight room and a brick platform. Run-down it is boarded, shingles gone,
 * the clock stopped and the sign ghosted; restored, the UNION DEPOT sign is lit, the platform
 * lamps burn and the clock face glows.
 */
export function RivertonDepot({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;
  return (
    <BuildingSvg name="Riverton Depot" ids={ids} svg={svg}>
      <DepotBody p={WORN} worn />
      <DepotRoof p={WORN} worn />
      <OrderBoard worn />
      <Platform worn />
      <DrinkingFountain worn />

      <g {...overlay(5)}>
        <DepotBody p={FRESH} />
        <DepotRoof p={FRESH} />
        <OrderBoard />
        <SpeakerHorn x={198} y={162} s={0.5} />
      </g>
      <g {...overlay(1)}>
        {WAIT_WINDOWS.map((x) => (
          <g key={x}>
            <GlowSpot cx={x + WAIT_W / 2} cy={WAIT_Y + 14} r={22} glow={glow} />
            <Sash
              x={x}
              y={WAIT_Y}
              w={WAIT_W}
              h={WAIT_H}
              frame={NAVY}
              state="clean"
              muntins="horizontal"
            >
              <WaitingInterior x={x} lit board={x === 56} />
              <rect
                x={x}
                y={WAIT_Y}
                width={WAIT_W}
                height={WAIT_H}
                fill={GLOW_SOFT}
                opacity="0.3"
              />
            </Sash>
          </g>
        ))}
        <rect
          x="107.4"
          y="176.4"
          width="13.2"
          height="20"
          rx="0.6"
          fill={GLOW_SOFT}
          opacity="0.85"
        />
        <rect x="105" y="168" width="18" height="5" fill={GLOW_SOFT} />
      </g>
      <g {...overlay(3)}>
        <rect x="279.4" y="175.4" width="6.2" height="8.2" fill={GLOW_SOFT} opacity="0.75" />
        <g transform="translate(282.5 183) scale(0.36)">
          <Sink x={0} y={0} w={14} />
        </g>
        <WaterPipe d="M292 236v-48h-4" valve={[292, 214]} />
      </g>
      <g {...overlay(6)}>
        <rect x={TICKET.x} y={TICKET.y} width={TICKET.w} height={TICKET.h} fill="#f1e4c4" />
        <rect x={TICKET.x} y={TICKET.y + 14} width={TICKET.w} height={TICKET.h - 14} fill={WOOD} />
        <rect x={TICKET.x + 3} y={TICKET.y + 2} width="6" height="5" fill={WOOD_LIGHT} />
        <path d={`M${TICKET.x + 3} ${TICKET.y + 4.4}h6`} stroke={WOOD_DARK} strokeWidth="0.4" />
        <rect
          x={TICKET.x}
          y={TICKET.y}
          width={TICKET.w}
          height={TICKET.h}
          fill={GLOW_SOFT}
          opacity="0.4"
        />
        <path
          d={Array.from(
            { length: 5 },
            (_, i) => `M${TICKET.x + 3 + i * 3.5} ${TICKET.y + 8}v${TICKET.h - 8}`,
          ).join("")}
          stroke={BRASS}
          strokeWidth="0.5"
        />
        <path d={`M${TICKET.x} ${TICKET.y + 8}h${TICKET.w}`} stroke={BRASS} strokeWidth="0.8" />
        <GlowSpot cx={160} cy={184} r={22} glow={glow} />
        <Intercom x={TICKET.x + TICKET.w + 4} y={TICKET.y + 16} s={0.36} />
        <SoundWaves x={TICKET.x + TICKET.w + 6.4} y={TICKET.y + 15} s={0.3} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={WAIT_WINDOWS[1] + WAIT_W / 2} y={WAIT_Y + 1.6} r={2.2} />
      </g>
      <g {...overlay(2)}>
        <Platform />
        {EAVE_LIGHTS.map((lx) => (
          <g key={lx}>
            <path d={`M${lx} ${EAVE + 3}v3`} stroke={NAVY} strokeWidth="0.8" />
            <path d={`M${lx - 3.4} ${EAVE + 8}h6.8l-1.6-2.4h-3.6z`} fill={NAVY} />
            <ellipse cx={lx} cy={EAVE + 8.6} rx="2.4" ry="1" fill={GLOW_SOFT} />
            <GlowSpot cx={lx} cy={EAVE + 14} r={16} glow={glow} />
          </g>
        ))}
      </g>
      <g {...overlay(4)}>
        <DrinkingFountain />
      </g>

      <WornGrounds clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <AlarmBell x={194} y={182} s={0.4} />
        <ClockFace p={FRESH} lit />
        <GlowSpot cx={160} cy={116} r={22} glow={glow} />
        <DepotSign p={FRESH} lit />
        {SIGN_LAMPS.map((x) => (
          <g key={x}>
            <path d={`M${x} 131v-3c0-2 3-2 4-1`} stroke={NAVY} strokeWidth="0.9" fill="none" />
            <path d={`M${x + 2} 127h5l-1.4 -2h-2.2z`} fill={NAVY} />
            <ellipse cx={x + 4.6} cy="128.6" rx="3" ry="2" fill={GLOW_SOFT} opacity="0.9" />
          </g>
        ))}
        <GlowSpot cx={160} cy={140} r={60} glow={glow} />
        <OrderBoard lit />
        {[16, 304].map((x) => (
          <LampPost key={x} x={x} y={248} lit scale={0.62} />
        ))}
        <BaggageCart />
        <CreamCans x={176} />
      </g>
    </BuildingSvg>
  );
}
