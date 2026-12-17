import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  BRASS,
  BROWN,
  CORAL,
  CORAL_DARK,
  CREAM,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW_DEEP,
  GOLD,
  GOLD_DARK,
  GRAY,
  GRAY_LIGHT,
  LAWN,
  LAWN_DARK,
  MAPLE,
  MAPLE_DARK,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  SHADOW,
  WATER,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BuildingSvg,
  DeadShrub,
  GlowSpot,
  GooseneckLight,
  Grime,
  Intercom,
  Lantern,
  MapleLeaf,
  Pendant,
  PottedMums,
  Pumpkin,
  Sash,
  Shrub,
  Siding,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SteppingStones,
  WallSpeaker,
  WaterPipe,
  Weeds,
  WindowBox,
  type GlassState,
} from "./parts";

const FRESH = {
  wall: "#ecd49a",
  wallShade: "#dcbf7f",
  siding: "#d4b675",
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  roof: "#7d6a58",
  roofDark: "#65554a",
  roofLight: "#a08b78",
  shutter: "#9e6a43",
  shutterDark: "#7f5233",
  door: MAPLE,
  doorDark: MAPLE_DARK,
  stone: "#d9c7a8",
  stoneShade: "#c4ae8a",
  chimney: "#b4644a",
  chimneyDark: "#94503a",
  garageDoor: CREAM_LIGHT,
  garageLine: CREAM_SHADE,
  knee: CREAM,
  kneeLine: "#e6d8c0",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

function BigMaple({ bare }: { bare?: boolean }) {
  if (bare) {
    return (
      <g>
        <path d="M38 236l2-90h8l2 90z" fill="#8f8577" />
        <circle cx="24" cy="132" r="17" fill="#a89c84" opacity="0.75" />
        <circle cx="64" cy="128" r="16" fill="#a89c84" opacity="0.7" />
        <circle cx="44" cy="106" r="22" fill="#b8ab90" opacity="0.8" />
        <circle cx="46" cy="134" r="13" fill="#b8ab90" opacity="0.75" />
        <path
          d="M44 160l-18-26M44 150l16-30M44 172l22-14M44 140v-30M30 140l-8-12M58 128l6-14"
          stroke="#8f8577"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M18 118l-6-4M70 116l6-6M40 90l-3-6"
          stroke="#8f8577"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    );
  }
  return (
    <g>
      <path d="M38 236l2-90h8l2 90z" fill={WOOD_DARK} />
      <path
        d="M44 160l-18-26M44 150l16-30M44 172l22-14"
        stroke={WOOD_DARK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="132" r="20" fill={MAPLE_DARK} />
      <circle cx="66" cy="128" r="20" fill={MAPLE_DARK} />
      <circle cx="44" cy="104" r="26" fill={MAPLE} />
      <circle cx="22" cy="124" r="17" fill={MAPLE} />
      <circle cx="66" cy="120" r="17" fill={PUMPKIN} />
      <circle cx="46" cy="136" r="16" fill={MAPLE} />
      <path
        d="M28 92a24 24 0 0 1 16-12"
        stroke="#e07a5c"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M62 92a26 26 0 0 1 8 22"
        stroke={MAPLE_DARK}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.4"
      />
      {[
        [34, 112],
        [52, 98],
        [60, 130],
        [18, 136],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="1.6" fill={GOLD} opacity="0.8" />
      ))}
    </g>
  );
}

function Sunroom({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  const panes = [18, 30, 42, 54, 66];
  return (
    <g>
      {!worn && glow && <GlowSpot cx={46} cy={196} r={42} glow={glow} />}
      <rect x="14" y="166" width="68" height="70" fill={p.trim} />
      {panes.map((x, i) => (
        <g key={x}>
          <rect x={x} y="176" width="10" height="42" fill={worn ? "#8f8b82" : "#fff1c2"} />
          {!worn && <rect x={x} y="204" width="10" height="14" fill={GLOW_DEEP} opacity="0.3" />}
          {worn && i % 2 === 0 && (
            <path
              d={`M${x + 2} ${180 + i * 3}l5 7-3 4 4 6`}
              stroke={GRAY_LIGHT}
              strokeWidth="0.9"
              fill="none"
            />
          )}
        </g>
      ))}
      {!worn && (
        <>
          <ellipse cx="26" cy="214" rx="5" ry="6" fill={SAGE} />
          <rect x="22" y="214" width="8" height="4" fill={PUMPKIN} />
          <path d="M58 216c0-8 4-14 8-16-2 6-2 12-1 16z" fill={SAGE_DARK} />
          <rect x="56" y="214" width="12" height="4" fill={CORAL} />
          <rect x="38" y="208" width="14" height="10" rx="2" fill={GOLD} opacity="0.85" />
          {[28, 48, 68].map((x) => (
            <Pendant key={x} x={x} y={176} len={6} lit />
          ))}
          <path d="M20 214l8-30M44 214l8-30" stroke="white" strokeWidth="1.4" opacity="0.4" />
        </>
      )}
      <path
        d={panes.map((x) => `M${x} 176v42`).join("") + "M78 176v42"}
        stroke={p.trim}
        strokeWidth="2.2"
      />
      <path d="M14 196h68" stroke={p.trim} strokeWidth="1.6" />
      <rect x="14" y="218" width="68" height="18" fill={p.knee} />
      <Siding x={14} y={216} w={68} h={20} color={p.kneeLine} step={6} />
      <rect x="14" y="228" width="68" height="8" fill={p.stone} />
      <path d="M14 229.6h68" stroke={p.stoneShade} strokeWidth="1.6" />
      <path d="M8 168L82 152V160L8 176Z" fill={p.roof} />
      <path d="M8 176L82 160V163.4L8 179.4Z" fill={p.roofDark} />
      <path
        d="M12 170L80 155.4"
        stroke={p.roofLight}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      {worn && (
        <>
          <Boards x={42} y={178} w={10} h={18} />
          <path d="M40 163l10-2v3l-10 2z" fill={BROWN} opacity="0.35" />
          <Grime streaks="M20 222v10M60 222v8" />
        </>
      )}
    </g>
  );
}

function Garage({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <rect x="248" y="170" width="58" height="66" fill={p.wallShade} />
      <Siding x={248} y={170} w={58} h={58} color={p.siding} />
      <rect x="301" y="170" width="5" height="66" fill={p.trimShade} />
      <path d="M248 172L277 152L306 172Z" fill={p.wall} />
      <rect x="252" y="190" width="50" height="46" rx="1" fill={p.trim} />
      <rect x="255" y="193" width="44" height="43" fill={p.garageDoor} />
      <path d="M255 204h44M255 215h44M255 226h44" stroke={p.garageLine} strokeWidth="1.6" />
      {[257, 268, 279, 290].map((x) => (
        <rect key={x} x={x} y="196" width="7" height="5" rx="0.8" fill={worn ? GRAY : "#fff1c2"} />
      ))}
      {!worn && (
        <path
          d="M257 199.4h7M268 199.4h7M279 199.4h7M290 199.4h7"
          stroke={GLOW_DEEP}
          strokeWidth="1.6"
          opacity="0.6"
        />
      )}
      <rect x="273" y="229" width="8" height="2.4" rx="1" fill={worn ? GRAY : BRASS} />
      <path d="M242 174L277 148L312 174H304L277 155L250 174Z" fill={p.roof} />
      <path d="M277 148L312 174H304L277 155Z" fill={p.roofDark} opacity="0.5" />
      <path
        d="M246 171L275 150"
        stroke={p.roofLight}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="277" cy="164" r="4" fill={p.trim} />
      <circle cx="277" cy="164" r="2.6" fill={worn ? GRAY : "#d3e8e3"} />
      <GooseneckLight x={262} y={183} lit={!worn} glow={glow} color={SAGE_DARK} />
      {worn && (
        <>
          <path d="M262 212c6 2 10 6 10 12-6-2-10-6-10-12z" fill={BROWN} opacity="0.3" />
          <path d="M255 220l44 6" stroke={GRAY} strokeWidth="2.4" opacity="0.35" />
          <path d="M290 160l6 4v3l-6-4z" fill={BROWN} opacity="0.35" />
          <Grime streaks="M252 176v12M304 180v40" />
        </>
      )}
    </g>
  );
}

function Mudroom({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="224" y="180" width="26" height="56" fill={p.wall} />
      <Siding x={224} y={180} w={26} h={48} color={p.siding} />
      <rect x="224" y="228" width="26" height="8" fill={p.stone} />
      <Sash x={229} y={190} w={16} h={16} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="229" y="200" width="16" height="6" fill={CREAM_SHADE} />
            <Sink x={237} y={202} w={10} />
          </>
        )}
      </Sash>
      <rect x="226" y="206.5" width="22" height="3.4" rx="1.2" fill={p.trim} />
      <rect x="230" y="214" width="14" height="22" rx="1" fill={p.trim} />
      <rect x="232" y="216" width="10" height="20" fill={p.shutter} />
      <circle cx="240" cy="226" r="1" fill={worn ? GRAY : BRASS} />
      <path d="M220 182L254 176V182L220 188Z" fill={p.roof} />
      <path d="M220 188L254 182V184.6L220 190.6Z" fill={p.roofDark} />
      {worn && <Grime streaks="M228 212v14M248 196v20" />}
    </g>
  );
}

