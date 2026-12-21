import { useEffect, useId, useRef, useState } from "react";
import { Check, Lock, X } from "lucide-react";
import { Sheet } from "@/components/path-connect/town-meta/town-ui";
import { FinishTrim } from "@/components/path-connect/finish-trim";
import { GloveboxIcon } from "@/components/path-connect/glovebox-button";
import { RALLY_GOAL_MILES, type RallyStamp } from "@/lib/path-connect/rally";
import {
  BOARD_FINISHES,
  KEEPSAKES,
  SURGE_BADGES,
  VOLTAGE_BADGES,
  finishItemId,
  gloveboxSummary,
  stampDateLabel,
  type Badge,
  type FinishId,
  type GloveboxSnapshot,
  type GloveboxState,
  type Keepsake,
  type UnlockToast,
} from "@/lib/path-connect/glovebox";

export type GloveboxTab = "keepsakes" | "finishes";

const svgId = (raw: string) => raw.replace(/[^a-zA-Z0-9_-]/g, "");

/* ------------------------------------------------------------------------------------------ *
 * Art
 * ------------------------------------------------------------------------------------------ */

interface TownPalette {
  sky: [string, string];
  hill: string;
  ground: string;
  accent: string;
  ink: string;
}

const TOWN_PALETTES: readonly TownPalette[] = [
  { sky: ["#f7c98a", "#fbe7c4"], hill: "#b8743c", ground: "#d9b27a", accent: "#c4473a", ink: "#5c2a1c" },
  { sky: ["#9fc7c0", "#e8efdc"], hill: "#4f7a55", ground: "#a6b882", accent: "#2f6b4f", ink: "#1f3a2a" },
  { sky: ["#8ec1e6", "#e3f0f4"], hill: "#4d7fa8", ground: "#9fc2b9", accent: "#2f68a8", ink: "#16304f" },
  { sky: ["#f3b98a", "#f9e2c8"], hill: "#8e6a4a", ground: "#d7b98b", accent: "#2f6b65", ink: "#203b38" },
  { sky: ["#f29a5c", "#fbd9a6"], hill: "#b0522c", ground: "#e2a868", accent: "#d07a2c", ink: "#5a2a12" },
  { sky: ["#f6c35a", "#fcebb8"], hill: "#7f8f3c", ground: "#e0c37a", accent: "#e39a12", ink: "#4d3a0a" },
  { sky: ["#f59c8c", "#fde0cf"], hill: "#3f8fa0", ground: "#ecd1a2", accent: "#e0564a", ink: "#5a1f1a" },
  { sky: ["#7f9fd0", "#f2d9c0"], hill: "#2c4a78", ground: "#b8b3a4", accent: "#1b365d", ink: "#101e33" },
];

const MATCHBOOK_PALETTES: Record<number, { cover: string; band: string; ink: string; star: string }> = {
  1: { cover: "#c4473a", band: "#f6e7cc", ink: "#fff4e0", star: "#ffd469" },
  3: { cover: "#2f6b4f", band: "#f3e6c4", ink: "#fff6e2", star: "#f2a51a" },
  9: { cover: "#2a7f86", band: "#f8d7d2", ink: "#fff8ec", star: "#ff8a7a" },
};

