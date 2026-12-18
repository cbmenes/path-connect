import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { Ripples } from "./bluebird-lake-kit";
import {
  ChippedPaint,
  CrackedPane,
  MissingShingles,
  Overgrowth,
  ScrubTuft,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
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
  Boards,
  BrickCourses,
  BuildingSvg,
  GlowSpot,
  GooseneckLight,
  Grime,
  HeatDetector,
  Pendant,
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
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
  RIVER,
  RIVER_DARK,
  RIVER_LIGHT,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import {
  Barrel,
  Bollard,
  CobbleRows,
  Cottonwood,
  MooringLine,
  PrairieTuft,
  Rope,
  RopeCoil,
  SERIF,
  StringLights,
  UmbrellaTable,
} from "./riverton-kit";

const FRESH = {
  brick: BRICK_RED,
  brickDark: BRICK_RED_DARK,
  brickLight: BRICK_RED_LIGHT,
  mortar: "#e3c3ad",
  coping: STEAMBOAT_SHADE,
  copingLight: STEAMBOAT,
  band: NAVY,
  bandLine: NAVY_LIGHT,
  frame: NAVY,
  door: NAVY,
  doorDark: NAVY_DARK,
  bulkhead: NAVY,
  roof: "#6a625a",
  deck: WOOD_LIGHT,
  deckLine: WOOD,
  deckDark: WOOD_DARK,
  post: STEAMBOAT,
  postShade: STEAMBOAT_SHADE,
  signBox: NAVY_DARK,
  signRim: STEAMBOAT,
  iron: "#4a4d52",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const NEON = "#ff6f5a";
const NEON_CORE = "#ffe1d6";
const HOLE = "#5b4535";

const WALK = "M10 236H312L316 252H4Z";
const LEFT_WINDOW = { x: 62, w: 44 };
const RIGHT_WINDOW = { x: 152, w: 44 };
const WINDOW_Y = 157;
const WINDOW_H = 42;
const TERRACE_POSTS = [236, 262, 288, 314] as const;

/** The far bank and the river glimpsed behind the terrace. */
function RiverView({ murky }: { murky?: boolean }) {
  return (
    <g>
      <path d="M208 186H320V214H208Z" fill={murky ? "#7f8a78" : RIVER} />
      <path d="M208 186H320V190H208Z" fill={murky ? "#6d7866" : RIVER_DARK} opacity="0.6" />
      {murky ? (
        <path
          d="M240 200c8-2 16-2 20 1-6 2-14 2-20-1zM290 206c6-2 12-1 16 1-5 2-11 2-16-1z"
          fill="#8f9a62"
          opacity="0.8"
        />
      ) : (
        <Ripples
          lines={[
            [244, 198, 14],
            [282, 204, 16],
            [304, 194, 10],
          ]}
          color={RIVER_LIGHT}
        />
      )}
      <path d="M208 186c20-4 40-3 60-1s36 1 52-2V186z" fill={murky ? "#b8ad8c" : "#c9c48e"} />
      <Cottonwood x={250} y={186} scale={0.42} soft wither={murky ? 0.8 : 0} />
      <Cottonwood x={300} y={186} scale={0.36} soft wither={murky ? 0.8 : 0} flip />
    </g>
  );
}

/** The low brick kitchen wing behind the café on the left, with its range flue and back sink. */
function KitchenWing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="27" y="138" width="5" height="30" fill={p.iron} />
      <path d="M25 138h9l-1-4h-7z" fill={p.iron} />
      <rect x="12" y="168" width="46" height="68" fill={p.brick} />
      <BrickCourses x={12} y={168} w={46} h={68} color={p.mortar} />
      <path d="M8 172L60 160V166L8 177Z" fill={p.roof} />
      <path d="M9 171.6L59 160" stroke="white" strokeWidth="0.6" opacity={worn ? 0.15 : 0.35} />
      <Sash
        x={20}
        y={184}
        w={20}
        h={16}
        frame={p.frame}
        state={worn ? "grime" : "clean"}
        muntins="vertical"
      >
        {!worn && (
          <>
            <rect x="20" y="184" width="20" height="16" fill={CREAM_SHADE} />
            <path d="M20 192h20" stroke={STEAMBOAT_SHADE} strokeWidth="0.6" />
            <Sink x={30} y={197} w={12} />
          </>
        )}
      </Sash>
      <rect x="17" y="202" width="26" height="2.6" rx="0.8" fill={p.coping} />
      <path d="M12 232h46" stroke={p.brickDark} strokeWidth="1.4" opacity="0.5" />
      {worn ? (
        <>
          <Boards x={20} y={184} w={20} h={16} />
          <path d="M27 138l2-5M34 134l-2 5" stroke={GRAY} strokeWidth="0.8" />
          <MissingShingles x={18} y={166} w={14} h={4} angle={-13} />
          <Grime streaks="M16 176v54M52 172v58" flecks={[[44, 214]]} />
          <path d="M46 222h6v-5h-6zM18 210h5v-4h-5z" fill={HOLE} opacity="0.55" />
        </>
      ) : (
        <WaterPipe d="M10 236v-26h4v-10" valve={[10, 222]} />
      )}
    </g>
  );
}

