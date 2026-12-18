import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { MILLSTONE_DARK, POND_LIGHT, TURQUOISE, TURQUOISE_SOFT } from "./cedar-hollow";
import { CedarTree, CrackedPane, Overgrowth, ScrubTuft, WindowGlow } from "./cedar-hollow-kit";
import {
  AQUA,
  BROWN,
  CHROME,
  CORAL,
  CORAL_DARK,
  CORAL_LIGHT,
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
  NEON_PINK,
  NEON_PINK_SOFT,
  SHADOW,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  BuildingSvg,
  GlowSpot,
  Grime,
  HeatDetector,
  Intercom,
  NeonWord,
  Sash,
  Shrub,
  Sink,
  SoundWaves,
  WallSpeaker,
  WaterPipe,
  Weeds,
  type GlassState,
} from "./parts";

const MINT = "#9fd8c2";
const MINT_DARK = "#74bfa5";
const MINT_LIGHT = "#cdeee1";

const FRESH = {
  steel: CHROME,
  steelLine: "#cfcac0",
  steelShade: "#b9b4aa",
  band: MINT,
  bandDark: MINT_DARK,
  bandLight: MINT_LIGHT,
  skirt: CORAL,
  skirtLine: CORAL_DARK,
  roof: "#dcd7cd",
  roofLine: "#c4bfb5",
  frame: "#a9b3b0",
  annex: CREAM,
  annexLine: CREAM_SHADE,
  vestibule: CREAM_LIGHT,
  block: "#d7ece8",
  blockLine: "#b4d3ce",
  vent: "#b9b4aa",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

const SERIF = "Fraunces, Georgia, serif";
const HOLE = "#5b4535";
const RUST = "#a0683f";
const SIDEWALK = "M16 236H306L314 252H8Z";

const BODY =
  "M60 132H232a24 24 0 0 1 24 24V214a10 10 0 0 1-10 10H46a10 10 0 0 1-10-10V156a24 24 0 0 1 24-24Z";
const PANES: [x: number, w: number][] = [
  [50, 80],
  [182, 62],
];

/** The cream glazed-brick kitchen at the back, with the dish-station window and the order window. */
function Kitchen({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="248" y="146" width="56" height="90" fill={p.annex} />
      <BrickCourses
        x={248}
        y={146}
        w={56}
        h={90}
        color={p.annexLine}
        course={7}
        brick={16}
        opacity={0.8}
      />
      <rect x="298" y="146" width="6" height="90" fill={BROWN} opacity="0.1" />
      <rect x="246" y="142" width="60" height="5" rx="1" fill={p.steelShade} />
      <rect x="282" y="120" width="10" height="22" fill={p.vent} />
      <rect x="279" y="116" width="16" height="5" rx="1" fill={p.steel} />
      <path d="M283 126h8M283 132h8" stroke={p.steelLine} strokeWidth="1" />
      <Sash x={268} y={160} w={28} h={18} frame={p.frame} state={glassOf(worn)} muntins="vertical">
        {!worn && (
          <>
            <rect x="268" y="160" width="28" height="18" fill={CREAM_LIGHT} />
            <path d="M268 166h28M268 172h28" stroke={CREAM_SHADE} strokeWidth="0.6" />
            <Sink x={275} y={175} w={11} />
            <Sink x={289} y={175} w={11} />
            <rect x="270" y="161.4" width="9" height="4" rx="1" fill={CHROME} />
          </>
        )}
      </Sash>
      <rect x="265" y="179" width="34" height="3" rx="1" fill={p.steelShade} />
      <rect x="264" y="192" width="34" height="18" rx="2" fill={p.steel} />
      <rect x="267" y="195" width="28" height="12" rx="1" fill={worn ? "#7d786e" : "#f3e3d4"} />
      {!worn && (
        <>
          <rect x="267" y="195" width="28" height="4" fill={CORAL_LIGHT} />
          <path d="M270 205h22" stroke={CHROME} strokeWidth="1.4" />
          <circle cx="276" cy="202.6" r="2" fill={CREAM_LIGHT} />
          <circle cx="284" cy="202.6" r="2" fill={CORAL} />
        </>
      )}
      <rect x="262" y="210" width="38" height="3.4" rx="1" fill={p.band} />
      <text
        x="281"
        y="190"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.4"
        fill={worn ? GRAY : CORAL_DARK}
        fontFamily="inherit"
      >
        {worn ? "ORD RS" : "ORDERS"}
      </text>
      <rect x="252" y="160" width="10" height="66" rx="1" fill={p.frame} />
      <rect x="254" y="164" width="6" height="10" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <rect x="248" y="226" width="56" height="10" fill={p.steelShade} />
      {worn ? (
        <>
          <CrackedPane x={268} y={160} w={28} h={18} />
          <Boards x={267} y={195} w={28} h={12} />
          <Grime streaks="M254 150v70M300 152v60M276 214v18" flecks={[[290, 220]]} />
          <path
            d="M282 142c-2 6 2 10 0 16"
            stroke={RUST}
            strokeWidth="2"
            opacity="0.4"
            fill="none"
          />
          <g transform="rotate(-22 292 120)">
            <rect x="279" y="113" width="16" height="5" rx="1" fill={p.steel} />
          </g>
          <rect x="272" y="228" width="12" height="8" fill={HOLE} opacity="0.5" />
          <Overgrowth x={302} y={236} h={56} flip />
        </>
      ) : (
        <WaterPipe d="M302 236v-48h-6" valve={[302, 214]} />
      )}
    </g>
  );
}

/** The streamlined stainless body: barrel roof, fluted lower panels, mint band and coral skirt. */
function Body({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M46 136c18-16 182-16 200 0z" fill={p.roof} />
      <path
        d="M70 126c40-6 112-6 152 0M58 131c50-7 126-7 176 0"
        stroke={p.roofLine}
        strokeWidth="0.9"
        fill="none"
      />
      <path d={BODY} fill={p.steel} />
      <path d="M60 132H232a24 24 0 0 1 24 24" stroke={p.steelShade} strokeWidth="2.4" fill="none" />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M38 ${200 + i * 2.6}H254`).join("")}
        stroke={p.steelLine}
        strokeWidth="1"
      />
      <path d="M86 196v28M206 196v28" stroke={p.steelShade} strokeWidth="0.8" />
      <rect x="36" y="186" width="220" height="9" fill={p.band} />
      <path d="M36 187.6H256" stroke={p.bandLight} strokeWidth="1.4" />
      <path d="M36 194.4H256" stroke={p.bandDark} strokeWidth="1" />
      <path d="M40 214.6H252" stroke={p.skirt} strokeWidth="1.6" />
      <rect x="40" y="224" width="212" height="12" fill={p.skirt} />
      <path
        d={Array.from({ length: 21 }, (_, i) => `M${46 + i * 10} 224v12`).join("")}
        stroke={p.skirtLine}
        strokeWidth="0.9"
      />
      <path d="M40 229.6h212" stroke={p.skirtLine} strokeWidth="0.6" opacity="0.6" />
      {PANES.map(([x, w]) => (
        <rect key={x} x={x - 4} y="142" width={w + 8} height="44" rx="10" fill={p.frame} />
      ))}
      {worn ? (
        <>
          <path
            d="M62 140c-2 8 2 14 0 24M118 196c-1 6 2 12 0 22M230 140c2 8-1 16 1 22M150 200c0 6 2 10 0 18M242 196c1 8-1 14 0 20"
            stroke={RUST}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.38"
            fill="none"
          />
          {[
            [100, 206],
            [196, 210],
            [240, 168],
          ].map(([x, y]) => (
            <ellipse key={x} cx={x} cy={y} rx="6" ry="3" fill={BROWN} opacity="0.18" />
          ))}
          <rect x="94" y="224" width="20" height="12" fill={HOLE} opacity="0.75" />
          <rect x="196" y="226" width="10" height="10" fill={HOLE} opacity="0.6" />
          <path d="M60 224l-2 12" stroke={p.skirtLine} strokeWidth="1.4" />
          <path d="M124 188l18 0" stroke={HOLE} strokeWidth="2" opacity="0.5" />
          <Grime
            streaks="M58 196v26M120 186v8M232 196v26"
            flecks={[
              [70, 206],
              [222, 202],
            ]}
          />
          <Overgrowth x={42} y={236} h={28} />
        </>
      ) : (
        <path
          d="M40 200H252M62 134c50-5 120-5 170 0"
          stroke="white"
          strokeWidth="1"
          opacity="0.6"
        />
      )}
    </g>
  );
}

/** Counter, checkerboard front, stools and booths seen through one panoramic window. */
function Interior({ x, w, jukebox }: { x: number; w: number; jukebox?: boolean }) {
  const stools = Math.floor((w - 6) / 12);
  return (
    <g>
      <rect x={x} y="146" width={w} height="36" fill="#f6e6d8" />
      <rect x={x} y="146" width={w} height="4" fill={CORAL_LIGHT} />
      <rect x={x} y="150" width={w} height="9" fill={CREAM_SHADE} />
      {x < 100 ? (
        <>
          <rect x={x + 4} y="151" width="22" height="7" rx="1" fill="#2f4a44" />
          <path
            d={`M${x + 6} 153h12M${x + 6} 155h16M${x + 6} 157h10`}
            stroke={CREAM_LIGHT}
            strokeWidth="0.6"
          />
          <rect
            x={x + 32}
            y="150.4"
            width="18"
            height="8"
            rx="2"
            fill={POND_LIGHT}
            opacity="0.85"
          />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${x + 34 + i * 5.4} 157.6h4.4l-0.6-2.6a1.6 1.6 0 0 0-3.2 0z`}
              fill={i === 1 ? CORAL : GOLD}
            />
          ))}
          <rect x={x + 58} y="149" width="8" height="10" rx="2" fill={CHROME} />
          <rect x={x + 60} y="147" width="4" height="2" fill={CHROME} />
          <path d={`M${x + 66} 155h2`} stroke={BROWN} strokeWidth="0.8" />
        </>
      ) : (
        <>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={x + 4 + i * 10}
              y="151.6"
              width="7"
              height="6"
              rx="1"
              fill={[CORAL, MINT, GOLD][i]}
            />
          ))}
          <path d={`M${x + 2} 158.4h${w - 26}`} stroke={CHROME} strokeWidth="0.8" />
        </>
      )}
      <rect x={x} y="159" width={w} height="2.4" fill={CHROME} />
      {Array.from({ length: Math.ceil(w / 4) }, (_, i) =>
        [0, 1].map((r) => (
          <rect
            key={`${i}-${r}`}
            x={x + i * 4}
            y={161.4 + r * 3}
            width="4"
            height="3"
            fill={(i + r) % 2 ? "#2f2b28" : CREAM_LIGHT}
          />
        )),
      )}
      {Array.from({ length: stools }, (_, i) => {
        const sx = x + 8 + i * 12;
        return (
          <g key={sx}>
            <path d={`M${sx} 170v6`} stroke={CHROME} strokeWidth="1.4" />
            <ellipse cx={sx} cy="169" rx="3.8" ry="1.4" fill={MAPLE} />
            <rect x={sx - 3.8} y="168.2" width="7.6" height="1.4" rx="0.7" fill={CHROME} />
            <ellipse cx={sx} cy="176" rx="2.6" ry="0.7" fill={CHROME} />
          </g>
        );
      })}
      <rect x={x} y="176" width={w} height="6" fill={CORAL} />
      <path d={`M${x} 177.4h${w}`} stroke={CORAL_LIGHT} strokeWidth="0.8" />
      {jukebox && (
        <g>
          <path d={`M${x + w - 18} 182v-20a7 7 0 0 1 14 0v20z`} fill={CHROME} />
          <path d={`M${x + w - 16} 181v-19a5 5 0 0 1 10 0v19z`} fill={GLOW_SOFT} />
          <path
            d={`M${x + w - 16} 172a5 5 0 0 1 10 0`}
            stroke={NEON_PINK}
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d={`M${x + w - 14.4} 163.4v8M${x + w - 7.6} 163.4v8`}
            stroke={TURQUOISE}
            strokeWidth="1.2"
          />
          <rect x={x + w - 15} y="174" width="8" height="5" rx="1" fill={GOLD} />
          <path d={`M${x + w - 14} 176.4h6`} stroke={BROWN} strokeWidth="0.5" />
        </g>
      )}
    </g>
  );
}

