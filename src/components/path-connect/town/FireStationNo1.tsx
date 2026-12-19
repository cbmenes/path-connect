import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { ChippedPaint, CrackedPane } from "./cedar-hollow-kit";
import {
  AQUA,
  BRASS,
  BRASS_LIGHT,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  TIRE,
  WATER,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BrickCourses,
  GlowSpot,
  GooseneckLight,
  Grime,
  PullStation,
  Sash,
  SmokeAlarm,
  SoundWaves,
  WaterPipe,
} from "./parts";
import {
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  MESA,
  MESA_DARK,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";
import {
  CactusPot,
  DesertBuildingSvg,
  DesertGrass,
  NEON_ROSE,
  PricklyPear,
  SANS,
  SERIF,
  Sagebrush,
  SandDrift,
  Tumbleweed,
} from "./sagebrush-flats-kit";

const FIRE_RED = "#c23b30";
const FIRE_RED_DARK = "#93291f";
const FIRE_RED_LIGHT = "#e0675a";
const GOLD_LEAF = "#e8c46a";

const FRESH = {
  brick: "#b55a43",
  brickDark: "#8f4331",
  brickLight: "#cf7d62",
  mortar: "#efd6c2",
  stucco: STUCCO,
  stuccoShade: STUCCO_SHADE,
  coping: MESA,
  copingDark: MESA_DARK,
  door: "#f4ecdd",
  doorLine: "#d9ccb4",
  doorPane: "#cfe3e0",
  trim: DESERT_TURQUOISE_DARK,
  trimLight: DESERT_TURQUOISE_LIGHT,
  sash: DESERT_TURQUOISE_DARK,
  sign: CREAM_LIGHT,
  signRim: FIRE_RED,
  apron: "#e8dcc6",
  apronLine: "#d2c4aa",
  iron: "#4a4d52",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";

const G = 236;
const WALL = { x: 30, r: 226, top: 132 };
const BAYS = [44, 106] as const;
const BAY_W = 52;
const BAY_TOP = 170;
const SIGN = { x: 50, y: 148, w: 102, h: 15 };
const COTE = { x: 101, y: 108 };
const OFFICE_WIN = { x: 166, y: 160, w: 24, h: 22 };
const OFFICE_DOOR = { x: 198, y: 180, w: 16 };
const TOWER = { x: 230, r: 276, top: 66 };
const WATCH = { x: 241, y: 80, w: 24, h: 18 };
const SHOWER = { x: 248, y: 176, w: 10, h: 10 };

/* ---------------------------------------------------------------------------------------------
 * Station house
 * -------------------------------------------------------------------------------------------*/

/** The brick station house with its stepped stucco parapet, tile coping and No. 1 panel. */
function StationHouse({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x={WALL.x} y={WALL.top} width={WALL.r - WALL.x} height={G - WALL.top} fill={p.brick} />
      <BrickCourses x={WALL.x} y={WALL.top} w={WALL.r - WALL.x} h={G - WALL.top} color={p.mortar} />
      <rect
        x={WALL.x}
        y={WALL.top}
        width="5"
        height={G - WALL.top}
        fill={p.brickLight}
        opacity="0.35"
      />
      <path
        d={`M${WALL.x - 3} ${WALL.top}V124H76V118H126V124H${WALL.r + 3}V${WALL.top}Z`}
        fill={p.stucco}
      />
      <path
        d={`M${WALL.x - 3} ${WALL.top}H${WALL.r + 3}V${WALL.top + 3}H${WALL.x - 3}Z`}
        fill={p.stuccoShade}
      />
      <path
        d={`M${WALL.x - 4} 124H76V118H126V124H${WALL.r + 4}`}
        stroke={p.coping}
        strokeWidth="3"
        fill="none"
      />
      <path
        d={`M${WALL.x - 4} 122.6H76V116.6H126V122.6H${WALL.r + 4}`}
        stroke={p.copingDark}
        strokeWidth="0.6"
        fill="none"
        opacity="0.6"
        strokeDasharray="2 1.4"
      />
      <text
        x="101"
        y="129.4"
        textAnchor="middle"
        fontSize="6.6"
        fontWeight="800"
        letterSpacing="0.6"
        fontFamily={SERIF}
        fill={p.copingDark}
        opacity={worn ? 0.5 : 1}
      >
        No. 1
      </text>
      <rect x={WALL.x} y={G - 6} width={WALL.r - WALL.x} height="6" fill={p.stuccoShade} />
      {BAYS.map((bx) => (
        <g key={bx}>
          <rect
            x={bx - 4}
            y={BAY_TOP - 5}
            width={BAY_W + 8}
            height={G - BAY_TOP + 5}
            fill={p.stucco}
          />
          <rect x={bx - 4} y={BAY_TOP - 5} width={BAY_W + 8} height="2" fill={p.stuccoShade} />
        </g>
      ))}
      <Sash
        x={OFFICE_WIN.x}
        y={OFFICE_WIN.y}
        w={OFFICE_WIN.w}
        h={OFFICE_WIN.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="cross"
      />
      <rect
        x={OFFICE_WIN.x - 4}
        y={OFFICE_WIN.y + OFFICE_WIN.h + 3}
        width={OFFICE_WIN.w + 8}
        height="3"
        rx="0.8"
        fill={p.stucco}
      />
      <rect
        x={OFFICE_DOOR.x - 3}
        y={OFFICE_DOOR.y - 3}
        width={OFFICE_DOOR.w + 6}
        height={G - OFFICE_DOOR.y + 3}
        fill={p.stucco}
      />
      <rect
        x={OFFICE_DOOR.x}
        y={OFFICE_DOOR.y}
        width={OFFICE_DOOR.w}
        height={G - OFFICE_DOOR.y}
        fill={worn ? p.coping : FIRE_RED}
      />
      <rect
        x={OFFICE_DOOR.x + 2.4}
        y={OFFICE_DOOR.y + 3}
        width={OFFICE_DOOR.w - 4.8}
        height="18"
        rx="0.6"
        fill={worn ? DIM : "#d3e8e3"}
      />
      <path
        d={`M${OFFICE_DOOR.x + 2.4} ${OFFICE_DOOR.y + 25}h${OFFICE_DOOR.w - 4.8}v24h-${OFFICE_DOOR.w - 4.8}z`}
        stroke={worn ? GRAY : FIRE_RED_DARK}
        strokeWidth="0.7"
        fill="none"
      />
      <circle cx={OFFICE_DOOR.x + OFFICE_DOOR.w - 3} cy="210" r="0.9" fill={worn ? GRAY : BRASS} />
      <path
        d={`M${OFFICE_DOOR.x - 6} ${OFFICE_DOOR.y - 5}h${OFFICE_DOOR.w + 12}l-2 -4h${-OFFICE_DOOR.w - 8}z`}
        fill={p.trim}
      />
      {worn && (
        <>
          <path
            d="M44 132h8v4h-8zM150 140h6v3h-6zM212 150h8v4h-8zM36 196h6v3h-6z"
            fill={HOLE}
            opacity="0.5"
          />
          <path d="M60 118l12 -0 0 6h-12zM172 124h14v3h-14z" fill="#d6cbb7" />
          <path
            d="M88 118l-3 6 4 4M196 124l2 6-3 4M40 140l5 8-2 6"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          <Grime
            streaks="M36 136v90M162 140v80M222 136v94M98 166v60"
            flecks={[
              [180, 206],
              [222, 172],
            ]}
          />
          <ChippedPaint
            spots={[
              [40, 168, 0.6],
              [160, 228, 0.5],
            ]}
          />
        </>
      )}
    </g>
  );
}

/** An overhead sectional bay door: four rows of panels with a window band; `open` rolls it up. */
function BayDoor({
  x,
  p,
  worn,
  open,
  dented,
}: {
  x: number;
  p: Paint;
  worn?: boolean;
  open?: boolean;
  dented?: boolean;
}) {
  const h = G - BAY_TOP;
  const rows = 4;
  const rowH = h / rows;
  if (open) {
    return (
      <g>
        <rect x={x} y={BAY_TOP} width={BAY_W} height="7" fill={p.door} />
        <path
          d={`M${x} ${BAY_TOP + 3.5}h${BAY_W}M${x} ${BAY_TOP + 7}h${BAY_W}`}
          stroke={p.doorLine}
          strokeWidth="0.8"
        />
      </g>
    );
  }
  return (
    <g>
      <g transform={dented ? `skewY(2) translate(0 ${-x * 0.035})` : undefined}>
        <rect x={x} y={BAY_TOP} width={BAY_W} height={h} fill={p.door} />
        {Array.from({ length: rows - 1 }, (_, k) => (
          <path
            key={k}
            d={`M${x} ${r2(BAY_TOP + (k + 1) * rowH)}h${BAY_W}`}
            stroke={p.doorLine}
            strokeWidth="1"
          />
        ))}
        {Array.from({ length: 4 }, (_, k) => {
          const px = r2(x + 3 + k * ((BAY_W - 6) / 4));
          const pw = r2((BAY_W - 6) / 4 - 2);
          const broken = worn && (k === 1 || k === 3);
          return (
            <rect
              key={k}
              x={px + 1}
              y={r2(BAY_TOP + rowH + 3)}
              width={pw}
              height={r2(rowH - 6)}
              rx="0.6"
              fill={broken ? HOLE : worn ? GRAY : p.doorPane}
              opacity={broken ? 0.8 : 1}
            />
          );
        })}
        {[2, 3].map((row) =>
          Array.from({ length: 4 }, (_, k) => (
            <rect
              key={`${row}-${k}`}
              x={r2(x + 4 + k * ((BAY_W - 6) / 4))}
              y={r2(BAY_TOP + row * rowH + 2.4)}
              width={r2((BAY_W - 6) / 4 - 2)}
              height={r2(rowH - 4.8)}
              rx="0.6"
              fill="none"
              stroke={p.doorLine}
              strokeWidth="0.6"
            />
          )),
        )}
        <rect
          x={x + BAY_W / 2 - 4}
          y={G - 6}
          width="8"
          height="2.4"
          rx="0.8"
          fill={worn ? GRAY : CHROME}
        />
      </g>
      {worn && (
        <path
          d={`M${x + 8} ${BAY_TOP + 34}l10 4 6 -3 8 5M${x + 30} ${BAY_TOP + 50}l6 -4 8 3`}
          stroke={GRAY}
          strokeWidth="1.2"
          fill="none"
          opacity="0.8"
        />
      )}
    </g>
  );
}

/** The engine bay behind the open door: back wall, hose rack, turnout coats and a lamp. */
function EngineBay({ x, glow }: { x: number; glow?: string }) {
  const top = BAY_TOP + 7;
  return (
    <g>
      <rect x={x} y={top} width={BAY_W} height={G - top} fill="#6b4e3e" />
      <rect x={x} y={top} width={BAY_W} height="8" fill="#5a4134" />
      <rect x={x} y={G - 8} width={BAY_W} height="8" fill="#8a7462" />
      {glow && <GlowSpot cx={x + BAY_W / 2} cy={top + 10} r={30} glow={glow} />}
      <path d={`M${x + BAY_W / 2} ${top}v4`} stroke={BROWN} strokeWidth="0.6" />
      <path d={`M${x + BAY_W / 2 - 4} ${top + 7}h8l-1.4 -3h-5.2z`} fill={DESERT_TURQUOISE} />
      <ellipse cx={x + BAY_W / 2} cy={top + 7.4} rx="2.2" ry="0.8" fill={GLOW_SOFT} />
      {[x + 5, x + 10].map((cx) => (
        <g key={cx}>
          <path d={`M${cx} ${top + 12}v2`} stroke={BRASS} strokeWidth="0.6" />
          <path d={`M${cx - 2.4} ${top + 14}h4.8l1 12h-6.8z`} fill="#3d3a36" />
          <path d={`M${cx - 2.4} ${top + 22}h4.8`} stroke={GOLD_LEAF} strokeWidth="0.8" />
        </g>
      ))}
      <path d={`M${x + 44} ${top + 12}h5v14h-5z`} fill="#8a6a4c" />
      <path
        d={`M${x + 44} ${top + 16}h5M${x + 44} ${top + 20}h5`}
        stroke={MESA}
        strokeWidth="1.6"
      />
    </g>
  );
}

/**
 * A 1950s cab-forward pumper seen head-on in the bay: split windshield, chrome grille and
 * bumper, round headlamps, a red gumball beacon, gold-leaf No. 1 and the ladder overhead.
 */
function FireEngine({ cx }: { cx: number }) {
  const y = G;
  return (
    <g>
      <ellipse cx={cx} cy={y - 0.6} rx="22" ry="2" fill={SHADOW} />
      <path d={`M${cx - 22} ${y - 46}h44v-3h-44z`} fill={CHROME} />
      <path
        d={`M${cx - 20} ${y - 49}v-2M${cx - 12} ${y - 49}v-2M${cx - 4} ${y - 49}v-2M${cx + 4} ${y - 49}v-2M${cx + 12} ${y - 49}v-2M${cx + 20} ${y - 49}v-2`}
        stroke={CHROME}
        strokeWidth="0.8"
      />
      <path d={`M${cx - 18} ${y - 46}q0 -2 3 -2h30q3 0 3 2v4h-36z`} fill={FIRE_RED_DARK} />
      <path d={`M${cx - 3} ${y - 50}h6v-2.4q-3 -3 -6 0z`} fill={FIRE_RED_LIGHT} />
      <circle cx={cx} cy={y - 52} r="1.4" fill="#ff8a7a" />
      <rect x={cx - 20} y={y - 42} width="40" height="34" rx="3" fill={FIRE_RED} />
      <rect
        x={cx - 20}
        y={y - 42}
        width="4"
        height="34"
        rx="1.4"
        fill={FIRE_RED_LIGHT}
        opacity="0.5"
      />
      <rect x={cx - 16} y={y - 40} width="15" height="10" rx="1.4" fill="#cfe3e0" />
      <rect x={cx + 1} y={y - 40} width="15" height="10" rx="1.4" fill="#cfe3e0" />
      <path
        d={`M${cx - 14} ${y - 32}l5 -6M${cx + 3} ${y - 32}l5 -6`}
        stroke="white"
        strokeWidth="0.9"
        opacity="0.6"
      />
      <rect x={cx - 9} y={y - 27} width="18" height="12" rx="1.4" fill={CHROME} />
      <path
        d={Array.from({ length: 6 }, (_, i) => `M${r2(cx - 7.4 + i * 3)} ${y - 26}v10`).join("")}
        stroke={GRAY}
        strokeWidth="0.6"
      />
      {[-1, 1].map((d) => (
        <g key={d}>
          <circle cx={cx + d * 14} cy={y - 21} r="3.4" fill={CHROME} />
          <circle cx={cx + d * 14} cy={y - 21} r="2.4" fill={GLOW_SOFT} />
          <circle cx={cx + d * 14} cy={y - 27.6} r="1.2" fill="#ff8a7a" />
        </g>
      ))}
      <path d={`M${cx - 20} ${y - 30}H${cx + 20}`} stroke={GOLD_LEAF} strokeWidth="0.9" />
      <rect x={cx - 23} y={y - 11} width="46" height="4" rx="1.4" fill={CHROME} />
      <text
        x={cx}
        y={y - 8}
        textAnchor="middle"
        fontSize="3.2"
        fontWeight="800"
        letterSpacing="0.3"
        fill={FIRE_RED_DARK}
        fontFamily={SERIF}
      >
        No. 1
      </text>
      <rect x={cx - 18} y={y - 7} width="7" height="7" rx="1.4" fill={TIRE} />
      <rect x={cx + 11} y={y - 7} width="7" height="7" rx="1.4" fill={TIRE} />
      <path d={`M${cx - 6} ${y - 13}h12`} stroke={BRASS} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Hose tower
 * -------------------------------------------------------------------------------------------*/

function Tower({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect
        x={TOWER.x}
        y={TOWER.top}
        width={TOWER.r - TOWER.x}
        height={G - TOWER.top}
        fill={p.brick}
      />
      <BrickCourses
        x={TOWER.x}
        y={TOWER.top}
        w={TOWER.r - TOWER.x}
        h={G - TOWER.top}
        color={p.mortar}
      />
      <rect
        x={TOWER.r - 6}
        y={TOWER.top}
        width="6"
        height={G - TOWER.top}
        fill={p.brickDark}
        opacity="0.35"
      />
      <rect
        x={TOWER.x - 4}
        y={TOWER.top - 6}
        width={TOWER.r - TOWER.x + 8}
        height="7"
        fill={p.stucco}
      />
      <rect
        x={TOWER.x - 5}
        y={TOWER.top - 8}
        width={TOWER.r - TOWER.x + 10}
        height="3"
        fill={p.coping}
      />
      <path
        d={`M${TOWER.x - 4} ${TOWER.top + 1}H${TOWER.r + 4}`}
        stroke={p.stuccoShade}
        strokeWidth="1.2"
      />
      <Sash
        x={WATCH.x}
        y={WATCH.y}
        w={WATCH.w}
        h={WATCH.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="vertical"
      />
      <rect
        x={WATCH.x - 4}
        y={WATCH.y + WATCH.h + 3}
        width={WATCH.w + 8}
        height="3"
        rx="0.8"
        fill={p.stucco}
      />
      {[118, 140].map((ly, i) => (
        <g key={ly} transform={worn && i === 1 ? `rotate(12 ${TOWER.x + 12} ${ly})` : undefined}>
          <rect x={TOWER.x + 12} y={ly} width="22" height="14" rx="1" fill={p.stucco} />
          <path
            d={`M${TOWER.x + 14} ${ly + 3}h18M${TOWER.x + 14} ${ly + 6}h18M${TOWER.x + 14} ${ly + 9}h18M${TOWER.x + 14} ${ly + 12}h18`}
            stroke={p.stuccoShade}
            strokeWidth="1.2"
          />
        </g>
      ))}
      <Sash
        x={SHOWER.x}
        y={SHOWER.y}
        w={SHOWER.w}
        h={SHOWER.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="none"
        clear="#e6efee"
      />
      {worn && (
        <>
          <path
            d={`M${TOWER.x + 4} 104h7v4h-7zM${TOWER.x + 30} 166h8v4h-8zM${TOWER.x + 8} 206h6v3h-6z`}
            fill={HOLE}
            opacity="0.55"
          />
          <path d={`M${TOWER.x + 8} ${TOWER.top - 8}h12v3h-12z`} fill="#d6cbb7" />
          <path
            d={`M${TOWER.x + 40} 70l-4 10 5 6-3 8M${TOWER.x + 6} 150l4 6-2 8`}
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          <Grime streaks={`M${TOWER.x + 4} 100v120M${TOWER.x + 38} 104v100`} />
          <CrackedPane x={SHOWER.x} y={SHOWER.y} w={SHOWER.w} h={SHOWER.h} />
        </>
      )}
    </g>
  );
}

/** The siren and paging horn on the tower top, with a slim flagpole. */
function TowerSiren({ worn }: { worn?: boolean }) {
  const cx = (TOWER.x + TOWER.r) / 2;
  const top = TOWER.top - 8;
  if (worn) {
    return (
      <g>
        <path d={`M${cx} ${top}v-8`} stroke={GRAY} strokeWidth="1.6" />
        <g transform={`rotate(48 ${cx} ${top - 8})`}>
          <path d={`M${cx} ${top - 8}l7 -3v6z`} fill={GRAY} />
        </g>
        <path d={`M${TOWER.r - 4} ${top}V${top - 22}`} stroke={GRAY} strokeWidth="0.9" />
      </g>
    );
  }
  return (
    <g>
      <path d={`M${cx} ${top}v-10`} stroke={FRESH.iron} strokeWidth="1.8" />
      <rect x={cx - 5} y={top - 16} width="10" height="7" rx="3" fill={FIRE_RED} />
      <path d={`M${cx - 5} ${top - 12.6}h10`} stroke={FIRE_RED_DARK} strokeWidth="0.8" />
      <path d={`M${cx + 5} ${top - 14.6}l7 -3.4v8.8l-7 -3.4z`} fill="#9dbcb6" />
      <path d={`M${cx - 5} ${top - 14.6}l-7 -3.4v8.8l7 -3.4z`} fill="#9dbcb6" />
      <ellipse cx={cx + 12} cy={top - 12.6} rx="1.2" ry="4.4" fill="#2f6b65" />
      <ellipse cx={cx - 12} cy={top - 12.6} rx="1.2" ry="4.4" fill="#2f6b65" />
      <SoundWaves x={cx + 15} y={top - 12.6} s={0.55} />
      <SoundWaves x={cx - 15} y={top - 12.6} s={0.55} dir={-1} />
    </g>
  );
}

function Flagpole({ worn }: { worn?: boolean }) {
  const x = TOWER.r - 4;
  const top = TOWER.top - 32;
  if (worn) return null;
  return (
    <g>
      <path d={`M${x} ${TOWER.top - 8}V${top}`} stroke={CHROME} strokeWidth="1" />
      <circle cx={x} cy={top - 0.8} r="1.2" fill={BRASS} />
      <path d={`M${x} ${top + 1}h12l-2 3 2 3h-12z`} fill={DESERT_TURQUOISE} />
      <path d={`M${x} ${top + 4}h11`} stroke={CREAM_LIGHT} strokeWidth="0.8" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Sign and bell
 * -------------------------------------------------------------------------------------------*/

function FireSign({
  p,
  worn,
  lit,
  neon,
  glow,
}: {
  p: Paint;
  worn?: boolean;
  lit?: boolean;
  neon?: string;
  glow?: string;
}) {
  const { x, y, w, h } = SIGN;
  const common = {
    x: x + w / 2 + 0.8,
    y: y + 11.4,
    textAnchor: "middle" as const,
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: 1.6,
    fontFamily: SANS,
  };
  return (
    <g transform={worn ? `rotate(-2.4 ${x} ${y + h})` : undefined}>
      {lit && glow && <GlowSpot cx={x + w / 2} cy={y + h / 2} r={58} glow={glow} />}
      <rect x={x} y={y} width={w} height={h} rx="2" fill={p.signRim} />
      <rect x={x + 1.8} y={y + 1.8} width={w - 3.6} height={h - 3.6} rx="1.2" fill={p.sign} />
      {lit ? (
        <g>
          {neon && (
            <text
              {...common}
              fill={NEON_ROSE.tube}
              stroke={FIRE_RED}
              strokeWidth="3"
              filter={`url(#${neon})`}
            >
              FIRE STATION
            </text>
          )}
          <text {...common} fill="#e8392c" stroke={FIRE_RED_DARK} strokeWidth="0.5">
            FIRE STATION
          </text>
          <text {...common} fill="none" stroke={NEON_ROSE.core} strokeWidth="0.3" opacity="0.5">
            FIRE STATION
          </text>
        </g>
      ) : worn ? (
        <text {...common} fill="#9a8f84">
          FIRE STA<tspan fillOpacity="0.18">T</tspan>ION
        </text>
      ) : (
        <text {...common} fill={FIRE_RED} opacity="0.85">
          FIRE STATION
        </text>
      )}
      {worn && (
        <path
          d={`M${x + w - 10} ${y + 2}l5 5-2 6`}
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/** The arched stucco bell cote on the parapet between the bays. */
function BellCote({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, y } = COTE;
  return (
    <g>
      <path d={`M${x - 13} 118V${y + 6}q0 -12 13 -12t13 12V118Z`} fill={p.stucco} />
      <path d={`M${x - 8} 118V${y + 7}q0 -8 8 -8t8 8V118Z`} fill={worn ? "#9a8e80" : "#6b4e3e"} />
      <path
        d={`M${x - 14} ${y + 6}q0 -13.4 14 -13.4t14 13.4`}
        stroke={p.coping}
        strokeWidth="2.4"
        fill="none"
      />
      <path d={`M${x - 8} ${y + 2}h16`} stroke={p.iron} strokeWidth="1.4" />
      {worn && (
        <>
          <path d={`M${x - 1} ${y + 2}l-2 8`} stroke={p.iron} strokeWidth="1" />
          <path
            d={`M${x + 6} ${y - 4}l4 5-1 4`}
            stroke={HOLE}
            strokeWidth="0.7"
            fill="none"
            opacity="0.7"
          />
        </>
      )}
    </g>
  );
}

/** The polished brass bell hung in the cote, with its yoke and pull rope. */
function BrassBell() {
  const { x, y } = COTE;
  return (
    <g>
      <path d={`M${x - 3} ${y + 2}h6v2h-6z`} fill={FRESH.iron} />
      <path d={`M${x - 4.6} ${y + 13}q0 -8 4.6 -8.6q4.6 0.6 4.6 8.6l1.4 1.6h-12z`} fill={BRASS} />
      <path
        d={`M${x - 2.6} ${y + 12}q0 -5 2 -6`}
        stroke={BRASS_LIGHT}
        strokeWidth="1"
        fill="none"
      />
      <circle cx={x} cy={y + 15.6} r="1.2" fill={BROWN} />
      <path d={`M${x + 4} ${y + 6}q4 6 1 13`} stroke="#c9a46f" strokeWidth="0.8" fill="none" />
      <circle cx={x} cy={y + 9} r="9" fill={GLOW} opacity="0.12" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function Apron({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M36 236H164L176 266H24Z" fill={p.apron} />
      <path d="M36 236H164" stroke={p.apronLine} strokeWidth="1.2" />
      <path
        d="M100 236l0 30M68 236l-4 30M132 236l4 30M30 252h140"
        stroke={p.apronLine}
        strokeWidth="0.6"
      />
      <path d="M164 236H312" stroke={p.apronLine} strokeWidth="0.8" opacity="0.6" />
      <path d="M176 236H226L230 246H174Z" fill={p.apron} />
      {worn && (
        <>
          <path
            d="M50 242l5 5 4 -1 4 7M112 240l-3 6 5 5 -2 6M146 246l6 3 2 8M84 256l5 -3 4 4"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.7"
          />
          <ellipse cx="72" cy="250" rx="14" ry="3" fill="#6f6658" opacity="0.25" />
        </>
      )}
    </g>
  );
}

/** A 1950s fire hydrant at the curb, ground at (`x`, `y`). */
function Hydrant({ x, y, worn }: { x: number; y: number; worn?: boolean }) {
  const body = worn ? "#a8948a" : FIRE_RED;
  const dark = worn ? "#8f7f74" : FIRE_RED_DARK;
  const cap = worn ? GRAY : CHROME;
  return (
    <g transform={worn ? `rotate(-9 ${x} ${y})` : undefined}>
      <ellipse cx={x} cy={y + 0.4} rx="6" ry="1.4" fill={SHADOW} />
      <rect x={x - 5} y={y - 3} width="10" height="3" rx="0.8" fill={dark} />
      <rect x={x - 3.6} y={y - 14} width="7.2" height="11" fill={body} />
      <rect x={x - 3.6} y={y - 14} width="2" height="11" fill="white" opacity={worn ? 0.1 : 0.3} />
      <path d={`M${x - 4.4} ${y - 14}q4.4 -6 8.8 0z`} fill={dark} />
      <rect x={x - 1} y={y - 19} width="2" height="2.4" rx="0.6" fill={dark} />
      <rect x={x - 6.4} y={y - 11} width="2.8" height="3.4" rx="0.6" fill={cap} />
      <rect x={x + 3.6} y={y - 11} width="2.8" height="3.4" rx="0.6" fill={cap} />
      <circle cx={x} cy={y - 8} r="1.6" fill={cap} />
      {worn && (
        <path
          d={`M${x - 3} ${y - 10}h4M${x - 1} ${y - 6}h3`}
          stroke="#8a5a3a"
          strokeWidth="1"
          opacity="0.6"
        />
      )}
    </g>
  );
}

function WornGrounds({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SandDrift x1={36} x2={90} y={238} h={6} />
      <SandDrift x1={150} x2={196} y={238} h={5} />
      <SandDrift x1={234} x2={300} y={238} h={7} />
      <Tumbleweed x={98} y={256} s={0.9} />
      <Tumbleweed x={210} y={252} s={0.7} />
      <Tumbleweed x={14} y={250} s={0.8} />
      <DesertGrass x={60} y={248} s={0.6} flip />
      <DesertGrass x={124} y={244} s={0.6} />
      <DesertGrass x={186} y={262} s={0.8} />
      <DesertGrass x={296} y={262} s={0.7} flip />
      <Sagebrush x={30} y={266} s={0.6} dry />
      <Sagebrush x={244} y={266} s={0.6} dry flip />
      <PricklyPear x={316} y={252} s={0.6} dry />
      <g transform="translate(150 262) rotate(-4)">
        <path d="M-18 0q6 -4 12 0t12 0 12 0" stroke="#a89a82" strokeWidth="2.2" fill="none" />
        <rect x="16" y="-2" width="5" height="3" rx="0.6" fill={GRAY} />
      </g>
      <path d="M118 266l8-2 3 3-9 2zM262 248l7-1 1 2-7 1z" fill={GRAY_LIGHT} />
    </g>
  );
}

function FreshGrounds() {
  return (
    <g>
      <CactusPot x={36} y={236} />
      <CactusPot x={226} y={236} s={0.9} />
      <PricklyPear x={10} y={258} s={0.8} bloom />
      <Sagebrush x={196} y={266} s={0.7} />
      <Sagebrush x={300} y={262} s={0.6} flip />
      <DesertGrass x={252} y={262} s={0.6} green />
      <g>
        <ellipse cx="186" cy="246.6" rx="9" ry="1.4" fill={SHADOW} />
        <path d="M178 246h16l-1.4 -3h-13.2z" fill={FIRE_RED} />
        <path d="M180 243q6 -5 12 0" stroke={WATER} strokeWidth="1.4" fill="none" />
        <path d="M181 242.4q5 -3.4 10 0" stroke={AQUA} strokeWidth="0.5" fill="none" />
      </g>
    </g>
  );
}

/**
 * Building 25: Fire Station No. 1, a red-brick desert-town firehouse with a stepped stucco
 * parapet and mesa tile coping, twin overhead bay doors, an enamel FIRE STATION sign over the
 * bays and an arched bell cote above it, a watch office with its red door, and a tall brick
 * hose tower with louvered vents, the watch-room window and a siren on top. Run-down, the
 * doors are dented and broken, the cote stands empty, the siren hangs and the sign is dead and
 * ghost-lettered; restored, the red FIRE STATION sign is lit, the brass bell hangs over the bay
 * doors and the first bay is rolled open on a gleaming 1950s cab-forward pumper.
 */
export function FireStationNo1({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <DesertBuildingSvg name="Fire Station No. 1" ids={ids} svg={svg}>
      <Apron p={WORN} worn />
      <g {...layer(8)}>
        <Apron p={FRESH} />
      </g>
      <g {...until(6)}>
        <TowerSiren worn />
      </g>
      <Tower p={WORN} worn />
      <StationHouse p={WORN} worn />
      <BellCote p={WORN} worn />
      <BayDoor x={BAYS[0]} p={WORN} worn dented />
      <BayDoor x={BAYS[1]} p={WORN} worn />
      <FireSign p={WORN} worn />
      <g {...until(1)}>
        <Boards x={OFFICE_WIN.x} y={OFFICE_WIN.y} w={OFFICE_WIN.w} h={OFFICE_WIN.h} />
        <Boards x={OFFICE_DOOR.x} y={OFFICE_DOOR.y + 4} w={OFFICE_DOOR.w} h={30} />
      </g>
      <g {...until(2)}>
        <Boards x={WATCH.x} y={WATCH.y} w={WATCH.w} h={WATCH.h} />
      </g>
      <g {...until(4)}>
        <Hydrant x={292} y={246} worn />
      </g>

      <g {...overlay(5)}>
        <Tower p={FRESH} />
        <StationHouse p={FRESH} />
        <BellCote p={FRESH} />
        <g {...until(8)}>
          <BayDoor x={BAYS[0]} p={FRESH} />
        </g>
        <BayDoor x={BAYS[1]} p={FRESH} />
        <g {...until(8)}>
          <FireSign p={FRESH} />
        </g>
        <path d="M150 132V100" stroke={FRESH.iron} strokeWidth="1.2" />
        <path d="M146 104h8M147 110h6M148 116h4" stroke={FRESH.iron} strokeWidth="0.8" />
        <circle cx="150" cy="99" r="1" fill={FIRE_RED} />
        <path
          d={`M150 ${WALL.top}V${OFFICE_WIN.y + 6}H${OFFICE_WIN.x + 4}`}
          stroke="#2f6b65"
          strokeWidth="0.6"
          fill="none"
          opacity="0.7"
        />
      </g>
      <g {...overlay(1)}>
        <GlowSpot cx={OFFICE_WIN.x + OFFICE_WIN.w / 2} cy={OFFICE_WIN.y + 11} r={26} glow={glow} />
        <Sash
          x={OFFICE_WIN.x}
          y={OFFICE_WIN.y}
          w={OFFICE_WIN.w}
          h={OFFICE_WIN.h}
          frame={DESERT_TURQUOISE_DARK}
          state="lit"
          muntins="cross"
        >
          <rect
            x={OFFICE_WIN.x}
            y={OFFICE_WIN.y + 14}
            width={OFFICE_WIN.w}
            height="8"
            fill="#c99a6e"
            opacity="0.6"
          />
          <rect
            x={OFFICE_WIN.x + 3}
            y={OFFICE_WIN.y + 3}
            width="8"
            height="6"
            rx="0.4"
            fill={FIRE_RED}
            opacity="0.7"
          />
        </Sash>
        <rect
          x={OFFICE_DOOR.x + 2.4}
          y={OFFICE_DOOR.y + 3}
          width={OFFICE_DOOR.w - 4.8}
          height="18"
          rx="0.6"
          fill={GLOW_SOFT}
          opacity="0.9"
        />
        {[BAYS[0] + BAY_W / 2, BAYS[1] + BAY_W / 2].map((gx) => (
          <GooseneckLight
            key={gx}
            x={gx - 11}
            y={BAY_TOP - 8}
            lit
            glow={glow}
            color={DESERT_TURQUOISE_DARK}
          />
        ))}
      </g>
      <g {...overlay(2)}>
        <GlowSpot cx={WATCH.x + WATCH.w / 2} cy={WATCH.y + 9} r={24} glow={glow} />
        <Sash
          x={WATCH.x}
          y={WATCH.y}
          w={WATCH.w}
          h={WATCH.h}
          frame={DESERT_TURQUOISE_DARK}
          state="lit"
          muntins="vertical"
        >
          <rect
            x={WATCH.x + 2}
            y={WATCH.y + 4}
            width="7"
            height="5"
            rx="0.6"
            fill="#33403d"
            opacity="0.8"
          />
          <rect
            x={WATCH.x}
            y={WATCH.y + 12}
            width={WATCH.w}
            height="6"
            fill="#c99a6e"
            opacity="0.6"
          />
        </Sash>
      </g>
      <g {...overlay(3)}>
        <rect x={SHOWER.x} y={SHOWER.y} width={SHOWER.w} height={SHOWER.h} fill="#e6efee" />
        <rect
          x={SHOWER.x}
          y={SHOWER.y}
          width={SHOWER.w}
          height={SHOWER.h}
          fill={AQUA}
          opacity="0.45"
        />
        <path
          d={`M${SHOWER.x + 2} ${SHOWER.y + 2}h3l1 1.4`}
          stroke={CHROME}
          strokeWidth="0.7"
          fill="none"
        />
        <path
          d={`M${SHOWER.x + 5.4} ${SHOWER.y + 4.4}v3M${SHOWER.x + 4} ${SHOWER.y + 4.8}v2.4M${SHOWER.x + 6.8} ${SHOWER.y + 4.8}v2.4`}
          stroke={WATER}
          strokeWidth="0.5"
        />
        <rect x="214" y="114" width="3" height="10" fill="#7d7a74" />
        <path d="M213 114h5l-0.6 -2h-3.8z" fill="#7d7a74" />
        <WaterPipe
          d={`M${TOWER.x + 4} ${G}V${SHOWER.y + 4}H${SHOWER.x - 3}`}
          valve={[TOWER.x + 4, 220]}
        />
      </g>
      <g {...overlay(4)}>
        <Hydrant x={292} y={246} />
        <WaterPipe d={`M${TOWER.r + 2} ${G}V214`} valve={[TOWER.r + 2, 222]} />
        <path
          d={`M${TOWER.r + 2} 214q8 2 6 10t-6 10q-8 2 -4 6`}
          stroke={FIRE_RED_DARK}
          strokeWidth="1.4"
          fill="none"
        />
      </g>
      <g {...overlay(6)}>
        <TowerSiren />
      </g>
      <g {...layer(5)}>
        <path d={`M${OFFICE_WIN.x + 4} ${OFFICE_WIN.y + 9}h8v5h-8z`} fill="#3d4a46" />
        <circle cx={OFFICE_WIN.x + 6} cy={OFFICE_WIN.y + 11.4} r="1" fill={GLOW_DEEP} />
        <path d={`M${OFFICE_WIN.x + 9} ${OFFICE_WIN.y + 9}v-4`} stroke={GRAY} strokeWidth="0.5" />
        <SoundWaves x={153} y={102} s={0.42} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={OFFICE_WIN.x + OFFICE_WIN.w * 0.75} y={OFFICE_WIN.y + 1.4} r={2} />
        <path
          d={`M${OFFICE_DOOR.x - 6} ${G}V204`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <PullStation x={OFFICE_DOOR.x - 6} y={210} />
        <path
          d={`M${OFFICE_DOOR.x - 6} 204V186`}
          stroke={CONDUIT}
          strokeWidth="0.9"
          opacity="0.8"
        />
        <AlarmBell x={OFFICE_DOOR.x - 6} y={190} s={0.42} />
      </g>

      <WornGrounds clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <EngineBay x={BAYS[0]} glow={glow} />
        <AlarmBell x={BAYS[0] + 18} y={BAY_TOP + 14} s={0.36} />
        <FireEngine cx={BAYS[0] + BAY_W / 2} />
        <BayDoor x={BAYS[0]} p={FRESH} open />
        <FireSign p={FRESH} lit neon={neon} glow={glow} />
        <BrassBell />
        <Flagpole />
        <FreshGrounds />
        <path
          d={`M${SIGN.x} ${SIGN.y + SIGN.h + 2}h${SIGN.w}`}
          stroke={GLOW}
          strokeWidth="1.6"
          opacity="0.3"
        />
      </g>
    </DesertBuildingSvg>
  );
}
