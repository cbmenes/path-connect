import { useId, type ReactNode, type SVGProps } from "react";
import {
  AQUA,
  BRASS,
  BRASS_LIGHT,
  BRICK,
  BRICK_DARK,
  BROWN,
  COPPER,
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
  GRIME,
  LAWN,
  LAWN_DARK,
  MAPLE,
  MAPLE_DARK,
  PA,
  PA_DARK,
  PUMPKIN,
  SAGE,
  SAGE_DARK,
  SAGE_LIGHT,
  SHADOW,
  svgId,
  WATER,
  WATER_SOFT,
  weathered,
  WOOD,
  WOOD_DARK,
} from "./palette";

interface Paint {
  wall: string;
  wallShade: string;
  siding: string;
  trim: string;
  trimShade: string;
  roof: string;
  roofDark: string;
  roofLight: string;
  door: string;
  doorDark: string;
  shutter: string;
  shutterDark: string;
  glass: string;
  stone: string;
  stoneShade: string;
  deck: string;
  deckDark: string;
  brick: string;
  brickDark: string;
}

const FRESH: Paint = {
  wall: CREAM,
  wallShade: CREAM_SHADE,
  siding: "#e6d8c0",
  trim: CREAM_LIGHT,
  trimShade: CREAM_SHADE,
  roof: MAPLE,
  roofDark: MAPLE_DARK,
  roofLight: CORAL,
  door: SAGE,
  doorDark: SAGE_DARK,
  shutter: SAGE,
  shutterDark: SAGE_DARK,
  glass: "#d3e8e3",
  stone: "#d9c7a8",
  stoneShade: "#c4ae8a",
  deck: WOOD,
  deckDark: WOOD_DARK,
  brick: BRICK,
  brickDark: BRICK_DARK,
};

const WORN = Object.fromEntries(
  Object.entries(FRESH).map(([key, hex]) => [key, weathered(hex, 0.86)]),
) as unknown as Paint;

function Siding({
  x,
  y,
  w,
  h,
  color,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
}) {
  let d = "";
  for (let row = y + 8; row < y + h; row += 8) d += `M${x} ${row}h${w}`;
  return <path d={d} stroke={color} strokeWidth="1.2" />;
}

function Weed({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0c-1-6-4-10-8-12 3 4 4 8 4 12z" fill="#a59f84" />
      <path d="M0 0c1-8 4-13 8-15-2 5-3 10-4 15z" fill="#8f8a6e" />
      <path d="M-1 0c0-7 1-12 3-16 1 5 0 11-1 16z" fill="#b2ab8e" />
      <path d="M3 -1c2-4 5-6 8-6-2 3-4 5-8 6z" fill="#a59f84" />
      <circle cx="2" cy="-16" r="1.8" fill="#d8c88a" />
    </g>
  );
}

function Shrub({ x, y, r, flowers }: { x: number; y: number; r: number; flowers?: string[] }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 1} rx={r * 1.1} ry={r * 0.3} fill={SHADOW} />
      <path d={`M${x - r} ${y}a${r} ${r * 0.9} 0 0 1 ${r * 2} 0z`} fill={SAGE} />
      <path
        d={`M${x + r * 0.2} ${y - r * 0.86}a${r} ${r * 0.9} 0 0 1 ${r * 0.8} ${r * 0.86}h-${r * 0.5}z`}
        fill={SAGE_DARK}
        opacity="0.5"
      />
      <path
        d={`M${x - r * 0.62} ${y - r * 0.42}q${r * 0.3} -${r * 0.4} ${r * 0.7} -${r * 0.46}`}
        stroke={SAGE_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      {flowers?.map((color, i) => {
        const a = ((i + 0.5) / flowers.length) * Math.PI;
        return (
          <g key={i}>
            <circle
              cx={x - Math.cos(a) * r * 0.62}
              cy={y - Math.sin(a) * r * 0.58}
              r={r * 0.2}
              fill={color}
            />
            <circle
              cx={x - Math.cos(a) * r * 0.62}
              cy={y - Math.sin(a) * r * 0.58}
              r={r * 0.07}
              fill={CREAM_LIGHT}
              opacity="0.8"
            />
          </g>
        );
      })}
    </g>
  );
}

function MapleLeaf({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -10l2 4 3-1-1 5 4-2 1 3 3 0-3 4 1 2-5 0 0 4h-2v-4l-5 0 1-2-3-4 3 0 1-3 4 2-1-5 3 1z"
      fill={color}
    />
  );
}

