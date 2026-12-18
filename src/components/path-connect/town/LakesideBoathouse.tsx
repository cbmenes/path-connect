import { useBuilding, wornPaint, type BuildingProps } from "./building";
import {
  BIRCH,
  BIRCH_SHADE,
  LAKE,
  LAKE_DARK,
  LAKE_DEEP,
  LAKE_LIGHT,
  PENNANT,
  PENNANT_DARK,
  PINE_DARK,
  PINE_LIGHT,
} from "./bluebird-lake";
import {
  BulbRow,
  DockDeck,
  PennantFlag,
  Reeds,
  Ripples,
  Rowboat,
  SERIF,
  Sparkles,
} from "./bluebird-lake-kit";
import { ChippedPaint, CrackedPane, MissingShingles, ScrubTuft } from "./cedar-hollow-kit";
import {
  AQUA,
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  WOOD,
  WOOD_DARK,
  WOOD_LIGHT,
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
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WallSpeaker,
  WaterPipe,
} from "./parts";

type Pt = [number, number];
const r2 = (n: number) => +n.toFixed(2);

const FRESH = {
  board: "#c98f5e",
  batten: "#a8714a",
  trim: BIRCH,
  trimShade: BIRCH_SHADE,
  roof: PINE_DARK,
  roofLight: PINE_LIGHT,
  door: LAKE,
  doorDark: LAKE_DARK,
  slip: "#2f3a40",
  sign: PENNANT,
  signEdge: BIRCH,
  post: WOOD_DARK,
  postTop: WOOD_LIGHT,
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);
const HOLE = "#4a4038";
const PLANK = "#a99c86";
const MURK = "#7f8a78";
const ROPE = "#c9b48a";

const SLIP = { x0: 66, x1: 148, top: 136 } as const;
const POSTS = [6, 64, 150, 316] as const;
const POST_TOP = 194;

function sag(a: Pt, b: Pt, depth: number, n: number): Pt[] {
  const cx = (a[0] + b[0]) / 2;
  const cy = (a[1] + b[1]) / 2 + depth * 2;
  return Array.from({ length: n }, (_, i) => {
    const u = (i + 0.5) / n;
    return [
      r2((1 - u) ** 2 * a[0] + 2 * (1 - u) * u * cx + u ** 2 * b[0]),
      r2((1 - u) ** 2 * a[1] + 2 * (1 - u) * u * cy + u ** 2 * b[1]),
    ];
  });
}

const SPANS: [Pt, Pt, number][] = [
  [[POSTS[0], POST_TOP], [POSTS[1], POST_TOP], 5],
  [[POSTS[1], POST_TOP], [POSTS[2], POST_TOP], 8],
  [[POSTS[2], POST_TOP], [POSTS[3], POST_TOP], 13],
];
const STRING_BULBS = SPANS.flatMap(([a, b, n]) => sag(a, b, 3.4, n));

function Water({ murky }: { murky?: boolean }) {
  return (
    <g>
      <path d="M0 220H320V280H0Z" fill={murky ? MURK : LAKE} />
      <path d="M0 220H320V230H0Z" fill={murky ? "#6d7866" : LAKE_DARK} opacity="0.45" />
      {murky ? (
        <g>
          <path
            d="M24 246c10-3 22-2 28 2-8 3-20 3-28-2zM232 258c10-3 20-2 26 2-8 3-18 2-26-2zM120 270c8-2 16-1 20 2-6 2-14 2-20-2z"
            fill="#8f9a62"
            opacity="0.8"
          />
          <path d="M60 236l8 2-2 2zM196 250l6-1 1 2z" fill="#a57a4a" opacity="0.8" />
        </g>
      ) : (
        <g>
          <Ripples
            lines={[
              [20, 244, 18],
              [96, 262, 22],
              [176, 248, 16],
              [250, 266, 20],
              [140, 274, 14],
              [292, 240, 14],
            ]}
          />
          <Sparkles
            points={[
              [60, 256, 0.9],
              [212, 262, 1],
              [300, 252, 0.8],
            ]}
          />
        </g>
      )}
    </g>
  );
}

