import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { CrackedPane, MissingShingles } from "./cedar-hollow-kit";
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
  Boards,
  BrickCourses,
  GlowSpot,
  Grime,
  PullStation,
  Sash,
  Sink,
  SmokeAlarm,
  SoundWaves,
  SpeakerHorn,
  WaterPipe,
  AlarmBell,
} from "./parts";
import { Barrel, CargoCrate, RailTrack } from "./riverton-kit";
import {
  CACTUS,
  CACTUS_DARK,
  DESERT_TURQUOISE,
  DESERT_TURQUOISE_DARK,
  DESERT_TURQUOISE_LIGHT,
  FREIGHT_BRICK,
  FREIGHT_BRICK_DARK,
  FREIGHT_BRICK_LIGHT,
  MESA,
  MESA_DARK,
  STUCCO,
  STUCCO_SHADE,
} from "./sagebrush-flats";
import {
  DesertBuildingSvg,
  DesertGrass,
  NEON_ROSE,
  NeonStar,
  PricklyPear,
  Sagebrush,
  SandDrift,
  SANS,
  SERIF,
  Tumbleweed,
} from "./sagebrush-flats-kit";

const FRESH = {
  brick: FREIGHT_BRICK,
  brickDark: FREIGHT_BRICK_DARK,
  brickLight: FREIGHT_BRICK_LIGHT,
  mortar: "#f2dcc0",
  stucco: STUCCO,
  stuccoShade: STUCCO_SHADE,
  slab: DESERT_TURQUOISE,
  slabDark: DESERT_TURQUOISE_DARK,
  slabLight: DESERT_TURQUOISE_LIGHT,
  sash: DESERT_TURQUOISE_DARK,
  board: MESA,
  boardDark: MESA_DARK,
  door: MESA,
  doorDark: MESA_DARK,
  brace: STUCCO,
  roof: "#9aa0a2",
  roofLine: "#7d8386",
  roofLight: "#c9cdcd",
  deck: WOOD_LIGHT,
  deckLine: WOOD,
  fascia: WOOD_DARK,
  pier: "#cfc5b4",
  iron: "#4a4d52",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const DIM = "#7d786e";
const CONDUIT = "#b23a2e";

const EAVE = 136;
const DOCK = 210;
const TRACK_Y = 160;
const DOORS = [118, 186, 254] as const;
const DOOR_W = 32;
const RIBBON = { x: 20, y: 156, w: 38, h: 36 };
const WASH = { x: 64, y: 156, w: 10, h: 10 };
const OFFICE_DOOR = { x: 80, y: 162, w: 16 };
const BAY_LAMPS = [134, 202, 270] as const;
const SIGN = { x: 156, y: 102, w: 96, h: 34 };
const SIGN_BULBS = Array.from({ length: 16 }, (_, i) => r2(SIGN.x + 6 + i * 5.6));

/** The top of the up-angled canopy fascia at `x`: it climbs gently toward the far end. */
const fasciaTop = (x: number) => r2(148 - (5 * (x - 100)) / 210);

/* ---------------------------------------------------------------------------------------------
 * Warehouse
 * -------------------------------------------------------------------------------------------*/

/** Low-pitched corrugated roof with two turbine ventilators on the ridge. */
function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {[150, 256].map((vx) => (
        <g key={vx} transform={worn && vx === 256 ? `rotate(14 ${vx} 118)` : undefined}>
          <rect x={vx - 2} y="110" width="4" height="8" fill={p.roofLine} />
          <path d={`M${vx - 6} 111a6 5 0 0 1 12 0z`} fill={p.roof} />
          <path
            d={`M${vx - 4} 110l1 -4M${vx} 109v-5M${vx + 4} 110l-1 -4`}
            stroke={p.roofLine}
            strokeWidth="0.8"
          />
          <path d={`M${vx - 6} 111h12`} stroke={p.roofLine} strokeWidth="1.2" />
        </g>
      ))}
      <path d={`M96 ${EAVE}L110 118H298L312 ${EAVE}Z`} fill={p.roof} />
      <path
        d={Array.from({ length: 50 }, (_, i) => {
          const x = 102 + i * 4.2;
          return `M${r2(x)} 119V${EAVE}`;
        }).join("")}
        stroke={p.roofLine}
        strokeWidth="0.7"
        opacity="0.6"
      />
      <path d="M110 118H298" stroke={p.roofLight} strokeWidth="1.4" />
      <path
        d={`M99 ${EAVE - 1}L111 119.4`}
        stroke={p.roofLight}
        strokeWidth="0.9"
        opacity={worn ? 0.2 : 0.6}
      />
      <rect x="94" y={EAVE - 1} width="220" height="3" rx="1" fill={p.stuccoShade} />
      {worn && (
        <>
          <MissingShingles x={186} y={122} w={22} h={8} />
          <MissingShingles x={266} y={126} w={14} h={7} />
          <path
            d="M132 120v14M226 120v12M290 124v10"
            stroke="#8a5a3a"
            strokeWidth="2"
            opacity="0.4"
          />
        </>
      )}
    </g>
  );
}

