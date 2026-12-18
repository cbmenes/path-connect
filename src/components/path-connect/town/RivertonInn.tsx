import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { CrackedPane, MissingShingles, Overgrowth, ScrubTuft } from "./cedar-hollow-kit";
import {
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW_DEEP,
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
  Lantern,
  NeonWord,
  Pendant,
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  WallSpeaker,
  WaterPipe,
} from "./parts";
import {
  BRICK_RED,
  BRICK_RED_DARK,
  BRICK_RED_LIGHT,
  COTTONWOOD,
  COTTONWOOD_DARK,
  NAVY,
  NAVY_DARK,
  NAVY_LIGHT,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import { CobbleRows, PrairieTuft, SANS, SERIF, StringLights } from "./riverton-kit";

const FRESH = {
  brick: BRICK_RED,
  brickDark: BRICK_RED_DARK,
  brickLight: BRICK_RED_LIGHT,
  mortar: "#e3c3ad",
  cornice: STEAMBOAT,
  corniceShade: STEAMBOAT_SHADE,
  sash: STEAMBOAT,
  trim: NAVY,
  porch: STEAMBOAT,
  porchShade: STEAMBOAT_SHADE,
  porchRoof: NAVY,
  deck: WOOD_LIGHT,
  deckLine: WOOD,
  door: NAVY,
  doorDark: NAVY_DARK,
  iron: "#4a4d52",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const NEON_RED = "#ff6f5a";
const NEON_RED_CORE = "#ffe1d6";
const NEON_AMBER = "#ffcf5a";
const NEON_AMBER_CORE = "#fff4cf";
const WALLPAPER = "#e4e6cf";
const WALK = "M10 236H312L316 252H4Z";

const MAIN = { x: 44, w: 176 };
const UPPER = [58, 90, 122, 154, 186] as const;
const UPPER_Y = 114;
const UPPER_W = 20;
const UPPER_H = 26;
const BRACKETS = Array.from({ length: 8 }, (_, i) => r2(48 + i * 24.4));
const LOBBY_LEFT = { x: 54, y: 178, w: 48, h: 34 };
const LOBBY_RIGHT = { x: 162, y: 178, w: 48, h: 34 };
const DOOR = { x: 120, y: 178, w: 24 };
const PORCH_POSTS = [46, 90, 114, 150, 174, 218] as const;
const DECK_Y = 224;
const ARROW = "M318 138H288V132L276 147L288 162V156H318Z";

/* ---------------------------------------------------------------------------------------------
 * Main block
 * -------------------------------------------------------------------------------------------*/

/** A segmental brick arch with a cast-stone keystone over an upper window at `x`. */
function ArchHead({ x, p }: { x: number; p: Paint }) {
  const c = x + UPPER_W / 2;
  return (
    <g>
      <path
        d={`M${x - 3} ${UPPER_Y - 2}Q${c} ${UPPER_Y - 10} ${x + UPPER_W + 3} ${UPPER_Y - 2}`}
        stroke={p.brickDark}
        strokeWidth="3.2"
        fill="none"
      />
      <path d={`M${c - 2} ${UPPER_Y - 9}h4l-0.8 5h-2.4z`} fill={p.cornice} />
    </g>
  );
}

/** Curtains, a lamp and a bedstead in a guest room seen through an upper window. */
function GuestRoom({ x, lit, tint }: { x: number; lit?: boolean; tint: string }) {
  const y = UPPER_Y;
  return (
    <g>
      <rect x={x} y={y} width={UPPER_W} height={UPPER_H} fill={lit ? "#f4e3c0" : "#d9cdb8"} />
      <rect x={x} y={y + 18} width={UPPER_W} height="8" fill={lit ? "#e2c79c" : "#c4b7a1"} />
      <path
        d={`M${x + 4} ${y + 26}v-8h12v8`}
        stroke={lit ? WOOD_DARK : GRAY}
        strokeWidth="1"
        fill="none"
      />
      <path d={`M${x} ${y}h6c-1 8-1 16 0 26h-6z`} fill={tint} opacity="0.9" />
      <path d={`M${x + UPPER_W} ${y}h-6c1 8 1 16 0 26h6z`} fill={tint} opacity="0.9" />
      <rect x={x} y={y} width={UPPER_W} height="2.4" fill={tint} />
    </g>
  );
}

/** The two-story brick hotel block with its bracketed white cornice and arched upper windows. */
function InnMain({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w } = MAIN;
  return (
    <g>
      <rect x={x} y="100" width={w} height="136" fill={p.brick} />
      <BrickCourses x={x} y={100} w={w} h={136} color={p.mortar} />
      <rect x={x} y="100" width="7" height="136" fill={p.brickLight} opacity="0.35" />
      <rect x={x + w - 7} y="100" width="7" height="136" fill={p.brickDark} opacity="0.35" />
      <rect x={x} y="101" width={w} height="5" fill={p.brickDark} opacity="0.5" />
      <rect x={x - 4} y="91" width={w + 8} height="8" fill={p.cornice} />
      <path
        d={`M${x - 4} 91.6h${w + 8}`}
        stroke="white"
        strokeWidth="0.8"
        opacity={worn ? 0.2 : 0.6}
      />
      <rect x={x - 6} y="88.6" width={w + 12} height="3" rx="0.6" fill={p.corniceShade} />
      <path
        d={Array.from({ length: 30 }, (_, i) => `M${r2(x + 1 + i * 5.9)} 99v2.6`).join("")}
        stroke={p.cornice}
        strokeWidth="2.4"
      />
      {BRACKETS.map((bx) => (
        <g key={bx}>
          <path
            d={`M${bx - 2.2} 99h4.4v4.4q0 2.6-2.2 3.4q-2.2-0.8-2.2-3.4z`}
            fill={p.corniceShade}
          />
          <circle cx={bx} cy="103" r="0.9" fill={p.cornice} />
        </g>
      ))}
      <path d={`M${x} 160h${w}`} stroke={p.cornice} strokeWidth="2.4" />
      <path d={`M${x} 161.6h${w}`} stroke={p.brickDark} strokeWidth="0.8" opacity="0.6" />
      {UPPER.map((ux, i) => (
        <g key={ux}>
          <Sash
            x={ux}
            y={UPPER_Y}
            w={UPPER_W}
            h={UPPER_H}
            frame={p.sash}
            state={worn ? "grime" : "clean"}
            muntins="horizontal"
          >
            {!worn && i !== 2 && <GuestRoom x={ux} tint={i % 2 ? "#e9c7bd" : "#f6f0e4"} />}
          </Sash>
          <ArchHead x={ux} p={p} />
          <rect
            x={ux - 3.6}
            y={UPPER_Y + UPPER_H + 2.6}
            width={UPPER_W + 7.2}
            height="2.8"
            rx="0.6"
            fill={p.cornice}
          />
        </g>
      ))}
      <rect x={x} y="200" width={w} height="36" fill={p.brickDark} opacity="0.12" />
      {worn && (
        <>
          {[0, 3].map((i) => (
            <Boards key={i} x={UPPER[i]!} y={UPPER_Y} w={UPPER_W} h={UPPER_H} />
          ))}
          <CrackedPane x={UPPER[1]!} y={UPPER_Y} w={UPPER_W} h={UPPER_H} />
          <CrackedPane x={UPPER[4]!} y={UPPER_Y} w={UPPER_W} h={UPPER_H} />
          <path d="M150 91h14v5h-14zM60 99h10v3h-10z" fill="#d6dad3" />
          {[2, 5].map((i) => (
            <path key={i} d={`M${BRACKETS[i]! - 2.2} 99h4.4v5h-4.4z`} fill={HOLE} opacity="0.55" />
          ))}
          <path
            d="M84 146h8v4h-8zM180 150h6v4h-6zM210 120h6v5h-6zM52 132h6v4h-6z"
            fill={HOLE}
            opacity="0.5"
          />
          <path d="M150 100l-3 10 4 6-2 10" stroke={HOLE} strokeWidth="0.9" fill="none" />
          <Grime
            streaks="M52 104v120M114 104v50M150 104v40M212 104v120"
            flecks={[
              [84, 108],
              [176, 106],
            ]}
          />
        </>
      )}
    </g>
  );
}

/** The front desk with its brass bell and the key rack, through the left lobby window. */
function DeskInterior({ lit }: { lit?: boolean }) {
  const { x, y, w, h } = LOBBY_LEFT;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={lit ? "#efe7c9" : "#cfc8b2"} />
      <path
        d={Array.from({ length: 8 }, (_, i) => `M${x + 3 + i * 6} ${y}v${h}`).join("")}
        stroke={lit ? WALLPAPER : "#bdb7a2"}
        strokeWidth="1.6"
        opacity="0.8"
      />
      <rect x={x + 8} y={y + 4} width="18" height="12" fill={lit ? WOOD : "#8d7c66"} />
      <path
        d={`M${x + 8} ${y + 8}h18M${x + 8} ${y + 12}h18M${x + 14} ${y + 4}v12M${x + 20} ${y + 4}v12`}
        stroke={lit ? WOOD_DARK : "#6f6458"}
        strokeWidth="0.6"
      />
      {[
        [x + 11, y + 6.6],
        [x + 23, y + 6.6],
        [x + 17, y + 10.6],
      ].map(([kx, ky]) => (
        <path key={`${kx}-${ky}`} d={`M${kx} ${ky}v2`} stroke={BRASS} strokeWidth="0.8" />
      ))}
      <circle
        cx={x + 36}
        cy={y + 9}
        r="4"
        fill={lit ? STEAMBOAT : "#bdb5a6"}
        stroke={WOOD_DARK}
        strokeWidth="0.8"
      />
      <path d={`M${x + 36} ${y + 7}v2l1.4 1`} stroke={BROWN} strokeWidth="0.5" fill="none" />
      <rect x={x} y={y + 22} width={w} height="2.4" fill={lit ? WOOD : "#8d7c66"} />
      <rect x={x} y={y + 24.4} width={w} height={h - 24.4} fill={lit ? WOOD_DARK : "#7d6f60"} />
      <path
        d={`M${x + 12} ${y + 26}v8M${x + 24} ${y + 26}v8M${x + 36} ${y + 26}v8`}
        stroke={lit ? "#7a5638" : "#6f6458"}
        strokeWidth="0.6"
      />
      <rect x={x + 6} y={y + 19.4} width="10" height="2.6" fill={lit ? CREAM_LIGHT : GRAY_LIGHT} />
      <path d={`M${x + 31} ${y + 22}a2.2 2.2 0 0 1 4.4 0z`} fill={BRASS} />
    </g>
  );
}

/** A sofa, a floor lamp, a potted fern and a steamboat picture, through the right window. */
function ParlorInterior({ lit }: { lit?: boolean }) {
  const { x, y, w, h } = LOBBY_RIGHT;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={lit ? "#efe7c9" : "#cfc8b2"} />
      <path
        d={Array.from({ length: 8 }, (_, i) => `M${x + 3 + i * 6} ${y}v${h}`).join("")}
        stroke={lit ? WALLPAPER : "#bdb7a2"}
        strokeWidth="1.6"
        opacity="0.8"
      />
      <rect x={x + 16} y={y + 4} width="16" height="10" fill={WOOD} />
      <rect x={x + 17.4} y={y + 5.4} width="13.2" height="7.2" fill="#cfdde3" />
      <path d={`M${x + 19} ${y + 11}h10l-1 1.4h-8z`} fill={STEAMBOAT} />
      <path
        d={`M${x + 22} ${y + 11}v-3M${x + 25} ${y + 11}v-3`}
        stroke="#26292e"
        strokeWidth="0.8"
      />
      <rect x={x + 6} y={y + 20} width="26" height="10" rx="2" fill={lit ? NAVY : "#7d8590"} />
      <rect x={x + 8} y={y + 16} width="22" height="6" rx="2" fill={lit ? NAVY_LIGHT : "#949aa3"} />
      <path d={`M${x + 40} ${y + h}v-20`} stroke={BRASS} strokeWidth="0.8" />
      <path d={`M${x + 36} ${y + 14}h8l-2 -4h-4z`} fill={lit ? GLOW_SOFT : "#d4cdb8"} />
      <path d={`M${x + 2} ${y + h}h6l-1-4h-4z`} fill={BRICK_RED_DARK} />
      <path
        d={`M${x + 5} ${y + h - 4}c-4-4-4-8-2-10M${x + 5} ${y + h - 4}c3-4 6-6 7-10M${x + 5} ${y + h - 4}c0-5 1-8 0-12`}
        stroke={lit ? COTTONWOOD_DARK : GRAY}
        strokeWidth="1.2"
        fill="none"
      />
    </g>
  );
}

