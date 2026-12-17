import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  BRASS,
  BROWN,
  CORAL,
  CORAL_LIGHT,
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
  WATER,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  Boards,
  BuildingSvg,
  DeadShrub,
  GlowSpot,
  GooseneckLight,
  Grime,
  HeatDetector,
  Intercom,
  Lantern,
  MapleLeaf,
  PottedMums,
  Pumpkin,
  Sash,
  Shrub,
  Siding,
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
  wall: "#bccba4",
  wallShade: "#a9bb8f",
  siding: "#a5b78b",
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  roof: "#8a5a3c",
  roofDark: "#6f4530",
  roofLight: "#b07a52",
  door: GOLD,
  doorDark: GOLD_DARK,
  shutter: MAPLE,
  shutterDark: MAPLE_DARK,
  stone: "#d9c7a8",
  stoneShade: "#c4ae8a",
  chimney: "#b4644a",
  chimneyDark: "#94503a",
  guestWall: CREAM,
  guestBatten: "#e6d8c0",
  guestRoof: SAGE,
  guestRoofDark: SAGE_DARK,
  guestDoor: CORAL,
  shed: MAPLE,
  shedDark: MAPLE_DARK,
  shedRoof: "#7d6a58",
  deck: WOOD,
  deckDark: WOOD_DARK,
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

function GuestHouse({ p, worn, glow }: { p: Paint; worn?: boolean; glow: string }) {
  return (
    <g>
      <rect x="20" y="190" width="54" height="46" fill={p.guestWall} />
      <path
        d={Array.from({ length: 8 }, (_, i) => `M${26 + i * 6.4} 192v36`).join("")}
        stroke={p.guestBatten}
        strokeWidth="1.6"
      />
      <rect x="69" y="190" width="5" height="46" fill={p.trimShade} />
      <rect x="20" y="228" width="54" height="8" fill={p.stone} />
      <path d="M20 229.6h54" stroke={p.stoneShade} strokeWidth="1.6" />
      <Sash x={28} y={202} w={15} h={15} frame={p.trim} state={worn ? "grime" : "lit"} />
      {!worn && <GlowSpot cx={35.5} cy={209.5} r={16} glow={glow} />}
      {worn && <Boards x={28} y={202} w={15} h={15} />}
      <rect x="56" y="203" width="14" height="33" rx="1" fill={p.trim} />
      <rect x="58" y="205" width="10" height="31" fill={p.guestDoor} />
      <rect
        x="60"
        y="208"
        width="6"
        height="7"
        rx="1"
        fill={worn ? GRAY : GLOW_DEEP}
        opacity="0.8"
      />
      <circle cx="66" cy="222" r="1.2" fill={worn ? GRAY : GOLD} />
      <Lantern x={51} y={205} lit={!worn} glow={glow} s={0.72} />
      <path d="M12 194L47 162L82 194Z" fill={p.guestRoof} />
      <path d="M47 162L82 194H71L47 171Z" fill={p.guestRoofDark} opacity="0.45" />
      <path
        d="M16 190L45 164.6"
        stroke={CREAM_LIGHT}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity={worn ? 0.25 : 0.5}
      />
      <rect x="11" y="192.6" width="72" height="3.6" rx="1.2" fill={p.trim} />
      {worn ? (
        <>
          <path d="M30 182h8v4h-8zM56 186h7v3h-7z" fill={BROWN} opacity="0.3" />
          <ellipse cx="40" cy="186" rx="7" ry="2.4" fill="#9aa384" opacity="0.7" />
          <Grime streaks="M24 198v24M48 199v18" flecks={[[60, 210]]} />
        </>
      ) : (
        <MapleLeaf x={47} y={180} s={0.5} color={GOLD} />
      )}
    </g>
  );
}