/** The frosted washroom window high on the kitchen wing, and its vent stack. */
function Washroom({ worn }: { worn?: boolean }) {
  return (
    <g>
      <rect x="51" y="146" width="2.6" height="20" fill={worn ? GRAY : "#7d7a74"} />
      <Sash
        x={44}
        y={176}
        w={9}
        h={8}
        frame={worn ? WORN.frame : NAVY}
        state={worn ? "grime" : "clean"}
        muntins="none"
        clear="#e6efee"
      >
        {!worn && (
          <>
            <rect x="44" y="176" width="9" height="8" fill="#e6efee" />
            <path d="M45.4 182.4h6.2" stroke={NAVY_LIGHT} strokeWidth="1.2" />
            <path
              d="M48.5 182.4v-3.2c0-1.2 1.6-1.2 1.6 0"
              stroke={CHROME}
              strokeWidth="0.8"
              fill="none"
            />
          </>
        )}
      </Sash>
      {worn ? (
        <CrackedPane x={44} y={176} w={9} h={8} />
      ) : (
        <path d="M50.6 146h4.6l-0.6-2h-3.4z" fill="#7d7a74" />
      )}
    </g>
  );
}

/** The one-story brick block: stepped parapet with cast-stone coping and the RIVERSIDE band. */
function Walls({ p, worn }: { p: Paint; worn?: boolean }) {
  const parapet = "M52 236V112H102V102H156V112H208V236Z";
  return (
    <g>
      <path d={parapet} fill={p.brick} />
      <BrickCourses x={52} y={102} w={156} h={134} color={p.mortar} />
      <rect x="52" y="112" width="7" height="124" fill={p.brickLight} opacity="0.35" />
      <rect x="201" y="112" width="7" height="124" fill={p.brickDark} opacity="0.35" />
      <path
        d="M50 112H102V102H156V112H210"
        stroke={p.coping}
        strokeWidth="3.4"
        fill="none"
        strokeLinejoin="miter"
      />
      <path
        d="M50 110.6H102M156 110.6H210M102 100.6H156"
        stroke={p.copingLight}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <path d="M54 136h152" stroke={p.coping} strokeWidth="2" />
      <rect x="66" y="117" width="126" height="16" rx="1.4" fill={p.band} />
      <rect
        x="66"
        y="117"
        width="126"
        height="16"
        rx="1.4"
        fill="none"
        stroke={p.copingLight}
        strokeWidth="0.9"
      />
      <path d="M69 119.6h120" stroke={p.bandLine} strokeWidth="0.6" opacity="0.8" />
      {[
        [104, 108],
        [129, 104],
        [154, 108],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="2" fill={p.coping} />
      ))}
      <rect x="52" y="200" width="156" height="36" fill={p.brickDark} opacity="0.12" />
      {worn && (
        <>
          <path d="M140 102h10l-2 4h-7z" fill="#d6dad3" />
          <path d="M60 112h9v3h-9zM188 112h10v4h-10z" fill="#d6dad3" />
          <path d="M140 106l-4 10 5 6-3 8" stroke={HOLE} strokeWidth="0.9" fill="none" />
          <path
            d="M70 146h8v4h-8zM190 168h7v4h-7zM60 214h8v4h-8zM100 128h6v3h-6z"
            fill={HOLE}
            opacity="0.5"
          />
          <Grime
            streaks="M74 134v60M118 134v14M184 134v66M200 116v100"
            flecks={[
              [88, 124],
              [168, 126],
            ]}
          />
          <ChippedPaint
            spots={[
              [74, 121, 0.6],
              [160, 124, 0.5],
            ]}
          />
        </>
      )}
    </g>
  );
}

