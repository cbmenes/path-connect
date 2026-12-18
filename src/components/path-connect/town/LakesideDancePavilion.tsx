import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import {
  BIRCH,
  BIRCH_SHADE,
  LAKE,
  LAKE_DARK,
  LAKE_LIGHT,
  PENNANT,
  PENNANT_DARK,
  PINE,
  PINE_DARK,
  PINE_LIGHT,
} from "./bluebird-lake";
import {
  BeachUmbrella,
  BulbRow,
  Bunting,
  FESTIVE,
  LanternString,
  PennantFlag,
  PineTree,
  RedDirt,
  SERIF,
} from "./bluebird-lake-kit";
import {
  ChippedPaint,
  CrackedPane,
  MissingShingles,
  Overgrowth,
  ScrubTuft,
  TaperedShingles,
} from "./cedar-hollow-kit";
import {
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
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
  Shrub,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
  type GlassState,
} from "./parts";

const FRESH = {
  wall: BIRCH,
  wallShade: BIRCH_SHADE,
  frieze: LAKE,
  post: BIRCH,
  trim: LAKE_DARK,
  roof: PINE_DARK,
  roofLine: "#35553a",
  roofLight: PINE,
  fascia: BIRCH,
  deck: WOOD,
  deckDark: WOOD_DARK,
  lattice: BIRCH_SHADE,
  pier: "#b9694b",
  pierDark: "#96503a",
  door: PENNANT,
  doorDark: PENNANT_DARK,
  step: WOOD_LIGHT,
  stepShade: WOOD,
  seat: WOOD_LIGHT,
  riser: WOOD,
  frame: WOOD_DARK,
  mast: "#5a6f78",
  wing: BIRCH,
  batten: BIRCH_SHADE,
  booth: BIRCH,
  boothTrim: PENNANT,
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const glassOf = (worn?: boolean): GlassState => (worn ? "grime" : "clean");

const POSTS = [60, 94, 128, 192, 226, 260] as const;
const BAYS: [number, number][] = [
  [60, 94],
  [94, 128],
  [192, 226],
  [226, 260],
];
const EAVE_BULBS: [number, number][] = [
  ...Array.from({ length: 8 }, (_, i): [number, number] => [52 + i * 10, 143]),
  ...Array.from({ length: 8 }, (_, i): [number, number] => [198 + i * 10, 143]),
];
const HIP_BULBS: [number, number][] = [
  ...Array.from({ length: 6 }, (_, i): [number, number] => [
    +(58 + i * 11).toFixed(1),
    +(133.4 - i * 7.3).toFixed(1),
  ]),
  ...Array.from({ length: 6 }, (_, i): [number, number] => [
    +(262 - i * 11).toFixed(1),
    +(133.4 - i * 7.3).toFixed(1),
  ]),
  [126, 91],
  [194, 91],
];
const PORCH_BULBS: [number, number][] = [
  [134, 160],
  [142, 155.6],
  [150, 151],
  [170, 151],
  [178, 155.6],
  [186, 160],
];

/** The covered east bleachers on the left with the floodlight mast that lights them. */
function Bleachers({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <g transform={worn ? "rotate(5 16 236)" : undefined}>
        <rect x="14.6" y="94" width="2.8" height="142" fill={p.mast} />
        <path d="M15.4 98v134" stroke="white" strokeWidth="0.6" opacity={worn ? 0.15 : 0.5} />
        <rect x="4" y="93" width="24" height="2.4" rx="1" fill={p.mast} />
        {[6, 12.4, 18.8, 25.2].map((fx, i) => {
          if (worn && i === 1) return null;
          const tilt = worn && i === 3 ? 62 : 18;
          return (
            <g key={fx} transform={`rotate(${tilt} ${fx} 92)`}>
              <rect x={fx - 2.6} y="85" width="5.2" height="6" rx="1" fill={p.mast} />
              <rect
                x={fx - 2}
                y="85.6"
                width="4"
                height="4.6"
                rx="0.8"
                fill={worn ? "#6f6a62" : GLOW_SOFT}
              />
              {worn && i === 0 && (
                <path d="M4.6 86l2.6 2.4-1 2" stroke={GRAY_LIGHT} strokeWidth="0.6" fill="none" />
              )}
            </g>
          );
        })}
        {!worn && glow && (
          <g>
            <path d="M6 92L-6 236H70L28 92z" fill={GLOW} opacity="0.16" />
            {[6, 12.4, 18.8, 25.2].map((fx) => (
              <circle key={fx} cx={fx + 1} cy="89" r="7" fill={`url(#${glow})`} />
            ))}
          </g>
        )}
        {worn && (
          <path d="M27 93c2 3 3 7 2 12" stroke={GRAY} strokeWidth="0.6" fill="none" opacity="0.8" />
        )}
      </g>
      <rect x="10" y="236" width="12" height="2" fill={SHADOW} />
      <path d="M22 236V160H58V236Z" fill={worn ? "#6f6658" : "#5b4535"} opacity="0.55" />
      <path d="M18 150L64 157V162L18 155Z" fill={p.roof} />
      <path d="M18 155L64 162" stroke={BROWN} strokeWidth="0.8" opacity="0.3" />
      {[22, 40, 58].map((x) => (
        <rect key={x} x={x - 1.4} y="155" width="2.8" height="81" fill={p.frame} />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const y = 226 - i * 11.4;
        const broken = worn && i === 3;
        return (
          <g key={i}>
            <rect x="22" y={y + 4} width="36" height="2" fill={p.riser} />
            {broken ? (
              <>
                <rect x="22" y={y} width="15" height="3.2" rx="0.6" fill={p.seat} />
                <rect
                  x="42"
                  y={y}
                  width="16"
                  height="3.2"
                  rx="0.6"
                  fill={p.seat}
                  transform={`rotate(14 42 ${y})`}
                />
              </>
            ) : (
              <rect x="22" y={y} width="36" height="3.2" rx="0.6" fill={p.seat} />
            )}
            <path
              d={`M22 ${y + 0.6}h36`}
              stroke="white"
              strokeWidth="0.5"
              opacity={worn ? 0.12 : 0.55}
            />
            {!worn && (
              <path
                d={`M27 ${y}v-1.6M35 ${y}v-1.6M45 ${y}v-1.6M53 ${y}v-1.6`}
                stroke={WOOD_DARK}
                strokeWidth="0.8"
                opacity="0.5"
              />
            )}
          </g>
        );
      })}
      <path d="M20 236L58 164" stroke={p.frame} strokeWidth="2.4" />
      <path
        d={worn ? "M19 236L21 196l3-8" : "M19 236V164"}
        stroke={p.post}
        strokeWidth="1.4"
        fill="none"
      />
      {worn && (
        <>
          <MissingShingles x={30} y={151} w={14} h={5} angle={8} />
          <Grime streaks="M24 160v60M50 162v56" />
          <ScrubTuft x={28} y={236} s={0.7} />
          <ScrubTuft x={52} y={236} s={0.6} flip />
        </>
      )}
    </g>
  );
}

/** The board-and-batten locker wing on the right with the shower window and locker door. */
function LockerWing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="262" y="170" width="54" height="66" fill={p.wing} />
      <path
        d={Array.from({ length: 8 }, (_, i) => `M${266 + i * 6.6} 170v60`).join("")}
        stroke={p.batten}
        strokeWidth="1.6"
      />
      <rect x="310" y="170" width="6" height="66" fill={BROWN} opacity="0.1" />
      <rect x="262" y="229" width="54" height="7" fill={p.pier} />
      <path d="M262 232.4h54" stroke={p.pierDark} strokeWidth="0.7" opacity="0.6" />
      <path d="M258 162L320 172V178L258 168Z" fill={p.roof} />
      <path
        d="M259 163.4L318 173"
        stroke={PINE_LIGHT}
        strokeWidth="0.8"
        opacity={worn ? 0.2 : 0.5}
      />
      <Sash x={267} y={180} w={14} h={12} frame={p.trim} state={glassOf(worn)} muntins="none">
        {!worn && (
          <>
            <rect x="267" y="180" width="14" height="12" fill={BIRCH_SHADE} />
            <path d="M270 183h3.4v-1.4" stroke={CHROME} strokeWidth="1" fill="none" />
            <path d="M271.8 183.6h3.2l-0.6 1.4h-2z" fill={CHROME} />
            <path
              d="M271.4 186l-1 5M273.4 186v5.4M275.4 186l1 5"
              stroke={LAKE}
              strokeWidth="0.6"
              strokeDasharray="1 0.8"
              opacity="0.8"
            />
            <rect x="267" y="180" width="14" height="12" fill="white" opacity="0.35" />
          </>
        )}
      </Sash>
      <rect x="265" y="193" width="18" height="2.6" rx="1" fill={p.wallShade} />
      <rect x="284" y="198" width="14" height="31" rx="1" fill={p.trim} />
      <rect x="285.6" y="200" width="10.8" height="29" fill={p.door} />
      <circle cx="291" cy="207" r="2.8" fill={p.trim} />
      <circle cx="291" cy="207" r="2" fill={worn ? "#7d786e" : LAKE_LIGHT} />
      <path d="M287.4 216h7.2M287.4 222h7.2" stroke={p.doorDark} strokeWidth="0.8" opacity="0.6" />
      <circle cx="294.6" cy="214" r="0.9" fill={worn ? GRAY : BRASS} />
      {worn ? (
        <>
          <Boards x={267} y={180} w={14} h={12} />
          <path
            d="M285.6 200l10.8 29M296.4 200l-10.8 29"
            stroke="#a99c86"
            strokeWidth="1.6"
            opacity="0.8"
          />
          <MissingShingles x={286} y={166} w={16} h={5} angle={9} />
          <Grime streaks="M270 174v50M312 176v40" flecks={[[302, 210]]} />
          <ChippedPaint
            spots={[
              [264, 204, 0.6],
              [300, 216, 0.5],
            ]}
          />
          <Overgrowth x={314} y={236} h={40} flip />
        </>
      ) : (
        <WaterPipe d="M265 236v-12h-1.6v-28" valve={[265, 228]} />
      )}
    </g>
  );
}