/** The plank dock: a deck on each side of the slip and the tarred posts standing through it. */
function Dock({ p, worn, part }: { p: Paint; worn?: boolean; part: "left" | "right" }) {
  const left = part === "left";
  const posts = left ? POSTS.slice(0, 2) : POSTS.slice(2);
  return (
    <g>
      {left ? (
        <DockDeck x={0} y={212} w={66} depth={8} worn={worn} broken={worn ? [6, 9] : []} />
      ) : (
        <DockDeck x={148} y={212} w={172} depth={8} worn={worn} broken={worn ? [12, 13, 30] : []} />
      )}
      {posts.map((x, i) => {
        const lean = worn ? (i ? 9 : -6) : 0;
        return (
          <g key={x} transform={lean ? `rotate(${lean} ${x} 222)` : undefined}>
            <rect x={x - 2.4} y={POST_TOP} width="4.8" height="30" rx="0.8" fill={p.post} />
            <ellipse cx={x} cy={POST_TOP} rx="2.4" ry="0.9" fill={p.postTop} />
            <path d={`M${x - 2.4} 204h4.8`} stroke={BROWN} strokeWidth="0.8" opacity="0.5" />
          </g>
        );
      })}
    </g>
  );
}

/** The board-and-batten boathouse body: gable, slip doors and the BOATHOUSE board. */
function Shed({ p, worn }: { p: Paint; worn?: boolean }) {
  const battens = Array.from({ length: 31 }, (_, i) => {
    const x = 57 + i * 7;
    const top = r2(124 - 60 * (1 - Math.abs(x - 160) / 106));
    return `M${x} ${Math.max(64, top)}V212`;
  }).join("");
  return (
    <g>
      <path d="M54 124L160 64L266 124V212H54Z" fill={p.board} />
      <path d={battens} stroke={p.batten} strokeWidth="1.5" />
      <path d="M262 126V212" stroke={BROWN} strokeWidth="2" opacity="0.1" />
      <path
        d="M36 130L160 60L284 130"
        stroke={p.roof}
        strokeWidth="11"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M38 125L160 56L282 125"
        stroke={p.roofLight}
        strokeWidth="1"
        fill="none"
        opacity={worn ? 0.2 : 0.5}
      />
      <path d="M44 132L160 66.6L276 132" stroke={p.trim} strokeWidth="2" fill="none" />
      <path d="M152 80h16v8h-16z" fill={p.trim} transform="rotate(45 160 84)" />
      <path
        d="M155 82h10M155 85h10"
        stroke={p.batten}
        strokeWidth="0.8"
        transform="rotate(45 160 84)"
      />
      <rect
        x={SLIP.x0 - 4}
        y={SLIP.top - 4}
        width={SLIP.x1 - SLIP.x0 + 8}
        height="5"
        fill={p.trim}
      />
      <rect x={SLIP.x0 - 4} y={SLIP.top} width="4" height={224 - SLIP.top} fill={p.trim} />
      <rect x={SLIP.x1} y={SLIP.top} width="4" height={224 - SLIP.top} fill={p.trim} />
      <rect
        x={SLIP.x0}
        y={SLIP.top + 1}
        width={SLIP.x1 - SLIP.x0}
        height={223 - SLIP.top}
        fill={p.slip}
      />
      <path
        d={`M${SLIP.x0} 212h${SLIP.x1 - SLIP.x0}V224H${SLIP.x0}Z`}
        fill={worn ? "#5a6658" : LAKE_DEEP}
      />
      {worn ? (
        <>
          <g transform={`rotate(7 ${SLIP.x0} ${SLIP.top + 2})`}>
            <SlipLeaf x={SLIP.x0 + 1} w={40} p={p} />
          </g>
          <path
            d={`M${SLIP.x1 - 1} ${SLIP.top + 2}L${SLIP.x1 - 26} ${SLIP.top + 8}V214L${SLIP.x1 - 1} 210Z`}
            fill={p.door}
          />
          <path
            d={`M${SLIP.x1 - 3} ${SLIP.top + 6}L${SLIP.x1 - 24} 210M${SLIP.x1 - 24} ${SLIP.top + 12}L${SLIP.x1 - 3} 206`}
            stroke={p.doorDark}
            strokeWidth="1.4"
          />
          <path
            d="M70 214c8 3 18 2 24 6M118 216c6 0 12 3 16 6"
            stroke="#6f7a4a"
            strokeWidth="1"
            fill="none"
          />
          <MissingShingles x={80} y={102} w={22} h={7} angle={-29} />
          <MissingShingles x={214} y={96} w={18} h={6} angle={29} />
          <path d="M58 130h14v12H58zM240 150h10v16h-10z" fill={HOLE} opacity="0.7" />
          <Grime
            streaks="M60 130v76M156 120v90M200 104v24M252 128v80"
            flecks={[
              [170, 140],
              [258, 188],
            ]}
          />
          <ChippedPaint
            spots={[
              [56, 200, 0.6],
              [154, 176, 0.5],
              [180, 118, 0.5],
            ]}
          />
        </>
      ) : (
        <>
          <SlipLeaf x={SLIP.x0 + 1} w={40} p={p} />
          <SlipLeaf x={SLIP.x0 + 41} w={40} p={p} />
          <path d={`M${SLIP.x0 + 41} ${SLIP.top + 2}V212`} stroke={p.doorDark} strokeWidth="1" />
        </>
      )}
    </g>
  );
}