/** The two panoramic windows with their rounded chrome frames. */
function Windows({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      {PANES.map(([x, w], i) => (
        <g key={x}>
          <Sash x={x} y={146} w={w} h={36} frame={p.frame} state={glassOf(worn)} muntins="none">
            {!worn && <Interior x={x} w={w} jukebox={i === 1} />}
            {!worn && glow && (
              <WindowGlow x={x} y={146} w={w} h={36} glow={glow} pendants={Math.round(w / 24)} />
            )}
          </Sash>
          <path
            d={Array.from(
              { length: Math.floor(w / 20) },
              (_, k) => `M${x + 20 + k * 20} 146v36`,
            ).join("")}
            stroke={p.frame}
            strokeWidth="1.8"
          />
        </g>
      ))}
      {worn && (
        <>
          <Boards x={54} y={148} w={40} h={32} />
          <CrackedPane x={96} y={146} w={34} h={36} />
          <rect x="186" y="148" width="54" height="32" fill="#a79a82" opacity="0.92" />
          <Boards x={190} y={148} w={46} h={32} />
          <path d="M100 150l9 12-4 4 8 12" stroke={GRAY_LIGHT} strokeWidth="1" fill="none" />
        </>
      )}
    </g>
  );
}

/** The center vestibule: glass-block side lights and a chrome door with a porthole. */
function Vestibule({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="134" y="138" width="44" height="98" rx="3" fill={p.vestibule} />
      <rect x="130" y="134" width="52" height="7" rx="3" fill={p.steelShade} />
      <path d="M132 135.4h48" stroke={p.steel} strokeWidth="1" />
      {[138, 166].map((bx) => (
        <g key={bx}>
          <rect x={bx} y="150" width="8" height="56" fill={p.block} />
          <path
            d={`M${bx + 4} 150v56${Array.from({ length: 13 }, (_, i) => `M${bx} ${150 + (i + 1) * 4.3}h8`).join("")}`}
            stroke={p.blockLine}
            strokeWidth="0.7"
          />
        </g>
      ))}
      <rect x="146" y="156" width="20" height="70" rx="2" fill={p.steel} />
      <rect x="148" y="158" width="16" height="68" rx="1" fill={p.frame} />
      <circle cx="156" cy="172" r="6.4" fill={p.steel} />
      <circle cx="156" cy="172" r="5" fill={worn ? "#7d786e" : "#d3e8e3"} />
      {!worn && <path d="M153 174l4-6" stroke="white" strokeWidth="0.9" opacity="0.6" />}
      <path d="M150 196h12" stroke={p.steel} strokeWidth="2" strokeLinecap="round" />
      <rect x="148" y="214" width="16" height="10" fill={p.steelShade} />
      <rect x="138" y="226" width="36" height="10" fill={p.steelShade} />
      <path d="M140 230h32" stroke={p.steel} strokeWidth="1" />
      {worn ? (
        <>
          <path d="M152 168l6 6M158 168l-5 7" stroke={GRAY_LIGHT} strokeWidth="0.8" />
          <rect x="138" y="168" width="8" height="12" fill={HOLE} opacity="0.65" />
          <rect x="166" y="184" width="8" height="8" fill={HOLE} opacity="0.55" />
          <g transform="rotate(-8 156 202)">
            <rect x="148" y="198" width="16" height="8" rx="0.8" fill={CREAM_SHADE} />
            <text
              x="156"
              y="203.6"
              textAnchor="middle"
              fontSize="3.4"
              fontWeight="800"
              fill={GRAY}
              fontFamily="inherit"
            >
              CLOSED
            </text>
          </g>
          <path d="M142 228l6 4 6-2M164 230l4 4" stroke={GRAY} strokeWidth="0.8" fill="none" />
        </>
      ) : (
        <path d="M148 159v60" stroke="white" strokeWidth="0.8" opacity="0.5" />
      )}
    </g>
  );
}

