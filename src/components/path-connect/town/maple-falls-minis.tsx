import type { SVGProps } from "react";
import { PicketFence } from "./kit";
import {
  BRASS,
  BRICK,
  BRICK_DARK,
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
  GOLD_DARK,
  GRIME,
  LAWN,
  MAPLE,
  MAPLE_DARK,
  mix,
  PUMPKIN,
  restoring,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  SHADOW,
  WOOD,
  WOOD_DARK,
} from "./palette";

/**
 * Stand-in miniatures for Maple Falls buildings 2–5. Each shares the `HendersonCottage` contract
 * (`0 0 320 280` viewBox, `completedJobs` 0–8) so the full building components can replace them
 * one for one.
 */
export interface MiniBuildingProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  completedJobs: number;
}

function look(completedJobs: number) {
  const jobs = Math.max(0, Math.min(8, Math.floor(completedJobs)));
  const t = jobs / 8;
  return { jobs, t, done: jobs === 8, c: (hex: string) => restoring(hex, t) };
}

type Look = ReturnType<typeof look>;

function Ground({ c }: { c: Look["c"] }) {
  return (
    <>
      <ellipse cx="160" cy="259" rx="150" ry="12" fill={SHADOW} />
      <ellipse cx="160" cy="252" rx="148" ry="22" fill={c(LAWN)} />
    </>
  );
}

function Pane({
  x,
  y,
  w,
  h,
  lit,
  boarded,
  l,
  cross = true,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  lit: boolean;
  boarded?: boolean;
  l: Look;
  cross?: boolean;
}) {
  return (
    <g>
      <rect x={x - 2.5} y={y - 2.5} width={w + 5} height={h + 5} rx="1.6" fill={l.c(CREAM_LIGHT)} />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="1"
        fill={lit ? GLOW_SOFT : mix(GRIME, "#d3e8e3", l.t)}
      />
      {lit && (
        <rect x={x} y={y + h * 0.62} width={w} height={h * 0.38} fill={GLOW_DEEP} opacity="0.35" />
      )}
      {cross && (
        <path
          d={`M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`}
          stroke={l.c(CREAM_LIGHT)}
          strokeWidth="2"
        />
      )}
      <path
        d={`M${x + 2} ${y + h - 3}l${Math.min(w, h) * 0.4} -${Math.min(w, h) * 0.6}`}
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.4"
      />
      {boarded && (
        <>
          <rect
            x={x - 3}
            y={y + h * 0.25}
            width={w + 6}
            height="5"
            rx="1"
            fill="#b5a892"
            transform={`rotate(-12 ${x + w / 2} ${y + h * 0.3})`}
          />
          <rect
            x={x - 3}
            y={y + h * 0.62}
            width={w + 6}
            height="5"
            rx="1"
            fill="#a99c86"
            transform={`rotate(10 ${x + w / 2} ${y + h * 0.66})`}
          />
        </>
      )}
    </g>
  );
}

function Tufts({ xs, y }: { xs: number[]; y: number }) {
  return (
    <g>
      {xs.map((x) => (
        <path
          key={x}
          d={`M${x} ${y}c-1-5-3-8-6-10 2 3 3 6 3 10zM${x} ${y}c1-6 3-10 6-12-1 4-2 8-3 12zM${x - 0.6} ${y}c0-5 1-9 2-12 1 4 0 8-1 12z`}
          fill="#a59f84"
        />
      ))}
    </g>
  );
}

function Blooms({ spots }: { spots: [number, number, number][] }) {
  const colors = [MAPLE, GOLD, CORAL, PUMPKIN];
  return (
    <g>
      {spots.map(([x, y, r], i) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y + 1} rx={r * 1.1} ry={r * 0.3} fill={SHADOW} />
          <path d={`M${x - r} ${y}a${r} ${r * 0.85} 0 0 1 ${r * 2} 0z`} fill={SAGE} />
          <path
            d={`M${x - r * 0.5} ${y - r * 0.5}q${r * 0.3} -${r * 0.3} ${r * 0.6} -${r * 0.34}`}
            stroke={SAGE_LIGHT}
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx={x - r * 0.4} cy={y - r * 0.5} r={r * 0.22} fill={colors[i % 4]} />
          <circle cx={x + r * 0.35} cy={y - r * 0.6} r={r * 0.22} fill={colors[(i + 1) % 4]} />
        </g>
      ))}
    </g>
  );
}