function Shed({ p, worn, glow }: { p: Paint; worn?: boolean; glow: string }) {
  return (
    <g>
      <rect x="262" y="198" width="44" height="38" fill={p.shed} />
      <path
        d={Array.from({ length: 6 }, (_, i) => `M${267 + i * 7} 200v34`).join("")}
        stroke={p.shedDark}
        strokeWidth="1"
        opacity="0.5"
      />
      <rect x="301" y="198" width="5" height="38" fill={p.shedDark} opacity="0.6" />
      <rect x="272" y="209" width="22" height="27" rx="1" fill={p.trim} />
      <g transform={worn ? "rotate(6 275 236)" : undefined}>
        <rect x="274.5" y="211" width="17" height="25" fill={p.shed} />
        <path
          d="M274.5 211l17 25M291.5 211l-17 25"
          stroke={p.trim}
          strokeWidth="2.2"
          opacity="0.9"
        />
        <rect
          x="274.5"
          y="211"
          width="17"
          height="25"
          fill="none"
          stroke={p.trim}
          strokeWidth="1.6"
        />
      </g>
      <path d="M256 201L284 178L312 201Z" fill={p.shedRoof} />
      <path d="M284 178L312 201H302L284 186Z" fill={BROWN} opacity="0.25" />
      <rect x="255" y="199.6" width="58" height="3.4" rx="1.2" fill={p.trim} />
      <circle cx="284" cy="192" r="4.4" fill={p.trim} />
      <circle cx="284" cy="192" r="3" fill={worn ? GRAY : "#d3e8e3"} />
      <GooseneckLight x={276} y={204} lit={!worn} glow={glow} color={SAGE_DARK} />
      {worn ? (
        <>
          <path d="M294 190l6 5v3l-6-5z" fill={BROWN} opacity="0.35" />
          <Grime streaks="M266 206v20M298 206v24" />
        </>
      ) : (
        <path
          d="M264 196l20-16.6"
          stroke={CREAM_LIGHT}
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.45"
        />
      )}
    </g>
  );
}

function KitchenWindow({
  p,
  state,
  detector,
}: {
  p: Paint;
  state: GlassState;
  detector?: boolean;
}) {
  return (
    <g>
      <Sash x={206} y={182} w={36} h={26} frame={p.trim} state={state} muntins="vertical">
        {state !== "grime" && (
          <>
            <path d="M206 199h36" stroke={CREAM_SHADE} strokeWidth="1" opacity="0.6" />
            <rect x="207" y="201" width="12" height="7" fill={CORAL} opacity="0.9" />
            <rect x="229" y="201" width="12" height="7" fill={CORAL} opacity="0.9" />
            <path
              d="M208 201v7M211 201v7M214 201v7M217 201v7M230 201v7M233 201v7M236 201v7M239 201v7"
              stroke={CORAL_LIGHT}
              strokeWidth="0.8"
            />
            <path d="M206 200.6h36" stroke={GOLD} strokeWidth="1" />
            <rect x="214" y="186" width="6" height="7" rx="1" fill={GOLD} opacity="0.7" />
            <circle cx="232" cy="190" r="2.4" fill={MAPLE} opacity="0.7" />
            <circle cx="235" cy="190.6" r="2" fill={PUMPKIN} opacity="0.7" />
          </>
        )}
        {state !== "grime" && (
          <g>
            <path
              d="M223 207v-4c0-2.4 4-2.4 4 0v1"
              stroke={WATER}
              strokeWidth="1.4"
              fill="none"
              strokeLinecap="round"
            />
            <rect x="219" y="206" width="12" height="2" rx="0.8" fill={WATER} />
          </g>
        )}
        {detector && <HeatDetector x={224} y={183} r={2.6} />}
      </Sash>
      <rect x="202" y="209.5" width="44" height="4.5" rx="2" fill={p.trim} />
      <path d="M204 213.6h40" stroke={p.trimShade} strokeWidth="1.4" />
    </g>
  );
}

