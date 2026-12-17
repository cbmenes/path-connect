import { useId, type ComponentType, type ReactNode, type SVGProps } from "react";
import {
  AQUA,
  BRASS,
  BRASS_LIGHT,
  BRICK,
  BRICK_DARK,
  BROWN,
  BROWN_SOFT,
  CHROME,
  CORAL,
  CORAL_DARK,
  CREAM_LIGHT,
  CREAM_SHADE,
  GLOW,
  GLOW_DEEP,
  GLOW_SOFT,
  GOLD,
  GOLD_DARK,
  GRAY,
  GRAY_LIGHT,
  mix,
  PA,
  PA_DARK,
  SHADOW,
  svgId,
  TIRE,
  WATER,
  WATER_SOFT,
  WOOD,
} from "./palette";
import { crewMember, type CrewId, type CrewMember, type CrewTrade } from "./crew";

export { CREW_MEMBERS } from "./crew";
export type { CrewId, CrewMember, CrewTrade } from "./crew";

export interface CrewPortraitProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Name ribbon under the medallion; turn off for compact avatar badges. */
  showBanner?: boolean;
}

/** The `EleanorHendersonPortrait` medallion: wood oval, trade-tinted cream backdrop, name ribbon. */
function PortraitFrame({
  member,
  showBanner,
  svg,
  children,
}: {
  member: CrewMember;
  showBanner: boolean;
  svg: Omit<SVGProps<SVGSVGElement>, "children">;
  children: ReactNode;
}) {
  const clip = svgId(useId());
  const { main, dark } = member.colors;
  return (
    <svg
      viewBox={`0 0 120 ${showBanner ? 152 : 132}`}
      role="img"
      aria-label={`${member.displayName}, ${member.role.toLowerCase()}`}
      {...svg}
    >
      <defs>
        <clipPath id={clip}>
          <ellipse cx="60" cy="66" rx="50" ry="58" />
        </clipPath>
      </defs>
      <ellipse cx="62" cy="69" rx="54" ry="62" fill={SHADOW} />
      <ellipse cx="60" cy="66" rx="54" ry="62" fill={WOOD} />
      <path
        d="M22 26a54 62 0 0 1 40-22"
        stroke={CREAM_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.45"
      />
      <ellipse cx="60" cy="66" rx="50" ry="58" fill={mix("#f3e2c2", main, 0.2)} />
      <g clipPath={`url(#${clip})`}>
        <circle cx="60" cy="60" r="38" fill={mix("#f8ecd4", main, 0.1)} />
        {children}
      </g>
      {showBanner && (
        <g>
          <path d="M10 134h100l-5 8 5 8H10l5-8z" fill={dark} />
          <path d="M10 134l5 8-5 8 7-2v-12z" fill={mix(dark, BROWN, 0.45)} opacity="0.6" />
          <text
            x="60"
            y="144.6"
            textAnchor="middle"
            fontSize="7.6"
            fontWeight="700"
            textLength={member.displayName.length > 18 ? 86 : 78}
            lengthAdjust="spacingAndGlyphs"
            fill={CREAM_LIGHT}
            fontFamily="Fraunces, Georgia, serif"
          >
            {member.displayName}
          </text>
        </g>
      )}
    </svg>
  );
}

const BODY = "M18 140v-12c2-17 16-27 32-29h20c16 2 30 12 32 29v12z";
const BODY_SHADE = "M104 140v-12c-2-14-10-22-20-26 8 6 12 14 12 26v12z";
const BODY_SHINE = "M24 122c2-8 8-14 16-17";
const NECK = "M52 86h16v14c-4 4-12 4-16 0z";
const FACE_SHADE = "M74 56c4 6 5 14 4 20-2 8-8 14-16 16 8-5 13-12 13-21 0-6-1-11-1-15z";

function Body({ fill, shade }: { fill: string; shade: string }) {
  return (
    <>
      <path d={BODY} fill={fill} />
      <path d={BODY_SHADE} fill={shade} opacity="0.45" />
      <path
        d={BODY_SHINE}
        stroke={CREAM_LIGHT}
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
    </>
  );
}

function Head({
  skin,
  shade,
  rx = 19,
  ry = 22,
}: {
  skin: string;
  shade: string;
  rx?: number;
  ry?: number;
}) {
  return (
    <>
      <ellipse cx={60 - rx} cy="72" rx="3.2" ry="5" fill={shade} />
      <ellipse cx={60 + rx} cy="72" rx="3.2" ry="5" fill={shade} />
      <ellipse cx="60" cy="70" rx={rx} ry={ry} fill={skin} />
      <path d={FACE_SHADE} fill={shade} opacity="0.5" />
    </>
  );
}

function Nose({ color, big = false }: { color: string; big?: boolean }) {
  return (
    <path
      d={big ? "M60 71q-2.6 6.4 0 8.6 2 0.6 3.6-0.6" : "M60 71q-2 6 0 8 1.6 0.6 3-0.4"}
      stroke={color}
      strokeWidth="1.1"
      strokeLinecap="round"
      fill="none"
    />
  );
}

function Cheeks({ y = 79, opacity = 0.45 }: { y?: number; opacity?: number }) {
  return (
    <>
      <circle cx="46" cy={y} r="4.2" fill={CORAL} opacity={opacity} />
      <circle cx="74" cy={y} r="4.2" fill={CORAL} opacity={opacity} />
    </>
  );
}

function Shine({ d, width = 1.2, opacity = 0.5 }: { d: string; width?: number; opacity?: number }) {
  return (
    <path
      d={d}
      stroke="white"
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
      opacity={opacity}
    />
  );
}

const MOUTH = "#7a3329";

/**
 * Betty "Sparky" Doyle, electrician: an auburn curled bob under a coral polka-dot bandana tied
 * Rosie-style, a mustard camp-collar work shirt with a brass lightning-bolt patch, and a warm
 * bulb glowing in her hand.
 */
export function BettyDoylePortrait({ showBanner = true, ...svg }: CrewPortraitProps) {
  const glow = svgId(useId());
  const skin = "#f2c9a6";
  const shade = "#e3b08c";
  const deep = "#c98f6c";
  const hair = "#a4603a";
  const hairShade = "#7f4728";
  const collar = mix(GOLD, CREAM_LIGHT, 0.45);
  return (
    <PortraitFrame member={crewMember("betty")} showBanner={showBanner} svg={svg}>
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.95" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.45" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        d="M37 74c-5-20 5-36 23-36s28 16 23 36c3 7 3 13-1 17H38c-4-4-4-10-1-17z"
        fill={hairShade}
      />
      <Body fill={GOLD} shade={GOLD_DARK} />
      <path d={NECK} fill={shade} />
      <path d="M51 97h18l-9 14z" fill={shade} />
      {["M50 95.6l10 15.4-12.6-1.6-5.2-10.6z", "M70 95.6l-10 15.4 12.6-1.6 5.2-10.6z"].map((d) => (
        <path key={d} d={d} fill={collar} stroke={GOLD_DARK} strokeWidth="0.8" />
      ))}
      <path d="M60 111v14" stroke={GOLD_DARK} strokeWidth="1" />
      {[114, 120].map((y) => (
        <circle key={y} cx="61.6" cy={y} r="1.1" fill={CREAM_LIGHT} />
      ))}
      <path d="M68 116.6h15" stroke={GOLD_DARK} strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="75.4" cy="110.6" rx="7.4" ry="4.8" fill={CREAM_LIGHT} />
      <ellipse
        cx="75.4"
        cy="110.6"
        rx="7.4"
        ry="4.8"
        fill="none"
        stroke={BRASS}
        strokeWidth="1.2"
      />
      <path d="M76.4 106.8l-3 4.2h2.4l-1.2 3.6 4-5h-2.6l1.6-2.8z" fill={BRASS} />
      <circle cx="31" cy="99" r="17" fill={`url(#${glow})`} />
      <path
        d="M31 92.4a6 6 0 0 0-3.4 10.8c0.8 0.6 1.2 1.4 1.2 2.4h4.4c0-1 0.4-1.8 1.2-2.4A6 6 0 0 0 31 92.4z"
        fill={GLOW_SOFT}
      />
      <path
        d="M29 104.4c0-2.6-1-4-1-6.4M33 104.4c0-2.6 1-4 1-6.4"
        stroke={GLOW_DEEP}
        strokeWidth="0.8"
        fill="none"
      />
      <Shine d="M28 96a3.6 3.6 0 0 1 2.4-1.8" width={1.1} opacity={0.9} />
      <rect x="28.6" y="105.4" width="4.8" height="4.4" rx="1" fill={BRASS} />
      <path d="M28.6 107h4.8M28.6 108.4h4.8" stroke={BRASS_LIGHT} strokeWidth="0.6" />
      <ellipse cx="31" cy="113" rx="5.4" ry="4.2" fill={skin} />
      <path
        d="M27.6 111.4h6.8M27.6 114h6.8"
        stroke={shade}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      {[
        [38.6, 89, 6],
        [81.4, 89, 6],
        [44.6, 93, 4.4],
        [75.4, 93, 4.4],
      ].map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill={hair} />
      ))}
      <Shine d="M35.4 87a4 4 0 0 1 3-2.6M78.4 84.6a4 4 0 0 1 3.4 2" opacity={0.45} />
      <Head skin={skin} shade={shade} />
      <circle cx="41" cy="78.4" r="1.8" fill={CREAM_LIGHT} />
      <circle cx="79" cy="78.4" r="1.8" fill={CREAM_LIGHT} />
      <path d="M41 55c-3.6 6-4.4 13-2.6 20l2.6-1.6c-1-6-0.4-12 2-16.6z" fill={hair} />
      <path d="M79 55c3.6 6 4.4 13 2.6 20l-2.6-1.6c1-6 0.4-12-2-16.6z" fill={hair} />
      <path
        d="M40 59c0-8 8-12.6 20-12.6S80 51 80 59c-3-3-7-3.6-10-1.6-3-3-7-3-10-1-3-2-7-2-10 1-4-2-7-1.4-10 1.6z"
        fill={hair}
      />
      <Shine d="M45 53a9 9 0 0 1 8-3.6M66 49.6a9 9 0 0 1 8 3.4" />
      <path d="M37 57c0-15 10-24 23-24s23 9 23 24c-6-6-14-9-23-9s-17 3-23 9z" fill={CORAL} />
      <path
        d="M38.4 55.6c6-5 14-7.6 21.6-7.6s15.6 2.6 21.6 7.6"
        stroke={CORAL_DARK}
        strokeWidth="1.4"
        fill="none"
      />
      {[
        [48, 40],
        [56, 37],
        [64, 37],
        [72, 40],
        [43.6, 47],
        [52, 43.4],
        [60, 42.6],
        [68, 43.4],
        [76.4, 47],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.1" fill={CREAM_LIGHT} />
      ))}
      <path d="M60 35.6c-3-7-11-9-13-5s5 7 13 5zM60 35.6c3-7 11-9 13-5s-5 7-13 5z" fill={CORAL} />
      <path
        d="M60 35.6c-4-2-8-3.4-10.4-2.6M60 35.6c4-2 8-3.4 10.4-2.6"
        stroke={CORAL_DARK}
        strokeWidth="0.9"
        fill="none"
      />
      <circle cx="60" cy="35.6" r="2.8" fill={CORAL_DARK} />
      <Shine d="M44 43a20 20 0 0 1 11-6.4" opacity={0.5} />
      <path
        d="M46 63.4q4-3 9-1M65 62.4q5-2 9 1"
        stroke={hairShade}
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="51" cy="69.8" rx="2" ry="2.5" fill={BROWN} />
      <ellipse cx="69" cy="69.8" rx="2" ry="2.5" fill={BROWN} />
      <circle cx="51.7" cy="69" r="0.7" fill="white" />
      <circle cx="69.7" cy="69" r="0.7" fill="white" />
      <path
        d="M47.6 68.4q3.4-2.8 6.8-0.4l0 0M72.4 68.4q-3.4-2.8-6.8-0.4M47.6 68.4l-1.6-1.2M72.4 68.4l1.6-1.2"
        stroke={BROWN}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <Cheeks />
      <Nose color={deep} />
      <path d="M52 81.2q8 10.4 16 0-8 1.8-16 0z" fill="#c25b4a" />
      <path d="M53.6 82q6.4 6.6 12.8 0-6.4 1.3-12.8 0z" fill={MOUTH} />
      <path d="M54.4 82.2q5.6 1 11.2 0l-0.8 1.7q-4.8 0.8-9.6 0z" fill="white" />
      <path
        d="M50.6 80.6q0.9 0.5 1.4 1M69.4 80.6q-0.9 0.5-1.4 1"
        stroke={deep}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <circle cx="70.4" cy="78.6" r="0.6" fill={BROWN} />
      <Shine d="M47 59q-3 6-2.4 13" width={1.4} opacity={0.35} />
    </PortraitFrame>
  );
}

