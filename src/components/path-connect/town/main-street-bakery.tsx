import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  BRASS,
  BROWN,
  CORAL,
  CORAL_DARK,
  CORAL_LIGHT,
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
  NEON_PINK,
  NEON_PINK_SOFT,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  WATER,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  Boards,
  BrickCourses,
  BuildingSvg,
  GlowSpot,
  GooseneckLight,
  Grime,
  HeatDetector,
  Intercom,
  Lantern,
  Pendant,
  PottedMums,
  Pumpkin,
  Sash,
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  StripedAwning,
  WaterPipe,
  Weeds,
  WindowBox,
  type GlassState,
} from "./parts";

const FRESH = {
  brick: "#c8775a",
  brickShade: "#b46a4f",
  mortar: "#efd6c0",
  stucco: CREAM,
  stuccoShade: CREAM_SHADE,
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  accent: CORAL,
  accentDark: CORAL_DARK,
  frame: CORAL_DARK,
  door: SAGE,
  doorDark: SAGE_DARK,
  stone: "#d9c7a8",
  stoneShade: "#c4ae8a",
  tile: CREAM,
  tileLine: "#d8c6a8",
  deck: WOOD,
  deckDark: WOOD_DARK,
  roof: "#7d6a58",
  roofDark: "#65554a",
  metal: "#a9a398",
  metalDark: "#86807a",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

function Workshop({
  p,
  worn,
  glow,
  oldDoor,
}: {
  p: Paint;
  worn?: boolean;
  glow?: string;
  oldDoor?: boolean;
}) {
  return (
    <g>
      <rect x="292" y="128" width="7" height="44" fill={p.metal} />
      <rect x="296" y="128" width="3" height="44" fill={p.metalDark} opacity="0.6" />
      <path d="M289 128h13l-2-5h-9z" fill={p.metalDark} />
      {!worn && (
        <path
          d="M295 120c-4-4 4-6 0-10s4-6 0-10"
          stroke={CREAM_LIGHT}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          opacity="0.75"
        />
      )}
      <rect x="236" y="152" width="54" height="20" fill={p.brickShade} />
      {[240, 253, 266, 279].map((x) => (
        <g key={x}>
          {!worn && glow && <GlowSpot cx={x + 4.5} cy={161} r={10} glow={glow} />}
          <rect x={x - 1} y="155" width="11" height="12" rx="0.8" fill={p.trim} />
          <rect x={x} y="156.4" width="9" height="9.4" fill={worn ? "#7d786e" : GLOW_SOFT} />
          {!worn && <rect x={x} y="161" width="9" height="4.8" fill={GLOW_DEEP} opacity="0.4" />}
          <path d={`M${x + 4.5} 156.4v9.4`} stroke={p.trim} strokeWidth="1" />
        </g>
      ))}
      <path d="M232 154h62l-2-5h-58z" fill={p.roof} />
      <rect x="216" y="172" width="88" height="64" fill={p.brickShade} />
      <BrickCourses x={216} y={172} w={88} h={56} color={p.mortar} />
      <rect x="298" y="172" width="6" height="64" fill={BROWN} opacity="0.14" />
      <path d="M212 175h96l-3-5H215z" fill={p.roof} />
      <rect x="212" y="174" width="96" height="3" fill={p.roofDark} />
      <rect x="216" y="228" width="88" height="8" fill={p.stone} />
      <Sash
        x={226}
        y={188}
        w={34}
        h={26}
        frame={p.trim}
        state={worn ? "grime" : "lit"}
        muntins="grid"
      >
        {!worn && (
          <>
            <rect x="232" y="198" width="22" height="16" rx="1" fill={p.metal} />
            <rect x="235" y="201" width="16" height="8" rx="1" fill={PUMPKIN} opacity="0.85" />
            <rect x="235" y="201" width="16" height="3" fill={GLOW_DEEP} opacity="0.7" />
            <rect x="241" y="211" width="4" height="1.6" rx="0.6" fill={p.metalDark} />
            <Pendant x={243} y={188} len={2} lit />
          </>
        )}
      </Sash>
      <rect x="222" y="215" width="42" height="4" rx="1.6" fill={p.trim} />
      {oldDoor ? <DeliveryDoor p={WORN} worn /> : <DeliveryDoor p={p} worn={worn} />}
      {worn ? (
        <>
          <Boards x={226} y={188} w={34} h={26} />
          <path d="M260 150l6-1v4l-6 1z" fill={BROWN} opacity="0.35" />
          <Grime streaks="M222 180v40M266 180v20" flecks={[[250, 222]]} />
        </>
      ) : (
        <GooseneckLight x={232} y={181} lit glow={glow} color={SAGE_DARK} />
      )}
    </g>
  );
}

function DeliveryDoor({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="270" y="190" width="28" height="46" rx="1" fill={p.trim} />
      <rect x="273" y="193" width="22" height="43" fill={p.accent} />
      <path
        d="M273 193l22 21M295 193l-22 21"
        stroke={p.accentDark}
        strokeWidth="1.6"
        opacity="0.7"
      />
      <rect x="273" y="214" width="22" height="2" fill={p.accentDark} opacity="0.7" />
      <rect x="276" y="220" width="16" height="12" rx="1" fill={p.accentDark} opacity="0.35" />
      <circle cx="292" cy="217" r="1.3" fill={worn ? GRAY : BRASS} />
      <text
        x="284"
        y="229"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        fontFamily="inherit"
      >
        DELIVERIES
      </text>
      {worn && (
        <path d="M276 196l4 6-3 4 4 6" stroke={BROWN} strokeWidth="0.9" fill="none" opacity="0.4" />
      )}
    </g>
  );
}

function BackPorch({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <rect x="22" y="160" width="62" height="76" fill={p.brickShade} />
      <BrickCourses x={22} y={160} w={62} h={68} color={p.mortar} />
      <rect x="22" y="160" width="62" height="76" fill={BROWN} opacity="0.12" />
      <rect x="50" y="186" width="22" height="42" rx="1" fill={p.trim} />
      <rect x="53" y="189" width="16" height="39" fill={p.door} />
      <rect x="55" y="192" width="12" height="16" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      <circle cx="66" cy="212" r="1.2" fill={worn ? GRAY : BRASS} />
      <Lantern x={44} y={188} lit={!worn} glow={glow} s={0.8} />
      {!worn && <Pendant x={34} y={168} len={10} lit />}
      <rect x="18" y="228" width="70" height="8" rx="1" fill={p.deck} />
      <rect x="18" y="233" width="70" height="3" fill={p.deckDark} />
      {!worn && (
        <>
          <path d="M26 228c0-8 2-12 6-12s6 4 6 12z" fill={CREAM_SHADE} />
          <path d="M26 222h12" stroke={MAPLE} strokeWidth="1" />
          <path d="M37 228c0-6 2-9 5-9s5 3 5 9z" fill={CREAM} />
          <text
            x="32"
            y="225.6"
            textAnchor="middle"
            fontSize="2.6"
            fontWeight="800"
            fill={MAPLE_DARK}
            fontFamily="inherit"
          >
            FLOUR
          </text>
        </>
      )}
      {[20, 80].map((x) => (
        <g key={x}>
          <rect x={x} y="168" width="4.4" height="60" fill={p.trim} />
          <rect x={x + 3} y="168" width="1.4" height="60" fill={p.trimShade} />
        </g>
      ))}
      <rect x="20" y="210" width="30" height="2.6" rx="1" fill={p.trim} />
      <path
        d="M24 212.6v15M30 212.6v15M36 212.6v15M42 212.6v15"
        stroke={p.trimShade}
        strokeWidth="1.6"
      />
      <path d="M12 172L86 152V160L12 180Z" fill={p.roof} />
      <path d="M12 180L86 160V163.4L12 183.4Z" fill={p.roofDark} />
      <path
        d="M16 174L84 155.6"
        stroke={CREAM_LIGHT}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.4"
      />
      {worn && (
        <>
          <path d="M40 164l10-3v3l-10 3z" fill={BROWN} opacity="0.35" />
          <rect
            x="26"
            y="210"
            width="22"
            height="2.6"
            rx="1"
            fill={p.trim}
            transform="rotate(12 26 210)"
          />
          <Grime streaks="M30 186v18M76 190v30" />
        </>
      )}
    </g>
  );
}

function UpperLeft({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="84" y="96" width="66" height="54" fill={p.brick} />
      <BrickCourses x={84} y={96} w={66} h={54} color={p.mortar} />
      <Sash x={98} y={108} w={36} h={28} frame={p.trim} state={glassOf(worn)} muntins="vertical">
        {!worn && (
          <>
            <path d="M98 108h36v4c-3 2-6 2-9 0s-6-2-9 0-6 2-9 0-6-2-9 0z" fill={CORAL} />
            <rect x="98" y="129" width="36" height="7" fill={CREAM_SHADE} />
            <Sink x={116} y={131} w={14} />
            <circle cx="104" cy="126" r="2.4" fill={MAPLE} opacity="0.7" />
            <rect x="126" y="122" width="5" height="7" rx="1" fill={GOLD} opacity="0.8" />
          </>
        )}
      </Sash>
      <rect x="94" y="137.5" width="44" height="4" rx="1.6" fill={p.trim} />
      <rect x="94" y="102" width="44" height="3" rx="1" fill={p.trim} />
      {worn && (
        <>
          <Boards x={98} y={108} w={36} h={28} />
          <Grime streaks="M90 100v40M144 104v30" />
        </>
      )}
    </g>
  );
}

function UpperRight({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="150" y="96" width="66" height="54" fill={p.brick} />
      <BrickCourses x={150} y={96} w={66} h={54} color={p.mortar} />
      <rect x="210" y="96" width="6" height="54" fill={BROWN} opacity="0.12" />
      <Sash
        x={164}
        y={110}
        w={20}
        h={24}
        frame={p.trim}
        state={glassOf(worn)}
        muntins="none"
        clear="#cfe7e6"
      >
        {!worn && (
          <>
            <path d="M166 114h16" stroke={WATER} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M166 114c0 6 1 12 3 20h-3z" fill={CORAL_LIGHT} />
            <path d="M180 114v3l-2 2" stroke={WATER} strokeWidth="1.2" fill="none" />
            <path d="M177 121l-1 3M179 121v3M181 121l1 3" stroke="#a6e2e8" strokeWidth="0.7" />
            <path d="M164 126h20" stroke="white" strokeWidth="0.6" opacity="0.5" />
          </>
        )}
      </Sash>
      <rect x="160" y="135.5" width="28" height="4" rx="1.6" fill={p.trim} />
      <Sash
        x={192}
        y={110}
        w={14}
        h={24}
        frame={p.trim}
        state={glassOf(worn)}
        muntins="horizontal"
      />
      <rect x="188.6" y="135.5" width="21" height="4" rx="1.6" fill={p.trim} />
      {worn && (
        <>
          <Grime streaks="M158 100v40M200 140v8" flecks={[[188, 104]]} />
          <path d="M166 112l6 8-3 4 5 6" stroke={GRAY_LIGHT} strokeWidth="1" fill="none" />
        </>
      )}
    </g>
  );
}

const GABLE =
  "M84 98V82C84 76 92 76 96 72C102 66 106 66 110 60C116 52 128 46 150 46C172 46 184 52 190 60C194 66 198 66 204 72C208 76 216 76 216 82V98Z";

function Parapet({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="188" y="34" width="16" height="30" fill={p.brick} />
      <rect x="199" y="34" width="5" height="30" fill={p.brickShade} />
      <path
        d="M188 42h16M188 50h16M188 58h16M194 34v8M198 42v8M192 50v8"
        stroke={p.mortar}
        strokeWidth="0.9"
        opacity="0.5"
      />
      {worn ? (
        <path d="M187 35l3-4 3 2 3-3 3 2 5-1v4z" fill={p.brickShade} />
      ) : (
        <>
          <rect x="185.6" y="30" width="20.8" height="5" rx="1.4" fill={p.brickShade} />
          <path
            d="M196 26c-5-4 3-7-1-11s4-7 0-11"
            stroke={CREAM_LIGHT}
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </>
      )}
      <path d={GABLE} fill={p.stucco} />
      <path
        d="M216 82V98H208V80C206 76 202 74 198 70C194 66 190 62 186 56C190 60 194 66 204 72C208 76 216 76 216 82Z"
        fill={p.stuccoShade}
        opacity="0.8"
      />
      <path
        d="M86 82C86 77 92 77 96 74M112 60C118 53 128 48 150 48"
        stroke="white"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
      <path d={GABLE} fill="none" stroke={p.accent} strokeWidth="2.4" />
      <circle cx="150" cy="68" r="11" fill={p.accent} />
      <circle cx="150" cy="68" r="8.6" fill={worn ? GRAY : p.trim} />
      {worn ? (
        <path d="M144 64l6 6 4-2 2 5" stroke={BROWN} strokeWidth="1" fill="none" opacity="0.5" />
      ) : (
        <g>
          <path d="M143.4 70h13.2l-1.6 3.6h-10z" fill={WOOD} />
          <path d="M143 70c0-5 3-8 7-8s7 3 7 8z" fill={GOLD} />
          <path d="M146 66.6l2 1.4M150 65v2M154 66.6l-2 1.4" stroke={WOOD_DARK} strokeWidth="0.8" />
        </g>
      )}
      <text
        x="150"
        y="88"
        textAnchor="middle"
        fontSize="5.6"
        fontWeight="800"
        letterSpacing="0.8"
        fill={worn ? GRAY : p.accentDark}
        fontFamily="Fraunces, Georgia, serif"
      >
        EST. 1952
      </text>
      <rect x="80" y="94" width="140" height="5" rx="1" fill={p.trim} />
      <path
        d={Array.from({ length: 23 }, (_, i) => `M${83 + i * 6} 99v2.4`).join("")}
        stroke={p.trim}
        strokeWidth="3"
      />
      {worn && (
        <>
          <path d="M100 74l8-4v4l-6 3zM204 78l6 2-2 4-5-2z" fill={BROWN} opacity="0.3" />
          <Grime streaks="M122 70v18M176 62v24M96 84v8" />
        </>
      )}
    </g>
  );
}

function PastryWindow({
  p,
  state,
  pastries,
  alarm,
}: {
  p: Paint;
  state: GlassState;
  pastries?: boolean;
  alarm?: boolean;
}) {
  return (
    <g>
      <rect x="88" y="172" width="60" height="48" rx="1" fill={p.frame} />
      <Sash x={92} y={176} w={52} h={38} frame={p.frame} state={state} muntins="none">
        {pastries && (
          <>
            <rect x="94" y="196" width="48" height="2" fill={WOOD} />
            <rect x="94" y="210" width="48" height="2.4" fill={WOOD} />
            <rect x="100" y="183" width="16" height="12" rx="2" fill={CORAL_LIGHT} />
            <rect x="102" y="179" width="12" height="5" rx="2" fill={CREAM_LIGHT} />
            <circle cx="108" cy="178" r="1.6" fill={MAPLE} />
            <path d="M100 189h16" stroke={CORAL} strokeWidth="1.2" />
            <rect x="98" y="194.6" width="20" height="1.6" fill={CREAM_SHADE} />
            {[124, 132].map((x) => (
              <g key={x}>
                <path d={`M${x - 5} 195.6h10l-1.6-5h-6.8z`} fill={WOOD_DARK} />
                <path d={`M${x - 5} 190.6c0-4 10-4 10 0z`} fill={GOLD} />
                <path
                  d={`M${x - 3} 190l2-2M${x + 1} 190l2-2`}
                  stroke={WOOD_DARK}
                  strokeWidth="0.6"
                />
              </g>
            ))}
            {[98, 105, 112, 119, 126, 133, 140].map((x, i) => (
              <g key={x}>
                <circle cx={x} cy="207.4" r="3" fill={i % 2 ? GOLD : "#d9b38a"} />
                <circle cx={x} cy="207.4" r="1" fill={i % 3 ? CORAL_LIGHT : NEON_PINK_SOFT} />
                {i % 2 === 0 && (
                  <path
                    d={`M${x - 2} 205.4h4`}
                    stroke={NEON_PINK}
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                )}
              </g>
            ))}
          </>
        )}
        {alarm && <SmokeAlarm x={136} y={176.4} r={3} />}
      </Sash>
      <rect x="88" y="220" width="60" height="8" fill={p.tile} />
      <path
        d="M96 220v8M108 220v8M120 220v8M132 220v8M144 220v8"
        stroke={p.tileLine}
        strokeWidth="0.9"
      />
    </g>
  );
}

function GroundLeft({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="84" y="150" width="66" height="78" fill={p.stucco} />
      <rect x="84" y="150" width="66" height="7" fill={p.accent} />
      <path d="M84 151.6h66" stroke="white" strokeWidth="0.9" opacity="0.4" />
      <rect x="84" y="157" width="4" height="71" fill={p.trim} />
      <PastryWindow p={p} state={glassOf(worn)} />
      {worn && (
        <>
          <path
            d="M96 180l44 30M140 180l-44 30"
            stroke={GRAY_LIGHT}
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.6"
          />
          <g transform="rotate(-6 118 192)">
            <rect x="104" y="188" width="28" height="9" rx="1" fill={GRAY_LIGHT} />
            <text
              x="118"
              y="194.4"
              textAnchor="middle"
              fontSize="4.4"
              fontWeight="800"
              fill={GRAY}
              fontFamily="inherit"
            >
              FOR LEASE
            </text>
          </g>
          <Grime streaks="M86 162v60" />
        </>
      )}
    </g>
  );
}

function GroundRight({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="150" y="150" width="66" height="78" fill={p.stucco} />
      <rect x="150" y="150" width="66" height="7" fill={p.accent} />
      <path d="M150 151.6h66" stroke="white" strokeWidth="0.9" opacity="0.4" />
      <rect x="208" y="157" width="8" height="71" fill={p.stuccoShade} />
      <rect x="152" y="168" width="26" height="60" rx="1" fill={p.trim} />
      <rect x="155" y="171" width="20" height="57" fill={p.door} />
      <path d="M172 171h3v57h-3z" fill={p.doorDark} opacity="0.5" />
      <rect x="158" y="176" width="14" height="26" rx="1" fill={worn ? "#7d786e" : "#d3e8e3"} />
      {!worn && (
        <path
          d="M160 198l8-18"
          stroke="white"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.45"
        />
      )}
      <rect x="157" y="208" width="16" height="2.4" rx="1" fill={worn ? GRAY : BRASS} />
      <rect x="158" y="214" width="14" height="10" rx="1" fill={p.doorDark} opacity="0.35" />
      <rect x="182" y="176" width="24" height="40" rx="1" fill={p.frame} />
      <Sash x={185} y={179} w={18} h={34} frame={p.frame} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            {[188, 198, 208].map((y) => (
              <rect key={y} x="186" y={y} width="16" height="1.6" fill={WOOD} />
            ))}
            {[
              [190, 186, GOLD],
              [198, 186, "#d9b38a"],
              [190, 196, CORAL_LIGHT],
              [198, 196, GOLD],
              [194, 206, "#d9b38a"],
            ].map(([x, y, c]) => (
              <ellipse
                key={`${x}-${y}`}
                cx={Number(x)}
                cy={Number(y)}
                rx="3.4"
                ry="2.2"
                fill={String(c)}
              />
            ))}
          </>
        )}
      </Sash>
      <rect x="182" y="216" width="24" height="12" fill={p.tile} />
      <path d="M188 216v12M194 216v12M200 216v12" stroke={p.tileLine} strokeWidth="0.9" />
      {worn && (
        <>
          <path
            d="M187 182l14 26M201 182l-14 26"
            stroke={GRAY_LIGHT}
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.6"
          />
          <Grime streaks="M212 160v60M178 172v40" />
        </>
      )}
    </g>
  );
}

