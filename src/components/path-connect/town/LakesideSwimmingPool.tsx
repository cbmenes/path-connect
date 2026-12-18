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
} from "./bluebird-lake";
import { BeachUmbrella, RedDirt, Sparkles, SERIF } from "./bluebird-lake-kit";
import { ChippedPaint, CrackedPane, Overgrowth, ScrubTuft } from "./cedar-hollow-kit";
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
  SHADOW,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BuildingSvg,
  GlowSpot,
  Grime,
  Intercom,
  PullStation,
  Sash,
  Shrub,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
} from "./parts";

const r2 = (n: number) => +n.toFixed(2);

const FRESH = {
  wall: BIRCH,
  wallShade: BIRCH_SHADE,
  band: LAKE,
  trim: LAKE_DARK,
  coping: CREAM_LIGHT,
  door: PENNANT,
  doorDark: PENNANT_DARK,
  deck: "#e8dfcf",
  deckLine: "#cdbfa8",
  rim: CREAM_LIGHT,
  rimShade: "#d9cdb8",
  tile: LAKE_LIGHT,
  pole: "#5a6f78",
  board: LAKE_DARK,
  boardEdge: BIRCH,
  chair: BIRCH,
  cushion: PENNANT,
  base: "#b9694b",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);
const HOLE = "#5b4535";
const NEON = "#3fd2c8";
const NEON_CORE = "#d9fffb";

const RIM = "M64 209H256L267 245H53Z";
const BASIN = "M68.6 212.4H251.4L261.4 242H58.6Z";
const LANES = [100, 130, 160, 190, 220];
const laneFoot = (x: number) => r2(160 + (x - 160) * 1.1);

/** One single-story bathhouse wing: lake-blue band, jalousie clerestories and a red door. */
function Wing({
  p,
  x,
  windows,
  door,
  worn,
}: {
  p: Paint;
  x: number;
  windows: number[];
  door: number;
  worn?: boolean;
}) {
  return (
    <g>
      <rect x={x} y="150" width="94" height="54" fill={p.wall} />
      <rect x={x - 3} y="145" width="100" height="6" rx="1.4" fill={p.coping} />
      <path d={`M${x - 3} 150.4h100`} stroke={p.wallShade} strokeWidth="0.8" />
      <rect x={x} y="151" width="94" height="6" fill={p.band} />
      <path d={`M${x} 157h94`} stroke={p.trim} strokeWidth="1" />
      <rect x={x} y="199" width="94" height="5" fill={p.base} />
      {windows.map((wx) => (
        <g key={wx}>
          <Sash
            x={wx}
            y={164}
            w={16}
            h={11}
            frame={p.trim}
            state={worn ? "grime" : "clean"}
            muntins="none"
          >
            {!worn && (
              <path
                d={`M${wx} 166.6h16M${wx} 169.4h16M${wx} 172.2h16`}
                stroke={CHROME}
                strokeWidth="0.7"
                opacity="0.9"
              />
            )}
          </Sash>
          <rect x={wx - 2} y="177" width="20" height="2" rx="0.6" fill={p.wallShade} />
        </g>
      ))}
      <rect x={door - 1.6} y="175" width="17.2" height="29" rx="1" fill={p.trim} />
      <rect x={door} y="177" width="14" height="27" fill={p.door} />
      <path
        d={`M${door + 2} 181h10M${door + 2} 186h10M${door + 2} 191h10`}
        stroke={p.doorDark}
        strokeWidth="1"
        opacity="0.55"
      />
      <circle cx={door + 11.4} cy="194" r="0.9" fill={worn ? GRAY : BRASS} />
      <path d={`M${x + 92} 152v46`} stroke={BROWN} strokeWidth="1" opacity="0.08" />
      {worn && (
        <>
          <Boards x={windows[0]!} y={164} w={16} h={11} />
          <Boards x={windows[2]!} y={164} w={16} h={11} />
          <CrackedPane x={windows[1]!} y={164} w={16} h={11} />
          <Grime
            streaks={`M${x + 6} 158v36M${x + 40} 158v38M${x + 80} 158v34`}
            flecks={[[x + 30, 182]]}
          />
          <ChippedPaint
            spots={[
              [x + 4, 186, 0.6],
              [x + 56, 190, 0.5],
              [x + 70, 152, 0.45],
            ]}
          />
          <path
            d={`M${door} 177l14 27M${door + 14} 177l-14 27`}
            stroke="#a99c86"
            strokeWidth="1.6"
            opacity="0.8"
          />
          <path d={`M${x + 20} 145h18v4h-18z`} fill={HOLE} opacity="0.6" />
        </>
      )}
    </g>
  );
}