function BandLettering({ worn }: { worn?: boolean }) {
  return (
    <text
      x="129"
      y="129.2"
      textAnchor="middle"
      fontSize="10"
      fontWeight="800"
      letterSpacing="1.6"
      fill={worn ? GRAY_LIGHT : STEAMBOAT}
      opacity={worn ? 0.6 : 1}
      fontFamily={SERIF}
    >
      {worn ? (
        <>
          RIVERS<tspan fillOpacity="0.16">I</tspan>DE
        </>
      ) : (
        "RIVERSIDE"
      )}
    </text>
  );
}

/** Counter, stools, pie case and menu board seen through a plate window starting at `x`. */
function DiningInterior({
  x,
  w,
  lit,
  pie,
}: {
  x: number;
  w: number;
  lit?: boolean;
  pie?: boolean;
}) {
  const y = WINDOW_Y;
  return (
    <g>
      <rect x={x} y={y} width={w} height={WINDOW_H} fill={lit ? "#f6e3c2" : "#d9cdb8"} />
      <rect x={x} y={y} width={w} height="7" fill={lit ? "#e8cfa4" : "#c9bca6"} />
      <path d={`M${x} ${y + 20}h${w}`} stroke={lit ? "#e2c79c" : "#c4b7a1"} strokeWidth="0.8" />
      <rect x={x} y={y + 27} width={w} height="3" fill={lit ? STEAMBOAT : GRAY_LIGHT} />
      <rect x={x} y={y + 30} width={w} height={WINDOW_H - 30} fill={lit ? BRICK_RED : "#9a8578"} />
      <path d={`M${x} ${y + 33}h${w}`} stroke={CHROME} strokeWidth="0.8" />
      {pie && (
        <g>
          <rect
            x={x + 6}
            y={y + 19}
            width="14"
            height="8"
            rx="1"
            fill="white"
            opacity="0.6"
            stroke={CHROME}
            strokeWidth="0.6"
          />
          <path
            d={`M${x + 8} ${y + 26}a3 1.6 0 0 1 6 0zM${x + 13} ${y + 26}a3 1.6 0 0 1 6 0z`}
            fill={GOLD}
          />
        </g>
      )}
      {[0.3, 0.55, 0.8].map((f) => (
        <g key={f}>
          <path d={`M${r2(x + w * f)} ${y + 34}v8`} stroke={CHROME} strokeWidth="1" />
          <ellipse
            cx={r2(x + w * f)}
            cy={y + 34}
            rx="3.2"
            ry="1.4"
            fill={lit ? BRICK_RED_DARK : GRAY}
          />
        </g>
      ))}
    </g>
  );
}

