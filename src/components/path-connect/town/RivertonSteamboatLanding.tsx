import type { ReactNode, SVGProps } from "react";
import { useBuilding, wornPaint, type BuildingIds, type BuildingProps } from "./building";
import { Ripples } from "./bluebird-lake-kit";
import { ChippedPaint, CrackedPane, MissingShingles, ScrubTuft } from "./cedar-hollow-kit";
import { LampPost } from "./kit";
import {
  AQUA,
  BRASS,
  BROWN,
  CHROME,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GRAY,
  GRAY_LIGHT,
  SHADOW,
  WOOD,
  WOOD_DARK,
} from "./palette";
import {
  AlarmBell,
  Boards,
  BuildingSvg,
  GlowSpot,
  Grime,
  Lantern,
  Pendant,
  PullStation,
  Sash,
  Sink,
  SpeakerHorn,
  WaterPipe,
} from "./parts";
import {
  BRICK_RED,
  BRICK_RED_DARK,
  NAVY,
  NAVY_DARK,
  NAVY_LIGHT,
  RIVER,
  RIVER_DARK,
  RIVER_LIGHT,
  ROPE,
  STEAMBOAT,
  STEAMBOAT_SHADE,
} from "./riverton";
import {
  Barrel,
  Bollard,
  CargoCrate,
  CottonBale,
  MooringLine,
  PaddlewheelerTop,
  PrairieTuft,
  RopeCoil,
  SANS,
  SERIF,
  Wharf,
} from "./riverton-kit";

const FRESH = {
  board: STEAMBOAT,
  batten: STEAMBOAT_SHADE,
  trim: NAVY,
  roof: NAVY_DARK,
  roofLine: NAVY,
  roofLight: NAVY_LIGHT,
  door: BRICK_RED,
  doorDark: BRICK_RED_DARK,
  sign: NAVY,
  signRim: STEAMBOAT,
  pump: BRICK_RED,
  pumpDark: BRICK_RED_DARK,
  iron: "#4a4d52",
};
type Paint = typeof FRESH;
const WORN = wornPaint(FRESH);

const r2 = (n: number) => +n.toFixed(2);
const HOLE = "#5b4535";
const PLANK = "#a99c86";
const MAP_PLANK = "#b9a98d";
const MURK = "#7f8a78";
const MURK_DARK = "#6d7866";
const SCUM = "#8f9a62";
const HOSE = "#4f7d6a";
const TIRE_HOSE = "#3a3530";
const DIM = "#7d786e";

const EAVE = 146;
const DECK = 210;
const OFFICE = { x: 40, w: 76 };
const MASTER_WINDOW = { x: 46, y: 160, w: 22, h: 20 };
const TICKET_WINDOW = { x: 98, y: 162, w: 14, h: 15 };
const FASCIA_LIGHTS = [34, 62, 90, 118, 146, 174, 202, 230, 258, 286] as const;
const REACH = "M246 226V92H304V226Z";
/** The map draws the landing 128 wide, so one map unit is 2.5 of this frame's. */
const MAP_K = 128 / 320;
/** Standalone, the landing steps back to make room for the boat moored off its east end. */
const SCENE = "translate(4 42) scale(0.78)";
const SIGN_BULBS = Array.from({ length: 15 }, (_, i) => 34 + i * 6.3);

/** The river in front of the landing: green-brown and rippled, or murky with scum. */
function LandingWater({ murky, reach }: { murky?: boolean; reach?: string }) {
  return (
    <g>
      {reach && (
        <g>
          <path d={REACH} fill={`url(#${reach}${murky ? "-murk" : ""})`} />
          <path
            d="M246 222V100M304 222V100"
            stroke={murky ? MURK_DARK : RIVER_DARK}
            strokeWidth="1.4"
            opacity="0.5"
          />
          {murky ? (
            <path
              d="M290 150c5-2 10-1 13 1-4 2-9 2-13-1zM250 184c4-1 8-1 10 1-3 1-7 1-10-1z"
              fill={SCUM}
              opacity="0.8"
            />
          ) : (
            <Ripples
              lines={[
                [292, 140, 8],
                [252, 176, 7],
                [294, 200, 7],
              ]}
              color={RIVER_LIGHT}
            />
          )}
        </g>
      )}
      <path d="M0 222H320V252C276 272 210 280 160 280S44 272 0 252Z" fill={murky ? MURK : RIVER} />
      <path d="M0 222H320V227H0Z" fill={murky ? MURK_DARK : RIVER_DARK} opacity="0.6" />
      {murky ? (
        <g>
          <path
            d="M30 252c10-3 22-2 28 2-8 3-20 3-28-2zM210 262c12-3 22-2 28 2-8 3-20 3-28-2zM290 246c6-2 12-1 16 1-5 2-11 2-16-1z"
            fill={SCUM}
            opacity="0.8"
          />
          <path d="M88 246l-6-8M88 246l7-6M82 238l-3-1" stroke="#7a6a58" strokeWidth="1.2" />
          <path d="M60 258c3-1 6-1 8 0" stroke={MURK_DARK} strokeWidth="2" opacity="0.7" />
        </g>
      ) : (
        <Ripples
          lines={[
            [24, 248, 18],
            [104, 262, 22],
            [190, 250, 16],
            [262, 266, 20],
            [150, 274, 14],
          ]}
          color={RIVER_LIGHT}
        />
      )}
    </g>
  );
}