/**
 * Gus "Wrench" Malone, plumber: a teal work cap over neat brown hair, a warm mustache and kind
 * grin, a chambray shirt under teal bib overalls, and a pipe wrench tucked under one strap.
 */
export function GusMalonePortrait({ showBanner = true, ...svg }: CrewPortraitProps) {
  const skin = "#e9b893";
  const shade = "#d69f78";
  const deep = "#b77e5a";
  const hair = "#6e4c34";
  const hairShade = "#553826";
  const chambray = mix(AQUA, WATER_SOFT, 0.5);
  const chambrayLight = mix(AQUA, CREAM_LIGHT, 0.45);
  const denim = WATER;
  const denimDark = mix(WATER, PA_DARK, 0.55);
  const cap = mix(WATER, PA_DARK, 0.45);
  const capDark = mix(WATER, PA_DARK, 0.85);
  const steel = mix(GRAY, CHROME, 0.45);
  const steelDark = mix(GRAY, BROWN_SOFT, 0.3);
  return (
    <PortraitFrame member={crewMember("gus")} showBanner={showBanner} svg={svg}>
      <g fill={WATER_SOFT} stroke={WATER_SOFT} opacity="0.75">
        <ellipse cx="88" cy="40" rx="2.6" ry="2" transform="rotate(-20 88 40)" stroke="none" />
        <path d="M90.4 39.4V29.6l4.4 2" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        <ellipse cx="98" cy="52" rx="2.2" ry="1.7" transform="rotate(-20 98 52)" stroke="none" />
        <path d="M100 51.4v-8" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      </g>
      <Body fill={chambray} shade={WATER_SOFT} />
      <path d={NECK} fill={shade} />
      <path d="M52 97q8 7 16 0v3q-8 7-16 0z" fill={CREAM_LIGHT} />
      {["M50.6 95.4l9.4 10.4-11 1.4-4.6-9.2z", "M69.4 95.4l-9.4 10.4 11 1.4 4.6-9.2z"].map((d) => (
        <path key={d} d={d} fill={chambrayLight} stroke={WATER_SOFT} strokeWidth="0.8" />
      ))}
      <path d="M42 140v-30c0-2 1-3 3-3h30c2 0 3 1 3 3v30z" fill={denim} />
      <path d="M72 107h3c2 0 3 1 3 3v30h-6z" fill={denimDark} opacity="0.4" />
      <path d="M51 111h18v8c0 2-1 3-3 3H54c-2 0-3-1-3-3z" fill={denimDark} opacity="0.55" />
      <path
        d="M52.4 112.4h15.2"
        stroke={CREAM_LIGHT}
        strokeWidth="0.6"
        strokeDasharray="1.2 1"
        opacity="0.6"
      />
      <path d="M55 111v-6.4l1.2-1.6 1.2 1.6v6.4z" fill={GOLD} />
      <g transform="translate(87 96) rotate(26)">
        <rect x="-2.8" y="-2" width="5.6" height="40" rx="2.4" fill={steel} />
        <rect x="0.6" y="-2" width="2.2" height="40" fill={steelDark} opacity="0.45" />
        <rect x="-2.2" y="-18" width="4.4" height="16" fill={steelDark} />
        <path d="M-3 -21.4h12.6l-0.6 5.4H-3z" fill={steelDark} />
        <path d="M-3 -5.4h12l0.6 5H-3z" fill={steel} />
        <path
          d="M2.6 -16l1 1 1-1 1 1 1-1 1 1M2.6 -5.4l1-1 1 1 1-1 1 1 1-1"
          stroke={steelDark}
          strokeWidth="0.7"
          fill="none"
        />
        <rect x="-4.4" y="-12.6" width="8.8" height="5.8" rx="1.6" fill={BRASS} />
        <path d="M-2.6 -10v4.8M-0.4 -10v4.8M1.8 -10v4.8" stroke={BRASS_LIGHT} strokeWidth="0.6" />
        <Shine d="M-1.2 4v28" width={1} opacity={0.6} />
      </g>
      {["M43.4 108.6l-8.4-12.8 4.6-2 8.2 13.4z", "M76.6 108.6l8.4-12.8-4.6-2-8.2 13.4z"].map(
        (d) => (
          <path key={d} d={d} fill={denim} />
        ),
      )}
      {[45.4, 74.6].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="109" r="2.2" fill={BRASS} />
          <circle cx={cx - 0.6} cy="108.4" r="0.7" fill={BRASS_LIGHT} />
        </g>
      ))}
      <Head skin={skin} shade={shade} rx={20} ry={21.5} />
      <path d="M40 58c-2 5-2 11 0 16 1-3 2-5 3-6-1-3-1-7 0-10z" fill={hair} />
      <path d="M80 58c2 5 2 11 0 16-1-3-2-5-3-6 1-3 1-7 0-10z" fill={hair} />
      <path d="M38 57c-2-14 8-23 22-23s24 9 22 23z" fill={cap} />
      <path d="M70 36c8 4 12 11 12 21h-6c0-9-2-15-6-21z" fill={capDark} opacity="0.45" />
      <path d="M60 35v20" stroke={capDark} strokeWidth="0.8" opacity="0.5" />
      <circle cx="60" cy="35" r="1.6" fill={capDark} />
      <path d="M38 54.4h44v3.4H38z" fill={capDark} />
      <path d="M37 58c6-3 40-3 46 0-1 4-5 6-23 6s-22-2-23-6z" fill={capDark} />
      <Shine d="M42 59.4c8-1.6 28-1.6 36 0" opacity={0.35} />
      <Shine d="M44 44a16 16 0 0 1 10-7" opacity={0.45} />
      <circle cx="50.6" cy="46" r="4" fill={CREAM_LIGHT} />
      <path
        d="M50.6 43c-1.6 2.4-2.4 3.6-2.4 4.6a2.4 2.4 0 0 0 4.8 0c0-1-0.8-2.2-2.4-4.6z"
        fill={WATER}
      />
      <path
        d="M46 66.8q4-2.4 9-0.6M65 66.2q5-1.8 9 0.6"
        stroke={hair}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M48 71.8q3-3 6 0M66 71.8q3-3 6 0"
        stroke={BROWN}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M45.6 71.4l-1.4 0.6M74.4 71.4l1.4 0.6"
        stroke={deep}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <Cheeks y={78.4} opacity={0.5} />
      <Nose color={deep} big />
      <path d="M53.4 84q6.6 6 13.2 0-6.6 1.6-13.2 0z" fill={MOUTH} />
      <path d="M54.6 84.4q5.4 0.9 10.8 0l-0.7 1.3q-4.7 0.7-9.4 0z" fill="white" />
      <path
        d="M50.4 81.6c2.4-3 6.4-3.6 9.6-1.6 3.2-2 7.2-1.4 9.6 1.6 0.6 2-1.4 3-3.6 2.2-2-0.8-4-1-6-1s-4 0.2-6 1c-2.2 0.8-4.2-0.2-3.6-2.2z"
        fill={hair}
      />
      <path d="M60 80v3" stroke={hairShade} strokeWidth="0.7" opacity="0.6" />
      <Shine d="M53 81a4 4 0 0 1 4-0.8" width={0.9} opacity={0.4} />
      <path
        d="M59 89.6q1 0.6 2 0"
        stroke={deep}
        strokeWidth="0.8"
        strokeLinecap="round"
        fill="none"
      />
    </PortraitFrame>
  );
}