/** The washroom window and its hose bib at the back of the locker wing. */
function Washroom({ worn }: { worn?: boolean }) {
  return (
    <g>
      <Sash
        x={300}
        y={180}
        w={10}
        h={10}
        frame={worn ? WORN.trim : LAKE_DARK}
        state={glassOf(worn)}
        muntins="none"
      >
        {!worn && (
          <>
            <rect x="300" y="180" width="10" height="10" fill={BIRCH_SHADE} />
            <Sink x={305.4} y={188} w={7} />
          </>
        )}
      </Sash>
      <rect
        x="298"
        y="191"
        width="14"
        height="2.4"
        rx="1"
        fill={worn ? WORN.wallShade : BIRCH_SHADE}
      />
      {worn ? (
        <CrackedPane x={300} y={180} w={10} h={10} />
      ) : (
        <>
          <WaterPipe d="M313.4 236v-40h-3.4" valve={[313.4, 222]} />
          <path
            d="M313.4 230h2.6v2.4"
            stroke={BRASS}
            strokeWidth="1.2"
            fill="none"
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
}

/** The raised hall: red sandstone piers, lattice skirt, screened bays and railings. */
function Hall({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="56" y="214" width="208" height="22" fill={p.lattice} opacity="0.75" />
      <path
        d={Array.from({ length: 25 }, (_, i) => {
          const x = 56 + i * 8;
          return `M${x} 214l10 22M${x + 10} 214l-10 22`;
        }).join("")}
        stroke={p.wall}
        strokeWidth="1.2"
      />
      {[58, 92, 126, 194, 228, 262].map((px) => (
        <g key={px}>
          <rect x={px - 4} y="214" width="8" height="22" fill={p.pier} />
          <path d={`M${px - 4} 221h8M${px - 4} 228.6h8`} stroke={p.pierDark} strokeWidth="0.7" />
        </g>
      ))}
      <rect x="54" y="140" width="212" height="72" fill={p.wall} />
      <rect x="54" y="140" width="212" height="11" fill={p.frieze} />
      <path d="M54 151h212" stroke={p.trim} strokeWidth="1.4" />
      <rect x="54" y="210" width="212" height="5" fill={p.deck} />
      <path d="M54 214.4h212" stroke={p.deckDark} strokeWidth="0.8" />
      {BAYS.map(([x0, x1], i) => {
        const sx = x0 + 6;
        const w = x1 - x0 - 12;
        return (
          <g key={x0}>
            <Sash
              x={sx}
              y={156}
              w={w}
              h={31}
              frame={p.trim}
              state={worn ? "grime" : "clean"}
              muntins="grid"
            >
              {!worn && (
                <>
                  <rect x={sx} y="156" width={w} height="31" fill="#d9b88f" />
                  <rect x={sx} y="179" width={w} height="8" fill="#b98a5e" />
                  <path d={`M${sx} 179h${w}`} stroke={WOOD_DARK} strokeWidth="0.6" />
                  <path
                    d={`M${sx + w * 0.3} 156v5M${sx + w * 0.7} 156v7`}
                    stroke={BROWN}
                    strokeWidth="0.4"
                    opacity="0.6"
                  />
                  <circle
                    cx={sx + w * 0.3}
                    cy="163"
                    r="2.2"
                    fill={i % 2 ? PENNANT : GOLD}
                    opacity="0.8"
                  />
                  <circle
                    cx={sx + w * 0.7}
                    cy="165"
                    r="2.2"
                    fill={i % 2 ? LAKE_LIGHT : PENNANT}
                    opacity="0.8"
                  />
                </>
              )}
            </Sash>
            <rect x={x0 + 2} y="191" width={x1 - x0 - 4} height="3" rx="0.6" fill={p.post} />
            <rect x={x0 + 2} y="206" width={x1 - x0 - 4} height="2.4" fill={p.post} />
            <path
              d={Array.from(
                { length: Math.floor((x1 - x0 - 8) / 4) },
                (_, k) => `M${x0 + 6 + k * 4} 194v12`,
              ).join("")}
              stroke={p.post}
              strokeWidth="1.4"
            />
          </g>
        );
      })}
      {POSTS.map((px) => (
        <g key={px}>
          <rect x={px - 2.6} y="151" width="5.2" height="60" fill={p.post} />
          <rect x={px - 3.6} y="151" width="7.2" height="2.6" fill={p.wallShade} />
          <path d={`M${px + 1.4} 154v56`} stroke={BROWN} strokeWidth="0.8" opacity="0.15" />
        </g>
      ))}
      {worn ? (
        <>
          <g transform="rotate(-4 70 156)">
            <rect x="65" y="154" width="26" height="34" fill="#a99c86" />
            <path
              d="M65 160h26M65 166h26M65 172h26M65 178h26M65 184h26"
              stroke="#948670"
              strokeWidth="0.7"
            />
          </g>
          <g transform="rotate(14 200 156)">
            <rect x="198" y="155" width="22" height="30" fill="#a99c86" />
            <path
              d="M198 161h22M198 167h22M198 173h22M198 179h22"
              stroke="#948670"
              strokeWidth="0.7"
            />
          </g>
          <Boards x={100} y={156} w={22} h={31} />
          <Boards x={232} y={156} w={22} h={31} />
          <path d="M100 194l3 12M112 194l-2 6" stroke="#5b4535" strokeWidth="1.6" opacity="0.6" />
          <path d="M242 191l10 4" stroke={p.post} strokeWidth="3" strokeLinecap="round" />
          <rect x="242" y="191" width="12" height="3.4" fill="#5b4535" opacity="0.55" />
          <path d="M74 216h10l-3 8h-6zM212 220h12l-2 9h-8z" fill="#5b4535" opacity="0.6" />
          <Grime
            streaks="M66 142v66M118 144v62M206 142v64M252 144v62"
            flecks={[
              [148, 196],
              [244, 200],
            ]}
          />
          <ChippedPaint
            spots={[
              [56, 172, 0.7],
              [196, 200, 0.6],
              [262, 160, 0.5],
              [126, 182, 0.5],
            ]}
          />
          <path d="M84 146l8 2M210 145l10 3" stroke={GRAY} strokeWidth="1.4" opacity="0.4" />
        </>
      ) : (
        <path d="M56 141.4h208M56 209.6h208" stroke="white" strokeWidth="0.8" opacity="0.55" />
      )}
    </g>
  );
}

/** The ribbon microphone and talkback window in the announcer's booth. */
function BoothMic() {
  return (
    <g>
      <rect x="156" y="74" width="8" height="10" fill={GLOW_SOFT} opacity="0.7" />
      <path d="M160 84v-3" stroke={CHROME} strokeWidth="0.8" />
      <rect x="158.2" y="76" width="3.6" height="5.2" rx="1.8" fill={CHROME} />
      <path d="M158.6 77.6h2.8M158.6 79h2.8" stroke={GRAY} strokeWidth="0.4" />
      <path d="M157.6 84h4.8" stroke={CHROME} strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

/** The hipped pine-green roof with the announcer's booth cupola on the ridge. */
function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M46 141L120 92H200L274 141Z" fill={p.roof} />
      <TaperedShingles y={92} h={49} top={[120, 200]} bottom={[46, 274]} color={p.roofLine} />
      <path d="M46 141L120 92M274 141L200 92" stroke={p.roofLine} strokeWidth="2" />
      <path d="M50 138L121 92.8" stroke={p.roofLight} strokeWidth="1" opacity={worn ? 0.2 : 0.6} />
      <rect x="44" y="139" width="232" height="4" rx="1" fill={p.fascia} />
      <rect x="140" y="68" width="40" height="24" fill={p.booth} />
      <rect x="140" y="88" width="40" height="4" fill={p.boothTrim} />
      {[144, 156, 168].map((x) => (
        <Sash
          key={x}
          x={x}
          y={74}
          w={8}
          h={10}
          frame={p.trim}
          state={glassOf(worn)}
          muntins="none"
        />
      ))}
      <path d="M135 69L160 52L185 69Z" fill={p.roof} />
      <path d="M135 69L160 52L185 69" stroke={p.roofLine} strokeWidth="1.4" fill="none" />
      <rect x="134" y="67.6" width="52" height="2.6" rx="1" fill={p.fascia} />
      <rect x="159.3" y="36" width="1.4" height="17" fill={worn ? GRAY : BRASS} />
      <circle cx="160" cy="35.6" r="1.6" fill={worn ? GRAY : GOLD} />
      {worn ? (
        <>
          <PennantFlag x={160.7} y={38} w={14} h={7} worn />
          <Boards x={144} y={74} w={8} h={10} />
          <CrackedPane x={168} y={74} w={8} h={10} />
          <MissingShingles x={70} y={124} w={20} h={8} angle={-30} />
          <MissingShingles x={210} y={108} w={18} h={7} angle={30} />
          <MissingShingles x={150} y={58} w={10} h={4} angle={-30} />
          <path d="M120 96l6 6-4 5M228 126l-5 6" stroke={GRAY} strokeWidth="0.9" fill="none" />
          <Grime streaks="M144 72v16M176 70v18" />
        </>
      ) : (
        <PennantFlag x={160.7} y={38} w={16} h={8} />
      )}
    </g>
  );
}

/** The gabled entry porch: steps up to the deck and the red double doors into the foyer. */
function Foyer({ p, worn, glow }: { p: Paint; worn?: boolean; glow?: string }) {
  return (
    <g>
      <rect x="132" y="160" width="56" height="52" fill={p.wallShade} />
      {!worn && glow && <GlowSpot cx={160} cy={186} r={30} glow={glow} />}
      <rect x="143" y="164.6" width="34" height="6" rx="1" fill={p.trim} />
      <rect x="145" y="165.6" width="30" height="4" fill={worn ? "#7d786e" : GLOW_SOFT} />
      <path d="M152.6 165.6v4M160 165.6v4M167.4 165.6v4" stroke={p.trim} strokeWidth="0.8" />
      <rect x="143" y="171" width="34" height="41" fill={p.trim} />
      <rect x="145" y="172.6" width="14.4" height="39.4" fill={p.door} />
      <rect x="160.6" y="172.6" width="14.4" height="39.4" fill={p.door} />
      {[145, 160.6].map((x) => (
        <g key={x}>
          <rect
            x={x + 2.6}
            y="176"
            width="9.2"
            height="14"
            rx="1"
            fill={worn ? "#7d786e" : GLOW_SOFT}
          />
          {!worn && (
            <rect x={x + 2.6} y="184" width="9.2" height="6" fill={GLOW_DEEP} opacity="0.35" />
          )}
          <path d={`M${x + 7.2} 176v14M${x + 2.6} 183h9.2`} stroke={p.doorDark} strokeWidth="0.7" />
          <rect
            x={x + 2.6}
            y="194"
            width="9.2"
            height="14"
            rx="1"
            fill="none"
            stroke={p.doorDark}
            strokeWidth="0.8"
          />
        </g>
      ))}
      <circle cx="157.6" cy="196" r="0.9" fill={worn ? GRAY : BRASS} />
      <circle cx="162.4" cy="196" r="0.9" fill={worn ? GRAY : BRASS} />
      {[134, 186].map((x) => (
        <g key={x}>
          <rect x={x - 2.6} y="162" width="5.2" height="50" fill={p.post} />
          <rect x={x - 3.6} y="208" width="7.2" height="4" fill={p.wallShade} />
        </g>
      ))}
      <path d="M131 163L160 146.6L189 163Z" fill={p.wall} />
      {!worn &&
        Array.from({ length: 7 }, (_, i) => {
          const a = Math.PI * (0.12 + (i * 0.76) / 6);
          return (
            <path
              key={i}
              d={`M160 162.6L${(160 - Math.cos(a) * 20).toFixed(2)} ${(162.6 - Math.sin(a) * 10.6).toFixed(2)}`}
              stroke={i % 2 ? PENNANT : LAKE}
              strokeWidth="1.6"
              opacity="0.85"
            />
          );
        })}
      <circle cx="160" cy="162" r="3" fill={worn ? GRAY_LIGHT : GOLD} />
      <path
        d="M125 165L160 144.6L195 165"
        stroke={p.roof}
        strokeWidth="5"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M126.4 162.6L160 143"
        stroke={p.roofLight}
        strokeWidth="0.8"
        opacity={worn ? 0.2 : 0.6}
      />
      <rect x="130" y="162.6" width="60" height="2.4" fill={p.fascia} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x={138 - i * 3}
            y={212 + i * 8}
            width={44 + i * 6}
            height="8"
            fill={i % 2 ? p.stepShade : p.step}
          />
          <path
            d={`M${138 - i * 3} ${212.6 + i * 8}h${44 + i * 6}`}
            stroke="white"
            strokeWidth="0.6"
            opacity={worn ? 0.15 : 0.5}
          />
        </g>
      ))}
      <path d="M135 212l-8 24M185 212l8 24" stroke={p.post} strokeWidth="1.8" />
      <path d="M131 210v26M189 210v26" stroke={p.post} strokeWidth="2.2" />
      <Lantern x={139} y={174} lit={!worn} glow={glow} s={0.62} />
      <g transform="translate(362 0) scale(-1 1)">
        <Lantern x={181} y={174} lit={!worn} glow={glow} s={0.62} />
      </g>
      <Pendant x={160} y={165} len={0} lit={!worn} />
      {worn && (
        <>
          <Boards x={146} y={176} w={28} h={34} />
          <path d="M156 196h8" stroke={GRAY} strokeWidth="1.2" strokeDasharray="1.4 0.8" />
          <rect x="158.4" y="196.4" width="3.2" height="3.6" rx="0.8" fill={GRAY} />
          <path d="M140 220h14l-2 7h-10z" fill="#5b4535" opacity="0.75" />
          <path d="M185 212l9 22" stroke={GRAY_LIGHT} strokeWidth="1.8" />
          <path d="M150 148l4 4-2 4M170 150l-2 6" stroke={GRAY} strokeWidth="0.8" fill="none" />
          <g transform="rotate(-8 160 192)">
            <path d="M154 186l6 -5 6 5" stroke={GRAY} strokeWidth="0.5" fill="none" />
            <rect x="149" y="186" width="22" height="9" rx="1" fill={CREAM_SHADE} />
            <text
              x="160"
              y="192.4"
              textAnchor="middle"
              fontSize="4.2"
              fontWeight="800"
              letterSpacing="0.2"
              fill={PENNANT_DARK}
              fontFamily="inherit"
            >
              CLOSED
            </text>
          </g>
        </>
      )}
    </g>
  );
}