function Starburst({
  x,
  y,
  r,
  lit,
  neon,
}: {
  x: number;
  y: number;
  r: number;
  lit: boolean;
  neon?: string;
}) {
  const d = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6;
    const len = i % 2 ? r * 0.58 : r;
    return `M${(x + Math.cos(a) * r * 0.22).toFixed(2)} ${(y + Math.sin(a) * r * 0.22).toFixed(2)}L${(x + Math.cos(a) * len).toFixed(2)} ${(y + Math.sin(a) * len).toFixed(2)}`;
  }).join("");
  return (
    <g>
      {lit && neon && <path d={d} stroke={TURQUOISE} strokeWidth="3.6" filter={`url(#${neon})`} />}
      <path d={d} stroke={lit ? TURQUOISE : GRAY} strokeWidth="1.6" strokeLinecap="round" />
      {lit && <path d={d} stroke={TURQUOISE_SOFT} strokeWidth="0.6" strokeLinecap="round" />}
      <circle cx={x} cy={y} r={r * 0.2} fill={lit ? NEON_PINK : GRAY} />
      {lit && <circle cx={x} cy={y} r={r * 0.09} fill={NEON_PINK_SOFT} />}
    </g>
  );
}

/** A four-point twinkle around the starburst. */
function Sparkle({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -5L1 -1 5 0 1 1 0 5-1 1-5 0-1-1z"
      fill={CREAM_LIGHT}
      opacity="0.95"
    />
  );
}

