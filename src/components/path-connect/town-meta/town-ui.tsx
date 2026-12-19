import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BellRing,
  CalendarDays,
  Check,
  ChevronDown,
  Droplets,
  Lightbulb,
  ListTree,
  Lock,
  Megaphone,
  MoreHorizontal,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  STORY_TOWNS,
  buildingJobsDone,
  buildingState,
  currentTown,
  focusBuilding,
  jobState,
  nextJobLevel,
  storyBuilding,
  storyJob,
  storyTown,
  townLevelsDone,
  townState,
  workOrder,
  type StoryBuilding,
  type Trade,
} from "@/lib/path-connect/town-progress";
import { ArtSuspense, CrewPortrait, RoadMap, townBuilding, townMap } from "./town-art";

const TRADE_LABEL: Record<Trade, string> = {
  lighting: "Lighting",
  plumbing: "Plumbing",
  pa: "PA / Intercom",
  fire: "Fire safety",
};

export function TradeIcon({ trade }: { trade: Trade }) {
  const Icon = trade === "lighting" ? Lightbulb : trade === "plumbing" ? Droplets : trade === "pa" ? Megaphone : BellRing;
  return (
    <span className="pc-trade" data-trade={trade} aria-hidden="true">
      <Icon />
    </span>
  );
}

export function Route66Shield() {
  return (
    <svg viewBox="0 0 24 26" aria-hidden="true" className="pc-shield">
      <path
        d="M3 2.5h18c.4 3.6 1.4 5.2 2 7.4-1 8-5.8 12.4-11 14.6C6.8 22.3 2 17.9 1 9.9c.6-2.2 1.6-3.8 2-7.4z"
        fill="currentColor"
      />
      <path d="M4.2 4.2h15.6" stroke="var(--pc-town-paper)" strokeWidth="1.2" />
      <text x="12" y="17.4" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--pc-town-paper)">
        66
      </text>
    </svg>
  );
}