function KitchenWing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="196" y="160" width="58" height="76" fill={p.wallShade} />
      <Siding x={196} y={160} w={53} h={68} color={p.siding} />
      <rect x="249" y="160" width="5" height="76" fill={p.trimShade} />
      <rect x="196" y="228" width="58" height="8" fill={p.stone} />
      <path d="M196 229.6h58" stroke={p.stoneShade} strokeWidth="1.6" />
      <KitchenWindow p={p} state={glassOf(worn)} />
      <path d="M192 150L258 164V172L192 158Z" fill={p.roof} />
      <path d="M192 158L258 172V175.5L192 161.5Z" fill={p.roofDark} />
      <path
        d="M196 152L254 164.4"
        stroke={p.roofLight}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.6"
      />
      {worn && (
        <>
          <path d="M226 157l9 2v4l-9-2z" fill={BROWN} opacity="0.35" />
          <Grime streaks="M202 176v40M246 180v30" flecks={[[240, 218]]} />
          <path d="M210 186l26 18" stroke={GRAY_LIGHT} strokeWidth="1" opacity="0.7" />
        </>
      )}
    </g>
  );
}

const ROOF_SLOPE = 66 / 72;
const gableHalf = (y: number) => (y - 63) * ROOF_SLOPE;

function UpperStory({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="92" y="120" width="104" height="52" fill={p.wall} />
      <Siding x={97} y={118} w={94} h={50} color={p.siding} />
      <rect x="92" y="120" width="5" height="52" fill={p.trim} />
      <rect x="191" y="120" width="5" height="52" fill={p.trimShade} />
      <path d="M94 126v40" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
      <Sash x={104} y={128} w={22} h={30} frame={p.trim} state={glassOf(worn)} />
      <LandingWindow p={p} worn={worn} />
      <Sash
        x={164}
        y={132}
        w={18}
        h={22}
        frame={p.trim}
        state={glassOf(worn)}
        muntins="none"
        clear="#cfe7e6"
      >
        {!worn && (
          <>
            <path d="M164 140h18" stroke="white" strokeWidth="0.7" opacity="0.5" />
            <path d="M166 135h14" stroke={WATER} strokeWidth="1.2" strokeLinecap="round" />
            <path d="M166 135c0 6 1 12 4 19h-6v-19z" fill={CORAL_LIGHT} />
            <path d="M178 135v3l-2 2" stroke={WATER} strokeWidth="1.2" fill="none" />
            <path d="M175 142l-1 3M177 142v3M179 142l1 3" stroke="#a6e2e8" strokeWidth="0.7" />
          </>
        )}
      </Sash>
      <rect x="100" y="160" width="30" height="4" rx="1.6" fill={p.trim} />
      <rect x="160" y="155.5" width="26" height="4" rx="1.6" fill={p.trim} />
      <rect x="89" y="168" width="110" height="5" rx="1.4" fill={p.trim} />
      <path d="M91 172.4h106" stroke={p.trimShade} strokeWidth="1.2" />
      {worn && (
        <>
          <Boards x={104} y={128} w={22} h={30} />
          <Grime streaks="M100 140v22M156 136v26M187 132v24" flecks={[[150, 126]]} />
        </>
      )}
    </g>
  );
}

function LandingWindow({ p, worn, speaker }: { p: Paint; worn?: boolean; speaker?: boolean }) {
  return (
    <Sash x={139} y={128} w={10} h={34} frame={p.trim} state={glassOf(worn)} muntins="horizontal">
      {speaker && (
        <>
          <path d="M139 160l10-8" stroke={WOOD} strokeWidth="1.4" opacity="0.8" />
          <WallSpeaker x={144} y={136} r={3.2} />
        </>
      )}
    </Sash>
  );
}

