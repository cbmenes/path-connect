import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  BRASS,
  BROWN,
  CORAL,
  CREAM,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  MAPLE,
  MAPLE_DARK,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  WATER,
  AQUA,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  BuildingSvg,
  Crate,
  GlowSpot,
  Grime,
  Intercom,
  NeonWord,
  Pendant,
  PottedMums,
  Pumpkin,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SpeakerHorn,
  StripedAwning,
  WaterPipe,
  Weeds,
  type GlassState,
} from "./parts";

const FRESH = {
  brick: "#b5563f",
  brickShade: "#a14b37",
  mortar: "#ecd3bb",
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  cornice: CREAM,
  frame: SAGE_DARK,
  frameLight: SAGE,
  stone: "#d9c7a8",
  stoneShade: "#c4ae8a",
  tile: CREAM,
  tileLine: "#d8c6a8",
  dock: WOOD,
  dockDark: WOOD_DARK,
  door: SAGE_DARK,
  dockDoor: "#d8cdb6",
  dockDoorLine: "#bfb39a",
  sign: CREAM_LIGHT,
  signEdge: MAPLE,
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

function BackRoom({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="232" y="150" width="70" height="86" fill={p.brickShade} />
      <BrickCourses x={232} y={150} w={70} h={78} color={p.mortar} />
      <rect x="296" y="150" width="6" height="86" fill={BROWN} opacity="0.14" />
      <rect x="229" y="145" width="76" height="6" rx="1.4" fill={p.cornice} />
      <path d="M231 146.6h72" stroke="white" strokeWidth="1" opacity="0.5" />
      <rect x="232" y="228" width="70" height="8" fill={p.stone} />
      <Sash x={240} y={170} w={20} h={22} frame={p.trim} state={glassOf(worn)} muntins="vertical">
        {!worn && (
          <>
            <rect x="240" y="184" width="20" height="8" fill={CREAM_SHADE} />
            <Sink x={250} y={186} w={12} />
            <rect x="242" y="174" width="5" height="6" rx="1" fill={CORAL} opacity="0.7" />
          </>
        )}
      </Sash>
      <rect x="237" y="193" width="26" height="4" rx="1.4" fill={p.trim} />
      {worn && (
        <>
          <Boards x={240} y={170} w={20} h={22} />
          <Grime streaks="M238 152v30M290 152v24M264 200v24" flecks={[[250, 206]]} />
        </>
      )}
    </g>
  );
}

function LoadingDock({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="266" y="178" width="32" height="50" rx="1" fill={p.trim} />
      <rect x="269" y="181" width="26" height="47" fill={p.dockDoor} />
      <path
        d="M269 189h26M269 197h26M269 205h26M269 213h26M269 221h26"
        stroke={p.dockDoorLine}
        strokeWidth="1.4"
      />
      <rect x="279" y="222" width="6" height="3" rx="1" fill={worn ? GRAY : BRASS} />
      <rect x="260" y="228" width="44" height="8" rx="1" fill={p.dock} />
      <rect x="260" y="233" width="44" height="3" fill={p.dockDark} />
      <path d="M264 229.6h36" stroke={CREAM_LIGHT} strokeWidth="0.9" opacity="0.4" />
      <rect x="262" y="226" width="4" height="8" rx="1" fill={BROWN} opacity="0.8" />
      <rect x="298" y="226" width="4" height="8" rx="1" fill={BROWN} opacity="0.8" />
      <path d="M264 176h36l-3-6h-30z" fill={p.frame} />
      <path d="M264 176h36" stroke={BROWN} strokeWidth="1" opacity="0.3" />
      {worn && (
        <>
          <path d="M276 196c4 1 7 4 6 8-4-1-6-4-6-8z" fill={BROWN} opacity="0.35" />
          <path d="M269 210l26 4" stroke={GRAY} strokeWidth="2" opacity="0.4" />
          <path d="M286 228h10v3h-10z" fill={BROWN} opacity="0.4" />
        </>
      )}
    </g>
  );
}

function Plinth({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <rect x="40" y="224" width="192" height="12" fill={p.stone} />
      <path d="M40 225.6h192" stroke={p.stoneShade} strokeWidth="1.4" />
      {[64, 184].map((x) => (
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
      {worn && (
        <>
          <rect
            x="62"
            y="228"
            width="24"
            height="3"
            rx="0.8"
            fill="#a99c86"
            transform="rotate(-6 74 229)"
          />
          <path d="M120 226l4 4-2 3" stroke={GRAY} strokeWidth="0.9" fill="none" />
        </>
      )}
    </g>
  );
}

function UpperFloor({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="40" y="92" width="192" height="48" fill={p.brick} />
      <BrickCourses x={40} y={92} w={192} h={48} color={p.mortar} />
      <rect x="226" y="92" width="6" height="48" fill={BROWN} opacity="0.12" />
      {[62, 123, 184].map((x, i) => (
        <g key={x}>
          <Sash
            x={x}
            y={100}
            w={26}
            h={30}
            frame={p.trim}
            state={glassOf(worn)}
            muntins="horizontal"
          >
            {!worn && (
              <>
                <rect x={x + 2} y={120} width="10" height="10" fill="#c79a68" />
                <rect x={x + 4} y={113} width="8" height="7" fill="#d9b38a" />
                <path d={`M${x + 2} 125h10M${x + 8} 113v7`} stroke="#a37848" strokeWidth="0.8" />
                {i !== 1 && <rect x={x + 15} y={121} width="9" height="9" fill="#d9b38a" />}
              </>
            )}
          </Sash>
          <rect x={x - 4} y="96" width="34" height="3" rx="1" fill={p.trim} />
          <rect x={x - 4} y="131.4" width="34" height="3.6" rx="1.2" fill={p.trimShade} />
        </g>
      ))}
      {worn && (
        <>
          <Boards x={123} y={100} w={26} h={30} />
          <Grime
            streaks="M56 98v30M114 136v4M172 100v34M222 98v26"
            flecks={[
              [98, 110],
              [210, 118],
            ]}
          />
        </>
      )}
    </g>
  );
}

function Attic({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <path d="M40 92V66H96V54H176V66H232V92Z" fill={p.brick} />
      <BrickCourses x={40} y={66} w={192} h={20} color={p.mortar} />
      <BrickCourses x={96} y={54} w={80} h={12} color={p.mortar} />
      <rect x="226" y="66" width="6" height="26" fill={BROWN} opacity="0.12" />
      {[66, 125, 184].map((x) => (
        <g key={x}>
          {!worn && glow && <GlowSpot cx={x + 11} cy={81} r={18} glow={glow} />}
          <rect x={x - 2} y="74" width="26" height="12" rx="1" fill={p.trim} />
          <rect x={x} y="76" width="22" height="8" fill={worn ? "#7d786e" : GLOW_SOFT} />
          {!worn && (
            <>
              <rect x={x} y="81" width="22" height="3" fill={GLOW_DEEP} opacity="0.4" />
              <Pendant x={x + 11} y={76} len={1.4} lit />
            </>
          )}
          <path d={`M${x + 7.3} 76v8M${x + 14.6} 76v8`} stroke={p.trim} strokeWidth="1.4" />
        </g>
      ))}
      <rect x="36" y="86" width="200" height="6" rx="1" fill={p.cornice} />
      <path
        d={Array.from({ length: 33 }, (_, i) => `M${39 + i * 6} 92v2.4`).join("")}
        stroke={p.cornice}
        strokeWidth="3"
      />
      <path d="M38 87.6h196" stroke="white" strokeWidth="1" opacity="0.55" />
      <rect x="36" y="62" width="62" height="5" rx="1" fill={p.cornice} />
      <rect x="174" y="62" width="62" height="5" rx="1" fill={p.cornice} />
      <rect x="92" y="50" width="88" height="5" rx="1" fill={p.cornice} />
      <rect x="120" y="57" width="32" height="8" rx="1" fill={p.trimShade} />
      <text
        x="136"
        y="63.2"
        textAnchor="middle"
        fontSize="5"
        fontWeight="800"
        letterSpacing="0.6"
        fill={worn ? GRAY : MAPLE_DARK}
        fontFamily="Fraunces, Georgia, serif"
      >
        EST. 1948
      </text>
      {worn ? (
        <>
          <path d="M98 50l6 0-2 5h-4zM200 62h8l-3 5h-5z" fill={BROWN} opacity="0.3" />
          <path d="M160 58l3-3 4 2" stroke={GRAY} strokeWidth="1" fill="none" />
          <Grime streaks="M50 68v18M204 70v14" />
        </>
      ) : (
        <path d="M94 51.4h84" stroke="white" strokeWidth="1" opacity="0.55" />
      )}
    </g>
  );
}

function SignBand({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="40" y="140" width="192" height="18" fill={p.brick} />
      <rect x="56" y="141.6" width="160" height="15" rx="2" fill={p.signEdge} />
      <rect x="58" y="143.4" width="156" height="11.4" rx="1.4" fill={p.sign} />
    </g>
  );
}

function DisplayLeft({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="40" y="158" width="86" height="66" fill={p.brick} />
      <BrickCourses x={40} y={158} w={14} h={66} color={p.mortar} />
      <rect x="48" y="176" width="76" height="44" rx="1" fill={p.frame} />
      <Sash x={52} y={180} w={68} h={34} frame={p.frame} state={glassOf(worn)} muntins="none">
        {!worn && <Produce />}
      </Sash>
      <rect x="48" y="216" width="76" height="8" fill={p.tile} />
      <path
        d="M56 216v8M68 216v8M80 216v8M92 216v8M104 216v8M116 216v8"
        stroke={p.tileLine}
        strokeWidth="0.9"
      />
      {worn && <WhitewashX x={52} y={180} w={68} h={34} />}
    </g>
  );
}

function Produce() {
  const rows: [number, string[]][] = [
    [205, [MAPLE, MAPLE, PUMPKIN, PUMPKIN, GOLD, GOLD, SAGE, SAGE, MAPLE, PUMPKIN]],
    [197, [SAGE, SAGE, MAPLE, MAPLE, GOLD, PUMPKIN, PUMPKIN, MAPLE]],
  ];
  return (
    <g>
      <rect x="52" y="208" width="68" height="6" fill={WOOD} />
      <rect x="56" y="200" width="60" height="4" fill={WOOD_DARK} />
      {rows.map(([y, colors], r) =>
        colors.map((color, i) => (
          <circle
            key={`${r}-${i}`}
            cx={57 + r * 4 + i * (r ? 7.6 : 6.6)}
            cy={y}
            r="3.1"
            fill={color}
          />
        )),
      )}
      <rect x="64" y="186" width="20" height="6" rx="1" fill={CREAM_LIGHT} />
      <text
        x="74"
        y="190.6"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        fill={MAPLE}
        fontFamily="inherit"
      >
        5¢ lb
      </text>
    </g>
  );
}

function WhitewashX({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <path
      d={`M${x + 4} ${y + 4}l${w - 8} ${h - 8}M${x + w - 4} ${y + 4}l-${w - 8} ${h - 8}`}
      stroke={GRAY_LIGHT}
      strokeWidth="3"
      strokeLinecap="round"
      opacity="0.6"
    />
  );
}

function DisplayRight({ p, worn }: { p: Paint; worn?: boolean }) {
  const cans = [MAPLE, GOLD, SAGE, CORAL, PUMPKIN, CREAM_LIGHT];
  return (
    <g>
      <rect x="126" y="158" width="106" height="66" fill={p.brick} />
      <BrickCourses x={218} y={158} w={14} h={66} color={p.mortar} />
      <rect x="226" y="158" width="6" height="66" fill={BROWN} opacity="0.12" />
      <rect x="128" y="166" width="26" height="58" rx="1" fill={p.trim} />
      <rect x="131" y="169" width="20" height="55" fill={p.door} />
      <rect x="134" y="176" width="14" height="24" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <rect x="133" y="206" width="16" height="2.4" rx="1" fill={worn ? GRAY : BRASS} />
      {worn ? (
        <g transform="rotate(-12 141 188)">
          <path d="M136 182l5-5 5 5" stroke={GRAY} strokeWidth="0.6" fill="none" />
          <rect x="134" y="182" width="14" height="7" rx="1" fill={GRAY_LIGHT} />
          <text
            x="141"
            y="187.4"
            textAnchor="middle"
            fontSize="3.6"
            fontWeight="800"
            fill={GRAY}
            fontFamily="inherit"
          >
            CLOSED
          </text>
        </g>
      ) : (
        <>
          <path d="M136 182l5-5 5 5" stroke={BROWN} strokeWidth="0.6" fill="none" />
          <rect x="134" y="182" width="14" height="7" rx="1" fill={CREAM_LIGHT} />
          <text
            x="141"
            y="187.4"
            textAnchor="middle"
            fontSize="3.6"
            fontWeight="800"
            fill={SAGE_DARK}
            fontFamily="inherit"
          >
            OPEN
          </text>
          <path
            d="M136 198l8-14"
            stroke="white"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.45"
          />
        </>
      )}
      <rect x="156" y="176" width="62" height="44" rx="1" fill={p.frame} />
      <Sash x={160} y={180} w={54} h={34} frame={p.frame} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            {[190, 201, 212].map((y) => (
              <g key={y}>
                <rect x="162" y={y} width="50" height="1.8" fill={WOOD} />
                {Array.from({ length: 9 }, (_, i) => (
                  <rect
                    key={i}
                    x={163 + i * 5.4}
                    y={y - 6}
                    width="4"
                    height="6"
                    rx="0.8"
                    fill={cans[(i + y) % cans.length]}
                  />
                ))}
              </g>
            ))}
          </>
        )}
      </Sash>
      <rect x="156" y="216" width="62" height="8" fill={p.tile} />
      <path
        d="M164 216v8M176 216v8M188 216v8M200 216v8M212 216v8"
        stroke={p.tileLine}
        strokeWidth="0.9"
      />
      {worn && (
        <>
          <WhitewashX x={160} y={180} w={54} h={34} />
          <Grime streaks="M222 162v56" />
        </>
      )}
    </g>
  );
}

function Storefront({ p, worn, glow }: { p: Paint; worn?: boolean; glow: string }) {
  return (
    <g>
      <BackRoom p={p} worn={worn} />
      <LoadingDock p={p} worn={worn} />
      <Plinth p={p} worn={worn} />
      <UpperFloor p={p} worn={worn} />
      <Attic p={p} worn={worn} glow={glow} />
      <SignBand p={p} />
      <DisplayLeft p={p} worn={worn} />
      <DisplayRight p={p} worn={worn} />
    </g>
  );
}

const SIDEWALK = "M22 236H302L310 252H14Z";

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <path d={SIDEWALK} fill="#cfc6b6" />
      <path
        d="M60 238l6 6 8 2M200 240l-4 6 6 4M150 236l2 5"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
      <g {...clutter}>
        <text
          x="138.5"
          y="153"
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          letterSpacing="5"
          fill={GRAY}
          opacity="0.55"
          fontFamily="Fraunces, Georgia, serif"
        >
          GR<tspan opacity="0">O</tspan>CER<tspan opacity="0">Y</tspan>
        </text>
        <StripedAwning x={46} y={160} w={180} h={14} stripes={16} a={MAPLE} b={CREAM_LIGHT} worn />
        <Crate x={60} y={248} w={20} worn />
        <g transform="rotate(14 98 246)">
          <Crate x={86} y={248} w={18} worn />
        </g>
        <Weeds
          spots={[
            [42, 238, 0.8],
            [124, 238, 0.7],
            [232, 238, 0.9],
            [256, 238, 0.7],
            [306, 238, 0.8],
            [20, 240, 0.7],
          ]}
        />
        <path d="M240 246c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <path d="M200 248l8-2 3 3-9 2z" fill={GRAY_LIGHT} />
      </g>
    </g>
  );
}

