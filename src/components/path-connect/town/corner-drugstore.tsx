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
  TURQUOISE_DEEP,
  TURQUOISE_SOFT,
} from "./cedar-hollow";
import {
  CedarShingles,
  CedarTree,
  CrackedPane,
  Fieldstone,
  MissingShingles,
  Overgrowth,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BRASS_LIGHT,
  BROWN,
  CHROME,
  CORAL,
  CORAL_DARK,
  CREAM,
  CREAM_EDGE,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  MAPLE,
  SHADOW,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BuildingSvg,
  Crate,
  GlowSpot,
  Grime,
  Intercom,
  Lantern,
  NeonWord,
  Pendant,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  StripedAwning,
  WallSpeaker,
  WaterPipe,
  Weeds,
  type GlassState,
} from "./parts";

const FRESH = {
  shingle: CEDAR,
  shingleLine: CEDAR_DARK,
  board: CEDAR_LIGHT,
  batten: CEDAR,
  roof: CEDAR_DARK,
  stone: MILLSTONE_LIGHT,
  mortar: MILLSTONE,
  stoneShade: MILLSTONE_DARK,
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  cornice: CREAM,
  frame: POND_DARK,
  chrome: CHROME,
  chromeShade: "#bcb7ad",
  tile: CREAM,
  tileLine: "#d8c6a8",
  sign: CEDAR_DARK,
  hatch: CEDAR,
  hatchDark: CEDAR_DARK,
  recess: "#5b4a3e",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

const SERIF = "Fraunces, Georgia, serif";

/** The stone-and-board stockroom wing on the right, with the washroom window. */
function Wing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="236" y="152" width="66" height="50" fill={p.board} />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M${240 + i * 7.4} 152v50`).join("")}
        stroke={p.batten}
        strokeWidth="1.8"
      />
      <Fieldstone
        x={236}
        y={200}
        w={66}
        h={36}
        stone={p.stone}
        mortar={p.mortar}
        shade={p.stoneShade}
      />
      <rect x="296" y="152" width="6" height="84" fill={BROWN} opacity="0.14" />
      <path d="M232 145L308 153V159L232 151Z" fill={p.roof} />
      <path d="M232 151L308 159" stroke={BROWN} strokeWidth="1" opacity="0.3" />
      <path d="M233 146.6L306 154.2" stroke={CEDAR_LIGHT} strokeWidth="0.9" opacity="0.5" />
      <Sash x={248} y={164} w={18} h={22} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="248" y="164" width="18" height="22" fill={CREAM_LIGHT} />
            <path
              d="M248 172h18M248 178h18M254 164v22M260 164v22"
              stroke={CREAM_SHADE}
              strokeWidth="0.6"
            />
            <rect x="252" y="166" width="10" height="8" rx="4" fill={POND_LIGHT} />
            <path d="M254 168l3 4" stroke="white" strokeWidth="0.8" opacity="0.7" />
            <Sink x={257} y={181} w={12} />
          </>
        )}
      </Sash>
      <rect x="245" y="187" width="24" height="3.6" rx="1.2" fill={p.trimShade} />
      <Sash x={278} y={164} w={16} h={14} frame={p.trim} state={glassOf(worn)} muntins="vertical">
        {!worn && (
          <>
            <rect x="279" y="170" width="7" height="8" fill="#c79a68" />
            <rect x="286" y="172" width="7" height="6" fill="#d9b38a" />
          </>
        )}
      </Sash>
      <rect x="275" y="179" width="22" height="3" rx="1" fill={p.trimShade} />
      {worn ? (
        <>
          <path d="M262 168l3 6-4 3" stroke={GRAY_LIGHT} strokeWidth="1" fill="none" />
          <rect x="270" y="186" width="7.4" height="14" fill={GRAY} opacity="0.35" />
          <Boards x={278} y={164} w={16} h={14} />
          <MissingShingles x={276} y={150} w={16} h={5} angle={6} />
          <Overgrowth x={300} y={236} h={46} flip />
          <Grime streaks="M242 156v40M300 158v36M282 186v12" flecks={[[290, 190]]} />
        </>
      ) : (
        <WaterPipe d="M268 236v-24h-6v-22" valve={[268, 220]} />
      )}
    </g>
  );
}

/** The fieldstone plinth with its cellar window wells, and the slant cellar hatch by the wing. */
function Cellar({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <Fieldstone
        x={36}
        y={226}
        w={200}
        h={10}
        course={5}
        stone={p.stone}
        mortar={p.mortar}
        shade={p.stoneShade}
      />
      {[66, 168].map((x) => (
        <g key={x}>
          {!worn && glow && <GlowSpot cx={x + 10} cy={232} r={16} glow={glow} />}
          <rect x={x} y="227" width="20" height="8" rx="1" fill={p.trim} />
          <rect x={x + 2} y="228.4" width="16" height="6" fill={worn ? "#7d786e" : GLOW_SOFT} />
          {!worn && (
            <rect x={x + 2} y="231.4" width="16" height="3" fill={GLOW_DEEP} opacity="0.4" />
          )}
          <path
            d={`M${x + 6} 228.4v6M${x + 10} 228.4v6M${x + 14} 228.4v6`}
            stroke={worn ? GRAY : BROWN}
            strokeWidth="0.9"
            opacity="0.7"
          />
        </g>
      ))}
      <path d="M254 236L259 220H297L302 236Z" fill={p.hatchDark} />
      <path d="M256 235L260.4 221.6H277V235Z" fill={p.hatch} />
      <path d="M279 235V221.6H295.6L300 235Z" fill={p.hatch} />
      <path
        d="M258 231h18M259.4 226h17M280 231h18.6M280 226h17"
        stroke={p.hatchDark}
        strokeWidth="0.9"
        opacity="0.7"
      />
      <path
        d="M262 224.6h8M286 224.6h8"
        stroke={worn ? GRAY : BROWN}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="275" cy="229" r="1.2" fill={worn ? GRAY : BRASS} />
      <circle cx="281" cy="229" r="1.2" fill={worn ? GRAY : BRASS} />
      <Lantern x={250} y={204} lit={!worn} glow={glow} s={0.8} />
      {worn && (
        <>
          <path d="M283 222l5 13" stroke={BROWN} strokeWidth="1.4" opacity="0.4" />
          <path d="M262 233l6-5 4 4" stroke={GRAY_LIGHT} strokeWidth="1" fill="none" />
          <path d="M120 228l4 4-2 3" stroke={GRAY} strokeWidth="0.9" fill="none" />
        </>
      )}
    </g>
  );
}

/** The cedar-shingled upstairs loft with its stepped parapet. */
function Loft({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <path d="M36 140V70H100V62H172V70H236V140Z" fill={p.shingle} />
      <CedarShingles x={36} y={70} w={200} h={70} color={p.shingleLine} />
      <CedarShingles x={100} y={62} w={72} h={8} color={p.shingleLine} course={4} />
      <rect x="230" y="70" width="6" height="70" fill={BROWN} opacity="0.14" />
      <rect x="33" y="66" width="70" height="5" rx="1" fill={p.cornice} />
      <rect x="169" y="66" width="70" height="5" rx="1" fill={p.cornice} />
      <rect x="97" y="58" width="78" height="5" rx="1" fill={p.cornice} />
      <rect x="120" y="64" width="32" height="9" rx="1.4" fill={p.trim} />
      <text
        x="136"
        y="71"
        textAnchor="middle"
        fontSize="5.4"
        fontWeight="800"
        letterSpacing="0.8"
        fill={worn ? GRAY : CEDAR_DARK}
        fontFamily={SERIF}
      >
        1924
      </text>
      <rect x="33" y="84" width="206" height="4" rx="1" fill={p.cornice} />
      {[58, 122, 186].map((x, i) => (
        <g key={x}>
          {!worn && glow && <GlowSpot cx={x + 14} cy={114} r={26} glow={glow} />}
          <Sash
            x={x}
            y={96}
            w={28}
            h={32}
            frame={p.trim}
            state={worn ? "grime" : "lit"}
            muntins="horizontal"
          >
            {!worn && (
              <>
                <Pendant x={x + 14} y={96} len={4} lit />
                <path
                  d={`M${x} 96c4 6 4 12 2 16h-2z`}
                  fill={i === 1 ? POND_LIGHT : CORAL}
                  opacity="0.8"
                />
                <path
                  d={`M${x + 28} 96c-4 6-4 12-2 16h2z`}
                  fill={i === 1 ? POND_LIGHT : CORAL}
                  opacity="0.8"
                />
                {i === 0 && <rect x={x + 6} y={118} width="9" height="10" fill="#c79a68" />}
                {i === 2 && (
                  <rect x={x + 15} y={120} width="8" height="8" rx="1" fill={CEDAR_LIGHT} />
                )}
              </>
            )}
          </Sash>
          <rect x={x - 4} y="91" width="36" height="3.4" rx="1" fill={p.trim} />
          <rect x={x - 4} y="129.6" width="36" height="3.6" rx="1.2" fill={p.trimShade} />
        </g>
      ))}
      {worn ? (
        <>
          <Boards x={122} y={96} w={28} h={32} />
          <CrackedPane x={186} y={96} w={28} h={32} />
          <MissingShingles x={40} y={74} w={16} h={7} />
          <MissingShingles x={196} y={74} w={14} h={6} />
          <MissingShingles x={160} y={133} w={14} h={5} />
          <path d="M44 100h10v6H44z" fill={BROWN} opacity="0.28" />
          <path d="M100 58l6 0-2 5h-4zM214 66h8l-3 5h-5z" fill={BROWN} opacity="0.3" />
          <Grime
            streaks="M48 90v40M110 90v44M176 92v38M226 90v26"
            flecks={[
              [96, 112],
              [214, 120],
            ]}
          />
        </>
      ) : (
        <path d="M35 85.4h202M99 59.4h74" stroke="white" strokeWidth="1" opacity="0.55" />
      )}
    </g>
  );
}

function SignBand({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="36" y="140" width="200" height="18" fill={p.shingle} />
      <rect x="46" y="141.6" width="160" height="14.4" rx="2" fill={p.trim} />
      <rect x="48" y="143.2" width="156" height="11.2" rx="1.4" fill={p.sign} />
      <rect x="36" y="156" width="200" height="3" fill={p.chrome} />
      <path d="M36 158.4h200" stroke={p.chromeShade} strokeWidth="0.8" />
    </g>
  );
}

function SignLettering({ worn }: { worn?: boolean }) {
  return (
    <text
      x="126"
      y="152.2"
      textAnchor="middle"
      fontSize="8.4"
      fontWeight="800"
      letterSpacing="0.6"
      textLength="140"
      lengthAdjust="spacingAndGlyphs"
      fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
      opacity={worn ? 0.55 : 1}
      fontFamily={SERIF}
    >
      {worn ? "CEDAR H LLOW PHA M CY" : "CEDAR HOLLOW PHARMACY"}
    </text>
  );
}

/** A stone pier between storefront bays. */
function Pier({ x, w, p }: { x: number; w: number; p: Paint }) {
  return (
    <Fieldstone
      x={x}
      y={159}
      w={w}
      h={67}
      course={6}
      stone={p.stone}
      mortar={p.mortar}
      shade={p.stoneShade}
    />
  );
}

/** A tiled bulkhead under a plate-glass window, capped in chrome. */
function Bulkhead({ x, w, p }: { x: number; w: number; p: Paint }) {
  return (
    <g>
      <rect x={x} y="216" width={w} height="10" fill={p.tile} />
      <path
        d={Array.from({ length: Math.floor(w / 10) }, (_, i) => `M${x + 8 + i * 10} 216v10`).join(
          "",
        )}
        stroke={p.tileLine}
        strokeWidth="0.9"
      />
      <rect x={x - 1} y="214.6" width={w + 2} height="2.6" rx="1" fill={p.chrome} />
    </g>
  );
}

/** The soda fountain seen through the big plate glass: back bar, counter and chrome stools. */
function FountainInterior() {
  return (
    <g>
      <rect x="50" y="176" width="90" height="38" fill="#f3dfd2" />
      <rect x="54" y="179" width="82" height="12" rx="1" fill={POND_LIGHT} />
      <path d="M56 185h78" stroke={CHROME} strokeWidth="1" />
      {[60, 68, 76, 98, 106, 114, 122, 130].map((x, i) => (
        <path
          key={x}
          d={`M${x - 2} ${i % 2 ? 184.4 : 190.4}h4l-1 -3.6h-2z`}
          fill={i % 3 === 0 ? CORAL : CREAM_LIGHT}
          opacity="0.9"
        />
      ))}
      <path d="M58 181l6 9M112 181l5 8" stroke="white" strokeWidth="1" opacity="0.5" />
      <rect x="52" y="191" width="86" height="5" fill={CEDAR} />
      <Sink x={66} y={192} w={12} />
      <rect x="84" y="186" width="14" height="6" rx="1.4" fill={CHROME} />
      {[87, 91, 95].map((x) => (
        <path key={x} d={`M${x} 192v2.4h1.4`} stroke={CHROME} strokeWidth="1" fill="none" />
      ))}
      <rect x="50" y="199" width="90" height="2.4" rx="1" fill={CHROME} />
      <rect x="50" y="201.4" width="90" height="7" fill={CORAL} />
      <path d="M50 204.6h90" stroke={CREAM_LIGHT} strokeWidth="1.2" opacity="0.8" />
      <path d="M120 196c0-3 1-4 2.4-4h3c1.4 0 2.4 1 2.4 4l-1.6 3h-4.6z" fill={CREAM_LIGHT} />
      <path d="M122.4 192c0-2 1.4-3 3-3" stroke={MAPLE} strokeWidth="0.8" fill="none" />
      <circle cx="125.4" cy="190.4" r="1.2" fill={MAPLE} />
      <path d="M104 199v-4.6h5V199" fill={POND_LIGHT} stroke={CHROME} strokeWidth="0.6" />
      {[60, 76, 92, 108, 124].map((x) => (
        <g key={x}>
          <path d={`M${x} 208v6`} stroke={CHROME} strokeWidth="1.6" />
          <ellipse cx={x} cy={207} rx="5.4" ry="1.8" fill={MAPLE} />
          <rect x={x - 5.4} y="205.6" width="10.8" height="1.6" rx="0.8" fill={CHROME} />
          <ellipse cx={x} cy={214} rx="3.4" ry="0.9" fill={CHROME} />
        </g>
      ))}
    </g>
  );
}

function FountainWindow({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <Pier x={36} w={10} p={p} />
      <rect x="46" y="159" width="98" height="57" fill={p.frame} />
      <Sash x={50} y={176} w={90} h={38} frame={p.frame} state={glassOf(worn)} muntins="none">
        {!worn && <FountainInterior />}
      </Sash>
      <Bulkhead x={46} w={98} p={p} />
      {worn && <Boards x={56} y={178} w={34} h={34} />}
      {worn && <CrackedPane x={96} y={176} w={16} h={38} />}
      {worn && <Overgrowth x={40} y={236} h={56} />}
      {worn && (
        <g transform="rotate(-6 120 192)">
          <rect x="110" y="186" width="24" height="10" rx="1" fill={CREAM_SHADE} opacity="0.85" />
          <text
            x="122"
            y="192.6"
            textAnchor="middle"
            fontSize="3.8"
            fontWeight="800"
            fill={GRAY}
            fontFamily="inherit"
          >
            FOR RENT
          </text>
        </g>
      )}
    </g>
  );
}

function ShowGlobe({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <rect x={x - 2.4} y={y} width="4.8" height="8" fill={BRASS} />
      <path d={`M${x - 4} ${y + 8}h8v2h-8z`} fill={BRASS} />
      <path
        d={`M${x} ${y - 16}c-5 4-7 8-7 11a7 6 0 0 0 14 0c0-3-2-7-7-11z`}
        fill={color}
        opacity="0.92"
      />
      <rect x={x - 1.6} y={y - 19} width="3.2" height="4" rx="1" fill={BRASS_LIGHT} />
      <path
        d={`M${x - 3.6} ${y - 7}c0-2 1-4 2.4-5.4`}
        stroke="white"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
    </g>
  );
}

/** The pharmacy bay: apothecary shelves, show globes and the prescription window at the back. */
function PharmacyWindow({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <Pier x={144} w={6} p={p} />
      <rect x="150" y="159" width="58" height="57" fill={p.frame} />
      <Sash x={154} y={176} w={50} h={38} frame={p.frame} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="154" y="176" width="50" height="38" fill="#ece3d0" />
            <rect x="168" y="179" width="22" height="13" rx="1" fill={CEDAR} />
            <rect x="170" y="181" width="18" height="7" fill={POND_LIGHT} />
            <text
              x="179"
              y="187"
              textAnchor="middle"
              fontSize="5.6"
              fontWeight="800"
              fontStyle="italic"
              fill={CEDAR_DARK}
              fontFamily={SERIF}
            >
              Rx
            </text>
            <rect x="166" y="191" width="26" height="2" fill={CEDAR_DARK} />
            {[183, 196].map((y) => (
              <g key={y}>
                <rect x="154" y={y + 5} width="12" height="1.4" fill={CEDAR} />
                <rect x="192" y={y + 5} width="12" height="1.4" fill={CEDAR} />
                {[156, 160, 164, 194, 198, 202].map((bx, i) => (
                  <rect
                    key={bx}
                    x={bx - 1.4}
                    y={y}
                    width="2.8"
                    height="5"
                    rx="0.8"
                    fill={[POND, CREAM_LIGHT, CORAL, BRASS_LIGHT][(i + y) % 4]}
                  />
                ))}
              </g>
            ))}
            <ShowGlobe x={162} y={202} color={TURQUOISE} />
            <ShowGlobe x={196} y={202} color={CORAL} />
          </>
        )}
      </Sash>
      <Bulkhead x={150} w={58} p={p} />
    </g>
  );
}

/** The cut-back corner door under a curved chrome canopy and a round corner column. */
function CornerEntrance({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="208" y="159" width="28" height="67" fill={p.recess} />
      <path d="M208 159H236V166C226 166 216 168 208 172Z" fill={p.chrome} />
      <path
        d="M208 172C216 168 226 166 236 166"
        stroke={p.chromeShade}
        strokeWidth="1.2"
        fill="none"
      />
      <path d="M212 174h20v52h-20z" fill={p.chrome} />
      <rect x="214" y="176" width="7.4" height="48" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <rect x="222.6" y="176" width="7.4" height="48" fill={worn ? "#7d786e" : "#d3e8e3"} />
      {!worn && (
        <>
          <rect x="214" y="176" width="16" height="10" fill="#f3dfd2" opacity="0.7" />
          <path d="M215 196l5-10M224 198l5-10" stroke="white" strokeWidth="1" opacity="0.5" />
        </>
      )}
      <path
        d="M215 204h5.4M223.6 204h5.4"
        stroke={p.chromeShade}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="213" y="168" width="18" height="5" fill={worn ? "#7d786e" : "#e8f1ea"} />
      <rect x="232.6" y="158" width="5" height="68" rx="2.4" fill={p.chrome} />
      <path d="M233.6 160v64" stroke="white" strokeWidth="0.9" opacity={worn ? 0.2 : 0.7} />
      <path d="M208 226h30l2 10h-34z" fill={p.tile} />
      <path d="M210 230h28" stroke={p.tileLine} strokeWidth="0.8" />
      {worn && (
        <>
          <rect x="214" y="176" width="16" height="48" fill={GRAY} opacity="0.35" />
          <Boards x={213} y={180} w={18} h={40} />
        </>
      )}
    </g>
  );
}

function BladeSign({ lit, neon }: { lit: boolean; neon?: string }) {
  const face = lit ? "#24504c" : "#7d7b74";
  const edge = lit ? CHROME : GRAY;
  const tube = { tube: TURQUOISE, core: TURQUOISE_SOFT };
  return (
    <g>
      <path d="M236 76h-8M236 116h-8" stroke={lit ? MILLSTONE_DARK : GRAY} strokeWidth="2" />
      <rect x="224" y="50" width="26" height="74" rx="5" fill={edge} />
      <rect x="226.4" y="52.4" width="21.2" height="69.2" rx="3.6" fill={face} />
      {lit &&
        [56, 64, 72, 80, 88, 96, 104, 112, 118].map((y) => (
          <g key={y}>
            <circle cx="228.6" cy={y} r="0.9" fill={GLOW_SOFT} />
            <circle cx="245.4" cy={y} r="0.9" fill={GLOW_SOFT} />
          </g>
        ))}
      {"DRUGS".split("").map((ch, i) => (
        <NeonWord
          key={ch + i}
          x={237}
          y={65 + i * 12.6}
          text={ch}
          size={11}
          width={9}
          lit={lit}
          neon={neon}
          {...tube}
        />
      ))}
      <rect x="214" y="125" width="46" height="14" rx="7" fill={edge} />
      <rect x="216" y="127" width="42" height="10" rx="5" fill={face} />
      <NeonWord x={237} y={135.4} text="SODA" size={9} width={30} lit={lit} neon={neon} {...tube} />
      {lit && (
        <rect
          x="216"
          y="127"
          width="42"
          height="10"
          rx="5"
          fill="none"
          stroke={TURQUOISE_DEEP}
          strokeWidth="0.8"
          opacity="0.8"
        />
      )}
    </g>
  );
}

function Storefront({ p, worn, glow }: { p: Paint; worn?: boolean; glow: string }) {
  return (
    <g>
      <Wing p={p} worn={worn} />
      <Cellar p={p} worn={worn} glow={glow} />
      <Loft p={p} worn={worn} glow={glow} />
      <SignBand p={p} />
      <PharmacyWindow p={p} worn={worn} />
      <FountainWindow p={p} worn={worn} />
      <CornerEntrance p={p} worn={worn} />
    </g>
  );
}

const SIDEWALK = "M20 236H306L314 252H12Z";

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <path d={SIDEWALK} fill="#cfc6b6" />
      <path
        d="M60 238l6 6 8 2M200 240l-4 6 6 4M150 236l2 5M280 238l-3 7"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
      <g {...clutter}>
        <SignLettering worn />
        <g transform="rotate(2.6 48 160)">
          <StripedAwning x={48} y={160} w={154} h={14} stripes={14} a={POND} b={CREAM_LIGHT} worn />
        </g>
        <g transform="rotate(13 236 76)">
          <BladeSign lit={false} />
        </g>
        <g transform="rotate(16 98 246)">
          <Crate x={86} y={248} w={18} worn />
        </g>
        <g transform="translate(178 247) rotate(-70)">
          <path d="M0 -1.6v-9" stroke={GRAY} strokeWidth="1.6" />
          <ellipse cx="0" cy="-11" rx="5.4" ry="1.8" fill={GRAY_LIGHT} />
        </g>
        <Weeds
          spots={[
            [40, 238, 1.1],
            [54, 240, 0.8],
            [146, 238, 0.9],
            [212, 238, 0.8],
            [244, 238, 1.1],
            [258, 240, 0.8],
            [306, 238, 1.1],
            [18, 240, 1],
            [196, 249, 0.6],
          ]}
        />
        <path d="M120 246c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <path d="M262 248l8-2 3 3-9 2z" fill={GRAY_LIGHT} />
      </g>
    </g>
  );
}

function PennyScale({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="7" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 6} ${y}h12l-1-3h-10z`} fill={CHROME} />
      <rect x={x - 2.6} y={y - 18} width="5.2" height="15" fill={CORAL_DARK} />
      <rect x={x - 6} y={y - 30} width="12" height="13" rx="6" fill={CORAL} />
      <circle cx={x} cy={y - 24} r="4.2" fill={CREAM_LIGHT} />
      <path d={`M${x} ${y - 24}l2.4-2`} stroke={BROWN} strokeWidth="0.7" strokeLinecap="round" />
      <path
        d={`M${x - 3} ${y - 26}a3.4 3.4 0 0 1 2-1.6`}
        stroke={MAPLE}
        strokeWidth="0.5"
        fill="none"
      />
      <rect x={x - 2} y={y - 15} width="4" height="1.4" rx="0.6" fill={BRASS} />
      <text
        x={x}
        y={y - 7}
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="800"
        fill={CREAM_LIGHT}
        fontFamily="inherit"
      >
        1¢
      </text>
    </g>
  );
}