function UpstairsWindows({
  p,
  state,
  speaker,
  alarm,
}: {
  p: Paint;
  state: GlassState;
  speaker?: boolean;
  alarm?: boolean;
}) {
  return (
    <g>
      {[94, 140, 189].map((x, i) => (
        <g key={x}>
          <Sash x={x} y={118} w={20} h={28} frame={p.trim} state={state}>
            {state !== "grime" && (
              <>
                <path d={`M${x} 118h4v28h-4zM${x + 16} 118h4v28h-4z`} fill={CORAL} opacity="0.85" />
                <path d={`M${x} 118h20v3.4h-20z`} fill={CORAL_DARK} opacity="0.85" />
              </>
            )}
            {speaker && i === 1 && <WallSpeaker x={x + 10} y={123} r={2.8} />}
            {alarm && i === 0 && <SmokeAlarm x={x + 10} y={118.6} r={2.8} />}
            {alarm && i === 2 && <SmokeAlarm x={x + 10} y={118.6} r={2.4} />}
          </Sash>
          <rect x={x - 4} y="147.5" width="28" height="3.6" rx="1.4" fill={p.trim} />
        </g>
      ))}
    </g>
  );
}

function Shutters({
  xs,
  y,
  h,
  p,
  askew,
}: {
  xs: number[];
  y: number;
  h: number;
  p: Paint;
  askew?: number;
}) {
  return (
    <g>
      {xs.map((x, i) => (
        <g key={x} transform={askew === i ? `rotate(8 ${x} ${y})` : undefined}>
          <rect x={x} y={y} width="6" height={h} rx="1" fill={p.shutter} />
          <path
            d={Array.from(
              { length: Math.floor(h / 4.4) - 1 },
              (_, k) => `M${x + 1.4} ${y + 4 + k * 4.4}h3.2`,
            ).join("")}
            stroke={p.shutterDark}
            strokeWidth="1"
            opacity="0.7"
          />
        </g>
      ))}
    </g>
  );
}

