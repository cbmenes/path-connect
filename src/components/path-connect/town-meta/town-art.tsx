import {
  lazy,
  Suspense,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type LazyExoticComponent,
  type ReactNode,
  type SVGProps,
} from "react";

type Svg = Omit<SVGProps<SVGSVGElement>, "children">;

/** One town's art. Each town ships as its own chunk, loaded the first time the player opens it. */
export interface TownKit {
  Map: ComponentType<{ completedLevels: number } & Svg>;
  /** In slot order, matching the town's buildings. */
  buildings: readonly ComponentType<{ completedJobs: number } & Svg>[];
  WelcomeSign: ComponentType<{ x: number; y: number; scale?: number; wear?: number }>;
  Customer: ComponentType<Svg>;
}

const LOADERS: Record<number, () => Promise<{ default: TownKit }>> = {
  1: () => import("./kits/town-1"),
  2: () => import("./kits/town-2"),
  3: () => import("./kits/town-3"),
  4: () => import("./kits/town-4"),
  5: () => import("./kits/town-5"),
  6: () => import("./kits/town-6"),
  7: () => import("./kits/town-7"),
  8: () => import("./kits/town-8"),
};

const kits = new Map<number, Promise<TownKit>>();

export function loadTownKit(town: number): Promise<TownKit> {
  const n = Math.max(1, Math.min(8, Math.floor(town) || 1));
  let kit = kits.get(n);
  if (!kit) {
    kit = LOADERS[n]!().then((mod) => mod.default);
    kit.catch(() => kits.delete(n));
    kits.set(n, kit);
  }
  return kit;
}

const parts = new Map<string, unknown>();

function cached<P>(key: string, make: () => Promise<ComponentType<P>>): LazyExoticComponent<ComponentType<P>> {
  let part = parts.get(key) as LazyExoticComponent<ComponentType<P>> | undefined;
  if (!part) {
    part = lazy(() => make().then((component) => ({ default: component })));
    parts.set(key, part);
  }
  return part;
}

export const townMap = (town: number) => cached(`map-${town}`, () => loadTownKit(town).then((k) => k.Map));

export const townBuilding = (town: number, slot: number) =>
  cached(`building-${town}-${slot}`, () => loadTownKit(town).then((k) => k.buildings[slot]!));

export const townWelcomeSign = (town: number) =>
  cached(`sign-${town}`, () => loadTownKit(town).then((k) => k.WelcomeSign));

export const townCustomer = (town: number) => cached(`customer-${town}`, () => loadTownKit(town).then((k) => k.Customer));

export const RoadMap = lazy(() => import("../town/Route66RoadMap").then((m) => ({ default: m.Route66RoadMap })));
export const IntroArt = lazy(() => import("../town/Route66IntroArt").then((m) => ({ default: m.Route66IntroArt })));
export const Newspaper = lazy(() =>
  import("../town/TownNewspaperFrontPage").then((m) => ({ default: m.TownNewspaperFrontPage })),
);
export const JobSparkleBurst = lazy(() =>
  import("../town/Route66CelebrationKit").then((m) => ({ default: m.JobSparkleBurst })),
);
export const BuildingCelebrationOverlay = lazy(() =>
  import("../town/Route66CelebrationKit").then((m) => ({ default: m.BuildingCelebrationOverlay })),
);
export const CrewRankBadge = lazy(() =>
  import("../town/Route66CelebrationKit").then((m) => ({ default: m.CrewRankBadge })),
);
export const CrewPortrait = lazy(() => import("../town/crew-portraits").then((m) => ({ default: m.CrewPortrait })));

/** A soft placeholder the size of the art while its chunk loads. */
export function ArtSuspense({ label, ratio, children }: { label: string; ratio?: string; children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <span className="pc-art-loading" style={ratio ? { aspectRatio: ratio } : undefined} role="img" aria-label={label}>
          <span className="pc-art-loading-dot" />
        </span>
      }
    >
      {children}
    </Suspense>
  );
}

/**
 * Wraps SVG fragments that are drawn around an anchor point (the welcome signs are placed by
 * their base) in a standalone `<svg>`, measuring the drawing once so the frame hugs it.
 */
export function FitSvg({ label, pad = 6, children, className }: { label: string; pad?: number; children: ReactNode; className?: string }) {
  const group = useRef<SVGGElement>(null);
  const [box, setBox] = useState("-80 -160 160 170");
  useLayoutEffect(() => {
    const g = group.current;
    if (!g) return;
    const measure = () => {
      try {
        const b = g.getBBox();
        if (b.width > 0 && b.height > 0) {
          setBox(`${b.x - pad} ${b.y - pad} ${b.width + pad * 2} ${b.height + pad * 2}`);
          return true;
        }
      } catch {
        // Not laid out yet.
      }
      return false;
    };
    if (measure()) return;
    const id = requestAnimationFrame(() => measure());
    return () => cancelAnimationFrame(id);
  });
  return (
    <svg viewBox={box} role="img" aria-label={label} className={className}>
      <g ref={group}>{children}</g>
    </svg>
  );
}