function SignBoard({ x = 160, y = 119 }: { x?: number; y?: number }) {
  return (
    <g>
      <path d={`M${x - 50} ${y + 11}v8M${x + 50} ${y + 11}v8`} stroke={WOOD_DARK} strokeWidth="2" />
      <rect x={x - 68} y={y - 11} width="136" height="22" rx="3" fill={BIRCH} />
      <rect x={x - 65.4} y={y - 8.4} width="130.8" height="16.8" rx="2" fill={LAKE_DARK} />
      <path d={`M${x - 63} ${y - 6.6}h126`} stroke={LAKE} strokeWidth="0.8" opacity="0.8" />
    </g>
  );
}

/** A little painted bluebird in flight, centered on (`x`, `y`). */
function PaintedBird({ x, y, s = 1, flip }: { x: number; y: number; s?: number; flip?: boolean }) {
  const blue = "#4a86c8";
  const breast = "#e88a4e";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M-5 0c1-3 4-4 7-3l3-3c0 3-1 5-2 6 1 1 1 3-1 4-3 1-6 0-7-4z" fill={blue} />
      <path d="M-3 1c1 2 3 3 5 2-1 1-3 1-5 0z" fill={breast} />
      <path d="M-5 0l-3-1 2 2z" fill={blue} />
      <circle cx="-2.6" cy="-1.2" r="0.5" fill={BROWN} />
      <path d="M-5.6 -0.4l-1.6 0.4" stroke={GOLD} strokeWidth="0.6" />
    </g>
  );
}

