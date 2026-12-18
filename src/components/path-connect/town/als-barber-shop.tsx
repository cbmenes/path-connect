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
  TURQUOISE,
} from "./cedar-hollow";
import {
  Bench,
  CedarTree,
  ChippedPaint,
  CrackedPane,
  Fieldstone,
  MissingShingles,
  Overgrowth,
  SaggingGutter,
  ScrubTuft,
  TaperedShingles,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BRASS_LIGHT,
  BRICK,
  BRICK_DARK,
  BROWN,
  CHROME,
  CORAL,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  MAPLE,
  MAPLE_DARK,
  SHADOW,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BuildingSvg,
  GlowSpot,
  Grime,
  Lantern,
  Pendant,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WaterPipe,
  Weeds,
  type GlassState,
} from "./parts";

const POLE_BLUE = "#3f5f86";

const FRESH = {
  wall: CREAM_LIGHT,
  clap: CREAM_SHADE,
  clapEdge: CREAM_EDGE,
  corner: CREAM,
  gable: CEDAR_LIGHT,
  gableLine: CEDAR_DARK,
  roof: CEDAR_DARK,
  roofLine: "#5e331c",
  barge: CREAM_LIGHT,
  trim: POND_DARK,
  trimShade: "#466a67",
  bulk: POND,
  door: MAPLE,
  doorShade: MAPLE_DARK,
  annex: CEDAR_LIGHT,
  batten: CEDAR,
  annexRoof: CEDAR_DARK,
  plank: CEDAR,
  plankDark: CEDAR_DARK,
  stone: MILLSTONE_LIGHT,
  mortar: MILLSTONE,
  stoneShade: MILLSTONE_DARK,
  step: CREAM_SHADE,
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

const SERIF = "Fraunces, Georgia, serif";
const HOLE = "#5b4535";
const SIDEWALK = "M20 236H306L314 252H12Z";

const r2 = (n: number) => +n.toFixed(2);

/** Shingle courses and butt ticks along one slope of the gable roof, outer edge `a`→`b`. */
function slopeCourses(
  a: [number, number],
  b: [number, number],
  ia: [number, number],
  ib: [number, number],
) {
  const rows = 3;
  const lerp = (p: [number, number], q: [number, number], t: number): [number, number] => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
  ];
  let d = "";
  for (let k = 0; k <= rows; k++) {
    const s = lerp(a, ia, k / rows);
    const e = lerp(b, ib, k / rows);
    if (k > 0 && k < rows) d += `M${r2(s[0])} ${r2(s[1])}L${r2(e[0])} ${r2(e[1])}`;
    if (k === rows) break;
    const s2 = lerp(a, ia, (k + 1) / rows);
    const e2 = lerp(b, ib, (k + 1) / rows);
    for (let i = 0; i < 16; i++) {
      const t = (i + (k % 2 ? 0.5 : 0.1)) / 16;
      const p = lerp(s, e, t);
      const q = lerp(s2, e2, t);
      d += `M${r2(p[0])} ${r2(p[1])}L${r2(q[0])} ${r2(q[1])}`;
    }
  }
  return d;
}

const ROOF = "M50 138L144 56L238 138H226L144 67L62 138Z";
const ROOF_COURSES =
  slopeCourses([50, 138], [144, 56], [62, 138], [144, 67]) +
  slopeCourses([238, 138], [144, 56], [226, 138], [144, 67]);