function SlipLeaf({ x, w, p }: { x: number; w: number; p: Paint }) {
  const y0 = SLIP.top + 2;
  return (
    <g>
      <rect x={x} y={y0} width={w} height={212 - y0} fill={p.door} />
      <path
        d={Array.from(
          { length: Math.floor(w / 6.6) },
          (_, i) => `M${x + 4 + i * 6.6} ${y0}V212`,
        ).join("")}
        stroke={p.doorDark}
        strokeWidth="0.8"
        opacity="0.45"
      />
      <path
        d={`M${x + 2} ${y0 + 4}h${w - 4}M${x + 2} 208h${w - 4}M${x + 3} 207L${x + w - 3} ${y0 + 5}`}
        stroke={BIRCH}
        strokeWidth="2.2"
      />
    </g>
  );
}

function SignBoard({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(-7 160 103)" : undefined}>
      <rect x="114" y="95" width="92" height="16" rx="2.4" fill={p.signEdge} />
      <rect x="116.6" y="97.4" width="86.8" height="11.2" rx="1.6" fill={p.sign} />
      <text
        x="160"
        y="106.3"
        textAnchor="middle"
        fontSize="8"
        fontWeight="800"
        letterSpacing="1.2"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        opacity={worn ? 0.72 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            BOAT<tspan fillOpacity="0.16">H</tspan>OUS
            <tspan dy="2" rotate="18">
              E
            </tspan>
          </>
        ) : (
          "BOATHOUSE"
        )}
      </text>
      {worn && (
        <>
          <ChippedPaint
            spots={[
              [118, 98, 0.5],
              [190, 104, 0.4],
            ]}
          />
          <path d="M206 103c2 4 2 8 0 12" stroke={GRAY} strokeWidth="0.8" fill="none" />
        </>
      )}
    </g>
  );
}

/** The club room's three-sided bay window over the dock, glowing when `lit`. */
function BayWindow({ p, worn, lit }: { p: Paint; worn?: boolean; lit?: boolean }) {
  const glass = worn ? "#8f8b82" : lit ? "#f6dca4" : "#d3e8e3";
  return (
    <g>
      <path d="M176 136h72l-6-6h-60z" fill={p.roof} />
      <path d="M178 135.6h68" stroke={p.trim} strokeWidth="1.4" />
      <path d="M180 137L192 140V170L180 166Z" fill={p.trim} />
      <path d="M244 137L232 140V170L244 166Z" fill={p.trimShade} />
      <rect x="192" y="137" width="40" height="33" fill={p.trim} />
      <path d="M182 141L190 143V166L182 163Z" fill={glass} />
      <path d="M242 141L234 143V166L242 163Z" fill={glass} />
      <Sash
        x={195}
        y={141}
        w={34}
        h={25}
        frame={p.trim}
        state={worn ? "grime" : lit ? "lit" : "clean"}
        muntins="grid"
      >
        {lit && (
          <g>
            <path d="M195 141h6v25h-6zM223 141h6v25h-6z" fill={PENNANT} opacity="0.75" />
            <rect x="202" y="158" width="20" height="8" fill="#b98a5e" opacity="0.8" />
            <Pendant x={212} y={141} len={4} lit />
          </g>
        )}
      </Sash>
      <path d="M180 170h64l-8 6h-48z" fill={p.trimShade} />
      <path d="M188 176l4 8M236 176l-4 8" stroke={p.trim} strokeWidth="2" />
      {worn && (
        <>
          <Boards x={195} y={141} w={34} h={25} />
          <path d="M182 141l8 2v10l-8-2z" fill={HOLE} opacity="0.6" />
          <Grime streaks="M186 168v8M238 168v8" />
        </>
      )}
    </g>
  );
}