const litCount = (l: Look, windows: number) => Math.round(l.t * windows);

/** Building 2: a two-story gable-front farmhouse with a full porch and a mailbox at the walk. */
export function MillerHouse({ completedJobs, ...svg }: MiniBuildingProps) {
  const l = look(completedJobs);
  const { c } = l;
  const lit = litCount(l, 5);
  const roof = c("#8a5a3c");
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label={`Miller House, ${l.jobs} of 8 jobs done`}
      {...svg}
    >
      <Ground c={c} />
      <rect x="186" y="64" width="16" height="34" fill={c(BRICK)} />
      <rect x="197" y="64" width="5" height="34" fill={c(BRICK_DARK)} opacity="0.7" />
      <rect x="183" y="60" width="22" height="5" rx="1.4" fill={c(BRICK_DARK)} />
      <path d="M108 118L164 68L220 118V236H108Z" fill={c(SAGE_LIGHT)} />
      <path
        d={Array.from({ length: 14 }, (_, i) => `M108 ${128 + i * 8}h112`).join("")}
        stroke={c("#90a77b")}
        strokeWidth="1.1"
      />
      <rect x="108" y="118" width="5" height="118" fill={c(CREAM_LIGHT)} />
      <rect x="215" y="118" width="5" height="118" fill={c(CREAM_SHADE)} />
      <path d="M96 122L164 58L232 122H218L164 72L110 122Z" fill={roof} />
      <path d="M164 58L232 122H218L164 72Z" fill={c(BROWN)} opacity="0.35" />
      <path
        d="M102 116L160 62"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.35"
      />
      <circle cx="164" cy="98" r="10" fill={c(CREAM_LIGHT)} />
      <circle cx="164" cy="98" r="7.4" fill={lit >= 5 ? GLOW_SOFT : mix(GRIME, "#d3e8e3", l.t)} />
      <path d="M164 90.6v14.8M156.6 98h14.8" stroke={c(CREAM_LIGHT)} strokeWidth="1.6" />
      <Pane x={124} y={130} w={20} h={26} lit={lit >= 3} l={l} />
      <Pane x={184} y={130} w={20} h={26} lit={lit >= 4} l={l} boarded={l.jobs < 3} />
      <path d="M100 168H228L236 182H92Z" fill={roof} />
      <rect x="92" y="181" width="144" height="5" rx="1" fill={c(CREAM_LIGHT)} />
      <Pane x={118} y={194} w={22} h={26} lit={lit >= 1} l={l} />
      <Pane x={190} y={194} w={22} h={26} lit={lit >= 2} l={l} />
      <rect x="152" y="188" width="24" height="42" rx="1.4" fill={c(CREAM_LIGHT)} />
      <rect x="155" y="191" width="18" height="39" fill={c(GOLD)} />
      <rect
        x="158"
        y="195"
        width="12"
        height="10"
        rx="1"
        fill={lit >= 1 ? GLOW_SOFT : mix(GRIME, "#d3e8e3", l.t)}
      />
      <circle cx="170" cy="213" r="1.6" fill={c(BRASS)} />
      {[100, 146, 178, 224].map((x) => (
        <rect key={x} x={x} y="186" width="5" height="42" fill={c(CREAM_LIGHT)} />
      ))}
      <path
        d="M105 210h41M183 210h41M105 226h41M183 226h41"
        stroke={c(CREAM_LIGHT)}
        strokeWidth="2.4"
      />
      <path
        d="M110 210v16M116 210v16M122 210v16M128 210v16M134 210v16M140 210v16M188 210v16M194 210v16M200 210v16M206 210v16M212 210v16M218 210v16"
        stroke={c(CREAM_SHADE)}
        strokeWidth="1.4"
      />
      <rect x="94" y="228" width="140" height="8" rx="1.4" fill={c(WOOD)} />
      <rect x="94" y="233" width="140" height="3" fill={c(WOOD_DARK)} />
      <rect x="150" y="236" width="28" height="6" rx="1" fill={c(WOOD)} />
      {l.done ? (
        <Blooms
          spots={[
            [104, 240, 10],
            [124, 241, 8],
            [204, 241, 8],
            [224, 240, 10],
          ]}
        />
      ) : (
        <Tufts xs={[104, 120, 132, 196, 212, 226].slice(0, 6 - Math.floor(l.jobs / 2))} y={240} />
      )}
      <PicketFence x={18} y={256} length={122} height={12} color={c(CREAM_LIGHT)} />
      <PicketFence x={188} y={256} length={114} height={12} color={c(CREAM_LIGHT)} />
      <g transform={`rotate(${l.jobs === 0 ? 9 : 0} 268 250)`}>
        <rect x="266" y="216" width="4" height="34" fill={c(WOOD)} />
        <path d="M256 206h24v12h-24z" fill={c(SAGE)} />
        <path d="M256 206a12 6 0 0 1 24 0z" fill={c(SAGE)} />
        <path d="M280 206v12h-4v-12a4 6 0 0 1 4 0z" fill={c(SAGE_DARK)} opacity="0.5" />
        <rect x="278" y={l.jobs >= 4 ? 196 : 206} width="2.4" height="10" fill={c(MAPLE)} />
        <text
          x="267"
          y="215.4"
          textAnchor="middle"
          fontSize="5"
          fontWeight="800"
          fill={c(CREAM_LIGHT)}
          fontFamily="inherit"
        >
          MILLER
        </text>
      </g>
    </svg>
  );
}