function UpperFloor({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="80" y="104" width="146" height="58" fill={p.wall} />
      <Siding x={85} y={104} w={136} h={54} color={p.siding} />
      <rect x="80" y="104" width="5" height="58" fill={p.trim} />
      <rect x="221" y="104" width="5" height="58" fill={p.trimShade} />
      <path d="M82 110v46" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
      <Shutters
        xs={[84.5, 117.5, 130.5, 163.5, 179.5, 212.5]}
        y={115}
        h={34}
        p={p}
        askew={worn ? 3 : undefined}
      />
      <UpstairsWindows p={p} state={glassOf(worn)} />
      <rect x="77" y="158" width="152" height="5" rx="1.4" fill={p.trim} />
      <path d="M79 162.4h148" stroke={p.trimShade} strokeWidth="1.2" />
      {worn && (
        <>
          <Boards x={189} y={118} w={20} h={28} />
          <Grime
            streaks="M124 112v30M176 116v26M218 110v40"
            flecks={[
              [100, 152],
              [160, 108],
            ]}
          />
        </>
      )}
    </g>
  );
}

function LowerRight({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="172" y="163" width="54" height="73" fill={p.wall} />
      <Siding x={172} y={163} w={49} h={65} color={p.siding} />
      <rect x="221" y="163" width="5" height="73" fill={p.trimShade} />
      <rect x="172" y="228" width="54" height="8" fill={p.stone} />
      <path d="M172 229.6h54" stroke={p.stoneShade} strokeWidth="1.6" />
      <Shutters xs={[176, 214]} y={178} h={32} p={p} />
      <Sash x={185} y={180} w={26} h={28} frame={p.trim} state={glassOf(worn)} muntins="vertical">
        {!worn && (
          <>
            <path d="M185 190h26" stroke={WOOD} strokeWidth="1.4" />
            {[188, 193, 198, 203, 208].map((x, i) => (
              <rect
                key={x}
                x={x}
                y="185"
                width="3.4"
                height="5"
                rx="1"
                fill={[GOLD, MAPLE, SAGE, PUMPKIN, CORAL][i]}
              />
            ))}
            <rect x="185" y="202" width="26" height="6" fill={CREAM_SHADE} />
            <Sink x={198} y={204} w={12} />
          </>
        )}
      </Sash>
      <rect x="181" y="209.5" width="34" height="4" rx="1.6" fill={p.trim} />
      {worn && (
        <>
          <Grime streaks="M174 214v12M218 170v40" flecks={[[200, 220]]} />
        </>
      )}
    </g>
  );
}

