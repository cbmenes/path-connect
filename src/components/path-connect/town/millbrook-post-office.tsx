import type { ReactNode } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  CEDAR,
  CEDAR_DARK,
  CEDAR_LIGHT,
  MILLSTONE,
  MILLSTONE_DARK,
  MILLSTONE_LIGHT,
  POND_DARK,
  POND_LIGHT,
} from "./cedar-hollow";
import {
  Bench,
  CedarTree,
  ChippedPaint,
  CrackedPane,
  Fieldstone,
  Flag,
  Flagpole,
  MissingShingles,
  Overgrowth,
  ScrubTuft,
  WindowGlow,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BRASS_LIGHT,
  BROWN,
  CORAL,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  GRAY,
  GRAY_LIGHT,
  GRIME,
  SHADOW,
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
  PullStation,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
  Weeds,
  type GlassState,
} from "./parts";

const FRESH = {
  brick: "#b0573f",
  brickLine: "#e9cdb4",
  lime: "#ece3d1",
  limeLine: "#cfc3ab",
  limeShade: "#d9ccb3",
  cornice: CREAM,
  trim: CREAM_LIGHT,
  frame: POND_DARK,
  door: POND_DARK,
  wing: CEDAR_LIGHT,
  batten: CEDAR,
  wingRoof: CEDAR_DARK,
  dock: WOOD,
  dockDark: WOOD_DARK,
  stone: MILLSTONE_LIGHT,
  mortar: MILLSTONE,
  stoneShade: MILLSTONE_DARK,
  step: "#e2d8c4",
  stepEdge: "#c9bea8",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

const SERIF = "Fraunces, Georgia, serif";
const HOLE = "#5b4535";
const TARNISH = "#8a8466";
const OLIVE = "#5f6b45";
const OLIVE_DARK = "#4b5636";
const SIDEWALK = "M14 236H306L314 252H8Z";

const WINDOWS = [72, 100, 200, 228];

/** The glass shape of an arched window: a rectangle `w`×`h` from (`x`, `y`) under a half-round. */
const archPath = (x: number, y: number, w: number, h: number, pad = 0) =>
  `M${x - pad} ${y + h + pad}V${y}A${w / 2 + pad} ${w / 2 + pad} 0 0 1 ${x + w + pad} ${y}V${y + h + pad}Z`;

/** A tall round-headed window: cream frame, six-over-six sash and a fan of muntins in the arch. */
function ArchWindow({
  x,
  y,
  w,
  h,
  frame,
  state,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  frame: string;
  state: GlassState;
  children?: ReactNode;
}) {
  const r = w / 2;
  const cx = x + r;
  const fill = state === "grime" ? GRIME : state === "lit" ? GLOW_SOFT : "#d3e8e3";
  return (
    <g>
      <path d={archPath(x, y, w, h, 3)} fill={frame} />
      <path d={archPath(x, y, w, h)} fill={fill} />
      {children}
      {state === "grime" ? (
        <path d={archPath(x, y, w, h * 0.4)} fill={GRAY} opacity="0.45" />
      ) : (
        <path
          d={`M${x + 3} ${y + h - 3}l${w * 0.6} -${w * 0.9}M${x + 8} ${y + h - 3}l${w * 0.4} -${w * 0.6}`}
          stroke="white"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.4"
        />
      )}
      <path
        d={`M${cx} ${y - r}V${y + h}M${x} ${y}H${x + w}M${x} ${y + h / 2}H${x + w}M${cx} ${y}L${cx - r * 0.7} ${y - r * 0.7}M${cx} ${y}L${cx + r * 0.7} ${y - r * 0.7}`}
        stroke={frame}
        strokeWidth="1.6"
      />
      <path
        d={`M${x} ${y + h / 4}H${x + w}M${x} ${y + (3 * h) / 4}H${x + w}`}
        stroke={frame}
        strokeWidth="1"
      />
    </g>
  );
}

/** The cedar loading-dock wing on the left, with the postmaster's washroom window. */
function Wing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="18" y="170" width="44" height="56" fill={p.wing} />
      <path
        d={Array.from({ length: 6 }, (_, i) => `M${22 + i * 7.2} 170v56`).join("")}
        stroke={p.batten}
        strokeWidth="1.6"
      />
      <path d="M14 164L64 168V174L14 170Z" fill={p.wingRoof} />
      <path d="M15 166L63 169.8" stroke={CEDAR_LIGHT} strokeWidth="0.8" opacity="0.5" />
      <Sash x={26} y={180} w={14} h={14} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="26" y="180" width="14" height="14" fill={CREAM_LIGHT} />
            <path d="M26 186h14M33 180v14" stroke={CREAM_SHADE} strokeWidth="0.6" />
            <rect x="29" y="181.4" width="8" height="5" rx="2.4" fill={POND_LIGHT} />
            <Sink x={33} y={190.6} w={10} />
          </>
        )}
      </Sash>
      <rect x="23" y="195" width="20" height="3" rx="1" fill={p.trim} />
      <rect x="44" y="184" width="16" height="36" rx="1" fill={p.door} />
      <path
        d="M44 190h16M44 196h16M44 202h16M44 208h16M44 214h16"
        stroke={BROWN}
        strokeWidth="0.6"
        opacity="0.4"
      />
      <rect x="12" y="220" width="52" height="8" rx="1" fill={p.dock} />
      <rect x="12" y="226" width="52" height="10" fill={p.dockDark} />
      <path d="M18 228v8M38 228v8M58 228v8" stroke={BROWN} strokeWidth="1" opacity="0.4" />
      {worn ? (
        <>
          <Boards x={26} y={180} w={14} h={14} />
          <path d="M46 190l10 18" stroke={HOLE} strokeWidth="1.6" opacity="0.5" />
          <rect x="24" y="221" width="10" height="3" fill={HOLE} opacity="0.7" />
          <g transform="rotate(-18 50 222)">
            <rect x="44" y="221" width="14" height="2.4" fill={p.dock} />
          </g>
          <MissingShingles x={30} y={164} w={14} h={4} angle={4.6} />
          <Grime streaks="M24 174v40M54 174v8" />
          <ChippedPaint spots={[[48, 176, 0.7]]} />
          <Overgrowth x={16} y={236} h={46} />
        </>
      ) : (
        <>
          <WaterPipe d="M22 220v-16h4" valve={[22, 212]} />
          <path d="M53 188h4v4" stroke={BRASS} strokeWidth="1" fill="none" />
        </>
      )}
    </g>
  );
}

