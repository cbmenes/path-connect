/**
 * The systems a level can be wired for. The board, the path search, and the
 * level geometry do not change between them; each level names its own theme.
 */
export type ThemeId = "lights" | "alarm" | "fire" | "plumbing";

export type Conduit = "pipe" | "trace" | "beam";

export interface CircuitTheme {
  id: ThemeId;
  /** Short label on the system switch. */
  label: string;
  /** Full name in the header. */
  title: string;
  kicker: string;
  source: string;
  node: string;
  nodePlural: string;
  rule: string;
  /** Shown while the success current is running. */
  live: string;
  /** Sentence under the level-complete title. */
  complete: string;
  conduit: "pipe";
}

export const THEMES: readonly CircuitTheme[] = [
  {
    id: "lights",
    label: "Lights",
    title: "Lighting",
    kicker: "Lighting",
    source: "House",
    node: "light",
    nodePlural: "lights",
    rule: "Power starts at the house. Turn tiles a quarter turn until the pipes face each other all the way to every light.",
    live: "The lights are coming on.",
    complete: "Every light is on.",
    conduit: "pipe",
  },
  {
    id: "alarm",
    label: "PA",
    title: "Public Announcement",
    kicker: "Public announcement",
    source: "House",
    node: "speaker",
    nodePlural: "speakers",
    rule: "Turn a tile a quarter turn. A speaker comes on only when the pipes face each other all the way from the house.",
    live: "The speakers are coming on.",
    complete: "Every speaker is on the air.",
    conduit: "pipe",
  },
  {
    id: "fire",
    label: "Fire",
    title: "Fire Safety",
    kicker: "Fire safety",
    source: "Fire panel",
    node: "detector",
    nodePlural: "detectors",
    rule: "Turn a tile a quarter turn. A device arms only when the pipes face each other all the way from the fire panel.",
    live: "The detectors are arming.",
    complete: "Every detector is armed.",
    conduit: "pipe",
  },
  {
    id: "plumbing",
    label: "Plumbing",
    title: "Plumbing",
    kicker: "Plumbing",
    source: "Water main",
    node: "fixture",
    nodePlural: "fixtures",
    rule: "Turn a tile a quarter turn. A fixture fills only when the pipes face each other all the way from the water main.",
    live: "The water is running.",
    complete: "Every fixture has water.",
    conduit: "pipe",
  },
];

export const DEFAULT_THEME: ThemeId = "lights";

export function themeById(id: ThemeId): CircuitTheme {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0]!;
}

/**
 * Wording for the two how-to-play cards. Plumbing talks about water, and Fire
 * Safety talks about devices. Lighting and Public Announcement stay on power,
 * which is also the first-time tutorial.
 */
export function lessonCopy(theme: CircuitTheme): {
  title1: string;
  body1: string;
  note1: string;
  title2: string;
  body2: string;
  note2: string;
  /** The turning tip under card one when it reopens from How to play. */
  turnTip: string;
} {
  const flow = theme.id === "plumbing" ? "water" : "power";
  const Flow = flow === "water" ? "Water" : "Power";
  const node = theme.id === "fire" ? "device" : theme.node;
  const nodePlural = theme.id === "fire" ? "devices" : theme.nodePlural;
  const Nodes = nodePlural[0]!.toUpperCase() + nodePlural.slice(1);
  const source = theme.source.toLowerCase();
  return {
    title1: `${Flow} starts at the ${source}`,
    body1: `Connect the pipes so ${flow} reaches every ${node}. It flows only through pipe ends that face each other.`,
    note1: `The ${source} is the only ${flow} source`,
    title2: `Branch out to every ${node}`,
    body2: `${Flow} stops at each ${node}. ${Nodes} don't pass it on, so every ${node} needs its own path back to the ${source}.`,
    note2: `${Nodes} don't pass ${flow} on`,
    turnTip: "Tap a tile to give it a quarter turn. Bolted tiles stay put.",
  };
}