/** The entrance tower with its porthole, marquee and gated double doors onto the deck. */
function Tower({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="126" y="112" width="68" height="92" fill={p.wall} />
      <rect x="122" y="107" width="76" height="6" rx="1.4" fill={p.coping} />
      <rect x="126" y="113" width="68" height="6" fill={p.band} />
      <path d="M126 119h68" stroke={p.trim} strokeWidth="1" />
      {[132, 188].map((x) => (
        <rect key={x} x={x - 1.4} y="122" width="2.8" height="34" rx="1" fill={p.wallShade} />
      ))}
      <circle cx="160" cy="136" r="10" fill={p.trim} />
      <circle cx="160" cy="136" r="7.6" fill={worn ? "#8f8b82" : "#d3e8e3"} />
      {!worn && (
        <path
          d="M155 140l7-9M158 142l5-6"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.5"
        />
      )}
      <rect x="138" y="157" width="44" height="5" rx="1.4" fill={p.trim} />
      <rect x="144" y="162" width="32" height="42" rx="1" fill={p.trim} />
      <rect x="146" y="164" width="13.4" height="40" fill={p.door} />
      <rect x="160.6" y="164" width="13.4" height="40" fill={p.door} />
      {[146, 160.6].map((x) => (
        <g key={x}>
          <rect
            x={x + 2.4}
            y="167"
            width="8.6"
            height="14"
            rx="1"
            fill={worn ? "#7d786e" : "#d3e8e3"}
          />
          <rect
            x={x + 2.4}
            y="185"
            width="8.6"
            height="15"
            rx="1"
            fill="none"
            stroke={p.doorDark}
            strokeWidth="0.8"
          />
        </g>
      ))}
      <rect x="126" y="199" width="68" height="5" fill={p.base} />
      {[132, 188].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="170" width="8" height="34" fill={p.wall} />
          <rect x={x - 5} y="167" width="10" height="3.4" rx="1" fill={p.wallShade} />
          <path d={`M${x + 2.6} 172v30`} stroke={BROWN} strokeWidth="0.7" opacity="0.12" />
          <rect x={x - 1.6} y="163" width="3.2" height="4" fill={worn ? GRAY : BRASS} />
          <circle cx={x} cy="159.6" r="4" fill={worn ? "#8a857a" : GRAY_LIGHT} />
        </g>
      ))}
      {worn ? (
        <>
          <Boards x={146} y={166} w={28} h={34} />
          <path d="M155 128l3 6-2 5 4 4" stroke={GRAY_LIGHT} strokeWidth="0.9" fill="none" />
          <path d="M128.2 159.6a4 4 0 0 1 7.6-1.4z" fill={HOLE} opacity="0.75" />
          <Grime streaks="M130 120v36M190 120v40M150 120v10M172 120v12" />
          <ChippedPaint
            spots={[
              [128, 186, 0.5],
              [178, 150, 0.5],
            ]}
          />
        </>
      ) : (
        <path
          d="M126 112.6h68M30 150.6h94M196 150.6h94"
          stroke="white"
          strokeWidth="0.8"
          opacity="0.6"
        />
      )}
    </g>
  );
}