/** The plank wharf on its tarred piles, with cast-iron bollards along the river edge. */
function LandingDeck({ worn }: { worn?: boolean }) {
  return (
    <g>
      <Wharf
        x={14}
        y={DECK}
        w={292}
        depth={8}
        legs={14}
        worn={worn}
        broken={worn ? [6, 7, 22, 30, 51, 52] : []}
        water={worn ? MURK_DARK : RIVER_DARK}
      />
      {[24, 150, 222, 296].map((bx, i) => (
        <Bollard key={bx} x={bx} y={212} worn={worn} s={0.8} lean={worn && i === 2 ? 12 : 0} />
      ))}
      {worn && (
        <path
          d="M40 214l6 2 4-1M170 212l5 3 6-1M260 213l4 3"
          stroke={HOLE}
          strokeWidth="0.6"
          fill="none"
          opacity="0.6"
        />
      )}
    </g>
  );
}

/** Landing master's desk seen through the office window: a gooseneck desk lamp and a ledger. */
function MasterDesk({ lit }: { lit?: boolean }) {
  const { x, y, w, h } = MASTER_WINDOW;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={lit ? "#f3e2c0" : "#d9cdb8"} />
      <rect x={x} y={y} width={w} height="5" fill={lit ? "#e6cfa4" : "#c9bca6"} />
      <rect x={x + 2} y={y + 3} width="7" height="5" rx="0.6" fill={lit ? "#c9a46f" : "#b3a283"} />
      <path d={`M${x + 3} ${y + 4.6}h5M${x + 3} ${y + 6.2}h4`} stroke={BROWN} strokeWidth="0.4" />
      <rect x={x} y={y + 14} width={w} height="2.4" fill={lit ? WOOD : "#8d7c66"} />
      <rect x={x} y={y + 16.4} width={w} height={h - 16.4} fill={lit ? WOOD_DARK : "#7d6f60"} />
      <path
        d={`M${x + 15} ${y + 14}v-4l3-3`}
        stroke={lit ? NAVY : GRAY}
        strokeWidth="0.8"
        fill="none"
      />
      <path d={`M${x + 16} ${y + 6}l4 1-1 3z`} fill={lit ? NAVY : GRAY} />
      {lit && <circle cx={x + 19} cy={y + 10} r="2.4" fill={GLOW_SOFT} opacity="0.9" />}
      <rect x={x + 4} y={y + 12.4} width="7" height="1.6" fill={lit ? STEAMBOAT : GRAY_LIGHT} />
    </g>
  );
}

/** The 1950s two-way marine radio set on the landing master's desk. */
function DeskRadio() {
  const { x, y } = MASTER_WINDOW;
  return (
    <g transform={`translate(${x + 3} ${y + 7.6})`}>
      <rect x="0" y="0" width="9" height="6.4" rx="1" fill="#5a4a3c" />
      <rect x="1" y="1" width="4.4" height="2.6" rx="0.4" fill={GOLD} opacity="0.9" />
      <circle cx="7" cy="2.2" r="0.9" fill={CREAM_LIGHT} />
      <circle cx="7" cy="4.6" r="0.9" fill={CREAM_LIGHT} />
      <path d="M1 5h4.4" stroke={CREAM_LIGHT} strokeWidth="0.5" />
      <path d="M2 0v-3l2-1" stroke={CHROME} strokeWidth="0.5" fill="none" />
    </g>
  );
}

/**
 * The white board-and-batten landing office under a navy hip roof: the landing master's window,
 * a red half-glass door with a transom, and the ticket window under its own little awning.
 */