/** The buff-brick warehouse wall, the iron door track and the painted door numbers. */
function WarehouseWall({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="100" y={EAVE} width="208" height={DOCK - EAVE + 4} fill={p.brick} />
      <BrickCourses x={100} y={EAVE} w={208} h={DOCK - EAVE + 4} color={p.mortar} />
      <rect x="100" y={EAVE} width="208" height="5" fill={p.brickDark} opacity="0.35" />
      <rect x="301" y={EAVE} width="7" height={DOCK - EAVE} fill={p.brickDark} opacity="0.3" />
      <rect
        x="100"
        y={EAVE + 6}
        width="5"
        height={DOCK - EAVE - 6}
        fill={p.brickLight}
        opacity="0.35"
      />
      <path d={`M104 ${TRACK_Y}H306`} stroke={p.iron} strokeWidth="1.8" />
      {Array.from({ length: 9 }, (_, i) => 108 + i * 24.6).map((hx) => (
        <circle key={hx} cx={r2(hx)} cy={TRACK_Y} r="1" fill={p.iron} />
      ))}
      {DOORS.map((dx, i) => (
        <text
          key={dx}
          x={dx + DOOR_W / 2}
          y={TRACK_Y - 3}
          textAnchor="middle"
          fontSize="4.4"
          fontWeight="800"
          fill={worn ? GRAY_LIGHT : STUCCO}
          opacity={worn ? 0.45 : 0.95}
          fontFamily={SANS}
        >
          {i + 1}
        </text>
      ))}
      {worn && (
        <>
          <path
            d="M162 144h7v4h-7zM230 176h8v4h-8zM292 190h6v4h-6zM112 150h6v3h-6z"
            fill={HOLE}
            opacity="0.5"
          />
          <Grime
            streaks="M108 140v66M176 140v40M236 140v66M298 140v60"
            flecks={[
              [170, 196],
              [292, 152],
            ]}
          />
        </>
      )}
    </g>
  );
}

/** Crates, a hand truck and a lamp-lit aisle, seen through the open center door. */
function WarehouseInterior({ x }: { x: number }) {
  const top = TRACK_Y + 2;
  return (
    <g>
      <rect x={x} y={top} width={DOOR_W} height={DOCK - top} fill="#5f4a3a" />
      <rect x={x} y={top} width={DOOR_W} height="10" fill="#4f3d30" />
      <path d={`M${x} ${top + 30}h${DOOR_W}`} stroke="#6f5847" strokeWidth="0.8" />
      <CargoCrate x={x + 2} y={DOCK} w={12} h={11} />
      <CargoCrate x={x + 4} y={DOCK - 11} w={9} h={8} />
      <Barrel x={x + 22} y={DOCK} s={0.8} />
      <path d={`M${x + 16} ${top + 4}v6`} stroke={BROWN} strokeWidth="0.6" opacity="0.8" />
      <path d={`M${x + 13} ${top + 13}h6l-1.4 -3h-3.2z`} fill={DESERT_TURQUOISE} />
      <ellipse cx={x + 16} cy={top + 13.4} rx="2" ry="0.8" fill={GLOW_SOFT} />
      <ellipse cx={x + 16} cy={DOCK - 6} rx="14" ry="10" fill={GLOW} opacity="0.2" />
    </g>
  );
}

/**
 * The three board-and-batten sliding doors hung from the iron track. Worn: the first door has
 * jumped its track and leans, the last is patched with plywood. Fresh: re-hung in mesa red with
 * cream Z-braces, and the center door rolled open onto the lit freight aisle.
 */
