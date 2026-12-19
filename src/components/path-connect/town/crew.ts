/** The Route 66 repair crew: who they are, what trade they work, and their trade colors. */
import {
  AQUA,
  BRASS,
  BRICK,
  BRICK_DARK,
  CREAM_LIGHT,
  GLOW,
  GLOW_DEEP,
  GOLD,
  mix,
  PA,
  PA_DARK,
  WATER,
  WATER_SOFT,
} from "./palette.ts";

export type CrewId = "betty" | "gus" | "wally" | "hank";
export type CrewTrade = "lighting" | "plumbing" | "pa" | "fire";

export interface CrewMember {
  id: CrewId;
  trade: CrewTrade;
  /** Plain name, e.g. "Betty Doyle". */
  name: string;
  nickname: string;
  /** Name as it reads on the portrait ribbon. */
  displayName: string;
  role: string;
  tradeLabel: string;
  personality: string;
  colors: { main: string; dark: string; light: string; accent: string };
}

export const CREW_MEMBERS: readonly CrewMember[] = [
  {
    id: "betty",
    trade: "lighting",
    name: "Betty Doyle",
    nickname: "Sparky",
    displayName: "Betty \u201cSparky\u201d Doyle",
    role: "Electrician",
    tradeLabel: "Lighting",
    personality: "Bright, quick and cheerful; calls everyone \u201chon.\u201d",
    colors: { main: GOLD, dark: BRASS, light: GLOW, accent: GLOW_DEEP },
  },
  {
    id: "gus",
    trade: "plumbing",
    name: "Gus Malone",
    nickname: "Wrench",
    displayName: "Gus \u201cWrench\u201d Malone",
    role: "Plumber",
    tradeLabel: "Plumbing",
    personality: "Easygoing and big-hearted; always whistling.",
    colors: { main: WATER, dark: mix(WATER, PA_DARK, 0.5), light: AQUA, accent: WATER_SOFT },
  },
  {
    id: "wally",
    trade: "pa",
    name: "Wally Peterson",
    nickname: "Mic",
    displayName: "Wally \u201cMic\u201d Peterson",
    role: "Sound Man",
    tradeLabel: "PA / Intercom",
    personality: "Cool, smooth and a bit of a showman.",
    colors: { main: PA, dark: PA_DARK, light: mix(PA, CREAM_LIGHT, 0.55), accent: BRASS },
  },
  {
    id: "hank",
    trade: "fire",
    name: "Hank Burrows",
    nickname: "Chief",
    displayName: "Chief Hank Burrows",
    role: "Fire Marshal",
    tradeLabel: "Fire Safety",
    personality: "Calm, steady and dependable; takes safety seriously, with a wink.",
    colors: { main: BRICK, dark: BRICK_DARK, light: mix(BRICK, CREAM_LIGHT, 0.65), accent: BRASS },
  },
];

/** Look up a crew member by id (`"betty"`) or by trade (`"lighting"`). */
export function crewMember(key: CrewId | CrewTrade): CrewMember {
  return CREW_MEMBERS.find((m) => m.id === key || m.trade === key)!;
}