function LandingOffice({ p, worn }: { p: Paint; worn?: boolean }) {
  const { x, w } = OFFICE;
  const T = TICKET_WINDOW;
  return (
    <g>
      <rect x={x} y={EAVE} width={w} height={DECK - EAVE} fill={p.board} />
      <path
        d={Array.from({ length: 15 }, (_, i) => `M${x + 3 + i * 5} ${EAVE + 2}V${DECK}`).join("")}
        stroke={p.batten}
        strokeWidth="1.2"
      />
      <rect x={x} y={DECK - 6} width={w} height="6" fill={p.batten} opacity="0.7" />
      <rect x={x + w - 4} y={EAVE} width="4" height={DECK - EAVE} fill={p.batten} opacity="0.5" />
      <path d="M32 148L54 122H102L124 148Z" fill={p.roof} />
      <path
        d={Array.from({ length: 5 }, (_, i) => {
          const y = 127 + i * 4.4;
          const k = (y - 122) / 26;
          return `M${r2(54 - 22 * k)} ${y}H${r2(102 + 22 * k)}`;
        }).join("")}
        stroke={p.roofLine}
        strokeWidth="0.7"
        opacity="0.7"
      />
      <path d="M36 144L55 123" stroke="white" strokeWidth="0.7" opacity={worn ? 0.15 : 0.35} />
      <path d="M54 122H102" stroke={p.roofLight} strokeWidth="1.6" />
      {[60, 72, 84, 96].map((cx) => (
        <path
          key={cx}
          d={`M${cx} 122v-3l2 -2l2 2v3`}
          stroke={p.iron}
          strokeWidth="0.7"
          fill="none"
        />
      ))}
      <rect x="30" y={EAVE} width="96" height="3" rx="1" fill={p.batten} />
      <path d={`M30 ${EAVE + 3.6}h96`} stroke={p.trim} strokeWidth="0.8" opacity="0.6" />

      <Sash
        x={MASTER_WINDOW.x}
        y={MASTER_WINDOW.y}
        w={MASTER_WINDOW.w}
        h={MASTER_WINDOW.h}
        frame={p.trim}
        state={worn ? "grime" : "clean"}
        muntins="cross"
      >
        {!worn && <MasterDesk />}
      </Sash>
      <rect x="42" y="182.6" width="30" height="2.6" rx="0.8" fill={p.batten} />
      <rect x="42" y="184.6" width="30" height="1.2" fill={p.trim} opacity="0.5" />

      <rect x="76" y="155" width="16" height={DECK - 155} rx="1" fill={p.trim} />
      <rect x="78" y="157" width="12" height="5" fill={worn ? DIM : "#d3e8e3"} />
      <path d="M84 157v5" stroke={p.trim} strokeWidth="0.8" />
      <rect x="78" y="163" width="12" height={DECK - 163} fill={p.door} />
      <rect x="80" y="165" width="8" height="12" rx="0.6" fill={worn ? DIM : "#d3e8e3"} />
      <rect
        x="80"
        y="181"
        width="8"
        height="24"
        rx="0.6"
        fill="none"
        stroke={p.doorDark}
        strokeWidth="0.7"
      />
      <circle cx="88.6" cy="189" r="0.9" fill={worn ? GRAY : BRASS} />
      <rect x="77" y="178" width="14" height="2" rx="0.6" fill={worn ? GRAY : CHROME} />

      <rect x="96" y="151.4" width="18" height="6" rx="0.8" fill={p.sign} />
      <text
        x="105"
        y="155.9"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="800"
        letterSpacing="0.2"
        fill={worn ? GRAY_LIGHT : STEAMBOAT}
        opacity={worn ? 0.55 : 1}
        fontFamily={SANS}
      >
        {worn ? (
          <>
            TIC<tspan fillOpacity="0.15">K</tspan>ETS
          </>
        ) : (
          "TICKETS"
        )}
      </text>
      <Sash
        x={T.x}
        y={T.y}
        w={T.w}
        h={T.h}
        frame={p.trim}
        state={worn ? "grime" : "clean"}
        muntins="none"
      />
      <path
        d={`M${T.x + 2} ${T.y}v${T.h}M${T.x + 5} ${T.y}v${T.h}M${T.x + 9} ${T.y}v${T.h}M${T.x + 12} ${T.y}v${T.h}`}
        stroke={worn ? GRAY : BRASS}
        strokeWidth="0.5"
        opacity="0.8"
      />
      <path d={`M${T.x - 3} ${T.y + T.h + 3}h${T.w + 6}l-1 3h${-(T.w + 4)}z`} fill={WOOD} />
      <path
        d={`M${T.x - 4} ${T.y - 4}h${T.w + 8}l-2 5h${-(T.w + 4)}z`}
        fill={worn ? WORN.sign : NAVY}
      />
      <path
        d={Array.from({ length: 4 }, (_, i) => `M${T.x - 2 + i * 6} ${T.y - 4}l-0.6 5`).join("")}
        stroke={worn ? GRAY_LIGHT : STEAMBOAT}
        strokeWidth="2"
        opacity={worn ? 0.4 : 1}
      />

      {worn && (
        <>
          <Boards x={MASTER_WINDOW.x} y={MASTER_WINDOW.y} w={MASTER_WINDOW.w} h={MASTER_WINDOW.h} />
          <CrackedPane x={T.x} y={T.y} w={T.w} h={T.h} />
          <path d="M78 163l12 47M90 163l-12 47" stroke={PLANK} strokeWidth="1.8" />
          <MissingShingles x={62} y={128} w={16} h={6} angle={-3} />
          <MissingShingles x={96} y={136} w={10} h={5} angle={30} />
          <path d="M66 122h8v3h-8z" fill={HOLE} opacity="0.7" />
          <Grime
            streaks="M44 150v52M74 150v30M112 150v54"
            flecks={[
              [70, 192],
              [96, 196],
            ]}
          />
          <ChippedPaint
            spots={[
              [52, 194, 0.6],
              [104, 198, 0.5],
            ]}
          />
          <path d="M40 200h6v4h-6zM108 186h6v5h-6z" fill={HOLE} opacity="0.45" />
        </>
      )}
    </g>
  );
}

