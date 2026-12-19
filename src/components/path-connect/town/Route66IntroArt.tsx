import type { SVGProps } from "react";
import { SANS, SERIF, Sparkles } from "./bluebird-lake-kit";
import { CedarTree } from "./cedar-hollow-kit";
import { PalmTree } from "./harmony-kit";
import { MapleTree, Sedan, WorkTruck } from "./kit";
import { DecoTower } from "./pacific-city-kit";
import {
  BRASS,
  BROWN,
  BROWN_SOFT,
  CHROME,
  CORAL,
  CORAL_DARK,
  CORAL_LIGHT,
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
  LAWN,
  LAWN_DARK,
  MAPLE,
  MAPLE_DARK,
  mix,
  NEON_PINK,
  NEON_PINK_SOFT,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  SHADOW,
  useMapSvgId,
  WOOD,
  WOOD_DARK,
} from "./palette";
import { MapleLeaf, NeonWord, Weeds } from "./parts";
import { Cottonwood } from "./riverton-kit";
import { RouteShield } from "./Route66RoadMap";
import {
  ROAD_TONES,
  roadBridge,
  roadDashes,
  roadLine,
  roadOutline,
  sampleRoad,
  type RoadCurve,
} from "./route-66-geometry";
import {
  Birds,
  FerrisWheel,
  FlatCloud,
  GLASS,
  Mesa,
  MissionTower,
  RearCar,
  Steamboat,
} from "./route-66-scenery";
import { FinnedSedan, NeonStar, Saguaro } from "./sagebrush-flats-kit";

export type Route66IntroScene = "glory" | "now" | "departure";

export interface Route66IntroArtProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** `glory`: the towns in their 1950s heyday; `now`: after the 1956 bypass; `departure`: the crew sets off. */
  scene: Route66IntroScene;
  className?: string;
}

const W = 390;
const H = 600;
const r2 = (n: number) => +n.toFixed(2);

const NEON_TURQ = { tube: "#45e0cf", core: "#e0fffb" } as const;
const NEON_YELLOW = { tube: "#ffc35a", core: "#fff4d8" } as const;

const PACIFIC = "#2388d0";
const PACIFIC_DEEP = "#1764ab";
const PACIFIC_SHALLOW = "#4cb3e6";
const SLATE_SEA = "#8aa2b4";
const SLATE_SEA_DEEP = "#6f879a";
const FOAM = "#e8f6fd";
const SAND = "#f1dcb4";
const SAND_DARK = "#dcc191";
const DESERT = mix("#efdcbc", "#e2c39a", 0.45);
const PLAINS = mix("#d3cc95", CREAM, 0.3);
const FARM_GOLD = mix(GOLD, CREAM, 0.35);
const RIVER = mix("#6f7f6a", "#5f9cc4", 0.55);
const RIVER_LIGHT = mix("#9aa78f", "#9cc6e0", 0.6);
const DINER_STEEL = "#e9e6df";
const INTERSTATE = "#d3d6d1";
const INTERSTATE_EDGE = "#6f7f8a";
const DEEP_TEAL = "#2f6b65";

/* ------------------------------------------------------------------------------------------ *
 * The panorama's old road: switchbacks climbing from the Maple Falls foreground to the coast.
 * ------------------------------------------------------------------------------------------ */

const line = (a: [number, number], b: [number, number]): RoadCurve => [
  a,
  [a[0] + (b[0] - a[0]) / 3, a[1] + (b[1] - a[1]) / 3],
  [a[0] + ((b[0] - a[0]) * 2) / 3, a[1] + ((b[1] - a[1]) * 2) / 3],
  b,
];

const OLD_ROAD: readonly RoadCurve[] = [
  line([-30, 540], [262, 540]),
  [
    [262, 540],
    [340, 540],
    [340, 420],
    [262, 420],
  ],
  line([262, 420], [80, 420]),
  [
    [80, 420],
    [28, 420],
    [28, 312],
    [80, 312],
  ],
  line([80, 312], [262, 312]),
  [
    [262, 312],
    [294, 312],
    [294, 266],
    [262, 266],
  ],
  line([262, 266], [150, 266]),
  [
    [150, 266],
    [128, 266],
    [122, 252],
    [116, 238],
  ],
];
const OLD_ROAD_W = (y: number) => 4 + ((y - 238) / (540 - 238)) * 46;
const OLD_ROAD_SAMPLES = sampleRoad(OLD_ROAD, OLD_ROAD_W, 2);

/** The 1956 interstate up the east edge: (x at the left edge, x at the right edge) by depth. */
const I_TOP = 250;
const interstate = (y: number, f: number) => {
  const t = (y - I_TOP) / (H - I_TOP);
  const left = 366 + (318 - 366) * t;
  const right = 380 + (432 - 380) * t;
  return r2(left + (right - left) * f);
};
const iScale = (y: number) => r2(0.14 + ((y - I_TOP) / (H - I_TOP)) * 1.1);

/** Departure: the road from the foreground sweeping right and up to the sunrise. */
const DEPART_ROAD: readonly RoadCurve[] = [
  line([-40, 505], [190, 505]),
  [
    [190, 505],
    [276, 505],
    [306, 430],
    [300, 318],
  ],
];
const DEPART_HORIZON = 318;
const DEPART_ROAD_W = (y: number) => 2.4 + ((y - DEPART_HORIZON) / (505 - DEPART_HORIZON)) * 60;
const DEPART_SAMPLES = sampleRoad(DEPART_ROAD, DEPART_ROAD_W, 2);