/** Building 3: the corner grocery, a striped awning over two produce windows. */
export function CornerGrocery({ completedJobs, ...svg }: MiniBuildingProps) {
  const l = look(completedJobs);
  const { c } = l;
  const lit = litCount(l, 5);
  const stripes = 12;
  const sw = 188 / stripes;
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label={`Corner Grocery, ${l.jobs} of 8 jobs done`}
      {...svg}
    >
      <Ground c={c} />
      <rect x="60" y="100" width="200" height="136" fill={c(CREAM)} />
      <rect x="244" y="100" width="16" height="136" fill={c(CREAM_SHADE)} />
      <path d="M54 104h212v-10h-56v-12h-100v12h-56z" fill={c(MAPLE)} />
      <path
        d="M58 96.6h50M212 96.6h50M114 84.6h92"
        stroke={c(CORAL)}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.8"
      />
      <g transform={`rotate(${l.jobs === 0 ? -5 : 0} 160 78)`}>
        <rect x="100" y="62" width="120" height="28" rx="5" fill={c(MAPLE_DARK)} />
        <rect x="103" y="65" width="114" height="22" rx="3.6" fill={c(CREAM_LIGHT)} />
        <text
          x="160"
          y="81.4"
          textAnchor="middle"
          fontSize="15"
          fontWeight="800"
          textLength="92"
          lengthAdjust="spacingAndGlyphs"
          fill={l.jobs === 0 ? mix(GRIME, MAPLE, 0.3) : c(MAPLE)}
          fontFamily="Fraunces, Georgia, serif"
        >
          GROCERY
        </text>
      </g>
      {[92, 149, 206].map((x, i) => (
        <Pane key={x} x={x} y={110} w={22} h={22} lit={lit >= 3 + i} l={l} />
      ))}
      {Array.from({ length: stripes }, (_, i) => {
        if (l.jobs < 4 && i === 8) return null;
        const x = 66 + i * sw;
        return (
          <g key={i}>
            <rect x={x} y="140" width={sw} height="22" fill={i % 2 ? c(CREAM_LIGHT) : c(MAPLE)} />
            <circle cx={x + sw / 2} cy="162" r={sw / 2} fill={i % 2 ? c(CREAM_LIGHT) : c(MAPLE)} />
          </g>
        );
      })}
      <rect x="62" y="136" width="196" height="5" rx="2" fill={c(MAPLE_DARK)} />
      {l.jobs < 4 && (
        <path
          d={`M${66 + 8 * sw} 141h${sw}l-3 18-${sw - 4} 4z`}
          fill={c(CREAM_LIGHT)}
          opacity="0.85"
        />
      )}
      {[74, 184].map((x, i) => (
        <g key={x}>
          <Pane x={x} y={174} w={62} h={42} lit={lit >= 1 + i} l={l} cross={false} />
          <rect x={x} y="204" width="62" height="3" fill={c(WOOD)} />
          {Array.from({ length: Math.round(l.t * 7) }, (_, k) => (
            <circle
              key={k}
              cx={x + 8 + k * 7.6}
              cy="200"
              r="3.4"
              fill={k % 2 ? c(GOLD) : c(MAPLE)}
            />
          ))}
        </g>
      ))}
      <rect x="146" y="168" width="28" height="62" rx="1.4" fill={c(CREAM_LIGHT)} />
      <rect x="149" y="171" width="22" height="59" fill={c(SAGE)} />
      <rect
        x="152"
        y="175"
        width="16"
        height="22"
        rx="1"
        fill={lit >= 1 ? GLOW_SOFT : mix(GRIME, "#d3e8e3", l.t)}
      />
      <circle cx="167" cy="210" r="1.6" fill={c(BRASS)} />
      <rect x="56" y="228" width="208" height="8" fill={c("#d9c7a8")} />
      {[78, 216].map((x, i) => (
        <g key={x}>
          <rect x={x} y="218" width="28" height="12" rx="1" fill={c(WOOD)} />
          <path d={`M${x} 222h28M${x} 226h28`} stroke={c(WOOD_DARK)} strokeWidth="1" />
          {l.done &&
            [5, 12, 19, 25].map((dx) => (
              <circle key={dx} cx={x + dx} cy="216" r={i ? 4 : 3.4} fill={i ? PUMPKIN : MAPLE} />
            ))}
        </g>
      ))}
      {!l.done && <Tufts xs={[64, 120, 196, 254].slice(0, 4 - Math.floor(l.jobs / 2))} y={238} />}
    </svg>
  );
}