function FreshStreet({ neon, glow }: { neon: string; glow: string }) {
  return (
    <g>
      <path d={SIDEWALK} fill={CREAM_SHADE} />
      <path d="M22 236H302" stroke={CREAM_LIGHT} strokeWidth="1.4" />
      <path d="M80 236l-3 16M150 236v16M220 236l3 16" stroke="#d9c9ad" strokeWidth="1" />
      <SignBand p={FRESH} />
      <rect
        x="57"
        y="142.4"
        width="158"
        height="13.4"
        rx="2"
        fill="none"
        stroke={CREAM_LIGHT}
        strokeWidth="0.9"
      />
      <rect
        x="57"
        y="142.4"
        width="158"
        height="13.4"
        rx="2"
        fill="none"
        stroke={GLOW_SOFT}
        strokeWidth="2.4"
        filter={`url(#${neon})`}
      />
      <rect x="58" y="143.4" width="156" height="11.4" rx="1.4" fill={MAPLE_DARK} opacity="0.92" />
      <NeonWord x={136} y={153} text="GROCERY" size={12} spacing={5} lit neon={neon} />
      <StripedAwning x={46} y={160} w={180} h={14} stripes={16} a={MAPLE} b={CREAM_LIGHT} />
      <GlowSpot cx={86} cy={198} r={34} glow={glow} />
      <GlowSpot cx={187} cy={198} r={30} glow={glow} />
      <AlarmBell x={225} y={196} s={0.82} />
      <Crate x={54} y={250} w={22} fruit={[MAPLE, MAPLE, MAPLE, PUMPKIN, MAPLE, MAPLE]} />
      <Crate x={80} y={250} w={22} fruit={[PUMPKIN, PUMPKIN, GOLD, PUMPKIN, PUMPKIN, GOLD]} />
      <Crate x={106} y={250} w={18} fruit={[SAGE, SAGE_LIGHT, SAGE]} />
      <Pumpkin x={180} y={247} r={4.6} />
      <Pumpkin x={192} y={248.6} r={3.4} />
      <PottedMums x={160} y={250} />
      <Shrub x={24} y={240} r={9} flowers={[GOLD, MAPLE]} />
      <Shrub x={308} y={242} r={8} flowers={[MAPLE, GOLD]} />
      <g>
        <ellipse cx="216" cy="251" rx="8" ry="1.8" fill="rgb(92 58 36 / 0.16)" />
        <path d="M209 251l2-14h10l2 14" stroke={WOOD_DARK} strokeWidth="1.4" fill="none" />
        <rect x="208" y="236" width="16" height="10" rx="1" fill={BROWN} />
        <text
          x="216"
          y="241"
          textAnchor="middle"
          fontSize="3.2"
          fontWeight="800"
          fill={CREAM_LIGHT}
          fontFamily="inherit"
        >
          APPLES
        </text>
        <text
          x="216"
          y="244.6"
          textAnchor="middle"
          fontSize="3.2"
          fontWeight="800"
          fill={GOLD}
          fontFamily="inherit"
        >
          3 lb 25¢
        </text>
      </g>
    </g>
  );
}