/** The brick block with limestone quoins, cornice and entablature, on a fieldstone base. */
function Body({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="60" y="124" width="202" height="102" fill={p.brick} />
      <BrickCourses x={60} y={124} w={202} h={102} color={p.brickLine} course={5} brick={11} />
      <rect x="256" y="124" width="6" height="102" fill={BROWN} opacity="0.12" />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x="60" y={126 + i * 10} width={i % 2 ? 6 : 10} height="9" fill={p.lime} />
          <rect
            x={i % 2 ? 256 : 252}
            y={126 + i * 10}
            width={i % 2 ? 6 : 10}
            height="9"
            fill={p.lime}
          />
        </g>
      ))}
      <rect x="56" y="98" width="210" height="6" rx="1" fill={p.cornice} />
      <rect x="58" y="104" width="206" height="3" fill={p.limeShade} />
      <rect x="60" y="107" width="202" height="17" fill={p.lime} />
      <path d="M60 124h202" stroke={p.limeLine} strokeWidth="1.4" />
      <path d="M100 107v17M222 107v17" stroke={p.limeLine} strokeWidth="0.6" />
      <rect x="58" y="123.4" width="206" height="2.6" fill={p.limeShade} />
      {Array.from({ length: 34 }, (_, i) => (
        <rect key={i} x={60 + i * 6} y="104" width="3" height="3" fill={p.cornice} />
      ))}
      <rect x="126" y="84" width="70" height="14" fill={p.lime} />
      <rect x="122" y="80" width="78" height="5" rx="1" fill={p.cornice} />
      <rect x="146" y="87" width="30" height="9" rx="1" fill={p.limeShade} />
      <text
        x="161"
        y="94.2"
        textAnchor="middle"
        fontSize="6"
        fontWeight="800"
        letterSpacing="0.8"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        1938
      </text>
      {WINDOWS.map((x) => (
        <g key={x}>
          <rect x={x + 7} y="142" width="6" height="7" fill={p.lime} />
          <rect x={x - 4} y="206" width="28" height="4" rx="1" fill={p.lime} />
          <rect x={x - 4} y="209.4" width="28" height="1.4" fill={p.limeLine} />
        </g>
      ))}
      <Fieldstone
        x={58}
        y={222}
        w={206}
        h={14}
        course={7}
        stone={p.stone}
        mortar={p.mortar}
        shade={p.stoneShade}
      />
      <rect x="58" y="220" width="206" height="3" fill={p.lime} />
      {worn && (
        <>
          <rect x="182" y="80" width="18" height="5" fill={HOLE} opacity="0.55" />
          <path
            d="M70 107v30M96 107v22M126 98v40M198 107v34M232 107v26M250 107v44"
            stroke="#6d675b"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.24"
          />
          <path
            d="M132 124c4 8 4 16 8 24M240 124c-3 6-2 14 0 22"
            stroke="#8a6a4a"
            strokeWidth="1.4"
            opacity="0.4"
            fill="none"
          />
          {[
            [86, 160],
            [124, 192],
            [194, 214],
            [250, 182],
            [92, 214],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="8" height="4" fill={HOLE} opacity="0.7" />
          ))}
          <path
            d="M120 140l4 8-3 6 5 8M244 150l-4 9 3 4-2 7"
            stroke={HOLE}
            strokeWidth="0.9"
            fill="none"
            opacity="0.7"
          />
          <path
            d="M64 212c6-4 12-2 16 2M226 214c6-3 12-3 18 2"
            stroke="white"
            strokeWidth="2"
            opacity="0.25"
            fill="none"
          />
          <rect x="252" y="156" width="10" height="9" fill={HOLE} opacity="0.35" />
          <Grime
            streaks="M66 128v80M120 130v30M204 130v34M258 130v70"
            flecks={[
              [70, 112],
              [210, 114],
            ]}
          />
        </>
      )}
    </g>
  );
}