/**
 * The rooftop marquee on its two posts. `bulbs` lights the chase bulbs round the frame; `lit`
 * lights the STARLIGHT and DINER neon and the starbursts. `broken` is the dead sign: snapped
 * tubes, a dangling letter and a cracked face.
 */
function Marquee({
  lit,
  bulbs,
  broken,
  neon,
}: {
  lit: boolean;
  bulbs: boolean;
  broken?: boolean;
  neon?: string;
}) {
  const on = lit || bulbs;
  const face = on ? "#24504c" : "#7d7b74";
  const frame = on ? CHROME : GRAY;
  return (
    <g>
      <path d="M100 126V100M200 126V100" stroke={on ? MILLSTONE_DARK : GRAY} strokeWidth="2.6" />
      <path
        d="M100 112l100-8M100 104l100 8"
        stroke={on ? MILLSTONE_DARK : GRAY}
        strokeWidth="0.8"
        opacity="0.6"
      />
      <rect x="62" y="62" width="176" height="40" rx="14" fill={frame} />
      <rect x="65.4" y="65.4" width="169.2" height="33.2" rx="11" fill={face} />
      {bulbs &&
        Array.from({ length: 18 }, (_, i) => (
          <g key={i}>
            <circle cx={72 + i * 9.2} cy="67.8" r="1.1" fill={GLOW_SOFT} />
            <circle cx={72 + i * 9.2} cy="96.2" r="1.1" fill={GLOW_SOFT} />
            <circle cx={72 + i * 9.2} cy="67.8" r="2.4" fill={GLOW_DEEP} opacity="0.3" />
            <circle cx={72 + i * 9.2} cy="96.2" r="2.4" fill={GLOW_DEEP} opacity="0.3" />
          </g>
        ))}
      {!on &&
        Array.from({ length: 18 }, (_, i) =>
          i % 4 === 1 ? null : (
            <g key={i}>
              <circle cx={72 + i * 9.2} cy="67.8" r="1" fill="#a29d93" />
              <circle cx={72 + i * 9.2} cy="96.2" r="1" fill={i % 3 ? "#a29d93" : HOLE} />
            </g>
          ),
        )}
      <NeonWord
        x={146}
        y={90.4}
        text={broken ? "STARL GHT" : "STARLIGHT"}
        size={19}
        spacing={1}
        lit={lit}
        neon={neon}
        font={SERIF}
      />
      <Starburst x={224} y={62} r={16} lit={lit} neon={neon} />
      <Starburst x={74} y={100} r={8} lit={lit} neon={neon} />
      <rect x="122" y="104" width="56" height="14" rx="7" fill={frame} />
      <rect x="124.4" y="106.4" width="51.2" height="9.2" rx="4.6" fill={face} />
      <NeonWord
        x={150}
        y={114}
        text={broken ? "DI ER" : "DINER"}
        size={8}
        spacing={1.2}
        lit={lit}
        neon={neon}
        tube={TURQUOISE}
        core={TURQUOISE_SOFT}
      />
      {lit && (
        <>
          <Sparkle x={244} y={48} s={0.8} />
          <Sparkle x={206} y={52} s={0.5} />
          <Sparkle x={238} y={80} s={0.45} />
          <Sparkle x={62} y={92} s={0.5} />
        </>
      )}
      {broken && (
        <>
          <g transform="rotate(28 158 78)">
            <text
              x="162"
              y="98"
              textAnchor="middle"
              fontSize="17"
              fontWeight="800"
              fill="none"
              stroke={GRAY}
              strokeWidth="1.3"
              opacity="0.8"
              fontFamily={SERIF}
            >
              I
            </text>
          </g>
          <path d="M158 72l2 8" stroke={GRAY} strokeWidth="0.6" />
          <path
            d="M86 66l8 10-4 6 6 8M196 70l-6 12 4 6"
            stroke={GRAY_LIGHT}
            strokeWidth="0.9"
            fill="none"
          />
          <path d="M108 80h6M180 86h5" stroke={face} strokeWidth="3" />
          <path d="M214 74l6 6" stroke={face} strokeWidth="3" />
          <path d="M120 100c2 6-2 10 1 16" stroke={GRAY} strokeWidth="1.2" fill="none" />
        </>
      )}
    </g>
  );
}