/** The life ring on the office wall beside the door. */
function LifeRing({ worn }: { worn?: boolean }) {
  const a = worn ? "#d8d2c6" : STEAMBOAT;
  const b = worn ? "#b49a8c" : BRICK_RED;
  return (
    <g transform={worn ? "rotate(28 105 197)" : undefined}>
      <path d="M105 189.4v-1.6" stroke={worn ? GRAY : CHROME} strokeWidth="0.8" />
      <circle cx="105" cy="197" r="6" fill="none" stroke={a} strokeWidth="3" />
      <circle
        cx="105"
        cy="197"
        r="6"
        fill="none"
        stroke={b}
        strokeWidth="3"
        strokeDasharray="4.7 4.7"
      />
      <path
        d="M99.4 194q5.6 -3 11.2 0M99.4 200q5.6 3 11.2 0"
        stroke={worn ? "#b3a283" : ROPE}
        strokeWidth="0.6"
        fill="none"
      />
      {worn && <path d="M105 203v6" stroke="#b3a283" strokeWidth="0.6" />}
    </g>
  );
}

/** The roof sign: a navy board on an iron frame, crowned with a pilot's wheel. */
function LandingSign({ p, worn, lit }: { p: Paint; worn?: boolean; lit?: boolean }) {
  return (
    <g>
      <path
        d="M56 123V114M100 123V114M56 120l44-5M100 120l-44-5"
        stroke={p.iron}
        strokeWidth="1.3"
      />
      <g transform={worn ? "rotate(-5 78 104)" : undefined}>
        <g transform={worn ? "rotate(18 78 88)" : undefined}>
          <circle cx="78" cy="88" r="9" fill="none" stroke={worn ? GRAY : WOOD} strokeWidth="1.6" />
          <circle cx="78" cy="88" r="3" fill={worn ? GRAY : WOOD} />
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2;
            if (worn && i === 3) return null;
            return (
              <path
                key={i}
                d={`M${r2(78 + Math.cos(a) * 2)} ${r2(88 + Math.sin(a) * 2)}L${r2(78 + Math.cos(a) * 12.4)} ${r2(88 + Math.sin(a) * 12.4)}`}
                stroke={worn ? GRAY : WOOD}
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            );
          })}
          <circle cx="78" cy="88" r="1.2" fill={worn ? GRAY_LIGHT : BRASS} />
        </g>
        <rect x="30" y="94" width="96" height="21" rx="2.4" fill={p.signRim} />
        <rect x="32.4" y="96.4" width="91.2" height="16.2" rx="1.6" fill={p.sign} />
        <path d="M36 99h84" stroke={worn ? GRAY : NAVY_LIGHT} strokeWidth="0.5" opacity="0.8" />
        <text
          x="78"
          y="106"
          textAnchor="middle"
          fontSize="7.6"
          fontWeight="800"
          letterSpacing="0.5"
          fill={worn ? GRAY_LIGHT : STEAMBOAT}
          opacity={worn ? 0.6 : 1}
          fontFamily={SERIF}
        >
          {worn ? (
            <>
              RIVERT<tspan fillOpacity="0.14">O</tspan>N LAND<tspan fillOpacity="0.14">I</tspan>NG
            </>
          ) : (
            "RIVERTON LANDING"
          )}
        </text>
        <text
          x="78"
          y="110.8"
          textAnchor="middle"
          fontSize="3.2"
          fontWeight="700"
          letterSpacing="0.6"
          fill={worn ? GRAY_LIGHT : GOLD}
          opacity={worn ? 0.35 : 1}
          fontFamily={SANS}
        >
          STEAMBOAT EXCURSIONS · EST. 1889
        </text>
        {lit &&
          SIGN_BULBS.map((bx) => (
            <g key={bx}>
              <circle cx={r2(bx)} cy="95.2" r="1.1" fill={GLOW_SOFT} />
              <circle cx={r2(bx)} cy="113.8" r="1.1" fill={GLOW_SOFT} />
            </g>
          ))}
        {lit && (
          <>
            <circle cx="31.2" cy="104.6" r="1.1" fill={GLOW_SOFT} />
            <circle cx="124.8" cy="104.6" r="1.1" fill={GLOW_SOFT} />
          </>
        )}
        {worn && (
          <>
            <path d="M112 96l6 5-3 6M40 108l4 3" stroke={HOLE} strokeWidth="0.7" fill="none" />
            <path d="M34 115v8M120 115v6" stroke="#8a5a3a" strokeWidth="1.4" opacity="0.5" />
          </>
        )}
      </g>
    </g>
  );
}