/**
 * The Route 66 opening intro, portrait for phones. `glory` is the towns in their 1950s heyday
 * at sunset: neon motel, café and EAT signs, sedans on the old two-lane switchbacks, Riverton's
 * steamboat on the river, the Starlight Beach Ferris wheel turning on the pier and Pacific City's
 * deco skyline lit beside the Pacific. `now` is the same panorama after the 1956 bypass: faded,
 * the neon dark and tilted, weeds on the old road, the welcome sign leaning, and the straight new
 * interstate carrying the traffic away past the towns under a quiet, hopeful sky. `departure`
 * is the crew's truck setting off down old Route 66 toward Maple Falls at sunrise.
 */
export function Route66IntroArt({ scene, className, ...svg }: Route66IntroArtProps) {
  const id = useMapSvgId(`route-66-intro-${scene}`, 0);
  const label =
    scene === "glory"
      ? "Route 66 in its 1950s glory days: neon signs, sedans on the old highway, a steamboat, a Ferris wheel and the Pacific City skyline at sunset"
      : scene === "now"
        ? "The Route 66 towns after the 1956 interstate bypass: faded, neon dark, weeds on the old road while the new highway carries traffic past"
        : "The crew's work truck setting off down old Route 66 toward Maple Falls at sunrise";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      textRendering="geometricPrecision"
      className={className}
      {...svg}
    >
      {scene === "departure" ? <Departure id={id} /> : <Panorama id={id} now={scene === "now"} />}
    </svg>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * Glory / now panorama.
 * ------------------------------------------------------------------------------------------ */

function Panorama({ id, now }: { id: string; now: boolean }) {
  const sky = `${id}-sky`;
  const sea = `${id}-sea`;
  const sun = `${id}-sun`;
  const glow = `${id}-glow`;
  const neon = `${id}-neon`;
  const faded = `${id}-faded`;
  const vignette = `${id}-vignette`;
  const lit = !now;

  return (
    <g>
      <defs>
        <linearGradient id={sky} x1="0" x2="0" y1="0" y2="200" gradientUnits="userSpaceOnUse">
          {now ? (
            <>
              <stop offset="0" stopColor="#c6cfcd" />
              <stop offset="0.6" stopColor="#e2ddcd" />
              <stop offset="1" stopColor="#f3e5c3" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#e98d72" />
              <stop offset="0.45" stopColor="#f5b27e" />
              <stop offset="0.8" stopColor="#ffd890" />
              <stop offset="1" stopColor="#ffe9b4" />
            </>
          )}
        </linearGradient>
        <linearGradient id={sea} x1="0" x2="0" y1="196" y2="238" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={now ? SLATE_SEA_DEEP : PACIFIC_DEEP} />
          <stop offset="0.5" stopColor={now ? SLATE_SEA : PACIFIC} />
          <stop offset="1" stopColor={now ? mix(SLATE_SEA, FOAM, 0.3) : PACIFIC_SHALLOW} />
        </linearGradient>
        <radialGradient id={sun}>
          <stop offset="0" stopColor={now ? "#fff3d2" : GLOW_SOFT} stopOpacity={now ? 0.8 : 1} />
          <stop offset="0.35" stopColor={now ? "#f7e3b6" : GLOW} stopOpacity={now ? 0.45 : 0.85} />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <filter id={neon} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <filter id={faded} filterUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
          <feColorMatrix type="saturate" values="0.3" />
          <feComponentTransfer>
            <feFuncR type="linear" slope="0.9" intercept="0.08" />
            <feFuncG type="linear" slope="0.9" intercept="0.075" />
            <feFuncB type="linear" slope="0.9" intercept="0.06" />
          </feComponentTransfer>
        </filter>
        <radialGradient id={vignette} cx="0.5" cy="0.48" r="0.75">
          <stop offset="0.62" stopColor={BROWN} stopOpacity="0" />
          <stop offset="1" stopColor={BROWN} stopOpacity={now ? 0.14 : 0.2} />
        </radialGradient>
      </defs>

      <rect width={W} height={H} fill={`url(#${sky})`} />
      <circle cx="206" cy="196" r="70" fill={`url(#${sun})`} />
      <circle cx="206" cy="196" r="22" fill={now ? "#f8e6bb" : "#ffe7a0"} opacity={now ? 0.7 : 1} />
      <FlatCloud x={18} y={74} w={92} fill={now ? "#eeeae0" : "#fbd2b8"} shade={now ? "#dcdcd4" : "#f2b79c"} />
      <FlatCloud x={238} y={112} w={112} fill={now ? "#efebe1" : "#fdd9b9"} shade={now ? "#dedcd2" : "#f4bd9a"} />
      <FlatCloud x={292} y={46} w={64} fill={now ? "#ece9df" : "#fbcbb3"} shade={now ? "#d8d8d0" : "#eeaf96"} opacity={0.9} />
      <FlatCloud x={120} y={150} w={58} fill={now ? "#f0ebdd" : "#ffe0b4"} shade={now ? "#e0dccf" : "#f7c391"} opacity={0.85} />
      {now ? (
        <>
          <Birds x={140} y={112} s={1} color={mix(BROWN_SOFT, GRAY, 0.4)} />
          <Birds x={58} y={132} s={0.7} color={mix(BROWN_SOFT, GRAY, 0.4)} />
        </>
      ) : (
        <Sparkles
          points={[
            [70, 30, 0.8],
            [180, 22, 0.6],
            [362, 96, 0.7],
          ]}
          opacity={0.7}
        />
      )}

      <g filter={now ? `url(#${faded})` : undefined}>
        <Coast seaFill={`url(#${sea})`} now={now} />
        <PacificSkyline lit={lit} />
        <Pier lit={lit} />
        <Land now={now} />
        <OldRoad now={now} />
        <MidTowns lit={lit} />
        <Foreground lit={lit} neon={neon} glow={glow} />
        {lit && <GloryTraffic />}
        {now && <Neglect />}
      </g>

      {now && <Interstate />}

      <rect width={W} height={H} fill={`url(#${vignette})`} />
      {lit && (
        <rect width={W} height={H} fill={GOLD} opacity="0.08" style={{ mixBlendMode: "soft-light" }} />
      )}
    </g>
  );
}

function Coast({ seaFill, now }: { seaFill: string; now: boolean }) {
  return (
    <g>
      <rect x="0" y="196" width={W} height="44" fill={seaFill} />
      <path
        d="M178 202h56M186 208h40M192 214h28M198 220h16"
        stroke={now ? "#f3ead2" : GLOW_SOFT}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity={now ? 0.45 : 0.85}
      />
      <path
        d="M12 206q6-2 12 0M60 214q6-2 12 0M120 204q6-2 12 0M262 206q6-2 12 0M300 214q6-2 12 0M350 204q6-2 12 0"
        stroke={FOAM}
        strokeWidth="0.8"
        fill="none"
        opacity="0.7"
      />
      <path d="M0 234Q100 228 200 234T390 232V256H0Z" fill={SAND} />
      <path d="M0 234Q100 228 200 234T390 232" stroke={FOAM} strokeWidth="1.6" fill="none" />
      <path d="M0 240Q100 236 200 241T390 239" stroke={SAND_DARK} strokeWidth="0.8" fill="none" opacity="0.6" />
    </g>
  );
}

function PacificSkyline({ lit }: { lit: boolean }) {
  const towers: [number, number, number, "step" | "spire" | "fin", string][] = [
    [26, 22, 58, "step", "#cfc6b6"],
    [52, 18, 86, "spire", "#e2dbcd"],
    [76, 24, 70, "fin", "#cfc6b6"],
    [102, 20, 98, "spire", "#e2dbcd"],
    [127, 24, 64, "step", "#cfc6b6"],
    [152, 18, 46, "step", "#e2dbcd"],
    [172, 14, 32, "fin", "#cfc6b6"],
  ];
  return (
    <g>
      {lit && <ellipse cx="100" cy="196" rx="96" ry="60" fill={GLOW} opacity="0.18" />}
      {towers.map(([x, w, h, crown, wall]) => (
        <DecoTower
          key={x}
          x={x}
          y={236}
          w={w}
          h={h}
          wall={wall}
          spandrel={DEEP_TEAL}
          crown={crown}
          lit={lit ? 0.75 : 0}
          wear={lit ? 0 : 0.35}
        />
      ))}
    </g>
  );
}

function Pier({ lit }: { lit: boolean }) {
  return (
    <g>
      {Array.from({ length: 19 }, (_, i) => (
        <rect key={i} x={250 + i * 7.6} y="226" width="1.6" height="12" fill={WOOD_DARK} />
      ))}
      <rect x="246" y="222" width="146" height="4.6" fill={WOOD} />
      <path d="M246 222h146" stroke={mix(WOOD, CREAM_LIGHT, 0.5)} strokeWidth="0.8" />
      <rect x="256" y="211" width="20" height="11" fill={CREAM_LIGHT} />
      <path d="M254 211h24l-3-4h-18z" fill={CORAL} />
      <rect x="260" y="214" width="12" height="4" fill={lit ? GLOW_SOFT : GLASS} />
      <FerrisWheel x={334} y={185} r={30} lit={lit} turning={lit} worn={!lit} />
      {lit && (
        <path
          d="M280 214q14 6 28 0M374 214q8 4 16 0"
          stroke={BROWN_SOFT}
          strokeWidth="0.4"
          fill="none"
        />
      )}
      {lit &&
        [283, 290, 297, 304, 377, 384].map((x, i) => (
          <circle key={x} cx={x} cy={i < 4 ? 216 : 215.6} r="0.9" fill={GLOW_SOFT} />
        ))}
    </g>
  );
}

function Land({ now }: { now: boolean }) {
  const farm = now ? mix(LAWN, GRAY_LIGHT, 0.2) : LAWN;
  return (
    <g>
      <path d="M0 250Q120 244 220 250T390 248V600H0Z" fill={DESERT} />
      <path d="M0 326Q100 318 200 326T390 322V600H0Z" fill={mix(LAWN, DESERT, 0.45)} />
      <path d="M0 372Q120 366 220 372T390 370V600H0Z" fill={PLAINS} />
      <path d="M0 438Q110 432 220 438T390 436V600H0Z" fill={farm} />
      <path d="M0 470Q110 466 220 471T390 468" stroke={LAWN_DARK} strokeWidth="1" fill="none" opacity="0.5" />
      {/* Wheat field rows on the plains. */}
      <g opacity="0.9">
        <path d="M110 378h196l-6 24H118z" fill={FARM_GOLD} />
        <path d="M114 384h188M116 390h186M118 396h182" stroke={GOLD_DARK} strokeWidth="0.7" opacity="0.6" />
      </g>
      <path
        d="M0 346Q100 340 200 346T390 344V370Q290 376 200 370T0 372Z"
        fill={RIVER}
      />
      <path d="M0 346Q100 340 200 346T390 344" stroke={RIVER_LIGHT} strokeWidth="1.2" fill="none" />
      <path
        d="M90 356q6-2 12 0M150 362q6-2 12 0M320 358q6-2 12 0M360 364q6-2 12 0M200 352q6-2 12 0"
        stroke={RIVER_LIGHT}
        strokeWidth="0.8"
        fill="none"
      />
    </g>
  );
}

function OldRoad({ now }: { now: boolean }) {
  const samples = OLD_ROAD_SAMPLES;
  const bridge = roadBridge(samples, 338, 378);
  const asphalt = now ? ROAD_TONES.worn : ROAD_TONES.asphalt;
  return (
    <g>
      <path d={roadOutline(samples, 2.4)} fill={CREAM_EDGE} />
      {bridge && (
        <g>
          <path d={roadOutline(bridge, 4)} fill={mix(WOOD, BROWN, 0.25)} />
          {[-1.55, 1.55].map((o) => (
            <path key={o} d={roadLine(bridge, o)} stroke={WOOD_DARK} strokeWidth="1.4" fill="none" />
          ))}
        </g>
      )}
      <path d={roadOutline(samples)} fill={asphalt} />
      <path d={roadDashes(samples)} stroke={ROAD_TONES.dash} strokeWidth="1.1" strokeLinecap="round" opacity={now ? 0.5 : 0.9} />
      {bridge && (
        <path d={roadLine(bridge, 1.35)} stroke={CREAM_LIGHT} strokeWidth="0.8" fill="none" opacity="0.8" />
      )}
    </g>
  );
}

function MidTowns({ lit }: { lit: boolean }) {
  return (
    <g>
      {/* Sagebrush Flats mesas and saguaros. */}
      <Mesa x={-6} y={300} w={76} h={30} />
      <Mesa x={56} y={302} w={58} h={18} fill="#c47450" />
      <Saguaro x={178} y={302} s={0.34} />
      <Saguaro x={222} y={298} s={0.26} arms="left" />
      <Saguaro x={20} y={334} s={0.3} arms="right" />
      {/* Harmony's mission tower and palms. */}
      <PalmTree x={304} y={302} s={0.36} height={1.1} lean={2} />
      <MissionTower x={336} y={300} s={0.62} />
      <PalmTree x={372} y={304} s={0.4} height={1.15} lean={-3} flip />
      {/* Riverton: cottonwoods on the banks, a grain elevator and the steamboat. */}
      <Cottonwood x={140} y={340} scale={0.3} />
      <Cottonwood x={196} y={338} scale={0.26} flip />
      <g transform="translate(330 340)">
        <ellipse cx="4" cy="0.4" rx="18" ry="2" fill={SHADOW} />
        <rect x="-8" y="-30" width="12" height="30" fill={CREAM_SHADE} />
        <rect x="-8" y="-30" width="4" height="30" fill={CREAM_LIGHT} />
        <path d="M-9 -30h14l-3-4h-8z" fill={GRAY} />
        <rect x="4" y="-14" width="12" height="14" fill={WOOD} />
        <path d="M3 -14h14l-2-3h-10z" fill={WOOD_DARK} />
      </g>
      <Steamboat x={262} y={364} s={0.42} lit={lit} worn={!lit} />
      {/* Plains barn beside the wheat. */}
      <g transform="translate(346 404)">
        <ellipse cx="0" cy="0.4" rx="16" ry="2" fill={SHADOW} />
        <rect x="-11" y="-14" width="22" height="14" fill={MAPLE} />
        <path d="M-13 -13.4l4-7h18l4 7z" fill={MAPLE_DARK} />
        <path d="M-13 -13.4h26" stroke={CREAM_LIGHT} strokeWidth="0.9" />
        <rect x="-4" y="-9" width="8" height="9" fill={CREAM_LIGHT} />
        <path d="M-4 -9l8 9M4 -9l-8 9" stroke={MAPLE} strokeWidth="0.9" />
      </g>
      {/* Maple Falls trees behind the main-street buildings. */}
      <MapleTree x={110} y={462} scale={0.56} />
      <MapleTree x={170} y={458} scale={0.5} tone="gold" />
      <MapleTree x={234} y={462} scale={0.54} tone="orange" />
      <MapleTree x={360} y={468} scale={0.6} tone="gold" />
      <CedarTree x={380} y={420} scale={0.36} />
    </g>
  );
}

/** The Maple Falls main-street row on the far shoulder of the foreground road. */
function Foreground({ lit, neon, glow }: { lit: boolean; neon: string; glow: string }) {
  const ground = 515;
  const pane = lit ? GLOW_SOFT : mix(GLASS, GRAY, 0.4);
  return (
    <g>
      {/* Motor court. */}
      <g>
        <ellipse cx="86" cy={ground} rx="44" ry="3" fill={SHADOW} />
        <rect x="46" y={ground - 26} width="80" height="26" fill={CREAM_LIGHT} />
        <rect x="42" y={ground - 30} width="88" height="5" rx="1" fill={CORAL} />
        <path d={`M42 ${ground - 25}h88`} stroke={CORAL_DARK} strokeWidth="1" />
        {[52, 74, 96, 118].map((x, i) => (
          <g key={x}>
            <rect x={x - 4} y={ground - 18} width="7" height="18" fill={i % 2 ? SAGE : "#5f9cc4"} />
            <rect x={x + 5} y={ground - 17} width="7" height="7" fill={pane} />
          </g>
        ))}
      </g>

      {/* Streamline diner with its café sign. */}
      <g>
        <ellipse cx="190" cy={ground} rx="58" ry="3.2" fill={SHADOW} />
        <path
          d={`M136 ${ground}V${ground - 30}h96a12 12 0 0 1 12 12V${ground}z`}
          fill={DINER_STEEL}
        />
        <rect x="136" y={ground - 12} width="108" height="6" fill={CORAL} />
        <path
          d={`M136 ${ground - 26}h98M136 ${ground - 4}h108`}
          stroke={CHROME}
          strokeWidth="1"
        />
        {Array.from({ length: 8 }, (_, i) => (
          <rect key={i} x={142 + i * 11} y={ground - 25} width="8" height="11" rx="1" fill={pane} />
        ))}
        <rect x="226" y={ground - 22} width="10" height="22" fill={DEEP_TEAL} />
        <rect x="228" y={ground - 20} width="6" height="8" fill={pane} />
        <path d={`M134 ${ground - 31}h100a12 12 0 0 1 11 8`} stroke={CORAL_DARK} strokeWidth="2" fill="none" />
        <g transform={lit ? undefined : `rotate(4 190 ${ground - 42})`}>
          <rect x="166" y={ground - 36} width="1.6" height="6" fill={BROWN_SOFT} />
          <rect x="212" y={ground - 36} width="1.6" height="6" fill={BROWN_SOFT} />
          <rect x="156" y={ground - 54} width="68" height="19" rx="3" fill={lit ? "#2b3a55" : "#6c6e70"} />
          <rect x="158" y={ground - 52} width="64" height="15" rx="2" fill="none" stroke={lit ? BRASS : GRAY} strokeWidth="0.6" />
          <NeonWord
            x={190}
            y={ground - 39.6}
            text="CAFE"
            size={13}
            spacing={3}
            lit={lit}
            neon={neon}
            tube={NEON_TURQ.tube}
            core={NEON_TURQ.core}
          />
        </g>
      </g>

      {/* Yellow EAT arrow on a pole, pointing at the diner. */}
      <g transform={lit ? undefined : "rotate(-14 256 446)"}>
        {lit && <ellipse cx="252" cy="452" rx="30" ry="14" fill={`url(#${glow})`} />}
        <path
          d="M226 452l12-12v6h28v12h-28v6z"
          fill={lit ? "#5a3a2a" : "#7a7470"}
          stroke={lit ? NEON_YELLOW.tube : GRAY}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        {lit &&
          [232, 238, 246, 254, 262].map((x) => (
            <circle key={x} cx={x} cy={x < 240 ? 452 - (x - 226) * 0.5 + 6 : 444.6} r="0.9" fill={GLOW_SOFT} />
          ))}
        <NeonWord
          x={253}
          y={455.6}
          text="EAT"
          size={9.6}
          spacing={1}
          lit={lit}
          neon={neon}
          tube={NEON_YELLOW.tube}
          core={NEON_YELLOW.core}
        />
      </g>
      <rect x="255" y="458" width="2.4" height={ground - 458} fill={BROWN_SOFT} />

      {/* The MOTEL blade sign with a Googie star and a VACANCY tail. */}
      <g transform={lit ? undefined : `rotate(6 30 ${ground})`}>
        <rect x="28.6" y="398" width="2.8" height={ground - 398} fill={mix(DEEP_TEAL, GRAY, lit ? 0 : 0.4)} />
        {lit && <ellipse cx="30" cy="446" rx="26" ry="52" fill={`url(#${glow})`} opacity="0.7" />}
        <rect x="17" y="404" width="26" height="82" rx="4" fill={lit ? "#2f4a6b" : "#77797a"} />
        <rect x="19.4" y="406.4" width="21.2" height="77.2" rx="3" fill="none" stroke={lit ? CREAM_LIGHT : GRAY_LIGHT} strokeWidth="0.7" />
        {"MOTEL".split("").map((ch, i) => (
          <NeonWord
            key={i}
            x={30}
            y={421 + i * 14.6}
            text={ch}
            size={12.4}
            lit={lit}
            neon={neon}
            tube={NEON_PINK}
            core={NEON_PINK_SOFT}
          />
        ))}
        <NeonStar
          x={30}
          y={392}
          r={9}
          lit={lit}
          neon={neon}
          tube={NEON_YELLOW.tube}
          core={NEON_YELLOW.core}
          broken={!lit}
        />
        <g transform={lit ? undefined : "rotate(5 32 494)"}>
          <path
            d="M32 488h40l8 6-8 6H32z"
            fill={lit ? "#2f4a6b" : "#77797a"}
            stroke={lit ? CREAM_LIGHT : GRAY_LIGHT}
            strokeWidth="0.7"
          />
          <NeonWord
            x={55}
            y={497}
            text="VACANCY"
            size={6.6}
            spacing={0.6}
            lit={lit}
            neon={neon}
            tube={NEON_TURQ.tube}
            core={NEON_TURQ.core}
          />
        </g>
      </g>

      {/* The welcome sign on the near shoulder. */}
      <WelcomeSign leaning={!lit} />
      <RouteShield x={292} y={470} s={1.1} lit={lit} />
    </g>
  );
}

function WelcomeSign({ leaning }: { leaning: boolean }) {
  const board = leaning ? mix(CREAM_LIGHT, GRAY_LIGHT, 0.5) : CREAM_LIGHT;
  return (
    <g transform={leaning ? "rotate(-9 46 596)" : undefined}>
      <ellipse cx="46" cy="596" rx="34" ry="2.6" fill={SHADOW} />
      <rect x="21" y="560" width="3" height="36" fill={WOOD_DARK} />
      <rect x="68" y="560" width="3" height="36" fill={WOOD_DARK} />
      <rect x="6" y="544" width="80" height="36" rx="5" fill={BROWN} />
      <rect x="8.4" y="546.4" width="75.2" height="31.2" rx="3.6" fill={board} />
      <rect x="11" y="549" width="70" height="26" rx="2.6" fill="none" stroke={leaning ? GRAY : BRASS} strokeWidth="0.6" />
      <text
        x="46"
        y="563"
        textAnchor="middle"
        fontSize="12"
        fontWeight="800"
        letterSpacing="0.8"
        fill={leaning ? mix(MAPLE_DARK, GRAY, 0.5) : MAPLE_DARK}
        fontFamily={SERIF}
      >
        WELCOME
      </text>
      <text
        x="46"
        y="572"
        textAnchor="middle"
        fontSize="5.4"
        fontWeight="800"
        letterSpacing="1.2"
        fill={BROWN_SOFT}
        fontFamily={SANS}
      >
        TO OLD ROUTE 66
      </text>
      {leaning && (
        <path d="M64 546.4l-4 9 3 4-5 7" stroke={GRAY} strokeWidth="0.7" fill="none" />
      )}
    </g>
  );
}

function GloryTraffic() {
  return (
    <g>
      <FinnedSedan x={214} y={531} scale={0.6} flip body={CORAL} bodyDark={CORAL_DARK} />
      <Sedan x={150} y={558} scale={0.74} body="#5f9cc4" bodyDark="#43799f" />
      <Sedan x={176} y={426} scale={0.34} flip body={GOLD} bodyDark={GOLD_DARK} />
      <Sedan x={186} y={315} scale={0.18} body={MAPLE} bodyDark={MAPLE_DARK} />
      <Sedan x={204} y={268} scale={0.1} flip body={DEEP_TEAL} bodyDark="#224f4b" />
    </g>
  );
}

/** Weeds, cracks and litter along the bypassed road. */
function Neglect() {
  return (
    <g>
      <path
        d="M40 532l8 4 6-2 9 5M120 548l10-3 4 4M238 528l-6 6 5 3M300 470l-6 4M200 420l8 3 5-2M70 418l-5 4"
        stroke={ROAD_TONES.crack}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <Weeds
        spots={[
          [92, 518, 0.7],
          [134, 518, 0.55],
          [252, 518, 0.6],
          [110, 570, 0.8],
          [196, 568, 0.7],
          [282, 566, 0.75],
          [12, 598, 0.8],
          [84, 598, 0.7],
          [240, 438, 0.4],
          [120, 404, 0.4],
          [60, 316, 0.3],
        ]}
      />
      <FinnedSedan x={300} y={584} scale={0.6} body={mix(CORAL, GRAY, 0.4)} bodyDark={mix(CORAL_DARK, GRAY, 0.4)} wear={0.7} />
    </g>
  );
}

function Interstate() {
  const edge = (f: number) => `M${interstate(H, f)} ${H}L${interstate(I_TOP, f)} ${I_TOP}`;
  const cars: [number, number, string][] = [
    [560, 0.27, CORAL],
    [470, 0.72, "#5f9cc4"],
    [400, 0.25, GOLD],
    [340, 0.75, MAPLE],
    [300, 0.27, DEEP_TEAL],
    [272, 0.73, CREAM_SHADE],
  ];
  return (
    <g>
      <path
        d={`M${interstate(H, -0.06)} ${H}L${interstate(I_TOP, -0.06)} ${I_TOP}L${interstate(I_TOP, 1.06)} ${I_TOP}L${interstate(H, 1.06)} ${H}Z`}
        fill={mix(LAWN_DARK, GRAY_LIGHT, 0.3)}
      />
      <path
        d={`M${interstate(H, 0)} ${H}L${interstate(I_TOP, 0)} ${I_TOP}L${interstate(I_TOP, 1)} ${I_TOP}L${interstate(H, 1)} ${H}Z`}
        fill={INTERSTATE}
      />
      <path d={edge(0)} stroke={INTERSTATE_EDGE} strokeWidth="1.4" />
      <path d={edge(1)} stroke={INTERSTATE_EDGE} strokeWidth="1.4" />
      <path
        d={`M${interstate(H, 0.47)} ${H}L${interstate(I_TOP, 0.47)} ${I_TOP}L${interstate(I_TOP, 0.53)} ${I_TOP}L${interstate(H, 0.53)} ${H}Z`}
        fill={SAGE}
      />
      {[0.25, 0.75].map((f) => (
        <path key={f} d={edge(f)} stroke="white" strokeWidth="1" strokeDasharray="10 9" opacity="0.9" />
      ))}
      {cars.map(([y, f, body]) => (
        <RearCar key={y} x={interstate(y, f)} y={y} s={iScale(y)} body={body} />
      ))}
      <InterstateShield x={interstate(512, 0.5)} y={520} />
    </g>
  );
}

/** The 1957 red-white-and-blue interstate shield on a median post. */
function InterstateShield({ x, y }: { x: number; y: number }) {
  const shield =
    "M-9 -10h18c0.6 1.6 0.4 3-0.6 4.4 1.8 2 2.2 5 1.4 7.6-1.2 3.8-4.8 5.6-8.8 7.4-4-1.8-7.6-3.6-8.8-7.4-0.8-2.6-0.4-5.6 1.4-7.6-1-1.4-1.2-2.8-0.6-4.4z";
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-0.8" y="8" width="1.6" height="12" fill={GRAY} />
      <path d={shield} fill={CREAM_LIGHT} stroke={CREAM_LIGHT} strokeWidth="1.8" />
      <path d={shield} fill="#2f4a8a" />
      <path d="M-9 -10h18c0.6 1.6 0.4 3-0.6 4.4H-8.4c-1-1.4-1.2-2.8-0.6-4.4z" fill="#c8473b" />
      <text x="0" y="-6.6" textAnchor="middle" fontSize="2.6" fontWeight="800" fill={CREAM_LIGHT} fontFamily={SANS}>
        INTERSTATE
      </text>
      <text x="0" y="4.4" textAnchor="middle" fontSize="8" fontWeight="800" fill={CREAM_LIGHT} fontFamily={SANS}>
        40
      </text>
    </g>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * Departure.
 * ------------------------------------------------------------------------------------------ */

function Departure({ id }: { id: string }) {
  const sky = `${id}-sky`;
  const sun = `${id}-sun`;
  const vignette = `${id}-vignette`;
  const samples = DEPART_SAMPLES;
  const hz = DEPART_HORIZON;
  return (
    <g>
      <defs>
        <linearGradient id={sky} x1="0" x2="0" y1="0" y2={hz} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#a9c9cb" />
          <stop offset="0.45" stopColor="#f2cdb0" />
          <stop offset="0.8" stopColor="#ffd9a0" />
          <stop offset="1" stopColor="#ffeab8" />
        </linearGradient>
        <radialGradient id={sun}>
          <stop offset="0" stopColor={GLOW_SOFT} />
          <stop offset="0.3" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <radialGradient id={vignette} cx="0.5" cy="0.5" r="0.75">
          <stop offset="0.62" stopColor={BROWN} stopOpacity="0" />
          <stop offset="1" stopColor={BROWN} stopOpacity="0.18" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${sky})`} />
      <g opacity="0.35">
        {Array.from({ length: 9 }, (_, i) => {
          const a = Math.PI + (i / 8) * Math.PI;
          const a2 = a + 0.09;
          return (
            <path
              key={i}
              d={`M300 ${hz}L${r2(300 + Math.cos(a) * 420)} ${r2(hz + Math.sin(a) * 420)}L${r2(300 + Math.cos(a2) * 420)} ${r2(hz + Math.sin(a2) * 420)}Z`}
              fill={GLOW_SOFT}
            />
          );
        })}
      </g>
      <circle cx="300" cy={hz} r="110" fill={`url(#${sun})`} />
      <circle cx="300" cy={hz} r="30" fill="#ffe39a" />
      <circle cx="300" cy={hz} r="24" fill={GLOW_SOFT} opacity="0.7" />
      <FlatCloud x={24} y={92} w={110} fill="#fbe0cb" shade="#f0c3a8" />
      <FlatCloud x={214} y={150} w={92} fill="#ffe6c6" shade="#f5c7a2" opacity={0.9} />
      <FlatCloud x={300} y={64} w={70} fill="#f6e2d2" shade="#e6c4b0" opacity={0.85} />
      <Birds x={92} y={190} s={1.1} />
      <Birds x={170} y={150} s={0.8} />

      {/* Farm country rolling out to Maple Falls on the horizon. */}
      <path d={`M0 ${hz - 6}Q90 ${hz - 18} 180 ${hz - 6}T390 ${hz - 4}V${H}H0Z`} fill={mix(SAGE_DARK, CREAM, 0.45)} />
      <MapleFallsSkyline hz={hz} />
      <path d={`M0 ${hz}H${W}V${H}H0Z`} fill={mix(LAWN, CREAM, 0.15)} />
      <path d={`M0 ${hz + 10}Q120 ${hz + 4} 230 ${hz + 12}T390 ${hz + 8}V${H}H0Z`} fill={FARM_GOLD} />
      <path
        d={`M0 ${hz + 18}Q120 ${hz + 12} 230 ${hz + 20}M0 ${hz + 27}Q120 ${hz + 21} 230 ${hz + 29}M0 ${hz + 37}Q120 ${hz + 31} 230 ${hz + 39}`}
        stroke={GOLD_DARK}
        strokeWidth="0.8"
        fill="none"
        opacity="0.5"
      />
      <path d={`M0 ${hz + 48}Q140 ${hz + 40} 260 ${hz + 52}T390 ${hz + 46}V${H}H0Z`} fill={LAWN} />
      <path d={`M0 ${hz + 84}Q160 ${hz + 74} 280 ${hz + 88}T390 ${hz + 80}V${H}H0Z`} fill={mix(PUMPKIN, CREAM, 0.5)} />
      <path
        d={`M0 ${hz + 94}Q160 ${hz + 84} 280 ${hz + 98}M0 ${hz + 104}Q160 ${hz + 94} 280 ${hz + 108}M0 ${hz + 114}Q160 ${hz + 104} 280 ${hz + 118}`}
        stroke={PUMPKIN}
        strokeWidth="0.8"
        fill="none"
        opacity="0.45"
      />
      <path d={`M0 ${hz + 128}Q140 ${hz + 120} 280 ${hz + 132}T390 ${hz + 126}V${H}H0Z`} fill={mix(LAWN, LAWN_DARK, 0.3)} />

      {/* Barn and silo in the fields. */}
      <g transform={`translate(70 ${hz + 46})`}>
        <ellipse cx="6" cy="0.4" rx="22" ry="2.4" fill={SHADOW} />
        <rect x="-12" y="-16" width="24" height="16" fill={MAPLE} />
        <path d="M-14 -15.4l4.6-8h19l4.6 8z" fill={MAPLE_DARK} />
        <path d="M-14 -15.4h28" stroke={CREAM_LIGHT} strokeWidth="1" />
        <rect x="-4.6" y="-10" width="9.2" height="10" fill={CREAM_LIGHT} />
        <path d="M-4.6 -10l9.2 10M4.6 -10l-9.2 10" stroke={MAPLE} strokeWidth="1" />
        <rect x="15" y="-28" width="9" height="28" fill={CREAM_SHADE} />
        <path d="M15 -28a4.5 4.5 0 0 1 9 0z" fill={GRAY} />
        <path d="M15 -21h9M15 -14h9M15 -7h9" stroke={CREAM_EDGE} strokeWidth="0.7" />
      </g>
      <MapleTree x={128} y={hz + 50} scale={0.5} />
      <MapleTree x={22} y={hz + 88} scale={0.7} tone="gold" />
      <MapleTree x={360} y={hz + 70} scale={0.62} tone="orange" />
      <MapleTree x={384} y={hz + 118} scale={0.9} />

      {/* The road. */}
      <path d={roadOutline(samples, 3)} fill={CREAM_EDGE} />
      <path d={roadOutline(samples)} fill={ROAD_TONES.asphalt} />
      <path d={roadLine(samples, 0.86)} stroke={CREAM_SHADE} strokeWidth="1" fill="none" opacity="0.6" />
      <path d={roadLine(samples, -0.86)} stroke={CREAM_SHADE} strokeWidth="1" fill="none" opacity="0.6" />
      <path d={roadDashes(samples, 0.9)} stroke={ROAD_TONES.dash} strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />

      {/* Signs ahead: the Route 66 shield and the Maple Falls mileage sign. */}
      <RouteShield x={168} y={424} s={1.7} lit />
      <MapleFallsSign x={240} y={452} />
      <TelephonePoles hz={hz} />

      {/* Dust kicked up behind the truck, and the truck. */}
      <g fill={CREAM_SHADE} opacity="0.7">
        <circle cx="34" cy="508" r="7" />
        <circle cx="20" cy="512" r="9" opacity="0.7" />
        <circle cx="4" cy="506" r="7" opacity="0.5" />
      </g>
      <WorkTruck x={112} y={518} scale={1.9} />
      <path
        d="M30 492h-18M36 500h-22M28 484h-12"
        stroke={CREAM_LIGHT}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* Near verge: fence and wildflowers. */}
      <path d={`M0 ${H - 34}Q120 ${H - 40} 240 ${H - 32}T390 ${H - 36}V${H}H0Z`} fill={mix(LAWN_DARK, SAGE, 0.3)} />
      <g>
        <path d={`M0 ${H - 46}H${W}M0 ${H - 38}H${W}`} stroke={WOOD} strokeWidth="1.6" />
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={6 + i * 29} y={H - 52} width="3" height="22" fill={WOOD_DARK} />
        ))}
      </g>
      {[
        [30, 584, CORAL_LIGHT],
        [62, 590, GLOW_SOFT],
        [118, 586, CORAL],
        [176, 592, GLOW_SOFT],
        [214, 584, CORAL_LIGHT],
        [270, 590, GOLD],
        [330, 586, CORAL],
        [366, 592, GLOW_SOFT],
      ].map(([x, y, c]) => (
        <g key={`${x}`}>
          <path d={`M${x} ${y}v8`} stroke={SAGE_DARK} strokeWidth="0.9" />
          <circle cx={x as number} cy={y as number} r="2.2" fill={c as string} />
          <circle cx={x as number} cy={y as number} r="0.8" fill={GOLD_DARK} />
        </g>
      ))}

      <rect width={W} height={H} fill={`url(#${vignette})`} />
    </g>
  );
}