/** The four tall arched lobby windows. */
function Windows({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      {WINDOWS.map((x, i) => (
        <g key={x}>
          <ArchWindow x={x} y={158} w={20} h={46} frame={p.trim} state={worn ? "grime" : "clean"}>
            {!worn && (
              <>
                <rect x={x} y="190" width="20" height="14" fill="#e9dcc4" />
                {i === 1 && (
                  <path
                    d={`M${x} 196h20M${x + 2} 196v8M${x + 18} 196v8`}
                    stroke={CEDAR}
                    strokeWidth="1.4"
                  />
                )}
                {i === 2 && (
                  <>
                    <rect x={x + 2} y="184" width="16" height="12" fill={CEDAR} />
                    {[0, 1, 2].map((r) =>
                      [0, 1, 2, 3].map((c) => (
                        <rect
                          key={`${r}-${c}`}
                          x={x + 3 + c * 3.8}
                          y={185 + r * 3.8}
                          width="3"
                          height="3"
                          fill={(r + c) % 3 ? BRASS_LIGHT : CEDAR_DARK}
                        />
                      )),
                    )}
                  </>
                )}
                {glow && <WindowGlow x={x} y={158} w={20} h={46} glow={glow} />}
                {glow && <path d={archPath(x, 158, 20, 0.01)} fill={GLOW} opacity="0.5" />}
              </>
            )}
          </ArchWindow>
          <path d={`M${x + 7} 145h6l1 3h-8z`} fill={p.lime} stroke={p.limeLine} strokeWidth="0.6" />
        </g>
      ))}
      {worn && (
        <>
          <path d={archPath(72, 158, 20, 46)} fill="#a79a82" opacity="0.92" />
          <Boards x={72} y={164} w={20} h={38} />
          <path d={archPath(200, 158, 20, 46)} fill="#a79a82" opacity="0.92" />
          <Boards x={200} y={162} w={20} h={40} />
          <CrackedPane x={228} y={160} w={20} h={44} />
          <CrackedPane x={100} y={172} w={20} h={30} />
          <path d="M104 150l6 6-4 4" stroke={GRAY_LIGHT} strokeWidth="0.8" fill="none" />
        </>
      )}
    </g>
  );
}

