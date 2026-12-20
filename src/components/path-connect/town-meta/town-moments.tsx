import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Check, Map as MapIcon } from "lucide-react";
import {
  BUILDING_COUNT,
  JOBS_PER_BUILDING,
  STORY_TOWNS,
  buildingCheer,
  buildingJobsDone,
  customerThanks,
  jobCheer,
  jobName,
  storyBuilding,
  storyJob,
  storyTown,
  type CrewLine as CrewLineData,
  type TownMoment,
} from "@/lib/path-connect/town-progress";
import { CREW_RANKS } from "@/components/path-connect/town/crew-ranks";
import {
  ArtSuspense,
  BuildingCelebrationOverlay,
  CrewPortrait,
  CrewRankBadge,
  FitSvg,
  IntroArt,
  JobSparkleBurst,
  Newspaper,
  RoadMap,
  townBuilding,
  townCustomer,
  townWelcomeSign,
} from "./town-art";
import type { NewspaperTown } from "@/components/path-connect/town/TownNewspaperFrontPage";
import type { Route66IntroScene } from "@/components/path-connect/town/Route66IntroArt";

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Scene timings; reduced motion shortens every one to a quick fade. */
const timing = (ms: number) => (reducedMotion() ? Math.round(ms * 0.45) : ms);

/** Runs `run` once `ms` after mount, and again after every change of `step`. */
function useAfter(ms: number, run: () => void, active = true, step: unknown = 0) {
  const runRef = useRef(run);
  runRef.current = run;
  useEffect(() => {
    if (!active) return;
    const id = window.setTimeout(() => runRef.current(), timing(ms));
    return () => window.clearTimeout(id);
  }, [ms, active, step]);
}

function Stage({ label, tone, children }: { label: string; tone?: "night" | "paper" | "burst"; children: ReactNode }) {
  return (
    <div className="pc-moment" data-tone={tone} role="dialog" aria-modal="true" aria-label={label}>
      {children}
    </div>
  );
}

