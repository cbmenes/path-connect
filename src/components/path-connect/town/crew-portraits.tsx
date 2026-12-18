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
  CREAM_EDGE,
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
 * Betty "Sparky" Doyle, electrician, in a three-quarter pose looking back at the viewer: a high
 * auburn ponytail tied at the back of the crown with a crimson ribbon, soft swept bangs, a navy
 * denim work shirt with an open collar, gold topstitching, a screwdriver in the pocket and a brass
 * lightning-bolt collar pin, and a warm Edison bulb glowing in her hand.
 */
export function BettyDoylePortrait({ showBanner = true, ...svg }: CrewPortraitProps) {
  const glow = svgId(useId());
  const faceClip = svgId(useId());
  const skin = "#f2c9a6";
  const shade = "#e3b08c";
  const deep = "#c98f6c";
  const hair = "#a4603a";
  const hairShade = "#7f4728";
  const denim = "#2f4a70";
  const denimDark = "#1f3150";
  const denimLight = "#4a6790";
  const ribbon = "#c2252f";
  const ribbonDark = "#8c1a22";
  return (
    <PortraitFrame member={crewMember("betty")} showBanner={showBanner} svg={svg}>
      <defs>
        <radialGradient id={glow}>
          <stop offset="0" stopColor={GLOW} stopOpacity="0.95" />
          <stop offset="0.5" stopColor={GLOW_DEEP} stopOpacity="0.45" />
          <stop offset="1" stopColor={GLOW_DEEP} stopOpacity="0" />
        </radialGradient>
        <clipPath id={faceClip}>
          <ellipse cx="62" cy="70" rx="19" ry="22" />
        </clipPath>
      </defs>
      <path d="M64 64c6-2.4 12.4-1.6 16.6 2l1.6 39c-5.4 1.6-11.4 1.6-18.2 0z" fill={hair} />
      <ellipse cx="76" cy="58" rx="9" ry="16" fill={hair} />
      <path
        d="M68 40c9-4 18-1 21 7 3 8 1.6 16-0.4 24-2 8-1.6 15 1.4 21 2 4 2.6 9.4 1 13.6-1.2 3.2-4 4.6-7 4-3.6-1.4-5-5.6-5-10-1.6-8-1-17 0.6-27 1.4-7 1-13-2.4-17.6-2.2-3-5.4-5-9.2-5.6z"
        fill={hair}
      />
      <path
        d="M83 46c3 6 3.4 13 1.6 20.6-1.6 7-1.8 14 0 20 1.4 3.4 1.6 7 0.8 10.4M78 45c2.4 4.6 2.8 10 1.6 15.4"
        stroke={hairShade}
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <Shine d="M86.6 52c1 4 1 8 0.2 12" width={1} opacity={0.35} />
      <path d="M24 140v-12c1.4-16 11-25.6 25-29h20c18 2 32 12.4 34 30v11z" fill={denim} />
      <path
        d="M103 140v-11c-2-14-10-22.6-20-26.6 8 6 12 14.6 12 26.6v11z"
        fill={denimDark}
        opacity="0.45"
      />
      <Shine d="M29 121c2-7 7-13 14-16" width={1.6} opacity={0.3} />
      <path d={NECK} fill={shade} />
      <path d="M49 97h17l-10 14z" fill={shade} />
      <path d="M56 111v14" stroke={denimDark} strokeWidth="1.2" />
      <path
        d="M58.2 112v13"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeDasharray="1.2 1"
        opacity="0.8"
      />
      {[115, 121].map((y) => (
        <circle key={y} cx="57" cy={y} r="1.1" fill={CREAM_LIGHT} />
      ))}
      {["M49 95.6l7 15.4-10.4-1.6-4-10z", "M68 95.6l-12 15.4 14.6-1.6 6-11z"].map((d) => (
        <path key={d} d={d} fill={denimLight} stroke={denimDark} strokeWidth="0.8" />
      ))}
      <path
        d="M44.2 99.6l3 7.4 7.4 1M73.8 99.4l-4.2 7.8-10.4 1"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeDasharray="1.2 1"
        fill="none"
        opacity="0.8"
      />
      <path d="M74.6 112.6v-8.4l1.4-1.4 1.4 1.4v8.4z" fill={BRICK} />
      <path d="M76 102.8v-3.2" stroke={GRAY} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M69 112h14v9c0 1.6-1 2.6-2.6 2.6h-8.8c-1.6 0-2.6-1-2.6-2.6z" fill={denimLight} />
      <path d="M69 112h14v3.4l-7 1.6-7-1.6z" fill={denimDark} />
      <path
        d="M70.4 117.4v3.6c0 0.8 0.6 1.4 1.4 1.4h8.4c0.8 0 1.4-0.6 1.4-1.4v-3.6"
        stroke={GOLD}
        strokeWidth="0.5"
        strokeDasharray="1.2 1"
        fill="none"
        opacity="0.8"
      />
      <circle cx="70.4" cy="102.6" r="3" fill={BRASS} />
      <circle cx="70.4" cy="102.6" r="3" fill="none" stroke={GOLD_DARK} strokeWidth="0.6" />
      <path d="M71 100.4l-1.8 2.6h1.4l-0.8 2.2 2.4-3h-1.5l1-1.8z" fill={CREAM_LIGHT} />
      <circle cx="29" cy="99" r="17" fill={`url(#${glow})`} />
      <path
        d="M29 92.4a6 6 0 0 0-3.4 10.8c0.8 0.6 1.2 1.4 1.2 2.4h4.4c0-1 0.4-1.8 1.2-2.4A6 6 0 0 0 29 92.4z"
        fill={GLOW_SOFT}
      />
      <path
        d="M27 104.4c0-2.6-1-4-1-6.4M31 104.4c0-2.6 1-4 1-6.4M26 98q3-2 6 0"
        stroke={GLOW_DEEP}
        strokeWidth="0.8"
        fill="none"
      />
      <Shine d="M26 96a3.6 3.6 0 0 1 2.4-1.8" width={1.1} opacity={0.9} />
      <rect x="26.6" y="105.4" width="4.8" height="4.4" rx="1" fill={BRASS} />
      <path d="M26.6 107h4.8M26.6 108.4h4.8" stroke={BRASS_LIGHT} strokeWidth="0.6" />
      <ellipse cx="29" cy="113" rx="5.4" ry="4.2" fill={skin} />
      <path
        d="M25.6 111.4h6.8M25.6 114h6.8"
        stroke={shade}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path d="M25 116h8v4.4h-8z" fill={skin} />
      <rect x="23.4" y="119.4" width="11.2" height="5" rx="1.4" fill={denimLight} />
      <path d="M23.8 121.8h10.4" stroke={denimDark} strokeWidth="0.7" />
      <ellipse cx="79" cy="72" rx="3.2" ry="5" fill={shade} />
      <ellipse cx="47" cy="55" rx="8" ry="10" fill={hair} />
      <ellipse cx="60" cy="70" rx="19" ry="22" fill={skin} />
      <path d={FACE_SHADE} fill={shade} opacity="0.5" />
      <circle cx="79" cy="78.4" r="1.8" fill={CREAM_LIGHT} />
      <path
        d="M40 64c-2.4-15 5-27 20-27.6 14-0.4 22 9.6 21 24-3-5.4-8.6-9-15-9.4-6-0.4-11 1.6-14 4.4-1.6-2.8-4.6-3.4-7-1.6-2.6 2-4.2 5.6-5 10.2z"
        fill={hair}
      />
      <path
        d="M49 50c5-5.4 13-7.4 20-5.4 6 1.8 10 6.4 11.4 12.4-3.4-3.4-7.6-5-12-5-5.6 0-10.4 1.8-14 4.6-2-1.6-4-3.6-5.4-6.6z"
        fill={hair}
      />
      <path
        d="M54.4 56.6c3.6-2.8 8.4-4.6 14-4.6 4.4 0 8.6 1.6 12 5"
        stroke={hairShade}
        strokeWidth="1.1"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M41.6 60c1-6 3.6-10.4 7.4-13M78.6 58.6c-1-5.6-3.4-9.6-6.6-12.2"
        stroke={hairShade}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
      <path d="M50 38.4q-1.6 4.6-1.4 10.6" stroke={hairShade} strokeWidth="1.1" fill="none" />
      <Shine d="M54 41.4a14 14 0 0 1 14-1.6M44 50a10 10 0 0 1 3.6-5.6M56 48.4a12 12 0 0 1 12-1.6" />
      <g transform="translate(77.6 41.4) rotate(38)">
        <path d="M0 0l2.6 10.4 2.6-1.4zM0 0l-1.4 10.8 2.6 0.4z" fill={ribbonDark} />
        <path d="M0 0l-8-5.2c-1.4-0.6-2.4 0.2-2.4 1.6v7.2c0 1.4 1 2.2 2.4 1.6z" fill={ribbon} />
        <path d="M0 0l8-5.2c1.4-0.6 2.4 0.2 2.4 1.6v7.2c0 1.4-1 2.2-2.4 1.6z" fill={ribbon} />
        <path d="M-2 0l-6-3M2 0l6-3" stroke={ribbonDark} strokeWidth="0.7" opacity="0.7" />
        <rect x="-2.2" y="-2.4" width="4.4" height="4.8" rx="1.4" fill={ribbonDark} />
        <Shine d="M-8.4 -3.2v3.6M5.4 -3l2.4-1.4" width={0.9} opacity={0.55} />
      </g>
      <g transform="translate(-2 0)">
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
          d="M47.6 68.4q3.4-2.8 6.8-0.4M72.4 68.4q-3.4-2.8-6.8-0.4M47.6 68.4l-1.6-1.2M72.4 68.4l1.6-1.2"
          stroke={BROWN}
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
        />
        <g clipPath={`url(#${faceClip})`}>
          <Cheeks />
        </g>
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
      </g>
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
 * Wally "Mic" Peterson, sound man: a side-parted, slicked-back pompadour with short tapered
 * sides, a clean-shaven square jaw, an easy confident grin, a charcoal knit polo with a cream
 * contrast collar and placket, and a chrome Shure-style broadcast mic on a stand beside him.
 */
export function WallyPetersonPortrait({ showBanner = true, ...svg }: CrewPortraitProps) {
  const skin = "#f0c4a0";
  const shade = "#dfad88";
  const deep = "#c48d68";
  const hair = "#3b2b22";
  const hairShade = "#2a1f19";
  const taper = mix(hair, skin, 0.35);
  const polo = "#41474a";
  const poloDark = "#2d3234";
  const collar = mix(CREAM_LIGHT, CREAM_SHADE, 0.3);
  return (
    <PortraitFrame member={crewMember("wally")} showBanner={showBanner} svg={svg}>
      <g transform="translate(93 80) rotate(10) scale(1.12)">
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
      <Body fill={polo} shade={poloDark} />
      <path d="M50 86h20v14c-5 4.4-15 4.4-20 0z" fill={shade} />
      <path d="M52 97l8 13 8-13z" fill={shade} />
      <path d="M57.4 109h5.2v14h-5.2z" fill={collar} />
      <path d="M57.4 109h5.2v14h-5.2z" fill="none" stroke={PA} strokeWidth="0.8" />
      {[112.6, 118].map((y) => (
        <circle key={y} cx="60" cy={y} r="1" fill={PA_DARK} />
      ))}
      {["M49.6 95.6l10.4 13.4-13.4 1.2-4.8-10.6z", "M70.4 95.6l-10.4 13.4 13.4 1.2 4.8-10.6z"].map(
        (d) => (
          <path key={d} d={d} fill={collar} />
        ),
      )}
      <path
        d="M43.6 100.4l3.8 8.2 10.4-0.8M76.4 100.4l-3.8 8.2-10.4-0.8"
        stroke={PA}
        strokeWidth="1"
        strokeLinejoin="round"
        fill="none"
      />
      <ellipse cx="41.4" cy="72" rx="3.2" ry="5" fill={shade} />
      <ellipse cx="78.6" cy="72" rx="3.2" ry="5" fill={shade} />
      <path
        d="M41.4 66c0-12.6 8.2-18 18.6-18s18.6 5.4 18.6 18v8.4c0 5.6-1.8 9.6-5.2 12.8-3.6 3.6-8.2 5.4-13.4 5.4s-9.8-1.8-13.4-5.4c-3.4-3.2-5.2-7.2-5.2-12.8z"
        fill={skin}
      />
      <path d={FACE_SHADE} fill={shade} opacity="0.5" />
      <path
        d="M41.4 64c-1.6-9 0.4-16 5-20 4-3.6 9-5 14-5s10.4 1.4 14 5c4.6 4 6.4 11 4.8 20-1.4-5-4-8.6-8-10.6-4-2-8.6-2.6-13-2.2-5 0.4-9.6 2-12.6 6.4-1.6 2.2-3 4-4.2 6.4z"
        fill={hair}
      />
      <path d="M41.4 57.4c-0.8 3.4-0.8 6.6 0.2 9.6l2.4-1.2c-0.6-2.6-0.6-5.4 0-8z" fill={taper} />
      <path d="M78.6 57.4c0.8 3.4 0.8 6.6-0.2 9.6l-2.4-1.2c0.6-2.6 0.6-5.4 0-8z" fill={taper} />
      <path
        d="M47.4 46.6c3-4.4 9-6.8 16-6.6 7 0.2 12 3.4 14.6 8.6-5-3.4-10.6-4.6-16.4-4-5.4 0.6-9.6 2.4-14.2 2z"
        fill={hairShade}
        opacity="0.5"
      />
      <path d="M47.8 41.6q-1.8 5.4-2.6 12.4" stroke={taper} strokeWidth="0.9" fill="none" />
      <Shine
        d="M51 44.4c4-3 10-4.4 16-3.6M50.6 49.4c5-3 11-4 17-3.2M70.4 44c3 1.2 5.4 3.4 6.6 6.4"
        opacity={0.42}
      />
      <path
        d="M45.2 63.8q4.8-2.8 10-1.4M64.8 62.2q5-2 9.8 0.4"
        stroke={hair}
        strokeWidth="2.4"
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
      <path d="M60 89.4v1.6" stroke={deep} strokeWidth="0.8" strokeLinecap="round" />
    </PortraitFrame>
  );
}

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
 * Chief Hank Burrows, fire marshal: salt-and-pepper temples under a brick-red leather fireman's
 * helmet with a brass front shield, a square jaw, a silver chevron mustache and a steady wink,
 * and a slate-blue canvas turnout coat with brass clasps and a chief's badge, worn open over a
 * cream henley work shirt.
 */
export function HankBurrowsPortrait({ showBanner = true, ...svg }: CrewPortraitProps) {
  const skin = "#ecbe98";
  const shade = "#d9a67e";
  const deep = "#bb8660";
  const hairDark = "#5a4a3f";
  const hairGray = "#b8b1a6";
  const brows = "#a39a8f";
  const stache = "#cdc7bc";
  const stacheShade = "#948c80";
  const canvas = "#58728e";
  const canvasDark = "#3d5169";
  const stitch = "#2b3a4e";
  return (
    <PortraitFrame member={crewMember("hank")} showBanner={showBanner} svg={svg}>
      <Body fill={canvas} shade={canvasDark} />
      <path d="M49.4 86h21.2v14c-5 4.4-16.2 4.4-21.2 0z" fill={shade} />
      <path d="M45 99h30l-15 18z" fill={CREAM_LIGHT} />
      <path d="M51 98.4q9 6.4 18 0" stroke={CREAM_SHADE} strokeWidth="1.8" fill="none" />
      <path d="M58.6 102v9.4h2.8V102" stroke={CREAM_SHADE} strokeWidth="0.8" fill="none" />
      {[104.6, 108.6].map((y) => (
        <circle key={y} cx="60" cy={y} r="0.8" fill={CREAM_EDGE} />
      ))}
      {[
        "M18 140v-12c2-15 13-25 28-28.6l14.6 16.6V140z",
        "M102 140v-12c-2-15-13-25-28-28.6l-14.6 16.6V140z",
      ].map((d) => (
        <path key={d} d={d} fill={canvas} />
      ))}
      <path
        d="M102 140v-12c-2-13-9-21-19-25.6 6 5 9 13 9 25.6v12z"
        fill={canvasDark}
        opacity="0.45"
      />
      <Shine d="M24 122c2-8 8-14 16-17" width={1.6} opacity={0.45} />
      <path
        d="M47.6 101.6l11 12.6v26M72.4 101.6l-11 12.6v26M26 126c3-9 9-15 17-18.6M94 126c-3-9-9-15-17-18.6"
        stroke={stitch}
        strokeWidth="0.7"
        strokeDasharray="1.4 1"
        fill="none"
        opacity="0.8"
      />
      {["M47.4 95.6l6.6 12.2-9.2 1.8-4.6-10.4z", "M72.6 95.6l-6.6 12.2 9.2 1.8 4.6-10.4z"].map(
        (d) => (
          <path key={d} d={d} fill={canvasDark} stroke={stitch} strokeWidth="0.8" />
        ),
      )}
      {[118, 124].map((y) => (
        <g key={y}>
          <rect x="55.6" y={y - 1.5} width="8.8" height="3" rx="1.4" fill={BRASS} />
          <circle cx="57.4" cy={y} r="0.7" fill={BRASS_LIGHT} />
          <circle cx="62.6" cy={y} r="0.7" fill={BRASS_LIGHT} />
        </g>
      ))}
      <path d="M68 117h14l-1 4-6 1.4-6-1.4z" fill={canvasDark} />
      <g transform="translate(75.6 113)">
        <path d="M0 -7l6 2c0 6-2 10-6 12.4-4-2.4-6-6.4-6-12.4z" fill={BRASS} />
        <path d="M0 -4.6l3.8 1.3c0 4-1.4 6.8-3.8 8.4-2.4-1.6-3.8-4.4-3.8-8.4z" fill={BRASS_LIGHT} />
        <MalteseCross x={0} y={0.2} scale={0.42} />
        <Shine d="M-4.4 -4.2l2.6-0.9" width={0.9} opacity={0.7} />
      </g>
      <ellipse cx="40.4" cy="72" rx="3.2" ry="5" fill={shade} />
      <ellipse cx="79.6" cy="72" rx="3.2" ry="5" fill={shade} />
      <path
        d="M40.6 66c0-13 8.6-18 19.4-18s19.4 5 19.4 18v8c0 6-2 10-5.6 13.4-3.6 3.6-8.4 5.4-13.8 5.4s-10.2-1.8-13.8-5.4c-3.6-3.4-5.6-7.4-5.6-13.4z"
        fill={skin}
      />
      <path d={FACE_SHADE} fill={shade} opacity="0.5" />
      <path
        d="M43.6 84.6q4 5.6 10 7.4M76.4 84.6q-4 5.6-10 7.4"
        stroke={shade}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M40.4 58c-2 5-2 11 0 15 1-2 2-4 3-5-1-3-1-7 0-10z" fill={hairGray} />
      <path d="M79.6 58c2 5 2 11 0 15-1-2-2-4-3-5 1-3 1-7 0-10z" fill={hairGray} />
      <path
        d="M41.6 59.6c-0.6 3-0.6 6 0 9M78.4 59.6c0.6 3 0.6 6 0 9"
        stroke={hairDark}
        strokeWidth="1"
        fill="none"
      />
      <path d="M39.6 56c-1.4-14 7.6-25 20.4-25s21.8 11 20.4 25z" fill={BRICK} />
      <path
        d="M70 33.6c7 4 10.6 12 10.4 22.4h-6c0.4-9-1.2-16.6-4.4-22.4z"
        fill={BRICK_DARK}
        opacity="0.5"
      />
      <path
        d="M60 31.6v24M60 31.6q-8 8-11.4 24.4M60 31.6q8 8 11.4 24.4M60 31.6q-14 7-17.6 23.6M60 31.6q14 7 17.6 23.6"
        stroke={BRICK_DARK}
        strokeWidth="0.8"
        fill="none"
        opacity="0.55"
      />
      <Shine d="M45 44a18 18 0 0 1 9-9.6" opacity={0.45} />
      <ellipse cx="60" cy="31" rx="3" ry="2" fill={BRASS} />
      <path
        d="M27 59c3-4.4 17-6.6 33-6.6s30 2.2 33 6.6c-2 4.6-15 7-33 7s-31-2.4-33-7z"
        fill={BRICK_DARK}
      />
      <path
        d="M30 58.6c5-3 17-4.4 30-4.4s25 1.4 30 4.4"
        stroke={BRICK}
        strokeWidth="1.4"
        fill="none"
      />
      <Shine d="M36 61.6c8 2 40 2 48 0" opacity={0.3} />
      <path d="M60 36l9 3.2v9.4c0 5-4 8-9 10.4-5-2.4-9-5.4-9-10.4v-9.4z" fill={BRASS} />
      <path
        d="M60 39l6.2 2.2v7c0 3.6-2.8 5.8-6.2 7.6-3.4-1.8-6.2-4-6.2-7.6v-7z"
        fill={CREAM_LIGHT}
      />
      <MalteseCross x={60} y={47.4} scale={0.62} />
      <Shine d="M53 40.4l3.4-1.2" width={0.9} opacity={0.7} />
      <path
        d="M46 67q4.4-2 9-0.4M65.4 67.4q4.6-0.6 9 1.4"
        stroke={brows}
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M47 67.6q4-1.4 7.6-0.2M66.2 68.2q4-0.2 7.6 1.2"
        stroke={hairDark}
        strokeWidth="0.9"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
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
      <Nose color={deep} big />
      <path d="M53.8 84.2q6.2 4.6 12.4 0-6.2 1.4-12.4 0z" fill="#6a3f2c" />
      <path d="M55 84.6q5 0.9 10 0l-0.7 1.3q-4.3 0.7-8.6 0z" fill="white" />
      <path
        d="M51.4 81c2.6-1.8 5.6-2.4 8.6-1.4 3-1 6-0.4 8.6 1.4 0.4 1.8-0.8 3-2.8 2.8-2-0.2-3.8-0.6-5.8-0.6s-3.8 0.4-5.8 0.6c-2 0.2-3.2-1-2.8-2.8z"
        fill={stache}
      />
      <path
        d="M54 81.4l1 1.4M57 80.8l0.6 1.6M63 80.8l-0.6 1.6M66 81.4l-1 1.4"
        stroke={stacheShade}
        strokeWidth="0.6"
        strokeLinecap="round"
      />
      <path d="M60 90.6v1.2" stroke={deep} strokeWidth="0.8" strokeLinecap="round" />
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