/** The chrome roof rail: drawn straight, or hanging loose off its left brackets when run-down. */
function RoofRail({ worn }: { worn?: boolean }) {
  return worn ? (
    <g>
      <path
        d="M46 140c4 4 8 14 10 22M60 132c10-6 40-8 60-9h110"
        stroke={GRAY}
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M46 136l4 3" stroke={GRAY_LIGHT} strokeWidth="1.4" />
    </g>
  ) : (
    <path
      d="M50 134c20-11 172-11 192 0"
      stroke={CHROME}
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
    />
  );
}

function WornStreet({
  clutter,
  jobs,
}: {
  clutter: ReturnType<BuildingIds["clutter"]>;
  jobs: number;
}) {
  return (
    <g>
      <path d={SIDEWALK} fill="#c7beae" />
      <path
        d="M50 238l6 6 8 2M200 240l-4 6 6 4M140 236l2 5M270 238l-3 7M96 242l10 4-3 4M232 244l8-2"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
      <path d="M74 244c6-2 12-2 16 1-4 2-12 2-16-1z" fill="#b3a690" />
      <g {...clutter}>
        <RoofRail worn />
        <g
          transform="rotate(-7 200 126)"
          opacity={jobs >= 2 ? 0 : 1}
          style={{ transition: "opacity 600ms ease" }}
        >
          <Marquee lit={false} bulbs={false} broken />
        </g>
        <path d="M118 248l6-3 3 3-7 2zM180 247l5 1-2 3z" fill={GRAY_LIGHT} />
        <path d="M196 246l3 1M200 249l2-2M194 250l2 1" stroke="#9ab3ad" strokeWidth="1" />
        <ScrubTuft x={40} y={238} s={0.9} />
        <ScrubTuft x={124} y={238} s={0.7} flip />
        <ScrubTuft x={186} y={238} s={0.8} />
        <ScrubTuft x={258} y={238} s={0.9} flip />
        <ScrubTuft x={102} y={246} s={0.5} />
        <Weeds
          spots={[
            [30, 238, 1.1],
            [58, 240, 0.8],
            [84, 238, 0.8],
            [132, 238, 0.9],
            [210, 238, 0.8],
            [236, 239, 1],
            [276, 238, 0.9],
            [306, 238, 1.1],
            [12, 240, 1],
            [160, 249, 0.6],
            [240, 249, 0.6],
          ]}
        />
      </g>
    </g>
  );
}