/**
 * Wally "Mic" Peterson, sound man: a slicked-back pompadour with a loose front curl, an easy
 * confident grin, a striped knit polo with a contrast collar, studio headphones resting around
 * his neck, and a chrome Shure-style mic on a stand.
 */
export function WallyPetersonPortrait({ showBanner = true, ...svg }: CrewPortraitProps) {
  const skin = "#f0c4a0";
  const shade = "#dfad88";
  const deep = "#c48d68";
  const hair = "#3b2b22";
  const hairShade = "#2a1f19";
  const polo = PA;
  const poloLight = mix(PA, CREAM_LIGHT, 0.55);
  return (
    <PortraitFrame member={crewMember("wally")} showBanner={showBanner} svg={svg}>
      <g transform="translate(95 76) rotate(10)">
        <path d="M0 16v40" stroke={GRAY} strokeWidth="2.2" />
        <path
          d="M-6.6 2c-1 9 2 13.6 6.6 13.6S7.6 11 6.6 2"
          stroke={GRAY}
          strokeWidth="1.4"
          fill="none"
        />
        <rect x="-7" y="-12" width="14" height="22" rx="7" fill={CHROME} />
        <path d="M2.6 -11.4a7 7 0 0 1 4.4 6.4v8a7 7 0 0 1-4.4 6.4z" fill={GRAY_LIGHT} />
        <path
          d={Array.from({ length: 7 }, (_, i) => `M-6.4 ${-7.2 + i * 2.4}h12.8`).join("")}
          stroke={GRAY}
          strokeWidth="0.6"
          opacity="0.7"
        />
        <rect x="-1.2" y="-12" width="2.4" height="22" fill={GRAY_LIGHT} />
        <rect x="-4.4" y="9.4" width="8.8" height="2.8" rx="1.2" fill={BRASS} />
        <Shine d="M-4.4 -7v11" width={1.2} opacity={0.7} />
      </g>
      <path d="M37 74c-4-16 2-30 21-32 17-1 26 12 25 32z" fill={hairShade} />
      <Body fill={polo} shade={PA_DARK} />
      {[113, 118].map((y) => (
        <rect key={y} x="19" y={y} width="82" height="2.4" fill={PA_DARK} opacity="0.75" />
      ))}
      <path
        d="M41.6 101c2-8 9-12.4 18.4-12.4s16.4 4.4 18.4 12.4"
        stroke={TIRE}
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path d={NECK} fill={shade} />
      <path d="M52 97l8 13 8-13z" fill={shade} />
      <path d="M57.6 109h4.8v13h-4.8z" fill={poloLight} />
      {[112, 117.6].map((y) => (
        <circle key={y} cx="60" cy={y} r="1" fill={CREAM_LIGHT} />
      ))}
      {["M49.6 95.6l10.4 13.4-13.4 1.2-4.8-10.6z", "M70.4 95.6l-10.4 13.4 13.4 1.2 4.8-10.6z"].map(
        (d) => (
          <g key={d}>
            <path d={d} fill={poloLight} />
            <path d={d} fill="none" stroke={PA_DARK} strokeWidth="1" strokeLinejoin="round" />
          </g>
        ),
      )}
      {[
        [40.4, 104, -24],
        [79.6, 104, 24],
      ].map(([cx, cy, r]) => (
        <g key={cx} transform={`translate(${cx} ${cy}) rotate(${r})`}>
          <ellipse cx="0" cy="0" rx="5.8" ry="7" fill={BROWN_SOFT} />
          <ellipse cx={r < 0 ? -2.2 : 2.2} cy="0" rx="4.8" ry="6.6" fill={TIRE} />
          <ellipse
            cx={r < 0 ? -2.2 : 2.2}
            cy="0"
            rx="4.8"
            ry="6.6"
            fill="none"
            stroke={BRASS}
            strokeWidth="1"
          />
          <circle cx={r < 0 ? -2.2 : 2.2} cy="0" r="1.4" fill={CHROME} />
          <Shine d={r < 0 ? "M-5 -3.6v4" : "M0.4 -3.6v4"} width={1} opacity={0.45} />
        </g>
      ))}
      <path
        d="M83 110c4 3 0 6 3.6 9s0 6 3.6 9"
        stroke={TIRE}
        strokeWidth="1"
        fill="none"
        strokeLinecap="round"
      />
      <Head skin={skin} shade={shade} rx={18.6} />
      <path d="M41.4 76q4 10 12 14" stroke={shade} strokeWidth="1" fill="none" opacity="0.6" />
      <path d="M39.6 64h3.2v10h-2.4zM77.2 64h3.2l-0.8 10h-2.4z" fill={hair} />
      <path
        d="M39.6 68C37.6 57 38.4 46 46 40c7-6 20-7.6 29-3 6 3 8 9 6.4 15l-0.8 12c-1-6-4-10-8.6-12-6-2.4-14-2-20 1-5 2.6-8.4 7-10.6 15z"
        fill={hair}
      />
      <path
        d="M45 45c4-6 12-9.4 21-9 5 0.2 9 1.6 11.6 4.4-6-1.4-13-1-18 1.4-5 2.4-9 3.4-14.6 3.2z"
        fill={hairShade}
        opacity="0.6"
      />
      <path
        d="M42.6 50c-2-9 3-16.6 13.4-18.4 9-1.6 16 1.4 18.4 6.4-6-1.8-12-1.2-17 1-6 2.6-10.4 6-14.8 11z"
        fill={hair}
      />
      <Shine
        d="M46 49c4-7 12-11 22-10M48.6 54c5-5 12-7 20-6M71 41.4c4.6 1 8 4 9 8.6"
        opacity={0.42}
      />
      <path d="M61 51.8c-3.4 1.4-4.8 4-4.2 6.8 0.8-2 2.2-3.4 4.6-4.2z" fill={hair} />
      <path
        d="M45.6 63q4.4-3.2 9.4-1.2M65.4 63.6q4.6-1.4 9 0.6"
        stroke={hair}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="50.6" cy="69.8" rx="1.9" ry="2.2" fill={BROWN} />
      <ellipse cx="69.4" cy="69.8" rx="1.9" ry="2.2" fill={BROWN} />
      <circle cx="51.2" cy="69.2" r="0.6" fill="white" />
      <circle cx="70" cy="69.2" r="0.6" fill="white" />
      <path
        d="M47.2 68.6q3.4-2 6.8 0M66 68.6q3.4-2 6.8 0"
        stroke={BROWN}
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
      <Cheeks opacity={0.3} />
      <Nose color={deep} />
      <path d="M52.6 81.6q8 5.8 15.6-1.6-7.6 2.8-15.6 1.6z" fill={MOUTH} />
      <path d="M54 82.2q6.6 1.3 12.8-1.1l-0.9 1.5q-5.6 1.6-11 0.6z" fill="white" />
      <path
        d="M68.2 79.4q1.6 0.2 2 1.6M51.6 81q-0.6 0.4-0.8 1"
        stroke={deep}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M60 89.2v1.6" stroke={deep} strokeWidth="0.8" strokeLinecap="round" />
    </PortraitFrame>
  );
}

