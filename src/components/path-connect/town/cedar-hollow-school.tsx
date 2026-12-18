import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  CEDAR,
  CEDAR_DARK,
  CEDAR_LIGHT,
  MILLSTONE,
  MILLSTONE_DARK,
  MILLSTONE_LIGHT,
  POND,
  POND_DARK,
  POND_LIGHT,
} from "./cedar-hollow";
import {
  CedarShingles,
  CedarTree,
  ChippedPaint,
  CrackedPane,
  Fieldstone,
  Flag,
  Flagpole,
  MissingShingles,
  OakTree,
  Overgrowth,
  SaggingGutter,
  ScrubTuft,
  TaperedShingles,
  WindowGlow,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BRASS_LIGHT,
  BROWN,
  CHROME,
  CORAL,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  MAPLE,
  SHADOW,
  TIRE,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  BuildingSvg,
  GlowSpot,
  Grime,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
  Weeds,
  type GlassState,
} from "./parts";

const FRESH = {
  brick: "#b5563f",
  mortar: "#ecd3bb",
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  roof: CEDAR,
  roofLine: CEDAR_DARK,
  ridge: CEDAR_DARK,
  door: POND_DARK,
  cupola: CREAM_LIGHT,
  cupolaShade: CREAM_SHADE,
  cupolaRoof: CEDAR_DARK,
  wing: CEDAR_LIGHT,
  wingLine: CEDAR,
  wingRoof: CEDAR_DARK,
  stone: MILLSTONE_LIGHT,
  mortarStone: MILLSTONE,
  stoneShade: MILLSTONE_DARK,
  step: "#e2d8c4",
  stepEdge: "#c9bea8",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

const SERIF = "Fraunces, Georgia, serif";
const HOLE = "#5b4535";
const LATH = "#a68c66";
const VERDIGRIS = "#8f9a86";
const CHALK = "#3f5a4c";
const SIDEWALK = "M14 236H308L314 252H6Z";

const WINDOW_X = [66, 100, 198, 232];
const UPPER = { y: 112, h: 34 };
const LOWER = { y: 168, h: 40 };

/** The one-story cedar-shingled cloakroom wing on the right, with the washroom window. */
function Wing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="264" y="172" width="42" height="54" fill={p.wing} />
      <CedarShingles x={264} y={172} w={42} h={54} color={p.wingLine} course={6} opacity={0.6} />
      <rect x="300" y="172" width="6" height="54" fill={BROWN} opacity="0.12" />
      <path d="M260 165L310 173V179L260 171Z" fill={p.wingRoof} />
      <path d="M261 167L309 174.8" stroke={CEDAR_LIGHT} strokeWidth="0.8" opacity="0.5" />
      <Sash x={280} y={184} w={16} h={16} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="280" y="184" width="16" height="16" fill={CREAM_LIGHT} />
            <path d="M280 190h16M288 184v16" stroke={CREAM_SHADE} strokeWidth="0.6" />
            <rect x="283" y="185.4" width="10" height="6" rx="3" fill={POND_LIGHT} />
            <Sink x={288} y={196} w={11} />
          </>
        )}
      </Sash>
      <rect x="277" y="201" width="22" height="3" rx="1" fill={p.trim} />
      <Fieldstone
        x={262}
        y={226}
        w={46}
        h={10}
        course={5}
        stone={p.stone}
        mortar={p.mortarStone}
        shade={p.stoneShade}
      />
      {worn ? (
        <>
          <Boards x={280} y={184} w={16} h={16} />
          <MissingShingles x={270} y={204} w={12} h={7} />
          <MissingShingles x={284} y={168} w={14} h={4} angle={9} />
          <Grime streaks="M268 176v44M302 176v40" />
          <Overgrowth x={304} y={236} h={52} flip />
        </>
      ) : (
        <WaterPipe d="M270 226v-22h10" valve={[270, 214]} />
      )}
    </g>
  );
}