function SlidingDoors({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {DOORS.map((dx, i) => {
        const open = !worn && i === 1;
        const x = open ? dx + DOOR_W + 2 : dx;
        const lean = worn && i === 0 ? "rotate(-7 118 210)" : undefined;
        return (
          <g key={dx}>
            {open && <WarehouseInterior x={dx} />}
            {worn && i === 0 && (
              <rect
                x={dx}
                y={TRACK_Y + 2}
                width={DOOR_W}
                height={DOCK - TRACK_Y - 2}
                fill="#4a3a2e"
              />
            )}
            <g transform={lean}>
              <rect
                x={x}
                y={TRACK_Y + 2}
                width={DOOR_W}
                height={DOCK - TRACK_Y - 2}
                fill={p.door}
              />
              <path
                d={Array.from(
                  { length: 5 },
                  (_, k) => `M${x + 3.2 + k * 6.4} ${TRACK_Y + 3}v${DOCK - TRACK_Y - 4}`,
                ).join("")}
                stroke={p.doorDark}
                strokeWidth="0.7"
                opacity="0.7"
              />
              <path
                d={`M${x + 2} ${TRACK_Y + 5}h${DOOR_W - 4}M${x + 2} ${DOCK - 4}h${DOOR_W - 4}M${x + 2} ${DOCK - 4}L${x + DOOR_W - 2} ${TRACK_Y + 5}`}
                stroke={p.brace}
                strokeWidth="2.2"
                strokeLinecap="round"
                opacity={worn ? 0.5 : 0.95}
              />
              {[x + 6, x + DOOR_W - 6].map((hx) => (
                <rect
                  key={hx}
                  x={hx - 1.6}
                  y={TRACK_Y - 1.4}
                  width="3.2"
                  height="4.6"
                  rx="0.8"
                  fill={p.iron}
                />
              ))}
              <rect
                x={x + DOOR_W - 6}
                y={r2((TRACK_Y + DOCK) / 2)}
                width="3"
                height="7"
                rx="0.8"
                fill={p.iron}
              />
            </g>
            {worn && i === 2 && (
              <g>
                <path d={`M${x + 4} ${TRACK_Y + 12}h20v22h-20z`} fill="#c9b58e" />
                <path
                  d={`M${x + 4} ${TRACK_Y + 23}h20M${x + 14} ${TRACK_Y + 12}v22`}
                  stroke="#a8946e"
                  strokeWidth="0.6"
                />
                {[
                  [x + 5.4, TRACK_Y + 13.4],
                  [x + 22.6, TRACK_Y + 13.4],
                  [x + 5.4, TRACK_Y + 32.6],
                  [x + 22.6, TRACK_Y + 32.6],
                ].map(([nx, ny]) => (
                  <circle key={`${nx}-${ny}`} cx={nx} cy={ny} r="0.7" fill={BROWN} opacity="0.6" />
                ))}
              </g>
            )}
          </g>
        );
      })}
      {worn && (
        <g transform="rotate(-6 202 186)">
          <rect x="190" y="181" width="24" height="9" rx="1" fill={CREAM_SHADE} />
          <text
            x="202"
            y="187.6"
            textAnchor="middle"
            fontSize="4.6"
            fontWeight="800"
            letterSpacing="0.3"
            fill={MESA_DARK}
            fontFamily={SANS}
          >
            CLOSED
          </text>
        </g>
      )}
    </g>
  );
}

/** The cantilevered steel canopy over the dock, its fascia rising in a Googie line. */
function Canopy({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      {[130, 200, 270].map((sx, i) =>
        worn && i === 2 ? (
          <path key={sx} d={`M${sx - 10} ${EAVE + 2}l4 5`} stroke={p.iron} strokeWidth="1" />
        ) : (
          <path
            key={sx}
            d={`M${sx - 10} ${EAVE + 2}L${sx} ${fasciaTop(sx)}`}
            stroke={p.iron}
            strokeWidth="1"
          />
        ),
      )}
      <path d={`M100 154L310 149L306 153L104 158Z`} fill={p.slabDark} />
      <path d={`M100 148L310 143V149L100 154Z`} fill={p.slab} />
      <path
        d={`M100 148.4L310 143.4`}
        stroke={p.slabLight}
        strokeWidth="0.9"
        opacity={worn ? 0.3 : 0.8}
      />
      <path d={`M100 153.6L310 148.6`} stroke={p.slabDark} strokeWidth="0.8" />
      {worn && (
        <>
          <path d="M226 145.6h14v6.6h-14z" fill="#8a5a3a" opacity="0.45" />
          <path d="M140 147l4 8M286 144l-3 7" stroke={HOLE} strokeWidth="0.7" opacity="0.6" />
        </>
      )}
    </g>
  );
}

/** One porcelain-enameled RLM dock lamp hung under the canopy at `x`. */
function BayLamp({ x, lit, glow }: { x: number; lit?: boolean; glow?: string }) {
  const y = r2(fasciaTop(x) + 9);
  return (
    <g>
      {lit && glow && <GlowSpot cx={x} cy={y + 14} r={26} glow={glow} />}
      {lit && (
        <path
          d={`M${x - 6} ${y + 3}L${x - 14} ${DOCK}H${x + 14}L${x + 6} ${y + 3}Z`}
          fill={GLOW_SOFT}
          opacity="0.16"
        />
      )}
      <path d={`M${x} ${y - 4}v3`} stroke={FRESH.iron} strokeWidth="0.9" />
      <path d={`M${x - 6} ${y + 3}h12l-3.4 -4.4h-5.2z`} fill={lit ? DESERT_TURQUOISE : GRAY} />
      <path
        d={`M${x - 6} ${y + 3}h12`}
        stroke={lit ? DESERT_TURQUOISE_DARK : "#7d786e"}
        strokeWidth="0.8"
      />
      <ellipse cx={x} cy={y + 3.6} rx="2.6" ry="1.1" fill={lit ? GLOW_SOFT : DIM} />
      {lit && <ellipse cx={x} cy={y + 3.8} rx="1.4" ry="0.6" fill={GLOW_DEEP} />}
    </g>
  );
}