/** The limestone entry bay: arched doorway, fanlight, double doors, plaque and the stone steps. */
function Entry({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="132" y="124" width="58" height="98" fill={p.lime} />
      <path
        d="M132 138h58M132 152h58M132 166h12M178 166h12M132 180h12M178 180h12M132 194h12M178 194h12M132 208h12M178 208h12M150 124v14M172 138v14M140 152v14M182 152v14"
        stroke={p.limeLine}
        strokeWidth="0.8"
      />
      <rect x="186" y="124" width="4" height="98" fill={BROWN} opacity="0.08" />
      <rect x="140" y="128" width="42" height="9" rx="1" fill={p.limeShade} />
      <text
        x="161"
        y="134.6"
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        letterSpacing="0.6"
        textLength="36"
        lengthAdjust="spacingAndGlyphs"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        {worn ? "MILLBR  K" : "MILLBROOK"}
      </text>
      <path d={archPath(144, 166, 34, 56, 4)} fill={p.cornice} />
      <path d="M157 145.6h8l-1 5h-6z" fill={p.trim} stroke={p.limeLine} strokeWidth="0.6" />
      <path d={archPath(146, 166, 30, 56)} fill={p.door} />
      <path d="M149 166a12 12 0 0 1 24 0z" fill={worn ? "#7d786e" : GLOW_SOFT} />
      <path
        d="M161 154v12M152.6 157.6L161 166L169.4 157.6M149.4 162.2L161 166L172.6 162.2"
        stroke={p.trim}
        strokeWidth="0.9"
        fill="none"
      />
      <rect x="147" y="166" width="28" height="2" fill={p.trim} />
      <rect x="148" y="169" width="12.4" height="53" fill={p.door} />
      <rect x="161.6" y="169" width="12.4" height="53" fill={p.door} />
      <path d="M161 169v53" stroke={BROWN} strokeWidth="0.8" opacity="0.5" />
      {[150.4, 164].map((x) => (
        <g key={x}>
          <rect x={x} y="173" width="7.6" height="24" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
          {!worn && (
            <path d={`M${x + 1} 192l5-14`} stroke="white" strokeWidth="0.8" opacity="0.5" />
          )}
          <rect
            x={x}
            y="201"
            width="7.6"
            height="16"
            rx="0.8"
            fill="none"
            stroke={BROWN}
            strokeWidth="0.8"
            opacity="0.35"
          />
        </g>
      ))}
      <rect x="156" y="198" width="3.4" height="1.6" rx="0.6" fill={worn ? GRAY : BRASS} />
      <rect x="162.6" y="198" width="3.4" height="1.6" rx="0.6" fill={worn ? GRAY : BRASS} />
      <rect x="140" y="222" width="42" height="4" fill={p.step} />
      <rect x="136" y="226" width="50" height="5" fill={p.step} />
      <rect x="132" y="231" width="58" height="5" fill={p.step} />
      <path d="M140 225.6h42M136 230.6h50M132 235.6h58" stroke={p.stepEdge} strokeWidth="1" />
      <rect x="126" y="214" width="10" height="22" rx="1" fill={p.lime} />
      <rect x="186" y="214" width="10" height="22" rx="1" fill={p.lime} />
      <rect x="125" y="212" width="12" height="3" rx="1" fill={p.cornice} />
      <rect x="185" y="212" width="12" height="3" rx="1" fill={p.cornice} />
      {worn && (
        <>
          <rect x="148" y="172" width="26" height="46" fill="#a79a82" opacity="0.9" />
          <Boards x={149} y={176} w={24} h={38} />
          <g transform="rotate(-6 160 194)">
            <rect x="153" y="188" width="16" height="11" rx="0.6" fill={CREAM_SHADE} />
            <path d="M155 191h12M155 193.4h10M155 195.8h11" stroke={GRAY} strokeWidth="0.6" />
          </g>
          <path
            d="M146 223l4 2 3-2 6 3M168 228l-4 3 6 2M150 232l3 3M176 232l-2 4"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.8"
          />
          <path d="M182 226l4 0 0 5-6 0z" fill={HOLE} opacity="0.6" />
          <path d="M132 231l6 0-2 5h-4z" fill={HOLE} opacity="0.5" />
          <path d="M152 150l5 4-2 4 4 3" stroke={GRAY_LIGHT} strokeWidth="0.8" fill="none" />
          <Grime streaks="M138 126v40M184 128v36M160 140v8" />
          <ScrubTuft x={144} y={226} s={0.5} />
          <ScrubTuft x={178} y={231} s={0.5} flip />
        </>
      )}
    </g>
  );
}