/** Maple Falls on the horizon: a water tower, the church steeple, rooftops and maples. */
function MapleFallsSkyline({ hz }: { hz: number }) {
  const ink = mix(SAGE_DARK, BROWN_SOFT, 0.35);
  return (
    <g opacity="0.75">
      <g transform={`translate(246 ${hz})`}>
        <rect x="-1" y="-24" width="1.4" height="24" fill={ink} />
        <rect x="8" y="-24" width="1.4" height="24" fill={ink} />
        <rect x="-3" y="-34" width="14" height="10" rx="2" fill={ink} />
        <path d="M-3 -34l7-5 7 5z" fill={ink} />
      </g>
      <g transform={`translate(352 ${hz})`}>
        <rect x="-5" y="-16" width="10" height="16" fill={ink} />
        <path d="M-5 -16l5-16 5 16z" fill={ink} />
      </g>
      <path
        d={`M262 ${hz}v-8h12v-4h10v12zM322 ${hz}v-10h14v10zM368 ${hz}v-7h16v7z`}
        fill={ink}
      />
      {[226, 280, 316, 340, 384].map((x, i) => (
        <circle key={x} cx={x} cy={hz - 6 - (i % 2) * 2} r={6 + (i % 3)} fill={ink} />
      ))}
    </g>
  );
}