function LowerStory({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="92" y="172" width="104" height="64" fill={p.wall} />
      <Siding x={97} y={172} w={94} h={56} color={p.siding} />
      <rect x="92" y="172" width="5" height="64" fill={p.trim} />
      <rect x="191" y="172" width="5" height="64" fill={p.trimShade} />
      <rect x="92" y="228" width="104" height="8" fill={p.stone} />
      <path d="M92 229.6h104" stroke={p.stoneShade} strokeWidth="1.6" />
      <rect x="97" y="186" width="6" height="30" rx="1" fill={p.shutter} />
      <rect
        x="133"
        y="186"
        width="6"
        height="30"
        rx="1"
        fill={p.shutter}
        transform={worn ? "rotate(9 139 186)" : undefined}
      />
      <path
        d="M98.4 190h3.2M98.4 194h3.2M98.4 198h3.2M98.4 202h3.2M98.4 206h3.2M98.4 210h3.2"
        stroke={p.shutterDark}
        strokeWidth="1.1"
        opacity="0.7"
      />
      <Sash x={106} y={186} w={24} h={28} frame={p.trim} state={glassOf(worn)} muntins="grid" />
      <rect x="103" y="215" width="30" height="4" rx="1.6" fill={p.trim} />
      <rect x="140" y="186" width="20" height="44" rx="1" fill={p.trim} />
      <rect x="143" y="189" width="14" height="41" fill={p.door} />
      <path d="M154 189h3v41h-3z" fill={p.doorDark} opacity="0.5" />
      {[
        [145.4, 193],
        [148.6, 197.6],
        [151.8, 202.2],
      ].map(([x, y]) => (
        <rect
          key={x}
          x={x}
          y={y}
          width="3.6"
          height="3.6"
          rx="0.8"
          fill={worn ? GRAY : "#d3e8e3"}
        />
      ))}
      <rect x="145" y="214" width="10" height="11" rx="1" fill={p.doorDark} opacity="0.35" />
      <circle cx="155" cy="211" r="1.4" fill={worn ? GRAY : BRASS} />
      <path d="M135 186L150 175L165 186H161.4L150 178.4L138.6 186Z" fill={p.roof} />
      <path d="M150 175L165 186H161.4L150 178.4Z" fill={p.roofDark} opacity="0.5" />
      <path d="M138.6 186L150 178.4L161.4 186Z" fill={p.trim} />
      <path d="M141 186v3M159 186v3" stroke={p.trimShade} strokeWidth="2" />
      <Lantern x={165} y={190} lit={false} s={0.8} />
      <Sash x={172} y={188} w={15} h={24} frame={p.trim} state={glassOf(worn)} />
      <rect x="168.6" y="213.4" width="22" height="4" rx="1.6" fill={p.trim} />
      <rect x="137" y="236" width="26" height="5" rx="1" fill={p.stone} />
      <rect x="133" y="241" width="34" height="5" rx="1" fill={p.stone} />
      <path d="M137 240.4h26M133 245.4h34" stroke={p.stoneShade} strokeWidth="1.2" />
      {worn && (
        <>
          <Boards x={106} y={186} w={24} h={28} />
          <Grime
            streaks="M100 220v8M160 194v14M186 218v8"
            flecks={[
              [146, 216],
              [176, 222],
            ]}
          />
          <path
            d="M146 192l3 4-2 3 3 5"
            stroke={BROWN}
            strokeWidth="0.9"
            fill="none"
            opacity="0.4"
          />
          <path d="M150 236h10v3h-10z" fill={BROWN} opacity="0.3" />
        </>
      )}
    </g>
  );
}