/** A brass lamp on a stair cheek: fluted post, round milk-glass globe. */
function BrassLamp({ x, lit, glow }: { x: number; lit: boolean; glow?: string }) {
  const metal = lit ? BRASS : GRAY;
  return (
    <g>
      {lit && glow && <GlowSpot cx={x} cy={196} r={22} glow={glow} />}
      <rect x={x - 1.2} y="200" width="2.4" height="12" fill={metal} />
      <path d={`M${x - 3} 212h6l-1-2h-4z`} fill={metal} />
      <rect x={x - 3} y="198.4" width="6" height="2.6" rx="1" fill={metal} />
      <circle cx={x} cy="193.4" r="5" fill={lit ? GLOW_SOFT : "#a29d93"} />
      {lit && <circle cx={x} cy="194" r="2.4" fill={GLOW_DEEP} />}
      <path d={`M${x - 2.2} 188.2h4.4`} stroke={metal} strokeWidth="1.6" strokeLinecap="round" />
      <circle cx={x} cy="187" r="0.9" fill={metal} />
      {lit ? (
        <path
          d={`M${x - 2.8} 192a3 3 0 0 1 1.8-2.8`}
          stroke="white"
          strokeWidth="0.9"
          fill="none"
        />
      ) : (
        <path d={`M${x - 1} 189l2 3-1.4 3 2 2`} stroke={GRAY} strokeWidth="0.7" fill="none" />
      )}
      {lit && <path d={`M${x - 1.2} 201v10`} stroke={BRASS_LIGHT} strokeWidth="0.6" />}
    </g>
  );
}

function Lettering({ worn }: { worn?: boolean }) {
  return (
    <text
      x="161"
      y="120.4"
      textAnchor="middle"
      fontSize="12"
      fontWeight="800"
      letterSpacing="2"
      textLength="168"
      lengthAdjust="spacingAndGlyphs"
      fill={worn ? TARNISH : GOLD}
      stroke={worn ? undefined : GOLD_DARK}
      strokeWidth={worn ? undefined : 0.5}
      opacity={worn ? 0.6 : 1}
      fontFamily={SERIF}
    >
      {worn ? "PO T  OFF CE" : "POST OFFICE"}
    </text>
  );
}