/** The cedar board-and-batten back room on the right, with its washroom window and back door. */
function Annex({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="224" y="158" width="78" height="68" fill={p.annex} />
      <path
        d={Array.from({ length: 10 }, (_, i) => `M${228 + i * 7.6} 160v66`).join("")}
        stroke={p.batten}
        strokeWidth="1.8"
      />
      <rect x="296" y="158" width="6" height="68" fill={BROWN} opacity="0.14" />
      <Fieldstone
        x={224}
        y={226}
        w={78}
        h={10}
        course={5}
        stone={p.stone}
        mortar={p.mortar}
        shade={p.stoneShade}
      />
      <path d="M218 151L306 161V167L218 157Z" fill={p.annexRoof} />
      <path d="M219 153.4L305 163.2" stroke={BROWN} strokeWidth="0.7" opacity="0.4" />
      <path d="M219 152.2L304 161.8" stroke={CEDAR_LIGHT} strokeWidth="0.8" opacity="0.5" />
      <Sash x={236} y={176} w={18} h={18} frame={CREAM_LIGHT} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="236" y="176" width="18" height="18" fill={CREAM_LIGHT} />
            <path
              d="M236 182h18M236 188h18M242 176v18M248 176v18"
              stroke={CREAM_SHADE}
              strokeWidth="0.6"
            />
            <rect x="240" y="178" width="10" height="7" rx="3.4" fill={POND_LIGHT} />
            <path d="M242 179.6l3 4" stroke="white" strokeWidth="0.8" opacity="0.7" />
            <Sink x={245} y={190} w={12} />
            <path d="M241 188.4h2.4" stroke={BRASS} strokeWidth="1.2" strokeLinecap="round" />
          </>
        )}
      </Sash>
      <rect x="233" y="195" width="24" height="3.4" rx="1.2" fill={CREAM_SHADE} />
      <rect x="262" y="180" width="26" height="46" rx="1" fill={CREAM} />
      <rect x="265" y="183" width="20" height="43" fill={p.plank} />
      <path d="M270 183v43M275 183v43M280 183v43" stroke={p.plankDark} strokeWidth="0.9" />
      <path d="M266 192l18 0M266 216l18 0" stroke={p.plankDark} strokeWidth="2" />
      <path d="M266 192l18 24" stroke={p.plankDark} strokeWidth="1.6" />
      <rect x="269" y="186" width="12" height="4" rx="0.8" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <circle cx="282" cy="206" r="1.3" fill={worn ? GRAY : BRASS} />
      {worn ? (
        <>
          <Boards x={236} y={176} w={18} h={18} />
          <rect x="251.2" y="198" width="3" height="28" fill={HOLE} opacity="0.7" />
          <g transform="rotate(6.4 220 158)">
            <SaggingGutter x={220} y={159} w={84} sag={4} spout={297} />
          </g>
          <MissingShingles x={252} y={154} w={18} h={5} angle={6.5} />
          <MissingShingles x={226} y={151} w={10} h={4} angle={6.5} />
          <ChippedPaint
            spots={[
              [228, 170, 0.9],
              [258, 208, 0.7],
              [290, 176, 0.8],
            ]}
          />
          <Grime streaks="M230 166v50M260 168v26M292 172v44" flecks={[[246, 212]]} />
          <path d="M268 200l4 3-1 4" stroke={BROWN} strokeWidth="0.8" fill="none" opacity="0.5" />
          <Overgrowth x={300} y={236} h={50} flip />
          <Overgrowth x={228} y={236} h={28} />
        </>
      ) : (
        <>
          <path d="M219 159L305 169" stroke={GRAY_LIGHT} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M219 158.2L305 168.2" stroke="white" strokeWidth="0.6" opacity="0.6" />
          <rect x="297.4" y="168" width="3" height="66" fill={GRAY_LIGHT} />
          <path d="M296 234h6l1 2h-8z" fill={GRAY_LIGHT} />
          <WaterPipe d="M258 236v-16h-4v-22" valve={[258, 226]} />
          <path d="M258 218h4v3" stroke={BRASS} strokeWidth="2" strokeLinecap="round" fill="none" />
          <circle cx="258" cy="217.4" r="1.6" fill={BRASS_LIGHT} />
        </>
      )}
    </g>
  );
}