/** The run-down dock lamps: dull shades, one hanging by its cord and one gone altogether. */
function DeadBayLamps() {
  return (
    <g>
      <BayLamp x={BAY_LAMPS[0]} />
      <g>
        <path
          d={`M${BAY_LAMPS[1]} ${r2(fasciaTop(BAY_LAMPS[1]) + 5)}q2 6 -1 10`}
          stroke={FRESH.iron}
          strokeWidth="0.7"
          fill="none"
        />
        <g transform={`rotate(28 ${BAY_LAMPS[1]} ${r2(fasciaTop(BAY_LAMPS[1]) + 12)})`}>
          <path
            d={`M${BAY_LAMPS[1] - 6} ${r2(fasciaTop(BAY_LAMPS[1]) + 18)}h12l-3.4 -4.4h-5.2z`}
            fill={GRAY}
          />
        </g>
      </g>
      <path
        d={`M${BAY_LAMPS[2]} ${r2(fasciaTop(BAY_LAMPS[2]) + 5)}v2`}
        stroke={FRESH.iron}
        strokeWidth="0.7"
      />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Freight office
 * -------------------------------------------------------------------------------------------*/

/** The freight agent's desk, waybill rack, wall clock and calendar through the ribbon window. */
function OfficeInterior({ lit }: { lit?: boolean }) {
  const { x, y, w, h } = RIBBON;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={lit ? "#f4e2bf" : "#d7cbb3"} />
      <rect x={x} y={y + 22} width={w} height={h - 22} fill={lit ? "#b98a5e" : "#9a8b78"} />
      <path d={`M${x} ${y + 22}h${w}`} stroke={lit ? WOOD_DARK : GRAY} strokeWidth="0.8" />
      <rect
        x={x + 3}
        y={y + 5}
        width="10"
        height="12"
        rx="0.6"
        fill={lit ? "#3f4a44" : "#6f6a62"}
      />
      <path
        d={`M${x + 4.6} ${y + 8}h7M${x + 4.6} ${y + 10.6}h5M${x + 4.6} ${y + 13.2}h7`}
        stroke={CREAM_LIGHT}
        strokeWidth="0.5"
        opacity="0.8"
      />
      <circle
        cx={x + 22}
        cy={y + 9}
        r="3.4"
        fill={lit ? CREAM_LIGHT : "#bdb5a6"}
        stroke={WOOD_DARK}
        strokeWidth="0.7"
      />
      <path d={`M${x + 22} ${y + 7}v2l1.4 1`} stroke={BROWN} strokeWidth="0.5" fill="none" />
      <rect
        x={x + 28}
        y={y + 4}
        width="7"
        height="9"
        rx="0.4"
        fill={lit ? CREAM_LIGHT : "#bdb5a6"}
      />
      <rect x={x + 28} y={y + 4} width="7" height="3.6" fill={lit ? MESA : GRAY} />
      <rect x={x + 6} y={y + 20} width="20" height="2.4" fill={lit ? WOOD_DARK : "#7a6f62"} />
      <path
        d={`M${x + 8} ${y + 22}v8M${x + 24} ${y + 22}v8`}
        stroke={lit ? WOOD_DARK : "#6f6458"}
        strokeWidth="1"
      />
      <path
        d={`M${x + 18} ${y + 20}l2 -5h3`}
        stroke={lit ? DESERT_TURQUOISE_DARK : GRAY}
        strokeWidth="0.8"
        fill="none"
      />
      <path d={`M${x + 21.6} ${y + 15}h3.6l-0.8 -1.8h-2z`} fill={lit ? DESERT_TURQUOISE : GRAY} />
      <rect x={x + 10} y={y + 18.4} width="5" height="1.8" fill={lit ? CREAM_LIGHT : GRAY_LIGHT} />
    </g>
  );
}

/** The stucco office block with its up-swept turquoise roof slab and SAGEBRUSH FLATS board. */
function Office({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="12" y="118" width="88" height="118" fill={p.stucco} />
      <rect x="12" y="118" width="6" height="118" fill={p.stuccoShade} opacity="0.7" />
      <rect x="12" y="226" width="88" height="10" fill={p.stuccoShade} />
      <path d="M4 110L106 120V128L4 118Z" fill={p.slab} />
      <path d="M4 118L106 128L104 131L8 121.4Z" fill={p.slabDark} />
      <path
        d="M4 110.4L106 120.4"
        stroke={p.slabLight}
        strokeWidth="1"
        opacity={worn ? 0.3 : 0.85}
      />
      <rect x="18" y="132" width="76" height="12" rx="1.4" fill={p.board} />
      <rect
        x="18"
        y="132"
        width="76"
        height="12"
        rx="1.4"
        fill="none"
        stroke={p.stucco}
        strokeWidth="0.9"
      />
      <text
        x="56"
        y="140.6"
        textAnchor="middle"
        fontSize="6.4"
        fontWeight="800"
        letterSpacing="0.6"
        fill={worn ? GRAY_LIGHT : CREAM_LIGHT}
        opacity={worn ? 0.6 : 1}
        fontFamily={SERIF}
      >
        {worn ? (
          <>
            SAGEBRUSH FL<tspan fillOpacity="0.14">A</tspan>TS
          </>
        ) : (
          "SAGEBRUSH FLATS"
        )}
      </text>
      <Sash
        x={RIBBON.x}
        y={RIBBON.y}
        w={RIBBON.w}
        h={RIBBON.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="vertical"
      >
        {!worn && <OfficeInterior />}
      </Sash>
      <rect
        x={RIBBON.x - 4}
        y={RIBBON.y + RIBBON.h + 3}
        width={RIBBON.w + 8}
        height="3"
        rx="0.8"
        fill={p.stuccoShade}
      />
      <Sash
        x={WASH.x}
        y={WASH.y}
        w={WASH.w}
        h={WASH.h}
        frame={p.sash}
        state={worn ? "grime" : "clean"}
        muntins="none"
        clear="#e6efee"
      />
      <rect
        x={OFFICE_DOOR.x - 2}
        y={OFFICE_DOOR.y - 2}
        width={OFFICE_DOOR.w + 4}
        height={236 - OFFICE_DOOR.y + 2}
        rx="1"
        fill={p.sash}
      />
      <rect
        x={OFFICE_DOOR.x}
        y={OFFICE_DOOR.y}
        width={OFFICE_DOOR.w}
        height={236 - OFFICE_DOOR.y}
        fill={p.door}
      />
      <rect
        x={OFFICE_DOOR.x + 2.4}
        y={OFFICE_DOOR.y + 3}
        width={OFFICE_DOOR.w - 4.8}
        height="22"
        rx="0.6"
        fill={worn ? DIM : "#d3e8e3"}
      />
      <path
        d={`M${OFFICE_DOOR.x + 2.4} ${OFFICE_DOOR.y + 30}h${OFFICE_DOOR.w - 4.8}v34h-${OFFICE_DOOR.w - 4.8}z`}
        stroke={p.doorDark}
        strokeWidth="0.8"
        fill="none"
      />
      <circle cx={OFFICE_DOOR.x + OFFICE_DOOR.w - 3} cy="204" r="0.9" fill={worn ? GRAY : BRASS} />
      <path d="M76 236h24l-1 3H77z" fill={p.stuccoShade} />
      {worn && (
        <>
          <path
            d="M38 118l-4 10 5 6-3 8M86 150l3 8-2 6"
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          <path d="M14 196h10v8H14zM60 214h12v8H60z" fill="#d9c8ac" />
          <path d="M50 112l8 1-1 4-7-1z" fill="#d6dad3" />
          <Grime streaks="M24 146v50M70 170v56M96 124v100" flecks={[[30, 212]]} />
          <CrackedPane x={WASH.x} y={WASH.y} w={WASH.w} h={WASH.h} />
        </>
      )}
    </g>
  );
}

/** The plank loading dock on concrete piers, with its timber bumper and steps. */
function Dock({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="100" y={DOCK + 3} width="210" height={236 - DOCK - 3} fill={p.fascia} />
      {[108, 150, 192, 234, 276].map((px) => (
        <rect key={px} x={px} y={DOCK + 8} width="10" height={236 - DOCK - 8} fill={p.pier} />
      ))}
      <path d={`M100 ${DOCK + 6}h210`} stroke="#3f3328" strokeWidth="2.6" />
      <rect x="100" y={DOCK} width="210" height="3.4" fill={p.deck} />
      <path
        d={Array.from({ length: 35 }, (_, i) => `M${103 + i * 6} ${DOCK}v3.4`).join("")}
        stroke={p.deckLine}
        strokeWidth="0.5"
      />
      <path
        d={`M100 ${DOCK + 0.4}h210`}
        stroke="white"
        strokeWidth="0.6"
        opacity={worn ? 0.15 : 0.5}
      />
      {[0, 1, 2].map((k) => (
        <rect
          key={k}
          x={292}
          y={DOCK + 6 + k * 8}
          width={18 + k * 4}
          height="3"
          fill={p.deck}
          transform={worn && k === 1 ? `rotate(8 ${300} ${DOCK + 14})` : undefined}
        />
      ))}
      {worn && (
        <>
          <path d={`M136 ${DOCK}h14v3.4h-14zM238 ${DOCK}h10v3.4h-10z`} fill={HOLE} opacity="0.8" />
          <path
            d={`M164 ${DOCK + 10}l6 8-2 5M250 ${DOCK + 12}l-5 6`}
            stroke={HOLE}
            strokeWidth="0.8"
            fill="none"
            opacity="0.7"
          />
          <path d={`M206 ${DOCK + 3}l10 0 -2 9h-6z`} fill={HOLE} opacity="0.5" />
        </>
      )}
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Signs, PA and fire
 * -------------------------------------------------------------------------------------------*/

/** The FREIGHT sign cabinet over the center door, with a boomerang fin and a neon star. */
function FreightSign({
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
  const cx = x + w / 2;
  const common = {
    x: cx + 0.8,
    y: y + 24.4,
    textAnchor: "middle" as const,
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: 1.6,
    fontFamily: SANS,
  };
  return (
    <g transform={worn ? `rotate(-3 ${cx} ${y + h})` : undefined}>
      <path
        d={`M${x + 20} ${y + h}v${fasciaTop(x + 20) - y - h}M${x + w - 20} ${y + h}v${fasciaTop(x + w - 20) - y - h}`}
        stroke={p.iron}
        strokeWidth="2"
      />
      <path
        d={`M${x + 6} ${y + 10}L${x - 20} ${y - 12}L${x - 10} ${y - 12}L${x + 10} ${y + 2}Z`}
        fill={p.slab}
      />
      <path
        d={`M${x - 20} ${y - 12}L${x + 6} ${y + 10}`}
        stroke={p.slabLight}
        strokeWidth="0.8"
        opacity={worn ? 0.3 : 0.8}
      />
      {lit && glow && <GlowSpot cx={cx} cy={y + h / 2} r={62} glow={glow} />}
      <rect x={x} y={y} width={w} height={h} rx="3" fill={p.stucco} />
      <rect x={x + 2.6} y={y + 2.6} width={w - 5.2} height={h - 5.2} rx="2" fill={p.slabDark} />
      {lit ? (
        <g>
          {neon && (
            <text
              {...common}
              fill={NEON_ROSE.tube}
              stroke={NEON_ROSE.tube}
              strokeWidth="3"
              filter={`url(#${neon})`}
            >
              FREIGHT
            </text>
          )}
          <text {...common} fill="none" stroke={NEON_ROSE.tube} strokeWidth="1.9">
            FREIGHT
          </text>
          <text {...common} fill="none" stroke={NEON_ROSE.core} strokeWidth="0.7">
            FREIGHT
          </text>
          {SIGN_BULBS.map((bx) => (
            <circle key={bx} cx={bx} cy={y + h - 5.4} r="1" fill={GLOW_SOFT} />
          ))}
        </g>
      ) : (
        <g>
          <text {...common} fill="none" stroke={GRAY} strokeWidth="1.3" opacity="0.75">
            {worn ? (
              <>
                FR<tspan strokeOpacity="0.2">E</tspan>IGHT
              </>
            ) : (
              "FREIGHT"
            )}
          </text>
          {SIGN_BULBS.map((bx, i) =>
            worn && i % 3 === 1 ? null : (
              <circle key={bx} cx={bx} cy={y + h - 5.4} r="0.8" fill={worn ? DIM : GRAY_LIGHT} />
            ),
          )}
        </g>
      )}
      <NeonStar x={x - 16} y={y - 16} r={7} lit={lit} neon={neon} broken={worn} />
      {worn && (
        <path
          d={`M${x + w - 12} ${y + 3}l6 5-3 5M${x + 6} ${y + h - 4}l4 -3`}
          stroke={HOLE}
          strokeWidth="0.7"
          fill="none"
          opacity="0.7"
        />
      )}
    </g>
  );
}

/** The yard paging horns on a mast at the far end of the roof, aimed down the siding. */
function YardMast({ worn }: { worn?: boolean }) {
  if (worn) {
    return (
      <g>
        <path d="M292 124V108l6 -10" stroke={GRAY} strokeWidth="1.6" fill="none" />
        <path d="M296 102q6 4 4 12" stroke={GRAY} strokeWidth="0.6" fill="none" />
        <g transform="rotate(64 300 114)">
          <path d="M300 114l8 -4v8z" fill={GRAY} />
        </g>
      </g>
    );
  }
  return (
    <g>
      <path d="M292 124V92" stroke={FRESH.iron} strokeWidth="1.6" />
      <path d="M288 124h8" stroke={FRESH.iron} strokeWidth="1.4" />
      <SpeakerHorn x={294} y={96} s={0.6} />
      <SpeakerHorn x={290} y={96} dir={-1} s={0.6} />
    </g>
  );
}

/** The crew's enamel wash-up sink on the dock wall, with its teal supply run. */
function FreightSink() {
  return (
    <g>
      <WaterPipe d={`M102 ${DOCK}v-10h2`} valve={[102, 204]} />
      <g transform="translate(103.5 196) scale(0.7)">
        <Sink x={0} y={0} w={14} />
      </g>
      <rect x="102" y="199" width="12" height="2" rx="0.6" fill={CREAM_LIGHT} opacity="0.8" />
    </g>
  );
}

/* ---------------------------------------------------------------------------------------------
 * Grounds
 * -------------------------------------------------------------------------------------------*/

function Siding({ worn }: { worn?: boolean }) {
  return (
    <g>
      <path d="M0 238H320V243H0Z" fill={worn ? "#cbb48f" : "#d8c09a"} />
      <RailTrack x1={-6} y1={250} x2={326} y2={250} worn={worn} />
    </g>
  );
}

function WornGrounds({ clutter }: { clutter: ReturnType<BuildingIds["clutter"]> }) {
  return (
    <g {...clutter}>
      <SandDrift x1={98} x2={150} y={236} h={8} />
      <SandDrift x1={236} x2={296} y={236} h={6} />
      <SandDrift x1={10} x2={44} y={236} h={7} />
      <Tumbleweed x={60} y={240} s={0.9} />
      <Tumbleweed x={178} y={210} s={0.7} />
      <Tumbleweed x={286} y={258} s={0.8} />
      <DesertGrass x={22} y={244} s={0.8} />
      <DesertGrass x={128} y={262} s={0.7} flip />
      <DesertGrass x={214} y={244} s={0.7} />
      <DesertGrass x={306} y={240} s={0.8} flip />
      <Sagebrush x={40} y={264} s={0.7} dry />
      <Sagebrush x={248} y={266} s={0.6} dry flip />
      <PricklyPear x={8} y={250} s={0.7} dry />
      <Barrel x={140} y={244} s={0.9} worn tipped />
      <g transform="translate(196 262) rotate(-6)">
        <rect x="-14" y="-3" width="28" height="3" fill="#a3957e" />
        <rect x="-12" y="-6" width="3" height="3" fill="#8f826c" />
        <rect x="9" y="-6" width="3" height="3" fill="#8f826c" />
        <rect x="-14" y="-7.6" width="28" height="2" fill="#a3957e" />
      </g>
      <path d="M90 258l8-2 3 3-9 2zM262 244l7-1 1 2-7 1z" fill={GRAY_LIGHT} />
    </g>
  );
}

/** A half-barrel planter with a barrel cactus, set at (`x`, `y`). */
function CactusPlanter({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.4} rx="7" ry="1.6" fill={SHADOW} />
      <path d={`M${x - 6} ${y}l-1 -7h14l-1 7z`} fill={WOOD} />
      <path d={`M${x - 6.6} ${y - 5}h13.2`} stroke={FRESH.iron} strokeWidth="0.9" />
      <ellipse cx={x} cy={y - 11} rx="4.6" ry="5" fill={CACTUS} />
      <path
        d={`M${x - 2} ${y - 15.4}v8.6M${x + 2} ${y - 15.4}v8.6`}
        stroke={CACTUS_DARK}
        strokeWidth="0.6"
        opacity="0.7"
      />
      <circle cx={x - 1} cy={y - 16} r="1.2" fill={MESA} />
      <circle cx={x + 1.4} cy={y - 15.6} r="1" fill={GOLD} />
    </g>
  );
}

/** A two-wheel hand truck with a crate, parked on the dock at `x`. */
function HandTruck({ x }: { x: number }) {
  return (
    <g>
      <ellipse cx={x + 4} cy={DOCK + 0.4} rx="8" ry="1.2" fill={SHADOW} />
      <CargoCrate x={x - 2} y={DOCK - 1.6} w={11} h={10} />
      <path
        d={`M${x + 10} ${DOCK - 2}L${x + 13} ${DOCK - 22}M${x + 11} ${DOCK - 22}h4`}
        stroke={MESA_DARK}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d={`M${x - 3} ${DOCK - 1}h14`} stroke={MESA_DARK} strokeWidth="1.2" />
      <circle cx={x + 9} cy={DOCK - 2} r="2" fill="#3a3530" />
    </g>
  );
}

function FreshGrounds() {
  return (
    <g>
      <CactusPlanter x={30} y={240} />
      <CactusPlanter x={66} y={240} />
      <PricklyPear x={10} y={258} s={0.8} bloom />
      <Sagebrush x={44} y={266} s={0.7} />
      <Sagebrush x={300} y={266} s={0.7} flip />
      <DesertGrass x={260} y={264} s={0.7} green />
      <HandTruck x={156} />
      <CargoCrate x={226} y={DOCK} w={12} h={10} />
      <CargoCrate x={238} y={DOCK} w={10} h={8} />
      <CargoCrate x={229} y={DOCK - 10} w={8} h={7} />
      <Barrel x={124} y={DOCK} s={0.75} />
      <g>
        <ellipse cx="110" cy="236.6" rx="8" ry="1.4" fill={SHADOW} />
        <rect x="103" y="226" width="14" height="10" rx="1.4" fill={MESA} />
        <rect x="105" y="228" width="10" height="3" fill={CREAM_LIGHT} />
        <text
          x="110"
          y="230.6"
          textAnchor="middle"
          fontSize="2.4"
          fontWeight="800"
          fill={MESA_DARK}
          fontFamily={SANS}
        >
          REA
        </text>
      </g>
    </g>
  );
}

/**
 * Building 21, the first of Sagebrush Flats: the railroad freight house on the siding, a long
 * buff-brick warehouse under a corrugated roof with three sliding loading doors on a timber
 * dock, a turquoise Googie canopy with RLM dock lamps, and a stucco freight office with an
 * up-swept roof slab and the SAGEBRUSH FLATS board. Run-down, a door has jumped its track,
 * the office is boarded, the dock is broken, the yard horns hang off a bent mast and the
 * FREIGHT sign is dead and ghost-lettered; restored, the FREIGHT sign glows in rose neon over
 * the loading doors with the center door rolled open on a lamp-lit aisle.
 */
export function FreightHouse({ completedJobs = 8, ...svg }: BuildingProps) {
  const ids = useBuilding(completedJobs);
  const { glow, neon, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <DesertBuildingSvg name="Freight House" ids={ids} svg={svg}>
      <Siding worn />
      <g {...until(6)}>
        <YardMast worn />
      </g>
      <Roof p={WORN} worn />
      <WarehouseWall p={WORN} worn />
      <SlidingDoors p={WORN} worn />
      <Canopy p={WORN} worn />
      <FreightSign p={WORN} worn />
      <Office p={WORN} worn />
      <g {...until(1)}>
        <Boards x={RIBBON.x} y={RIBBON.y} w={RIBBON.w / 2 - 2} h={RIBBON.h} />
        <Boards x={RIBBON.x + RIBBON.w / 2 + 2} y={RIBBON.y} w={RIBBON.w / 2 - 2} h={RIBBON.h} />
        <Boards x={OFFICE_DOOR.x} y={OFFICE_DOOR.y + 8} w={OFFICE_DOOR.w} h={40} />
      </g>
      <Dock p={WORN} worn />
      <g {...until(2)}>
        <DeadBayLamps />
      </g>

      <g {...overlay(5)}>
        <Roof p={FRESH} />
        <WarehouseWall p={FRESH} />
        <SlidingDoors p={FRESH} />
        <Canopy p={FRESH} />
        <FreightSign p={FRESH} />
        <Office p={FRESH} />
        <SpeakerHorn x={300} y={176} dir={-1} s={0.62} />
        <path d="M304 168v8" stroke={FRESH.iron} strokeWidth="0.8" />
      </g>
      <g {...overlay(1)}>
        <GlowSpot cx={RIBBON.x + RIBBON.w / 2} cy={RIBBON.y + 16} r={30} glow={glow} />
        <Sash
          x={RIBBON.x}
          y={RIBBON.y}
          w={RIBBON.w}
          h={RIBBON.h}
          frame={DESERT_TURQUOISE_DARK}
          state="clean"
          muntins="vertical"
        >
          <OfficeInterior lit />
          <rect
            x={RIBBON.x}
            y={RIBBON.y}
            width={RIBBON.w}
            height={RIBBON.h}
            fill={GLOW_SOFT}
            opacity="0.3"
          />
          <rect
            x={RIBBON.x + 6}
            y={RIBBON.y + 1}
            width="26"
            height="1.8"
            rx="0.9"
            fill={GLOW_SOFT}
          />
        </Sash>
        <rect
          x={OFFICE_DOOR.x + 2.4}
          y={OFFICE_DOOR.y + 3}
          width={OFFICE_DOOR.w - 4.8}
          height="22"
          rx="0.6"
          fill={GLOW_SOFT}
          opacity="0.9"
        />
        <GlowSpot cx={88} cy={176} r={16} glow={glow} />
        <g>
          <path d="M100 152h-4v4" stroke={DESERT_TURQUOISE_DARK} strokeWidth="1.2" fill="none" />
          <path d="M91 156h10l-2 -3h-6z" fill={DESERT_TURQUOISE} />
          <ellipse cx="96" cy="156.4" rx="3" ry="1" fill={GLOW_SOFT} />
          <GlowSpot cx={96} cy={166} r={14} glow={glow} />
        </g>
      </g>
      <g {...overlay(3)}>
        <rect x={WASH.x} y={WASH.y} width={WASH.w} height={WASH.h} fill="#e6efee" />
        <rect
          x={WASH.x}
          y={WASH.y}
          width={WASH.w}
          height={WASH.h}
          fill={GLOW_SOFT}
          opacity="0.55"
        />
        <path
          d={`M${WASH.x + 1.6} ${WASH.y + 7}h6.8`}
          stroke={DESERT_TURQUOISE_LIGHT}
          strokeWidth="1.2"
        />
        <path
          d={`M${WASH.x + 5} ${WASH.y + 7}v-3c0-1.2 1.6-1.2 1.6 0`}
          stroke={CHROME}
          strokeWidth="0.7"
          fill="none"
        />
        <rect x="66" y="96" width="3" height="16" fill="#7d7a74" />
        <path d="M65 96h5l-0.6-2h-3.8z" fill="#7d7a74" />
        <WaterPipe d="M62 236v-60h5v-6" valve={[62, 214]} />
      </g>
      <g {...overlay(4)}>
        <FreightSink />
      </g>
      <g {...overlay(2)}>
        <Dock p={FRESH} />
        {BAY_LAMPS.map((x) => (
          <BayLamp key={x} x={x} lit glow={glow} />
        ))}
      </g>
      <g {...overlay(6)}>
        <Siding />
        <YardMast />
        <SoundWaves x={308} y={96} s={0.5} />
        <SoundWaves x={276} y={96} dir={-1} s={0.5} />
      </g>
      <g {...layer(5)}>
        <SoundWaves x={287} y={176} dir={-1} s={0.4} />
      </g>
      <g {...overlay(7)}>
        <SmokeAlarm x={RIBBON.x + 28} y={RIBBON.y + 1.6} r={2.4} />
        <path d="M69 236v-26" stroke={CONDUIT} strokeWidth="0.9" opacity="0.8" />
        <PullStation x={69} y={206} />
      </g>

      <WornGrounds clutter={ids.clutter()} />
      <g {...overlay(8)}>
        <path d={`M168 ${TRACK_Y + 3}V180`} stroke={CONDUIT} strokeWidth="0.9" opacity="0.7" />
        <AlarmBell x={168} y={184} s={0.5} />
        <FreightSign p={FRESH} lit neon={neon} glow={glow} />
        {DOORS.map((dx) => (
          <rect
            key={dx}
            x={dx}
            y={TRACK_Y + 2}
            width={DOOR_W}
            height="3"
            fill={GLOW}
            opacity="0.25"
          />
        ))}
        <FreshGrounds />
        <path
          d={`M${SIGN.x} ${SIGN.y + SIGN.h + 2}h${SIGN.w}`}
          stroke={GLOW}
          strokeWidth="2"
          opacity="0.35"
        />
      </g>
    </DesertBuildingSvg>
  );
}