function MapleFallsSign({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx="0" cy="0.6" rx="30" ry="2.4" fill={SHADOW} />
      <rect x="-30" y="-34" width="3" height="34" fill={WOOD_DARK} />
      <rect x="27" y="-34" width="3" height="34" fill={WOOD_DARK} />
      <rect x="-48" y="-62" width="96" height="34" rx="4" fill={BROWN} />
      <rect x="-45.6" y="-59.6" width="91.2" height="29.2" rx="3" fill={CREAM_LIGHT} />
      <MapleLeaf x={-37} y={-45} s={0.5} color={MAPLE} rotate={-10} />
      <text
        x="6"
        y="-46"
        textAnchor="middle"
        fontSize="10.4"
        fontWeight="800"
        fill={BROWN}
        fontFamily={SERIF}
      >
        MAPLE FALLS
      </text>
      <path d="M-24 -41.6h60" stroke={CORAL} strokeWidth="0.7" />
      <text
        x="6"
        y="-34.4"
        textAnchor="middle"
        fontSize="5.4"
        fontWeight="800"
        letterSpacing="1"
        fill={CORAL_DARK}
        fontFamily={SANS}
      >
        TOWN 1 · 12 MILES
      </text>
    </g>
  );
}

function TelephonePoles({ hz }: { hz: number }) {
  const poles: [number, number, number][] = [
    [362, 444, 1],
    [338, 394, 0.62],
    [326, 361, 0.4],
    [318, hz + 20, 0.26],
  ];
  return (
    <g>
      <path
        d={poles
          .map(([x, y, s], i) => `${i ? "L" : "M"}${r2(x - 9 * s)} ${r2(y - 46 * s)}`)
          .join("")}
        stroke={BROWN_SOFT}
        strokeWidth="0.5"
        fill="none"
        opacity="0.7"
      />
      <path
        d={poles
          .map(([x, y, s], i) => `${i ? "L" : "M"}${r2(x + 9 * s)} ${r2(y - 46 * s)}`)
          .join("")}
        stroke={BROWN_SOFT}
        strokeWidth="0.5"
        fill="none"
        opacity="0.7"
      />
      {poles.map(([x, y, s]) => (
        <g key={y} transform={`translate(${x} ${y}) scale(${s})`}>
          <rect x="-1.4" y="-50" width="2.8" height="50" fill={WOOD_DARK} />
          <rect x="-11" y="-47" width="22" height="2.2" fill={WOOD_DARK} />
          <circle cx="-9" cy="-47.6" r="1" fill={CREAM_LIGHT} />
          <circle cx="9" cy="-47.6" r="1" fill={CREAM_LIGHT} />
        </g>
      ))}
    </g>
  );
}