function FreshStreet({ neon, glow }: { neon: string; glow: string }) {
  return (
    <g>
      <path d={SIDEWALK} fill={CREAM_SHADE} />
      <path d="M16 236H306" stroke={CREAM_LIGHT} strokeWidth="1.4" />
      <path
        d="M70 236l-3 16M130 236v16M190 236v16M250 236l3 16"
        stroke={CREAM_EDGE}
        strokeWidth="1"
      />
      <RoofRail />
      <GlowSpot cx={150} cy={84} r={70} glow={glow} />
      <Marquee lit bulbs neon={neon} />
      <path
        d="M40 200H252M52 186H240M140 150v56M170 150v56"
        stroke="white"
        strokeWidth="0.8"
        opacity="0.55"
      />
      <path d="M38 197h214" stroke={AQUA} strokeWidth="0.8" opacity="0.5" />
      <AlarmBell x={258} y={152} s={0.62} />
      <g>
        <ellipse cx="120" cy="246" rx="10" ry="2" fill={SHADOW} />
        <rect x="111" y="232" width="18" height="14" rx="1" fill="#2f4a44" />
        <path d="M111 246l-2 4M129 246l2 4" stroke={BROWN} strokeWidth="1.2" />
        <text
          x="120"
          y="237.6"
          textAnchor="middle"
          fontSize="3"
          fontWeight="800"
          fill={GOLD}
          fontFamily="inherit"
        >
          BLUE PLATE
        </text>
        <text
          x="120"
          y="241.6"
          textAnchor="middle"
          fontSize="3"
          fontWeight="800"
          fill={CREAM_LIGHT}
          fontFamily="inherit"
        >
          SPECIAL 65¢
        </text>
        <path d="M114 243.6h12" stroke={CORAL} strokeWidth="0.6" />
      </g>
      <Shrub x={28} y={244} r={8} flowers={[NEON_PINK, GOLD]} />
      <Shrub x={90} y={244} r={6} flowers={[CORAL, GOLD]} />
      <Shrub x={212} y={244} r={7} flowers={[NEON_PINK, CORAL]} />
      <CedarTree x={308} y={250} scale={0.54} />
    </g>
  );
}