function SandwichBoard({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="9" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 7} ${y}l2-18h10l2 18`} stroke={CEDAR_DARK} strokeWidth="1.4" fill="none" />
      <rect x={x - 7} y={y - 19} width="14" height="13" rx="1" fill={CEDAR_DARK} />
      <rect x={x - 6} y={y - 18} width="12" height="11" rx="0.8" fill="#2f4a44" />
      {(
        [
          ["MALTS", -14.2, CREAM_LIGHT],
          ["15¢", -11, GOLD],
          ["SUNDAES", -8, CREAM_LIGHT],
        ] as const
      ).map(([word, dy, color]) => (
        <text
          key={word}
          x={x}
          y={y + dy}
          textAnchor="middle"
          fontSize="2.6"
          fontWeight="800"
          fill={color}
          fontFamily="inherit"
        >
          {word}
        </text>
      ))}
    </g>
  );
}

function FreshStreet({ neon, glow }: { neon: string; glow: string }) {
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
      <path d="M38 157h196" stroke="white" strokeWidth="0.9" opacity="0.8" />
      <rect x="50" y="176" width="90" height="38" fill={GLOW} opacity="0.12" />
      <rect x="154" y="176" width="50" height="38" fill={GLOW} opacity="0.1" />
      <GlowSpot cx={72} cy={186} r={20} glow={glow} />
      <GlowSpot cx={116} cy={186} r={20} glow={glow} />
      <GlowSpot cx={179} cy={184} r={18} glow={glow} />
      <path
        d="M45 215h100M149 215h60M209 160.4c9 0 18-0.4 26-0.4M235.2 160v64M213 175v50"
        stroke="white"
        strokeWidth="0.8"
        strokeLinecap="round"
        opacity="0.85"
      />
      <StripedAwning x={48} y={160} w={154} h={14} stripes={14} a={POND} b={CREAM_LIGHT} />
      <BladeSign lit neon={neon} />
      <GlowSpot cx={237} cy={96} r={30} glow={glow} />
      <AlarmBell x={288} y={194} s={0.8} />
      <SandwichBoard x={30} y={250} />
      <PennyScale x={196} y={250} />
      <g>
        <ellipse cx="148" cy="250.6" rx="9" ry="2" fill={SHADOW} />
        <path d="M140 250h16l-2-8h-12z" fill={CEDAR} />
        <rect x="139" y="240.6" width="18" height="2.6" rx="1" fill={CEDAR_LIGHT} />
        <circle cx="143" cy="238.6" r="2.6" fill={MAPLE} />
        <circle cx="148" cy="237.4" r="2.8" fill={CORAL} />
        <circle cx="153" cy="238.6" r="2.6" fill={MAPLE} />
      </g>
      <Shrub x={64} y={246} r={7} flowers={[CORAL, GOLD]} />
      <CedarTree x={300} y={250} scale={0.62} />
      <CedarTree x={14} y={250} scale={0.5} />
    </g>
  );
}

/**
 * Building 6, the first of Cedar Hollow: a 1924 Ozark corner drugstore and soda fountain with a
 * cedar-shingled loft over fieldstone piers, a curved chrome corner door, a pharmacy bay and a
 * stone stockroom wing with a cellar hatch. Restored, a turquoise neon DRUGS / SODA blade sign
 * lights over bright chrome and glowing fountain windows.
 */
export function CornerDrugstore({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay } = ids;

  return (
    <BuildingSvg name="Corner Drugstore & Soda Fountain" ids={ids} svg={svg}>
      <Storefront p={WORN} worn glow={glow} />

      <g {...overlay(4)}>
        <Wing p={FRESH} />
      </g>
      <g {...overlay(2)}>
        <Cellar p={FRESH} glow={glow} />
      </g>
      <g {...overlay(1)}>
        <Loft p={FRESH} glow={glow} />
      </g>
      <g {...overlay(6)}>
        <PharmacyWindow p={FRESH} />
        <WallSpeaker x={196} y={185} r={3.4} />
        <SoundWaves x={200} y={185} s={0.6} />
      </g>
      <g {...overlay(3)}>
        <FountainWindow p={FRESH} />
      </g>
      <g {...overlay(5)}>
        <Intercom x={130} y={186} s={0.56} />
        <SoundWaves x={133} y={184} s={0.5} />
      </g>
      <g {...overlay(7)}>
        <CornerEntrance p={FRESH} />
        <SmokeAlarm x={222} y={168.6} r={2.8} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet neon={neon} glow={glow} />
      </g>
    </BuildingSvg>
  );
}