/**
 * Building 3 of Maple Falls: a red-brick 1950s corner grocery with a cream cornice, an attic
 * stockroom, a back room and a loading dock. Restored, a pink-and-cream neon GROCERY sign lights
 * over a fresh striped awning, with produce crates out front.
 */
export function CornerGrocery({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay } = ids;

  return (
    <BuildingSvg name="Corner Grocery" ids={ids} svg={svg}>
      <Storefront p={WORN} worn glow={glow} />

      <g {...overlay(4)}>
        <BackRoom p={FRESH} />
        <WaterPipe d="M258 236v-10h-6v-30" valve={[258, 230]} />
      </g>
      <g {...overlay(5)}>
        <LoadingDock p={FRESH} />
        <SpeakerHorn x={262} y={164} dir={1} s={0.9} />
      </g>
      <g {...overlay(2)}>
        <Plinth p={FRESH} glow={glow} />
      </g>
      <g {...overlay(6)}>
        <UpperFloor p={FRESH} />
        <Intercom x={136} y={112} s={0.7} />
      </g>
      <g {...overlay(1)}>
        <Attic p={FRESH} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <DisplayLeft p={FRESH} />
        <path d="M54 186h64" stroke={WATER} strokeWidth="1.4" />
        {[60, 72, 84, 96, 108].map((x) => (
          <g key={x}>
            <rect x={x - 1} y="185.4" width="2" height="2.4" rx="0.6" fill={WATER} />
            <path
              d={`M${x} 189l-3 6M${x} 189v7M${x} 189l3 6`}
              stroke={AQUA}
              strokeWidth="0.7"
              opacity="0.8"
            />
          </g>
        ))}
      </g>
      <g {...overlay(7)}>
        <DisplayRight p={FRESH} />
        <SmokeAlarm x={187} y={180.4} r={3.4} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet neon={neon} glow={glow} />
      </g>
    </BuildingSvg>
  );
}