function SignFrame({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M134 108V102M186 108V102" stroke={worn ? GRAY : p.pole} strokeWidth="2.4" />
      <rect x="114" y="76" width="92" height="28" rx="4" fill={p.boardEdge} />
      <rect x="117" y="79" width="86" height="22" rx="3" fill={worn ? "#7b8a91" : LAKE_DEEP} />
      <path d="M120 81.4h80" stroke={LAKE} strokeWidth="0.8" opacity={worn ? 0.3 : 0.7} />
      {[118.6, 201.4].map((x) =>
        [83, 90, 97].map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill={worn ? GRAY : CREAM_LIGHT} />
        )),
      )}
    </g>
  );
}

const POOL_TEXT = {
  x: 160,
  y: 98,
  textAnchor: "middle" as const,
  fontSize: 21,
  fontWeight: 800,
  letterSpacing: 2,
  fontFamily: SERIF,
};

/** The neon POOL sign: dark tubing, or a turquoise halo, tube and pale core when lit. */
function PoolNeon({ lit, neon, worn }: { lit?: boolean; neon?: string; worn?: boolean }) {
  if (worn) {
    return (
      <text {...POOL_TEXT} fill="none" stroke={GRAY_LIGHT} strokeWidth="1.3" opacity="0.7">
        PO<tspan strokeOpacity="0.16">O</tspan>
        <tspan dy="3.4" rotate="18">
          L
        </tspan>
      </text>
    );
  }
  if (!lit) {
    return (
      <text {...POOL_TEXT} fill="none" stroke={GRAY} strokeWidth="1.3" opacity="0.8">
        POOL
      </text>
    );
  }
  return (
    <g>
      {neon && (
        <text {...POOL_TEXT} fill={NEON} stroke={NEON} strokeWidth="3" filter={`url(#${neon})`}>
          POOL
        </text>
      )}
      <text {...POOL_TEXT} fill="none" stroke={NEON} strokeWidth="1.9">
        POOL
      </text>
      <text {...POOL_TEXT} fill="none" stroke={NEON_CORE} strokeWidth="0.7">
        POOL
      </text>
    </g>
  );
}