/** The clapboard shop front: gable, siding, corner boards, fieldstone foundation and attic window. */
function Facade({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M60 138L144 64L228 138Z" fill={p.gable} />
      <TaperedShingles y={70} h={58} top={[144, 144]} bottom={[70, 218]} color={p.gableLine} />
      <rect x="64" y="126" width="160" height="100" fill={p.wall} />
      <path
        d={Array.from({ length: 14 }, (_, i) => `M64 ${r2(133 + i * 7)}h160`).join("")}
        stroke={p.clap}
        strokeWidth="1.4"
      />
      <path
        d={Array.from({ length: 14 }, (_, i) => `M64 ${r2(134.4 + i * 7)}h160`).join("")}
        stroke={p.clapEdge}
        strokeWidth="0.6"
        opacity="0.6"
      />
      <rect x="64" y="126" width="5" height="100" fill={p.corner} />
      <rect x="219" y="126" width="5" height="100" fill={p.corner} />
      <rect x="219" y="126" width="5" height="100" fill={BROWN} opacity="0.1" />
      <rect x="62" y="125" width="164" height="4" rx="1" fill={p.barge} />
      <path d="M62 128.6h164" stroke={BROWN} strokeWidth="0.8" opacity="0.2" />
      <Sash x={134} y={86} w={20} h={22} frame={p.barge} state={glassOf(worn)} muntins="cross">
        {!worn && <rect x="134" y="98" width="20" height="10" fill={CREAM_SHADE} opacity="0.5" />}
      </Sash>
      <rect x="131" y="109" width="26" height="3" rx="1" fill={p.barge} />
      <rect x="133" y="114" width="22" height="8" rx="1.2" fill={p.barge} />
      <text
        x="144"
        y="120.2"
        textAnchor="middle"
        fontSize="5.4"
        fontWeight="800"
        letterSpacing="0.8"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        1931
      </text>
      <Fieldstone
        x={60}
        y={226}
        w={164}
        h={10}
        course={5}
        stone={p.stone}
        mortar={p.mortar}
        shade={p.stoneShade}
      />
      {[86, 202].map((x) => (
        <rect key={x} x={x} y="131" width="2.4" height="3" fill={worn ? GRAY : BROWN} />
      ))}
      {worn && (
        <>
          <rect x="74" y="132" width="140" height="19" fill={CREAM_LIGHT} opacity="0.3" />
          <path d="M74 132h140v19H74z" stroke={GRAY} strokeWidth="0.6" fill="none" opacity="0.4" />
          <Boards x={134} y={86} w={20} h={22} />
          <MissingShingles x={92} y={110} w={18} h={6} />
          <MissingShingles x={168} y={96} w={14} h={5} />
          <MissingShingles x={118} y={80} w={10} h={5} />
          <ChippedPaint
            spots={[
              [70, 140, 1.1],
              [196, 158, 0.9],
              [150, 214, 1],
              [72, 196, 0.8],
              [206, 206, 1.2],
            ]}
          />
          <g transform="rotate(9 196 213)">
            <rect x="196" y="211" width="26" height="5" fill={p.wall} />
            <path d="M196 216h26" stroke={p.clap} strokeWidth="1" />
          </g>
          <path d="M197 217l22 3v2l-22-2z" fill={BROWN} opacity="0.25" />
          <rect x="110" y="228" width="9" height="5" rx="1" fill={HOLE} opacity="0.75" />
          <Grime
            streaks="M72 132v60M128 128v26M164 128v28M214 132v80M104 214v10"
            flecks={[
              [176, 214],
              [90, 154],
            ]}
          />
        </>
      )}
    </g>
  );
}

/** The cedar-shingled gable roof with its cream bargeboards. */
function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d={ROOF} fill={p.roof} />
      <path d={ROOF_COURSES} stroke={p.roofLine} strokeWidth="0.8" opacity="0.55" />
      <path
        d="M62 138L144 67L226 138"
        stroke={p.barge}
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M138 59l6-5 6 5-6 2z" fill={p.roofLine} />
      {worn ? (
        <>
          <MissingShingles x={70} y={112} w={18} h={6} angle={-41} />
          <MissingShingles x={176} y={88} w={16} h={6} angle={41} />
          <MissingShingles x={200} y={110} w={12} h={5} angle={41} />
          <path
            d="M96 108c10-4 22-16 30-30M162 78c10 8 20 20 26 30"
            stroke={BROWN}
            strokeWidth="2.6"
            opacity="0.25"
            fill="none"
          />
          <g transform="rotate(32 62 138)">
            <rect x="56" y="137" width="16" height="2.6" fill={p.barge} />
          </g>
          <path d="M226 138l4 6" stroke={p.barge} strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <path
          d="M54 136L144 58M234 136L144 58"
          stroke={CEDAR_LIGHT}
          strokeWidth="1"
          opacity="0.5"
        />
      )}
    </g>
  );
}