/** The board-and-batten washroom lean-to on the office's river side, with its vent stack. */
function LandingWashroom({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="124.6" y="160" width="2.4" height="12" fill={worn ? GRAY : "#7d7a74"} />
      <rect x="116" y="172" width="20" height={DECK - 172} fill={p.board} />
      <path
        d="M119 174V210M123 174V210M127 174V210M131 174V210"
        stroke={p.batten}
        strokeWidth="1"
      />
      <path d="M136 172v38" stroke={p.trim} strokeWidth="1.6" />
      <path d="M114 166L139 172V176L114 170Z" fill={p.roof} />
      <Sash
        x={120}
        y={180}
        w={11}
        h={9}
        frame={p.trim}
        state={worn ? "grime" : "clean"}
        muntins="none"
        clear="#e6efee"
      >
        {!worn && (
          <>
            <path d="M121 186.6h9" stroke={NAVY_LIGHT} strokeWidth="1.2" />
            <g transform="translate(125.6 187.6) scale(0.5)">
              <Sink x={0} y={0} w={12} />
            </g>
          </>
        )}
      </Sash>
      {worn ? (
        <>
          <Boards x={120} y={180} w={11} h={9} />
          <path d="M124 160l2-4M127 158l-1 4" stroke={GRAY} strokeWidth="0.7" />
          <Grime streaks="M118 176v30M134 178v26" />
        </>
      ) : (
        <path d="M124.2 160h3.2l-0.4-2h-2.4z" fill="#7d7a74" />
      )}
    </g>
  );
}

/** The boat-wash standpipe at the deck edge with its brass hose bib and a coiled green hose. */
function BoatWashTap({ worn }: { worn?: boolean }) {
  if (worn) {
    return (
      <g>
        <path d="M142 210v-12h3" stroke="#8a5a3a" strokeWidth="1.6" fill="none" />
        <path d="M145 196.6v3" stroke={GRAY} strokeWidth="1.2" />
        <path d="M146 199c0 2 1 4 0 6" stroke="#8a5a3a" strokeWidth="0.6" fill="none" />
        <path d="M128 208c4-2 8 0 9 2" stroke="#5e6b5f" strokeWidth="1.1" fill="none" />
      </g>
    );
  }
  return (
    <g>
      <WaterPipe d="M142 218v-20h3" valve={[142, 206]} />
      <path d="M145 196.6v3M143.6 196.6h3" stroke={BRASS} strokeWidth="1" />
      <path d="M145 200c3 2 4 6 2 9" stroke={HOSE} strokeWidth="1.2" fill="none" />
      <ellipse cx="127" cy="199" rx="4.6" ry="4" fill="none" stroke={HOSE} strokeWidth="1.3" />
      <ellipse cx="127" cy="199" rx="2.8" ry="2.4" fill="none" stroke={HOSE} strokeWidth="1.1" />
      <path d="M127 194.6v-1.4" stroke={CHROME} strokeWidth="0.8" />
      <path
        d="M147.6 209c1 2 1.6 4 1 6"
        stroke={AQUA}
        strokeWidth="0.9"
        strokeDasharray="1 1"
        fill="none"
      />
    </g>
  );
}