function LowerLeft({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="80" y="163" width="92" height="73" fill={p.wall} />
      <Siding x={85} y={163} w={87} h={65} color={p.siding} />
      <rect x="80" y="163" width="5" height="73" fill={p.trim} />
      <rect x="80" y="228" width="92" height="8" fill={p.stone} />
      <path d="M80 229.6h92" stroke={p.stoneShade} strokeWidth="1.6" />
      <Shutters xs={[86, 124]} y={178} h={32} p={p} askew={worn ? 1 : undefined} />
      <Sash x={95} y={180} w={26} h={28} frame={p.trim} state={glassOf(worn)} muntins="grid">
        {!worn && (
          <>
            <rect x="95" y="196" width="26" height="12" fill={WOOD} opacity="0.5" />
            {[97, 101, 105, 109, 113].map((x, i) => (
              <rect
                key={x}
                x={x}
                y="198"
                width="3"
                height="8"
                fill={[MAPLE, SAGE, GOLD, CORAL, SAGE_DARK][i]}
              />
            ))}
          </>
        )}
      </Sash>
      <rect x="91" y="209.5" width="34" height="4" rx="1.6" fill={p.trim} />
      <rect x="140" y="182" width="26" height="48" rx="1" fill={p.trim} />
      <rect x="143" y="185" width="20" height="45" fill={p.door} />
      <path d="M160 185h3v45h-3z" fill={p.doorDark} opacity="0.5" />
      <path d="M146 189h14v10h-14z" fill={worn ? GRAY : "#d3e8e3"} />
      <path d="M153 189v10M146 194h14" stroke={p.door} strokeWidth="1" />
      <rect x="146" y="204" width="14" height="10" rx="1" fill={p.doorDark} opacity="0.35" />
      <rect x="146" y="217" width="14" height="10" rx="1" fill={p.doorDark} opacity="0.35" />
      <circle cx="160" cy="209" r="1.4" fill={worn ? GRAY : BRASS} />
      <Lantern x={135} y={188} lit={false} s={0.8} />
      <rect x="135" y="168" width="35" height="6" rx="1" fill={p.trim} />
      <path d="M135 173.4h35" stroke={p.trimShade} strokeWidth="1.4" />
      <path d="M133 168h38.6l-3-4h-32.6z" fill={p.roof} />
      {[137, 165.6].map((x) => (
        <g key={x}>
          <rect x={x} y="174" width="3.4" height="56" fill={p.trim} />
          <rect x={x + 2} y="174" width="1.4" height="56" fill={p.trimShade} />
        </g>
      ))}
      <rect x="134" y="236" width="38" height="5" rx="1" fill={p.stone} />
      <rect x="130" y="241" width="46" height="5" rx="1" fill={p.stone} />
      <path d="M134 240.4h38M130 245.4h46" stroke={p.stoneShade} strokeWidth="1.2" />
      {worn && (
        <>
          <Boards x={95} y={180} w={26} h={28} />
          <Grime streaks="M88 214v12M131 178v30" flecks={[[150, 220]]} />
          <path
            d="M146 210l3 4-2 3 3 5"
            stroke={BROWN}
            strokeWidth="0.9"
            fill="none"
            opacity="0.4"
          />
          <path d="M136 200l3 2v6" stroke={GRAY} strokeWidth="1" fill="none" />
        </>
      )}
    </g>
  );
}