function nameLines(name: string, max = 12): string[] {
  const words = name.split(" ");
  const lines: string[] = [];
  for (const word of words) {
    const last = lines.at(-1);
    if (last !== undefined && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines.slice(0, 3);
}

function Postcard({ keepsake }: { keepsake: Keepsake }) {
  const id = svgId(useId());
  const p = TOWN_PALETTES[(keepsake.town - 1) % TOWN_PALETTES.length]!;
  const town = keepsake.title.replace(/^Greetings from /, "");
  return (
    <svg viewBox="0 0 300 200" className="pc-keepsake-art" role="img" aria-label={`${keepsake.title} postcard`}>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={p.sky[0]} />
          <stop offset="1" stopColor={p.sky[1]} />
        </linearGradient>
        <pattern id={`${id}-linen`} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0.5h4M0.5 0v4" stroke="#5c3a24" strokeWidth="0.35" opacity="0.5" />
        </pattern>
        <pattern id={`${id}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.1" fill={p.ink} />
        </pattern>
        <clipPath id={`${id}-clip`}>
          <rect x="12" y="12" width="276" height="176" rx="3" />
        </clipPath>
      </defs>
      <rect x="1" y="1" width="298" height="198" rx="7" fill="#fbf5e8" stroke="#e2d4ba" strokeWidth="1.5" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="12" y="12" width="276" height="176" fill={`url(#${id}-sky)`} />
        <g opacity="0.22" transform="translate(70 104)">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M0 0 L-9 -140 L9 -140 Z" fill="#fff8e0" transform={`rotate(${i * 30 - 165})`} />
          ))}
        </g>
        <circle cx="70" cy="104" r="26" fill="#fff4c9" opacity="0.9" />
        <rect x="150" y="12" width="138" height="70" fill={`url(#${id}-dots)`} opacity="0.13" />
        <path d={`M12 128 C 52 96, 84 100, 118 116 S 190 92, 228 108 S 274 100, 288 112 V188 H12 Z`} fill={p.hill} />
        <path d="M12 146 H288 V188 H12 Z" fill={p.ground} />
        <path d="M128 188 L148 146 H152 L172 188 Z" fill="#4a4a4f" />
        <path d="M150 150 V156 M150 162 V170 M150 176 V186" stroke="#ffd469" strokeWidth="2" />
        <rect x="12" y="12" width="276" height="176" fill={`url(#${id}-linen)`} opacity="0.35" />
      </g>
      <rect x="12" y="12" width="276" height="176" rx="3" fill="none" stroke="#fffaf0" strokeWidth="2.5" />
      <text x="26" y="40" className="pc-postcard-script" fill="#fffaf0" stroke={p.ink} strokeWidth="0.6" paintOrder="stroke">
        Greetings from
      </text>
      <text
        x="24"
        y="84"
        textLength={Math.min(252, 22 * town.length)}
        lengthAdjust="spacingAndGlyphs"
        className="pc-postcard-block"
        fill={p.accent}
        stroke="#fffaf0"
        strokeWidth="5"
        paintOrder="stroke"
        style={{ filter: `drop-shadow(2px 3px 0 ${p.ink})` }}
      >
        {town.toUpperCase()}
      </text>
      <text x="26" y="178" className="pc-postcard-caption" fill="#fffaf0" stroke={p.ink} strokeWidth="2.2" paintOrder="stroke">
        {keepsake.caption.toUpperCase()}
      </text>
      <g transform="translate(250 44) rotate(-12)" opacity="0.72" stroke={p.ink} fill="none">
        <circle r="20" strokeWidth="1.6" />
        <circle r="15" strokeWidth="0.8" />
        <text y="3" textAnchor="middle" className="pc-postmark-text" fill={p.ink} stroke="none">
          RT 66
        </text>
        <path d="M-50 -8 q6 -4 12 0 t12 0 t12 0 M-50 0 q6 -4 12 0 t12 0 t12 0 M-50 8 q6 -4 12 0 t12 0 t12 0" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

function Matchbook({ keepsake }: { keepsake: Keepsake }) {
  const id = svgId(useId());
  const number = Number(keepsake.id.split("-").at(-1));
  const p = MATCHBOOK_PALETTES[number] ?? MATCHBOOK_PALETTES[1]!;
  const lines = nameLines(keepsake.title.replace(/ Matchbook$/, ""));
  return (
    <svg viewBox="0 0 160 220" className="pc-keepsake-art" role="img" aria-label={`${keepsake.title}`}>
      <defs>
        <pattern id={`${id}-grit`} width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="#6e4a2c" />
          <circle cx="1" cy="1" r="0.7" fill="#3b2614" />
          <circle cx="2.3" cy="2.2" r="0.5" fill="#a57a4c" />
        </pattern>
        <pattern id={`${id}-linen`} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0.5h4M0.5 0v4" stroke="#000" strokeWidth="0.3" opacity="0.35" />
        </pattern>
      </defs>
      <rect x="6" y="4" width="148" height="212" rx="9" fill={p.cover} />
      <rect x="6" y="4" width="148" height="212" rx="9" fill={`url(#${id}-linen)`} opacity="0.4" />
      <rect x="14" y="12" width="132" height="150" rx="5" fill="none" stroke={p.band} strokeWidth="2" strokeDasharray="1 0" />
      <path d="M6 44 H154" stroke="#000" strokeOpacity="0.18" strokeWidth="2" />
      <rect x="14" y="20" width="132" height="18" fill={p.band} />
      <text x="80" y="33" textAnchor="middle" className="pc-matchbook-band" fill={p.cover}>
        ROUTE 66 · EST. 1955
      </text>
      <g transform="translate(80 78)">
        {Array.from({ length: 8 }, (_, i) => (
          <path key={i} d="M0 -26 L5 -8 L-5 -8 Z" fill={p.star} transform={`rotate(${i * 45})`} />
        ))}
        <circle r="11" fill={p.band} />
        <text y="4.5" textAnchor="middle" className="pc-matchbook-eat" fill={p.cover}>
          ★
        </text>
      </g>
      {lines.map((line, i) => (
        <text
          key={line}
          x="80"
          y={126 + i * 17 - (lines.length - 1) * 6}
          textAnchor="middle"
          className="pc-matchbook-name"
          fill={p.ink}
        >
          {line.toUpperCase()}
        </text>
      ))}
      <rect x="6" y="176" width="148" height="40" rx="0" fill={p.band} />
      <rect x="18" y="184" width="124" height="14" rx="2" fill={`url(#${id}-grit)`} />
      <text x="80" y="210" textAnchor="middle" className="pc-matchbook-strike" fill={p.cover}>
        CLOSE COVER BEFORE STRIKING
      </text>
      <rect x="6" y="4" width="148" height="212" rx="9" fill="none" stroke="#000" strokeOpacity="0.15" />
    </svg>
  );
}

function KeepsakeCard({ keepsake, unlocked, fresh }: { keepsake: Keepsake; unlocked: boolean; fresh: boolean }) {
  return (
    <li className="pc-keepsake" data-kind={keepsake.kind} data-locked={!unlocked || undefined}>
      <div className="pc-keepsake-frame">
        {keepsake.kind === "postcard" ? <Postcard keepsake={keepsake} /> : <Matchbook keepsake={keepsake} />}
        {!unlocked && (
          <span className="pc-keepsake-lock" aria-hidden="true">
            <Lock />
          </span>
        )}
        {fresh && unlocked && <span className="pc-glovebox-new">New</span>}
      </div>
      <p className="pc-keepsake-title">{unlocked ? keepsake.title : keepsake.kind === "postcard" ? "Postcard" : "Matchbook"}</p>
      <p className="pc-keepsake-how">{unlocked ? keepsake.caption : keepsake.unlock}</p>
    </li>
  );
}

const STAMP_INKS = ["#b23a2e", "#1b365d", "#2f6b65", "#6b3a5c", "#9a5a1c"];

function stampInk(title: string): string {
  let hash = 0;
  for (const ch of title) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return STAMP_INKS[hash % STAMP_INKS.length]!;
}

function notchedRing(r1: number, r2: number, notches: number): string {
  const points: string[] = [];
  for (let i = 0; i < notches * 2; i++) {
    const r = i % 2 === 0 ? r1 : r2;
    const a = (Math.PI * i) / notches;
    points.push(`${(80 + r * Math.cos(a)).toFixed(2)},${(80 + r * Math.sin(a)).toFixed(2)}`);
  }
  return points.join(" ");
}

const STAMP_EDGE = notchedRing(76, 71, 40);

function RallyStampArt({ stamp, locked }: { stamp?: RallyStamp; locked?: boolean }) {
  const id = svgId(useId());
  const ink = locked || !stamp ? "#b9a68a" : stampInk(stamp.title);
  const title = stamp ? stamp.title.toUpperCase() : "WEEKEND RALLY";
  return (
    <svg viewBox="0 0 160 160" className="pc-stamp-art" role="img" aria-label={stamp ? `${stamp.title} Rally Stamp` : "Locked Rally Stamp"}>
      <defs>
        <path id={`${id}-top`} d="M 30 80 A 50 50 0 0 1 130 80" />
        <path id={`${id}-bottom`} d="M 26 80 A 54 54 0 0 0 134 80" />
        <filter id={`${id}-ink`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="1.6" />
        </filter>
      </defs>
      <g filter={locked ? undefined : `url(#${id}-ink)`} transform={locked ? undefined : "rotate(-7 80 80)"}>
        <polygon points={STAMP_EDGE} fill="none" stroke={ink} strokeWidth="2.4" strokeDasharray={locked ? "4 4" : undefined} />
        <circle cx="80" cy="80" r="64" fill="none" stroke={ink} strokeWidth="2.6" />
        <circle cx="80" cy="80" r="40" fill="none" stroke={ink} strokeWidth="1.4" />
        <text className="pc-stamp-arc" fill={ink}>
          <textPath href={`#${id}-top`} startOffset="50%" textAnchor="middle">
            {title}
          </textPath>
        </text>
        <text className="pc-stamp-arc pc-stamp-arc-sm" fill={ink}>
          <textPath href={`#${id}-bottom`} startOffset="50%" textAnchor="middle">
            {locked ? "FRI · SAT · SUN" : "WEEKEND ROAD RALLY"}
          </textPath>
        </text>
        <path d="M68 62 h24 l-2 6 c0 9 -5 15 -10 18 c-5 -3 -10 -9 -10 -18 z" fill="none" stroke={ink} strokeWidth="1.6" />
        <text x="80" y="76" textAnchor="middle" className="pc-stamp-shield" fill={ink}>
          66
        </text>
        <text x="80" y="102" textAnchor="middle" className="pc-stamp-miles" fill={ink}>
          {locked ? `${RALLY_GOAL_MILES} MI` : `${stamp?.miles ?? RALLY_GOAL_MILES} MI`}
        </text>
        {!locked && stamp && (
          <text x="80" y="113" textAnchor="middle" className="pc-stamp-date" fill={ink}>
            {stampDateLabel(stamp).toUpperCase()}
          </text>
        )}
        <path d="M14 80 h-12 M158 80 h-12" stroke={ink} strokeWidth="1.2" opacity="0.6" />
      </g>
    </svg>
  );
}

const SURGE_ENAMEL: Record<string, { enamel: string; twill: string; glyph: string }> = {
  "badge:surge-spark": { enamel: "#f2a51a", twill: "#3b2408", glyph: "#fff5d6" },
  "badge:surge-lineman": { enamel: "#2f6b65", twill: "#16302d", glyph: "#ffe6a6" },
  "badge:surge-hotwire": { enamel: "#e0564a", twill: "#3a1410", glyph: "#fff1dc" },
  "badge:surge-high-voltage": { enamel: "#2f68a8", twill: "#101e33", glyph: "#ffd23f" },
  "badge:surge-legend": { enamel: "#c4473a", twill: "#1f2533", glyph: "#ffd23f" },
};

const BOLT = "M4 -15 L-8 3 H-1 L-4 15 L8 -3 H1 Z";

function SurgePatch({ badge, tier }: { badge: Badge; tier: number }) {
  const c = SURGE_ENAMEL[badge.id] ?? SURGE_ENAMEL["badge:surge-spark"]!;
  const legend = badge.id === "badge:surge-legend";
  return (
    <svg viewBox="0 0 120 120" className="pc-badge-art" role="img" aria-label={`${badge.title} patch`}>
      <circle cx="60" cy="60" r="56" fill={c.twill} />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#f6e7cc" strokeWidth="2.2" strokeDasharray="3 2.6" />
      <circle cx="60" cy="60" r="43" fill={c.enamel} />
      <circle cx="60" cy="60" r="43" fill="none" stroke="#000" strokeOpacity="0.2" strokeWidth="2" />
      <path d="M26 46 A38 38 0 0 1 94 46" fill="none" stroke="#fff" strokeOpacity="0.28" strokeWidth="5" strokeLinecap="round" />
      {legend ? (
        <g transform="translate(60 56)">
          <path d="M-17 -18 h34 l-2 8 c0 14 -7 22 -15 27 c-8 -5 -15 -13 -15 -27 z" fill="#fffaf0" stroke={c.glyph} strokeWidth="2.5" />
          <text y="6" textAnchor="middle" className="pc-badge-66" fill={c.enamel}>
            66
          </text>
        </g>
      ) : (
        <path d={BOLT} transform="translate(60 56) scale(1.7)" fill={c.glyph} stroke={c.twill} strokeWidth="0.8" />
      )}
      <g transform="translate(60 92)">
        {Array.from({ length: tier }, (_, i) => (
          <circle key={i} cx={(i - (tier - 1) / 2) * 8} cy="0" r="2.6" fill={c.glyph} />
        ))}
      </g>
    </svg>
  );
}

function VoltagePin({ badge }: { badge: Badge }) {
  const id = svgId(useId());
  const golden = badge.id === "badge:voltage-10";
  const enamel = golden ? "#1f2533" : "#c4793f";
  const number = golden ? "10" : "5";
  return (
    <svg viewBox="0 0 120 120" className="pc-badge-art" role="img" aria-label={`${badge.title} pin`}>
      <defs>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2b8" />
          <stop offset="0.45" stopColor="#e3bd6c" />
          <stop offset="1" stopColor="#9a6a1c" />
        </linearGradient>
      </defs>
      <path d="M60 8 L102 22 V58 C102 84 84 102 60 112 C36 102 18 84 18 58 V22 Z" fill={`url(#${id}-gold)`} />
      <path d="M60 17 L94 28 V58 C94 79 80 94 60 103 C40 94 26 79 26 58 V28 Z" fill={enamel} />
      <path d="M32 34 L60 24 L88 34" fill="none" stroke="#fff" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />
      <path d={BOLT} transform="translate(60 52) scale(1.55)" fill={golden ? "#ffd23f" : "#fff1dc"} />
      {golden && <circle cx="60" cy="52" r="26" fill="none" stroke="#ffd23f" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="2 4" />}
      <text x="60" y="94" textAnchor="middle" className="pc-badge-num" fill={golden ? "#ffd23f" : "#fff6e2"}>
        {number}
      </text>
    </svg>
  );
}

function BadgeCard({ badge, unlocked, fresh, tier }: { badge: Badge; unlocked: boolean; fresh: boolean; tier: number }) {
  return (
    <li className="pc-badge" data-locked={!unlocked || undefined}>
      <div className="pc-badge-frame">
        {badge.group === "surge" ? <SurgePatch badge={badge} tier={tier} /> : <VoltagePin badge={badge} />}
        {!unlocked && (
          <span className="pc-badge-lock" aria-hidden="true">
            <Lock />
          </span>
        )}
        {fresh && unlocked && <span className="pc-glovebox-new">New</span>}
      </div>
      <p className="pc-badge-title">{badge.title}</p>
      <p className="pc-badge-how">{unlocked ? "Earned" : badge.unlock}</p>
    </li>
  );
}

const SWATCH_PIPES = ["elbow-se", "straight-h", "elbow-sw", "straight-v", "fixture", "straight-v", "elbow-ne", "straight-h", "elbow-nw"];
/** The top of the loop is powered, so the card shows both the energized and the resting well. */
const SWATCH_CHARGED = new Set([0, 1, 2, 5]);

/**
 * A 3×3 corner of a board in the finish, with its bezel hardware and copper campaign pipe so
 * the contrast reads true.
 */
export function FinishSwatch({ finish, size = "md" }: { finish: FinishId; size?: "sm" | "md" }) {
  return (
    <div className="pc-finish-swatch" data-finish={finish} data-size={size} aria-hidden="true">
      {size === "md" && <FinishTrim finish={finish} mini />}
      {SWATCH_PIPES.map((kind, i) => (
        <span
          key={i}
          className="pc-finish-swatch-tile"
          data-charged={SWATCH_CHARGED.has(i) || undefined}
          data-node={kind === "fixture" || undefined}
        >
          <SwatchPipe kind={kind} />
        </span>
      ))}
    </div>
  );
}

function SwatchPipe({ kind }: { kind: string }) {
  const paths: Record<string, string> = {
    "elbow-se": "M50 114 V72 Q50 50 72 50 H114",
    "elbow-sw": "M-14 50 H28 Q50 50 50 72 V114",
    "elbow-ne": "M50 -14 V28 Q50 50 72 50 H114",
    "elbow-nw": "M-14 50 H28 Q50 50 50 28 V-14",
    "straight-h": "M-14 50 H114",
    "straight-v": "M50 -14 V114",
    fixture: "M50 -14 V114",
  };
  return (
    <svg viewBox="0 0 100 100" overflow="visible">
      <path d={paths[kind]} fill="none" stroke="#5a4a2c" strokeWidth="22" strokeLinecap="butt" opacity="0.35" transform="translate(1.5 3)" />
      <path d={paths[kind]} fill="none" stroke="#c4793f" strokeWidth="20" />
      <path d={paths[kind]} fill="none" stroke="#f8cfa2" strokeWidth="5" opacity="0.9" transform="translate(-3 -3)" />
      {kind === "fixture" && (
        <g>
          <circle cx="50" cy="50" r="24" fill="#ffc83d" stroke="#5c3014" strokeWidth="5" />
          <circle cx="43" cy="43" r="7" fill="#fff0a0" />
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * The sheet
 * ------------------------------------------------------------------------------------------ */

export interface GloveboxSheetProps {
  state: GloveboxState;
  stamps: readonly RallyStamp[];
  snapshot: GloveboxSnapshot;
  /** Ids that were unread when the Glovebox opened, for the "New" tags. */
  fresh: ReadonlySet<string>;
  demo: boolean;
  initialTab?: GloveboxTab;
  onEquip: (finish: FinishId) => void;
  onClose: () => void;
}

export function GloveboxSheet(props: GloveboxSheetProps) {
  const { state, stamps, snapshot, fresh, demo } = props;
  const [tab, setTab] = useState<GloveboxTab>(props.initialTab ?? "keepsakes");
  const have = new Set(state.unlocked);
  const summary = gloveboxSummary(state, snapshot);
  const tabsId = svgId(useId());
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bodyRef.current?.closest(".pc-town-sheet")?.scrollTo({ top: 0 });
  }, [tab]);

  return (
    <Sheet label="The Glovebox" onClose={props.onClose} className="pc-glovebox-sheet">
      <header className="pc-glovebox-head">
        <div className="pc-glovebox-latch" aria-hidden="true" />
        <div className="min-w-0">
          <p className="pc-glovebox-kicker">Your crew truck · glove compartment</p>
          <h2 className="pc-glovebox-title">The Glovebox</h2>
        </div>
        <button type="button" className="pc-icon-btn" aria-label="Close the Glovebox" onClick={props.onClose}>
          <X />
        </button>
      </header>
      {demo && <p className="pc-glovebox-demo">Preview mode · everything unlocked, nothing saved</p>}

      <dl className="pc-glovebox-summary">
        <div>
          <dt>Free Hints Banked</dt>
          <dd className="tabular">{summary.hintBank}</dd>
        </div>
        <div>
          <dt>Best Voltage Streak</dt>
          <dd className="tabular">⚡ {summary.bestStreak}</dd>
        </div>
        <div>
          <dt>Power Surge Best</dt>
          <dd className="tabular">
            {summary.surgeBest.toLocaleString("en-US")}
            <span className="pc-glovebox-rank">{summary.surgeRank ? summary.surgeRank.title : "Not yet played"}</span>
          </dd>
        </div>
        <div>
          <dt>Collectibles</dt>
          <dd className="tabular">
            {summary.unlocked} / {summary.total}
          </dd>
        </div>
      </dl>

      <div className="pc-glovebox-tabs" role="tablist" aria-label="Glovebox sections">
        <button
          type="button"
          role="tab"
          id={`${tabsId}-k`}
          aria-selected={tab === "keepsakes"}
          aria-controls={`${tabsId}-kp`}
          onClick={() => setTab("keepsakes")}
        >
          Keepsakes &amp; Badges
        </button>
        <button
          type="button"
          role="tab"
          id={`${tabsId}-f`}
          aria-selected={tab === "finishes"}
          aria-controls={`${tabsId}-fp`}
          onClick={() => setTab("finishes")}
        >
          Board Finishes
        </button>
      </div>

      <div ref={bodyRef}>
        {tab === "keepsakes" ? (
          <div role="tabpanel" id={`${tabsId}-kp`} aria-labelledby={`${tabsId}-k`} className="pc-glovebox-panel">
            <section aria-labelledby={`${tabsId}-ks`}>
              <h3 id={`${tabsId}-ks`} className="pc-glovebox-section">
                Route 66 Keepsakes
                <span>{KEEPSAKES.filter((k) => have.has(k.id)).length} / {KEEPSAKES.length}</span>
              </h3>
              <ul className="pc-keepsakes">
                {KEEPSAKES.map((keepsake) => (
                  <KeepsakeCard key={keepsake.id} keepsake={keepsake} unlocked={have.has(keepsake.id)} fresh={fresh.has(keepsake.id)} />
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${tabsId}-rs`}>
              <h3 id={`${tabsId}-rs`} className="pc-glovebox-section">
                Weekend Rally Stamps
                <span>{stamps.length}</span>
              </h3>
              <ul className="pc-stamps">
                {stamps.map((stamp) => (
                  <li key={stamp.weekendKey} className="pc-stamp">
                    <div className="pc-stamp-frame">
                      <RallyStampArt stamp={stamp} />
                      {fresh.has(`stamp:${stamp.weekendKey}`) && <span className="pc-glovebox-new">New</span>}
                    </div>
                    <p className="pc-stamp-title">{stamp.title}</p>
                    <p className="pc-stamp-when">{stampDateLabel(stamp)}</p>
                  </li>
                ))}
                {stamps.length === 0 && (
                  <li className="pc-stamp" data-locked>
                    <div className="pc-stamp-frame">
                      <RallyStampArt locked />
                    </div>
                    <p className="pc-stamp-title">Next stamp</p>
                    <p className="pc-stamp-when">Complete {RALLY_GOAL_MILES} mi in a Fri–Sun Weekend Rally</p>
                  </li>
                )}
              </ul>
            </section>

            <section aria-labelledby={`${tabsId}-bs`}>
              <h3 id={`${tabsId}-bs`} className="pc-glovebox-section">
                Power Surge Ranks
                <span>{SURGE_BADGES.filter((b) => have.has(b.id)).length} / {SURGE_BADGES.length}</span>
              </h3>
              <ul className="pc-badges">
                {SURGE_BADGES.map((badge, i) => (
                  <BadgeCard key={badge.id} badge={badge} unlocked={have.has(badge.id)} fresh={fresh.has(badge.id)} tier={i + 1} />
                ))}
              </ul>
              <h3 className="pc-glovebox-section pc-glovebox-section-sub">
                Campaign Voltage
                <span>{VOLTAGE_BADGES.filter((b) => have.has(b.id)).length} / {VOLTAGE_BADGES.length}</span>
              </h3>
              <ul className="pc-badges">
                {VOLTAGE_BADGES.map((badge) => (
                  <BadgeCard key={badge.id} badge={badge} unlocked={have.has(badge.id)} fresh={fresh.has(badge.id)} tier={0} />
                ))}
              </ul>
            </section>
          </div>
        ) : (
          <div role="tabpanel" id={`${tabsId}-fp`} aria-labelledby={`${tabsId}-f`} className="pc-glovebox-panel">
            <p className="pc-glovebox-note">
              Finishes reskin the board tray, its hardware, and the tile wells in Campaign, Daily, and Power Surge. Pipes and fixtures stay exactly as drawn.
            </p>
            <ul className="pc-finishes">
              {BOARD_FINISHES.map((finish) => {
                const owned = have.has(finishItemId(finish.id));
                const equipped = state.finish === finish.id;
                return (
                  <li key={finish.id} className="pc-finish" data-locked={!owned || undefined} data-equipped={equipped || undefined}>
                    <FinishSwatch finish={finish.id} />
                    <div className="pc-finish-copy">
                      <p className="pc-finish-title">
                        {finish.title}
                        {fresh.has(finishItemId(finish.id)) && <span className="pc-glovebox-new">New</span>}
                      </p>
                      <p className="pc-finish-blurb">{finish.blurb}</p>
                      <p className="pc-finish-unlock">
                        {owned ? <Check aria-hidden="true" /> : <Lock aria-hidden="true" />}
                        {finish.unlock}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="pc-finish-equip"
                      disabled={!owned || equipped}
                      aria-pressed={equipped}
                      aria-label={equipped ? `${finish.title}, equipped` : owned ? `Equip ${finish.title}` : `${finish.title}, locked`}
                      onClick={() => props.onEquip(finish.id)}
                    >
                      {equipped ? "Equipped" : owned ? "Equip" : "Locked"}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </Sheet>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * Unlock toast
 * ------------------------------------------------------------------------------------------ */

const TOAST_MS = 8000;

export function GloveboxToast({
  toast,
  onAction,
  onClose,
}: {
  toast: UnlockToast & { done?: boolean };
  onAction: () => void;
  onClose: () => void;
}) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const timer = window.setTimeout(() => closeRef.current(), toast.done ? 2200 : TOAST_MS);
    return () => window.clearTimeout(timer);
  }, [toast.id, toast.done]);

  return (
    <div className="pc-glovebox-toast" role="status" aria-live="polite" data-kind={toast.kind}>
      <span className="pc-glovebox-toast-art" aria-hidden="true">
        {toast.finish ? <FinishSwatch finish={toast.finish} size="sm" /> : <GloveboxIcon />}
      </span>
      <span className="pc-glovebox-toast-copy">
        <span className="pc-glovebox-toast-title">{toast.done ? `${toast.detail} equipped` : toast.title}</span>
        <span className="pc-glovebox-toast-detail">{toast.done ? "Looks sharp on every board." : toast.detail}</span>
        {!toast.done && toast.also && <span className="pc-glovebox-toast-also">{toast.also}</span>}
      </span>
      {!toast.done && (
        <button type="button" className="pc-glovebox-toast-action" onClick={onAction}>
          {toast.action}
        </button>
      )}
      <button type="button" className="pc-glovebox-toast-close" aria-label="Dismiss" onClick={onClose}>
        <X />
      </button>
    </div>
  );
}