/** The fuel dock at the upstream end: a red marine gas pump under a hanging FUEL board. */
function FuelDock({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M40 158H20" stroke={p.iron} strokeWidth="1.2" />
      <path d="M22 158v2M37 158v2" stroke={p.iron} strokeWidth="0.6" />
      <g transform={worn ? "rotate(9 22 160)" : undefined}>
        <rect x="19" y="160" width="20" height="8" rx="1" fill={p.signRim} />
        <rect x="20" y="161" width="18" height="6" rx="0.6" fill={p.pump} />
        <text
          x="29"
          y="165.6"
          textAnchor="middle"
          fontSize="4"
          fontWeight="800"
          letterSpacing="0.4"
          fill={worn ? GRAY_LIGHT : STEAMBOAT}
          opacity={worn ? 0.55 : 1}
          fontFamily={SANS}
        >
          {worn ? (
            <>
              F<tspan fillOpacity="0.15">U</tspan>EL
            </>
          ) : (
            "FUEL"
          )}
        </text>
      </g>
      <g transform={worn ? "rotate(-6 28 210)" : undefined}>
        <ellipse cx="28" cy="210.6" rx="6" ry="1.4" fill={SHADOW} />
        <rect x="22.6" y="184" width="10.8" height="26" rx="2" fill={p.pump} />
        <rect x="22.6" y="206" width="10.8" height="4" fill={p.pumpDark} />
        <rect x="24.4" y="188" width="7.2" height="6.4" rx="1" fill={worn ? DIM : CREAM_LIGHT} />
        <path d="M25.2 190.4h5.6M25.2 192.4h4" stroke={worn ? GRAY : BROWN} strokeWidth="0.5" />
        <circle cx="28" cy="180.4" r="4.2" fill={worn ? GRAY_LIGHT : STEAMBOAT} />
        <path d="M23.8 180.4h8.4" stroke={worn ? GRAY : NAVY} strokeWidth="1.4" />
        <path d="M33.4 197c3 0 4 3 4 6v4" stroke={TIRE_HOSE} strokeWidth="1" fill="none" />
        <rect x="35.8" y="195" width="3" height="5" rx="0.6" fill={worn ? GRAY : CHROME} />
        <text
          x="28"
          y="202.4"
          textAnchor="middle"
          fontSize="2.6"
          fontWeight="800"
          fill={worn ? GRAY_LIGHT : STEAMBOAT}
          fontFamily={SANS}
        >
          GAS
        </text>
        {worn && (
          <>
            <path d="M24.4 188l7.2 6.4" stroke={HOLE} strokeWidth="0.5" />
            <path d="M24 198h4v3h-4z" fill={HOLE} opacity="0.4" />
          </>
        )}
      </g>
    </g>
  );
}

/** The landing master's radio mast on the washroom roof: insulated whip, crossarm and guy wire. */
function RadioMast({ worn }: { worn?: boolean }) {
  if (worn) {
    return (
      <g>
        <path d="M133 171V146l7-6" stroke={GRAY} strokeWidth="1.1" fill="none" />
        <path d="M130 150h6" stroke={GRAY} strokeWidth="0.8" />
        <path d="M133 160l8 12" stroke={GRAY_LIGHT} strokeWidth="0.4" />
      </g>
    );
  }
  return (
    <g>
      <path d="M133 172V118" stroke={STEAMBOAT_SHADE} strokeWidth="1.3" />
      <path d="M133 118V102" stroke={CHROME} strokeWidth="0.7" />
      <path d="M129 128h8M130 136h6" stroke={STEAMBOAT_SHADE} strokeWidth="0.9" />
      {[129, 137].map((ix) => (
        <rect key={ix} x={ix - 0.8} y="128" width="1.6" height="2.6" rx="0.6" fill={BRICK_RED} />
      ))}
      <path d="M133 124L141 171" stroke={GRAY} strokeWidth="0.35" />
      <circle cx="133" cy="101.4" r="1" fill={BRICK_RED} />
    </g>
  );
}