function Wing({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="226" y="160" width="44" height="76" fill={p.wallShade} />
      <Siding x={226} y={160} w={39} h={68} color={p.siding} />
      <rect x="265" y="160" width="5" height="76" fill={p.trimShade} />
      <rect x="226" y="228" width="44" height="8" fill={p.stone} />
      <path d="M226 229.6h44" stroke={p.stoneShade} strokeWidth="1.6" />
      <rect x="236" y="180" width="24" height="29" rx="2" fill={p.trim} />
      <rect x="239" y="183" width="18" height="22" rx="1" fill={worn ? GRIME : AQUA} />
      {worn ? (
        <>
          <path
            d="M241 186l5 6-2 4 5 6"
            stroke={GRAY_LIGHT}
            strokeWidth="1.1"
            fill="none"
            opacity="0.8"
          />
          <rect x="239" y="183" width="18" height="9" fill={GRAY} opacity="0.5" />
        </>
      ) : (
        <>
          {[
            [243, 189],
            [251, 187],
            [247, 195],
            [253, 199],
            [242, 200],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.6" fill="white" opacity="0.55" />
          ))}
          <path d="M239 183h18v5c-3 2-6 2-9 0s-6-2-9 0z" fill={WATER_SOFT} />
          <path
            d="M242 186c3 1 6 1 9-1"
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
            fill="none"
            opacity="0.5"
          />
        </>
      )}
      <path d="M248 183v22" stroke={p.trim} strokeWidth="2" />
      <rect x="234" y="207.5" width="28" height="4" rx="2" fill={worn ? p.trim : WATER} />
      <path d="M226 156L278 166V174L226 164Z" fill={p.roof} />
      <path d="M226 164L278 174V177.5L226 167.5Z" fill={p.roofDark} />
      <path
        d="M229 157.6L275 166.4"
        stroke={p.roofLight}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.6"
      />
      {worn && (
        <>
          <path d="M252 166l9 1.6v4l-9-1.6z" fill={BROWN} opacity="0.35" />
          <path
            d="M232 170v40M262 178v30"
            stroke={GRAY}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.22"
          />
        </>
      )}
    </g>
  );
}

function PorchWall({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <rect x="104" y="148" width="80" height="88" fill={p.wallShade} />
      <Siding x={104} y={148} w={80} h={80} color={p.siding} />
      <rect x="128" y="164" width="32" height="66" rx="1.5" fill={p.trim} />
      <rect x="132" y="168" width="24" height="62" fill={p.door} />
      <path d="M150 168h6v62h-6z" fill={p.doorDark} opacity="0.5" />
      {[
        [136, 177],
        [142, 185],
        [148, 193],
      ].map(([x, y]) => (
        <rect key={x} x={x} y={y} width="5" height="5" rx="1" fill={worn ? GRIME : p.glass} />
      ))}
      <rect x="135" y="208" width="18" height="16" rx="1.5" fill={p.doorDark} opacity="0.35" />
      <circle cx="152" cy="203" r="2" fill={worn ? GRAY : BRASS} />
      <circle cx="166" cy="183" r="7" fill={worn ? p.trimShade : p.trim} />
      <circle cx="166" cy="183" r="5" fill={worn ? GRIME : p.glass} />
      {worn && (
        <>
          <path
            d="M136 172c3 1 5 4 4 7-3 0-5-3-4-7zM146 214c3-1 6 1 6 4-3 1-6-1-6-4z"
            fill={GRAY_LIGHT}
            opacity="0.8"
          />
          <path
            d="M140 200l3 5-2 4 3 6"
            stroke={BROWN}
            strokeWidth="1"
            fill="none"
            opacity="0.35"
          />
          <path d="M163 180l4 3-2 3" stroke={GRAY_LIGHT} strokeWidth="1" fill="none" />
          <path
            d="M106 154c6 2 10 6 12 12M106 160c4 0 7 2 9 5M110 151c0 4 2 8 5 11"
            stroke="white"
            strokeWidth="0.7"
            fill="none"
            opacity="0.6"
          />
        </>
      )}
    </g>
  );
}

function LeftWall({ p, worn, children }: { p: Paint; worn?: boolean; children?: ReactNode }) {
  return (
    <g>
      <rect x="50" y="148" width="54" height="88" fill={p.wall} />
      <Siding x={55} y={148} w={49} h={80} color={p.siding} />
      <rect x="50" y="148" width="5" height="88" fill={p.trim} />
      <path d="M52 154v70" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
      <rect x="50" y="228" width="54" height="8" fill={p.stone} />
      <path d="M50 229.6h54" stroke={p.stoneShade} strokeWidth="1.6" />
      <rect x="55.5" y="161" width="6.5" height="44" rx="1.2" fill={p.shutter} />
      {worn ? (
        <rect
          x="94"
          y="161"
          width="6.5"
          height="44"
          rx="1.2"
          fill={p.shutter}
          transform="rotate(7 100.5 161)"
        />
      ) : (
        <rect x="94" y="161" width="6.5" height="44" rx="1.2" fill={p.shutter} />
      )}
      <path
        d="M57 166h3.5M57 171h3.5M57 176h3.5M57 181h3.5M57 186h3.5M57 191h3.5M57 196h3.5"
        stroke={p.shutterDark}
        strokeWidth="1.2"
        opacity="0.7"
      />
      {!worn && (
        <path
          d="M95.5 166h3.5M95.5 171h3.5M95.5 176h3.5M95.5 181h3.5M95.5 186h3.5M95.5 191h3.5M95.5 196h3.5"
          stroke={p.shutterDark}
          strokeWidth="1.2"
          opacity="0.7"
        />
      )}
      <rect x="62" y="159" width="32" height="48" rx="2" fill={p.trim} />
      <rect x="65" y="162" width="26" height="42" rx="1" fill={worn ? GRIME : GLOW_SOFT} />
      {children}
      <path d="M78 162v42M65 183h26" stroke={p.trim} strokeWidth="2.4" />
      <rect x="59" y="204" width="38" height="4.5" rx="2" fill={p.trim} />
      <path d="M61 208.6h34" stroke={p.trimShade} strokeWidth="1.4" />
      {worn && (
        <>
          <rect
            x="58"
            y="169"
            width="40"
            height="7"
            rx="1"
            fill="#b5a892"
            transform="rotate(-14 78 172.5)"
          />
          <rect
            x="58"
            y="188"
            width="40"
            height="7"
            rx="1"
            fill="#a99c86"
            transform="rotate(11 78 191.5)"
          />
          {[
            [63, 175.5],
            [93, 168.5],
            [63, 188],
            [93, 194.5],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.1" fill={BROWN} opacity="0.5" />
          ))}
          <path
            d="M66 211v13M74 211v8M87 211v11"
            stroke={GRAY}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.28"
          />
          <path d="M58 150c4 1 8 0 11 3-2 3-7 3-9 1-2 1-3-2-2-4z" fill={GRAY} opacity="0.3" />
        </>
      )}
    </g>
  );
}