const NAVY = "#34405a";
const NAVY_DARK = "#262f44";
const NAVY_LIGHT = "#465473";

function MalteseCross({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 90, 180, 270].map((r) => (
        <path key={r} d="M-3 -7.4h6l-2 5.6h-2z" fill={BRASS} transform={`rotate(${r})`} />
      ))}
      <circle r="2.6" fill={BRASS} />
      <circle r="1.7" fill={BRICK} />
      <Shine d="M-2.4 -6.4h2.4" width={0.8} opacity={0.6} />
    </g>
  );
}

/**
 * Chief Hank Burrows, fire marshal: salt-and-pepper temples under a navy peaked chief's cap
 * with a brass Maltese cross, a steady wink, and a navy uniform with brick-red piping, brass
 * buttons and a polished chief's shield.
 */
export function HankBurrowsPortrait({ showBanner = true, ...svg }: CrewPortraitProps) {
  const skin = "#ecbe98";
  const shade = "#d9a67e";
  const deep = "#bb8660";
  const hairDark = "#5a4a3f";
  const hairGray = "#b8b1a6";
  const brows = "#857869";
  return (
    <PortraitFrame member={crewMember("hank")} showBanner={showBanner} svg={svg}>
      <Body fill={NAVY} shade={NAVY_DARK} />
      <path d={NECK} fill={shade} />
      <path d="M48 98l12 24 12-24z" fill={CREAM_LIGHT} />
      <path d="M58 104.6h4l1.6 3-1.6 15h-4l-1.6-15z" fill={BRICK_DARK} />
      <path d="M57.4 101.4h5.2l-0.8 3.4h-3.6z" fill={BRICK} />
      {["M50.6 97.6l7.2 5.2-4.6 3z", "M69.4 97.6l-7.2 5.2 4.6 3z"].map((d) => (
        <path key={d} d={d} fill={CREAM_LIGHT} stroke={CREAM_SHADE} strokeWidth="0.7" />
      ))}
      {[
        "M47 97.6L57.6 122l-6-5.6-7.8-9.6 4-3.2-4.6-3.6z",
        "M73 97.6L62.4 122l6-5.6 7.8-9.6-4-3.2 4.6-3.6z",
      ].map((d) => (
        <g key={d}>
          <path d={d} fill={NAVY_LIGHT} />
          <path d={d} fill="none" stroke={BRICK} strokeWidth="0.9" strokeLinejoin="round" />
        </g>
      ))}
      <circle cx="47.6" cy="101.4" r="1.1" fill={BRASS} />
      <circle cx="72.4" cy="101.4" r="1.1" fill={BRASS} />
      {[
        [50, 114],
        [70, 114],
        [51, 121.4],
        [69, 121.4],
      ].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="1.9" fill={BRASS} />
          <circle cx={cx - 0.6} cy={cy - 0.6} r="0.6" fill={BRASS_LIGHT} />
        </g>
      ))}
      <g transform="translate(81 106)">
        <path d="M0 -7l6 2c0 6-2 10-6 12.4-4-2.4-6-6.4-6-12.4z" fill={BRASS} />
        <path d="M0 -4.6l3.8 1.3c0 4-1.4 6.8-3.8 8.4-2.4-1.6-3.8-4.4-3.8-8.4z" fill={BRASS_LIGHT} />
        <MalteseCross x={0} y={0.2} scale={0.42} />
        <Shine d="M-4.4 -4.2l2.6-0.9" width={0.9} opacity={0.7} />
      </g>
      <Head skin={skin} shade={shade} rx={19.4} />
      <path d="M40.4 58c-2 5-2 11 0 15 1-2 2-4 3-5-1-3-1-7 0-10z" fill={hairGray} />
      <path d="M79.6 58c2 5 2 11 0 15-1-2-2-4-3-5 1-3 1-7 0-10z" fill={hairGray} />
      <path
        d="M41.6 59.6c-0.6 3-0.6 6 0 9M78.4 59.6c0.6 3 0.6 6 0 9"
        stroke={hairDark}
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M33 46c0-7 12-12 27-12s27 5 27 12c0 2.6-1.6 4.8-4 6.4H37c-2.4-1.6-4-3.8-4-6.4z"
        fill={NAVY}
      />
      <path
        d="M78 38c6 2 9 5 9 8 0 2.6-1.6 4.8-4 6.4h-6c3-4 4-9 1-14.4z"
        fill={NAVY_DARK}
        opacity="0.5"
      />
      <Shine d="M40 40c6-3 13-4 20-4" opacity={0.4} />
      <path d="M38 52h44v5.4H38z" fill={NAVY_DARK} />
      <path d="M39 54.8h42" stroke={BRASS} strokeWidth="1.3" />
      <circle cx="39.4" cy="54.8" r="1.4" fill={BRASS_LIGHT} />
      <circle cx="80.6" cy="54.8" r="1.4" fill={BRASS_LIGHT} />
      <path d="M37 57h46l-0.4 1.6c-4 4.6-12 6.6-22.6 6.6s-18.6-2-22.6-6.6z" fill={TIRE} />
      <Shine d="M44 61c6 1.4 26 1.4 32 0" opacity={0.45} />
      <MalteseCross x={60} y={44.6} scale={0.9} />
      <path
        d="M46 67q4.4-2 9-0.4M65.4 67.4q4.6-0.6 9 1.4"
        stroke={brows}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="50.6" cy="71" rx="1.9" ry="2.3" fill={BROWN} />
      <circle cx="51.2" cy="70.3" r="0.6" fill="white" />
      <path
        d="M66.2 71.6q3.2-2.6 6.4 0M72.6 71.6l1.4-0.8"
        stroke={BROWN}
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M45 70.4l-1.6-0.4M45 72.4l-1.6 0.6M75.4 71.4l1.6-0.2M75.4 73.2l1.4 0.8"
        stroke={deep}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        d="M51 78.4q-1.6 3.4 0 6.6M69 78.4q1.6 3.4 0 6.6"
        stroke={deep}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      <Cheeks y={79.6} opacity={0.4} />
      <Nose color={deep} big />
      <path
        d="M52.6 82.4q7.4 5 14.8-0.6"
        stroke="#9b4a3a"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M56 85.6q4 1.2 8 0"
        stroke={deep}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
    </PortraitFrame>
  );
}

const PORTRAITS: Record<CrewId, ComponentType<CrewPortraitProps>> = {
  betty: BettyDoylePortrait,
  gus: GusMalonePortrait,
  wally: WallyPetersonPortrait,
  hank: HankBurrowsPortrait,
};

/** Any crew member's portrait, looked up by crew id or by trade. */
export function CrewPortrait({ crew, ...props }: { crew: CrewId | CrewTrade } & CrewPortraitProps) {
  const Portrait = PORTRAITS[crewMember(crew).id];
  return <Portrait {...props} />;
}