function SignLettering({ worn }: { worn?: boolean }) {
  if (worn) {
    return (
      <text
        x="160"
        y="123"
        textAnchor="middle"
        fontSize="9.4"
        fontWeight="800"
        letterSpacing="0.5"
        fill={GRAY_LIGHT}
        opacity="0.7"
        fontFamily={SERIF}
      >
        DANCE PAV<tspan fillOpacity="0.18">I</tspan>LIO
        <tspan dy="2.4" rotate="16">
          N
        </tspan>
      </text>
    );
  }
  return (
    <text
      x="160"
      y="122.4"
      textAnchor="middle"
      fontSize="9.4"
      fontWeight="800"
      letterSpacing="0.5"
      fill={CREAM_LIGHT}
      fontFamily={SERIF}
    >
      DANCE PAVILION
    </text>
  );
}

const WALK = "M18 236H304L314 252H8Z";

function Boardwalk({ worn }: { worn?: boolean }) {
  return (
    <g>
      <path d={WALK} fill={worn ? "#bfae92" : WOOD_LIGHT} />
      <path
        d={Array.from({ length: 26 }, (_, i) => {
          const x = 26 + i * 11;
          return `M${x} 236L${(x + (x - 160) * 0.06).toFixed(1)} 252`;
        }).join("")}
        stroke={worn ? "#9a8a72" : WOOD}
        strokeWidth="0.8"
      />
      <path d="M18 236H304" stroke={worn ? GRAY : WOOD_DARK} strokeWidth="1.2" />
      <path d="M8 252H314" stroke={worn ? GRAY : WOOD_DARK} strokeWidth="1.4" />
    </g>
  );
}