/** The coat room: a small window and the lake-blue door onto the dock. */
function CoatRoom({ p, worn, lit }: { p: Paint; worn?: boolean; lit?: boolean }) {
  return (
    <g>
      <Sash
        x={205}
        y={186}
        w={14}
        h={12}
        frame={p.trim}
        state={worn ? "grime" : lit ? "lit" : "clean"}
        muntins="vertical"
      >
        {lit && (
          <g>
            <path d="M207 187v4M213 187v4M217 187v4" stroke={BROWN} strokeWidth="0.6" />
            <path d="M205.6 191h3l-0.4 6h-2.4zM211.6 191h3l-0.4 6h-2.4z" fill={LAKE_DARK} />
            <path d="M215.6 191h3l-0.4 5h-2.4z" fill={PENNANT_DARK} />
          </g>
        )}
      </Sash>
      <rect x="234" y="176" width="22" height="36" rx="1" fill={p.trim} />
      <rect x="236.4" y="178.4" width="17.2" height="33.6" fill={p.door} />
      <rect
        x="239"
        y="181"
        width="12"
        height="9"
        rx="1"
        fill={worn ? "#7d786e" : lit ? GLOW_SOFT : "#d3e8e3"}
      />
      <path d="M245 181v9" stroke={p.doorDark} strokeWidth="0.7" />
      <path d="M239 196h12M239 203h12" stroke={p.doorDark} strokeWidth="0.8" opacity="0.6" />
      <circle cx="251.6" cy="197" r="0.9" fill={worn ? GRAY : BRASS} />
      {worn && (
        <>
          <CrackedPane x={205} y={186} w={14} h={12} />
          <path d="M236.4 178.4l17.2 33.6" stroke={PLANK} strokeWidth="1.6" opacity="0.8" />
        </>
      )}
    </g>
  );
}

/** The washroom lean-to on the dock's right, its frosted window showing a basin when restored. */
function Washroom({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M266 156L306 166V212H266Z" fill={p.board} />
      <path
        d="M272 158v54M279 160v52M286 162v50M293 163v49M300 165v47"
        stroke={p.batten}
        strokeWidth="1.4"
      />
      <path d="M262 150L310 162V167L262 155Z" fill={p.roof} />
      <Sash
        x={279}
        y={176}
        w={14}
        h={12}
        frame={p.trim}
        state={worn ? "grime" : "clean"}
        muntins="none"
      >
        {!worn && (
          <g>
            <rect x="279" y="176" width="14" height="12" fill="#e4eef0" />
            <Sink x={286} y={186} w={9} />
          </g>
        )}
      </Sash>
      {worn ? (
        <>
          <Boards x={279} y={176} w={14} h={12} />
          <Grime streaks="M270 160v48M302 168v40" />
          <MissingShingles x={280} y={158} w={14} h={4} angle={14} />
        </>
      ) : (
        <WaterPipe d="M308 212v-26h-2" valve={[308, 200]} />
      )}
    </g>
  );
}

/** A coiled and tangled mooring line on the dock. */
function RopeCoil({ x, y, tangled }: { x: number; y: number; tangled?: boolean }) {
  return tangled ? (
    <path
      d={`M${x - 8} ${y}c2-4 10-4 12 0-2 3-10 3-11-1 3-3 9-2 10 1M${x + 4} ${y}c4 2 6 6 10 6s6 4 4 8`}
      stroke={ROPE}
      strokeWidth="1.2"
      fill="none"
      opacity="0.85"
    />
  ) : (
    <g>
      <ellipse cx={x} cy={y} rx="7" ry="2.4" fill="none" stroke={ROPE} strokeWidth="1.4" />
      <ellipse cx={x} cy={y - 0.4} rx="4.4" ry="1.4" fill="none" stroke={ROPE} strokeWidth="1.2" />
    </g>
  );
}