/** Plate windows, the navy door with its OPEN card, the navy tile bulkhead and the awning. */
function Storefront({ p, glow, worn }: { p: Paint; glow?: string; worn?: boolean }) {
  const lit = !worn;
  return (
    <g>
      {[LEFT_WINDOW, RIGHT_WINDOW].map(({ x, w }, i) => (
        <g key={x}>
          {lit && glow && <GlowSpot cx={x + w / 2} cy={WINDOW_Y + 18} r={34} glow={glow} />}
          <Sash
            x={x}
            y={WINDOW_Y}
            w={w}
            h={WINDOW_H}
            frame={p.frame}
            state={worn ? "grime" : "clean"}
            muntins="none"
          >
            <DiningInterior x={x} w={w} lit={lit} pie={i === 0} />
            {lit && (
              <>
                <rect
                  x={x}
                  y={WINDOW_Y}
                  width={w}
                  height={WINDOW_H}
                  fill={GLOW_SOFT}
                  opacity="0.28"
                />
                <Pendant x={x + w * 0.3} y={WINDOW_Y} len={4} lit />
                <Pendant x={x + w * 0.72} y={WINDOW_Y} len={4} lit />
              </>
            )}
          </Sash>
          <text
            x={x + w / 2}
            y={WINDOW_Y + 16}
            textAnchor="middle"
            fontSize="4.4"
            fontWeight="800"
            letterSpacing="0.2"
            fill={GOLD}
            stroke={BROWN}
            strokeWidth="0.3"
            paintOrder="stroke"
            opacity={worn ? 0.35 : 1}
            fontFamily={SERIF}
          >
            {i === 0 ? "PIE & COFFEE" : "CATFISH"}
          </text>
          <rect
            x={x - 4}
            y={WINDOW_Y + WINDOW_H + 3}
            width={w + 8}
            height="3"
            rx="0.8"
            fill={p.coping}
          />
          <rect
            x={x - 3}
            y={WINDOW_Y + WINDOW_H + 6}
            width={w + 6}
            height={236 - WINDOW_Y - WINDOW_H - 6}
            fill={p.bulkhead}
          />
          <path
            d={`M${x - 3} ${WINDOW_Y + WINDOW_H + 16}h${w + 6}M${x - 3} ${WINDOW_Y + WINDOW_H + 26}h${w + 6}`}
            stroke={worn ? GRAY : NAVY_LIGHT}
            strokeWidth="0.6"
            opacity="0.7"
          />
        </g>
      ))}
      <rect x="112" y="151" width="34" height="85" rx="1" fill={p.frame} />
      {lit && glow && <GlowSpot cx={129} cy={180} r={20} glow={glow} />}
      <rect x="115" y="154" width="28" height="82" fill={p.door} />
      <rect x="118" y="157" width="22" height="36" rx="1" fill={lit ? GLOW_SOFT : "#7d786e"} />
      {lit && <rect x="118" y="178" width="22" height="15" fill={GLOW_DEEP} opacity="0.3" />}
      <rect
        x="118"
        y="198"
        width="22"
        height="34"
        rx="1"
        fill="none"
        stroke={p.doorDark}
        strokeWidth="0.9"
      />
      <rect x="117" y="194.6" width="24" height="3" rx="1" fill={worn ? GRAY : CHROME} />
      <circle cx="138.6" cy="206" r="1.1" fill={worn ? GRAY : BRASS} />
      {lit && (
        <g transform="rotate(-4 129 172)">
          <path d="M126 162l3-3 3 3" stroke={BROWN} strokeWidth="0.4" fill="none" />
          <rect
            x="121.4"
            y="162"
            width="15.2"
            height="7"
            rx="1"
            fill={STEAMBOAT}
            stroke={BRICK_RED}
            strokeWidth="0.6"
          />
          <text
            x="129"
            y="167.3"
            textAnchor="middle"
            fontSize="4.4"
            fontWeight="800"
            letterSpacing="0.3"
            fill={BRICK_RED}
            fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
          >
            OPEN
          </text>
        </g>
      )}
      <StripedAwning
        x={60}
        y={140}
        w={138}
        h={11}
        stripes={15}
        a={NAVY}
        b={STEAMBOAT}
        lean={4}
        worn={worn}
        frame={p.coping}
      />
      {[64, 194].map((ax) => (
        <path key={ax} d={`M${ax} 151l-4 -9`} stroke={worn ? GRAY : CHROME} strokeWidth="0.9" />
      ))}
    </g>
  );
}