function Plinth({ p }: { p: Paint }) {
  return (
    <g>
      <rect x="84" y="228" width="132" height="8" fill={p.stone} />
      <path d="M84 229.6h132" stroke={p.stoneShade} strokeWidth="1.4" />
    </g>
  );
}

function Bakery({ p, worn, glow }: { p: Paint; worn?: boolean; glow: string }) {
  return (
    <g>
      <Workshop p={p} worn={worn} glow={glow} />
      <BackPorch p={p} worn={worn} glow={glow} />
      <UpperLeft p={p} worn={worn} />
      <UpperRight p={p} worn={worn} />
      <Parapet p={p} worn={worn} />
      <GroundRight p={p} worn={worn} />
      <GroundLeft p={p} worn={worn} />
      <Plinth p={p} />
    </g>
  );
}

const BLADE = "BAKERY".split("");

function BladeSign({ lit, neon }: { lit: boolean; neon?: string }) {
  const board = lit ? CREAM_LIGHT : "#cfc6b6";
  const edge = lit ? CORAL_DARK : GRAY;
  return (
    <g transform={lit ? undefined : "rotate(7 218 100)"}>
      <path d="M210 100h18M210 158h18" stroke={lit ? BROWN : GRAY} strokeWidth="1.6" />
      <rect x="216" y="96" width="4" height="6" fill={lit ? BROWN : GRAY} />
      <rect x="216" y="154" width="4" height="6" fill={lit ? BROWN : GRAY} />
      <path d="M218 98l12 6v52l-12 6-12-6v-52z" fill={edge} />
      <path d="M218 101l9.4 4.6v49l-9.4 4.6-9.4-4.6v-49z" fill={lit ? MAPLE_DARK : board} />
      {lit && neon && (
        <path
          d="M218 101l9.4 4.6v49l-9.4 4.6-9.4-4.6v-49z"
          fill="none"
          stroke={NEON_PINK}
          strokeWidth="2"
          filter={`url(#${neon})`}
        />
      )}
      {BLADE.map((letter, i) => {
        const y = 113.4 + i * 8.2;
        const common = {
          x: 218,
          y,
          textAnchor: "middle" as const,
          fontSize: 8,
          fontWeight: 800,
          fontFamily: "Fraunces, Georgia, serif",
        };
        if (!lit) {
          return (
            <text
              key={i}
              {...common}
              fill="none"
              stroke={GRAY}
              strokeWidth="0.9"
              opacity={i === 2 || i === 4 ? 0.25 : 0.7}
            >
              {letter}
            </text>
          );
        }
        return (
          <g key={i}>
            {neon && (
              <text
                {...common}
                fill={NEON_PINK}
                stroke={NEON_PINK}
                strokeWidth="2.4"
                filter={`url(#${neon})`}
              >
                {letter}
              </text>
            )}
            <text {...common} fill="none" stroke={NEON_PINK} strokeWidth="1.5">
              {letter}
            </text>
            <text {...common} fill="none" stroke={NEON_PINK_SOFT} strokeWidth="0.55">
              {letter}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function Chalkboard() {
  return (
    <g>
      <ellipse cx="236" cy="252" rx="10" ry="2" fill="rgb(92 58 36 / 0.16)" />
      <path d="M227 252l4-22h10l4 22" stroke={WOOD_DARK} strokeWidth="1.6" fill="none" />
      <rect x="226" y="228" width="20" height="18" rx="1.4" fill={WOOD} />
      <rect x="228" y="230" width="16" height="14" rx="0.8" fill="#4a4f47" />
      <text
        x="236"
        y="235"
        textAnchor="middle"
        fontSize="3"
        fontWeight="800"
        fill={CREAM_LIGHT}
        fontFamily="inherit"
      >
        TODAY
      </text>
      <text
        x="236"
        y="239"
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="700"
        fill={NEON_PINK_SOFT}
        fontFamily="inherit"
      >
        APPLE PIE 35¢
      </text>
      <text
        x="236"
        y="242.6"
        textAnchor="middle"
        fontSize="2.6"
        fontWeight="700"
        fill={GOLD}
        fontFamily="inherit"
      >
        DONUTS 5¢
      </text>
    </g>
  );
}

const SIDEWALK = "M18 236H304L312 252H10Z";

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <path d={SIDEWALK} fill="#cfc6b6" />
      <path
        d="M70 238l6 6 8 2M190 240l-4 6 6 4M140 236l2 5"
        stroke={GRAY}
        strokeWidth="0.9"
        fill="none"
      />
      <g {...clutter}>
        <StripedAwning x={88} y={158} w={124} h={13} stripes={12} a={CORAL} b={CREAM_LIGHT} worn />
        <BladeSign lit={false} />
        <Weeds
          spots={[
            [86, 238, 0.8],
            [146, 238, 0.7],
            [214, 238, 0.9],
            [306, 238, 0.7],
            [16, 238, 0.8],
          ]}
        />
        <path d="M244 246c6-3 14-3 18 1-4 3-14 3-18-1z" fill="#b3a690" />
        <path d="M110 246l10-2 2 4-10 2z" fill={GRAY_LIGHT} />
        <path d="M60 240l12 4-1 3-12-4z" fill="#9a8e79" />
      </g>
    </g>
  );
}

function FreshStreet({ neon, glow }: { neon: string; glow: string }) {
  return (
    <g>
      <path d={SIDEWALK} fill={CREAM_SHADE} />
      <path d="M18 236H304" stroke={CREAM_LIGHT} strokeWidth="1.4" />
      <path d="M70 236l-3 16M150 236v16M230 236l3 16" stroke="#d9c9ad" strokeWidth="1" />
      <GlowSpot cx={118} cy={196} r={40} glow={glow} />
      <PastryWindow p={FRESH} state="lit" pastries alarm />
      <StripedAwning x={88} y={158} w={124} h={13} stripes={12} a={CORAL} b={CREAM_LIGHT} />
      <BladeSign lit neon={neon} />
      <HeatDetector x={250} y={189} r={2.6} />
      <WindowBox x={94} w={44} y={137.5} />
      <WindowBox x={160} w={28} y={135.5} />
      <Chalkboard />
      <PottedMums x={80} y={248} />
      <PottedMums x={182} y={248} />
      <Pumpkin x={92} y={246} r={3.4} />
      <Pumpkin x={172} y={247} r={3} />
      <Shrub x={20} y={242} r={8} flowers={[MAPLE, GOLD]} />
      <Shrub x={306} y={242} r={8} flowers={[GOLD, MAPLE]} />
      <g>
        <ellipse cx="60" cy="250" rx="9" ry="1.8" fill="rgb(92 58 36 / 0.16)" />
        <rect x="52" y="240" width="16" height="2" rx="1" fill={WOOD} />
        <path d="M54 242v8M66 242v8" stroke={WOOD_DARK} strokeWidth="1.4" />
        <rect x="55" y="236" width="10" height="4" rx="1" fill={CREAM_LIGHT} />
        <circle cx="57.6" cy="236" r="2" fill={GOLD} />
        <circle cx="62.4" cy="236" r="2" fill={CORAL_LIGHT} />
      </g>
    </g>
  );
}

/**
 * Building 5 of Maple Falls: a warm-brick 1950s Main Street bakery with a cream Dutch-gable
 * parapet, a chimney, a back porch and a clerestory workshop. Restored, a pink neon BAKERY blade
 * sign lights over a striped awning and a glowing pastry window.
 */
export function MainStreetBakery({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay } = ids;

  return (
    <BuildingSvg name="Main Street Bakery" ids={ids} svg={svg}>
      <Bakery p={WORN} worn glow={glow} />

      <g {...overlay(2)}>
        <Workshop p={FRESH} glow={glow} oldDoor />
      </g>
      <g {...overlay(1)}>
        <BackPorch p={FRESH} glow={glow} />
      </g>
      <g {...overlay(4)}>
        <UpperLeft p={FRESH} />
        <WaterPipe d="M88 150v-46" />
        <rect x="85.6" y="100" width="5" height="3" rx="1" fill={WATER} />
      </g>
      <g {...overlay(3)}>
        <UpperRight p={FRESH} />
        <WaterPipe d="M212 148v-44" valve={[212, 140]} />
      </g>
      <g {...overlay(6)}>
        <Parapet p={FRESH} />
        <DeliveryDoor p={FRESH} />
        <SpeakerHorn x={266} y={182} dir={1} s={0.8} />
      </g>
      <g {...overlay(5)}>
        <GroundRight p={FRESH} />
        <Intercom x={179} y={200} s={0.62} />
        <SoundWaves x={182} y={198} s={0.5} />
      </g>
      <g {...overlay(7)}>
        <GroundLeft p={FRESH} />
        <SmokeAlarm x={136} y={176.4} r={3} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet neon={neon} glow={glow} />
      </g>
    </BuildingSvg>
  );
}
