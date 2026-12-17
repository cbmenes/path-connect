import { useId, type SVGProps } from "react";
import { svgId, weathered } from "./palette";

/**
 * Shared contract for the Maple Falls building art. Every building is a `0 0 320 280` SVG: a
 * run-down base with job overlays `overlay-1`…`overlay-8` stacked on top in paint order.
 */
export interface BuildingProps extends Omit<SVGProps<SVGSVGElement>, "children"> {
  /** Jobs finished on this building, 0 (run-down) to 8 (restored). Defaults to restored. */
  completedJobs?: number;
}

export interface BuildingIds {
  jobs: number;
  /** Warm radial glow for lamps and lit windows. */
  glow: string;
  /** Soft blur for neon tubing. */
  neon: string;
  overlay: (job: number) => {
    id: string;
    "data-job": number;
    opacity: number;
    "aria-hidden": boolean;
    style: { transition: string };
  };
  /** Extra pieces of job `job` that paint at a different depth than its overlay group. */
  layer: (job: number) => Fade;
  /** Run-down yard props (weeds, debris, broken bits) that clear away once the last job lands. */
  clutter: () => Fade;
}

interface Fade {
  opacity: number;
  "aria-hidden": boolean;
  style: { transition: string };
}

export function useBuilding(completedJobs: number): BuildingIds {
  const id = svgId(useId());
  const jobs = Math.max(0, Math.min(8, Math.floor(completedJobs)));
  return {
    jobs,
    glow: `${id}-glow`,
    neon: `${id}-neon`,
    overlay: (job) => ({
      id: `overlay-${job}`,
      "data-job": job,
      opacity: job <= jobs ? 1 : 0,
      "aria-hidden": job > jobs,
      style: { transition: "opacity 600ms ease" },
    }),
    layer: (job) => ({
      opacity: job <= jobs ? 1 : 0,
      "aria-hidden": job > jobs,
      style: { transition: "opacity 600ms ease" },
    }),
    clutter: () => ({
      opacity: jobs >= 8 ? 0 : 1,
      "aria-hidden": jobs >= 8,
      style: { transition: "opacity 600ms ease" },
    }),
  };
}

/** Run-down copy of a paint set: every color pulled toward the dusty grays. */
export function wornPaint<T extends Record<string, string>>(fresh: T, amount = 0.86): T {
  return Object.fromEntries(
    Object.entries(fresh).map(([key, hex]) => [key, weathered(hex, amount)]),
  ) as T;
}