/** A 1950s mahogany runabout at its waterline (`x`, `y`), bow to the right. */
function Runabout({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-30 -8h50c6 0 10 2 12 4l-4 4h-54c-3 0-4-3-4-8z" fill="#8a4a2c" />
      <path d="M-30 -8h50c6 0 10 2 12 4" stroke={CREAM_LIGHT} strokeWidth="1.2" fill="none" />
      <path d="M-28 -4h54" stroke="#6b3620" strokeWidth="0.8" />
      <path d="M-26 -8.6h44" stroke="#b06a40" strokeWidth="1.4" />
      <path d="M4 -9l4-6h6l-2 6z" fill="#cfe3ea" opacity="0.85" />
      <path d="M4 -9l4-6h6" stroke={CHROME} strokeWidth="0.8" fill="none" />
      <rect x="-20" y="-12" width="12" height="3.6" rx="1.4" fill={PENNANT} />
      <path d="M-26 1h52" stroke={LAKE_LIGHT} strokeWidth="1" opacity="0.6" />
    </g>
  );
}

function LifeRing({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="4.6" fill="none" stroke={PENNANT} strokeWidth="2.6" />
      <circle
        cx={x}
        cy={y}
        r="4.6"
        fill="none"
        stroke={BIRCH}
        strokeWidth="2.6"
        strokeDasharray="3.6 3.6"
      />
    </g>
  );
}

function WornDock({ clutter }: { clutter: ReturnType<ReturnType<typeof useBuilding>["clutter"]> }) {
  return (
    <g {...clutter}>
      <RopeCoil x={34} y={216} tangled />
      <RopeCoil x={188} y={216} tangled />
      <path d="M6 196c4 8 2 16-2 22" stroke={ROPE} strokeWidth="1" fill="none" />
      <Reeds x={8} y={226} s={0.9} />
      <Reeds x={160} y={226} s={0.7} flip />
      <Reeds x={312} y={226} s={0.85} flip />
      <Reeds x={60} y={240} s={0.7} />
      <Reeds x={262} y={246} s={0.7} flip />
      <ScrubTuft x={52} y={212} s={0.5} />
      <ScrubTuft x={262} y={212} s={0.5} flip />
      <g transform="translate(116 238) rotate(-14)">
        <Rowboat x={0} y={0} s={0.7} beached />
      </g>
      <path d="M220 214l12-2 2 2-12 2z" fill={PLANK} />
    </g>
  );
}

function FreshDock({ glow }: { glow: string }) {
  return (
    <g>
      <rect x={SLIP.x0} y={SLIP.top + 1} width={SLIP.x1 - SLIP.x0} height="76" fill="#4a3b30" />
      <rect
        x={SLIP.x0}
        y={SLIP.top + 1}
        width={SLIP.x1 - SLIP.x0}
        height="76"
        fill={GLOW_SOFT}
        opacity="0.18"
      />
      <path d={`M${SLIP.x0} 212h${SLIP.x1 - SLIP.x0}V224H${SLIP.x0}Z`} fill={LAKE} />
      <Ripples
        lines={[
          [74, 218, 12],
          [118, 221, 14],
        ]}
        color={LAKE_LIGHT}
      />
      <Pendant x={107} y={SLIP.top + 1} len={10} lit />
      <Runabout x={106} y={220} />
      <path d={`M${SLIP.x0} ${SLIP.top + 2}l-12 6V214l12 -2z`} fill={FRESH.door} />
      <path d={`M${SLIP.x1 + 4} ${SLIP.top + 2}l12 6V214l-12 -2z`} fill={FRESH.door} />
      <path
        d={`M${SLIP.x0 - 2} ${SLIP.top + 6}l-8 4M${SLIP.x0 - 2} 208l-8 2M${SLIP.x1 + 6} ${SLIP.top + 6}l8 4M${SLIP.x1 + 6} 208l8 2`}
        stroke={BIRCH}
        strokeWidth="1.8"
      />
      <GlowSpot cx={110} cy={140} r={26} glow={glow} />
      <Lantern x={112} y={120} lit glow={glow} s={0.82} />
      <BulbRow points={STRING_BULBS} lit glow={glow} r={1.3} />
      {SPANS.map(([a, b], i) => (
        <path
          key={i}
          d={`M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${a[1] + 6.8} ${b[0]} ${b[1]}`}
          stroke={BROWN}
          strokeWidth="0.5"
          fill="none"
          opacity="0.7"
        />
      ))}
      <path d="M160 58V38" stroke={GOLD} strokeWidth="1.3" />
      <circle cx="160" cy="37.4" r="1.4" fill={GOLD} />
      <PennantFlag x={160.6} y={39} w={16} h={7} />
      <path d="M190 176h44v3h-44z" fill={WOOD} />
      {[194, 200, 206, 212, 218, 224, 230].map((x, i) => (
        <circle key={x} cx={x} cy={175 - (i % 2)} r="2" fill={[PENNANT, GOLD, BIRCH][i % 3]} />
      ))}
      <LifeRing x={164} y={168} />
      <RopeCoil x={34} y={216} />
      <path d="M316 200c-12 10-24 22-30 32" stroke={ROPE} strokeWidth="0.9" fill="none" />
      <Rowboat x={268} y={232} s={0.86} color={PENNANT} />
      <Rowboat x={30} y={236} s={0.8} flip />
      <path d="M6 200c4 10 10 20 18 30" stroke={ROPE} strokeWidth="0.9" fill="none" />
    </g>
  );
}