/** The deck slab and the pool: drained, cracked and leaf-strewn, or filled with lake-blue water. */
function Pool({ p, filled }: { p: Paint; filled?: boolean }) {
  return (
    <g>
      <path d="M10 204H310L318 250H2Z" fill={p.deck} />
      <path
        d="M10 204H310M60 204l-6 46M110 204l-3 46M210 204l3 46M260 204l6 46"
        stroke={p.deckLine}
        strokeWidth="0.8"
      />
      <path d="M2 250H318" stroke={p.deckLine} strokeWidth="1.4" />
      <path d={RIM} fill={p.rim} />
      <path d={BASIN} fill={filled ? LAKE : "#cbc3b2"} />
      {filled ? (
        <g>
          <path d="M68.6 212.4H251.4L252.6 216H67.4Z" fill={LAKE_LIGHT} opacity="0.9" />
          <path
            d={Array.from({ length: 23 }, (_, i) => `M${72 + i * 8} 212.6v3.2`).join("")}
            stroke={LAKE_DARK}
            strokeWidth="0.5"
            opacity="0.5"
          />
          <path d="M160 216H252.6L261.4 242H160Z" fill={LAKE_DARK} opacity="0.28" />
          {LANES.map((x) => (
            <g key={x}>
              <path
                d={`M${x} 217L${laneFoot(x)} 241`}
                stroke={LAKE_DEEP}
                strokeWidth="1.6"
                opacity="0.35"
              />
              <path
                d={`M${x} 216L${laneFoot(x)} 241.6`}
                stroke={PENNANT}
                strokeWidth="1.6"
                strokeDasharray="2.2 2.2"
              />
              <path
                d={`M${x} 216L${laneFoot(x)} 241.6`}
                stroke={BIRCH}
                strokeWidth="1.6"
                strokeDasharray="2.2 2.2"
                strokeDashoffset="2.2"
              />
            </g>
          ))}
          <path
            d="M76 222q6-2 12 0t12 0M106 233q6-2 12 0t12 0M140 224q5-1.6 10 0t10 0M172 236q6-2 12 0t12 0M206 222q6-2 12 0t12 0M226 233q6-2 12 0t12 0M72 238q5-1.6 10 0t10 0"
            stroke="white"
            strokeWidth="0.9"
            fill="none"
            opacity="0.7"
            strokeLinecap="round"
          />
          <path
            d="M86 228q4-1.2 8 0M128 218q4-1.2 8 0M192 228q4-1.2 8 0M236 238q4-1.2 8 0"
            stroke={LAKE_LIGHT}
            strokeWidth="0.8"
            fill="none"
            opacity="0.9"
          />
          <Sparkles
            points={[
              [94, 226, 0.8],
              [170, 230, 1],
              [226, 218, 0.7],
              [244, 236, 0.8],
              [76, 234, 0.6],
            ]}
          />
        </g>
      ) : (
        <g>
          <path d="M68.6 212.4H251.4L253 218H67Z" fill="#a9b2b0" />
          <path
            d={Array.from({ length: 23 }, (_, i) => `M${72 + i * 8} 212.6v5`).join("")}
            stroke="#8c918c"
            strokeWidth="0.5"
          />
          <path d="M160 218H253L261.4 242H160Z" fill="#b4ab98" opacity="0.7" />
          {LANES.map((x) => (
            <path
              key={x}
              d={`M${x} 219L${laneFoot(x)} 241`}
              stroke="#5f6b74"
              strokeWidth="1.4"
              opacity="0.4"
            />
          ))}
          <path
            d="M82 236c10-3 24-2 30 2-8 3-22 3-30-2zM200 232c8-2 18-1 22 2-6 2-16 2-22-2z"
            fill="#8f9a62"
            opacity="0.7"
          />
          <path
            d="M100 220l6 7 2 8 6 4M232 219l-5 9 3 7M150 230l9 3 4 6"
            stroke={HOLE}
            strokeWidth="0.9"
            fill="none"
          />
          <path d="M120 226c6 0 12 4 13 9" stroke="#9a8e79" strokeWidth="2.4" opacity="0.45" />
          {[
            [80, 230],
            [100, 238],
            [138, 222],
            [176, 238],
            [196, 226],
            [236, 236],
            [244, 224],
            [118, 233],
          ].map(([x, y], i) => (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx="2.6"
              ry="1.2"
              fill={i % 2 ? "#a57a4a" : "#b88a4e"}
              transform={`rotate(${(i * 37) % 90} ${x} ${y})`}
            />
          ))}
          <ScrubTuft x={154} y={234} s={0.5} />
        </g>
      )}
      <path d={RIM} fill="none" stroke={p.rimShade} strokeWidth="1" />
      <path d="M53 245H267" stroke={p.rimShade} strokeWidth="1.6" />
    </g>
  );
}

/** The pool ladder's chrome rails at the shallow end. */
function Ladder({ worn }: { worn?: boolean }) {
  const metal = worn ? "#8f8b82" : CHROME;
  return (
    <g>
      <path
        d="M76 222v-12c0-4 6-4 6 0M86 222v-12c0-4 6-4 6 0"
        stroke={metal}
        strokeWidth="1.4"
        fill="none"
      />
      <path d={worn ? "M76 218h10" : "M76 218h10M76 214h10"} stroke={metal} strokeWidth="1" />
      {worn && <path d="M92 210l2 4" stroke="#9a6a48" strokeWidth="1.2" />}
    </g>
  );
}