/** A 1950s hydraulic barber chair: porcelain base, chrome pedestal, oxblood leather. */
function Chair({ cx, s = 1 }: { cx: number; s?: number }) {
  return (
    <g transform={`translate(${cx} 207) scale(${s}) translate(${-cx} -207)`}>
      <path d={`M${cx - 7} 207h14l-2-3h-10z`} fill={CHROME} />
      <rect x={cx - 2} y="196" width="4" height="9" fill={CHROME} />
      <rect x={cx - 8} y="196" width="16" height="4" rx="1.4" fill={CREAM_LIGHT} />
      <rect x={cx - 9} y="192" width="18" height="5" rx="2" fill={MAPLE} />
      <rect x={cx - 7} y="180" width="14" height="13" rx="3" fill={MAPLE} />
      <path
        d={`M${cx - 5} 183v8M${cx} 182.4v9M${cx + 5} 183v8`}
        stroke={MAPLE_DARK}
        strokeWidth="0.6"
      />
      <rect x={cx - 4} y="175.4" width="8" height="4" rx="2" fill={CREAM_LIGHT} />
      <path d={`M${cx} 179.4v1`} stroke={CHROME} strokeWidth="1.4" />
      <rect x={cx - 11} y="189" width="5" height="2" rx="1" fill={CHROME} />
      <rect x={cx + 6} y="189" width="5" height="2" rx="1" fill={CHROME} />
      <rect x={cx - 7} y="201" width="14" height="2" rx="1" fill={CHROME} />
      <path
        d={`M${cx - 6} 181.6c2-1 5-1 7 0`}
        stroke="white"
        strokeWidth="0.7"
        fill="none"
        opacity="0.5"
      />
    </g>
  );
}

/** The shop floor seen through the big window: mirror, back counter, tonics and two chairs. */
function ShopInterior() {
  return (
    <g>
      <rect x="80" y="160" width="76" height="48" fill="#efe4d2" />
      <rect x="80" y="160" width="76" height="3" fill={CREAM_SHADE} />
      <rect x="83" y="164" width="70" height="17" rx="1" fill={CHROME} />
      <rect x="85" y="165.6" width="66" height="13.8" fill={POND_LIGHT} />
      <rect x="85" y="165.6" width="66" height="13.8" fill={GLOW_SOFT} opacity="0.35" />
      <path
        d="M90 166l7 13M120 166l6 12M138 166l5 9"
        stroke="white"
        strokeWidth="1"
        opacity="0.55"
      />
      <rect x="82" y="181" width="72" height="3.4" fill={CEDAR} />
      <rect x="82" y="184.4" width="72" height="12" fill={CEDAR_DARK} />
      <path d="M100 184.4v12M118 184.4v12M136 184.4v12" stroke={CEDAR} strokeWidth="0.8" />
      {[104, 108, 112, 116, 124].map((x, i) => (
        <g key={x}>
          <rect
            x={x - 1.3}
            y={177}
            width="2.6"
            height="4"
            rx="0.6"
            fill={[POND, CORAL, BRASS_LIGHT, TURQUOISE, MAPLE][i]}
          />
          <rect x={x - 0.6} y="175.8" width="1.2" height="1.4" fill={CHROME} />
        </g>
      ))}
      <rect x="130" y="175" width="5" height="6" rx="1" fill={TURQUOISE} opacity="0.85" />
      <path d="M131.4 175v-2.4M133.4 175v-3" stroke={BROWN} strokeWidth="0.6" />
      <path d="M80 196h76" stroke={CEDAR} strokeWidth="1" />
      {Array.from({ length: 19 }, (_, i) => (
        <rect
          key={i}
          x={80 + i * 4}
          y={i % 2 ? 204 : 206}
          width="4"
          height="2"
          fill={i % 2 ? "#3b3430" : CREAM_LIGHT}
        />
      ))}
      {Array.from({ length: 19 }, (_, i) => (
        <rect
          key={`b${i}`}
          x={80 + i * 4}
          y={i % 2 ? 206 : 204}
          width="4"
          height="2"
          fill={i % 2 ? CREAM_LIGHT : "#3b3430"}
        />
      ))}
      <Chair cx={104} />
      <Chair cx={136} s={0.92} />
    </g>
  );
}