function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="98" y="54" width="14" height="40" fill={p.chimney} />
      <rect x="107" y="54" width="5" height="40" fill={p.chimneyDark} opacity="0.6" />
      <path
        d="M98 62h14M98 70h14M98 78h14M103 54v8M106 62v8M102 70v8"
        stroke={CREAM_LIGHT}
        strokeWidth="0.9"
        opacity="0.35"
      />
      {worn ? (
        <path d="M96 55l3-4 3 2 3-3 3 2 4-1v4z" fill={p.chimneyDark} />
      ) : (
        <rect x="95.6" y="50" width="18.8" height="5" rx="1.4" fill={p.chimneyDark} />
      )}
      <path d="M68 106L116 66H190L238 106Z" fill={p.roof} />
      <path d="M190 66L238 106H222L184 72Z" fill={p.roofDark} opacity="0.45" />
      <path
        d="M74 102L114 69"
        stroke={p.roofLight}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M106 76H200M95 86H211M83 96H223"
        stroke={p.roofDark}
        strokeWidth="1.3"
        opacity="0.4"
      />
      <rect x="114" y="63" width="78" height="5" rx="2.4" fill={p.roofDark} />
      <rect x="66" y="102" width="174" height="5.4" rx="2" fill={p.trim} />
      <path
        d="M72 103.6h160"
        stroke="white"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.5"
      />
      <rect x="80" y="107.4" width="146" height="3" fill={SHADOW} />
      {worn ? (
        <>
          <path d="M130 78h10v5h-10zM170 88h9v5h-9zM96 94h8v4h-8z" fill={BROWN} opacity="0.3" />
          <ellipse cx="200" cy="96" rx="9" ry="3" fill="#9aa384" opacity="0.8" />
        </>
      ) : (
        <MapleLeaf x={153} y={86} s={0.6} color={GOLD} />
      )}
    </g>
  );
}

function House({ p, worn, glow }: { p: Paint; worn?: boolean; glow: string }) {
  return (
    <g>
      <Sunroom p={p} worn={worn} glow={glow} />
      <Garage p={p} worn={worn} glow={glow} />
      <Mudroom p={p} worn={worn} />
      <UpperFloor p={p} worn={worn} />
      <LowerRight p={p} worn={worn} />
      <LowerLeft p={p} worn={worn} />
      <Roof p={p} worn={worn} />
    </g>
  );
}

const FRONT_LAWN = "M8.2 248H311.8A154 24 0 0 1 8.2 248Z";
const DRIVEWAY = "M254 236H300L314 262H244Z";
const STONES: [number, number, number, number][] = [
  [153, 253, 10, 3.6],
  [151, 262, 9, 3.4],
  [154, 271, 10, 3.6],
];

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <path d={FRONT_LAWN} fill="#c4b78f" opacity="0.6" />
      <ellipse cx="60" cy="264" rx="22" ry="4" fill="#b8aa8a" opacity="0.7" />
      <ellipse cx="200" cy="268" rx="20" ry="4" fill="#b8aa8a" opacity="0.7" />
      <path d={DRIVEWAY} fill="#cfc6b6" />
      <path d="M262 240l6 8-4 6 8 6M290 238l-3 10" stroke={GRAY} strokeWidth="0.9" fill="none" />
      <SteppingStones stones={STONES} worn />
      <g {...clutter}>
        <DeadShrub x={100} y={239} r={9} />
        <DeadShrub x={200} y={239} r={8} />
        <Weeds
          spots={[
            [18, 238, 0.9],
            [74, 238, 1],
            [122, 237, 0.8],
            [184, 238, 1],
            [216, 237, 0.9],
            [244, 238, 0.8],
            [270, 252, 0.6],
          ]}
        />
        <ellipse cx="60" cy="248" rx="12" ry="3" fill="#b09a78" />
        <ellipse cx="66" cy="246.6" rx="6" ry="2" fill="#a68f6c" />
        <g transform="rotate(-70 300 252)">
          <rect x="294" y="240" width="12" height="14" rx="1.4" fill={GRAY} />
          <rect x="293" y="238.4" width="14" height="2.4" rx="1" fill="#857f74" />
        </g>
      </g>
    </g>
  );
}

function Birdbath() {
  return (
    <g>
      <ellipse cx="30" cy="256" rx="8" ry="2" fill={SHADOW} />
      <path d="M27 256l1.6-12h2.8l1.6 12z" fill={CREAM_SHADE} />
      <path d="M21 244h18l-3 3h-12z" fill={CREAM} />
      <path d="M23 244.2h14" stroke="#a6e2e8" strokeWidth="1.2" />
    </g>
  );
}