/**
 * Building 15: the lakeside boathouse out on its dock, a 1920s board-and-batten boathouse under a
 * pine-green gable with lake-blue slip doors, a club-room bay window, a coat-room door and a
 * washroom lean-to, all on a plank dock over tarred posts. Restored, string lights glow along the
 * dock, a lantern shines over the open slip with a mahogany runabout inside, the bay window is
 * warm with light, the BOATHOUSE board is crisp and rowboats are moored in clear blue water.
 */
export function LakesideBoathouse({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <BuildingSvg name="Lakeside Boathouse" ids={ids} svg={svg}>
      <Water murky />
      <g {...overlay(8)}>
        <Water />
      </g>
      <Washroom p={WORN} worn />
      <Shed p={WORN} worn />
      <g {...until(5)}>
        <path d="M146 66l6 4M30 132l8 -2" stroke={GRAY} strokeWidth="1.4" />
        <SignBoard p={WORN} worn />
      </g>
      <BayWindow p={WORN} worn />
      <CoatRoom p={WORN} worn />
      <Lantern x={112} y={120} lit={false} s={0.82} />
      <g {...until(6)}>
        <Dock p={WORN} worn part="left" />
      </g>
      <g {...until(4)}>
        <Dock p={WORN} worn part="right" />
      </g>

      <g {...overlay(5)}>
        <Shed p={FRESH} />
        <SignBoard p={FRESH} />
        <Lantern x={112} y={120} lit={false} s={0.82} />
        <WallSpeaker x={262} y={142} r={3} />
        <SoundWaves x={266} y={142} s={0.5} />
      </g>
      <g {...overlay(1)}>
        <GlowSpot cx={212} cy={154} r={34} glow={glow} />
        <BayWindow p={FRESH} lit />
      </g>
      <g {...overlay(2)}>
        <GlowSpot cx={212} cy={192} r={14} glow={glow} />
        <CoatRoom p={FRESH} lit />
      </g>
      <g {...overlay(3)}>
        <Washroom p={FRESH} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={212} y={143.4} r={2.2} />
      </g>
      <g {...overlay(6)}>
        <Dock p={FRESH} part="left" />
        <rect x="18.8" y="132" width="2.4" height="84" fill={FRESH.post} />
        <SpeakerHorn x={18} y={136} dir={-1} s={0.66} />
        <SpeakerHorn x={22} y={136} s={0.66} />
      </g>
      <g {...overlay(4)}>
        <Dock p={FRESH} part="right" />
        <WaterPipe d="M312 222v-14h-4" valve={[312, 214]} />
        <path d="M308 208h-3v2.6" stroke={BRASS} strokeWidth="1.4" fill="none" />
        <path d="M305 212.4c-0.8 1.4-0.8 2.2 0 2.8 0.8-0.6 0.8-1.4 0-2.8z" fill={AQUA} />
        <ellipse cx="296" cy="216" rx="6" ry="2" fill="none" stroke={PINE_DARK} strokeWidth="1.2" />
      </g>

      <WornDock clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshDock glow={glow} />
        <AlarmBell x={160} y={192} s={0.55} />
        <ellipse cx="160" cy="222" rx="140" ry="3" fill={GLOW} opacity="0.12" />
      </g>
    </BuildingSvg>
  );
}