function WornStreet({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g>
      <Boardwalk worn />
      <path d="M70 237h11l1 14H68zM228 238h10l2 13h-11z" fill="#5b4535" opacity="0.7" />
      <path d="M118 240l14 6M260 244l-10 4" stroke={GRAY} strokeWidth="0.8" />
      <g {...clutter}>
        <RedDirt x={40} y={244} rx={18} ry={4} />
        <RedDirt x={280} y={246} rx={14} ry={3.4} />
        <g transform="rotate(-5 160 119)">
          <path d="M110 130v8M210 126v10" stroke={GRAY} strokeWidth="2" />
          <rect x="92" y="108" width="136" height="22" rx="3" fill="#cfc6b6" />
          <rect x="94.6" y="110.6" width="130.8" height="16.8" rx="2" fill="#7f8c94" />
          <ChippedPaint
            spots={[
              [98, 112, 0.6],
              [212, 119, 0.5],
            ]}
          />
          <SignLettering worn />
        </g>
        <Bunting
          x1={46}
          y1={146}
          x2={274}
          y2={146}
          sag={4}
          count={22}
          size={6}
          colors={FESTIVE}
          torn={1}
        />
        <LanternString x1={64} y1={152} x2={124} y2={152} sag={6} count={4} lit={false} torn={1} />
        <LanternString x1={196} y1={152} x2={256} y2={152} sag={7} count={4} lit={false} torn={1} />
        <g transform="translate(100 248) rotate(80)">
          <text x="0" y="0" fontSize="9" fontWeight="800" fill="#cfc6b6" fontFamily={SERIF}>
            I
          </text>
        </g>
        <path d="M202 248l12-3 2 3-12 3z" fill="#a99c86" />
        <ScrubTuft x={60} y={238} s={0.8} />
        <ScrubTuft x={128} y={238} s={0.6} flip />
        <ScrubTuft x={196} y={238} s={0.7} />
        <ScrubTuft x={252} y={238} s={0.8} flip />
        <ScrubTuft x={300} y={240} s={0.7} />
        <ScrubTuft x={16} y={242} s={0.8} flip />
        <BeachUmbrella x={296} y={250} s={0.6} furled tilt={24} />
      </g>
    </g>
  );
}