/** The springboard on its stand at the deep end. */
function DivingBoard({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(-7 290 236)" : undefined}>
      <path d="M286 236v-12M294 236v-12" stroke={worn ? GRAY : p.pole} strokeWidth="2" />
      <path
        d="M282 222c0-6 4-10 10-10M298 222c0-6-4-10-10-10"
        stroke={worn ? GRAY : CHROME}
        strokeWidth="1.2"
        fill="none"
      />
      <rect x="280" y="220" width="18" height="5" rx="1" fill={worn ? GRAY_LIGHT : p.boardEdge} />
      <g transform={worn ? "rotate(9 280 222)" : undefined}>
        <rect x="240" y="220.4" width="44" height="3.2" rx="1.4" fill={worn ? "#bfb39f" : BIRCH} />
        <rect x="240" y="222.6" width="44" height="1.2" fill={worn ? GRAY : LAKE_DARK} />
        {worn && <path d="M252 220.4l3 3M266 220.4l-2 3" stroke={HOLE} strokeWidth="0.7" />}
      </g>
    </g>
  );
}

/** A tall birch lifeguard stand on the deck at (`x`, 238). */
function LifeguardChair({ x, p, worn }: { x: number; p: Paint; worn?: boolean }) {
  const wood = worn ? "#a3957e" : p.chair;
  return (
    <g transform={worn ? `rotate(9 ${x} 238)` : undefined}>
      <ellipse cx={x} cy="238.6" rx="10" ry="1.8" fill={SHADOW} />
      <path
        d={`M${x - 9} 238l4-34M${x + 9} 238l-4-34M${x - 7.6} 226h15.2M${x - 6.4} 215h12.8`}
        stroke={wood}
        strokeWidth="2"
      />
      <rect x={x - 7} y="201" width="14" height="4" rx="1" fill={p.cushion} />
      <path d={`M${x - 6} 201v-10h12v10`} stroke={wood} strokeWidth="1.8" fill="none" />
      <path d={`M${x - 6} 195h12`} stroke={wood} strokeWidth="1.4" />
      {worn && <path d={`M${x - 6} 215l5 1`} stroke={HOLE} strokeWidth="2" strokeLinecap="round" />}
    </g>
  );
}

function LifeRing({ x, y, r = 4.4 }: { x: number; y: number; r?: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="none" stroke={PENNANT} strokeWidth="2.6" />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="none"
        stroke={BIRCH}
        strokeWidth="2.6"
        strokeDasharray={`${r2((Math.PI * r) / 4)} ${r2((Math.PI * r) / 4)}`}
      />
    </g>
  );
}

/** A deck floodlight pole with a pair of reflector heads, ground at (`x`, 236). */
function Floodlight({
  x,
  p,
  lit,
  glow,
  worn,
  flip,
}: {
  x: number;
  p: Paint;
  lit?: boolean;
  glow?: string;
  worn?: boolean;
  flip?: boolean;
}) {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} 0) scale(${s} 1)`}>
      <ellipse cx="0" cy="206.6" rx="4" ry="1.2" fill={SHADOW} />
      <rect x="-1.3" y="122" width="2.6" height="84" fill={p.pole} />
      <path d="M-0.4 124v80" stroke="white" strokeWidth="0.5" opacity={worn ? 0.15 : 0.45} />
      <path d="M-1 128h9" stroke={p.pole} strokeWidth="1.6" />
      {[0, 1].map((i) => {
        const tilt = worn && i === 1 ? 70 : 30;
        return (
          <g key={i} transform={`rotate(${tilt} ${4 + i * 6} 128)`}>
            <path d={`M${i * 6} 124h8l-1 6h-6z`} fill={p.pole} />
            <rect
              x={1 + i * 6}
              y="129"
              width="6"
              height="2"
              rx="0.6"
              fill={lit ? GLOW_SOFT : "#6f6a62"}
            />
          </g>
        );
      })}
      {lit && glow && (
        <>
          <circle cx="8" cy="132" r="12" fill={`url(#${glow})`} />
          <path d="M4 132L30 232H60L14 130z" fill={GLOW} opacity="0.12" />
        </>
      )}
    </g>
  );
}