/** The narrow brick hallway wing out to the terrace: a half-glass door, transom and sconce. */
function Hallway({ p, glow, worn }: { p: Paint; glow?: string; worn?: boolean }) {
  const lit = !worn;
  return (
    <g>
      <rect x="206" y="150" width="28" height="86" fill={p.brick} />
      <BrickCourses x={206} y={150} w={28} h={86} color={p.mortar} />
      <path d="M204 150h32" stroke={p.coping} strokeWidth="3" />
      <rect x="211" y="174" width="18" height="42" rx="1" fill={p.frame} />
      {lit && glow && <GlowSpot cx={220} cy={186} r={18} glow={glow} />}
      <rect x="213" y="176" width="14" height="5" fill={lit ? GLOW_SOFT : "#7d786e"} />
      <rect x="213" y="182" width="14" height="34" fill={p.door} />
      <rect x="215" y="184" width="10" height="13" rx="0.6" fill={lit ? GLOW_SOFT : "#7d786e"} />
      {lit && (
        <>
          <rect x="215" y="190" width="10" height="7" fill={GLOW_DEEP} opacity="0.3" />
          <Pendant x={220} y={184} len={2} lit />
        </>
      )}
      <path d="M220 184v13M215 190.4h10" stroke={p.doorDark} strokeWidth="0.6" />
      <circle cx="224.6" cy="204" r="0.9" fill={worn ? GRAY : BRASS} />
      <GooseneckLight x={231} y={166} lit={lit} glow={glow} flip color={NAVY} />
      {worn && (
        <>
          <Boards x={213} y={184} w={14} h={24} />
          <Grime streaks="M210 156v70M230 160v50" />
          <path d="M208 170h6v3h-6z" fill={HOLE} opacity="0.5" />
        </>
      )}
    </g>
  );
}

/**
 * The plank terrace on pilings at the river bank, with a hemp rope rail between white posts and
 * two striped umbrella tables.
 */
function Terrace({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {[214, 240, 266, 292, 314].map((px, i) => (
        <rect
          key={px}
          x={px - 2}
          y="220"
          width="4"
          height="16"
          fill={p.deckDark}
          transform={worn && i === 2 ? `rotate(10 ${px} 220)` : undefined}
        />
      ))}
      <path d="M210 228h108" stroke={p.deckDark} strokeWidth="1.4" opacity="0.6" />
      <rect x="206" y="214" width="114" height="6" fill={p.deckLine} />
      <path
        d={Array.from({ length: 28 }, (_, i) => `M${208 + i * 4} 214v6`).join("")}
        stroke={p.deckDark}
        strokeWidth="0.5"
        opacity="0.7"
      />
      <rect x="206" y="211" width="114" height="3.4" fill={p.deck} />
      <path d="M206 211.4h114" stroke="white" strokeWidth="0.6" opacity={worn ? 0.15 : 0.5} />
      {worn && <path d="M246 211h14v9h-14zM288 214h8v6h-8z" fill={HOLE} opacity="0.75" />}
      {TERRACE_POSTS.map((px, i) => {
        const lean = worn && i === 2 ? 9 : 0;
        return (
          <g key={px} transform={lean ? `rotate(${lean} ${px} 212)` : undefined}>
            <rect x={px - 1.8} y="191" width="3.6" height="21" fill={p.post} />
            <rect x={px - 2.6} y="189" width="5.2" height="2.6" rx="1" fill={p.postShade} />
          </g>
        );
      })}
      {worn ? (
        <>
          <MooringLine x1={236} y1={196} x2={262} y2={196} sag={3} width={1.2} frayed />
          <Rope d="M262 196Q275 204 290 203" width={1.2} worn />
          <Rope d="M236 204q12 6 26 2" width={1.2} worn />
          <path d="M314 196c-1 6-2 10-1 14" stroke="#b3a283" strokeWidth="1.2" fill="none" />
        </>
      ) : (
        [0, 1, 2].map((i) => (
          <g key={i}>
            <Rope
              d={`M${TERRACE_POSTS[i]} 194Q${TERRACE_POSTS[i]! + 13} 200 ${TERRACE_POSTS[i + 1]} 194`}
              width={1.3}
            />
            <Rope
              d={`M${TERRACE_POSTS[i]} 203Q${TERRACE_POSTS[i]! + 13} 208 ${TERRACE_POSTS[i + 1]} 203`}
              width={1.1}
            />
          </g>
        ))
      )}
    </g>
  );
}