/** The big plate-glass shop window with its paneled bulkhead. */
function FrontWindow({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <rect x="76" y="156" width="84" height="58" rx="1" fill={p.trim} />
      <Sash x={80} y={160} w={76} h={48} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <ShopInterior />
            <Pendant x={100} y={160} len={2} lit />
            <Pendant x={134} y={160} len={2} lit />
            {glow && <GlowSpot cx={104} cy={174} r={22} glow={glow} />}
            {glow && <GlowSpot cx={134} cy={174} r={20} glow={glow} />}
            <rect x="80" y="160" width="76" height="48" fill={GLOW_SOFT} opacity="0.12" />
          </>
        )}
      </Sash>
      <rect x="74" y="208" width="88" height="3.4" rx="1" fill={p.trimShade} />
      <rect x="76" y="211.4" width="84" height="14.6" fill={p.bulk} />
      {[79, 107, 135].map((x) => (
        <rect
          key={x}
          x={x}
          y="214"
          width="22"
          height="9.4"
          rx="0.8"
          fill="none"
          stroke={p.trim}
          strokeWidth="1.2"
        />
      ))}
      {worn && (
        <>
          <Boards x={84} y={168} w={34} h={36} />
          <CrackedPane x={122} y={160} w={34} h={48} />
          <g transform="rotate(-9 138 186)">
            <path d="M132 176l6-5 6 5" stroke={GRAY} strokeWidth="0.5" fill="none" />
            <rect x="128" y="176" width="20" height="9" rx="1" fill={CREAM_SHADE} opacity="0.85" />
            <text
              x="138"
              y="182.4"
              textAnchor="middle"
              fontSize="4"
              fontWeight="800"
              fill={GRAY}
              fontFamily="inherit"
            >
              CLOSED
            </text>
          </g>
          <path d="M80 218h80M118 212l4 12" stroke={GRAY} strokeWidth="0.8" opacity="0.5" />
        </>
      )}
    </g>
  );
}

/** The paneled front door with its transom, stone stoop and the porch lamp beside it. */
function Entrance({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <rect x="166" y="154" width="34" height="72" rx="1" fill={p.trim} />
      <Sash x={172} y={158} w={22} h={5} frame={p.trim} state={glassOf(worn)} muntins="vertical" />
      <rect x="171" y="167" width="24" height="59" fill={p.door} />
      <rect x="175" y="171" width="16" height="25" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      {!worn && (
        <>
          <rect x="175" y="171" width="16" height="10" fill="#efe4d2" opacity="0.6" />
          <path d="M177 192l7-14M183 194l6-10" stroke="white" strokeWidth="0.9" opacity="0.5" />
        </>
      )}
      <rect
        x="175"
        y="200"
        width="16"
        height="20"
        rx="1"
        fill="none"
        stroke={p.doorShade}
        strokeWidth="1.4"
      />
      <circle cx="192" cy="207" r="1.4" fill={worn ? GRAY : BRASS} />
      <rect x="171" y="222" width="24" height="4" fill={worn ? GRAY : BRASS} opacity="0.85" />
      <rect x="163" y="228" width="40" height="8" rx="1" fill={p.step} />
      <path d="M165 231h36" stroke={worn ? GRAY : CREAM_LIGHT} strokeWidth="0.8" />
      {worn ? (
        <>
          <Boards x={175} y={173} w={16} h={22} />
          <path d="M171 196l10 6-4 10" stroke={GRAY} strokeWidth="0.7" fill="none" opacity="0.5" />
          <path d="M168 229l6 4 8-2M190 230l5 5" stroke={GRAY} strokeWidth="0.8" fill="none" />
          <g transform="rotate(14 162 158)">
            <Lantern x={162} y={160} lit={false} s={0.74} />
          </g>
        </>
      ) : (
        <Lantern x={162} y={160} lit glow={glow} s={0.74} />
      )}
    </g>
  );
}

function SignBand({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="74" y="132" width="140" height="19" rx="2" fill={p.corner} />
      <rect x="76" y="134" width="136" height="15" rx="1.4" fill={p.plankDark} />
      {[80.6, 207.4].map((x) => (
        <g key={x}>
          <rect x={x - 2.6} y="136.4" width="5.2" height="10.2" rx="2.4" fill={CREAM_LIGHT} />
          <path
            d={`M${x - 2.6} 139.4l5.2 -2.4M${x - 2.6} 143.4l5.2 -2.4M${x - 2.6} 147l5.2 -2.4`}
            stroke={worn ? GRAY : BRICK}
            strokeWidth="1.2"
          />
          <path
            d={`M${x - 2.6} 141.4l5.2 -2.4M${x - 2.6} 145.2l5.2 -2.4`}
            stroke={worn ? GRAY_LIGHT : POLE_BLUE}
            strokeWidth="1"
          />
        </g>
      ))}
    </g>
  );
}