/** A modal panel: a bottom sheet on phones, a centered card on larger screens. */
export function Sheet({
  label,
  onClose,
  className,
  children,
}: {
  label: string;
  onClose: () => void;
  className?: string;
  children: ReactNode;
}) {
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div
      className="pc-town-scrim"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className={`pc-town-sheet ${className ?? ""}`} role="dialog" aria-modal="true" aria-label={label}>
        {children}
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * The 8-job building card
 * ------------------------------------------------------------------------------------------ */

export function BuildingCardBody({
  building,
  completed,
  openAll,
  onPlay,
  onClose,
}: {
  building: StoryBuilding;
  completed: number;
  openAll: boolean;
  onPlay: (level: number, replay: boolean) => void;
  onClose?: () => void;
}) {
  const town = storyTown(building.town);
  const state = buildingState(building.number, completed);
  const done = buildingJobsDone(building.number, completed);
  const order = workOrder(building, completed);
  const Art = townBuilding(building.town, building.slot);
  const active = building.jobs.find((job) => jobState(job.level, completed) === "active");
  const titleId = `pc-card-${building.number}`;

  return (
    <article className="pc-card" data-state={state} aria-labelledby={titleId}>
      <header className="pc-card-head">
        <div className="min-w-0">
          <p className="pc-card-eyebrow">
            {town.name} · Building {building.slot + 1} of 5
          </p>
          <h3 id={titleId} className="pc-card-title">
            {building.name}
          </h3>
          <p className="pc-card-count">
            {state === "locked" ? "Not started" : state === "done" ? "Restored · all 8 jobs done" : `${done} of 8 jobs done`}
          </p>
        </div>
        {onClose && (
          <button type="button" className="pc-icon-btn" aria-label="Close building card" autoFocus onClick={onClose}>
            <X />
          </button>
        )}
      </header>

      <div className="pc-card-art">
        <ArtSuspense label={building.name} ratio="320 / 280">
          <Art completedJobs={done} className="pc-card-art-svg" />
        </ArtSuspense>
        {state === "locked" && (
          <span className="pc-card-lock">
            <Lock aria-hidden="true" />
            Locked
          </span>
        )}
        <span className="pc-card-pips" aria-hidden="true">
          {building.jobs.map((job) => (
            <span key={job.job} data-done={job.level <= completed || undefined} data-active={job === active || undefined} />
          ))}
        </span>
      </div>

      <div className="pc-work-order">
        <span className="pc-work-portrait">
          <ArtSuspense label={order.speaker}>
            <CrewPortrait crew={order.trade} showBanner={false} />
          </ArtSuspense>
        </span>
        <p className="pc-bubble">
          <span className="pc-bubble-name">{order.speaker}</span>
          {order.line}
        </p>
      </div>

      <ol className="pc-jobs" aria-label={`${building.name} jobs`}>
        {building.jobs.map((job) => {
          const js = jobState(job.level, completed);
          const playable = js !== "locked" || openAll;
          return (
            <li key={job.level}>
              <button
                type="button"
                className="pc-job"
                data-state={js}
                disabled={!playable}
                aria-label={`Job ${job.job}, ${job.name}, ${js === "done" ? "done, replay" : js === "active" ? "next job, start" : "locked"}`}
                onClick={() => onPlay(job.level, js === "done")}
              >
                <TradeIcon trade={job.trade} />
                <span className="pc-job-text">
                  <span className="pc-job-name">{job.name}</span>
                  <span className="pc-job-meta">
                    Job {job.job} · {TRADE_LABEL[job.trade]}
                  </span>
                </span>
                <span className="pc-job-state" aria-hidden="true">
                  {js === "done" ? (
                    <>
                      <Check className="pc-job-check" />
                      <RotateCcw className="pc-job-replay" />
                    </>
                  ) : js === "active" ? (
                    <span className="pc-job-go">
                      <Play />
                      Start
                    </span>
                  ) : (
                    <Lock />
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {active && (
        <button type="button" className="pc-cta" onClick={() => onPlay(active.level, false)}>
          <span className="pc-cta-text">
            <span className="pc-cta-title">Start job</span>
            <span className="pc-cta-sub">{active.name}</span>
          </span>
          <ArrowRight />
        </button>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * Town → Building → Job list
 * ------------------------------------------------------------------------------------------ */

export function JobList({
  completed,
  current,
  openAll,
  onPlay,
  onClose,
}: {
  completed: number;
  /** The level on the board right now, highlighted in the list. */
  current: number | null;
  openAll: boolean;
  onPlay: (level: number, replay: boolean) => void;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(() => (current ? storyJob(current).town : currentTown(completed)));
  const listRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    listRef.current?.querySelector<HTMLElement>("[data-state='active'], [aria-current='true']")?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <Sheet label="All jobs" onClose={onClose} className="pc-list-sheet">
      <header className="pc-sheet-head">
        <h3 className="pc-sheet-title">All jobs</h3>
        <button type="button" className="pc-icon-btn" aria-label="Close job list" autoFocus onClick={onClose}>
          <X />
        </button>
      </header>
      <div ref={listRef} className="pc-list-scroll">
        {STORY_TOWNS.map((town) => {
          const state = townState(town.town, completed);
          const reachable = state !== "locked" || openAll;
          const expanded = open === town.town && reachable;
          return (
            <section key={town.town} className="pc-list-town" data-state={state}>
              <button
                type="button"
                className="pc-list-town-head"
                aria-expanded={expanded}
                disabled={!reachable}
                onClick={() => setOpen(expanded ? 0 : town.town)}
              >
                <span className="pc-list-town-num">{town.town}</span>
                <span className="pc-list-town-name">{town.name}</span>
                <span className="pc-list-town-state">
                  {state === "finished" ? "Restored" : state === "current" ? "In progress" : <Lock aria-label="Locked" />}
                </span>
                {reachable && <ChevronDown aria-hidden="true" className="pc-list-chev" />}
              </button>
              {expanded &&
                town.buildings.map((building) => (
                  <div key={building.number} className="pc-list-building">
                    <h4>
                      {building.name}
                      <span>{buildingJobsDone(building.number, completed)}/8</span>
                    </h4>
                    {building.jobs.map((job) => {
                      const js = jobState(job.level, completed);
                      const playable = js !== "locked" || openAll;
                      return (
                        <button
                          key={job.level}
                          type="button"
                          className="pc-list-job"
                          data-state={js}
                          aria-current={job.level === current}
                          disabled={!playable}
                          onClick={() => onPlay(job.level, js === "done")}
                        >
                          <TradeIcon trade={job.trade} />
                          <span className="pc-list-job-name">{job.name}</span>
                          {js === "done" ? (
                            <Check aria-label="Done" />
                          ) : js === "active" ? (
                            <span className="pc-job-go">
                              <Play aria-hidden="true" />
                              Next
                            </span>
                          ) : (
                            <Lock aria-label="Locked" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
            </section>
          );
        })}
      </div>
    </Sheet>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * Town map hub
 * ------------------------------------------------------------------------------------------ */

interface Hotspot {
  number: number;
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Buttons laid over each building the map draws, so every building can be tapped or tabbed to. */
function useHotspots(frame: RefObject<HTMLDivElement | null>, deps: readonly unknown[]) {
  const [spots, setSpots] = useState<Record<string, Omit<Hotspot, "number">>>({});
  useLayoutEffect(() => {
    const el = frame.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      if (box.width === 0 || box.height === 0) return;
      const next: Record<string, Omit<Hotspot, "number">> = {};
      el.querySelectorAll<SVGGElement>("svg [data-building]").forEach((g) => {
        const r = g.getBoundingClientRect();
        if (r.width === 0) return;
        next[g.dataset.building!] = {
          left: ((r.left - box.left) / box.width) * 100,
          top: ((r.top - box.top) / box.height) * 100,
          width: (r.width / box.width) * 100,
          height: (r.height / box.height) * 100,
        };
      });
      setSpots(next);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return spots;
}

function MapReady({ onReady }: { onReady: () => void }) {
  useLayoutEffect(() => onReady(), [onReady]);
  return null;
}

export interface TownHubProps {
  town: number;
  completed: number;
  openAll: boolean;
  wide: boolean;
  card: StoryBuilding | null;
  muted: boolean;
  adsRemoved: boolean;
  dailyDone: boolean;
  menuOpen: boolean;
  menu: ReactNode;
  onSelectBuilding: (building: StoryBuilding) => void;
  onCloseCard: () => void;
  onPlay: (level: number, replay: boolean) => void;
  onNextJob: () => void;
  onOpenRoad: () => void;
  onOpenList: () => void;
  onDaily: () => void;
  onToggleSound: () => void;
  onToggleMenu: () => void;
  onRemoveAds: () => void;
}

export function TownHub(props: TownHubProps) {
  const { town, completed, wide, card } = props;
  const info = storyTown(town);
  const Map = townMap(town);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(0);
  const onReady = useRef(() => setReady((n) => n + 1)).current;
  const spots = useHotspots(frameRef, [ready, town, completed, wide]);
  const next = nextJobLevel(completed);
  const focus = focusBuilding(town, completed);
  const panelBuilding = card ?? focus;
  const state = townState(town, completed);

  // Bring the building being worked on into view whenever the town opens.
  const scrolledFor = useRef<string>("");
  useLayoutEffect(() => {
    const key = `${town}:${ready > 0}:${wide}`;
    if (!ready || scrolledFor.current === key) return;
    const spot = spots[focus.id];
    const scroller = wide ? frameRef.current?.parentElement : scrollRef.current;
    const frame = frameRef.current;
    if (!spot || !scroller || !frame) return;
    scrolledFor.current = key;
    const y = frame.offsetTop + ((spot.top + spot.height / 2) / 100) * frame.offsetHeight;
    scroller.scrollTop = Math.max(0, y - scroller.clientHeight * 0.55);
  }, [spots, ready, town, focus.id, wide]);

  const nextJob = next ? storyJob(next) : null;
  const cta = (
    <button type="button" className="pc-cta pc-cta-next" onClick={props.onNextJob} disabled={!nextJob}>
      <span className="pc-cta-text">
        <span className="pc-cta-title">{nextJob ? "Next job" : "Route 66 restored"}</span>
        <span className="pc-cta-sub">
          {nextJob
            ? `${nextJob.name} · ${storyBuilding(nextJob.building).shortName}${nextJob.town !== town ? ` · ${storyTown(nextJob.town).name}` : ""}`
            : "Every town shines again"}
        </span>
      </span>
      {nextJob && <ArrowRight />}
    </button>
  );

  return (
    <div className="pc-town" data-wide={wide || undefined}>
      <header className="pc-town-bar">
        <button type="button" className="pc-town-route" onClick={props.onOpenRoad} aria-label="Open the Route 66 road map">
          <Route66Shield />
          <span>Route 66</span>
        </button>
        <div className="pc-town-tools">
          <button type="button" className="pc-icon-btn" aria-label="All jobs list" onClick={props.onOpenList}>
            <ListTree />
          </button>
          <button
            type="button"
            className="pc-icon-btn"
            aria-label={props.dailyDone ? "Daily puzzle, done today" : "Daily puzzle"}
            onClick={props.onDaily}
          >
            <CalendarDays />
            {!props.dailyDone && <span className="pc-dot" aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="pc-icon-btn"
            aria-label={props.muted ? "Unmute sound" : "Mute sound"}
            aria-pressed={props.muted}
            onClick={props.onToggleSound}
          >
            {props.muted ? <VolumeX /> : <Volume2 />}
          </button>
          <button
            type="button"
            className="pc-icon-btn pc-menu-button"
            aria-label="Settings"
            aria-haspopup="menu"
            aria-expanded={props.menuOpen}
            onClick={props.onToggleMenu}
          >
            <MoreHorizontal />
          </button>
          {props.menu}
        </div>
      </header>
      <div className="pc-town-sub">
        <div className="min-w-0">
          <h2 className="pc-town-name">{info.name}</h2>
          <p className="pc-town-region">
            {state === "finished" ? "Restored" : state === "current" ? `Building ${focus.slot + 1} of 5` : "Locked"} · {info.region}
          </p>
        </div>
        <button type="button" className="pc-town-ads" disabled={props.adsRemoved} onClick={props.onRemoveAds}>
          {props.adsRemoved ? "Ads removed" : "Remove ads"}
        </button>
      </div>

      <div className="pc-town-body">
        <div ref={scrollRef} className="pc-town-scroll">
          <div ref={frameRef} className="pc-town-frame">
            <ArtSuspense label={`${info.name} town map`} ratio="390 / 900">
              <Map completedLevels={townLevelsDone(town, completed)} className="pc-town-map" />
              <MapReady onReady={onReady} />
            </ArtSuspense>
            {info.buildings.map((building) => {
              const spot = spots[building.id];
              if (!spot) return null;
              const bs = buildingState(building.number, completed);
              const done = buildingJobsDone(building.number, completed);
              return (
                <button
                  key={building.id}
                  type="button"
                  className="pc-hotspot"
                  data-state={bs}
                  data-selected={(wide && panelBuilding.number === building.number) || undefined}
                  style={{ left: `${spot.left}%`, top: `${spot.top}%`, width: `${spot.width}%`, height: `${spot.height}%` }}
                  aria-label={`${building.name}, ${bs === "locked" ? "locked" : bs === "done" ? "restored" : `${done} of 8 jobs done`}`}
                  onClick={() => props.onSelectBuilding(building)}
                >
                  {bs === "active" && <span className="pc-hotspot-pin">{done === 0 ? "Start here" : "Next job"}</span>}
                  {bs === "locked" && (
                    <span className="pc-hotspot-lock" aria-hidden="true">
                      <Lock />
                    </span>
                  )}
                  {bs === "done" && (
                    <span className="pc-hotspot-done" aria-hidden="true">
                      <Check />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        {wide && (
          <aside className="pc-town-panel" aria-label="Building details">
            <BuildingCardBody building={panelBuilding} completed={completed} openAll={props.openAll} onPlay={props.onPlay} />
            {!panelBuilding.jobs.some((job) => jobState(job.level, completed) === "active") && cta}
          </aside>
        )}
      </div>

      {!wide && <footer className="pc-town-cta">{cta}</footer>}

      {!wide && card && (
        <Sheet label={card.name} onClose={props.onCloseCard} className="pc-card-sheet">
          <BuildingCardBody
            building={card}
            completed={completed}
            openAll={props.openAll}
            onPlay={props.onPlay}
            onClose={props.onCloseCard}
          />
        </Sheet>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * Route 66 overworld
 * ------------------------------------------------------------------------------------------ */

export function RoadScreen({
  completed,
  town,
  onOpenTown,
  onBack,
  onReplayIntro,
}: {
  completed: number;
  town: number;
  onOpenTown: (town: number) => void;
  onBack: () => void;
  onReplayIntro: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const onReady = useRef(() => setReady(true)).current;
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el || !ready) return;
    // The road runs bottom to top; open with the selected town in view.
    const fraction = 1 - (town - 0.5) / 8;
    el.scrollTop = Math.max(0, el.scrollHeight * fraction * 0.86 - el.clientHeight / 2);
  }, [ready, town]);

  return (
    <div className="pc-road">
      <header className="pc-town-bar">
        <button type="button" className="pc-town-route" onClick={onBack}>
          <ArrowLeft />
          <span>{storyTown(town).name}</span>
        </button>
        <h2 className="pc-road-title">
          <Route66Shield /> Route 66
        </h2>
        <span className="pc-road-spacer" aria-hidden="true" />
      </header>
      <div ref={scrollRef} className="pc-road-scroll">
        <div className="pc-road-frame">
          <ArtSuspense label="Route 66 road map" ratio="390 / 780">
            <RoadMap completedLevels={completed} activeTown={town} onSelectTown={onOpenTown} className="pc-road-map" />
            <MapReady onReady={onReady} />
          </ArtSuspense>
        </div>
        <p className="pc-road-hint">Tap a lit town to visit it. Towns ahead open as the crew restores the road.</p>
        <button type="button" className="pc-text-btn" onClick={onReplayIntro}>
          Replay intro
        </button>
      </div>
    </div>
  );
}