function Gable({ p, worn }: { p: Paint; worn?: boolean }) {
  const rows = [72, 80, 88, 96, 104, 112];
  return (
    <g>
      <path d="M92 120L144 63L196 120Z" fill={p.wall} />
      <path
        d={rows.map((y) => `M${144 - gableHalf(y)} ${y}H${144 + gableHalf(y)}`).join("")}
        stroke={p.siding}
        strokeWidth="1.2"
      />
      <path
        d={rows
          .slice(1)
          .map((y) => {
            const half = gableHalf(y);
            const count = Math.floor((half * 2) / 6);
            return Array.from(
              { length: count },
              (_, i) => `M${144 - half + 3 + i * 6} ${y}a3 3 0 0 0 6 0`,
            ).join("");
          })
          .join("")}
        stroke={p.siding}
        strokeWidth="0.9"
        fill="none"
        opacity="0.8"
      />
      <circle cx="144" cy="100" r="9" fill={p.trim} />
      <circle cx="144" cy="100" r="6.6" fill={worn ? GRAY : p.wallShade} />
      <path
        d="M138 97.6h12M137.6 100.4h12.8M138.4 103.2h11.2"
        stroke={worn ? GRAY_LIGHT : p.trim}
        strokeWidth="1.3"
      />
      {worn && (
        <>
          <path d="M141 96l5 7" stroke={BROWN} strokeWidth="1" opacity="0.5" />
          <Grime streaks="M132 108v8M160 104v10" />
        </>
      )}
    </g>
  );
}

const RIDGE = 48;
const outerX = (y: number) => (y - RIDGE) * ROOF_SLOPE;

function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path
        d={`M171 ${RIDGE + 27 / ROOF_SLOPE}V50H184V${RIDGE + 40 / ROOF_SLOPE}Z`}
        fill={p.chimney}
      />
      <rect x="179" y="50" width="5" height="46" fill={p.chimneyDark} opacity="0.6" />
      <path
        d="M171 58h13M171 66h13M171 74h13M171 82h13M176 50v8M180 58v8M175 66v8M179 74v8"
        stroke={CREAM_LIGHT}
        strokeWidth="0.9"
        opacity="0.35"
      />
      {worn ? (
        <path d="M169 50l3-4 3 2 3-3 3 2 4-1v4z" fill={p.chimneyDark} />
      ) : (
        <rect x="168.6" y="46" width="17.8" height="5" rx="1.4" fill={p.chimneyDark} />
      )}
      <path
        d={`M${144 - outerX(122)} 122L144 ${RIDGE}L${144 + outerX(122)} 122H197L144 63L91 122Z`}
        fill={p.roof}
      />
      <path
        d={`M144 ${RIDGE}L${144 + outerX(122)} 122H197L144 63Z`}
        fill={p.roofDark}
        opacity="0.5"
      />
      <path
        d={`M${144 - outerX(116)} 116L142 ${RIDGE + 3}`}
        stroke={p.roofLight}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d={`M${144 - outerX(122) + 8} 122L144 ${RIDGE + 8}L${144 + outerX(122) - 8} 122`}
        stroke={p.roofDark}
        strokeWidth="1"
        fill="none"
        opacity="0.4"
      />
      <path d="M91.6 121.4L144 64.4L196.4 121.4" stroke={p.trim} strokeWidth="2.6" fill="none" />
      <rect x={144 - outerX(122) - 1} y="120" width="22" height="4" rx="1.2" fill={p.trim} />
      <rect x="187" y="120" width="22" height="4" rx="1.2" fill={p.trim} />
      {worn ? (
        <>
          <path
            d="M112 96l6-6 3 3-6 6zM166 82l5 5-3 3-5-5zM186 104l6 6-3 2-6-6z"
            fill={BROWN}
            opacity="0.35"
          />
          <ellipse
            cx="104"
            cy="108"
            rx="7"
            ry="2.4"
            fill="#9aa384"
            opacity="0.8"
            transform="rotate(-48 104 108)"
          />
          <path d="M172 88h5v4h-5z" fill={BROWN} opacity="0.3" />
        </>
      ) : (
        <MapleLeaf x={144} y={56} s={0.5} color={GOLD} />
      )}
    </g>
  );
}

function House({ p, worn, glow }: { p: Paint; worn?: boolean; glow: string }) {
  return (
    <g>
      <GuestHouse p={p} worn={worn} glow={glow} />
      <Shed p={p} worn={worn} glow={glow} />
      <KitchenWing p={p} worn={worn} />
      <UpperStory p={p} worn={worn} />
      <LowerStory p={p} worn={worn} />
      <Gable p={p} worn={worn} />
      <Roof p={p} worn={worn} />
    </g>
  );
}