function SignLettering({ worn }: { worn?: boolean }) {
  return (
    <text
      x="144"
      y="145.2"
      textAnchor="middle"
      fontSize="10"
      fontWeight="800"
      letterSpacing="0.6"
      textLength="112"
      lengthAdjust="spacingAndGlyphs"
      fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
      opacity={worn ? 0.5 : 1}
      fontFamily={SERIF}
    >
      {worn ? "AL S BA BER SH P" : "AL'S BARBER SHOP"}
    </text>
  );
}

/**
 * The wall-mounted barber pole beside the door: a glass tube of red, cream and blue spirals between
 * chrome caps, under a milk-glass globe. Lit, the stripes climb (CSS, still for reduced motion).
 */
function BarberPole({ lit, glow, clip }: { lit: boolean; glow?: string; clip: string }) {
  const red = lit ? BRICK : "#a69890";
  const blue = lit ? POLE_BLUE : "#8f949a";
  const metal = lit ? CHROME : GRAY;
  const stripes = Array.from({ length: 7 }, (_, i) => 150 + i * 12);
  return (
    <g>
      <defs>
        <clipPath id={clip}>
          <rect x="206.4" y="162" width="9.2" height="38" rx="1" />
        </clipPath>
      </defs>
      {lit && (
        <style>{`@keyframes pc-barber-pole{to{transform:translateY(-12px)}}.pc-barber-pole{animation:pc-barber-pole 1.4s linear infinite}@media (prefers-reduced-motion:reduce){.pc-barber-pole{animation:none}}`}</style>
      )}
      {lit && glow && <GlowSpot cx={211} cy={176} r={24} glow={glow} />}
      <path d="M215 166h5M215 196h5" stroke={metal} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="206.4" y="162" width="9.2" height="38" fill={lit ? "white" : "#cfc8bd"} />
      <g clipPath={`url(#${clip})`}>
        <g className={lit ? "pc-barber-pole" : undefined}>
          {stripes.map((y) => (
            <g key={y}>
              <path d={`M206 ${y}L216 ${y - 6}V${y - 2.6}L206 ${y + 3.4}Z`} fill={red} />
              <path d={`M206 ${y + 6}L216 ${y}V${y + 2.6}L206 ${y + 8.6}Z`} fill={blue} />
            </g>
          ))}
        </g>
      </g>
      <rect
        x="206.4"
        y="162"
        width="9.2"
        height="38"
        fill="none"
        stroke={metal}
        strokeWidth="0.6"
      />
      <path d="M208 163.4v35" stroke="white" strokeWidth="1.2" opacity={lit ? 0.75 : 0.25} />
      <rect x="205" y="158" width="12" height="4.4" rx="1.6" fill={metal} />
      <rect x="205" y="199.6" width="12" height="4.4" rx="1.6" fill={metal} />
      <path d="M208 204h6l-3 4z" fill={metal} />
      <circle cx="211" cy="153" r="5.2" fill={lit ? GLOW_SOFT : GRAY_LIGHT} />
      {lit && <circle cx="211" cy="153.6" r="2.6" fill={GLOW_DEEP} opacity="0.8" />}
      <path
        d="M208 151a3.6 3.6 0 0 1 2.4-2.6"
        stroke="white"
        strokeWidth="0.9"
        fill="none"
        opacity={lit ? 0.9 : 0.4}
      />
      <rect x="209.6" y="146" width="2.8" height="2.4" rx="0.8" fill={metal} />
      {!lit && (
        <>
          <path
            d="M209 168l3 7-2 5 3 6"
            stroke="white"
            strokeWidth="0.7"
            fill="none"
            opacity="0.6"
          />
          <path d="M212 150l2 3-1 2" stroke={GRAY} strokeWidth="0.7" fill="none" />
        </>
      )}
    </g>
  );
}