/** Building 4: a gold craftsman bungalow with a shed dormer, tapered porch columns and an oak. */
export function OakStreetHouse({ completedJobs, ...svg }: MiniBuildingProps) {
  const l = look(completedJobs);
  const { c } = l;
  const lit = litCount(l, 4);
  const roof = c("#7d6a58");
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label={`Oak Street House, ${l.jobs} of 8 jobs done`}
      {...svg}
    >
      <Ground c={c} />
      <g>
        <ellipse cx="282" cy="238" rx="22" ry="5" fill={SHADOW} />
        <path d="M278 238l1.4-46h5.2l1.4 46z" fill={c(WOOD_DARK)} />
        <circle cx="270" cy="182" r="20" fill={c(SAGE_DARK)} />
        <circle cx="294" cy="180" r="19" fill={c(SAGE_DARK)} />
        <circle cx="282" cy="164" r="22" fill={c(SAGE)} />
        <circle cx="268" cy="176" r="14" fill={c(SAGE)} />
        <circle cx="296" cy="174" r="13" fill={c(GOLD)} />
        <path
          d="M268 156a20 20 0 0 1 12-10"
          stroke={c(SAGE_LIGHT)}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
      <rect x="74" y="146" width="172" height="90" fill={c(GOLD)} />
      <path
        d={Array.from({ length: 10 }, (_, i) => `M74 ${154 + i * 8}h172`).join("")}
        stroke={c(GOLD_DARK)}
        strokeWidth="1.1"
        opacity="0.6"
      />
      <rect x="140" y="94" width="40" height="28" fill={c(GOLD)} />
      <Pane x={148} y={100} w={24} h={14} lit={lit >= 4} l={l} />
      <path d="M134 98L180 86L190 98Z" fill={roof} />
      <path d="M54 154L104 102H140V122H180V102H216L266 154Z" fill={roof} />
      <path d="M216 102L266 154H250L210 110Z" fill={c(BROWN)} opacity="0.3" />
      <path
        d="M60 150L102 106"
        stroke="white"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.3"
      />
      <rect x="52" y="150" width="216" height="6" rx="2" fill={c(CREAM_LIGHT)} />
      <rect x="74" y="156" width="172" height="4" fill={SHADOW} />
      <Pane x={92} y={172} w={44} h={30} lit={lit >= 1} l={l} boarded={l.jobs < 2} />
      <Pane x={184} y={172} w={44} h={30} lit={lit >= 2} l={l} />
      <rect x="148" y="178" width="24" height="52" rx="1.4" fill={c(CREAM_LIGHT)} />
      <rect x="151" y="181" width="18" height="49" fill={c(MAPLE)} />
      <path d="M154 186h12v8h-12z" fill={lit >= 3 ? GLOW_SOFT : mix(GRIME, "#d3e8e3", l.t)} />
      <circle cx="166" cy="208" r="1.6" fill={c(BRASS)} />
      {[80, 240].map((x) => (
        <g key={x}>
          <path d={`M${x - 5} 210h10l-2-54h-6z`} fill={c(CREAM_LIGHT)} />
          <rect x={x - 8} y="208" width="16" height="28" rx="1.4" fill={c("#c9b9a0")} />
          <path
            d={`M${x - 8} 216h16M${x - 8} 224h16M${x} 208v8M${x - 4} 216v8M${x + 4} 224v8`}
            stroke={c("#a89a82")}
            strokeWidth="1"
          />
        </g>
      ))}
      <rect x="70" y="228" width="180" height="8" rx="1.4" fill={c(WOOD)} />
      <rect x="146" y="236" width="28" height="6" rx="1" fill={c(WOOD)} />
      {l.done ? (
        <Blooms
          spots={[
            [100, 240, 9],
            [124, 241, 8],
            [196, 241, 8],
            [220, 240, 9],
          ]}
        />
      ) : (
        <Tufts xs={[96, 114, 130, 190, 206, 222].slice(0, 6 - Math.floor(l.jobs / 2))} y={240} />
      )}
      <PicketFence x={14} y={256} length={126} height={12} color={c(CREAM_LIGHT)} />
      <PicketFence x={180} y={256} length={124} height={12} color={c(CREAM_LIGHT)} />
    </svg>
  );
}