const FRONT_LAWN = "M8.2 248H311.8A154 24 0 0 1 8.2 248Z";
const RAIL_POSTS = [10, 44, 78, 112, 186, 220, 254, 288];
const STONES: [number, number, number, number][] = [
  [150, 253, 10, 3.6],
  [152, 262, 9, 3.4],
  [149, 271, 10, 3.6],
];

function SplitRail({ worn }: { worn?: boolean }) {
  const wood = worn ? "#b3a690" : WOOD;
  const dark = worn ? "#9a8e79" : WOOD_DARK;
  return (
    <g>
      {RAIL_POSTS.map((x, i) => {
        const next = RAIL_POSTS[i + 1];
        const rail = next !== undefined && next - x < 40;
        const broken = worn && (i === 1 || i === 5);
        return (
          <g key={x}>
            {rail && !broken && (
              <>
                <rect x={x + 2} y="245" width={next - x} height="2.6" rx="1" fill={wood} />
                <rect x={x + 2} y="252" width={next - x} height="2.6" rx="1" fill={wood} />
              </>
            )}
            {rail && broken && (
              <rect
                x={x + 2}
                y="249"
                width={next - x}
                height="2.6"
                rx="1"
                fill={wood}
                transform={`rotate(14 ${x + 2} 249)`}
              />
            )}
            <rect x={x} y="241" width="4.4" height="18" rx="1" fill={wood} />
            <rect x={x + 2.8} y="241" width="1.6" height="18" fill={dark} opacity="0.6" />
          </g>
        );
      })}
    </g>
  );
}

function Mailbox({ worn }: { worn?: boolean }) {
  return (
    <g transform={worn ? "rotate(-8 126 258)" : undefined}>
      <ellipse cx="126" cy="258.6" rx="7" ry="1.8" fill="rgb(92 58 36 / 0.16)" />
      <rect x="124.6" y="238" width="3" height="20" fill={worn ? "#9a8e79" : WOOD_DARK} />
      <path d="M118 238v-7a6 6 0 0 1 12 0v7z" fill={worn ? GRAY : SAGE} />
      <path
        d="M126 225a6 6 0 0 1 4 6v7h-3v-7a6 6 0 0 0-3-5.6z"
        fill={worn ? GRAY : SAGE_DARK}
        opacity="0.4"
      />
      {!worn && (
        <>
          <rect x="130" y="227" width="1.6" height="8" fill={MAPLE} />
          <rect x="130" y="227" width="4" height="3" fill={MAPLE} />
        </>
      )}
      <text
        x="124"
        y="235.6"
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        fontFamily="inherit"
      >
        MILLER
      </text>
    </g>
  );
}

function WornYard({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <path d={FRONT_LAWN} fill="#c4b78f" opacity="0.6" />
      <ellipse cx="60" cy="264" rx="20" ry="4" fill="#b8aa8a" opacity="0.7" />
      <ellipse cx="250" cy="266" rx="22" ry="4.4" fill="#b8aa8a" opacity="0.7" />
      <SteppingStones stones={STONES} worn />
      <g {...clutter}>
        <WornYardProps />
      </g>
    </g>
  );
}

function WornYardProps() {
  return (
    <g>
      <DeadShrub x={112} y={238} r={8} />
      <DeadShrub x={186} y={239} r={7} />
      <Weeds
        spots={[
          [24, 238, 0.9],
          [98, 237, 1],
          [178, 238, 0.8],
          [204, 237, 1],
          [240, 238, 0.9],
          [268, 238, 0.8],
          [300, 238, 0.9],
        ]}
      />
      <path d="M268 246l14 3 2 4-16-3z" fill="#9a8e79" opacity="0.7" />
      <SplitRail worn />
      <Mailbox worn />
    </g>
  );
}