/** A 1950s fire extinguisher on a wall bracket under a small FIRE plaque. */
function Extinguisher({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x - 4} y={y - 15} width="8" height="3.4" rx="0.8" fill={BRICK_DARK} />
      <text
        x={x}
        y={y - 12.4}
        textAnchor="middle"
        fontSize="2.4"
        fontWeight="800"
        fill={CREAM_LIGHT}
        fontFamily="inherit"
      >
        FIRE
      </text>
      <rect x={x - 2.6} y={y - 10} width="5.2" height="12" rx="2.2" fill={BRICK} />
      <rect x={x - 2.6} y={y - 5} width="5.2" height="3" fill={CREAM_LIGHT} opacity="0.8" />
      <rect x={x - 1.2} y={y - 12} width="2.4" height="2.4" fill={GRAY} />
      <path d={`M${x + 1.2} ${y - 11}c3 0 3 4 2 8`} stroke={BROWN} strokeWidth="0.8" fill="none" />
      <path d={`M${x - 3.4} ${y - 6}h6.8`} stroke={BRASS} strokeWidth="1" />
      <path d={`M${x - 1.6} ${y - 9}v8`} stroke="white" strokeWidth="0.7" opacity="0.5" />
    </g>
  );
}

/** A philco cathedral radio on the back counter, its dial glowing. */
function Radio() {
  return (
    <g>
      <path d="M84 181v-6a6 6 0 0 1 12 0v6z" fill={CEDAR} />
      <path d="M85.6 181v-5.4a4.4 4.4 0 0 1 8.8 0v5.4z" fill={CEDAR_DARK} />
      <path d="M87.6 174v6M90 172.6v7.4M92.4 174v6" stroke={CEDAR_LIGHT} strokeWidth="0.6" />
      <circle cx="90" cy="179.6" r="1.1" fill={GLOW_DEEP} />
      <SoundWaves x={97} y={175} s={0.45} />
    </g>
  );
}

function WornStreet({
  clutter,
  clip,
}: {
  clutter: ReturnType<BuildingIds["clutter"]>;
  clip: string;
}) {
  return (
    <g>
      <path d={SIDEWALK} fill="#cfc6b6" />
      <path
        d="M60 238l6 6 8 2M200 240l-4 6 6 4M150 236l2 5M270 238l-3 7M110 242l7 4"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
      <g {...clutter}>
        <g transform="rotate(7 76 133)">
          <SignBand p={WORN} worn />
          <SignLettering worn />
        </g>
        <path d="M212 132l2 14" stroke={GRAY} strokeWidth="0.6" />
        <g transform="rotate(6 78 156)">
          <StripedAwning
            x={78}
            y={156}
            w={80}
            h={11}
            stripes={10}
            a={MAPLE}
            b={CREAM_LIGHT}
            lean={5}
            worn
          />
        </g>
        <path
          d="M160 170l4 10M156 168l-2 9"
          stroke="#b9ad9a"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <g transform="rotate(-14 211 160)">
          <BarberPole lit={false} clip={`${clip}-worn`} />
        </g>
        <path d="M100 248l5-2 2 3-6 1zM230 246l6 1-2 3z" fill={GRAY_LIGHT} />
        <path d="M118 247c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <g transform="rotate(-24 262 246)">
          <rect x="254" y="244" width="14" height="3" fill="#a07a55" />
        </g>
        <path d="M184 246l3 1M188 249l2-2M182 250l2 1" stroke="#9ab3ad" strokeWidth="1" />
        <ScrubTuft x={64} y={238} s={0.9} />
        <ScrubTuft x={156} y={238} s={0.7} flip />
        <ScrubTuft x={226} y={238} s={0.8} />
        <Weeds
          spots={[
            [40, 238, 1.1],
            [52, 240, 0.8],
            [90, 237, 0.8],
            [140, 238, 0.9],
            [206, 238, 0.8],
            [248, 238, 1.1],
            [262, 240, 0.8],
            [306, 238, 1.1],
            [18, 240, 1],
            [196, 249, 0.6],
          ]}
        />
      </g>
    </g>
  );
}