function ShowerHead({ x, on }: { x: number; on?: boolean }) {
  return (
    <g>
      <WaterPipe d={`M${x} 204v-22h6`} valve={[x, 194]} />
      <path d={`M${x + 4} 180h5l-1 3.4h-3z`} fill={CHROME} />
      {on && (
        <path
          d={`M${x + 5} 184l-2 9M${x + 6.6} 184v10M${x + 8} 184l2 9`}
          stroke={AQUA}
          strokeWidth="0.8"
          strokeDasharray="1.6 1"
          opacity="0.9"
        />
      )}
      <rect x={x + 1} y="203" width="10" height="1.6" rx="0.6" fill={GRAY} />
    </g>
  );
}

function PoolsideTap({ x }: { x: number }) {
  return (
    <g>
      <WaterPipe d={`M${x} 204v-10h3`} />
      <path d={`M${x + 3} 194h3v2.6`} stroke={BRASS} strokeWidth="1.4" fill="none" />
      <circle cx={x + 1} cy="193" r="1.8" fill={PENNANT} />
      <path d={`M${x + 6} 198.4c-1 1.6-1 2.6 0 3.4 1-0.8 1-1.8 0-3.4z`} fill={AQUA} />
      <ellipse
        cx={x + 10}
        cy="206"
        rx="5"
        ry="1.8"
        fill="none"
        stroke={PINE_DARK}
        strokeWidth="1.2"
      />
    </g>
  );
}