/** The building frame without its lawn, for a landing set straight onto a map's river. */
function RiverFrame({
  ids,
  svg,
  children,
}: {
  name: string;
  ids: BuildingIds;
  svg: Omit<SVGProps<SVGSVGElement>, "children">;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      textRendering="geometricPrecision"
      aria-label={`Riverton Steamboat Landing, ${ids.jobs} of 8 jobs done`}
      {...svg}
    >
      <defs>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
        <filter id={ids.neon} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>
      {children}
    </svg>
  );
}

/**
 * The PRAIRIE BELLE seen from above, bow north off the wharf's east end, tied up the way the
 * Riverton map moors it: derelict and listing at frayed lines with the gangplank adrift, or
 * moored square and strung with lights. Drawn in map units so the two always agree.
 */
function MooredBoat({ jobs, glow }: { jobs: number; glow: string }) {
  const deckY = r2(212 * MAP_K);
  const deckEnd = r2(306 * MAP_K);
  const moored = jobs === 8;
  const bx = deckEnd + 15;
  const by = deckY - 8;
  return (
    <g transform={`scale(${1 / MAP_K})`}>
      <PaddlewheelerTop x={bx} y={by} s={0.7} wear={r2(1 - jobs / 8)} lit={moored} glow={glow} />
      <path
        d={`M${deckEnd - 1} ${deckY + 1}h${r2(bx - 8 - deckEnd + 1)}`}
        stroke={moored ? WOOD : MAP_PLANK}
        strokeWidth="3"
        transform={moored ? undefined : `rotate(18 ${deckEnd} ${deckY})`}
      />
      <MooringLine
        x1={deckEnd - 2}
        y1={deckY - 1}
        x2={bx - 8}
        y2={by - 22}
        sag={1}
        width={1}
        frayed={!moored}
      />
      <MooringLine
        x1={deckEnd - 2}
        y1={deckY + 2}
        x2={bx - 8}
        y2={by + 20}
        sag={1}
        width={1}
        frayed={!moored}
      />
    </g>
  );
}

/**
 * Building 17: Riverton's steamboat landing, a white board-and-batten landing office under a
 * navy hip roof on a plank wharf, with a ticket window, a washroom lean-to and radio mast, a
 * marine gas pump at the fuel dock and the PRAIRIE BELLE paddle-wheel excursion boat tied up
 * alongside. Run-down the office is boarded, the sign hangs askew with ghost letters, the
 * deck is broken and the boat lists at frayed lines; restored, the boat is strung with lights,
 * the RIVERTON LANDING sign is lit and the fuel dock alarm stands ready.
 */