/**
 * Building 9: the Starlight Diner, a streamlined stainless-steel roadside diner with a mint band
 * and coral skirt, panoramic windows over a checkerboard counter, glass-block side lights at the
 * porthole door and a glazed-brick kitchen. Restored, the rooftop STARLIGHT DINER marquee glows
 * pink and turquoise under a sparkling mid-century starburst.
 */
export function StarlightDiner({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;

  return (
    <BuildingSvg name="Starlight Diner" ids={ids} svg={svg}>
      <Kitchen p={WORN} worn />
      <Body p={WORN} worn />
      <Windows p={WORN} worn />
      <Vestibule p={WORN} worn />

      <g {...overlay(4)}>
        <Kitchen p={FRESH} />
      </g>
      <g {...overlay(3)}>
        <Body p={FRESH} />
      </g>
      <g {...overlay(1)}>
        <Windows p={FRESH} glow={glow} />
      </g>
      <g {...layer(3)}>
        <Vestibule p={FRESH} />
        <Sink x={62} y={158.6} w={9} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={258} y={202} s={0.5} />
        <SoundWaves x={255} y={199} dir={-1} s={0.45} />
      </g>
      <g {...overlay(6)}>
        <WallSpeaker x={156} y={146} r={3.6} />
        <SoundWaves x={161} y={146} s={0.55} />
        <SoundWaves x={151} y={146} dir={-1} s={0.55} />
      </g>
      <g {...overlay(7)}>
        <HeatDetector x={282} y={161} r={2.6} />
        <HeatDetector x={110} y={147} r={2.4} />
      </g>

      <WornStreet clutter={ids.clutter()} jobs={ids.jobs} />
      <g {...overlay(2)}>
        <Marquee lit={false} bulbs />
      </g>
      <g {...overlay(8)}>
        <FreshStreet neon={neon} glow={glow} />
      </g>
    </BuildingSvg>
  );
}