function Lounge({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="13" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 12} ${y}l2-5h14l6-7`} stroke={CHROME} strokeWidth="1.2" fill="none" />
      <path
        d={`M${x - 12} ${y - 5}h16l6-7`}
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d={`M${x - 10} ${y - 5}h3M${x - 4} ${y - 5}h3M${x + 2} ${y - 5}h2`}
        stroke={BIRCH}
        strokeWidth="2.6"
      />
    </g>
  );
}

function WornDeck({ clutter }: { clutter: ReturnType<ReturnType<typeof useBuilding>["clutter"]> }) {
  return (
    <g {...clutter}>
      <path
        d="M24 206l4 6-3 6M298 208l-4 8 3 5M118 246l8 3M200 247l-6 2"
        stroke={HOLE}
        strokeWidth="0.8"
        fill="none"
      />
      <BeachUmbrella x={30} y={266} s={0.62} furled tilt={-16} />
      <g transform="rotate(-24 262 266)">
        <path d="M250 266h14l4-6" stroke={GRAY} strokeWidth="1.4" fill="none" />
        <path d="M250 262h14" stroke="#b3a690" strokeWidth="2.4" />
      </g>
      <RedDirt x={160} y={258} rx={22} ry={3.4} />
      <RedDirt x={30} y={258} rx={14} ry={3} />
      <Overgrowth x={124} y={204} h={20} flip />
      <Overgrowth x={292} y={204} h={30} flip />
      {(
        [
          [14, 206, 0.6],
          [40, 206, 0.5, true],
          [96, 206, 0.6],
          [196, 206, 0.5, true],
          [228, 207, 0.6],
          [306, 208, 0.6, true],
          [8, 250, 0.8],
          [110, 252, 0.7, true],
          [214, 252, 0.6],
          [312, 252, 0.8, true],
          [290, 244, 0.5],
        ] as [number, number, number, boolean?][]
      ).map(([x, y, s, flip]) => (
        <ScrubTuft key={`${x}-${y}`} x={x} y={y} s={s} flip={flip} />
      ))}
      <path d="M140 248l7-2 2 3-7 2zM186 250l5 1-1 3-5-1z" fill={GRAY_LIGHT} />
    </g>
  );
}

function FreshDeck({ glow, neon }: { glow: string; neon: string }) {
  return (
    <g>
      <GlowSpot cx={160} cy={92} r={48} glow={glow} />
      <SignFrame p={FRESH} />
      <PoolNeon lit neon={neon} />
      <path d="M30 150.6h94M196 150.6h94" stroke="white" strokeWidth="0.8" opacity="0.6" />
      <LifeRing x={46} y={226} />
      <PullStation x={224} y={191} />
      <Lounge x={74} y={268} color={LAKE} />
      <Lounge x={246} y={268} color={PENNANT} />
      <BeachUmbrella x={24} y={268} s={0.86} a={LAKE} b={BIRCH} />
      <BeachUmbrella x={296} y={268} s={0.86} a={PENNANT} b={BIRCH} />
      <Shrub x={160} y={266} r={5} flowers={[LAKE, BIRCH, GOLD]} />
      <path d="M144 166l30 0" stroke={GLOW_SOFT} strokeWidth="0.6" opacity="0.6" />
    </g>
  );
}

/**
 * Building 13: the lakeside municipal pool, a birch-white bathhouse with a lake-blue band, an
 * entrance tower under a neon POOL sign, and the pool on its concrete deck with a springboard and
 * lifeguard stand. Restored, the turquoise neon glows, the basin is filled bright lake blue with
 * lane ropes and shimmer, striped umbrellas open over the lounges and the deck and gate lamps shine.
 */
export function LakesideSwimmingPool({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <BuildingSvg name="Lakeside Swimming Pool" ids={ids} svg={svg}>
      <Floodlight x={8} p={WORN} worn />
      <g {...until(1)}>
        <g transform="rotate(7 312 206)">
          <Floodlight x={312} p={WORN} worn flip />
        </g>
      </g>
      <Wing p={WORN} x={30} windows={[38, 60, 82]} door={104} worn />
      <Wing p={WORN} x={196} windows={[226, 248, 270]} door={202} worn />
      <Tower p={WORN} worn />
      <g {...until(5)}>
        <g transform="rotate(-6 160 106)">
          <SignFrame p={WORN} worn />
          <PoolNeon worn />
          <path d="M196 101c2 4 1 8-2 10" stroke={GRAY} strokeWidth="1" fill="none" />
        </g>
      </g>
      <Pool p={WORN} />
      <Ladder worn />
      <g {...until(8)}>
        <DivingBoard p={WORN} worn />
      </g>
      <g {...until(6)}>
        <LifeguardChair x={32} p={WORN} worn />
      </g>

      <g {...overlay(1)}>
        <Floodlight x={8} p={FRESH} lit glow={glow} />
        <Floodlight x={312} p={FRESH} lit glow={glow} flip />
      </g>
      <g {...overlay(3)}>
        <Wing p={FRESH} x={196} windows={[226, 248, 270]} door={202} />
        <ShowerHead x={238} on />
        <ShowerHead x={262} on />
      </g>
      <g {...overlay(4)}>
        <Wing p={FRESH} x={30} windows={[38, 60, 82]} door={104} />
        <PoolsideTap x={46} />
        <PoolsideTap x={88} />
      </g>
      <g {...overlay(5)}>
        <Tower p={FRESH} />
        <SignFrame p={FRESH} />
        <PoolNeon />
        <SpeakerHorn x={195} y={124} s={0.6} />
        <SpeakerHorn x={125} y={124} dir={-1} s={0.6} />
      </g>
      <g {...overlay(2)}>
        {[132, 188].map((x) => (
          <g key={x}>
            <GlowSpot cx={x} cy={160} r={16} glow={glow} />
            <circle cx={x} cy="159.6" r="4" fill={GLOW_SOFT} />
            <circle cx={x} cy="160.4" r="2" fill={GLOW} />
          </g>
        ))}
        <ellipse cx="160" cy="206" rx="40" ry="4" fill={GLOW} opacity="0.3" />
      </g>
      <g {...overlay(7)}>
        <AlarmBell x={70} y={189} s={0.55} />
      </g>

      <WornDeck clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <Pool p={FRESH} filled />
        <Ladder />
        <DivingBoard p={FRESH} />
        <FreshDeck glow={glow} neon={neon} />
      </g>
      <g {...overlay(6)}>
        <LifeguardChair x={32} p={FRESH} />
        <Intercom x={32} y={210} s={0.42} />
        <SoundWaves x={36} y={208} s={0.4} />
      </g>
    </BuildingSvg>
  );
}