function SkipButton({ onSkip, label = "Skip" }: { onSkip: () => void; label?: string }) {
  return (
    <button type="button" className="pc-skip" onClick={onSkip}>
      {label}
    </button>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * Opening intro
 * ------------------------------------------------------------------------------------------ */

const INTRO: readonly { scene: Route66IntroScene; title: string; line: string }[] = [
  {
    scene: "glory",
    title: "Route 66, 1955",
    line: "Neon signs, chrome sedans and happy travelers all the way to the Pacific.",
  },
  {
    scene: "now",
    title: "Then the interstate came",
    line: "The new highway passed the old towns by, and one by one their lights went dark.",
  },
  {
    scene: "departure",
    title: "Your crew rolls out",
    line: "Lights, water, sound and safety, one job at a time. First stop: Maple Falls.",
  },
];

export function OpeningIntro({ onDone }: { onDone: (skipped: boolean) => void }) {
  const [step, setStep] = useState(0);
  const last = step === INTRO.length - 1;
  useAfter(4200, () => setStep((s) => Math.min(INTRO.length - 1, s + 1)), !last, step);
  const current = INTRO[step]!;
  return (
    <Stage label="Route 66 opening" tone="night">
      <SkipButton onSkip={() => onDone(true)} />
      <div className="pc-intro-art">
        <ArtSuspense label={current.title} ratio="390 / 600">
          {INTRO.map((item, i) => (
            <span key={item.scene} className="pc-intro-scene" data-on={i === step || undefined} aria-hidden={i !== step}>
              <IntroArt scene={item.scene} className="pc-intro-svg" />
            </span>
          ))}
        </ArtSuspense>
      </div>
      <div className="pc-moment-copy" key={step}>
        <p className="pc-moment-eyebrow">
          {step + 1} of {INTRO.length}
        </p>
        <h2 className="pc-moment-title">{current.title}</h2>
        <p className="pc-moment-line">{current.line}</p>
      </div>
      <div className="pc-moment-actions">
        {last ? (
          <button type="button" className="pc-cta" autoFocus onClick={() => onDone(false)}>
            <span className="pc-cta-text">
              <span className="pc-cta-title">Start the first job</span>
              <span className="pc-cta-sub">Henderson Cottage · Porch light</span>
            </span>
            <ArrowRight />
          </button>
        ) : (
          <button type="button" className="pc-ghost-btn" onClick={() => setStep(step + 1)}>
            Next
            <ArrowRight />
          </button>
        )}
      </div>
    </Stage>
  );
}

/**
 * First launch: one card, one tap to Level 1. The full three-scene intro stays under Replay intro
 * in Settings.
 */
export function WelcomeCard({ onStart, onSkip }: { onStart: () => void; onSkip: () => void }) {
  return (
    <Stage label="Welcome to Route 66" tone="night">
      <SkipButton onSkip={onSkip} />
      <div className="pc-intro-art pc-welcome-art">
        <ArtSuspense label="Your crew rolls out on Route 66" ratio="390 / 600">
          <span className="pc-intro-scene" data-on aria-hidden="true">
            <IntroArt scene="departure" className="pc-intro-svg" />
          </span>
        </ArtSuspense>
      </div>
      <div className="pc-moment-copy pc-welcome-copy">
        <p className="pc-moment-eyebrow">Route 66 · 1955</p>
        <h2 className="pc-moment-title">Bring the old road back to life</h2>
        <p className="pc-moment-line">
          The highway passed these towns by and their lights went dark. Turn the pipes, power them up, one job at a time.
        </p>
      </div>
      <div className="pc-moment-actions">
        <button type="button" className="pc-cta" autoFocus onClick={onStart}>
          <span className="pc-cta-text">
            <span className="pc-cta-title">Start restoring</span>
            <span className="pc-cta-sub">Henderson Cottage · Porch light</span>
          </span>
          <ArrowRight />
        </button>
      </div>
    </Stage>
  );
}

/* ------------------------------------------------------------------------------------------ *
 * After a win
 * ------------------------------------------------------------------------------------------ */

export interface MomentHandlers {
  /** Move on to the next moment, or finish on the town map. */
  onContinue: () => void;
  /** Finish the sequence and start the next job straight away. */
  onNextJob: () => void;
  /** The player skipped this moment. */
  onSkip: () => void;
  /** True when another moment follows this one. */
  more: boolean;
  /** The next job's level, if any. */
  nextLevel: number | null;
}

function CrewLine({ cheer, className }: { cheer: CrewLineData; className?: string }) {
  return (
    <div className={`pc-work-order pc-moment-crew ${className ?? ""}`}>
      <span className="pc-work-portrait">
        <ArtSuspense label={cheer.speaker}>
          <CrewPortrait crew={cheer.trade} showBanner={false} />
        </ArtSuspense>
      </span>
      <p className="pc-bubble">
        <span className="pc-bubble-name">{cheer.speaker}</span>
        {cheer.line}
      </p>
    </div>
  );
}

function WinActions({ handlers, firstLevel }: { handlers: MomentHandlers; firstLevel?: boolean }) {
  if (handlers.more) {
    return (
      <button type="button" className="pc-cta" autoFocus onClick={handlers.onContinue}>
        <span className="pc-cta-text">
          <span className="pc-cta-title">Continue</span>
        </span>
        <ArrowRight />
      </button>
    );
  }
  const map = (
    <button type="button" className="pc-ghost-btn" onClick={handlers.onContinue}>
      <MapIcon />
      Town map
    </button>
  );
  if (firstLevel) {
    return (
      <>
        <button type="button" className="pc-cta" autoFocus onClick={handlers.onContinue}>
          <span className="pc-cta-text">
            <span className="pc-cta-title">See Maple Falls</span>
            <span className="pc-cta-sub">Your town map</span>
          </span>
          <ArrowRight />
        </button>
      </>
    );
  }
  return (
    <>
      {map}
      {handlers.nextLevel && (
        <button type="button" className="pc-cta" autoFocus onClick={handlers.onNextJob}>
          <span className="pc-cta-text">
            <span className="pc-cta-title">Next job</span>
            <span className="pc-cta-sub">{jobName(handlers.nextLevel)}</span>
          </span>
          <ArrowRight />
        </button>
      )}
    </>
  );
}

/** Jobs 1–7: the building with the new overlay fading in under a sparkle pop. */
function JobDone({ level, handlers }: { level: number; handlers: MomentHandlers }) {
  const job = storyJob(level);
  const building = storyBuilding(job.building);
  const Art = townBuilding(building.town, building.slot);
  const done = buildingJobsDone(building.number, level);
  const [shown, setShown] = useState(done - 1);
  useAfter(350, () => setShown(done));
  return (
    <Stage label={`${job.name} done`} tone="paper">
      <div className="pc-moment-card">
        <p className="pc-moment-eyebrow">
          {building.name} · Job {job.job} of 8
        </p>
        <h2 className="pc-moment-title">{job.name} done!</h2>
        <div className="pc-moment-building">
          <ArtSuspense label={building.name} ratio="320 / 280">
            <Art completedJobs={shown} className="pc-card-art-svg" />
            <span className="pc-sparkle-pop" aria-hidden="true">
              <JobSparkleBurst animated count={6} />
            </span>
          </ArtSuspense>
        </div>
        <CrewLine cheer={jobCheer(level)} />
        <div className="pc-moment-actions">
          <WinActions handlers={handlers} firstLevel={level === 1} />
        </div>
      </div>
    </Stage>
  );
}

const BUILDING_CELEBRATION_MS = 2600;

const CONFETTI_COLORS = ["#f2c25a", "#ef8a74", "#5fb3a6", "#fff3d6", "#e0627e", "#7aa7e0", "#f6a23c"];

/** Falling confetti, laid out from a fixed seed so every celebration looks the same on replay. */
function Confetti({ count = 44 }: { count?: number }) {
  return (
    <div className="pc-confetti" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
        return (
          <span
            key={i}
            data-shape={i % 3}
            style={
              {
                left: `${(r(1) * 100).toFixed(1)}%`,
                background: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                "--pc-fall": `${(2.6 + r(2) * 2.2).toFixed(2)}s`,
                "--pc-delay": `${(r(3) * 1.8).toFixed(2)}s`,
                "--pc-drift": `${Math.round((r(4) - 0.5) * 120)}px`,
                "--pc-spin": `${Math.round(360 + r(5) * 540)}deg`,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

/** Every eighth job: a full-screen showcase of the restored building, with the crew cheering. */
function BuildingDone({ building: number, firstTime, handlers }: { building: number; firstTime: boolean; handlers: MomentHandlers }) {
  const building = storyBuilding(number);
  const town = storyTown(building.town);
  const Art = townBuilding(building.town, building.slot);
  const cheer = buildingCheer(number);
  const [shown, setShown] = useState(JOBS_PER_BUILDING - 1);
  const [settled, setSettled] = useState(false);
  useAfter(420, () => setShown(JOBS_PER_BUILDING));
  useAfter(BUILDING_CELEBRATION_MS, () => setSettled(true), !settled);
  const next = number < BUILDING_COUNT ? storyBuilding(number + 1) : null;
  const lit = shown === JOBS_PER_BUILDING;

  return (
    <Stage label={`Building restored: ${building.name}`} tone="burst">
      <span className="pc-burst-rays" aria-hidden="true" />
      <span className="pc-burst-core" aria-hidden="true" />
      <Confetti />
      <div className="pc-moment-card pc-restored">
        <p className="pc-restored-ribbon">
          <span>Building restored!</span>
        </p>
        <h2 className="pc-restored-name">{building.name}</h2>
        <p className="pc-restored-sub">
          <Check aria-hidden="true" />
          All 8 jobs complete! · {town.name}
        </p>
        <div className="pc-restored-art" data-lit={lit || undefined}>
          <span className="pc-restored-halo" aria-hidden="true" />
          <ArtSuspense label={building.name} ratio="320 / 280">
            <Art completedJobs={shown} className="pc-card-art-svg" />
            <span className="pc-celebration-layer" aria-hidden="true">
              <BuildingCelebrationOverlay animated />
            </span>
          </ArtSuspense>
          <span className="pc-restored-pips" aria-hidden="true">
            {Array.from({ length: JOBS_PER_BUILDING }, (_, i) => (
              <span key={i} style={{ animationDelay: `${300 + i * 90}ms` }} />
            ))}
          </span>
        </div>
        <CrewLine cheer={cheer} className="pc-restored-cheer" />
        <div className="pc-moment-actions pc-restored-actions">
          {settled ? (
            handlers.more ? (
              <WinActions handlers={handlers} />
            ) : (
              <>
                <button type="button" className="pc-ghost-btn" onClick={handlers.onContinue}>
                  <MapIcon />
                  Back to {town.name}
                </button>
                {handlers.nextLevel && next && (
                  <button type="button" className="pc-cta" autoFocus onClick={handlers.onNextJob}>
                    <span className="pc-cta-text">
                      <span className="pc-cta-title">Next building</span>
                      <span className="pc-cta-sub">{next.name}</span>
                    </span>
                    <ArrowRight />
                  </button>
                )}
              </>
            )
          ) : (
            <span className="pc-moment-wait" aria-hidden="true">
              <span style={{ animationDuration: `${timing(BUILDING_CELEBRATION_MS)}ms` }} />
            </span>
          )}
        </div>
      </div>
      {!firstTime && !settled && <SkipButton onSkip={() => setSettled(true)} />}
    </Stage>
  );
}

const CEREMONY_STEPS = ["thanks", "paper", "rank"] as const;

/** Every fortieth job: the customer thanks the crew, the town paper runs it, and the crew is promoted. */
function TownCeremony({ town, handlers }: { town: number; handlers: MomentHandlers }) {
  const info = storyTown(town);
  const Customer = townCustomer(town);
  const [step, setStep] = useState(0);
  const last = step === CEREMONY_STEPS.length - 1;
  useAfter(step === 1 ? 3800 : 3000, () => setStep((s) => s + 1), !last, step);
  const kind = CEREMONY_STEPS[step]!;
  return (
    <Stage label={`${info.name} ceremony`} tone="paper">
      <SkipButton onSkip={handlers.onSkip} />
      <div className="pc-moment-card pc-ceremony" data-step={kind}>
        {kind === "thanks" && (
          <div className="pc-ceremony-step" key="thanks">
            <p className="pc-moment-eyebrow">{info.name} is restored</p>
            <div className="pc-customer">
              <ArtSuspense label={info.customer} ratio="120 / 152">
                <Customer />
              </ArtSuspense>
            </div>
            <p className="pc-bubble pc-bubble-big">
              <span className="pc-bubble-name">{info.customer}</span>
              {customerThanks(town)}
            </p>
          </div>
        )}
        {kind === "paper" && (
          <div className="pc-ceremony-step pc-paper" key="paper">
            <ArtSuspense label={`${info.name} newspaper`} ratio="390 / 520">
              <Newspaper town={town as NewspaperTown} className="pc-paper-svg" />
            </ArtSuspense>
          </div>
        )}
        {kind === "rank" && (
          <div className="pc-ceremony-step" key="rank">
            <p className="pc-moment-eyebrow">Crew promotion</p>
            <div className="pc-rank">
              <ArtSuspense label={info.rank} ratio="160 / 182">
                <CrewRankBadge rank={town} />
              </ArtSuspense>
            </div>
            <h2 className="pc-moment-title">Promoted to {info.rank}!</h2>
            <p className="pc-moment-line">
              {town < STORY_TOWNS.length
                ? `From ${CREW_RANKS[town - 1]} to ${info.rank}. On to ${storyTown(town + 1).name}.`
                : "The crew's highest honor, for the whole road restored."}
            </p>
          </div>
        )}
        <div className="pc-moment-dots" aria-hidden="true">
          {CEREMONY_STEPS.map((s, i) => (
            <span key={s} data-on={i === step || undefined} />
          ))}
        </div>
        <div className="pc-moment-actions">
          {last ? (
            <WinActions handlers={handlers} />
          ) : (
            <button type="button" className="pc-ghost-btn" onClick={() => setStep(step + 1)}>
              Next
              <ArrowRight />
            </button>
          )}
        </div>
      </div>
    </Stage>
  );
}

/** The road map lights the finished stretch and points at the next stop. */
function RoadProgress({ fromTown, toTown, handlers }: { fromTown: number; toTown: number; handlers: MomentHandlers }) {
  const [lit, setLit] = useState(false);
  useAfter(500, () => setLit(true));
  return (
    <Stage label={`On the road to ${storyTown(toTown).name}`} tone="paper">
      <SkipButton onSkip={handlers.onSkip} />
      <div className="pc-moment-card pc-road-moment">
        <p className="pc-moment-eyebrow">Route 66</p>
        <h2 className="pc-moment-title">Next stop: {storyTown(toTown).name}</h2>
        <div className="pc-road-moment-map">
          <ArtSuspense label="Route 66 road map" ratio="390 / 780">
            <RoadMap
              completedLevels={(lit ? fromTown : fromTown - 1) * 40 + (lit ? 0 : 39)}
              activeTown={lit ? toTown : fromTown}
              className="pc-road-map"
            />
          </ArtSuspense>
        </div>
        <div className="pc-moment-actions">
          <button type="button" className="pc-cta" autoFocus onClick={handlers.onContinue}>
            <span className="pc-cta-text">
              <span className="pc-cta-title">Drive on</span>
              <span className="pc-cta-sub">{storyTown(toTown).region}</span>
            </span>
            <ArrowRight />
          </button>
        </div>
      </div>
    </Stage>
  );
}

/** The welcome sign and the local customer's greeting in a new town. */
export function TownArrival({ town, onDone, onSkip }: { town: number; onDone: () => void; onSkip: () => void }) {
  const info = storyTown(town);
  const Sign = townWelcomeSign(town);
  const Customer = townCustomer(town);
  return (
    <Stage label={`Welcome to ${info.name}`} tone="paper">
      <SkipButton onSkip={onSkip} />
      <div className="pc-moment-card pc-arrival">
        <p className="pc-moment-eyebrow">
          Town {town} of 8 · {info.region}
        </p>
        <h2 className="pc-moment-title">Welcome to {info.name}</h2>
        <div className="pc-arrival-sign">
          <ArtSuspense label={`Welcome to ${info.name} sign`} ratio="4 / 3">
            <FitSvg label={`Welcome to ${info.name} sign`} className="pc-arrival-sign-svg">
              <Sign x={0} y={0} scale={1} wear={0.75} />
            </FitSvg>
          </ArtSuspense>
        </div>
        <div className="pc-work-order pc-arrival-greet">
          <span className="pc-work-portrait pc-customer-small">
            <ArtSuspense label={info.customer} ratio="120 / 152">
              <Customer />
            </ArtSuspense>
          </span>
          <p className="pc-bubble">
            <span className="pc-bubble-name">{info.customer}</span>
            {info.arrivalQuote}
          </p>
        </div>
        <div className="pc-moment-actions">
          <button type="button" className="pc-cta" autoFocus onClick={onDone}>
            <span className="pc-cta-text">
              <span className="pc-cta-title">Let's get to work</span>
              <span className="pc-cta-sub">Open the {info.name} map</span>
            </span>
            <ArrowRight />
          </button>
        </div>
      </div>
    </Stage>
  );
}

/** Level 320: the whole road lit with fireworks over the Pacific. */
function RouteFinale({ handlers }: { handlers: MomentHandlers }) {
  return (
    <Stage label="Route 66 restored" tone="night">
      <div className="pc-moment-card pc-finale">
        <p className="pc-moment-eyebrow">All eight towns restored</p>
        <h2 className="pc-moment-title">Master of Route 66</h2>
        <div className="pc-finale-map">
          <ArtSuspense label="Route 66 road map, fully restored" ratio="390 / 780">
            <RoadMap completedLevels={320} className="pc-road-map" />
          </ArtSuspense>
          <span className="pc-finale-badge">
            <ArtSuspense label="Master of Route 66 badge" ratio="160 / 182">
              <CrewRankBadge rank={8} />
            </ArtSuspense>
          </span>
        </div>
        <p className="pc-moment-line">From Maple Falls to the Pacific, every light, faucet, speaker and alarm is back.</p>
        <div className="pc-moment-actions">
          <button type="button" className="pc-cta" autoFocus onClick={handlers.onContinue}>
            <span className="pc-cta-text">
              <span className="pc-cta-title">Back to Pacific City</span>
            </span>
            <ArrowRight />
          </button>
        </div>
      </div>
    </Stage>
  );
}

export function MomentView({ moment, handlers }: { moment: TownMoment; handlers: MomentHandlers }) {
  switch (moment.kind) {
    case "job":
      return <JobDone level={moment.level} handlers={handlers} />;
    case "building":
      return <BuildingDone building={moment.building} firstTime={moment.firstTime} handlers={handlers} />;
    case "ceremony":
      return <TownCeremony town={moment.town} handlers={handlers} />;
    case "road":
      return <RoadProgress fromTown={moment.fromTown} toTown={moment.toTown} handlers={handlers} />;
    case "arrival":
      return <TownArrival town={moment.town} onDone={handlers.onContinue} onSkip={handlers.onSkip} />;
    case "finale":
      return <RouteFinale handlers={handlers} />;
  }
}