export function RivertonSteamboatLanding({
  completedJobs = 8,
  water = true,
  boat = true,
  ...svg
}: BuildingProps & {
  /** Draw the landing's own patch of river; off when a map supplies the water around it. */
  water?: boolean;
  /** Moor the PRAIRIE BELLE alongside; off when a map moors its own boat. */
  boat?: boolean;
}) {
  const ids = useBuilding(completedJobs);
  const { glow, overlay, layer } = ids;
  const until = (job: number) => ({
    opacity: ids.jobs >= job ? 0 : 1,
    style: { transition: "opacity 600ms ease" },
  });
  const Frame = water ? BuildingSvg : RiverFrame;
  const reach = `${glow}-reach`;
  return (
    <Frame name="Riverton Steamboat Landing" ids={ids} svg={svg}>
      {boat && (
        <defs>
          {[
            [reach, RIVER],
            [`${reach}-murk`, MURK],
          ].map(([gid, color]) => (
            <linearGradient key={gid} id={gid} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0" />
              <stop offset="0.3" stopColor={color} />
            </linearGradient>
          ))}
        </defs>
      )}
      {water && <LandingWater murky reach={boat ? reach : undefined} />}
      <g {...layer(8)}>{water && <LandingWater reach={boat ? reach : undefined} />}</g>
      <g transform={boat ? SCENE : undefined}>
        <RadioMast worn />
        <LandingWashroom p={WORN} worn />
        <LandingOffice p={WORN} worn />
        <LifeRing worn />
        <LandingDeck worn />
        <BoatWashTap worn />
        <g {...until(8)}>
          <FuelDock p={WORN} worn />
          <LandingSign p={WORN} worn />
        </g>

        <g {...overlay(1)}>
          <LandingDeck />
          <LampPost x={16} y={212} lit scale={0.5} />
          <LampPost x={304} y={212} lit scale={0.5} />
          {FASCIA_LIGHTS.map((fx) => (
            <g key={fx}>
              <rect x={fx - 1.4} y="218.4" width="2.8" height="2" rx="0.6" fill={NAVY} />
              <circle cx={fx} cy="219.4" r="0.8" fill={GLOW_SOFT} />
            </g>
          ))}
        </g>
        <g {...overlay(3)}>
          <LandingWashroom p={FRESH} />
        </g>
        <g {...overlay(2)}>
          <LandingOffice p={FRESH} />
          <LifeRing />
          <Sash
            x={MASTER_WINDOW.x}
            y={MASTER_WINDOW.y}
            w={MASTER_WINDOW.w}
            h={MASTER_WINDOW.h}
            frame={NAVY}
            state="clean"
            muntins="cross"
          >
            <MasterDesk lit />
            <rect
              x={MASTER_WINDOW.x}
              y={MASTER_WINDOW.y}
              width={MASTER_WINDOW.w}
              height={MASTER_WINDOW.h}
              fill={GLOW_SOFT}
              opacity="0.3"
            />
          </Sash>
          <GlowSpot cx={57} cy={170} r={22} glow={glow} />
          <rect
            x={TICKET_WINDOW.x}
            y={TICKET_WINDOW.y}
            width={TICKET_WINDOW.w}
            height={TICKET_WINDOW.h}
            fill={GLOW_SOFT}
            opacity="0.55"
          />
          <Pendant x={105} y={TICKET_WINDOW.y} len={2} lit />
          <rect x="80" y="165" width="8" height="12" rx="0.6" fill={GLOW_SOFT} opacity="0.8" />
          <Lantern x={74} y={164} lit glow={glow} s={0.42} />
          <Lantern x={94} y={164} lit glow={glow} s={0.42} />
        </g>
        <g {...overlay(4)}>
          <BoatWashTap />
        </g>
        <g {...overlay(5)}>
          <RadioMast />
          <Sash
            x={MASTER_WINDOW.x}
            y={MASTER_WINDOW.y}
            w={MASTER_WINDOW.w}
            h={MASTER_WINDOW.h}
            frame={NAVY}
            state="clean"
            muntins="cross"
          >
            <MasterDesk lit />
            <DeskRadio />
            <rect
              x={MASTER_WINDOW.x}
              y={MASTER_WINDOW.y}
              width={MASTER_WINDOW.w}
              height={MASTER_WINDOW.h}
              fill={GLOW_SOFT}
              opacity="0.3"
            />
          </Sash>
        </g>
        <g {...overlay(6)}>
          <path d="M121 148v-12" stroke={NAVY} strokeWidth="1.2" />
          <SpeakerHorn x={123} y={138} s={0.55} />
        </g>
        <g {...overlay(7)}>
          <AlarmBell x={84} y={151.6} s={0.4} />
        </g>

        {boat && <MooredBoat jobs={ids.jobs} glow={glow} />}

        <g {...ids.clutter()}>
          <ScrubTuft x={40} y={211} s={0.5} />
          <PrairieTuft x={115} y={211} s={0.45} dry flip />
          <ScrubTuft x={262} y={211} s={0.45} flip />
          <Barrel x={156} y={210} s={0.7} worn tipped />
          <CargoCrate x={100} y={210} w={12} h={9} worn />
          <path d="M60 210c4-4 12-5 16-1-2 3-12 4-16 1z" fill="#8c8a78" opacity="0.8" />
          <path d="M62 208l4 1M68 207l3 2M72 208l2 1" stroke="#6f6d5f" strokeWidth="0.5" />
        </g>
        <g {...overlay(8)}>
          <FuelDock p={FRESH} />
          <PullStation x={48} y={196} />
          <AlarmBell x={48} y={189} s={0.32} />
          <path d="M44.6 184.4h6.8" stroke={NAVY} strokeWidth="0.6" />
          <LandingSign p={FRESH} lit />
          <GlowSpot cx={78} cy={104} r={34} glow={glow} />
          <path d="M78 76v-8" stroke={FRESH.iron} strokeWidth="0.8" />
          <path d="M78 68l9 2.4-9 2.4z" fill={BRICK_RED} />
          <CottonBale x={166} y={210} s={0.7} />
          <CottonBale x={176} y={210} s={0.7} />
          <RopeCoil x={60} y={213} s={0.7} />
          <Barrel x={238} y={210} s={0.7} />
          <Barrel x={248} y={211} s={0.66} />
          <CargoCrate x={262} y={211} w={14} h={10} />
          <circle cx="133" cy="101.4" r="2.4" fill={`url(#${glow})`} />
        </g>
      </g>
    </Frame>
  );
}