function Garden() {
  return (
    <g>
      <ellipse cx="282" cy="246" rx="28" ry="6" fill="#a8774f" />
      <path d="M258 245h48M260 249h44" stroke="#8d5f3c" strokeWidth="1" opacity="0.6" />
      <Pumpkin x={268} y={244} r={3.6} />
      <Pumpkin x={292} y={246} r={4.2} />
      {[278, 300].map((x) => (
        <g key={x}>
          <circle cx={x} cy="243" r="3.6" fill={SAGE} />
          <circle cx={x - 1} cy="242" r="2" fill="#a3b88e" />
        </g>
      ))}
      <path d="M306 236l-4 12" stroke={WOOD_DARK} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M300 236h8" stroke={GRAY} strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

function FreshYard({ glow }: { glow: string }) {
  return (
    <g>
      <path d={FRONT_LAWN} fill={LAWN} />
      <ellipse cx="60" cy="264" rx="22" ry="5" fill={LAWN} />
      <ellipse cx="250" cy="266" rx="24" ry="5.4" fill={LAWN} />
      <path
        d="M52 263l-1-3M60 264l1-3.4M243 265l-1-3M256 267l1-3M96 270l-1-3"
        stroke={LAWN_DARK}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <SteppingStones stones={STONES} />
      <Garden />
      <WindowBox x={103} w={30} y={215} />
      <WindowBox x={202} w={44} y={209.5} />
      <Shrub x={104} y={239} r={9} flowers={[GOLD, MAPLE, GOLD]} />
      <Shrub x={122} y={240} r={7} />
      <Shrub x={182} y={239} r={9} flowers={[MAPLE, GOLD]} />
      <Shrub x={210} y={239} r={10} flowers={[GOLD, MAPLE, GOLD]} />
      <Shrub x={236} y={239} r={8} />
      <Shrub x={28} y={239} r={8} flowers={[MAPLE, GOLD]} />
      <PottedMums x={132} y={246} />
      <Pumpkin x={166} y={244} r={3} />
      <SplitRail />
      <Mailbox />
      <Lantern x={165} y={190} lit glow={glow} s={0.8} />
    </g>
  );
}

/**
 * Building 2 of Maple Falls: the Millers' tall front-gable 1950s home with a fish-scale gable,
 * a shed-roof kitchen wing, a guest cabin and a barn-red garden shed. Restored, the kitchen
 * window glows and the porch lamp is lit.
 */
export function MillerHouse({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;

  return (
    <BuildingSvg name="Miller House" ids={ids} svg={svg}>
      <House p={WORN} worn glow={glow} />

      <g {...overlay(1)}>
        <GuestHouse p={FRESH} glow={glow} />
      </g>
      <g {...overlay(2)}>
        <Shed p={FRESH} glow={glow} />
      </g>
      <g {...overlay(3)}>
        <KitchenWing p={FRESH} />
        <WaterPipe d="M246 236v-12h-4" valve={[246, 229]} />
        <path d="M240 222.6h3v3h-3z" fill={WATER} />
      </g>
      <g {...overlay(4)}>
        <UpperStory p={FRESH} />
        <WaterPipe d="M188 157v-35" />
        <rect x="185.6" y="119" width="5" height="3" rx="1" fill={WATER} />
      </g>
      <g {...overlay(5)}>
        <LowerStory p={FRESH} />
        <Intercom x={164} y={213} s={0.8} />
        <SoundWaves x={169} y={210} s={0.7} />
      </g>
      <g {...overlay(6)}>
        <Gable p={FRESH} />
        <LandingWindow p={FRESH} speaker />
      </g>
      <g {...overlay(7)}>
        <Roof p={FRESH} />
        <SmokeAlarm x={115} y={128.4} r={3.4} />
      </g>

      <WornYard clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <GlowSpot cx={224} cy={196} r={32} glow={glow} />
        <KitchenWindow p={FRESH} state="lit" detector />
        <FreshYard glow={glow} />
      </g>
    </BuildingSvg>
  );
}
