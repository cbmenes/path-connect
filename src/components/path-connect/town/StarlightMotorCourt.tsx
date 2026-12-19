import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { ChippedPaint, CrackedPane } from "./cedar-hollow-kit";
import {
  AQUA,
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
  WATER,
} from "./palette";
import {
  AlarmBell,
  Boards,
  GlowSpot,
  Grime,
  Intercom,
  Pendant,
  Sash,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
import {
  CABIN_BLUE,
  CABIN_MINT,
  CABIN_PINK,
  CABIN_YELLOW,
  DESERT_SAND_DARK,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  DUSK_PINK,
  DUSK_PINK_DARK,
  MESA,
  MESA_DARK,
  MESA_LIGHT,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";
import {
  CactusPot,
  DeadNeon,
  DesertBuildingSvg,
  DesertGrass,
  FinnedSedan,
  NEON_ROSE,
  NEON_TURQUOISE,
  NeonStar,
  PricklyPear,
  SANS,
  SERIF,
  Sagebrush,
  SandDrift,
  Starburst,
  Tumbleweed,
} from "./sagebrush-flats-kit";

const FRESH = {
  stucco: STUCCO,
  stuccoShade: STUCCO_SHADE,
  slab: DESERT_TURQUOISE,
  slabDark: DESERT_TURQUOISE_DARK,
  slabLight: DESERT_TURQUOISE_LIGHT,
  door: DESERT_TURQUOISE_DARK,
  roof: MESA,
  roofDark: MESA_DARK,
  roofLight: MESA_LIGHT,
  mint: CABIN_MINT,
  pink: CABIN_PINK,
  yellow: CABIN_YELLOW,
  blue: CABIN_BLUE,
  trim: CREAM_LIGHT,
  board: DESERT_TURQUOISE_DARK,
  boardRim: CREAM_LIGHT,
  arrow: DUSK_PINK,
  arrowDark: DUSK_PINK_DARK,
  pole: "#d4d6d4",
  poleDark: "#a9adab",
  coping: "#efe6d6",
  gravel: "#e8dcc6",
  gravelDark: "#d6c6a8",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";

const G = 234;
const CABIN_W = 46;
const CABINS = [148, 202, 256] as const;
const EAVE = 188;
const PEAK = 166;
const CABIN_DOOR = { dx: 5, y: 200, w: 10 };
const CABIN_WIN = { dx: 19, y: 198, w: 14, h: 16 };
const CABIN_BATH = { dx: 37, y: 197, w: 5, h: 7 };
const OFFICE = { x: 62, r: 138, top: 164 };
const CAFE = { x: 70, y: 180, w: 40, h: 34 };
const OFFICE_DOOR = { x: 116, y: 184, w: 15 };
const LAMPS = [142, 197, 251, 308] as const;
const POOL =
  "M176 251c0-6 10-8 24-8 10 0 16 3 26 3 14 0 30-2 34 4 4 7-10 12-30 12-14 0-20-3-30-3-14 0-24-2-24-8z";

/** Ghost the letter at `ghost` when worn; otherwise the plain word. */
function Worded({ text, ghost, worn }: { text: string; ghost: number; worn?: boolean }) {
  if (!worn) return <>{text}</>;
  return (
    <>
      {text.slice(0, ghost)}
      <tspan fillOpacity="0.14">{text[ghost]}</tspan>
      {text.slice(ghost + 1)}
    </>
  );
}

/* ---------------------------------------------------------------------------------------------
 * The pole sign
 * -------------------------------------------------------------------------------------------*/

const BOARD_D = "M6 58L96 46L93 92L9 100Z";
const BOARD_IN = "M10.4 61.4L92.2 50.4L89.6 88.6L13.2 95.8Z";
const ARROW_D = "M14 104H74V98L90 111L74 124V118H14L20 111Z";
const ARROW_BULBS = Array.from({ length: 9 }, (_, i) => r2(20 + i * 6.6));

/** Neon tube lettering with italic support: a halo, the tube and a pale core. */
function NeonLetters({
  text,
  x,
  y,
  size,
  italic,
  spacing,
  font,
  tube,
  core,
  neon,
}: {
  text: string;
  x: number;
  y: number;
  size: number;
  italic?: boolean;
  spacing?: number;
  font: string;
  tube: string;
  core: string;
  neon?: string;
}) {
  const common = {
    x,
    y,
    textAnchor: "middle" as const,
    fontSize: size,
    fontWeight: 800,
    fontStyle: italic ? "italic" : undefined,
    letterSpacing: spacing,
    fontFamily: font,
  };
  return (
    <g>
      {neon && (
        <text {...common} fill={tube} stroke={tube} strokeWidth="3" filter={`url(#${neon})`}>
          {text}
        </text>
      )}
      <text {...common} fill="none" stroke={tube} strokeWidth="1.8">
        {text}
      </text>
      <text {...common} fill="none" stroke={core} strokeWidth="0.6">
        {text}
      </text>
    </g>
  );
}

/**
 * The roadside pole sign: a canted turquoise board with Starlight in script neon over MOTOR
 * COURT, a Googie star and starburst on top, and below it the bulb-lined VACANCY arrow
 * pointing at the office.
 */
function PoleSign({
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
  return (
    <g transform={worn ? "rotate(-3 26 236)" : undefined}>
      <ellipse cx="26" cy="236.4" rx="8" ry="1.6" fill={SHADOW} />
      <rect x="23" y="52" width="6" height="184" fill={p.pole} />
      <rect x="23" y="52" width="1.8" height="184" fill="white" opacity={worn ? 0.15 : 0.45} />
      <rect x="21" y="226" width="10" height="10" rx="1" fill={p.poleDark} />
      {worn && <path d="M25 140v20M27 190v16" stroke="#8a5a3a" strokeWidth="1.4" opacity="0.5" />}

      <g transform={worn ? "rotate(-5 50 74)" : undefined}>
        {lit && glow && <GlowSpot cx={50} cy={74} r={62} glow={glow} />}
        <path d={BOARD_D} fill={p.boardRim} />
        <path d={BOARD_IN} fill={p.board} />
        <path d="M11 92l78 -7" stroke={p.slabLight} strokeWidth="0.8" opacity={worn ? 0.2 : 0.6} />
        <g transform="rotate(-7 50 74)">
          {lit ? (
            <NeonLetters
              text="Starlight"
              x={50}
              y={79}
              size={19}
              italic
              font={SERIF}
              tube={NEON_TURQUOISE.tube}
              core={NEON_TURQUOISE.core}
              neon={neon}
            />
          ) : worn ? (
            <DeadNeon x={50} y={79} text="Starlight" size={19} ghost={4} font={SERIF} italic />
          ) : (
            <text
              x="50"
              y="79"
              textAnchor="middle"
              fontSize="19"
              fontWeight="800"
              fontStyle="italic"
              fontFamily={SERIF}
              fill="none"
              stroke={GRAY_LIGHT}
              strokeWidth="1.2"
              opacity="0.85"
            >
              Starlight
            </text>
          )}
          <text
            x="50.7"
            y="90"
            textAnchor="middle"
            fontSize="6.4"
            fontWeight="800"
            letterSpacing="1.4"
            fontFamily={SANS}
            fill={lit ? CREAM_LIGHT : worn ? GRAY_LIGHT : CREAM_SHADE}
            opacity={worn ? 0.65 : 1}
          >
            <Worded text="MOTOR COURT" ghost={7} worn={worn} />
          </text>
        </g>
        {worn && (
          <>
            <path
              d="M84 52l-5 9 5 4M14 88l6 -3"
              stroke={HOLE}
              strokeWidth="0.8"
              fill="none"
              opacity="0.7"
            />
            <path d="M66 90l10 -1 1 6 -10 1z" fill="#8a5a3a" opacity="0.4" />
          </>
        )}
      </g>

      <path d="M88 47V38" stroke={p.poleDark} strokeWidth="1.4" />
      <NeonStar
        x={worn ? 92 : 88}
        y={worn ? 36 : 32}
        r={8}
        lit={lit}
        neon={neon}
        tube={NEON_ROSE.tube}
        core={NEON_ROSE.core}
        broken={worn}
      />
      {!worn && <Starburst x={16} y={50} r={7} color={p.slab} lit={lit} />}

      <path d="M29 108h-3M29 116h-3" stroke={p.poleDark} strokeWidth="1.6" />
      <g transform={worn ? "rotate(16 26 108)" : undefined}>
        {lit && glow && <ellipse cx="52" cy="111" rx="44" ry="20" fill={`url(#${glow})`} />}
        <path d={ARROW_D} fill={p.arrow} stroke={p.trim} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M18 106H72" stroke={p.arrowDark} strokeWidth="0.8" opacity="0.5" />
        {lit && neon && (
          <path
            d={ARROW_D}
            fill="none"
            stroke={NEON_ROSE.tube}
            strokeWidth="3"
            filter={`url(#${neon})`}
          />
        )}
        {lit && <path d={ARROW_D} fill="none" stroke={NEON_ROSE.core} strokeWidth="0.5" />}
        {ARROW_BULBS.map((bx, i) =>
          worn && i % 3 === 1 ? (
            <circle key={bx} cx={bx} cy="101" r="0.5" fill={HOLE} opacity="0.6" />
          ) : (
            <circle
              key={bx}
              cx={bx}
              cy="101"
              r="0.9"
              fill={lit ? GLOW_SOFT : worn ? DIM : GRAY_LIGHT}
            />
          ),
        )}
        {lit ? (
          <NeonLetters
            text="VACANCY"
            x={47.4}
            y={114}
            size={8}
            spacing={0.8}
            font={SANS}
            tube={NEON_ROSE.tube}
            core={NEON_ROSE.core}
            neon={neon}
          />
        ) : (
          <text
            x="47.4"
            y="114"
            textAnchor="middle"
            fontSize="8"
            fontWeight="800"
            letterSpacing="0.8"
            fontFamily={SANS}
            fill={worn ? GRAY : CREAM_LIGHT}
            opacity={worn ? 0.85 : 0.95}
          >
            {worn ? (
              <>
                VAC<tspan fillOpacity="0.18">A</tspan>NCY
              </>
            ) : (
              "VACANCY"
            )}
          </text>
        )}
      </g>
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Office and café
 * -------------------------------------------------------------------------------------------*/

/** Lulu's little café through the plate window: counter, stools, coffee urn and pie case. */
function Cafe({ lit }: { lit?: boolean }) {
  const { x, y, w, h } = CAFE;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={lit ? "#f6e3c3" : "#dacdb8"} />
      <rect x={x} y={y + 2} width={w} height="3" fill={lit ? DUSK_PINK : "#b8a69c"} opacity="0.8" />
      <rect x={x + 3} y={y + 7} width="12" height="8" rx="0.6" fill={lit ? "#3f4a44" : "#6f6a62"} />
      <path
        d={`M${x + 4.6} ${y + 9.4}h7M${x + 4.6} ${y + 11.4}h5M${x + 4.6} ${y + 13.4}h7`}
        stroke={CREAM_LIGHT}
        strokeWidth="0.5"
        opacity="0.8"
      />
      <rect x={x + 20} y={y + 9} width="6" height="9" rx="2" fill={lit ? CHROME : GRAY_LIGHT} />
      <path d={`M${x + 21} ${y + 9}h4v-1.4h-4z`} fill={lit ? GRAY : DIM} />
      <rect
        x={x + 30}
        y={y + 11}
        width="8"
        height="7"
        rx="0.8"
        fill={lit ? "#e6efee" : "#c4c4bc"}
      />
      <path d={`M${x + 31} ${y + 15.4}h6`} stroke={lit ? MESA : GRAY} strokeWidth="1.4" />
      <rect x={x} y={y + 18} width={w} height="3" fill={lit ? CREAM_LIGHT : GRAY_LIGHT} />
      <rect x={x} y={y + 21} width={w} height={h - 21} fill={lit ? DESERT_TURQUOISE : "#93a8a5"} />
      <path
        d={`M${x} ${y + 24}h${w}`}
        stroke={lit ? CHROME : GRAY_LIGHT}
        strokeWidth="0.8"
        opacity="0.8"
      />
      {[x + 7, x + 19, x + 31].map((sx) => (
        <g key={sx}>
          <path d={`M${sx} ${y + h - 6}v6`} stroke={lit ? CHROME : GRAY} strokeWidth="1" />
          <rect
            x={sx - 3.4}
            y={y + h - 9}
            width="6.8"
            height="3"
            rx="1.4"
            fill={lit ? MESA : "#a6948a"}
          />
        </g>
      ))}
    </g>
  );
}

/** The stucco office and café under an up-swept turquoise roof slab. */
function Office({ p, worn }: { p: Paint; worn?: boolean }) {
  const glass = worn ? "grime" : "clean";
  return (
    <g>
      <rect
        x={OFFICE.x}
        y={OFFICE.top}
        width={OFFICE.r - OFFICE.x}
        height={G - OFFICE.top}
        fill={p.stucco}
      />
      <rect
        x={OFFICE.x}
        y={OFFICE.top}
        width="5"
        height={G - OFFICE.top}
        fill={p.stuccoShade}
        opacity="0.7"
      />
      <rect x={OFFICE.x} y={G - 8} width={OFFICE.r - OFFICE.x} height="8" fill={p.stuccoShade} />
      <path d={`M54 166L146 150V158L54 174Z`} fill={p.slab} />
      <path d={`M54 174L146 158L144 161L58 176Z`} fill={p.slabDark} />
      <path
        d="M54 166.4L146 150.4"
        stroke={p.slabLight}
        strokeWidth="1"
        opacity={worn ? 0.25 : 0.8}
      />
      <rect x="128" y="132" width="4" height="22" fill={p.stuccoShade} />
      <rect x="126.6" y="130" width="6.8" height="3" rx="0.8" fill={p.stucco} />
      <Sash
        x={CAFE.x}
        y={CAFE.y}
        w={CAFE.w}
        h={CAFE.h}
        frame={p.slabDark}
        state={glass}
        muntins="vertical"
      >
        {!worn && <Cafe />}
      </Sash>
      <rect
        x={CAFE.x - 4}
        y={CAFE.y + CAFE.h + 3}
        width={CAFE.w + 8}
        height="3"
        rx="0.8"
        fill={p.stuccoShade}
      />
      <text
        x={CAFE.x + CAFE.w / 2}
        y={CAFE.y - 5}
        textAnchor="middle"
        fontSize="6.2"
        fontWeight="800"
        fontStyle="italic"
        letterSpacing="0.6"
        fontFamily={SERIF}
        fill={p.roof}
        opacity={worn ? 0.55 : 1}
      >
        <Worded text="Café" ghost={1} worn={worn} />
      </text>
      <rect
        x={OFFICE_DOOR.x - 2}
        y={OFFICE_DOOR.y - 2}
        width={OFFICE_DOOR.w + 4}
        height={G - OFFICE_DOOR.y + 2}
        rx="1"
        fill={p.slabDark}
      />
      <rect
        x={OFFICE_DOOR.x}
        y={OFFICE_DOOR.y}
        width={OFFICE_DOOR.w}
        height={G - OFFICE_DOOR.y}
        fill={p.door}
      />
      <rect
        x={OFFICE_DOOR.x + 2.4}
        y={OFFICE_DOOR.y + 3}
        width={OFFICE_DOOR.w - 4.8}
        height="22"
        rx="0.6"
        fill={worn ? DIM : "#d3e8e3"}
      />
      <circle cx={OFFICE_DOOR.x + OFFICE_DOOR.w - 3} cy="212" r="0.9" fill={worn ? GRAY : BRASS} />
      <rect
        x={OFFICE_DOOR.x - 3}
        y={OFFICE_DOOR.y - 11}
        width={OFFICE_DOOR.w + 6}
        height="7"
        rx="1"
        fill={p.roof}
      />
      <text
        x={OFFICE_DOOR.x + OFFICE_DOOR.w / 2 + 0.2}
        y={OFFICE_DOOR.y - 5.8}
        textAnchor="middle"
        fontSize="4.2"
        fontWeight="800"
        letterSpacing="0.4"
        fontFamily={SANS}
        fill={p.trim}
        opacity={worn ? 0.6 : 1}
      >
        <Worded text="OFFICE" ghost={3} worn={worn} />
      </text>
      {worn && (
        <>
          <path
            d="M80 170l-3 8 4 6M134 196l-3 8 2 6M66 200l4 6"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          <path d="M64 206h9v8h-9zM96 222h12v8H96z" fill="#d9c8ac" />
          <path d="M112 152l10 -2 1 4 -10 2z" fill="#8a8a82" opacity="0.7" />
          <Grime streaks="M70 178v40M112 176v50M136 168v58" flecks={[[96, 170]]} />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Cabins
 * -------------------------------------------------------------------------------------------*/

/** One cabin's room through its window: a chenille bed, a lamp and a little framed print. */
function Room({ x, lit }: { x: number; lit?: boolean }) {
  const wx = x + CABIN_WIN.dx;
  const { y, w, h } = CABIN_WIN;
  return (
    <g>
      <rect x={wx} y={y} width={w} height={h} fill={lit ? "#f6e3c3" : "#d9cdb9"} />
      <rect
        x={wx + 1}
        y={y + 3}
        width="5"
        height="4"
        rx="0.4"
        fill={lit ? DESERT_TURQUOISE : GRAY}
      />
      <rect x={wx} y={y + h - 6} width={w} height="6" fill={lit ? DUSK_PINK : "#b8a69c"} />
      <path d={`M${wx} ${y + h - 6}h${w}`} stroke={CREAM_LIGHT} strokeWidth="0.8" opacity="0.7" />
      <path d={`M${wx + 10} ${y + h - 6}v-3`} stroke={BROWN} strokeWidth="0.6" />
      <path
        d={`M${wx + 8} ${y + h - 9}h4l-0.8 -2.4h-2.4z`}
        fill={lit ? CABIN_YELLOW : GRAY_LIGHT}
      />
    </g>
  );
}

function Cabin({
  x,
  wall,
  p,
  worn,
  n,
}: {
  x: number;
  wall: string;
  p: Paint;
  worn?: boolean;
  n: number;
}) {
  const glass = worn ? "grime" : "clean";
  const r = x + CABIN_W;
  const mid = x + CABIN_W / 2;
  return (
    <g>
      <ellipse cx={mid} cy={G + 0.6} rx={CABIN_W * 0.6} ry="2" fill={SHADOW} />
      <rect x={x} y={EAVE} width={CABIN_W} height={G - EAVE} fill={wall} />
      <rect x={r - 5} y={EAVE} width="5" height={G - EAVE} fill={BROWN} opacity="0.08" />
      <rect x={x - 1} y={G - 4} width={CABIN_W + 2} height="4" fill={p.stuccoShade} />
      <path d={`M${x - 5} ${EAVE + 1}L${mid} ${PEAK}L${r + 5} ${EAVE + 1}Z`} fill={p.roof} />
      <path d={`M${x + 1} ${EAVE}L${mid} ${PEAK + 5}L${r - 1} ${EAVE}Z`} fill={wall} />
      <path
        d={`M${x - 5} ${EAVE + 1}L${mid} ${PEAK}L${r + 5} ${EAVE + 1}`}
        stroke={p.roofLight}
        strokeWidth="1"
        fill="none"
        opacity={worn ? 0.2 : 0.7}
      />
      <path
        d={`M${x - 5} ${EAVE + 1}L${mid} ${PEAK}L${r + 5} ${EAVE + 1}`}
        stroke={p.roofDark}
        strokeWidth="2.4"
        fill="none"
        opacity="0.5"
        transform="translate(0 1.6)"
      />
      <circle cx={mid} cy={EAVE - 8} r="3.4" fill={p.trim} />
      <text
        x={mid}
        y={EAVE - 6.4}
        textAnchor="middle"
        fontSize="4.6"
        fontWeight="800"
        fontFamily={SANS}
        fill={p.door}
        opacity={worn ? 0.5 : 1}
      >
        {n}
      </text>
      <rect
        x={x + CABIN_DOOR.dx - 1.4}
        y={CABIN_DOOR.y - 1.4}
        width={CABIN_DOOR.w + 2.8}
        height={G - CABIN_DOOR.y - 2.6}
        rx="0.8"
        fill={p.trim}
      />
      <rect
        x={x + CABIN_DOOR.dx}
        y={CABIN_DOOR.y}
        width={CABIN_DOOR.w}
        height={G - CABIN_DOOR.y - 4}
        fill={p.door}
      />
      <path
        d={`M${x + CABIN_DOOR.dx + 2} ${CABIN_DOOR.y + 4}h6v8h-6zM${x + CABIN_DOOR.dx + 2} ${CABIN_DOOR.y + 15}h6v8h-6z`}
        stroke={p.slabDark}
        strokeWidth="0.6"
        fill="none"
        opacity="0.7"
      />
      <circle
        cx={x + CABIN_DOOR.dx + CABIN_DOOR.w - 2}
        cy={CABIN_DOOR.y + 15}
        r="0.8"
        fill={worn ? GRAY : BRASS}
      />
      <Sash
        x={x + CABIN_WIN.dx}
        y={CABIN_WIN.y}
        w={CABIN_WIN.w}
        h={CABIN_WIN.h}
        frame={p.trim}
        state={glass}
        muntins="none"
      >
        {!worn && <Room x={x} />}
      </Sash>
      <path
        d={`M${x + CABIN_WIN.dx - 4} ${CABIN_WIN.y - 3}h${CABIN_WIN.w + 8}l-2 -5h${-CABIN_WIN.w - 4}z`}
        fill={p.slab}
      />
      <path
        d={`M${x + CABIN_WIN.dx - 2} ${CABIN_WIN.y - 6}v3M${x + CABIN_WIN.dx + 3} ${CABIN_WIN.y - 7}v4M${x + CABIN_WIN.dx + 8} ${CABIN_WIN.y - 7}v4M${x + CABIN_WIN.dx + 13} ${CABIN_WIN.y - 7}v4`}
        stroke={p.slabLight}
        strokeWidth="0.8"
        opacity={worn ? 0.2 : 0.7}
      />
      <Sash
        x={x + CABIN_BATH.dx}
        y={CABIN_BATH.y}
        w={CABIN_BATH.w}
        h={CABIN_BATH.h}
        frame={p.trim}
        state={glass}
        muntins="none"
        clear="#e6efee"
      />
      <rect
        x={x + CABIN_DOOR.dx - 3}
        y={G - 3}
        width={CABIN_DOOR.w + 6}
        height="3"
        fill={p.coping}
      />
      {worn && (
        <>
          <g transform={`rotate(${n === 2 ? 38 : -38} ${x + (n === 2 ? 32 : 13)} ${EAVE - 7})`}>
            <path
              d={`M${x + (n === 2 ? 27 : 8)} ${EAVE - 8}l3 -1.6 3 1 4 -1v4l-3 1.2-4 -0.6-3 1z`}
              fill="#8f7f6c"
            />
            <path
              d={`M${x + (n === 2 ? 28 : 9)} ${EAVE - 6.4}h8`}
              stroke="#b5a48c"
              strokeWidth="0.6"
            />
          </g>
          <path
            d={`M${x + 4} ${EAVE + 6}l3 6-2 4M${r - 6} ${EAVE + 10}l-2 7 3 5`}
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
            opacity="0.6"
          />
          <ChippedPaint
            spots={[
              [x + 36, EAVE + 26, 0.5],
              [x + 4, G - 16, 0.45],
            ]}
          />
          <Grime streaks={`M${x + 18} ${EAVE + 4}v40M${r - 3} ${EAVE + 2}v40`} />
          <CrackedPane x={x + CABIN_BATH.dx} y={CABIN_BATH.y} w={CABIN_BATH.w} h={CABIN_BATH.h} />
        </>
      )}
    </g>
  );
}

/** The run-down cabins' boarded windows, a sprung screen door and a dead porch lamp. */
function CabinShutters({ x, n }: { x: number; n: number }) {
  return (
    <g>
      {n !== 2 && <Boards x={x + CABIN_WIN.dx} y={CABIN_WIN.y} w={CABIN_WIN.w} h={CABIN_WIN.h} />}
      {n === 2 && (
        <CrackedPane x={x + CABIN_WIN.dx} y={CABIN_WIN.y} w={CABIN_WIN.w} h={CABIN_WIN.h} />
      )}
      {n === 3 && (
        <g transform={`rotate(-14 ${x + CABIN_DOOR.dx} ${CABIN_DOOR.y})`}>
          <rect
            x={x + CABIN_DOOR.dx}
            y={CABIN_DOOR.y}
            width={CABIN_DOOR.w}
            height={G - CABIN_DOOR.y - 5}
            fill="none"
            stroke="#a99c86"
            strokeWidth="1.4"
          />
          <path
            d={`M${x + CABIN_DOOR.dx} ${CABIN_DOOR.y + 14}h${CABIN_DOOR.w}`}
            stroke="#a99c86"
            strokeWidth="1"
          />
        </g>
      )}
      <PorchLamp x={x + CABIN_DOOR.dx + CABIN_DOOR.w + 2.6} broken={n === 1} />
    </g>
  );
}

/** The globe porch lamp beside a cabin door. */
function PorchLamp({
  x,
  lit,
  glow,
  broken,
}: {
  x: number;
  lit?: boolean;
  glow?: string;
  broken?: boolean;
}) {
  const y = CABIN_DOOR.y + 2;
  return (
    <g>
      {lit && glow && <GlowSpot cx={x} cy={y + 2} r={14} glow={glow} />}
      <rect x={x - 1} y={y + 1.6} width="2" height="2.4" fill={lit ? BRASS : GRAY} />
      {broken ? (
        <path d={`M${x - 1.4} ${y + 1.6}l0.6 -2 0.8 1 0.8 -1.4 0.8 2.4z`} fill={DIM} />
      ) : (
        <circle cx={x} cy={y} r="2" fill={lit ? GLOW_SOFT : DIM} />
      )}
      {lit && <circle cx={x} cy={y} r="1" fill={GLOW_DEEP} />}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Courtyard
 * -------------------------------------------------------------------------------------------*/

function Courtyard({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M40 234H314Q316 248 300 262H50Q36 250 40 234Z" fill={p.gravel} />
      <path d="M40 234H314" stroke={p.gravelDark} strokeWidth="1.2" />
      <path
        d="M60 244h2M88 254h2M120 248h2M150 258h2M268 246h2M296 254h2M140 240h2M110 258h2"
        stroke={p.gravelDark}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M66 234l-2 12h10l2 -12" fill={p.coping} />
      <path d={POOL} fill={p.coping} transform="translate(-2 -2) scale(1.01)" />
      {worn && (
        <path
          d="M96 238l4 6-3 4M286 238l-4 5 3 6"
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
          opacity="0.6"
        />
      )}
    </g>
  );
}

/** The drained, cracked kidney pool: sand in the deep end, a tumbleweed and a lost chair. */
function DryPool() {
  return (
    <g>
      <path d={POOL} fill="#b9b4a6" />
      <path d={POOL} fill="none" stroke="#9a948a" strokeWidth="1.2" />
      <path
        d="M204 248l6 4 -2 4 5 3M238 250l-4 4 4 4"
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path d="M236 258c6-4 18-5 24-1-6 3-18 4-24 1z" fill={DESERT_SAND_DARK} opacity="0.8" />
      <Tumbleweed x={194} y={256} s={0.7} />
      <path d="M256 246v-6M260 246v-6M256 242h4" stroke={GRAY} strokeWidth="0.8" />
    </g>
  );
}

function FilledPool() {
  return (
    <g>
      <path d={POOL} fill={DESERT_TURQUOISE} />
      <path d={POOL} fill="none" stroke={DESERT_TURQUOISE_DARK} strokeWidth="1" />
      <path
        d="M188 250q4 -2 8 0t8 0M214 254q4 -2 8 0t8 0M238 249q4 -2 8 0t8 0"
        stroke={AQUA}
        strokeWidth="0.9"
        fill="none"
      />
      <path
        d="M256 247v-8q0-2 2-2M261 247v-8q0-2 2-2M256 243h5"
        stroke={CHROME}
        strokeWidth="0.9"
        fill="none"
      />
      <path d="M176 248h-8l-1 2h9" fill={CREAM_LIGHT} />
      <path d="M168 248v4" stroke={GRAY} strokeWidth="0.8" />
    </g>
  );
}

/** A 1950s shell-back steel lawn chair, standing on (`x`, `y`). */
function ShellChair({
  x,
  y,
  color,
  flip,
}: {
  x: number;
  y: number;
  color: string;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx="0" cy="0.4" rx="5" ry="1" fill={SHADOW} />
      <path d="M-4 0q1 -4 4 -5h4M-3 0l3 -5" stroke={GRAY} strokeWidth="0.8" fill="none" />
      <path d="M-4 -5h8l1 -2h-10z" fill={color} />
      <path d="M-5 -7q-1 -4 0 -7 2 -1 3 0 -1 3 0 7z" fill={color} />
      <path d="M-5 -13.6c2 1 3 1 3 -0" stroke="white" strokeWidth="0.5" opacity="0.5" fill="none" />
    </g>
  );
}

/** A Googie globe lamp on a slim post along the courtyard path, ground at (`x`, `G`). */
function CourtLamp({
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
  const top = G - 30;
  if (worn) {
    return (
      <g transform={`rotate(${x % 2 ? 8 : -6} ${x} ${G})`}>
        <path d={`M${x} ${G}V${top + 6}`} stroke={GRAY} strokeWidth="1.4" />
        <path d={`M${x - 2} ${top + 6}h4`} stroke={GRAY} strokeWidth="1" />
      </g>
    );
  }
  return (
    <g>
      {lit && glow && <GlowSpot cx={x} cy={top} r={18} glow={glow} />}
      <ellipse cx={x} cy={G + 0.4} rx="3" ry="0.8" fill={SHADOW} />
      <path d={`M${x} ${G}V${top + 3}`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="1.4" />
      <path d={`M${x - 3} ${G}h6`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="1.4" />
      <path d={`M${x - 3.4} ${top + 3.4}h6.8`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="1" />
      <circle cx={x} cy={top} r="3.4" fill={lit ? GLOW_SOFT : "#dcd8cf"} />
      {lit && <circle cx={x} cy={top} r="1.6" fill={GLOW_DEEP} />}
      <path d={`M${x} ${top - 3.4}v-2.4`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="0.8" />
      <circle cx={x} cy={top - 6} r="0.9" fill={lit ? GLOW : DESERT_TURQUOISE_DARK} />
    </g>
  );
}

function WornGrounds({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SandDrift x1={140} x2={200} y={236} h={6} />
      <SandDrift x1={262} x2={312} y={236} h={7} />
      <SandDrift x1={62} x2={110} y={236} h={5} />
      <Tumbleweed x={150} y={252} s={0.8} />
      <Tumbleweed x={292} y={258} s={0.9} />
      <DesertGrass x={46} y={248} s={0.8} />
      <DesertGrass x={124} y={256} s={0.7} flip />
      <DesertGrass x={198} y={238} s={0.6} />
      <DesertGrass x={252} y={238} s={0.6} flip />
      <Sagebrush x={20} y={262} s={0.7} dry />
      <Sagebrush x={300} y={268} s={0.6} dry flip />
      <PricklyPear x={84} y={262} s={0.7} dry />
      <g transform="rotate(78 274 254)">
        <ShellChair x={274} y={254} color="#b9b2a6" />
      </g>
      <path d="M108 262l8-2 3 3-9 2zM160 266l7-1 1 2-7 1z" fill={GRAY_LIGHT} />
    </g>
  );
}

function FreshGrounds() {
  return (
    <g>
      <ShellChair x={166} y={258} color={DUSK_PINK} />
      <ShellChair x={274} y={256} color={CABIN_MINT} flip />
      <CactusPot x={56} y={236} />
      <CactusPot x={144} y={236} s={0.9} />
      <PricklyPear x={10} y={262} s={0.8} bloom />
      <Sagebrush x={40} y={264} s={0.6} />
      <Sagebrush x={130} y={262} s={0.6} flip />
      <DesertGrass x={304} y={250} s={0.7} green />
      <FinnedSedan x={96} y={262} scale={0.6} body={CABIN_PINK} bodyDark={DUSK_PINK_DARK} />
    </g>
  );
}

/**
 * Building 23: the Starlight Motor Court, Lulu Delgado's stucco office and café under an
 * up-swept turquoise roof slab, three pastel cabins with red gable roofs, turquoise window
 * hoods and porch globes, a gravel courtyard with Googie globe lamps around a kidney pool,
 * and the tall pole sign: Starlight in script neon over MOTOR COURT, a Googie star, and the
 * bulb-lined VACANCY arrow pointing at the office. Run-down, the cabins are boarded, the pool
 * is drained and cracked and the sign is canted and dark with its arrow hanging; restored, the
 * sign glows turquoise and rose, VACANCY lit, with the pool filled and a guest's car parked.
 */
export function StarlightMotorCourt({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const walls = (p: Paint) => [p.mint, p.pink, p.yellow];

  return (
    <DesertBuildingSvg name="Starlight Motor Court" ids={ids} svg={svg}>
      <Courtyard p={WORN} worn />
      <g {...layer(8)}>
        <Courtyard p={FRESH} />
      </g>
      <DryPool />
      <g {...overlay(4)}>
        <FilledPool />
      </g>
      {CABINS.map((x, i) => (
        <Cabin key={x} x={x} wall={walls(WORN)[i]!} p={WORN} worn n={i + 1} />
      ))}
      <Office p={WORN} worn />
      <g {...until(5)}>
        <PoleSign p={WORN} worn />
      </g>
      <g {...until(1)}>
        {CABINS.map((x, i) => (
          <CabinShutters key={x} x={x} n={i + 1} />
        ))}
        <Boards x={CAFE.x} y={CAFE.y} w={CAFE.w / 2 - 2} h={CAFE.h} />
        <Boards x={CAFE.x + CAFE.w / 2 + 2} y={CAFE.y} w={CAFE.w / 2 - 2} h={CAFE.h} />
        <Boards x={OFFICE_DOOR.x} y={OFFICE_DOOR.y + 10} w={OFFICE_DOOR.w} h={30} />
      </g>
      <g {...until(2)}>
        {LAMPS.map((x) => (
          <CourtLamp key={x} x={x} worn />
        ))}
      </g>

      <g {...overlay(5)}>
        {CABINS.map((x, i) => (
          <Cabin key={x} x={x} wall={walls(FRESH)[i]!} p={FRESH} n={i + 1} />
        ))}
        <Office p={FRESH} />
        <g {...until(8)}>
          <PoleSign p={FRESH} />
        </g>
        <Intercom x={OFFICE_DOOR.x + OFFICE_DOOR.w + 3.6} y={204} s={0.5} />
        <path
          d={`M${OFFICE_DOOR.x + OFFICE_DOOR.w + 3.6} 208v26`}
          stroke="#2f6b65"
          strokeWidth="0.6"
          opacity="0.7"
        />
      </g>
      <g {...overlay(1)}>
        {CABINS.map((x) => (
          <g key={x}>
            <Sash
              x={x + CABIN_WIN.dx}
              y={CABIN_WIN.y}
              w={CABIN_WIN.w}
              h={CABIN_WIN.h}
              frame={FRESH.trim}
              state="clean"
              muntins="none"
            >
              <Room x={x} lit />
              <rect
                x={x + CABIN_WIN.dx}
                y={CABIN_WIN.y}
                width={CABIN_WIN.w}
                height={CABIN_WIN.h}
                fill={GLOW_SOFT}
                opacity="0.3"
              />
            </Sash>
            <PorchLamp x={x + CABIN_DOOR.dx + CABIN_DOOR.w + 2.6} lit glow={glow} />
          </g>
        ))}
        <GlowSpot cx={CAFE.x + CAFE.w / 2} cy={CAFE.y + 16} r={34} glow={glow} />
        <Sash
          x={CAFE.x}
          y={CAFE.y}
          w={CAFE.w}
          h={CAFE.h}
          frame={DESERT_TURQUOISE_DARK}
          state="clean"
          muntins="vertical"
        >
          <Cafe lit />
          <rect
            x={CAFE.x}
            y={CAFE.y}
            width={CAFE.w}
            height={CAFE.h}
            fill={GLOW_SOFT}
            opacity="0.24"
          />
          <Pendant x={CAFE.x + 10} y={CAFE.y} len={1.6} lit shade={DUSK_PINK} />
          <Pendant x={CAFE.x + 30} y={CAFE.y} len={1.6} lit shade={DUSK_PINK} />
        </Sash>
        <rect
          x={OFFICE_DOOR.x + 2.4}
          y={OFFICE_DOOR.y + 3}
          width={OFFICE_DOOR.w - 4.8}
          height="22"
          rx="0.6"
          fill={GLOW_SOFT}
          opacity="0.9"
        />
      </g>
      <g {...overlay(3)}>
        {CABINS.map((x) => (
          <g key={x}>
            <rect
              x={x + CABIN_BATH.dx}
              y={CABIN_BATH.y}
              width={CABIN_BATH.w}
              height={CABIN_BATH.h}
              fill="#e6efee"
            />
            <rect
              x={x + CABIN_BATH.dx}
              y={CABIN_BATH.y}
              width={CABIN_BATH.w}
              height={CABIN_BATH.h}
              fill={AQUA}
              opacity="0.45"
            />
            <path
              d={`M${x + CABIN_BATH.dx + 1} ${CABIN_BATH.y + 1.4}h2.4l0.6 1.4`}
              stroke={CHROME}
              strokeWidth="0.6"
              fill="none"
            />
            <path
              d={`M${x + CABIN_BATH.dx + 3.6} ${CABIN_BATH.y + 3.4}v2M${x + CABIN_BATH.dx + 2.6} ${CABIN_BATH.y + 3.8}v1.6`}
              stroke={WATER}
              strokeWidth="0.4"
            />
            <rect x={x + CABIN_W - 10} y={PEAK + 4} width="2.6" height="10" fill="#7d7a74" />
            <path d={`M${x + CABIN_W - 11} ${PEAK + 4}h4.6l-0.6 -1.6h-3.4z`} fill="#7d7a74" />
          </g>
        ))}
      </g>
      <g {...overlay(4)}>
        <WaterPipe
          d={`M${CABINS[0] - 2} ${G - 2}H${CABINS[2] + CABIN_W - 2}`}
          valve={[CABINS[1] - 4, G - 2]}
        />
        {CABINS.map((x) => (
          <WaterPipe
            key={x}
            d={`M${x + CABIN_BATH.dx + 2.5} ${G - 2}V${CABIN_BATH.y + CABIN_BATH.h + 5}`}
          />
        ))}
      </g>
      <g {...overlay(2)}>
        {LAMPS.map((x) => (
          <CourtLamp key={x} x={x} lit glow={glow} />
        ))}
      </g>
      <g {...overlay(6)}>
        <path d={`M${LAMPS[2]} ${G - 20}h-1`} stroke={DESERT_TURQUOISE_DARK} strokeWidth="0.8" />
        <SpeakerHorn x={LAMPS[2] + 3} y={G - 20} s={0.5} />
        <SpeakerHorn x={LAMPS[2] - 3} y={G - 20} s={0.5} dir={-1} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={OFFICE_DOOR.x + OFFICE_DOOR.w + 6.6} y={203} s={0.32} />
      </g>
      <g {...overlay(7)}>
        {CABINS.map((x) => (
          <SmokeAlarm
            key={x}
            x={x + CABIN_WIN.dx + CABIN_WIN.w / 2 + 3}
            y={CABIN_WIN.y + 1.2}
            r={1.8}
          />
        ))}
        <SmokeAlarm x={CAFE.x + CAFE.w / 2 + 6} y={CAFE.y + 1.4} r={2.2} />
      </g>

      <WornGrounds clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M${OFFICE.r - 2} 168V186`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <AlarmBell x={OFFICE.r - 2} y={190} s={0.44} />
        <PoleSign p={FRESH} lit neon={neon} glow={glow} />
        <FreshGrounds />
      </g>
    </DesertBuildingSvg>
  );
}