/** Building 5: the coral Main Street bakery, a scalloped awning and a cake in the window. */
export function MainStreetBakery({ completedJobs, ...svg }: MiniBuildingProps) {
  const l = look(completedJobs);
  const { c } = l;
  const lit = litCount(l, 4);
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label={`Main Street Bakery, ${l.jobs} of 8 jobs done`}
      {...svg}
    >
      <Ground c={c} />
      <rect x="92" y="64" width="136" height="172" fill={c(CORAL)} />
      <rect x="216" y="64" width="12" height="172" fill={c(CORAL_DARK)} opacity="0.5" />
      <path
        d={Array.from({ length: 9 }, (_, i) => `M92 ${74 + i * 8}h136`).join("")}
        stroke={c(CORAL_DARK)}
        strokeWidth="1"
        opacity="0.3"
      />
      <rect x="86" y="56" width="148" height="10" rx="1.4" fill={c(CREAM_LIGHT)} />
      <path
        d={Array.from({ length: 18 }, (_, i) => `M${90 + i * 8} 66v3`).join("")}
        stroke={c(CREAM_LIGHT)}
        strokeWidth="3"
      />
      {[110, 182].map((x, i) => (
        <g key={x}>
          <Pane x={x} y={78} w={28} h={34} lit={lit >= 3 + i} l={l} />
          {l.done && (
            <>
              <rect x={x - 4} y="114" width="36" height="5" rx="1.4" fill={MAPLE} />
              {[0, 7, 14, 21, 28].map((dx, k) => (
                <circle key={dx} cx={x + dx} cy="112.6" r="2.6" fill={k % 2 ? GOLD : CORAL_LIGHT} />
              ))}
            </>
          )}
        </g>
      ))}
      <g transform={`rotate(${l.jobs === 0 ? 4 : 0} 160 133)`}>
        <rect x="102" y="120" width="116" height="26" rx="4" fill={c(SAGE_DARK)} />
        <rect x="105" y="123" width="110" height="20" rx="3" fill={c(CREAM_LIGHT)} />
        <text
          x="160"
          y="138.6"
          textAnchor="middle"
          fontSize="16"
          fontStyle="italic"
          fontWeight="700"
          textLength="66"
          lengthAdjust="spacingAndGlyphs"
          fill={l.jobs === 0 ? mix(GRIME, MAPLE, 0.3) : c(MAPLE)}
          fontFamily="Fraunces, Georgia, serif"
        >
          Bakery
        </text>
      </g>
      {Array.from({ length: 10 }, (_, i) => {
        const x = 98 + i * 12.4;
        const fill = i % 2 ? c(CORAL_LIGHT) : c(CREAM_LIGHT);
        return (
          <g key={i}>
            <rect x={x} y="150" width="12.4" height="14" fill={fill} />
            <circle cx={x + 6.2} cy="164" r="6.2" fill={fill} />
          </g>
        );
      })}
      <rect x="96" y="147" width="128" height="4" rx="1.6" fill={c(SAGE_DARK)} />
      <Pane x={102} y={176} w={52} h={40} lit={lit >= 1} l={l} cross={false} />
      <rect x="102" y="208" width="52" height="3" fill={c(WOOD)} />
      {l.jobs >= 2 && (
        <>
          <rect x="118" y="204" width="20" height="2" fill={c(CREAM_SHADE)} />
          <rect x="120" y="196" width="16" height="8" rx="2" fill={c(CORAL_LIGHT)} />
          <rect x="123" y="189" width="10" height="7" rx="2" fill={c(CREAM)} />
          <circle cx="128" cy="187.6" r="1.8" fill={c(MAPLE)} />
          <ellipse cx="110" cy="205" rx="5" ry="3" fill={c(WOOD)} />
          <ellipse cx="146" cy="205" rx="5" ry="3" fill={c(WOOD)} />
        </>
      )}
      <rect x="164" y="170" width="28" height="60" rx="1.4" fill={c(CREAM_LIGHT)} />
      <rect x="167" y="173" width="22" height="57" fill={c(SAGE)} />
      <rect
        x="170"
        y="177"
        width="16"
        height="22"
        rx="1"
        fill={lit >= 2 ? GLOW_SOFT : mix(GRIME, "#d3e8e3", l.t)}
      />
      <circle cx="185" cy="210" r="1.6" fill={c(BRASS)} />
      <Pane x={200} y={176} w={20} h={40} lit={lit >= 2} l={l} boarded={l.jobs < 2} />
      <rect x="88" y="228" width="144" height="8" fill={c("#d9c7a8")} />
      {l.done ? (
        <g>
          <path d="M244 236l6-24h16l6 24" fill="none" stroke={WOOD_DARK} strokeWidth="2" />
          <rect x="246" y="212" width="22" height="18" rx="1.4" fill={BROWN} />
          <text
            x="257"
            y="220"
            textAnchor="middle"
            fontSize="4.6"
            fontWeight="800"
            fill={CREAM_LIGHT}
            fontFamily="inherit"
          >
            FRESH
          </text>
          <text
            x="257"
            y="226.4"
            textAnchor="middle"
            fontSize="4.6"
            fontWeight="800"
            fill={GOLD}
            fontFamily="inherit"
          >
            PIES
          </text>
          <Blooms
            spots={[
              [80, 240, 8],
              [240, 242, 6],
            ]}
          />
        </g>
      ) : (
        <Tufts xs={[86, 236, 250].slice(0, 3 - Math.floor(l.jobs / 3))} y={238} />
      )}
    </svg>
  );
}