function RightWall({ p, worn, children }: { p: Paint; worn?: boolean; children?: ReactNode }) {
  return (
    <g>
      <rect x="184" y="148" width="42" height="88" fill={p.wall} />
      <Siding x={184} y={148} w={37} h={80} color={p.siding} />
      <rect x="221" y="148" width="5" height="88" fill={p.trimShade} />
      <rect x="184" y="228" width="42" height="8" fill={p.stone} />
      <path d="M184 229.6h42" stroke={p.stoneShade} strokeWidth="1.6" />
      <rect x="189" y="160" width="32" height="40" rx="2" fill={p.trim} />
      <rect x="192" y="163" width="26" height="34" rx="1" fill={worn ? GRIME : p.glass} />
      {!worn && (
        <path
          d="M195 194l12-28M201 194l9-21"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.45"
        />
      )}
      {children}
      <path d="M205 163v34M192 180h26" stroke={p.trim} strokeWidth="2.2" />
      <rect x="187" y="198.5" width="36" height="4.5" rx="2" fill={p.trim} />
      {worn && (
        <>
          <path d="M192 163h26v13l-3 2-3-3-4 4-3-3-4 4-3-3-3 3-3-2z" fill="#c9bfae" />
          <path
            d="M208 182l3 5-4 3 5 6M211 187l6-1"
            stroke={GRAY_LIGHT}
            strokeWidth="1.1"
            fill="none"
          />
          <path
            d="M193 206v14M214 205v10"
            stroke={GRAY}
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.28"
          />
        </>
      )}
    </g>
  );
}

const ROOF_ROWS = [98, 108, 118, 128, 137];
const roofEdge = (y: number) => ((146 - y) * 44) / 58;