/** The lobby front behind the porch: two plate windows with transoms and the double door. */
function LobbyFront({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  const lit = !worn;
  return (
    <g>
      {[LOBBY_LEFT, LOBBY_RIGHT].map((win, i) => (
        <g key={win.x}>
          {lit && glow && <GlowSpot cx={win.x + win.w / 2} cy={win.y + 16} r={36} glow={glow} />}
          <rect
            x={win.x}
            y={win.y - 7}
            width={win.w}
            height="4"
            fill={lit ? GLOW_SOFT : DIM}
            stroke={p.sash}
            strokeWidth="1.6"
          />
          <Sash
            x={win.x}
            y={win.y}
            w={win.w}
            h={win.h}
            frame={p.sash}
            state={worn ? "grime" : "clean"}
            muntins="vertical"
          >
            {i === 0 ? <DeskInterior lit={lit} /> : <ParlorInterior lit={lit} />}
            {lit && (
              <>
                <rect
                  x={win.x}
                  y={win.y}
                  width={win.w}
                  height={win.h}
                  fill={GLOW_SOFT}
                  opacity="0.26"
                />
                <Pendant x={win.x + win.w * 0.3} y={win.y} len={3} lit />
              </>
            )}
          </Sash>
        </g>
      ))}
      <rect
        x={DOOR.x - 3}
        y={DOOR.y - 9}
        width={DOOR.w + 6}
        height={DECK_Y - DOOR.y + 9}
        rx="1"
        fill={p.sash}
      />
      <rect x={DOOR.x} y={DOOR.y - 6} width={DOOR.w} height="5" fill={lit ? GLOW_SOFT : DIM} />
      <text
        x={DOOR.x + DOOR.w / 2}
        y={DOOR.y - 2.2}
        textAnchor="middle"
        fontSize="3.8"
        fontWeight="800"
        letterSpacing="0.6"
        fill={GOLD}
        stroke={BROWN}
        strokeWidth="0.2"
        paintOrder="stroke"
        opacity={worn ? 0.4 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            I<tspan fillOpacity="0.15">N</tspan>N
          </>
        ) : (
          "INN"
        )}
      </text>
      {lit && glow && <GlowSpot cx={132} cy={196} r={20} glow={glow} />}
      {[DOOR.x, DOOR.x + DOOR.w / 2].map((dx) => (
        <g key={dx}>
          <rect
            x={dx + 0.6}
            y={DOOR.y}
            width={DOOR.w / 2 - 1.2}
            height={DECK_Y - DOOR.y}
            fill={p.door}
          />
          <rect
            x={dx + 2.4}
            y={DOOR.y + 3}
            width={DOOR.w / 2 - 4.8}
            height="20"
            rx="0.6"
            fill={lit ? GLOW_SOFT : DIM}
          />
          {lit && (
            <rect
              x={dx + 2.4}
              y={DOOR.y + 13}
              width={DOOR.w / 2 - 4.8}
              height="10"
              fill={GLOW_DEEP}
              opacity="0.3"
            />
          )}
          <rect
            x={dx + 2.4}
            y={DOOR.y + 27}
            width={DOOR.w / 2 - 4.8}
            height="15"
            rx="0.6"
            fill="none"
            stroke={p.doorDark}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <circle cx={DOOR.x + DOOR.w / 2 - 2} cy={DOOR.y + 25} r="0.9" fill={worn ? GRAY : BRASS} />
      <circle cx={DOOR.x + DOOR.w / 2 + 2} cy={DOOR.y + 25} r="0.9" fill={worn ? GRAY : BRASS} />
      {worn && (
        <>
          <Boards x={LOBBY_LEFT.x + 4} y={LOBBY_LEFT.y} w={LOBBY_LEFT.w - 8} h={LOBBY_LEFT.h} />
          <Boards x={LOBBY_RIGHT.x + 4} y={LOBBY_RIGHT.y} w={LOBBY_RIGHT.w - 8} h={LOBBY_RIGHT.h} />
          <Boards x={DOOR.x} y={DOOR.y + 2} w={DOOR.w} h={36} />
          <CrackedPane x={LOBBY_RIGHT.x} y={LOBBY_RIGHT.y - 7} w={LOBBY_RIGHT.w} h={4} />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Rear wing
 * -------------------------------------------------------------------------------------------*/

/** The two-story brick service wing: guest bath upstairs, linen closet below, vent stack. */
function InnWing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="262" y="110" width="3" height="14" fill={worn ? GRAY : "#7d7a74"} />
      <rect x="220" y="124" width="54" height="112" fill={p.brick} />
      <BrickCourses x={220} y={124} w={54} h={112} color={p.mortar} />
      <rect x="220" y="124" width="54" height="112" fill={p.brickDark} opacity="0.16" />
      <path d="M218 124h58" stroke={p.cornice} strokeWidth="3" />
      <path d="M218 122.8h58" stroke="white" strokeWidth="0.6" opacity={worn ? 0.2 : 0.5} />
      <Sash
        x={238}
        y={136}
        w={16}
        h={22}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="horizontal"
      />
      <rect x="235" y="160.6" width="22" height="2.6" fill={p.cornice} />
      <Sash
        x={238}
        y={184}
        w={16}
        h={22}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="horizontal"
      />
      <rect x="235" y="208.6" width="22" height="2.6" fill={p.cornice} />
      {worn ? (
        <>
          <Boards x={238} y={184} w={16} h={22} />
          <CrackedPane x={238} y={136} w={16} h={22} />
          <path d="M262 110l2-4M265 108l-2 4" stroke={GRAY} strokeWidth="0.7" />
          <Grime streaks="M226 130v96M268 130v96" />
          <path d="M224 196h6v4h-6zM262 150h6v4h-6z" fill={HOLE} opacity="0.5" />
        </>
      ) : (
        <>
          <path d="M261.6 110h3.8l-0.4-2h-3z" fill="#7d7a74" />
          <WaterPipe d="M272 236v-30h-2" valve={[272, 220]} />
        </>
      )}
    </g>
  );
}

/** The linen closet through the lower wing window: a slop sink under shelves of folded sheets. */
function LinenCloset() {
  return (
    <g>
      <rect x="238" y="184" width="16" height="22" fill="#f1ecdf" />
      <rect x="238" y="185" width="16" height="1.4" fill={WOOD} />
      <rect x="238" y="191" width="16" height="1.4" fill={WOOD} />
      {[239.6, 244.6, 249.6].map((lx, i) => (
        <g key={lx}>
          <rect x={lx} y="186.4" width="4" height="4.6" fill={i === 1 ? "#e9c7bd" : "white"} />
          <path d={`M${lx} 188h4M${lx} 189.6h4`} stroke={STEAMBOAT_SHADE} strokeWidth="0.4" />
        </g>
      ))}
      <rect x="238" y="184" width="16" height="22" fill={GLOW_SOFT} opacity="0.35" />
      <g transform="translate(246 203) scale(0.6)">
        <Sink x={0} y={0} w={18} />
      </g>
    </g>
  );
}

/** The guest bath through the upper wing window: a white clawfoot tub and a towel bar. */
function GuestBath() {
  return (
    <g>
      <rect x="238" y="136" width="16" height="22" fill="#e6efee" />
      <path d="M238 146h16" stroke="#cfe0de" strokeWidth="6" opacity="0.6" />
      <path
        d="M239.4 151h13.2c0 4-2 6-6.6 6s-6.6-2-6.6-6z"
        fill={STEAMBOAT}
        stroke={CHROME}
        strokeWidth="0.5"
      />
      <path d="M241 157l-0.6 1.4M251 157l0.6 1.4" stroke={BRASS} strokeWidth="0.8" />
      <path d="M251.6 151v-5h-2" stroke={CHROME} strokeWidth="0.7" fill="none" />
      <path d="M240 140h6" stroke={CHROME} strokeWidth="0.6" />
      <rect x="241" y="140.4" width="3.6" height="4" fill={BRICK_RED_LIGHT} />
      <rect x="238" y="136" width="16" height="22" fill={GLOW_SOFT} opacity="0.3" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Porch
 * -------------------------------------------------------------------------------------------*/

/** A white wicker rocking chair on the porch at (`x`, `y`). */
function Rocker({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <path d="M-5 0q5 2 10 0" stroke={WOOD_DARK} strokeWidth="0.9" fill="none" />
      <path d="M-3.6 0.6v-5h7v5M3.4 -4.4l1.6 -9" stroke={STEAMBOAT} strokeWidth="1.2" fill="none" />
      <rect x="-3.6" y="-6" width="8" height="1.8" fill={STEAMBOAT} />
      <path d="M2.4 -13.4l3.2 0.4-1 8" stroke={STEAMBOAT_SHADE} strokeWidth="1.6" fill="none" />
    </g>
  );
}

/** The full-width front porch on turned white posts, with a spindle rail and the front steps. */
function InnPorch({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="40" y={DECK_Y} width="186" height={236 - DECK_Y} fill={p.deck} />
      <path
        d={`M40 ${DECK_Y + 0.6}h186`}
        stroke="white"
        strokeWidth="0.6"
        opacity={worn ? 0.15 : 0.5}
      />
      <path d={`M40 ${DECK_Y + 4}h186`} stroke={p.deckLine} strokeWidth="0.8" />
      <path
        d={Array.from({ length: 23 }, (_, i) => `M${44 + i * 8} ${DECK_Y + 5}v7`).join("")}
        stroke={p.deckLine}
        strokeWidth="0.5"
        opacity="0.7"
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={116 - i * 2}
          y={DECK_Y + 4 + i * 3}
          width={32 + i * 4}
          height="3"
          fill={i % 2 ? p.deckLine : p.deck}
        />
      ))}
      <path d="M38 164H228V172H38Z" fill={p.porchRoof} />
      <rect x="36" y="161" width="194" height="4" rx="1" fill={p.porch} />
      <path d="M38 172h190" stroke={p.porchShade} strokeWidth="1.4" />
      <path
        d={Array.from({ length: 24 }, (_, i) => `M${42 + i * 8} 172v2`).join("")}
        stroke={p.porch}
        strokeWidth="2"
      />
      {PORCH_POSTS.map((px, i) => (
        <g key={px} transform={worn && i === 4 ? `rotate(6 ${px} ${DECK_Y})` : undefined}>
          <rect x={px - 2} y="173" width="4" height={DECK_Y - 173} fill={p.porch} />
          <rect x={px - 2.8} y="190" width="5.6" height="3" rx="1" fill={p.porchShade} />
          <rect x={px - 2.8} y={DECK_Y - 4} width="5.6" height="4" fill={p.porchShade} />
          <path d={`M${px - 2} 176l2 3 2-3`} stroke={p.porchShade} strokeWidth="0.8" fill="none" />
        </g>
      ))}
      <path d="M46 208h68M150 208h68" stroke={p.porch} strokeWidth="1.8" />
      <path
        d={[
          ...Array.from({ length: 12 }, (_, i) => `M${r2(50 + i * 5.4)} 209v${DECK_Y - 209}`),
          ...Array.from({ length: 12 }, (_, i) => `M${r2(154 + i * 5.4)} 209v${DECK_Y - 209}`),
        ].join("")}
        stroke={p.porch}
        strokeWidth="1"
      />
      {worn && (
        <>
          <path d="M70 208h18v16H70zM186 216h14v8h-14z" fill={HOLE} opacity="0.45" />
          <path d="M118 228h12v3h-12z" fill={HOLE} opacity="0.7" />
          <path d="M150 208l20 6" stroke={GRAY_LIGHT} strokeWidth="1.6" />
          <path d="M60 164l-8 16" stroke={GRAY_LIGHT} strokeWidth="2" />
          <MissingShingles x={140} y={164} w={22} h={6} angle={0} />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Signs
 * -------------------------------------------------------------------------------------------*/

/** The rooftop neon RIVERTON INN letters on their iron ladder frame. */
function RoofSign({
  p,
  lit,
  neon,
  worn,
}: {
  p: Paint;
  lit?: boolean;
  neon?: string;
  worn?: boolean;
}) {
  return (
    <g>
      <path
        d={worn ? "M62 66H120M150 66H202M62 87H202" : "M62 66H202M62 87H202"}
        stroke={p.iron}
        strokeWidth="1.2"
      />
      {[70, 101, 132, 163, 194].map((fx, i) => (
        <path
          key={fx}
          d={`M${fx} 89V64`}
          stroke={p.iron}
          strokeWidth="1.4"
          transform={worn && i === 3 ? `rotate(8 ${fx} 89)` : undefined}
        />
      ))}
      <path
        d="M70 76l31 10M101 76l31 10M132 76l31 10M163 76l31 10"
        stroke={p.iron}
        strokeWidth="0.5"
        opacity="0.6"
      />
      {lit ? (
        <NeonWord
          x={132}
          y={83}
          text="RIVERTON INN"
          size={15}
          spacing={1}
          lit
          neon={neon}
          tube={NEON_RED}
          core={NEON_RED_CORE}
        />
      ) : (
        <text
          x="132.5"
          y="83"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          letterSpacing="1"
          fill="none"
          stroke={GRAY}
          strokeWidth="1.3"
          opacity="0.75"
          fontFamily={SERIF}
        >
          {worn ? (
            <>
              RIVERT<tspan strokeOpacity="0.18">O</tspan>N I
              <tspan dy="3.4" rotate="14">
                N
              </tspan>
              <tspan dy="-3.4">N</tspan>
            </>
          ) : (
            "RIVERTON INN"
          )}
        </text>
      )}
    </g>
  );
}

/** The roadside pole sign: a navy arrow board pointing at the porch, VACANCY in neon. */
function VacancyArrow({ lit, neon, worn }: { lit?: boolean; neon?: string; worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(-7 296 236)" : undefined}>
      <ellipse cx="296" cy="236.6" rx="6" ry="1.4" fill={SHADOW} />
      <rect x="294" y="122" width="4" height="114" fill={worn ? GRAY : NAVY} />
      <rect x="292" y="232" width="8" height="4" fill={worn ? GRAY : NAVY_DARK} />
      <rect x="288" y="118" width="16" height="9" rx="1" fill={worn ? "#7d7a74" : NAVY_DARK} />
      <text
        x="296"
        y="124.6"
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        letterSpacing="0.3"
        fill="none"
        stroke={GRAY_LIGHT}
        strokeWidth="0.5"
        opacity="0.6"
        fontFamily={SANS}
      >
        NO
      </text>
      <path d={ARROW} fill={worn ? "#7d7a74" : NAVY_DARK} />
      <path
        d={ARROW}
        fill="none"
        stroke={lit ? NEON_AMBER : worn ? GRAY_LIGHT : STEAMBOAT}
        strokeWidth="1.2"
      />
      {lit && neon && (
        <path
          d={ARROW}
          fill="none"
          stroke={NEON_AMBER}
          strokeWidth="2.6"
          filter={`url(#${neon})`}
        />
      )}
      {lit && <path d={ARROW} fill="none" stroke={NEON_AMBER_CORE} strokeWidth="0.4" />}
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
        [284, 291, 298, 305, 312].map((bx) => (
          <circle key={bx} cx={bx} cy="158.6" r="0.9" fill={GLOW_SOFT} />
        ))}
      {worn && <path d="M306 140l4 6-2 5" stroke={HOLE} strokeWidth="0.6" fill="none" />}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Street
 * -------------------------------------------------------------------------------------------*/

function Planter({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="8" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 6} ${y}h12l-1.6-5h-8.8z`} fill={BRICK_RED} />
      <circle cx={x - 2.4} cy={y - 7} r="3.4" fill={COTTONWOOD} />
      <circle cx={x + 2.6} cy={y - 7.6} r="3.6" fill={COTTONWOOD_DARK} />
      <circle cx={x - 1} cy={y - 9.6} r="1.3" fill="#e8483a" />
      <circle cx={x + 2.6} cy={y - 8} r="1.2" fill="#e8483a" />
    </g>
  );
}

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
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
      <path d="M100 242h12l1 6h-13zM270 244h9l-1 5h-8z" fill="#8a8070" />
      <g {...clutter}>
        <Overgrowth x={46} y={DECK_Y} h={48} />
        <Overgrowth x={274} y={236} h={44} flip />
        <ScrubTuft x={26} y={240} s={0.7} />
        <ScrubTuft x={176} y={240} s={0.6} />
        <PrairieTuft x={106} y={246} s={0.6} dry flip />
        <PrairieTuft x={262} y={244} s={0.7} dry />
        <path d="M120 248c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <g transform="translate(206 246) rotate(-70)">
          <path d="M-5 0q5 2 10 0M-3.6 0.6v-5h7v5" stroke="#a99c86" strokeWidth="1.2" fill="none" />
        </g>
        <path d="M58 248l12-3 2 3-12 3z" fill={GRAY_LIGHT} />
      </g>
    </g>
  );
}

function FreshStreet({ glow, neon }: { glow: string; neon: string }) {
  return (
    <g>
      <CobbleRows d={WALK} />
      <path d="M10 236H312" stroke={STEAMBOAT_SHADE} strokeWidth="1.6" />
      <path d="M12 236.6h298" stroke="white" strokeWidth="0.6" opacity="0.5" />
      <RoofSign p={FRESH} lit neon={neon} />
      <GlowSpot cx={132} cy={78} r={64} glow={glow} />
      <VacancyArrow lit neon={neon} />
      <GlowSpot cx={298} cy={147} r={26} glow={glow} />
      <StringLights x1={38} y1={170} x2={228} y2={170} sag={3} count={17} lit glow={glow} r={1} />
      <Planter x={30} y={250} />
      <Planter x={254} y={250} />
      <Planter x={108} y={235} />
      <Planter x={156} y={235} />
    </g>
  );
}

/**
 * Building 19: the Riverton Inn, a two-story 1909 brick railroad hotel with a bracketed white
 * cornice, arched upper windows, a full-width porch on turned posts with a spindle rail, a
 * lobby of front desk and parlor behind plate windows, a two-story service wing and a roadside
 * pole sign. Run-down it is boarded with a sagging porch, dead neon and a toppled letter;
 * restored, the neon RIVERTON INN glows on the roof, the VACANCY arrow points at the door and
 * the porch is lit and strung with bulbs.
 */
export function RivertonInn({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  return (
    <BuildingSvg name="Riverton Inn" ids={ids} svg={svg}>
      <InnWing p={WORN} worn />
      <InnMain p={WORN} worn />
      <RoofSign p={WORN} worn />
      <LobbyFront p={WORN} worn />
      <InnPorch p={WORN} worn />
      <g {...until(8)}>
        <VacancyArrow worn />
      </g>

      <g {...overlay(3)}>
        <InnWing p={FRESH} />
        <LinenCloset />
      </g>
      <g {...overlay(4)}>
        <GuestBath />
      </g>
      <g {...overlay(5)}>
        <InnMain p={FRESH} />
        <RoofSign p={FRESH} />
      </g>
      <g {...overlay(7)}>
        <rect x={UPPER[2]} y={UPPER_Y} width={UPPER_W} height={UPPER_H} fill="#f4e3c0" />
        <rect x={UPPER[2]} y={UPPER_Y + 14} width={UPPER_W} height={UPPER_H - 14} fill="#e2c79c" />
        <path d={`M${UPPER[2] + 6} ${UPPER_Y + 26}v-10h8v10`} fill={WOOD} />
        <rect
          x={UPPER[2]}
          y={UPPER_Y}
          width={UPPER_W}
          height={UPPER_H}
          fill={GLOW_SOFT}
          opacity="0.4"
        />
        <path
          d={`M${UPPER[2]} ${UPPER_Y + UPPER_H / 2}h${UPPER_W}`}
          stroke={FRESH.sash}
          strokeWidth="2"
        />
        <SmokeAlarm x={UPPER[2] + UPPER_W / 2} y={UPPER_Y + 1.6} r={2.4} />
        <GlowSpot cx={UPPER[2] + UPPER_W / 2} cy={UPPER_Y + 13} r={18} glow={glow} />
      </g>
      <g {...overlay(1)}>
        <LobbyFront p={FRESH} glow={glow} />
      </g>
      <g {...layer(5)}>
        <Intercom x={LOBBY_LEFT.x + 42} y={LOBBY_LEFT.y + 18} s={0.36} />
        <SoundWaves x={LOBBY_LEFT.x + 45} y={LOBBY_LEFT.y + 17} s={0.3} />
      </g>
      <g {...overlay(2)}>
        <InnPorch p={FRESH} />
        <Lantern x={90} y={178} lit glow={glow} s={0.55} />
        <Lantern x={174} y={178} lit glow={glow} s={0.55} />
        <Pendant x={132} y={172} len={2} lit />
        <Rocker x={68} y={DECK_Y} />
        <Rocker x={196} y={DECK_Y} flip />
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={158} y={184} r={2.4} />
        <SoundWaves x={161} y={184} s={0.32} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet glow={glow} neon={neon} />
        <AlarmBell x={230} y={172} s={0.42} />
      </g>
    </BuildingSvg>
  );
}