function FreshStreet({ glow, clip }: { glow: string; clip: string }) {
  return (
    <g>
      <path d={SIDEWALK} fill={CREAM_SHADE} />
      <path d="M20 236H306" stroke={CREAM_LIGHT} strokeWidth="1.4" />
      <path
        d="M80 236l-3 16M150 236v16M220 236l3 16M280 236l4 16"
        stroke={CREAM_EDGE}
        strokeWidth="1"
      />
      <SignBand p={FRESH} />
      <SignLettering />
      <path d="M78 135h132" stroke="white" strokeWidth="0.7" opacity="0.4" />
      <StripedAwning x={78} y={156} w={80} h={11} stripes={10} a={MAPLE} b={CREAM_LIGHT} lean={5} />
      <text
        x="118"
        y="204"
        textAnchor="middle"
        fontSize="4.2"
        fontWeight="800"
        letterSpacing="0.4"
        fill={GOLD}
        stroke={BROWN}
        strokeWidth="0.25"
        fontFamily={SERIF}
      >
        HAIRCUTS · SHAVES · 75¢
      </text>
      <path
        d="M81 207h74M172 158.6h22"
        stroke="white"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.8"
      />
      <g>
        <path d="M180 176l3-3 3 3" stroke={BROWN} strokeWidth="0.5" fill="none" />
        <rect x="177" y="176" width="12" height="6" rx="1" fill={CREAM_LIGHT} />
        <text
          x="183"
          y="180.6"
          textAnchor="middle"
          fontSize="3.4"
          fontWeight="800"
          fill={MAPLE_DARK}
          fontFamily="inherit"
        >
          OPEN
        </text>
      </g>
      <BarberPole lit glow={glow} clip={`${clip}-lit`} />
      <AlarmBell x={275} y={172} s={0.7} />
      <g>
        <ellipse cx="160" cy="236" rx="4" ry="1.2" fill={SHADOW} />
        <path d="M156 236h8l-1-6h-6z" fill={CEDAR} />
        <circle cx="158" cy="229" r="2.4" fill={CORAL} />
        <circle cx="162" cy="228.4" r="2.6" fill={GOLD} />
      </g>
      <g>
        <ellipse cx="208" cy="236" rx="4" ry="1.2" fill={SHADOW} />
        <path d="M204 236h8l-1-6h-6z" fill={CEDAR} />
        <circle cx="206" cy="229" r="2.4" fill={MAPLE} />
        <circle cx="210" cy="228.6" r="2.4" fill={CORAL} />
      </g>
      <Shrub x={292} y={246} r={8} flowers={[MAPLE, GOLD]} />
      <Shrub x={78} y={246} r={7} flowers={[CORAL, GOLD]} />
      <CedarTree x={308} y={250} scale={0.56} />
      <CedarTree x={14} y={250} scale={0.5} />
    </g>
  );
}

/**
 * Building 7: Al's Barber Shop, a 1931 front-gabled clapboard shop with a cedar-shingle gable, a
 * striped canvas awning over the big chair window and a board-and-batten back room. Restored, the
 * red-white-and-blue barber pole lights up and turns beside the door under a crisp fascia sign.
 */
export function AlsBarberShop({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay, layer } = ids;
  const clip = `${glow}-pole`;

  return (
    <BuildingSvg name="Al's Barber Shop" ids={ids} svg={svg}>
      <Annex p={WORN} worn />
      <Facade p={WORN} worn />
      <Roof p={WORN} worn />
      <FrontWindow p={WORN} worn />
      <Entrance p={WORN} worn />

      <g {...overlay(4)}>
        <Annex p={FRESH} />
      </g>
      <g {...overlay(3)}>
        <Facade p={FRESH} />
      </g>
      <g {...overlay(5)}>
        <Roof p={FRESH} />
      </g>
      <g {...overlay(1)}>
        <FrontWindow p={FRESH} glow={glow} />
      </g>
      <g {...overlay(2)}>
        <Entrance p={FRESH} glow={glow} />
      </g>
      <g {...layer(3)}>
        <Sink x={148} y={182} w={9} />
      </g>
      <g {...layer(5)}>
        <Radio />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={66} y={170} dir={-1} s={0.8} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={118} y={160.6} r={2.6} />
        <Extinguisher x={294} y={216} />
      </g>

      <WornStreet clutter={ids.clutter()} clip={clip} />
      <g {...overlay(8)}>
        <FreshStreet glow={glow} clip={clip} />
      </g>
      <g {...layer(6)}>
        <Bench x={38} y={250} />
      </g>
    </BuildingSvg>
  );
}