function Roof({ p, worn }: { p: Paint; worn?: boolean }) {
  return (
    <g>
      <path d="M40 146L84 88H192L236 146Z" fill={p.roof} />
      <path d="M192 88L236 146H220L186 96Z" fill={p.roofDark} opacity="0.45" />
      <path
        d="M82 92L46 140"
        stroke={p.roofLight}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d={ROOF_ROWS.map((y) => `M${40 + roofEdge(y)} ${y}H${236 - roofEdge(y)}`).join("")}
        stroke={p.roofDark}
        strokeWidth="1.4"
        opacity="0.4"
      />
      <rect x="80" y="84" width="116" height="6" rx="3" fill={p.roofDark} />
      <path
        d="M86 85.6h80"
        stroke={CREAM_LIGHT}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <rect x="38" y="142" width="200" height="6" rx="2" fill={p.trim} />
      <path
        d="M44 143.6h180"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.5"
      />
      <rect x="50" y="148" width="176" height="4" fill={SHADOW} />
      {worn ? (
        <>
          <path
            d="M110 118h11v6h-11zM150 104h8v5h-8zM198 128h12v6h-12zM64 132h9v5h-9z"
            fill={BROWN}
            opacity="0.3"
          />
          <ellipse cx="74" cy="135" rx="10" ry="3.4" fill="#9aa384" opacity="0.8" />
          <ellipse cx="170" cy="124" rx="7" ry="2.4" fill="#9aa384" opacity="0.7" />
          <path d="M169 106V75l3-3 3 2 3-4 3 3 4-1v34z" fill={p.brick} />
          <path d="M181 74l4-1v33h-4z" fill={p.brickDark} opacity="0.6" />
          <path
            d="M169 84h16M169 94h16M175 75v9M179 84v10M173 94v12"
            stroke={CREAM_LIGHT}
            strokeWidth="1"
            opacity="0.35"
          />
          <rect x="172" y="86" width="5" height="4" fill={BROWN} opacity="0.35" />
        </>
      ) : (
        <>
          <rect x="164" y="102" width="26" height="5" rx="1.5" fill={COPPER} />
          <rect x="167" y="62" width="20" height="42" fill={p.brick} />
          <rect x="181" y="62" width="6" height="42" fill={p.brickDark} opacity="0.7" />
          <path
            d="M167 70h20M167 78h20M167 86h20M167 94h20M174 62v8M178 70v8M172 78v8M180 86v8M175 94v8"
            stroke={CREAM_LIGHT}
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M169.6 66v34"
            stroke="white"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.35"
          />
          <rect x="164" y="57" width="26" height="6" rx="1.5" fill={p.brickDark} />
          <rect x="169" y="49" width="16" height="8" rx="1" fill={BRASS} />
          <path
            d="M172 50v6M175.5 50v6M179 50v6M182 50v6"
            stroke={BRASS_LIGHT}
            strokeWidth="0.9"
            opacity="0.8"
          />
          <path d="M167 49.5h20l-3-4h-14z" fill={BRASS} />
          <path d="M171 47h8" stroke={BRASS_LIGHT} strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

function Lantern({ lit, glowId }: { lit: boolean; glowId: string }) {
  return (
    <g>
      {lit && <circle cx="120" cy="184" r="26" fill={`url(#${glowId})`} />}
      <path d="M115 176h5v-3" stroke={lit ? BRASS : GRAY} strokeWidth="1.6" fill="none" />
      <path d="M115 177h10l-2-4h-6z" fill={lit ? BRASS : GRAY} />
      <rect x="116" y="177" width="8" height="11" rx="1" fill={lit ? GLOW_SOFT : "#7d786e"} />
      {lit && <ellipse cx="120" cy="182.6" rx="2.2" ry="3" fill={GLOW_DEEP} />}
      <path d="M120 177v11" stroke={lit ? BRASS : GRAY} strokeWidth="0.9" opacity="0.8" />
      <rect x="115" y="188" width="10" height="2.4" rx="1.2" fill={lit ? BRASS : GRAY} />
      {lit && (
        <path d="M117.5 179v6" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.7" />
      )}
    </g>
  );
}

function Railing({ x, p, worn }: { x: number; p: Paint; worn?: boolean }) {
  const posts = [x + 2, x + 6.5, x + 11, x + 15.5];
  return (
    <g>
      {posts.map((bx, i) =>
        worn && i === 2 ? null : (
          <rect key={bx} x={bx} y="208" width="2.2" height="18" fill={p.trimShade} />
        ),
      )}
      <rect x={x} y="205.5" width="20" height="3.5" rx="1" fill={p.trim} />
      <rect x={x} y="224" width="20" height="3" fill={p.trim} />
    </g>
  );
}

function Porch({ p, worn, glowId }: { p: Paint; worn?: boolean; glowId: string }) {
  return (
    <g>
      <Lantern lit={!worn} glowId={glowId} />
      <rect x="96" y="228" width="96" height="8" rx="1.5" fill={p.deck} />
      <rect x="96" y="233" width="96" height="3" fill={p.deckDark} />
      <path d="M100 229.6h88" stroke={CREAM_LIGHT} strokeWidth="1" opacity="0.4" />
      <rect x="128" y="236" width="32" height="6" rx="1" fill={p.deck} />
      <rect x="128" y="240" width="32" height="2" fill={p.deckDark} />
      <rect x="124" y="242" width="40" height="6" rx="1" fill={p.deck} />
      <rect x="124" y="246" width="40" height="2" fill={p.deckDark} />
      <Railing x={110} p={p} worn={worn} />
      <Railing x={158} p={p} />
      {[103, 178].map((x) => (
        <g key={x}>
          <rect x={x} y="150" width="7" height="78" fill={p.trim} />
          <rect x={x + 4.6} y="150" width="2.4" height="78" fill={p.trimShade} />
          <rect x={x - 1.5} y="222" width="10" height="6" rx="1" fill={p.trim} />
        </g>
      ))}
      <path d="M110 151h8a8 8 0 0 0-8 8zM178 151h-8a8 8 0 0 1 8 8z" fill={p.trim} />
      <rect x="99" y="143" width="90" height="8" rx="1" fill={p.trim} />
      <path d="M100 150.4h88" stroke={p.trimShade} strokeWidth="1.4" />
      <path d="M104 146L144 115L184 146Z" fill={p.trim} />
      <path d="M144 115L184 146H170Z" fill={p.trimShade} opacity="0.7" />
      <path d="M90 148L144 102L198 148H186L144 113L102 148Z" fill={p.roof} />
      <path d="M144 102L198 148H186L144 113Z" fill={p.roofDark} opacity="0.45" />
      <path
        d="M96 144L142 105"
        stroke={p.roofLight}
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      {worn ? (
        <>
          <ellipse cx="144" cy="134" rx="4" ry="3" fill={BROWN} opacity="0.3" />
          <path d="M150 228h13v3h-13z" fill={BROWN} opacity="0.4" />
          <path d="M131 242l6 2 4-2" stroke={BROWN} strokeWidth="1" fill="none" opacity="0.4" />
          <path
            d="M104 180c2 2 3 6 2 9-2-2-3-5-2-9zM179 200c2 2 3 5 2 8-2-2-3-5-2-8z"
            fill={GRAY}
            opacity="0.4"
          />
          <path
            d="M110 152c4 4 6 9 6 14M110 157c3 1 5 3 6 5"
            stroke="white"
            strokeWidth="0.6"
            fill="none"
            opacity="0.6"
          />
        </>
      ) : (
        <>
          <MapleLeaf x={144} y={135} s={0.72} color={GOLD} />
          <path
            d="M119 228v8M135 228v8M151 228v8M167 228v8"
            stroke={p.deckDark}
            strokeWidth="0.8"
            opacity="0.5"
          />
        </>
      )}
    </g>
  );
}

function House({ p, worn, glowId }: { p: Paint; worn?: boolean; glowId: string }) {
  return (
    <g>
      <Wing p={p} worn={worn} />
      <PorchWall p={p} worn={worn} />
      <LeftWall p={p} worn={worn} />
      <RightWall p={p} worn={worn} />
      <Roof p={p} worn={worn} />
      <Porch p={p} worn={worn} glowId={glowId} />
    </g>
  );
}

const PICKETS = [
  ...Array.from({ length: 15 }, (_, i) => 6 + i * 7.8),
  ...Array.from({ length: 19 }, (_, i) => 170 + i * 7.8),
];
const MISSING = new Set([3, 8, 20, 27]);
const BROKEN = new Set([5, 11, 17, 24, 31]);

function Fence({ worn }: { worn?: boolean }) {
  const face = worn ? "#c9c2b6" : CREAM_LIGHT;
  const shade = worn ? "#b3ac9f" : CREAM_SHADE;
  return (
    <g>
      <rect x="4" y="244" width="118" height="3.4" rx="1" fill={shade} />
      <rect x="168" y="244" width="150" height="3.4" rx="1" fill={shade} />
      <rect x="4" y="251" width="118" height="3.4" rx="1" fill={shade} />
      <rect x="168" y="251" width={worn ? 60 : 150} height="3.4" rx="1" fill={shade} />
      {worn && <rect x="242" y="251" width="76" height="3.4" rx="1" fill={shade} />}
      {PICKETS.map((x, i) => {
        if (worn && MISSING.has(i)) return null;
        const top = worn && BROKEN.has(i) ? 244 : 238;
        return (
          <g key={x}>
            <path d={`M${x} ${top + 3}l2.5-3 2.5 3v16h-5z`} fill={face} />
            <path d={`M${x + 3.4} ${top + 2}l1.1 1v16h-1.1z`} fill={shade} />
          </g>
        );
      })}
    </g>
  );
}

function NameSign({ worn }: { worn?: boolean }) {
  if (worn) {
    return (
      <g>
        <rect x="13" y="200" width="5" height="46" rx="1.5" fill={weathered(WOOD)} />
        <rect x="44" y="200" width="5" height="46" rx="1.5" fill={weathered(WOOD)} />
        <g transform="rotate(-7 15 198)">
          <path d="M12 196h38l3 3v14l-3 3H12l-3-3v-14z" fill={weathered(WOOD)} />
          <path d="M14 199h34l1.6 1.6v10.8L48 213H14l-1.6-1.6v-10.8z" fill={GRAY_LIGHT} />
          <text
            x="31"
            y="208.6"
            textAnchor="middle"
            fontSize="6"
            fontWeight="800"
            textLength="30"
            lengthAdjust="spacingAndGlyphs"
            fill={GRAY}
            opacity="0.7"
            fontFamily="Fraunces, Georgia, serif"
          >
            HENDERSON
          </text>
          <path d="M20 201l4 5M40 210l5-4" stroke={GRAY} strokeWidth="0.8" opacity="0.6" />
        </g>
      </g>
    );
  }
  return (
    <g>
      <ellipse cx="31" cy="247" rx="22" ry="2.6" fill={SHADOW} />
      <rect x="13" y="196" width="5" height="50" rx="1.5" fill={WOOD} />
      <rect x="44" y="196" width="5" height="50" rx="1.5" fill={WOOD} />
      <rect x="16" y="198" width="2" height="48" fill={WOOD_DARK} opacity="0.5" />
      <rect x="47" y="198" width="2" height="48" fill={WOOD_DARK} opacity="0.5" />
      <path d="M22 191c2-7 16-7 18 0z" fill={WOOD} />
      <MapleLeaf x={31} y={189.5} s={0.34} color={MAPLE} />
      <path d="M10 190h42l4 4v20l-4 4H10l-4-4v-20z" fill={WOOD} />
      <path d="M52 190l4 4v20l-4 4h-3l4-4v-20l-4-4z" fill={WOOD_DARK} opacity="0.45" />
      <path d="M12 193h38l2.4 2.4v15.2L50 213H12l-2.4-2.4v-15.2z" fill={CREAM} />
      <path
        d="M13 192h34"
        stroke={CREAM_LIGHT}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      <text
        x="31"
        y="203.4"
        textAnchor="middle"
        fontSize="6.6"
        fontWeight="800"
        textLength="34"
        lengthAdjust="spacingAndGlyphs"
        fill={MAPLE}
        fontFamily="Fraunces, Georgia, serif"
      >
        HENDERSON
      </text>
      <path d="M18 207h26" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" />
      <text
        x="31"
        y="211.6"
        textAnchor="middle"
        fontSize="3.6"
        fontWeight="700"
        textLength="32"
        lengthAdjust="spacingAndGlyphs"
        fill={SAGE_DARK}
        fontFamily="inherit"
      >
        No. 12 · MAPLE FALLS
      </text>
    </g>
  );
}

function Pumpkin({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r * 1.25} ry={r} fill={PUMPKIN} />
      <path
        d={`M${x - r * 0.4} ${y - r * 0.9}c-${r * 0.3} ${r * 0.6} -${r * 0.3} ${r * 1.2} 0 ${r * 1.8}M${x + r * 0.4} ${y - r * 0.9}c${r * 0.3} ${r * 0.6} ${r * 0.3} ${r * 1.2} 0 ${r * 1.8}`}
        stroke="#b85f2c"
        strokeWidth="0.9"
        fill="none"
      />
      <rect x={x - 0.8} y={y - r - 2.4} width="1.6" height="3" rx="0.6" fill={SAGE_DARK} />
      <path
        d={`M${x - r * 0.8} ${y - r * 0.3}q${r * 0.2} -${r * 0.4} ${r * 0.5} -${r * 0.5}`}
        stroke="white"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
    </g>
  );
}

function PottedMums({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <ellipse cx={x} cy={y + 0.6} rx="7" ry="1.8" fill={SHADOW} />
      <path d={`M${x - 5.5} ${y - 9}h11l-1.6 9h-7.8z`} fill={COPPER} />
      <rect x={x - 6.5} y={y - 10.5} width="13" height="3" rx="1.2" fill="#d48f58" />
      {[
        [-3.6, -13, GOLD],
        [0.4, -15.6, MAPLE],
        [3.8, -12.6, GOLD],
        [-0.6, -11.6, PUMPKIN],
      ].map(([dx, dy, color]) => (
        <circle
          key={`${dx}`}
          cx={x + Number(dx)}
          cy={y + Number(dy)}
          r="3.4"
          fill={String(color)}
        />
      ))}
      <circle cx={x - 1} cy={y - 15.4} r="1" fill={CREAM_LIGHT} opacity="0.6" />
    </g>
  );
}

function WindowBox({ x, w, y }: { x: number; w: number; y: number }) {
  const blooms = Math.round(w / 5.4);
  return (
    <g>
      {Array.from({ length: blooms }, (_, i) => (
        <circle
          key={i}
          cx={x + 3 + (i * (w - 6)) / (blooms - 1)}
          cy={y - 1.4 - (i % 2) * 1.6}
          r="2.5"
          fill={i % 3 === 0 ? MAPLE : i % 3 === 1 ? GOLD : CORAL}
        />
      ))}
      <rect x={x} y={y} width={w} height="6" rx="1.5" fill={MAPLE} />
      <rect x={x} y={y + 4} width={w} height="2" fill={MAPLE_DARK} opacity="0.6" />
      <path
        d={`M${x + 2} ${y + 1.6}h${w - 4}`}
        stroke={CORAL}
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.7"
      />
    </g>
  );
}

const FRONT_LAWN = "M8.2 248H311.8A154 24 0 0 1 8.2 248Z";

function WornYard() {
  return (
    <g>
      <path d={FRONT_LAWN} fill="#c4b78f" opacity="0.6" />
      <ellipse cx="44" cy="263" rx="18" ry="4" fill="#b8aa8a" opacity="0.7" />
      <ellipse cx="240" cy="265" rx="22" ry="4.4" fill="#b8aa8a" opacity="0.7" />
      <ellipse cx="96" cy="270" rx="12" ry="3" fill="#b8aa8a" opacity="0.6" />
      {[
        [144, 254, 10, 3.6],
        [146, 263, 9, 3.4],
        [143, 272, 10, 3.6],
      ].map(([cx, cy, rx, ry]) => (
        <g key={cy}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#cfc6b6" />
          <path d={`M${cx - 4} ${cy - 1}l3 1 2-1`} stroke={GRAY} strokeWidth="0.8" fill="none" />
        </g>
      ))}
      {[
        [58, 236, 1],
        [72, 237, 0.9],
        [88, 236, 1],
        [192, 237, 0.9],
        [208, 236, 1],
        [236, 237, 1],
        [254, 236, 0.9],
        [120, 238, 0.7],
        [168, 238, 0.7],
      ].map(([x, y, s]) => (
        <Weed key={x} x={x} y={y} s={s} />
      ))}
      <Fence worn />
      <NameSign worn />
    </g>
  );
}

function FreshYard({ glowId }: { glowId: string }) {
  return (
    <g>
      <path d={FRONT_LAWN} fill={LAWN} />
      <ellipse cx="44" cy="263" rx="20" ry="5" fill={LAWN} />
      <ellipse cx="240" cy="265" rx="24" ry="5.4" fill={LAWN} />
      <ellipse cx="96" cy="270" rx="14" ry="4" fill={LAWN} />
      <path
        d="M36 262l-1-3M42 263l1-3.4M233 264l-1-3M246 266l1-3M92 270l-1-3"
        stroke={LAWN_DARK}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {[
        [144, 254, 10, 3.6],
        [146, 263, 9, 3.4],
        [143, 272, 10, 3.6],
      ].map(([cx, cy, rx, ry]) => (
        <g key={cy}>
          <ellipse cx={cx} cy={cy + 1} rx={rx} ry={ry} fill={CREAM_EDGE} />
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={CREAM} />
          <path
            d={`M${cx - rx * 0.6} ${cy - 1}h${rx * 0.7}`}
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.6"
          />
        </g>
      ))}
      <WindowBox x={58} w={40} y={209} />
      <WindowBox x={188} w={34} y={203.5} />
      <Shrub x={62} y={238} r={11} flowers={[GOLD, MAPLE, GOLD]} />
      <Shrub x={92} y={238} r={12} flowers={[MAPLE, GOLD, MAPLE, GOLD]} />
      <Shrub x={77} y={239} r={9} />
      <Shrub x={197} y={238} r={10} flowers={[GOLD, MAPLE]} />
      <Shrub x={213} y={239} r={8} />
      <Shrub x={240} y={238} r={10} flowers={[MAPLE, GOLD, MAPLE]} />
      <Shrub x={259} y={239} r={9} />
      <PottedMums x={119} y={248} />
      <PottedMums x={169} y={248} />
      <Pumpkin x={153} y={239.6} r={3.6} />
      <Pumpkin x={135} y={233.6} r={2.8} />
      <Fence />
      <NameSign />
      <g>
        <rect x="102.4" y="160" width="8.2" height="4" rx="1.4" fill={BRASS} />
        <circle cx="106.5" cy="171.6" r="7.4" fill={BRICK_DARK} />
        <circle cx="106" cy="171" r="6.4" fill={BRICK} />
        <circle
          cx="106"
          cy="171"
          r="3.6"
          fill="none"
          stroke={CORAL}
          strokeWidth="0.9"
          opacity="0.5"
        />
        <path
          d="M101.4 168a5.4 5.4 0 0 1 3.6-3"
          stroke={CORAL}
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="106" cy="171" r="1.8" fill={BRASS} />
        <path d="M106 171l4 4" stroke={BROWN} strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="110.6" cy="175.6" r="1.4" fill={BROWN} />
      </g>
      <g>
        <circle cx="181.5" cy="170" r="13" fill={`url(#${glowId})`} />
        <path d="M181.5 165v2" stroke={BRASS} strokeWidth="1.4" />
        <path d="M178 167.6h7l-1 1.6h-5z" fill={BRASS} />
        <rect x="179" y="169" width="5" height="5" rx="1.4" fill={GLOW_SOFT} />
        <circle cx="181.5" cy="171.4" r="1.4" fill={GLOW_DEEP} />
        <rect x="174.5" y="176" width="14" height="10" rx="2" fill={BRASS} />
        <rect
          x="175.6"
          y="177"
          width="11.8"
          height="8"
          rx="1.4"
          fill={BRASS_LIGHT}
          opacity="0.35"
        />
        <text
          x="181.5"
          y="183.6"
          textAnchor="middle"
          fontSize="6.4"
          fontWeight="800"
          fill={BROWN}
          fontFamily="Fraunces, Georgia, serif"
        >
          12
        </text>
      </g>
    </g>
  );
}

export interface HendersonCottageProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Henderson Cottage jobs finished, 0 (run-down) to 8 (restored). */
  completedJobs: number;
}

/** Overlays paint back to front, so a later job's repaint never covers an earlier job's trim. */
const PAINT_ORDER = [4, 5, 2, 6, 3, 7, 1] as const;

/**
 * Building 1 of Maple Falls: a small 1950s cottage with a pitched roof and a front porch.
 * Job overlays `overlay-1`…`overlay-8` sit on the run-down base and show once their level is
 * solved; with all eight shown the cottage is fully restored.
 */
export function HendersonCottage({ completedJobs, ...svg }: HendersonCottageProps) {
  const id = svgId(useId());
  const glow = `${id}-glow`;
  const jobs = Math.max(0, Math.min(8, Math.floor(completedJobs)));
  const overlay = (job: number) => ({
    id: `overlay-${job}`,
    "data-job": job,
    opacity: job <= jobs ? 1 : 0,
    "aria-hidden": job > jobs,
    style: { transition: "opacity 600ms ease" },
  });

  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label={`Henderson Cottage, ${jobs} of 8 jobs done`}
      {...svg}
    >
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.85" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.3" />
          <stop offset="1" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="160" cy="259" rx="156" ry="13" fill={SHADOW} />
      <ellipse cx="160" cy="252" rx="154" ry="24" fill={LAWN} />
      <path
        d="M30 236c40-8 220-8 262 0"
        stroke={SAGE_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />

      <House p={WORN} worn glowId={glow} />

      {PAINT_ORDER.map((job) => (
        <g key={job} {...overlay(job)}>
          {job === 4 && (
            <>
              <Wing p={FRESH} />
              <rect x="254" y="144" width="5" height="26" fill={WATER} />
              <rect x="252.5" y="141" width="8" height="3.4" rx="1" fill={PA_DARK} opacity="0.8" />
              <path
                d="M255.4 146v20"
                stroke={AQUA}
                strokeWidth="1"
                strokeLinecap="round"
                opacity="0.8"
              />
            </>
          )}
          {job === 5 && (
            <>
              <PorchWall p={FRESH} />
              <rect x="134" y="152" width="20" height="10" rx="3" fill={PA} />
              <path
                d="M139 154v6M144 154v6M149 154v6"
                stroke={BRASS}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M136 153.6h16"
                stroke="white"
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.6"
              />
              <path
                d="M130 154a6 6 0 0 0 0 6M127 152a9 9 0 0 0 0 10M158 154a6 6 0 0 1 0 6M161 152a9 9 0 0 1 0 10"
                stroke={PA_DARK}
                strokeWidth="1.1"
                strokeLinecap="round"
                fill="none"
                opacity="0.7"
              />
              <rect x="122.6" y="195" width="4.4" height="7.4" rx="1.4" fill={BRASS} />
              <circle cx="124.8" cy="198.7" r="1.3" fill={PA_DARK} />
            </>
          )}
          {job === 2 && (
            <>
              <circle cx="78" cy="184" r="26" fill={`url(#${glow})`} />
              <LeftWall p={FRESH}>
                <path d="M65 162h6c-1 10-1 14 2 21-3 7-3 12-2 21h-6z" fill={CORAL} />
                <path d="M91 162h-6c1 10 1 14-2 21 3 7 3 12 2 21h6z" fill={CORAL} />
                <path d="M66 164v38M90 164v38" stroke={CORAL_DARK} strokeWidth="1" opacity="0.6" />
                <rect x="65" y="199" width="26" height="5" fill={WOOD} />
                {[72, 85].map((x) => (
                  <g key={x}>
                    <circle cx={x} cy="193" r="7" fill={GLOW_DEEP} opacity="0.45" />
                    <rect x={x - 0.8} y="193" width="1.6" height="6" fill={BRASS} />
                    <path d={`M${x - 4} 193.6h8l-1.6-5h-4.8z`} fill={GLOW_DEEP} />
                    <path d={`M${x - 3} 192.6h3`} stroke="white" strokeWidth="0.8" opacity="0.7" />
                  </g>
                ))}
              </LeftWall>
            </>
          )}
          {job === 6 && (
            <>
              <RightWall p={FRESH}>
                <path
                  d="M192 163h26v5c-2.2 2-4.3 2-6.5 0-2.2 2-4.3 2-6.5 0-2.2 2-4.3 2-6.5 0-2.2 2-4.3 2-6.5 0z"
                  fill={CORAL}
                />
                <rect x="192" y="182" width="26" height="15" fill={CORAL} opacity="0.85" />
                <path
                  d="M195 182v15M201 182v15M207 182v15M213 182v15M192 186h26M192 191h26"
                  stroke={CREAM_LIGHT}
                  strokeWidth="1"
                  opacity="0.5"
                />
                <rect x="199" y="186" width="13" height="10" rx="3" fill={PA} />
                <rect x="200.6" y="188" width="6" height="6" rx="1.6" fill={PA_DARK} />
                <path d="M201.6 189.6h4M201.6 191h4M201.6 192.4h4" stroke={PA} strokeWidth="0.6" />
                <circle cx="209.4" cy="191" r="1.6" fill={GOLD} />
                <path d="M201 186c1-2 8-2 9 0" stroke={PA_DARK} strokeWidth="0.9" fill="none" />
              </RightWall>
              <path
                d="M210 154v-6l4-1v6"
                stroke={PA_DARK}
                strokeWidth="1.1"
                fill="none"
                opacity="0.8"
              />
              <ellipse cx="208.8" cy="154.4" rx="1.6" ry="1.2" fill={PA_DARK} opacity="0.8" />
              <ellipse cx="212.8" cy="153.4" rx="1.6" ry="1.2" fill={PA_DARK} opacity="0.8" />
              <path d="M198 156v-5" stroke={PA_DARK} strokeWidth="1.1" opacity="0.7" />
              <ellipse cx="196.8" cy="156.4" rx="1.6" ry="1.2" fill={PA_DARK} opacity="0.7" />
            </>
          )}
          {job === 3 && (
            <>
              <circle cx="166" cy="183" r="7.4" fill={WATER} />
              <circle cx="166" cy="183" r="5.2" fill={AQUA} />
              <path d="M163 185.6v-3a2 2 0 0 1 4 0" stroke={WATER} strokeWidth="1.2" fill="none" />
              <path
                d="M162.6 180.6a4 4 0 0 1 3-2.2"
                stroke="white"
                strokeWidth="1.2"
                strokeLinecap="round"
                fill="none"
                opacity="0.8"
              />
              {[0, 90, 180, 270].map((a) => (
                <circle
                  key={a}
                  cx={166 + Math.cos((a * Math.PI) / 180) * 6.3}
                  cy={183 + Math.sin((a * Math.PI) / 180) * 6.3}
                  r="0.7"
                  fill={BRASS_LIGHT}
                />
              ))}
              <path
                d="M217 236v-20h-5"
                stroke={WATER}
                strokeWidth="2.6"
                fill="none"
                strokeLinejoin="round"
              />
              <path d="M209.6 214.6h5v3h-5z" fill={WATER} />
              <path d="M210 218v2" stroke={WATER} strokeWidth="2" strokeLinecap="round" />
              <circle cx="217" cy="213.6" r="2.4" fill={WATER_SOFT} />
              <path d="M215.2 213.6h3.6" stroke={AQUA} strokeWidth="0.8" />
              <path d="M210 222.6c-1 1.6-1 2.6 0 3.2 1-0.6 1-1.6 0-3.2z" fill={AQUA} />
            </>
          )}
          {job === 7 && (
            <>
              <Roof p={FRESH} />
              <circle cx="75" cy="167" r="3.4" fill={BRICK_DARK} />
              <circle cx="75" cy="166.6" r="2.8" fill={BRICK} />
              <circle cx="75" cy="166.6" r="1.1" fill={BRASS} />
              <path
                d="M70 171a6 6 0 0 0 10 0"
                stroke={BRICK}
                strokeWidth="0.8"
                fill="none"
                opacity="0.6"
              />
            </>
          )}
          {job === 1 && <Porch p={FRESH} glowId={glow} />}
        </g>
      ))}

      <WornYard />
      <g {...overlay(8)}>
        <FreshYard glowId={glow} />
      </g>
    </svg>
  );
}