function YoungMaple() {
  return (
    <g>
      <ellipse cx="292" cy="268" rx="10" ry="2.4" fill={SHADOW} />
      <path d="M291 268l0.6-20h1.8l0.6 20z" fill={WOOD_DARK} />
      <circle cx="292" cy="242" r="10" fill={GOLD_DARK} />
      <circle cx="289" cy="238" r="8" fill={GOLD} />
      <circle cx="297" cy="244" r="6" fill={PUMPKIN} />
      <path
        d="M285 236a8 8 0 0 1 6-4"
        stroke="#f4dba3"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

function FreshYard({ glow }: { glow: string }) {
  return (
    <g>
      <path d={FRONT_LAWN} fill={LAWN} />
      <ellipse cx="60" cy="264" rx="24" ry="5" fill={LAWN} />
      <ellipse cx="200" cy="268" rx="22" ry="5" fill={LAWN} />
      <path
        d="M52 263l-1-3M60 264l1-3.4M196 268l-1-3M206 268l1-3M98 270l-1-3"
        stroke={LAWN_DARK}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d={DRIVEWAY} fill={CREAM_SHADE} />
      <path d="M277 236v26" stroke="#d9c9ad" strokeWidth="1" />
      <path d="M256 237.4h42" stroke={CREAM_LIGHT} strokeWidth="1.2" />
      <SteppingStones stones={STONES} />
      <WindowBox x={91} w={34} y={209.5} />
      <WindowBox x={181} w={34} y={209.5} />
      <Shrub x={92} y={239} r={10} flowers={[GOLD, MAPLE, GOLD]} />
      <Shrub x={114} y={240} r={8} />
      <Shrub x={190} y={239} r={10} flowers={[MAPLE, GOLD, MAPLE]} />
      <Shrub x={212} y={240} r={8} flowers={[GOLD]} />
      <Shrub x={70} y={240} r={8} flowers={[MAPLE, GOLD]} />
      <Shrub x={238} y={240} r={7} />
      <PottedMums x={128} y={246} />
      <PottedMums x={178} y={246} />
      <Pumpkin x={140} y={234} r={3.4} />
      <Pumpkin x={166} y={239.4} r={2.8} />
      <Birdbath />
      <YoungMaple />
      {[
        [110, 262, 30],
        [230, 266, -20],
        [44, 268, 60],
      ].map(([x, y, r]) => (
        <MapleLeaf key={x} x={x} y={y} s={0.3} color={MAPLE} rotate={r} />
      ))}
      <Lantern x={135} y={188} lit glow={glow} s={0.8} />
    </g>
  );
}

/**
 * Building 4 of Maple Falls: a broad two-story 1950s Colonial on Oak Street, autumn-gold
 * clapboard under a hip roof, a glassy sunroom, a mudroom breezeway and an attached garage.
 * Restored, the upstairs windows glow and the brass porch lantern is lit.
 */
export function OakStreetHouse({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;

  return (
    <BuildingSvg name="Oak Street House" ids={ids} svg={svg}>
      <BigMaple bare />
      <g {...ids.layer(8)}>
        <BigMaple />
      </g>
      <House p={WORN} worn glow={glow} />

      <g {...overlay(1)}>
        <Sunroom p={FRESH} glow={glow} />
      </g>
      <g {...overlay(2)}>
        <Garage p={FRESH} glow={glow} />
      </g>
      <g {...overlay(4)}>
        <Mudroom p={FRESH} />
        <WaterPipe d="M246 228v-12" valve={[246, 222]} />
        <path d="M222 182l-4-10h4" stroke={WATER} strokeWidth="2" fill="none" />
      </g>
      <g {...overlay(5)}>
        <UpperFloor p={FRESH} />
        <UpstairsWindows p={FRESH} state="clean" speaker />
        <SoundWaves x={168} y={124} s={0.6} />
      </g>
      <g {...overlay(3)}>
        <LowerRight p={FRESH} />
        <WaterPipe d="M218 236v-14" valve={[218, 228]} />
      </g>
      <g {...overlay(6)}>
        <LowerLeft p={FRESH} />
        <Intercom x={130} y={210} s={0.75} />
        <SoundWaves x={124} y={207} dir={-1} s={0.6} />
      </g>
      <g {...overlay(7)}>
        <Roof p={FRESH} />
        <SmokeAlarm x={104} y={118.6} r={2.8} />
        <SmokeAlarm x={199} y={118.6} r={2.4} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        {[104, 150, 199].map((x) => (
          <GlowSpot key={x} cx={x} cy={132} r={20} glow={glow} />
        ))}
        <UpstairsWindows p={FRESH} state="lit" speaker alarm />
        <AlarmBell x={294} y={183} s={0.72} />
        <FreshYard glow={glow} />
      </g>
    </BuildingSvg>
  );
}