function SandwichBoard({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="9" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 7} ${y}l2-18h10l2 18`} stroke={WOOD_DARK} strokeWidth="1.4" fill="none" />
      <rect x={x - 7.4} y={y - 19} width="14.8" height="13.4" rx="1" fill={PENNANT} />
      <rect x={x - 6.4} y={y - 18} width="12.8" height="11.4" rx="0.8" fill={BIRCH} />
      <text
        x={x}
        y={y - 13.4}
        textAnchor="middle"
        fontSize="3.4"
        fontWeight="800"
        fill={PENNANT_DARK}
        fontFamily="inherit"
      >
        DANCE
      </text>
      <text
        x={x}
        y={y - 9.2}
        textAnchor="middle"
        fontSize="2.8"
        fontWeight="800"
        fill={LAKE_DARK}
        fontFamily="inherit"
      >
        TONIGHT
      </text>
    </g>
  );
}

function FreshStreet({ glow }: { glow: string }) {
  return (
    <g>
      <Boardwalk />
      <path d="M20 237h282" stroke="white" strokeWidth="0.8" opacity="0.5" />
      {BAYS.map(([x0, x1]) => (
        <g key={x0}>
          <GlowSpot cx={(x0 + x1) / 2} cy={172} r={22} glow={glow} />
          <rect x={x0 + 6} y="156" width={x1 - x0 - 12} height="31" fill={GLOW} opacity="0.28" />
        </g>
      ))}
      <SignBoard x={160} y={119} />
      <PaintedBird x={102} y={119} s={0.9} flip />
      <PaintedBird x={218} y={119} s={0.9} />
      <SignLettering />
      <BulbRow points={EAVE_BULBS} lit glow={glow} r={1.5} />
      <BulbRow points={HIP_BULBS} lit glow={glow} r={1.3} />
      <BulbRow points={PORCH_BULBS} lit glow={glow} r={1.2} />
      <LanternString x1={64} y1={152} x2={124} y2={152} sag={4} count={4} lit glow={glow} />
      <LanternString x1={196} y1={152} x2={256} y2={152} sag={4} count={4} lit glow={glow} />
      <Bunting x1={20} y1={151} x2={62} y2={158} sag={2} count={6} size={5} colors={FESTIVE} />
      <Bunting x1={262} y1={170} x2={314} y2={177} sag={2} count={7} size={5} colors={FESTIVE} />
      <AlarmBell x={291} y={189} s={0.5} />
      <SandwichBoard x={112} y={250} />
      <Shrub x={44} y={248} r={7} flowers={[PENNANT, GOLD]} />
      <Shrub x={208} y={248} r={6} flowers={[GOLD, PENNANT_DARK]} />
      <BeachUmbrella x={296} y={252} s={0.62} a={PENNANT} b={BIRCH} />
      <PineTree x={6} y={252} scale={0.6} />
    </g>
  );
}

/**
 * Building 11, the first of Bluebird Lake: a 1920s lakeside dance pavilion raised on red sandstone
 * piers, with screened dance-hall bays, a hipped pine-green roof crowned by the announcer's booth,
 * a gabled foyer with red double doors, covered east bleachers under a floodlight mast and a
 * board-and-batten locker wing. Restored, bulbs light the whole roofline, paper lanterns glow
 * along the bays and the DANCE PAVILION sign shines over a warm-lit hall.
 */
export function LakesideDancePavilion({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <BuildingSvg name="Lakeside Dance Pavilion" ids={ids} svg={svg}>
      <LockerWing p={WORN} worn />
      <Washroom worn />
      <g {...until(1)}>
        <Bleachers p={WORN} worn />
      </g>
      <Hall p={WORN} worn />
      <Roof p={WORN} worn />
      <Foyer p={WORN} worn />
      <BulbRow points={EAVE_BULBS} lit={false} r={1.5} />
      <BulbRow points={HIP_BULBS} lit={false} r={1.3} />

      <g {...overlay(3)}>
        <LockerWing p={FRESH} />
      </g>
      <g {...overlay(4)}>
        <Washroom />
      </g>
      <g {...overlay(1)}>
        <Bleachers p={FRESH} glow={glow} />
      </g>
      <g {...overlay(5)}>
        <Hall p={FRESH} />
        <SpeakerHorn x={57} y={160} dir={-1} s={0.62} />
      </g>
      <g {...overlay(6)}>
        <Roof p={FRESH} />
        <BulbRow points={EAVE_BULBS} lit={false} r={1.5} />
        <BulbRow points={HIP_BULBS} lit={false} r={1.3} />
        <BoothMic />
        <SoundWaves x={184} y={78} s={0.5} />
      </g>
      <g {...overlay(2)}>
        <Foyer p={FRESH} glow={glow} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={77} y={157.6} r={2.6} />
      </g>

      <WornStreet clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <FreshStreet glow={glow} />
      </g>
    </BuildingSvg>
  );
}
