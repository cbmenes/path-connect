/** The crew's nine ranks, earned one per restored town from Apprentice to Master of Route 66. */

export const CREW_RANKS = [
  "Apprentice",
  "Helper",
  "Journeyman",
  "Senior Journeyman",
  "Foreman",
  "Superintendent",
  "Chief Engineer",
  "Master",
  "Master of Route 66",
] as const;

export type CrewRankName = (typeof CREW_RANKS)[number];
export type CrewRankIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** A rank given by index (`4`) or by name (`"Foreman"`), clamped to 0–8; unknown names are 0. */
export function crewRankIndex(rank: number | CrewRankName): CrewRankIndex {
  if (typeof rank === "string") {
    const i = CREW_RANKS.indexOf(rank);
    return (i < 0 ? 0 : i) as CrewRankIndex;
  }
  if (!Number.isFinite(rank)) return 0;
  return Math.max(0, Math.min(8, Math.round(rank))) as CrewRankIndex;
}