/** A 1950s olive-drab street collection box on four legs. */
function CollectionBox({ x, y, worn }: { x: number; y: number; worn?: boolean }) {
  const body = worn ? "#7f8068" : OLIVE;
  const dark = worn ? "#6c6c58" : OLIVE_DARK;
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="9" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 6} ${y}v-5M${x + 6} ${y}v-5`} stroke={dark} strokeWidth="1.8" />
      <path d={`M${x - 8} ${y - 5}v-15a8 6 0 0 1 16 0v15z`} fill={body} />
      <path
        d={`M${x + 4} ${y - 5}v-15a8 6 0 0 0 -2-3.8l2 0a8 6 0 0 1 4 3.8v15z`}
        fill={dark}
        opacity="0.6"
      />
      <rect x={x - 5} y={y - 21} width="10" height="2" rx="0.6" fill={dark} />
      <rect
        x={x - 5.6}
        y={y - 16}
        width="11.2"
        height="7"
        rx="0.8"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        opacity={worn ? 0.6 : 1}
      />
      <text
        x={x}
        y={y - 13.4}
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        fill={worn ? GRAY : OLIVE_DARK}
        fontFamily="inherit"
      >
        U.S. MAIL
      </text>
      <path d={`M${x - 3} ${y - 11}h6`} stroke={worn ? GRAY : CORAL} strokeWidth="0.8" />
      {worn ? (
        <>
          <path
            d={`M${x - 6} ${y - 7}c2 2 2 4 1 6M${x + 3} ${y - 22}l2 4`}
            stroke="#8a6a4a"
            strokeWidth="1.4"
            opacity="0.6"
            fill="none"
          />
          <circle cx={x + 3} cy={y - 8} r="1.6" fill="#8a6a4a" opacity="0.5" />
        </>
      ) : (
        <path d={`M${x - 6.4} ${y - 19}v12`} stroke="white" strokeWidth="0.8" opacity="0.35" />
      )}
    </g>
  );
}

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <path d={SIDEWALK} fill="#cfc6b6" />
      <path
        d="M60 238l6 6 8 2M210 240l-4 6 6 4M150 238l2 5M270 238l-3 7M100 244l8 3"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
      <g {...clutter}>
        <Lettering worn />
        <g transform="rotate(16 186 80)">
          <rect x="180" y="77" width="12" height="4" fill={WORN.cornice} />
        </g>
        <path d="M120 236l6-3 4 3zM196 236l5-2 3 2z" fill={WORN.cornice} />
        <g transform="rotate(7 292 236)">
          <Flagpole x={292} top={52} worn />
        </g>
        <g transform="rotate(-10 220 249)">
          <CollectionBox x={220} y={249} worn />
        </g>
        <path d="M110 247c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <path d="M170 248l8-2 3 3-9 2zM244 246l6 1-2 3z" fill={GRAY_LIGHT} />
        <g transform="rotate(12 190 246)">
          <rect x="186" y="243" width="9" height="5" fill={CREAM_SHADE} opacity="0.8" />
        </g>
        <ScrubTuft x={66} y={238} s={0.9} />
        <ScrubTuft x={118} y={237} s={0.7} flip />
        <ScrubTuft x={206} y={237} s={0.8} />
        <ScrubTuft x={258} y={238} s={0.9} flip />
        <Weeds
          spots={[
            [44, 239, 1],
            [86, 238, 0.9],
            [100, 239, 0.7],
            [128, 238, 0.8],
            [196, 238, 0.8],
            [238, 238, 1],
            [274, 239, 0.9],
            [306, 238, 1.1],
            [10, 240, 1],
            [150, 249, 0.6],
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
      <path d="M14 236H306" stroke={CREAM_LIGHT} strokeWidth="1.4" />
      <path
        d="M80 236l-3 16M120 236v16M200 236v16M250 236l3 16"
        stroke={CREAM_EDGE}
        strokeWidth="1"
      />
      <GlowSpot cx={161} cy={116} r={60} glow={glow} />
      <Lettering />
      <path d="M78 109.4h166" stroke="white" strokeWidth="0.8" opacity="0.55" />
      <path d="M58 99h208M124 81h74" stroke="white" strokeWidth="1" opacity="0.6" />
      <ellipse cx="292" cy="236" rx="10" ry="3" fill={GLOW} opacity="0.5" />
      <path d="M288.6 231L292 66L318 62L289.6 231Z" fill={GLOW} opacity="0.16" />
      <Flagpole x={292} top={52} />
      <Flag x={293} y={54} w={24} />
      <rect x="286" y="231" width="5" height="4" rx="1" fill={GRAY} />
      <circle cx="288.6" cy="231" r="1.6" fill={GLOW_SOFT} />
      <CollectionBox x={220} y={250} />
      <Bench x={92} y={250} />
      <AlarmBell x={226} y={140} s={0.66} />
      <Shrub x={72} y={240} r={9} flowers={[GOLD, CORAL]} />
      <Shrub x={250} y={240} r={9} flowers={[CORAL, GOLD]} />
      <Shrub x={116} y={238} r={6} />
      <Shrub x={206} y={238} r={6} />
      <path
        d="M140 225.6h42M136 230.6h50M132 235.6h58"
        stroke="white"
        strokeWidth="0.7"
        opacity="0.6"
      />
      <CedarTree x={10} y={250} scale={0.5} />
    </g>
  );
}

/**
 * Building 8: the Millbrook Post Office, a 1938 brick civic block with limestone quoins, cornice
 * and entablature, four arched lobby windows, an arched stone entry up stone steps and a cedar
 * loading-dock wing. Restored, brass lamps glow at the door, the flag flies lit on its pole and
 * POST OFFICE gleams gold across the entablature.
 */
export function MillbrookPostOffice({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay, layer } = ids;

  return (
    <BuildingSvg name="Millbrook Post Office" ids={ids} svg={svg}>
      <Wing p={WORN} worn />
      <Body p={WORN} worn />
      <Windows p={WORN} worn />
      <Entry p={WORN} worn />
      <BrassLamp x={131} lit={false} />
      <g transform="rotate(-12 191 212)">
        <BrassLamp x={191} lit={false} />
      </g>

      <g {...overlay(4)}>
        <Wing p={FRESH} />
      </g>
      <g {...overlay(3)}>
        <Body p={FRESH} />
      </g>
      <g {...overlay(1)}>
        <Windows p={FRESH} glow={glow} />
      </g>
      <g {...overlay(2)}>
        <Entry p={FRESH} />
        <BrassLamp x={131} lit glow={glow} />
        <BrassLamp x={191} lit glow={glow} />
      </g>
      <g {...layer(3)}>
        <Sink x={110} y={192} w={10} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={238} y={194} s={0.56} />
        <SoundWaves x={242} y={191} s={0.5} />
      </g>
      <g {...overlay(6)}>
        <SpeakerHorn x={18} y={176} dir={-1} s={0.8} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={82} y={159} r={2.6} />
        <PullStation x={56} y={196} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet glow={glow} />
      </g>
    </BuildingSvg>
  );
}
