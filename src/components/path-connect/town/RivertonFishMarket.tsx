import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  ChippedPaint,
  CrackedPane,
  MissingShingles,
  Overgrowth,
  ScrubTuft,
} from "./cedar-hollow-kit";
import {
  AQUA,
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  WATER,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  BuildingSvg,
  GlowSpot,
  Grime,
  Intercom,
  NeonWord,
  Pendant,
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WaterPipe,
} from "./parts";
import {
  BRICK_RED,
  BRICK_RED_DARK,
  BRICK_RED_LIGHT,
  NAVY,
  NAVY_DARK,
  NAVY_LIGHT,
  RIVER,
  RIVER_DARK,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import { Barrel, Bollard, CargoCrate, CobbleRows, PrairieTuft, SANS, SERIF } from "./riverton-kit";

const FRESH = {
  brick: BRICK_RED,
  brickDark: BRICK_RED_DARK,
  brickLight: BRICK_RED_LIGHT,
  mortar: "#e3c3ad",
  coping: STEAMBOAT_SHADE,
  copingLight: STEAMBOAT,
  band: NAVY,
  bandLine: NAVY_LIGHT,
  trim: NAVY,
  cold: STEAMBOAT_SHADE,
  coldLight: STEAMBOAT,
  coldDark: "#cfc5b4",
  porch: STEAMBOAT,
  porchShade: STEAMBOAT_SHADE,
  porchRoof: RIVER_DARK,
  screen: "#9fb0ab",
  iron: "#4a4d52",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const STEEL = "#c9ccd0";
const STEEL_WORN = "#a7a49c";
const NEON_BLUE = "#6fd3ff";
const NEON_BLUE_CORE = "#e6f8ff";
const ICE = "#dff1f5";
const WALK = "M10 236H312L316 252H4Z";

const OPEN = { x: 76, y: 146, w: 128, h: 90 };
const PORCH_POSTS = [218, 240, 262, 284] as const;
const PENDANTS = [100, 140, 180] as const;
const FISH_ON_ICE = [86, 99, 112, 125, 138, 151, 164, 177, 190] as const;

/* ---------------------------------------------------------------------------------------------
 * Cold room
 * -------------------------------------------------------------------------------------------*/

/** The rooftop refrigeration condenser: a finned box with its fan, running or rusted still. */
function Condenser({ worn }: { worn?: boolean }) {
  const body = worn ? STEEL_WORN : STEEL;
  return (
    <g>
      <rect x="18" y="141" width="26" height="13" rx="1" fill={body} />
      <path
        d={Array.from({ length: 8 }, (_, i) => `M${20 + i * 1.6} 143v9`).join("")}
        stroke={worn ? GRAY : "#9aa0a6"}
        strokeWidth="0.5"
      />
      <circle cx="37" cy="147.5" r="4.6" fill={worn ? "#8f8b82" : "#8a9096"} />
      <path
        d={worn ? "M37 147.5l3 -3M37 147.5l-1 4" : "M37 143.4v8.2M32.9 147.5h8.2"}
        stroke={worn ? "#6f6a62" : CHROME}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M44 150h4v8" stroke={worn ? "#8a5a3a" : CHROME} strokeWidth="0.9" fill="none" />
      {worn && <path d="M18 150h10" stroke="#8a5a3a" strokeWidth="2" opacity="0.5" />}
    </g>
  );
}

/** The white-painted brick ice house with a stenciled ICE, its walk-in door and ice chute. */
function ColdRoom({ p, worn }: { p: Paint; worn?: boolean }) {
  const steel = worn ? STEEL_WORN : CHROME;
  return (
    <g>
      <rect x="12" y="158" width="52" height="78" fill={p.cold} />
      <BrickCourses x={12} y={158} w={52} h={78} color={p.coldDark} opacity={0.6} />
      <rect x="12" y="158" width="5" height="78" fill={p.coldLight} opacity="0.5" />
      <rect x="10" y="154" width="56" height="5" rx="1" fill={p.coldDark} />
      <path d="M10 154.6h56" stroke={p.coldLight} strokeWidth="0.8" />
      <text
        x="36"
        y="178"
        textAnchor="middle"
        fontSize="13"
        fontWeight="800"
        letterSpacing="2"
        fill={worn ? GRAY : NAVY}
        opacity={worn ? 0.5 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            I<tspan fillOpacity="0.18">C</tspan>E
          </>
        ) : (
          "ICE"
        )}
      </text>
      <rect x="20" y="186" width="28" height="50" rx="1.4" fill={steel} />
      <g transform={worn ? "rotate(4 22 236)" : undefined}>
        <rect x="22" y="188" width="24" height="48" rx="1" fill={worn ? "#b9b5ab" : "#f2f0ea"} />
        <rect
          x="24"
          y="190"
          width="20"
          height="44"
          rx="0.8"
          fill="none"
          stroke={steel}
          strokeWidth="0.6"
        />
        <rect x="40" y="206" width="5" height="4" rx="1" fill={worn ? GRAY : "#8f8f8f"} />
        <path d="M45 208h2.4" stroke={worn ? GRAY : "#8f8f8f"} strokeWidth="1.6" />
        <path d="M22 196h4M22 226h4" stroke={worn ? GRAY : "#8f8f8f"} strokeWidth="2.2" />
      </g>
      {worn && <path d="M46 188v48" stroke={HOLE} strokeWidth="1.6" opacity="0.6" />}
      <rect x="52" y="186" width="10" height="9" rx="0.8" fill={steel} />
      <rect x="53.2" y="187.2" width="7.6" height="6.6" fill={worn ? DIM : "#e9eef0"} />
      <path d="M53.2 190.5h7.6" stroke={steel} strokeWidth="0.8" />
      <path d="M53 198l8 0-1 3h-6z" fill={worn ? GRAY : WOOD} />
      {worn && (
        <>
          <Grime streaks="M16 162v66M60 162v24M58 200v30" flecks={[[28, 168]]} />
          <path d="M14 214h6v4h-6zM50 172h6v4h-6z" fill={HOLE} opacity="0.45" />
          <path d="M53.2 187.2l7.6 6.6" stroke={HOLE} strokeWidth="0.6" />
          <path
            d="M22 210c4 2 6 6 4 12"
            stroke="#8a5a3a"
            strokeWidth="1.4"
            fill="none"
            opacity="0.5"
          />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Market house
 * -------------------------------------------------------------------------------------------*/

/** The brick market house: stepped parapet with cast-stone coping and the navy name band. */
function MarketWalls({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M62 236V108H110V98H170V108H218V236Z" fill={p.brick} />
      <BrickCourses x={62} y={98} w={156} h={138} color={p.mortar} />
      <rect x="62" y="108" width="7" height="128" fill={p.brickLight} opacity="0.35" />
      <rect x="211" y="108" width="7" height="128" fill={p.brickDark} opacity="0.35" />
      <path
        d="M60 108H110V98H170V108H220"
        stroke={p.coping}
        strokeWidth="3.4"
        fill="none"
        strokeLinejoin="miter"
      />
      <path
        d="M60 106.6H110M170 106.6H220M110 96.6H170"
        stroke={p.copingLight}
        strokeWidth="0.8"
        opacity="0.7"
      />
      <rect x="132" y="100.6" width="16" height="6" rx="0.6" fill={p.coping} />
      <text
        x="140"
        y="105.4"
        textAnchor="middle"
        fontSize="4.6"
        fontWeight="800"
        letterSpacing="0.4"
        fill={worn ? GRAY : BRICK_RED_DARK}
        opacity={worn ? 0.5 : 0.9}
        fontFamily={SERIF}
      >
        1911
      </text>
      <rect x="72" y="113" width="136" height="15" rx="1.4" fill={p.band} />
      <rect
        x="72"
        y="113"
        width="136"
        height="15"
        rx="1.4"
        fill="none"
        stroke={p.copingLight}
        strokeWidth="0.9"
      />
      <path d="M75 115.6h130" stroke={p.bandLine} strokeWidth="0.6" opacity="0.8" />
      <path d="M64 132h152" stroke={p.coping} strokeWidth="2" />
      <rect x="62" y="200" width="156" height="36" fill={p.brickDark} opacity="0.12" />
      <rect x={OPEN.x - 4} y={OPEN.y - 4} width={OPEN.w + 8} height={OPEN.h + 4} fill={p.trim} />
      {[OPEN.x - 4, OPEN.x + OPEN.w].map((px) => (
        <rect key={px} x={px} y={OPEN.y + 10} width="4" height="2" fill={p.coping} opacity="0.6" />
      ))}
      {worn && (
        <>
          <path d="M152 98h10l-2 4h-7z" fill="#d6dad3" />
          <path d="M66 108h9v3h-9zM202 108h10v4h-10z" fill="#d6dad3" />
          <path d="M152 102l-4 9 5 4" stroke={HOLE} strokeWidth="0.9" fill="none" />
          <path
            d="M80 134h8v4h-8zM196 136h7v4h-7zM66 214h6v4h-6zM212 180h5v4h-5z"
            fill={HOLE}
            opacity="0.5"
          />
          <Grime
            streaks="M84 128v14M196 128v14M66 116v110M214 112v110"
            flecks={[
              [96, 120],
              [176, 122],
            ]}
          />
          <ChippedPaint
            spots={[
              [80, 117, 0.6],
              [190, 120, 0.5],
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
      x="140"
      y="123.6"
      textAnchor="middle"
      fontSize="7.4"
      fontWeight="800"
      letterSpacing="0.7"
      fill={worn ? GRAY_LIGHT : STEAMBOAT}
      opacity={worn ? 0.6 : 1}
      fontFamily={SERIF}
    >
      {worn ? (
        <>
          RIVERTON F<tspan fillOpacity="0.14">I</tspan>SH MARK<tspan fillOpacity="0.14">E</tspan>T
        </>
      ) : (
        "RIVERTON FISH MARKET"
      )}
    </text>
  );
}

/** A channel catfish (or a pale buffalo fish) lying on the ice, head left. */
function Fish({
  x,
  y,
  tilt,
  pale,
  s = 1.4,
}: {
  x: number;
  y: number;
  tilt: number;
  pale?: boolean;
  s?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <path
        d="M-5 0c2-2.2 6-2.2 8 0-2 2.2-6 2.2-8 0zM3 0l3-2v4z"
        fill={pale ? "#b7a98c" : "#8e989a"}
      />
      <path
        d="M-4 0.6c2 1 5 1 7 0"
        stroke={pale ? "#d9ccb0" : "#c3cacb"}
        strokeWidth="0.5"
        fill="none"
      />
      <circle cx="-3.2" cy="-0.4" r="0.45" fill={BROWN} />
      {!pale && <path d="M-5 0l-1.6 -1M-5 0.2l-1.6 0.8" stroke="#6f777a" strokeWidth="0.3" />}
    </g>
  );
}

/** The open market front: white tile, the chalk price board, a trophy catfish and the ice bed. */
function MarketInterior({ lit }: { lit?: boolean }) {
  const { x, y, w } = OPEN;
  return (
    <g>
      <rect x={x} y={y} width={w} height={OPEN.h} fill={lit ? "#eef0ea" : "#c9ccc4"} />
      <path
        d={
          Array.from({ length: 10 }, (_, i) => `M${x} ${y + 6 + i * 6}h${w}`).join("") +
          Array.from({ length: 21 }, (_, i) => `M${x + 6 + i * 6} ${y}v60`).join("")
        }
        stroke={lit ? "#dcdfd8" : "#b5b8b0"}
        strokeWidth="0.5"
      />
      <rect x={x} y={y + 50} width={w} height="3" fill={lit ? RIVER : "#8f978c"} />
      <rect x="86" y="158" width="40" height="22" rx="1" fill={WOOD_DARK} />
      <rect x="87.6" y="159.6" width="36.8" height="18.8" rx="0.6" fill="#33403a" />
      {(
        [
          ["CATFISH", "39¢", 165.4],
          ["BUFFALO", "25¢", 170.4],
          ["CRAPPIE", "49¢", 175.4],
        ] as const
      ).map(([fish, price, ty]) => (
        <g key={fish}>
          <text x="90" y={ty} fontSize="3.6" fontWeight="700" fill={CREAM_LIGHT} fontFamily={SANS}>
            {fish}
          </text>
          <text
            x="122"
            y={ty}
            textAnchor="end"
            fontSize="3.6"
            fontWeight="700"
            fill={GOLD}
            fontFamily={SANS}
          >
            {price}
          </text>
        </g>
      ))}
      <g transform="translate(0 8)">
        <rect x="134" y="152" width="26" height="11" rx="5.5" fill={WOOD} />
        <path d="M137 157.5c4-3.4 13-3.4 17 0-4 3.4-13 3.4-17 0zM154 157.5l4-3v6z" fill="#7d878a" />
        <circle cx="140" cy="157" r="0.6" fill={BROWN} />
        <path d="M137 157.5l-2-1.4M137 157.8l-2 1" stroke="#5d6466" strokeWidth="0.4" />
      </g>
      <path d="M170 146v9" stroke={BROWN} strokeWidth="0.6" />
      <circle cx="170" cy="159" r="4.2" fill={CHROME} stroke={GRAY} strokeWidth="0.6" />
      <circle cx="170" cy="159" r="3" fill={lit ? "#fbfaf4" : "#d9d6cc"} />
      <path d="M170 159l1.8-1.8" stroke={BRICK_RED} strokeWidth="0.6" />
      <path
        d="M170 163.2v3M165 166.6h10l-1.2 2.4h-7.6z"
        stroke={GRAY}
        strokeWidth="0.4"
        fill={CHROME}
      />
      <rect x="182" y="150" width="16" height="26" rx="0.6" fill={lit ? "#cfd7d3" : "#a9aea6"} />
      <path
        d="M184 150v26M188 150v26M192 150v26M196 150v26"
        stroke={lit ? "#b8c3be" : "#959a92"}
        strokeWidth="1.4"
      />
      <text
        x="190"
        y="148.6"
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        fill={NAVY}
        fontFamily={SANS}
      >
        COLD
      </text>
      <path d="M78 214L202 214L202 202L78 206Z" fill={lit ? ICE : "#c3cdc9"} />
      <path d="M78 206L202 202" stroke="white" strokeWidth="0.8" opacity="0.7" />
      {FISH_ON_ICE.map((fx, i) => (
        <Fish key={fx} x={fx} y={r2(207.6 - i * 0.4)} tilt={i % 2 ? -6 : 4} pale={i % 3 === 0} />
      ))}
      {[96, 144, 172].map((lx) => (
        <path key={lx} d={`M${lx} 210l2-4 2 4`} fill="#7f9a58" />
      ))}
      <rect x={x} y="214" width={w} height="22" fill={STEAMBOAT_SHADE} />
      <path d={`M${x} 214h${w}M${x} 220h${w}`} stroke={CHROME} strokeWidth="0.8" />
      <rect x={x} y="222" width={w} height="14" fill={NAVY} opacity="0.85" />
      <path
        d={Array.from({ length: 8 }, (_, i) => `M${x + 8 + i * 16} 222v14`).join("")}
        stroke={NAVY_LIGHT}
        strokeWidth="0.6"
        opacity="0.6"
      />
    </g>
  );
}

/** The rolled-down steel shutter with rust streaks and a hand-lettered CLOSED board. */
function RollShutter() {
  const { x, y, w, h } = OPEN;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#a3a49e" />
      <path
        d={Array.from({ length: 22 }, (_, i) => `M${x} ${y + 3 + i * 4}h${w}`).join("")}
        stroke="#8a8b85"
        strokeWidth="1"
      />
      <path
        d="M120 170l20 30M150 154l-10 18M188 176v40"
        stroke="#8a5a3a"
        strokeWidth="2"
        opacity="0.45"
      />
      <path
        d="M176 222c6-2 10 0 14 4M90 200c4 4 4 10 0 14"
        stroke={HOLE}
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
      <path d="M160 230h18l-2 6h-14z" fill={HOLE} opacity="0.6" />
      <Boards x={88} y={176} w={40} h={30} />
      <g transform="rotate(-5 160 190)">
        <rect x="148" y="184" width="26" height="10" rx="1" fill={CREAM_SHADE} />
        <text
          x="161"
          y="191"
          textAnchor="middle"
          fontSize="5"
          fontWeight="800"
          letterSpacing="0.3"
          fill={BRICK_RED_DARK}
          fontFamily={SANS}
        >
          CLOSED
        </text>
      </g>
    </g>
  );
}

/** The shutter rolled up into its navy hood, and warm market light on the tile. */
function MarketLit({ glow }: { glow: string }) {
  const { x, y, w } = OPEN;
  return (
    <g>
      <MarketInterior lit />
      <rect x={x} y={y} width={w} height="56" fill={GLOW_SOFT} opacity="0.22" />
      <GlowSpot cx={140} cy={180} r={60} glow={glow} />
      {PENDANTS.map((px) => (
        <Pendant key={px} x={px} y={y + 3} len={2} lit />
      ))}
      <rect x={x - 2} y={y - 1} width={w + 4} height="5" rx="1" fill={NAVY_DARK} />
      <path d={`M${x} ${y + 1.4}h${w}`} stroke={NAVY_LIGHT} strokeWidth="0.6" />
    </g>
  );
}

/** The rooftop neon FISH sign in a rounded navy box, with a leaping catfish beside the word. */
function FishSign({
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
  const fish = "M156 82c3-5 9.6-5 13.6 0-4 5-10.6 5-13.6 0zM169.6 82l5-4v8z";
  return (
    <g>
      <path d="M120 98V90M160 98V90M120 96l40-5M160 96l-40-5" stroke={p.iron} strokeWidth="1.4" />
      <g transform={worn ? "rotate(4 140 80)" : undefined}>
        <rect x="100" y="64" width="80" height="28" rx="14" fill={lit ? NAVY_DARK : "#6f7378"} />
        <rect
          x="100"
          y="64"
          width="80"
          height="28"
          rx="14"
          fill="none"
          stroke={lit ? STEAMBOAT : GRAY_LIGHT}
          strokeWidth="1.6"
        />
        <rect
          x="103.4"
          y="67.4"
          width="73.2"
          height="21.2"
          rx="10.6"
          fill="none"
          stroke={lit ? NEON_BLUE : GRAY}
          strokeWidth={lit ? 1 : 0.6}
          strokeDasharray={worn ? "18 6 30 10" : undefined}
          opacity={lit ? 0.7 : 0.6}
        />
        {lit ? (
          <NeonWord
            x={127}
            y={85}
            text="FISH"
            size={16}
            spacing={1.4}
            lit
            neon={neon}
            tube={NEON_BLUE}
            core={NEON_BLUE_CORE}
          />
        ) : (
          <text
            x="127.7"
            y="85"
            textAnchor="middle"
            fontSize="16"
            fontWeight="800"
            letterSpacing="1.4"
            fill="none"
            stroke={GRAY}
            strokeWidth="1.3"
            opacity="0.75"
            fontFamily={SERIF}
          >
            {worn ? (
              <>
                F<tspan strokeOpacity="0.2">I</tspan>S
                <tspan dy="2.6" rotate="12">
                  H
                </tspan>
              </>
            ) : (
              "FISH"
            )}
          </text>
        )}
        {lit && neon && (
          <path
            d={fish}
            fill="none"
            stroke={NEON_BLUE}
            strokeWidth="2.6"
            filter={`url(#${neon})`}
          />
        )}
        <path d={fish} fill="none" stroke={lit ? NEON_BLUE : GRAY} strokeWidth={lit ? 1.4 : 1} />
        {lit && <path d={fish} fill="none" stroke={NEON_BLUE_CORE} strokeWidth="0.5" />}
        {lit &&
          [
            [176.6, 78, 1],
            [178.4, 74, 0.8],
            [177.6, 70.6, 0.6],
          ].map(([bx, by, br]) => (
            <circle
              key={by}
              cx={bx}
              cy={by}
              r={br}
              fill="none"
              stroke={NEON_BLUE_CORE}
              strokeWidth="0.5"
            />
          ))}
        {worn && (
          <path
            d="M174 70l4 6-3 4M106 84l4 2"
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
            opacity="0.7"
          />
        )}
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Sun porch and washroom
 * -------------------------------------------------------------------------------------------*/

/** The picnic table on the sun porch with a red-checked oilcloth. */
function PicnicTable({ worn }: { worn?: boolean }) {
  return (
    <g>
      <path
        d="M232 214l4-10M266 214l-4-10"
        stroke={worn ? "#8d7c66" : WOOD_DARK}
        strokeWidth="1.4"
      />
      <rect x="228" y="202" width="42" height="3" fill={worn ? "#b9ae9c" : BRICK_RED} />
      {!worn && (
        <path
          d={Array.from({ length: 7 }, (_, i) => `M${230 + i * 6} 202v3`).join("")}
          stroke={STEAMBOAT}
          strokeWidth="2"
        />
      )}
      <rect x="226" y="209" width="46" height="2" fill={worn ? "#8d7c66" : WOOD} />
    </g>
  );
}

/** The screened sun porch off the market's river side, under a green shed roof. */
function SunPorch({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="218" y="168" width="66" height="46" fill={p.screen} opacity={worn ? 0.45 : 0.6} />
      <PicnicTable worn={worn} />
      <path
        d={Array.from({ length: 11 }, (_, i) => `M218 ${170 + i * 4}h66`).join("")}
        stroke={worn ? GRAY : "#8a9a95"}
        strokeWidth="0.3"
        opacity="0.6"
      />
      <path d="M214 160L308 168V174L214 166Z" fill={p.porchRoof} />
      <path d="M214 160L308 168" stroke="white" strokeWidth="0.6" opacity={worn ? 0.15 : 0.35} />
      <rect x="218" y="214" width="66" height="22" fill={p.porch} />
      <path d="M218 220h66M218 226h66M218 232h66" stroke={p.porchShade} strokeWidth="0.8" />
      <rect x="216" y="212" width="70" height="3" rx="0.6" fill={p.porchShade} />
      {PORCH_POSTS.map((px, i) => (
        <rect
          key={px}
          x={px - 1.8}
          y={r2(161 + ((px - 214) / 94) * 8)}
          width="3.6"
          height={r2(53 - ((px - 214) / 94) * 8)}
          fill={p.porch}
          transform={worn && i === 2 ? `rotate(5 ${px} 214)` : undefined}
        />
      ))}
      <path d="M218 190h66" stroke={p.porch} strokeWidth="1.4" />
      {worn && (
        <>
          <path
            d="M222 176l12 26M246 172l8 14M268 194l-4 16"
            stroke={HOLE}
            strokeWidth="0.7"
            opacity="0.6"
          />
          <path d="M244 174h14v14h-14zM270 196l10 2-4 12z" fill={HOLE} opacity="0.3" />
          <MissingShingles x={240} y={161} w={22} h={4} angle={5} />
          <path d="M226 220h8v4h-8z" fill={HOLE} opacity="0.5" />
        </>
      )}
    </g>
  );
}

/** The board washroom at the far end of the porch, with a frosted window and vent stack. */
function Washroom({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="298" y="156" width="2.6" height="14" fill={worn ? GRAY : "#7d7a74"} />
      <rect x="284" y="170" width="22" height="66" fill={p.porch} />
      <path
        d="M284 176h22M284 182h22M284 188h22M284 194h22M284 200h22M284 206h22"
        stroke={p.porchShade}
        strokeWidth="0.9"
      />
      <path d="M306 170v66" stroke={p.trim} strokeWidth="1.4" />
      <Sash
        x={290}
        y={178}
        w={10}
        h={9}
        frame={p.trim}
        state={worn ? "grime" : "clean"}
        muntins="none"
        clear="#e6efee"
      />
      <rect x="288" y="214" width="14" height="22" rx="0.6" fill={p.trim} />
      <circle cx="299.6" cy="225" r="0.8" fill={worn ? GRAY : BRASS} />
      <rect x="290" y="208" width="10" height="4" rx="0.6" fill={p.porchShade} />
      <text
        x="295"
        y="211.2"
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        fill={worn ? GRAY : NAVY}
        fontFamily={SANS}
      >
        REST
      </text>
      {worn ? (
        <>
          <CrackedPane x={290} y={178} w={10} h={9} />
          <Boards x={288} y={214} w={14} h={20} />
          <path d="M298 156l2-4M301 154l-2 3" stroke={GRAY} strokeWidth="0.7" />
        </>
      ) : (
        <path d="M297.6 156h3.4l-0.4-2h-2.6z" fill="#7d7a74" />
      )}
    </g>
  );
}

/** The stainless fish-cleaning table in front of the porch, with its gooseneck tap. */
function CleaningSink({ worn }: { worn?: boolean }) {
  const steel = worn ? STEEL_WORN : CHROME;
  return (
    <g transform={worn ? "rotate(-3 294 236)" : undefined}>
      <ellipse cx="292" cy="236.6" rx="18" ry="2" fill={SHADOW} />
      <path
        d="M278 236v-14M306 236v-14M278 230h28"
        stroke={worn ? GRAY : "#8f8f8f"}
        strokeWidth="1.4"
      />
      <rect x="274" y="218" width="36" height="5" rx="1" fill={steel} />
      <rect x="288" y="219" width="14" height="3" rx="1" fill={worn ? DIM : "#c9d8dc"} />
      <rect x="276" y="214" width="2" height="4" fill={steel} />
      {worn ? (
        <path d="M296 219v-4" stroke="#8a5a3a" strokeWidth="1.2" />
      ) : (
        <>
          <path d="M296 219v-7c0-2 4-2 4 0v2" stroke={WATER} strokeWidth="1.2" fill="none" />
          <path d="M300 215c-0.6 1-0.6 1.6 0 2 0.6-0.4 0.6-1 0-2z" fill={AQUA} />
          <Fish x={282} y={216.6} tilt={-4} s={1.1} />
          <path d="M279 218l6-2h-6z" fill={STEEL} />
          <WaterPipe d="M309 236v-12h-4" valve={[309, 230]} />
          <rect x="282" y="230" width="8" height="6" rx="0.8" fill="#9aa0a2" />
          <path d="M282 231h8" stroke={CHROME} strokeWidth="0.6" />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Street
 * -------------------------------------------------------------------------------------------*/

/** A wooden fish box packed with ice, stenciled with the catch. */
function FishBox({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <ellipse cx={x + 9} cy={y + 0.6} rx="11" ry="1.8" fill={SHADOW} />
      <rect x={x} y={y - 9} width="18" height="9" fill={WOOD} />
      <path d={`M${x} ${y - 6}h18M${x} ${y - 3}h18`} stroke={WOOD_DARK} strokeWidth="0.5" />
      <path d={`M${x + 1} ${y - 9}c3-3 13-3 16 0z`} fill={ICE} />
      <Fish x={x + 6} y={y - 9.6} tilt={-8} s={0.9} />
      <Fish x={x + 12} y={y - 10} tilt={6} s={0.9} pale />
      <text
        x={x + 9}
        y={y - 3.4}
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        fill={NAVY_DARK}
        fontFamily={SANS}
      >
        {label}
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
        d="M40 240l6 4 5-1 4 5M150 238l-3 6 4 4M232 241l7 3 3 6"
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path d="M100 242h12l1 6h-13zM256 244h9l-1 5h-8z" fill="#8a8070" />
      <g {...clutter}>
        <Overgrowth x={64} y={236} h={40} />
        <Overgrowth x={216} y={236} h={30} flip />
        <ScrubTuft x={18} y={238} s={0.8} />
        <ScrubTuft x={112} y={244} s={0.6} flip />
        <ScrubTuft x={172} y={240} s={0.6} />
        <PrairieTuft x={70} y={250} s={0.8} dry />
        <PrairieTuft x={250} y={250} s={0.7} dry flip />
        <PrairieTuft x={300} y={248} s={0.7} dry />
        <Barrel x={238} y={248} s={0.9} worn tipped />
        <CargoCrate x={140} y={250} w={14} h={10} worn />
        <g transform="translate(196 246)">
          <ellipse cx="0" cy="0" rx="8" ry="3.4" fill="none" stroke="#3a3530" strokeWidth="2.6" />
          <ellipse cx="0" cy="-0.4" rx="4" ry="1.4" fill="#6f6d5f" />
        </g>
        <path d="M120 248c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <path d="M84 246l10 -2 2 3-10 2z" fill={GRAY_LIGHT} />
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
      <FishSign p={FRESH} lit neon={neon} />
      <GlowSpot cx={140} cy={78} r={46} glow={glow} />
      <path
        d="M84 206L196 203"
        stroke={AQUA}
        strokeWidth="3"
        opacity="0.7"
        filter={`url(#${neon})`}
      />
      <path d="M78 214L202 214L202 202L78 206Z" fill={ICE} opacity="0.35" />
      <rect x={OPEN.x} y="214" width={OPEN.w} height="2" fill={AQUA} opacity="0.5" />
      <GlowSpot cx={140} cy={208} r={44} glow={glow} />
      <rect x={OPEN.x} y={OPEN.y} width={OPEN.w} height="60" fill={GLOW} opacity="0.1" />
      <FishBox x={222} y={250} label="CATFISH" />
      <FishBox x={242} y={251} label="BUFFALO" />
      <Barrel x={30} y={250} s={0.9} />
      <Bollard x={300} y={250} />
      <g>
        <ellipse cx="98" cy="250.6" rx="9" ry="1.8" fill={SHADOW} />
        <path d="M90 249h16l-2-8h-12z" fill="#9aa0a2" />
        <path d="M91 243h14" stroke={CHROME} strokeWidth="0.8" />
        <path d="M92 241c3-3 9-3 12 0z" fill={ICE} />
      </g>
      {[
        [168, 247],
        [56, 247],
      ].map(([px, py]) => (
        <g key={px}>
          <ellipse cx={px} cy={py! + 3} rx="7" ry="1.6" fill={SHADOW} />
          <path d={`M${px! - 5} ${py}h10l-1.4 3.6h-7.2z`} fill={BRICK_RED} />
          <circle cx={px! - 2.4} cy={py! - 2} r="2.6" fill="#7f9a58" />
          <circle cx={px! + 2} cy={py! - 2.6} r="2.8" fill="#617c45" />
          <circle cx={px! - 0.4} cy={py! - 4.4} r="1.2" fill={GOLD} />
        </g>
      ))}
    </g>
  );
}

/**
 * Building 18: Riverton Fish Market, a 1911 brick market house on the wharf street with a
 * stepped cast-stone parapet and a navy name band, an open front onto a tiled market hall and a
 * slanted ice bed of channel catfish and buffalo, a white-painted ICE cold room with its rooftop
 * condenser, a screened sun porch under a green shed roof and a stainless fish-cleaning table.
 * Run-down the shutter is rolled down and boarded, the awning hangs in tatters and the neon is
 * dead; restored, the neon FISH sign glows blue over a striped awning and the ice counter shines.
 */
export function RivertonFishMarket({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const awning = { x: 70, y: 132, w: 140, h: 12, stripes: 15, a: RIVER, b: STEAMBOAT, lean: 4 };

  return (
    <BuildingSvg name="Riverton Fish Market" ids={ids} svg={svg}>
      <SunPorch p={WORN} worn />
      <Washroom p={WORN} worn />
      <Condenser worn />
      <ColdRoom p={WORN} worn />
      <MarketWalls p={WORN} worn />
      <BandLettering worn />
      <FishSign p={WORN} worn />
      <MarketInterior />
      <CleaningSink worn />
      <g {...until(1)}>
        <RollShutter />
      </g>

      <g {...overlay(2)}>
        <SunPorch p={FRESH} />
        <rect x="218" y="168" width="66" height="44" fill={GLOW_SOFT} opacity="0.4" />
        {[229, 251, 273].map((px) => (
          <Pendant key={px} x={px} y={r2(162 + ((px - 214) / 94) * 8)} len={5} lit />
        ))}
        <GlowSpot cx={251} cy={190} r={34} glow={glow} />
      </g>
      <g {...overlay(4)}>
        <Washroom p={FRESH} />
        <rect x="290" y="178" width="10" height="9" fill={GLOW_SOFT} opacity="0.7" />
        <g transform="translate(295.4 185.6) scale(0.5)">
          <Sink x={0} y={0} w={12} />
        </g>
      </g>
      <g {...overlay(3)}>
        <CleaningSink />
      </g>
      <g {...overlay(7)}>
        <Condenser />
        <ColdRoom p={FRESH} />
      </g>
      <g {...overlay(5)}>
        <MarketWalls p={FRESH} />
        <BandLettering />
        <FishSign p={FRESH} />
        <SpeakerHorn x={66} y={140} dir={-1} s={0.55} />
      </g>
      <g {...overlay(1)}>
        <MarketLit glow={glow} />
      </g>
      <g {...layer(6)}>
        <Intercom x={212} y={196} s={0.5} />
        <SoundWaves x={216} y={196} s={0.35} />
      </g>
      <g {...layer(7)}>
        <SmokeAlarm x={160} y={OPEN.y + 4.6} r={2.4} />
      </g>
      <g {...until(8)}>
        <StripedAwning {...awning} worn frame={WORN.coping} />
      </g>
      <g {...layer(8)}>
        <StripedAwning {...awning} frame={FRESH.coping} />
        {[74, 206].map((ax) => (
          <path key={ax} d={`M${ax} 144l-4 -9`} stroke={CHROME} strokeWidth="0.9" />
        ))}
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet glow={glow} neon={neon} />
        <AlarmBell x={57} y={208} s={0.36} />
        <path d="M54 156v-4h6v4z" fill={NAVY} />
        <circle cx="57" cy="150.4" r="2" fill="#e8483a" />
        <GlowSpot cx={57} cy={150.4} r={6} glow={glow} />
        <text
          x="57"
          y="217.4"
          textAnchor="middle"
          fontSize="2.2"
          fontWeight="800"
          fill={BRICK_RED_DARK}
          fontFamily={SANS}
        >
          ALARM
        </text>
      </g>
    </BuildingSvg>
  );
}