/** The two-story brick schoolhouse block: belt course, cornice, lintels, sills, fieldstone base. */
function Body({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="54" y="100" width="212" height="126" fill={p.brick} />
      <BrickCourses x={54} y={100} w={212} h={126} color={p.mortar} course={5} brick={11} />
      <rect x="260" y="100" width="6" height="126" fill={BROWN} opacity="0.12" />
      <rect x="50" y="98" width="220" height="5" rx="1" fill={p.trim} />
      {Array.from({ length: 36 }, (_, i) => (
        <rect key={i} x={55 + i * 6} y="103" width="3" height="2.4" fill={p.trimShade} />
      ))}
      <rect x="52" y="154" width="216" height="4" fill={p.trim} />
      <path d="M52 157.4h216" stroke={BROWN} strokeWidth="0.6" opacity="0.2" />
      {WINDOW_X.map((x) =>
        [UPPER, LOWER].map(({ y, h }) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x - 3} ${y - 2}l2-4h${22}l2 4z`} fill={p.trim} />
            <rect x={x + 9} y={y - 6.4} width="4" height="5" fill={p.trimShade} />
            <rect x={x - 4} y={y + h + 1} width="30" height="3.4" rx="1" fill={p.trim} />
          </g>
        )),
      )}
      <Fieldstone
        x={50}
        y={222}
        w={214}
        h={14}
        course={7}
        stone={p.stone}
        mortar={p.mortarStone}
        shade={p.stoneShade}
      />
      <rect x="50" y="220" width="214" height="3" fill={p.trim} />
      {worn && (
        <>
          <path
            d="M90 104v5h5v5h6v5h5v5M246 160v5h-5v5h-6v5h4v5h-5v5M128 190v5h6v5h-5v5h5v5"
            stroke={HOLE}
            strokeWidth="1"
            fill="none"
            opacity="0.75"
          />
          {[
            [60, 130],
            [124, 116],
            [190, 128],
            [252, 196],
            [92, 214],
            [216, 168],
            [62, 190],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="9" height="4" fill={HOLE} opacity="0.7" />
          ))}
          <path
            d="M58 150c8-4 16-2 24 2M200 210c8-4 16-3 22 1M120 212c6-3 10-2 14 1"
            stroke="white"
            strokeWidth="2.4"
            opacity="0.22"
            fill="none"
          />
          <path d="M150 98l14 0-2 5h-10zM228 98h10l-1 5h-8z" fill={HOLE} opacity="0.5" />
          <Grime
            streaks="M60 106v100M128 106v40M194 106v46M254 106v110M96 160v30"
            flecks={[
              [70, 160],
              [240, 112],
            ]}
          />
          <Overgrowth x={56} y={236} h={96} />
          <Overgrowth x={258} y={236} h={60} flip />
        </>
      )}
    </g>
  );
}

/** The cedar-shingled hip roof with its gutter. */
function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M44 100L112 60H208L276 100Z" fill={p.roof} />
      <TaperedShingles
        y={60}
        h={40}
        top={[112, 208]}
        bottom={[44, 276]}
        color={p.roofLine}
        course={5}
      />
      <path d="M112 60L44 100M208 60L276 100" stroke={p.ridge} strokeWidth="2" />
      <path d="M110 60H210" stroke={p.ridge} strokeWidth="2.6" strokeLinecap="round" />
      {worn ? (
        <>
          <path d="M84 78l20-2 4 10-22 3z" fill={HOLE} />
          <path
            d="M86 81l20-2M85 85l21-2M95 76.6l1 12M101 76l1 12"
            stroke={LATH}
            strokeWidth="0.8"
          />
          <MissingShingles x={196} y={68} w={18} h={6} />
          <MissingShingles x={226} y={86} w={16} h={6} />
          <MissingShingles x={120} y={90} w={14} h={5} />
          <MissingShingles x={60} y={92} w={12} h={5} />
          <g transform="rotate(30 112 106)">
            <rect x="106" y="104" width="4" height="7" rx="0.6" fill={LATH} />
          </g>
          <SaggingGutter x={46} y={101} w={226} sag={3.4} spout={262} />
        </>
      ) : (
        <>
          <path d="M44 101.4H276" stroke={GRAY_LIGHT} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M44 100.6H276" stroke="white" strokeWidth="0.6" opacity="0.6" />
          <rect x="260.6" y="101" width="3" height="121" fill={GRAY_LIGHT} />
          <path d="M112 61H208" stroke={CEDAR_LIGHT} strokeWidth="0.9" opacity="0.6" />
        </>
      )}
    </g>
  );
}

/** The school bell hung in the belfry. */
function Bell({ color, shine }: { color: string; shine?: boolean }) {
  return (
    <g>
      <path d="M154 31h12" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M155 41c0-6 2-9 5-9s5 3 5 9l1.4 1.6h-12.8z" fill={color} />
      <circle cx="160" cy="43.8" r="1.4" fill={color} />
      {shine && (
        <>
          <path
            d="M157.4 40c0-4 1-6.4 2.4-7"
            stroke={BRASS_LIGHT}
            strokeWidth="1.1"
            fill="none"
            strokeLinecap="round"
          />
          <path d="M154 42.6h12.4" stroke={BRASS_LIGHT} strokeWidth="0.6" opacity="0.8" />
        </>
      )}
    </g>
  );
}

/** The white wooden belfry on the ridge: louvered base, open bell stage, cedar pyramid, vane. */
function Cupola({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <rect x="148" y="44" width="24" height="18" fill={p.cupola} />
      <path
        d="M151 48h18M151 51.6h18M151 55.2h18M151 58.8h18"
        stroke={p.cupolaShade}
        strokeWidth="1.3"
      />
      <rect
        x="148"
        y="44"
        width="24"
        height="18"
        fill="none"
        stroke={p.cupolaShade}
        strokeWidth="0.8"
      />
      <rect x="145" y="42" width="30" height="3" rx="1" fill={p.cupolaShade} />
      <rect
        x="148"
        y="27"
        width="24"
        height="15"
        fill={worn ? "#5d564c" : glow ? GLOW_SOFT : "#6f665c"}
      />
      {!worn && glow && <GlowSpot cx={160} cy={35} r={20} glow={glow} />}
      <Bell color={worn ? VERDIGRIS : "#a3906b"} />
      <path d="M151 42v-11a3 3 0 0 1 3-3h2v14M169 42v-11a3 3 0 0 0-3-3h-2v14" fill={p.cupola} />
      <rect x="146" y="27" width="4" height="15" fill={p.cupola} />
      <rect x="170" y="27" width="4" height="15" fill={p.cupola} />
      <path d="M150 42h20" stroke={p.cupolaShade} strokeWidth="1" />
      <rect x="144" y="24" width="32" height="4" rx="1" fill={p.cupolaShade} />
      <path d="M142 25L160 9L178 25Z" fill={p.cupolaRoof} />
      <path d="M160 9L178 25H171Z" fill={BROWN} opacity="0.2" />
      <path d="M148 21h24M152 17h16M156 13h8" stroke={BROWN} strokeWidth="0.6" opacity="0.35" />
      <g transform={worn ? "rotate(18 160 9)" : undefined}>
        <path d="M160 9V1" stroke={worn ? GRAY : BRASS} strokeWidth="1.1" />
        <circle cx="160" cy="6" r="1.2" fill={worn ? GRAY : BRASS} />
        <path
          d="M153 3h14l-2-1.6M153 3l2 1.6"
          stroke={worn ? GRAY : BRASS}
          strokeWidth="0.9"
          fill="none"
        />
      </g>
      {worn && (
        <>
          <rect x="151" y="50" width="18" height="6" fill={HOLE} opacity="0.85" />
          <g transform="rotate(-24 152 54)">
            <rect x="150" y="54" width="10" height="1.4" fill={p.cupolaShade} />
          </g>
          <MissingShingles x={162} y={16} w={9} h={4} angle={40} />
          <path d="M170 28l2 14" stroke={HOLE} strokeWidth="1" opacity="0.6" />
          <path
            d="M150 30c4 3 6 6 6 10M166 29l-4 8"
            stroke="white"
            strokeWidth="0.4"
            opacity="0.6"
            fill="none"
          />
        </>
      )}
    </g>
  );
}

/** Eight tall six-pane classroom windows, upstairs and down. */
function Windows({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      {WINDOW_X.map((x, i) =>
        [UPPER, LOWER].map(({ y, h }, floor) => (
          <Sash
            key={`${x}-${y}`}
            x={x}
            y={y}
            w={22}
            h={h}
            frame={p.trim}
            state={glassOf(worn)}
            muntins="grid"
          >
            {!worn && (
              <>
                <rect x={x} y={y + h * 0.56} width="22" height={h * 0.44} fill="#efe4d2" />
                {(i + floor) % 2 === 0 ? (
                  <>
                    <rect x={x + 2} y={y + 3} width="18" height={h * 0.3} fill={CHALK} />
                    <path
                      d={`M${x + 4} ${y + 6}h9M${x + 4} ${y + 9}h12M${x + 4} ${y + 12}h6`}
                      stroke={CREAM_LIGHT}
                      strokeWidth="0.6"
                    />
                  </>
                ) : (
                  <>
                    <rect x={x + 3} y={y + 4} width="7" height="5" fill={GOLD} opacity="0.7" />
                    <rect x={x + 12} y={y + 5} width="7" height="4" fill={CORAL} opacity="0.7" />
                    <path
                      d={`M${x + 6} ${y + 14}a4 4 0 1 0 0.1 0`}
                      stroke={POND}
                      strokeWidth="1"
                      fill="none"
                    />
                  </>
                )}
                <path
                  d={`M${x + 2} ${y + h - 6}h7v6M${x + 13} ${y + h - 6}h7v6`}
                  stroke={CEDAR}
                  strokeWidth="1.2"
                  fill="none"
                />
                {glow && <WindowGlow x={x} y={y} w={22} h={h} glow={glow} />}
              </>
            )}
          </Sash>
        )),
      )}
      {worn && (
        <>
          <Boards x={66} y={170} w={22} h={36} />
          <Boards x={232} y={114} w={22} h={30} />
          <Boards x={198} y={170} w={22} h={36} />
          <rect x="100" y="112" width="22" height="34" fill="#a79a82" opacity="0.9" />
          <Boards x={100} y={114} w={22} h={30} />
          <CrackedPane x={66} y={112} w={22} h={34} />
          <CrackedPane x={232} y={168} w={22} h={40} />
          <CrackedPane x={100} y={168} w={22} h={22} />
          <path d="M202 116l6 10-4 4 6 12" stroke={GRAY_LIGHT} strokeWidth="0.9" fill="none" />
        </>
      )}
    </g>
  );
}

const archPath = (x: number, y: number, w: number, h: number, pad = 0) =>
  `M${x - pad} ${y + h + pad}V${y}A${w / 2 + pad} ${w / 2 + pad} 0 0 1 ${x + w + pad} ${y}V${y + h + pad}Z`;

/** The center entry pavilion: pediment, hall window, name board, arched entrance and steps. */
function Pavilion({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="134" y="96" width="52" height="130" fill={p.brick} />
      <BrickCourses x={134} y={96} w={52} h={130} color={p.mortar} course={5} brick={11} />
      <rect x="182" y="96" width="4" height="130" fill={BROWN} opacity="0.1" />
      <path d="M128 99L160 70L192 99Z" fill={p.trim} />
      <path d="M135 96L160 74L185 96Z" fill={p.trimShade} />
      <path
        d="M128 99L160 70L192 99"
        stroke={p.trim}
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      <text
        x="160"
        y="92"
        textAnchor="middle"
        fontSize="7"
        fontWeight="800"
        letterSpacing="0.6"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        1921
      </text>
      <rect x="130" y="98" width="60" height="4" rx="1" fill={p.trim} />
      <Sash x={150} y={112} w={20} h={32} frame={p.trim} state={glassOf(worn)} muntins="cross">
        {!worn && <rect x="150" y="128" width="20" height="16" fill="#efe4d2" opacity="0.7" />}
      </Sash>
      <rect x="146" y="145" width="28" height="3.4" rx="1" fill={p.trim} />
      <rect x="138" y="152" width="44" height="11" rx="1.4" fill={p.trim} />
      <text
        x="160"
        textAnchor="middle"
        fontSize="4.2"
        fontWeight="800"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        <tspan x="160" y="156.8">
          {worn ? "CED R HOLL W" : "CEDAR HOLLOW"}
        </tspan>
        <tspan x="160" y="161.6">
          {worn ? "SCH OL" : "SCHOOL"}
        </tspan>
      </text>
      <path d={archPath(146, 184, 28, 42, 4)} fill={p.trim} />
      <path d="M156 166.6h8l-1 4h-6z" fill={p.trimShade} />
      <path d={archPath(146, 184, 28, 42)} fill={p.door} />
      <path d="M148 184a12 12 0 0 1 24 0z" fill={worn ? "#7d786e" : GLOW_SOFT} />
      <path d="M160 172v12M152 176l8 8 8-8" stroke={p.trim} strokeWidth="0.9" fill="none" />
      <rect x="146" y="184" width="28" height="2" fill={p.trim} />
      <rect x="148" y="187" width="11.4" height="39" fill={p.door} />
      <rect x="160.6" y="187" width="11.4" height="39" fill={p.door} />
      {[150, 162.6].map((x) => (
        <g key={x}>
          <rect x={x} y="190" width="7.4" height="16" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
          <rect
            x={x}
            y="209"
            width="7.4"
            height="13"
            rx="0.8"
            fill="none"
            stroke={BROWN}
            strokeWidth="0.8"
            opacity="0.35"
          />
        </g>
      ))}
      <rect x="156" y="207" width="3" height="1.6" fill={worn ? GRAY : BRASS} />
      <rect x="161" y="207" width="3" height="1.6" fill={worn ? GRAY : BRASS} />
      <rect x="140" y="226" width="40" height="4" fill={p.step} />
      <rect x="134" y="230" width="52" height="6" fill={p.step} />
      <path d="M140 229.6h40M134 235.6h52" stroke={p.stepEdge} strokeWidth="1" />
      {worn && (
        <>
          <Boards x={150} y={112} w={20} h={32} />
          <rect x="148" y="188" width="24" height="36" fill="#a79a82" opacity="0.9" />
          <Boards x={149} y={190} w={22} h={32} />
          <path d="M152 206c3 3 6 3 8 0 2 3 5 3 8 0" stroke={GRAY} strokeWidth="1.2" fill="none" />
          <rect x="157.6" y="205" width="5" height="5" rx="1" fill={GRAY} />
          <ChippedPaint
            spots={[
              [138, 92, 0.8],
              [170, 82, 0.7],
              [140, 154, 0.6],
            ]}
          />
          <path
            d="M144 228l6 2 4-2M170 232l4 4M138 232l-2 4"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
          />
          <path d="M180 226l6 0 0 4-4 0z" fill={HOLE} opacity="0.5" />
          <Grime streaks="M138 104v60M182 104v70" />
        </>
      )}
    </g>
  );
}

/** A porcelain pedestal drinking fountain for the schoolyard. */
function DrinkingFountain({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="6" ry="1.6" fill={SHADOW} />
      <path d={`M${x - 4} ${y}h8l-1-2h-6z`} fill={GRAY_LIGHT} />
      <rect x={x - 2} y={y - 14} width="4" height="12" fill={CREAM_LIGHT} />
      <path d={`M${x - 6} ${y - 16}h12l-2 3h-8z`} fill={CREAM_LIGHT} />
      <rect x={x - 6.4} y={y - 17.4} width="12.8" height="2" rx="1" fill={CREAM_SHADE} />
      <path d={`M${x + 1} ${y - 17}c0-3 2-4 3-3`} stroke={CHROME} strokeWidth="1.2" fill="none" />
      <path
        d={`M${x + 4} ${y - 18}c-2-4-4-5-6-4`}
        stroke={POND_LIGHT}
        strokeWidth="0.9"
        fill="none"
      />
      <circle cx={x + 3.6} cy={y - 7} r="0.9" fill={CHROME} />
    </g>
  );
}

function Hopscotch() {
  return (
    <g stroke={CREAM_LIGHT} strokeWidth="0.9" fill="none" opacity="0.95">
      <path d="M212 249h10v-4h-10zM212 245h10v-4h-10zM208 241h9v-3h-9zM217 241h9v-3h-9z" />
      <path d="M212 238h10v-2h-10z" />
      <text x="217" y="248" textAnchor="middle" fontSize="2.6" fill={CREAM_LIGHT} stroke="none">
        1
      </text>
    </g>
  );
}

function Wagon({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="10" ry="1.6" fill={SHADOW} />
      <rect x={x - 9} y={y - 9} width="18" height="5" rx="1" fill={MAPLE} />
      <path d={`M${x - 8} ${y - 7.6}h16`} stroke={CREAM_LIGHT} strokeWidth="0.6" opacity="0.6" />
      <path d={`M${x + 9} ${y - 6}l7-6`} stroke={BROWN} strokeWidth="1" strokeLinecap="round" />
      {[x - 5, x + 5].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={y - 2.6} r="2.6" fill={TIRE} />
          <circle cx={cx} cy={y - 2.6} r="1" fill={CHROME} />
        </g>
      ))}
    </g>
  );
}

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <path d={SIDEWALK} fill="#c9bfa9" />
      <path
        d="M60 240l6 6 8 2M210 240l-4 6 6 4M150 238l2 5M270 238l-3 7M98 244l10 3"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
      <g {...clutter}>
        <g transform="rotate(-8 24 236)">
          <Flagpole x={24} top={36} worn />
        </g>
        <OakTree x={300} y={250} scale={0.55} wither={0.9} />
        <g transform="rotate(-70 236 248)">
          <rect x="232" y="240" width="8" height="10" rx="1" fill={GRAY} />
          <ellipse cx="236" cy="240" rx="4.6" ry="1.2" fill={GRAY_LIGHT} />
        </g>
        <path d="M110 248c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <path
          d="M180 248l3 1M184 250l2-2M178 251l2 1M70 249l2 1"
          stroke="#9ab3ad"
          strokeWidth="1"
        />
        <path d="M200 247l7-2 3 3-8 2z" fill={GRAY_LIGHT} />
        <ScrubTuft x={44} y={240} s={1.1} />
        <ScrubTuft x={88} y={238} s={0.9} flip />
        <ScrubTuft x={126} y={238} s={0.8} />
        <ScrubTuft x={196} y={238} s={0.9} flip />
        <ScrubTuft x={246} y={239} s={1} />
        <ScrubTuft x={150} y={248} s={0.6} />
        <ScrubTuft x={268} y={248} s={0.7} flip />
        <Weeds
          spots={[
            [34, 240, 1.2],
            [60, 240, 1],
            [76, 239, 0.9],
            [110, 239, 0.8],
            [136, 240, 0.8],
            [186, 239, 0.9],
            [214, 240, 1],
            [226, 238, 0.9],
            [260, 240, 1.1],
            [12, 242, 1],
            [170, 250, 0.7],
            [90, 250, 0.6],
            [284, 246, 0.8],
          ]}
        />
      </g>
    </g>
  );
}

function FreshStreet({ glow }: { glow: string }) {
  return (
    <g>
      <path d={SIDEWALK} fill={CREAM_SHADE} />
      <path d="M14 236H308" stroke={CREAM_LIGHT} strokeWidth="1.4" />
      <path
        d="M60 236l-3 16M110 236v16M210 236v16M260 236l3 16"
        stroke={CREAM_EDGE}
        strokeWidth="1"
      />
      <GlowSpot cx={160} cy={36} r={24} glow={glow} />
      <Bell color={BRASS} shine />
      <path
        d="M150 30l-6-4M170 30l6-4M147 36h-6M173 36h6"
        stroke={GOLD}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.8"
      />
      <Flagpole x={24} top={36} />
      <Flag x={25} y={38} w={26} />
      <AlarmBell x={128} y={190} s={0.62} />
      <Hopscotch />
      <Wagon x={256} y={250} />
      <g>
        <ellipse cx="96" cy="250" rx="12" ry="1.8" fill={SHADOW} />
        <path
          d="M86 250v-8h20v8M90 250v-8M94 250v-8M98 250v-8M102 250v-8"
          stroke={GRAY}
          strokeWidth="1"
          fill="none"
        />
        <circle cx="92" cy="246" r="4" fill="none" stroke={POND_DARK} strokeWidth="1.2" />
        <circle cx="102" cy="246" r="4" fill="none" stroke={POND_DARK} strokeWidth="1.2" />
        <path d="M92 246l4-5 6 5M96 241h4" stroke={MAPLE} strokeWidth="1.2" fill="none" />
      </g>
      <Shrub x={66} y={242} r={8} flowers={[GOLD, CORAL]} />
      <Shrub x={128} y={240} r={6} flowers={[CORAL]} />
      <Shrub x={192} y={240} r={6} flowers={[GOLD]} />
      <Shrub x={252} y={242} r={8} flowers={[CORAL, GOLD]} />
      <CedarTree x={306} y={250} scale={0.56} />
      <path d="M56 220.6h76M188 220.6h76" stroke="white" strokeWidth="0.8" opacity="0.4" />
    </g>
  );
}

/**
 * Building 10, at the top of the switchbacks: Cedar Hollow School, a 1921 two-story red-brick
 * schoolhouse under a cedar-shingled hip roof, with tall six-pane classroom windows, a pedimented
 * entry pavilion with an arched white-trimmed entrance, a shingled cloakroom wing and a white
 * belfry on the ridge. Restored, the brass bell gleams, the classrooms glow and the flag flies.
 */
export function CedarHollowSchool({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay, layer } = ids;

  return (
    <BuildingSvg name="Cedar Hollow School" ids={ids} svg={svg}>
      <Wing p={WORN} worn />
      <Body p={WORN} worn />
      <Roof p={WORN} worn />
      <Cupola p={WORN} worn />
      <Windows p={WORN} worn />

      <g {...overlay(4)}>
        <Wing p={FRESH} />
      </g>
      <g {...overlay(3)}>
        <Body p={FRESH} />
      </g>
      <g {...overlay(2)}>
        <Roof p={FRESH} />
        <Cupola p={FRESH} glow={glow} />
      </g>
      <g {...overlay(1)}>
        <Windows p={FRESH} glow={glow} />
      </g>
      <Pavilion p={WORN} worn />
      <g {...overlay(7)}>
        <Pavilion p={FRESH} />
        <SmokeAlarm x={160} y={112.6} r={2.6} />
      </g>
      <g {...overlay(5)}>
        <WallSpeaker x={243} y={174} r={3} />
        <SoundWaves x={247} y={174} s={0.5} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={188} y={124} dir={1} s={0.8} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet glow={glow} />
      </g>
      <g {...layer(3)}>
        <DrinkingFountain x={232} y={248} />
      </g>
    </BuildingSvg>
  );
}