/** The rooftop sign box on its iron frame, with the neon CAFÉ tubing dark or lit. */
function RooftopSign({
  p,
  worn,
  lit,
  neon,
}: {
  p: Paint;
  worn?: boolean;
  lit?: boolean;
  neon?: string;
}) {
  const tilt = worn ? "rotate(-4 129 92)" : undefined;
  const common = {
    x: 129,
    y: 84,
    textAnchor: "middle" as const,
    fontSize: 23,
    fontWeight: 800,
    letterSpacing: 1.5,
    fontFamily: SERIF,
  };
  return (
    <g>
      <path d="M104 102V88M154 102V88M104 96l50-6M154 96l-50-6" stroke={p.iron} strokeWidth="1.6" />
      <g transform={tilt}>
        <rect x="88" y="58" width="82" height="32" rx="3" fill={p.signRim} />
        <rect x="90.6" y="60.6" width="76.8" height="26.8" rx="2" fill={p.signBox} />
        {[93, 165].map((cx) => (
          <circle key={cx} cx={cx} cy="63" r="0.9" fill={worn ? GRAY : BRASS} />
        ))}
        {lit ? (
          <g>
            <rect
              x="93"
              y="63"
              width="72"
              height="22"
              rx="1.4"
              fill="none"
              stroke={NEON}
              strokeWidth="2.4"
              filter={neon ? `url(#${neon})` : undefined}
              opacity="0.8"
            />
            <rect
              x="93"
              y="63"
              width="72"
              height="22"
              rx="1.4"
              fill="none"
              stroke={NEON_CORE}
              strokeWidth="0.6"
            />
            {neon && (
              <text {...common} fill={NEON} stroke={NEON} strokeWidth="3" filter={`url(#${neon})`}>
                CAFÉ
              </text>
            )}
            <text {...common} fill="none" stroke={NEON} strokeWidth="1.9">
              CAFÉ
            </text>
            <text {...common} fill="none" stroke={NEON_CORE} strokeWidth="0.7">
              CAFÉ
            </text>
          </g>
        ) : (
          <g>
            <path
              d={worn ? "M93 85V63h40M147 63h18v22H120" : "M93 63h72v22H93z"}
              stroke={GRAY}
              strokeWidth="1"
              fill="none"
              opacity="0.7"
            />
            <text {...common} fill="none" stroke={GRAY} strokeWidth="1.3" opacity="0.75">
              {worn ? (
                <>
                  C<tspan strokeOpacity="0.2">A</tspan>F
                  <tspan dy="3" rotate="14">
                    É
                  </tspan>
                </>
              ) : (
                "CAFÉ"
              )}
            </text>
          </g>
        )}
        {worn && (
          <>
            <path
              d="M160 62l5 4-2 5M92 80l4 2"
              stroke={HOLE}
              strokeWidth="0.7"
              fill="none"
              opacity="0.7"
            />
            <path d="M96 88v8M160 88v6" stroke="#8a5a3a" strokeWidth="1.6" opacity="0.5" />
          </>
        )}
      </g>
    </g>
  );
}

function SandwichBoard({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="9" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 7} ${y}l2-18h10l2 18`} stroke={WOOD_DARK} strokeWidth="1.4" fill="none" />
      <rect x={x - 7.4} y={y - 19} width="14.8" height="13.4" rx="1" fill={NAVY} />
      <rect x={x - 6.4} y={y - 18} width="12.8" height="11.4" rx="0.8" fill={STEAMBOAT} />
      <text
        x={x}
        y={y - 13.4}
        textAnchor="middle"
        fontSize="3.1"
        fontWeight="800"
        fill={BRICK_RED}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        CATFISH
      </text>
      <text
        x={x}
        y={y - 9.2}
        textAnchor="middle"
        fontSize="2.8"
        fontWeight="800"
        fill={NAVY}
        fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
      >
        SUPPER 75¢
      </text>
    </g>
  );
}

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <CobbleRows d={WALK} worn />
      <path d="M10 236H312" stroke={GRAY} strokeWidth="1.2" />
      <path
        d="M40 240l6 4 5-1 4 5M150 238l-3 6 4 4M232 241l7 3 3 6M286 239l-4 7"
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path d="M96 242h12l1 6h-13zM262 244h9l-1 5h-8z" fill="#8a8070" />
      <g {...clutter}>
        <Overgrowth x={54} y={236} h={46} />
        <Overgrowth x={204} y={236} h={36} flip />
        <ScrubTuft x={22} y={238} s={0.8} />
        <ScrubTuft x={100} y={244} s={0.6} flip />
        <ScrubTuft x={150} y={240} s={0.55} />
        <ScrubTuft x={240} y={238} s={0.7} flip />
        <ScrubTuft x={300} y={240} s={0.8} />
        <PrairieTuft x={70} y={250} s={0.8} dry />
        <PrairieTuft x={192} y={250} s={0.7} dry flip />
        <PrairieTuft x={268} y={250} s={0.8} dry />
        <Barrel x={170} y={250} s={0.9} worn tipped />
        <path d="M120 248c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <path d="M206 249l8-2 3 3-9 2z" fill={GRAY_LIGHT} />
        <Bollard x={34} y={250} worn />
        <g transform="translate(280 248) rotate(-8)">
          <UmbrellaTable x={0} y={0} s={0.7} worn />
        </g>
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
      <RooftopSign p={FRESH} lit neon={neon} />
      {[LEFT_WINDOW, RIGHT_WINDOW].map(({ x, w }) => (
        <rect key={x} x={x} y={WINDOW_Y} width={w} height={WINDOW_H} fill={GLOW} opacity="0.18" />
      ))}
      <StringLights x1={234} y1={152} x2={314} y2={189} sag={3} count={9} lit glow={glow} />
      <StringLights x1={236} y1={191} x2={314} y2={191} sag={2} count={7} lit glow={glow} r={1} />
      <UmbrellaTable x={252} y={211} s={1} a={BRICK_RED} b={STEAMBOAT} lit glow={glow} />
      <UmbrellaTable x={295} y={211} s={1} a={NAVY} b={STEAMBOAT} lit glow={glow} />
      <SandwichBoard x={160} y={250} />
      <Bollard x={34} y={250} />
      <MooringLine x1={34} y1={240.6} x2={8} y2={246} sag={1.4} width={1.2} />
      <RopeCoil x={52} y={250} s={0.8} />
      <Barrel x={190} y={250} s={0.9} />
      <Barrel x={202} y={250} s={0.8} />
      {[
        [88, 247],
        [224, 247],
      ].map(([px, py]) => (
        <g key={px}>
          <ellipse cx={px} cy={py! + 3} rx="7" ry="1.6" fill={SHADOW} />
          <path d={`M${px! - 5} ${py}h10l-1.4 3.6h-7.2z`} fill={BRICK_RED} />
          <circle cx={px! - 2.4} cy={py! - 2} r="2.6" fill={COTTONWOOD} />
          <circle cx={px! + 2} cy={py! - 2.6} r="2.8" fill={COTTONWOOD_DARK} />
          <circle cx={px! - 0.4} cy={py! - 4.4} r="1.2" fill={GOLD} />
        </g>
      ))}
    </g>
  );
}

/**
 * Building 16, the first of Riverton: a one-story 1950s brick café on the wharf street with a
 * stepped cast-stone parapet, a navy RIVERSIDE band, plate windows under a navy-and-white
 * awning, a kitchen wing with its range flue, a hallway out to a plank terrace over the river
 * bank with a hemp rope rail, and a rooftop sign box. Run-down it is boarded and streaked with a
 * ghost-lettered band, a torn awning, dead neon and a broken terrace; restored, the neon CAFÉ
 * sign glows over warm-lit windows and the striped umbrella tables are strung with lights.
 */
export function RiversideCafe({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <BuildingSvg name="Riverside Café" ids={ids} svg={svg}>
      <RiverView murky />
      <g {...layer(6)}>
        <RiverView />
      </g>
      <KitchenWing p={WORN} worn />
      <Washroom worn />
      <Hallway p={WORN} worn />
      <Walls p={WORN} worn />
      <BandLettering worn />
      <RooftopSign p={WORN} worn />
      <g {...until(1)}>
        <Storefront p={WORN} worn />
        <Boards x={66} y={160} w={36} h={36} />
        <Boards x={156} y={160} w={36} h={36} />
        <Boards x={118} y={160} w={22} h={60} />
        <g transform="rotate(-6 129 188)">
          <rect x="118" y="183" width="22" height="9" rx="1" fill={CREAM_SHADE} />
          <text
            x="129"
            y="189.4"
            textAnchor="middle"
            fontSize="4.4"
            fontWeight="800"
            letterSpacing="0.2"
            fill={BRICK_RED_DARK}
            fontFamily="Figtree, ui-sans-serif, system-ui, sans-serif"
          >
            CLOSED
          </text>
        </g>
      </g>
      <Terrace p={WORN} worn />

      <g {...overlay(3)}>
        <KitchenWing p={FRESH} />
      </g>
      <g {...overlay(4)}>
        <Washroom />
      </g>
      <g {...overlay(2)}>
        <Hallway p={FRESH} glow={glow} />
      </g>
      <g {...overlay(5)}>
        <Walls p={FRESH} />
        <BandLettering />
        <RooftopSign p={FRESH} />
      </g>
      <g {...overlay(1)}>
        <Storefront p={FRESH} glow={glow} />
      </g>
      <g {...layer(5)}>
        <WallSpeaker x={188} y={WINDOW_Y + 5} r={3} />
        <WallSpeaker x={70} y={WINDOW_Y + 5} r={3} />
        <g transform={`translate(${RIGHT_WINDOW.x + 6} ${WINDOW_Y + 21})`}>
          <rect x="0" y="0" width="10" height="6" rx="1.6" fill="#8a5a3a" />
          <rect x="1.2" y="1" width="4.6" height="4" rx="0.8" fill={GOLD} opacity="0.85" />
          <circle cx="7.8" cy="2.2" r="0.8" fill={CREAM_LIGHT} />
          <circle cx="7.8" cy="4.2" r="0.8" fill={CREAM_LIGHT} />
        </g>
        <SoundWaves x={193} y={WINDOW_Y + 5} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={84} y={WINDOW_Y + 1.6} r={2.6} />
      </g>
      <g {...overlay(6)}>
        <Terrace p={FRESH} />
        <UmbrellaTable x={252} y={211} s={1} a={BRICK_RED} b={STEAMBOAT} />
        <UmbrellaTable x={295} y={211} s={1} a={NAVY} b={STEAMBOAT} />
        <SpeakerHorn x={312} y={186} dir={-1} s={0.5} />
      </g>
      <g {...layer(8)}>
        <HeatDetector x={26} y={185.6} r={2.4} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet glow={glow} neon={neon} />
      </g>
    </BuildingSvg>
  );
}
