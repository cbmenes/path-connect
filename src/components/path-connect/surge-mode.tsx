import { useEffect, useRef, useState, type CSSProperties, type MutableRefObject, type ReactNode } from "react";
import { Lock, Play, RotateCcw, Timer, Trophy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AppTopBar } from "@/components/path-connect/app-chrome";
import { FinishTrim } from "@/components/path-connect/finish-trim";
import { TileArt } from "@/components/path-connect/tile-art";
import { dateKey } from "@/lib/path-connect/daily";
import { interstitialAds } from "@/lib/path-connect/interstitial-ad";
import { boardCells } from "@/lib/path-connect/levels";
import { cellMask, openingIds, reachTargets, rowCol } from "@/lib/path-connect/logic";
import { rewardedAds } from "@/lib/path-connect/rewarded-ad";
import {
  playGoldenBonus,
  playOutOfTime,
  playSparkLock,
  playSurgeChime,
  playSurgeTick,
  playTurn,
  unlockAudio,
} from "@/lib/path-connect/sound";
import { themeById, type ThemeId } from "@/lib/path-connect/styles";
import {
  EMPTY_SURGE_STATS,
  OVERTIME_AD_SECONDS,
  OVERTIME_FREE_SECONDS,
  SPARK_LOCKS_AT_START,
  SURGE_RANKS,
  SURGE_START_SECONDS,
  URGENT_SECONDS,
  applySparkLock,
  clearReward,
  coolOverdrive,
  formatSurgeClock,
  goalToday,
  goldenPowered,
  isUrgent,
  nextRank,
  overdriveFill,
  overdriveMultiplier,
  overtimeOffer,
  overtimeSeconds,
  poweredCells,
  rankFor,
  readSurgeStats,
  recordSurgeRun,
  surgeInterstitialDue,
  writeSurgeStats,
  type OvertimeOffer,
  type SurgeRunRecord,
  type SurgeStats,
} from "@/lib/path-connect/surge";
import { generateSurgeBoard, type SurgeBoard } from "@/lib/path-connect/surge-generator";
import { DEFAULT_FINISH, type FinishId } from "@/lib/path-connect/glovebox";

type SurgePhase = "intro" | "play" | "overtime" | "ad" | "summary" | "break";

interface Callout {
  id: number;
  text: string;
  tone: "points" | "time" | "overflow" | "golden" | "boss" | "lock" | "info";
}

interface RunState {
  seed: number;
  boardNumber: number;
  board: SurgeBoard;
  spins: number[];
  locked: Set<number>;
  score: number;
  sparkLocks: number;
  boardsCleared: number;
  bestOverdrive: number;
  golden: number;
  overtime: "ad" | "free" | null;
  watchedRewarded: boolean;
}

interface Finished {
  record: SurgeRunRecord;
  run: RunState;
}

export interface SurgeNodeArgs {
  theme: ThemeId;
  on: boolean;
  fixture: number;
  levelId: number;
  total: number;
}

export interface SurgeModeProps {
  muted: boolean;
  adsRemoved: boolean;
  gauge: number;
  renderSource: (theme: ThemeId) => ReactNode;
  renderNode: (args: SurgeNodeArgs) => ReactNode;
  /** Intro and summary back, and the card's secondary exit. Returns to the recorded origin. */
  onExit: () => void;
  /** "Back to Town" / "Back to Route 66" / "Back to Campaign" / "Back to Daily". */
  backLabel: string;
  onGlovebox: () => void;
  gloveboxUnread?: boolean;
  menuOpen: boolean;
  onToggleMenu: () => void;
  menu?: ReactNode;
  onPhase?: (phase: SurgePhase) => void;
  onRemoveAds: () => void;
  /** Set to this screen's Android back action while it is open. */
  backRef: MutableRefObject<(() => void) | null>;
  rallyStrip?: ReactNode;
  /** Awards Rally Miles for a cleared Surge board and returns any tier callouts. */
  onBoardCleared?: () => string[];
  /** The Glovebox board finish. Classic (Default) is the plain tray. */
  finish?: FinishId;
}

const CALLOUT_MS = 1250;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const points = (value: number) => Math.round(value).toLocaleString("en-US");

function newSeed(): number {
  return (Date.now() ^ Math.floor(Math.random() * 0x7fffffff)) >>> 0;
}

function freshRun(): RunState {
  const seed = newSeed();
  const board = generateSurgeBoard(seed, 1);
  return {
    seed,
    boardNumber: 1,
    board,
    spins: board.tiles.map((tile) => tile.initial),
    locked: new Set(),
    score: 0,
    sparkLocks: SPARK_LOCKS_AT_START,
    boardsCleared: 0,
    bestOverdrive: 1,
    golden: 0,
    overtime: null,
    watchedRewarded: false,
  };
}

export default function SurgeMode(props: SurgeModeProps) {
  const { muted, adsRemoved } = props;
  const [phase, setPhase] = useState<SurgePhase>("intro");
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const [run, setRun] = useState<RunState | null>(null);
  const runRef = useRef(run);
  runRef.current = run;
  const [stats, setStats] = useState<SurgeStats>(EMPTY_SURGE_STATS);
  const [today, setToday] = useState("");
  const [finished, setFinished] = useState<Finished | null>(null);
  const [offer, setOffer] = useState<OvertimeOffer>("none");
  const [endConfirm, setEndConfirm] = useState(false);
  const endConfirmRef = useRef(false);
  endConfirmRef.current = endConfirm;

  const clockRef = useRef(SURGE_START_SECONDS);
  const heatRef = useRef(0);
  const [clock, setClock] = useState(SURGE_START_SECONDS);
  const [heat, setHeat] = useState(0);
  const lastTickRef = useRef(SURGE_START_SECONDS);

  const [callouts, setCallouts] = useState<Callout[]>([]);
  const calloutIdRef = useRef(0);
  const [flash, setFlash] = useState(0);
  const [sparked, setSparked] = useState<{ key: number; cells: number[] } | null>(null);
  const [nudged, setNudged] = useState<number | null>(null);
  const adAbortRef = useRef<AbortController | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const adsRemovedRef = useRef(adsRemoved);
  adsRemovedRef.current = adsRemoved;

  useEffect(() => {
    setStats(readSurgeStats());
    setToday(dateKey(new Date()));
    return () => adAbortRef.current?.abort();
  }, []);

  useEffect(() => {
    props.onPhase?.(phase);
  }, [phase, props.onPhase]);

  useEffect(() => {
    if (phase !== "play") setEndConfirm(false);
  }, [phase]);

  useEffect(() => {
    if (nudged === null) return;
    const id = window.setTimeout(() => setNudged(null), 360);
    return () => window.clearTimeout(id);
  }, [nudged]);

  useEffect(() => {
    if (!sparked) return;
    const id = window.setTimeout(() => setSparked(null), 900);
    return () => window.clearTimeout(id);
  }, [sparked]);

  function callout(text: string, tone: Callout["tone"]) {
    const id = ++calloutIdRef.current;
    setCallouts((list) => [...list.slice(-4), { id, text, tone }]);
    window.setTimeout(() => setCallouts((list) => list.filter((item) => item.id !== id)), CALLOUT_MS);
  }

  // The clock and Overdrive run on animation frames. A hidden tab gets no frames,
  // and each step is capped, so the clock waits while the app is in the background.
  useEffect(() => {
    if (phase !== "play") return;
    let frame = 0;
    let last = performance.now();
    let shown = -1;
    const loop = (now: number) => {
      const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
      last = now;
      clockRef.current = Math.max(0, clockRef.current - dt);
      heatRef.current = coolOverdrive(heatRef.current, dt);
      const whole = Math.floor(clockRef.current);
      if (clockRef.current < URGENT_SECONDS && whole < lastTickRef.current && clockRef.current > 0) {
        playSurgeTick(mutedRef.current);
      }
      lastTickRef.current = whole;
      const tenth = Math.ceil(clockRef.current * 10);
      if (tenth !== shown) {
        shown = tenth;
        setClock(clockRef.current);
        setHeat(heatRef.current);
      }
      if (clockRef.current <= 0) {
        outOfTime();
        return;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function setClockTo(seconds: number) {
    clockRef.current = seconds;
    lastTickRef.current = Math.floor(seconds);
    setClock(seconds);
  }

  function startRun() {
    setEndConfirm(false);
    unlockAudio();
    adAbortRef.current?.abort();
    const next = freshRun();
    runRef.current = next;
    setRun(next);
    setClockTo(SURGE_START_SECONDS);
    heatRef.current = 0;
    setHeat(0);
    setCallouts([]);
    setSparked(null);
    setFinished(null);
    setOffer("none");
    setPhase("play");
  }

  function outOfTime() {
    const current = runRef.current;
    if (!current) return;
    setClockTo(0);
    playOutOfTime(mutedRef.current);
    const next = overtimeOffer({
      boardsCleared: current.boardsCleared,
      overtimeUsed: current.overtime !== null,
      adsRemoved: adsRemovedRef.current,
    });
    if (next === "none") {
      finishRun(current);
      return;
    }
    setOffer(next);
    setPhase("overtime");
  }

  function finishRun(current: RunState | null = runRef.current) {
    adAbortRef.current?.abort();
    adAbortRef.current = null;
    if (!current) {
      setPhase("intro");
      return;
    }
    const key = dateKey(new Date());
    const record = recordSurgeRun(
      readSurgeStats(),
      { score: current.score, boards: current.boardsCleared, bestOverdrive: current.bestOverdrive, golden: current.golden },
      key,
    );
    writeSurgeStats(record.stats);
    setStats(record.stats);
    setToday(key);
    setFinished({ record, run: current });
    setPhase("summary");
  }

  function resumeWithOvertime(kind: "ad" | "free") {
    const current = runRef.current;
    if (!current) return;
    const next: RunState = { ...current, overtime: kind, watchedRewarded: current.watchedRewarded || kind === "ad" };
    runRef.current = next;
    setRun(next);
    setClockTo(overtimeSeconds(kind));
    callout(`+${overtimeSeconds(kind)}s OVERTIME`, "time");
    setPhase("play");
  }

  async function watchOvertimeAd() {
    unlockAudio();
    const controller = new AbortController();
    adAbortRef.current = controller;
    setPhase("ad");
    const outcome = await rewardedAds.show(controller.signal);
    if (adAbortRef.current !== controller) return;
    adAbortRef.current = null;
    if (outcome === "rewarded") {
      resumeWithOvertime("ad");
      return;
    }
    finishRun();
  }

  function clearBoard(current: RunState, spins: number[]) {
    const { board } = current;
    const cells = boardCells(board, spins);
    const golden = goldenPowered(cells, board.cols, board.golden);
    const reward = clearReward({
      spec: board.spec,
      clock: clockRef.current,
      heat: heatRef.current,
      golden,
      sparkLocks: current.sparkLocks,
    });
    clockRef.current = reward.clock;
    lastTickRef.current = Math.floor(reward.clock);
    heatRef.current = reward.heat;
    setClock(reward.clock);
    setHeat(reward.heat);
    const tier = overdriveMultiplier(reward.heat);
    const nextNumber = current.boardNumber + 1;
    const nextBoard = generateSurgeBoard(current.seed, nextNumber);
    const next: RunState = {
      ...current,
      boardNumber: nextNumber,
      board: nextBoard,
      spins: nextBoard.tiles.map((tile) => tile.initial),
      locked: new Set(),
      score: current.score + reward.points,
      sparkLocks: reward.sparkLocks,
      boardsCleared: current.boardsCleared + 1,
      bestOverdrive: Math.max(current.bestOverdrive, reward.multiplier, tier),
      golden: current.golden + (golden ? 1 : 0),
    };
    runRef.current = next;
    setRun(next);
    setSparked(null);

    callout(`+${points(reward.boardPoints)}${reward.multiplier > 1 ? ` ×${reward.multiplier}` : ""}`, "points");
    const fitted = reward.timeBonus - reward.overflowSeconds;
    if (fitted > 0.05) callout(`+${Math.round(fitted * 10) / 10}s`, "time");
    if (reward.overflowPoints > 0) callout(`+${points(reward.overflowPoints)} OVERFLOW`, "overflow");
    if (board.spec.boss) callout(`+${points(reward.bossPoints)} HIGH VOLTAGE · +1 Spark Lock`, "boss");
    if (golden) callout(`+${reward.goldenPoints} GOLDEN ⚡ +3s`, "golden");
    playSurgeChime(mutedRef.current, tier, board.spec.boss);
    if (golden) playGoldenBonus(mutedRef.current);
    if (!prefersReducedMotion()) setFlash((value) => value + 1);
    const rallyLines = props.onBoardCleared?.() ?? [];
    for (const line of rallyLines) callout(line, "info");
  }

  function onRotate(index: number) {
    const current = runRef.current;
    if (!current || phaseRef.current !== "play") return;
    const tile = current.board.tiles[index];
    if (!tile) return;
    if (current.locked.has(index) || tile.fixed) {
      setNudged(index);
      return;
    }
    const spins = current.spins.map((spin, i) => (i === index ? spin + 1 : spin));
    playTurn(mutedRef.current);
    if (reachTargets(boardCells(current.board, spins), current.board.cols).complete) {
      clearBoard(current, spins);
      return;
    }
    const next = { ...current, spins };
    runRef.current = next;
    setRun(next);
  }

  function onSparkLock() {
    const current = runRef.current;
    if (!current || phaseRef.current !== "play") return;
    if (current.sparkLocks <= 0) {
      callout("No Spark Locks · clear a Boss for one", "info");
      return;
    }
    const result = applySparkLock(current.board, current.spins, current.locked);
    if (!result) {
      callout("Every route tile is set", "info");
      return;
    }
    playSparkLock(mutedRef.current);
    const spent = { ...current, sparkLocks: current.sparkLocks - 1 };
    setSparked({ key: Date.now(), cells: result.sparked });
    callout(`SPARK LOCK ×${result.sparked.length}`, "lock");
    if (reachTargets(boardCells(current.board, result.spins), current.board.cols).complete) {
      clearBoard(spent, result.spins);
      return;
    }
    const next = { ...spent, spins: result.spins, locked: result.locked };
    runRef.current = next;
    setRun(next);
  }

  function playAgain() {
    const latest = readSurgeStats();
    const due = surgeInterstitialDue({
      totalRuns: latest.totalRuns,
      runsSinceBreak: latest.runsSinceBreak,
      watchedRewarded: finished?.run.watchedRewarded ?? false,
      adsRemoved: adsRemovedRef.current,
    });
    if (!due) {
      startRun();
      return;
    }
    const reset = { ...latest, runsSinceBreak: 0 };
    writeSurgeStats(reset);
    setStats(reset);
    setPhase("break");
    const shown = interstitialAds.show(finished?.run.boardsCleared ?? 0);
    if (interstitialAds.placeholder) return;
    void Promise.resolve(shown).finally(() => {
      if (phaseRef.current === "break") startRun();
    });
  }

  props.backRef.current = () => {
    const now = phaseRef.current;
    if (now === "play" && endConfirmRef.current) {
      setEndConfirm(false);
      return;
    }
    if (now === "play") {
      setEndConfirm(true);
      return;
    }
    if (now === "overtime") finishRun();
    else if (now === "ad") {
      adAbortRef.current?.abort();
      adAbortRef.current = null;
      finishRun();
    } else props.onExit();
  };
  useEffect(() => () => void (props.backRef.current = null), [props.backRef]);

  const board = run?.board ?? null;
  const theme: ThemeId = phase === "intro" || !board ? "lights" : board.theme;
  const tier = overdriveMultiplier(heat);
  const urgent = phase === "play" && isUrgent(clock);
  const goal = today ? goalToday(stats, today) : null;
  const inTimedRun = phase === "play" || phase === "overtime" || phase === "ad";

  return (
    <div
      className="path-connect pc-surge min-h-dvh"
      data-style="cozy"
      data-theme={theme}
      data-finish={props.finish && props.finish !== DEFAULT_FINISH ? props.finish : undefined}
      data-phase={phase}
      data-urgent={urgent || undefined}
      data-qa-seed={import.meta.env.DEV ? run?.seed : undefined}
      data-qa-board={import.meta.env.DEV ? run?.boardNumber : undefined}
    >
      <header className="pc-surge-top">
        <AppTopBar
          backIcon={inTimedRun ? "end" : "back"}
          backLabel={inTimedRun ? "End run" : props.backLabel}
          onBack={() => {
            if (phase === "play") setEndConfirm(true);
            else if (inTimedRun) finishRun();
            else props.onExit();
          }}
          title={
            <h1 className="pc-surge-title pc-app-heading">
              <Zap aria-hidden="true" />
              Power Surge
            </h1>
          }
          gloveboxUnread={props.gloveboxUnread}
          onGlovebox={inTimedRun ? undefined : props.onGlovebox}
          menuOpen={props.menuOpen}
          onToggleMenu={inTimedRun ? undefined : props.onToggleMenu}
          menu={inTimedRun ? undefined : props.menu}
        />
      </header>
      {phase !== "summary" && props.rallyStrip}

      {run && board && phase !== "intro" && (
        <main className="pc-surge-main">
          <SurgeHud
            clock={clock}
            heat={heat}
            score={run.score}
            boardNumber={run.boardNumber}
            sparkLocks={run.sparkLocks}
            urgent={urgent}
            canLock={phase === "play"}
            onSparkLock={onSparkLock}
          />
          <SurgeBoardView
            run={run}
            tier={tier}
            flash={flash}
            sparked={sparked}
            nudged={nudged}
            callouts={callouts}
            urgent={urgent}
            playing={phase === "play"}
            gauge={props.gauge}
            finish={props.finish}
            renderSource={props.renderSource}
            renderNode={props.renderNode}
            onRotate={onRotate}
          />
          <p className="pc-surge-rule" aria-live="polite">
            {board.spec.boss
              ? `High Voltage Boss · clear it for +12s, +500 pts and a Spark Lock.`
              : board.golden !== null
                ? `Route live power through the golden ⚡ tile for +200 pts and +3s. It's optional.`
                : themeById(board.theme).rule.split(". ")[0] + "."}
          </p>
        </main>
      )}

      {phase === "intro" && (
        <SurgeIntro
          stats={stats}
          goal={goal}
          onStart={startRun}
          backLabel={props.backLabel}
          onBack={props.onExit}
        />
      )}

      {(phase === "overtime" || phase === "ad") && run && (
        <OvertimeOffer
          offer={offer}
          playing={phase === "ad"}
          placeholder={rewardedAds.placeholder}
          seconds={rewardedAds.placeholderSeconds}
          score={run.score}
          boards={run.boardsCleared}
          adsRemoved={adsRemoved}
          onFree={() => resumeWithOvertime("free")}
          onWatch={() => void watchOvertimeAd()}
          onEnd={() => finishRun()}
          onRemoveAds={props.onRemoveAds}
        />
      )}

      {phase === "summary" && finished && (
        <SurgeSummary
          finished={finished}
          stats={stats}
          rallyStrip={props.rallyStrip}
          onPlayAgain={playAgain}
          backLabel={props.backLabel}
          onBack={props.onExit}
        />
      )}

      {phase === "break" && interstitialAds.placeholder && <SurgeBreak onClose={startRun} />}

      {endConfirm && (
        <div className="pc-surge-scrim pc-surge-end-scrim">
          <section className="pc-surge-card" role="dialog" aria-modal="true" aria-labelledby="pc-surge-end-title">
            <h2 id="pc-surge-end-title" className="pc-surge-card-title">
              End this run?
            </h2>
            <p className="pc-surge-card-sub">The clock stops and this run is saved. You can play again from the summary.</p>
            <Button autoFocus type="button" className="pc-surge-start" onClick={() => setEndConfirm(false)}>
              Keep playing
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="pc-surge-end"
              onClick={() => {
                setEndConfirm(false);
                finishRun();
              }}
            >
              End run
            </Button>
          </section>
        </div>
      )}
    </div>
  );
}

function SurgeHud(props: {
  clock: number;
  heat: number;
  score: number;
  boardNumber: number;
  sparkLocks: number;
  urgent: boolean;
  canLock: boolean;
  onSparkLock: () => void;
}) {
  const tier = overdriveMultiplier(props.heat);
  const fill = overdriveFill(props.heat);
  return (
    <div className="pc-surge-hud" data-tier={tier}>
      <div
        className="pc-surge-clock"
        role="timer"
        aria-label={`${Math.ceil(props.clock)} seconds left, Overdrive ${tier} times`}
        data-urgent={props.urgent || undefined}
      >
        <span className="pc-surge-hud-kicker">Time</span>
        <span className="pc-surge-clock-time tabular">
          <Timer aria-hidden="true" />
          {formatSurgeClock(props.clock)}
        </span>
        <span className="pc-surge-od" aria-hidden="true">
          <span className="pc-surge-od-fill" style={{ width: `${Math.round(fill * 100)}%` }} />
        </span>
      </div>
      <div className="pc-surge-score">
        <span className="pc-surge-hud-kicker">Score</span>
        <span className="pc-surge-score-row">
          <span className="pc-surge-score-value tabular" aria-label={`Score ${points(props.score)}`}>
            {points(props.score)}
          </span>
          <span className="pc-surge-mult tabular" data-tier={tier} aria-label={`Overdrive times ${tier}`}>
            ×{tier}
          </span>
        </span>
      </div>
      <div className="pc-surge-board-tools">
        <span className="pc-surge-hud-kicker pc-surge-count tabular" aria-label={`Board ${props.boardNumber}`}>
          Board #{props.boardNumber}
        </span>
        <button
          type="button"
          className="pc-surge-lock-btn"
          data-empty={props.sparkLocks <= 0 || undefined}
          disabled={!props.canLock}
          aria-label={`Spark Lock, ${props.sparkLocks} left. Solves and locks two key tiles.`}
          onClick={props.onSparkLock}
        >
          <Zap aria-hidden="true" />
          <span className="pc-surge-lock-label">Spark Lock</span>
          <span className="pc-surge-badge tabular" aria-hidden="true">
            {props.sparkLocks}
          </span>
        </button>
      </div>
    </div>
  );
}

function SurgeBoardView(props: {
  run: RunState;
  tier: number;
  flash: number;
  sparked: { key: number; cells: number[] } | null;
  nudged: number | null;
  callouts: Callout[];
  urgent: boolean;
  playing: boolean;
  gauge: number;
  finish?: FinishId;
  renderSource: (theme: ThemeId) => ReactNode;
  renderNode: (args: SurgeNodeArgs) => ReactNode;
  onRotate: (index: number) => void;
}) {
  const { run } = props;
  const { board, spins } = run;
  const theme = themeById(board.theme);
  const cells = boardCells(board, spins);
  const network = reachTargets(cells, board.cols);
  const fed = new Set(network.reached);
  const charged = new Set(network.paths.flat());
  const powered = poweredCells(cells, board.cols);
  const goldenOn = board.golden !== null && powered.has(board.golden);
  const total = board.tiles.filter((tile) => tile.role === "end").length;
  let fixture = 0;
  const sparked = new Set(props.sparked?.cells ?? []);

  return (
    <div
      className="pc-surge-stage"
      data-size={board.size}
      data-boss={board.spec.boss || undefined}
      data-urgent={props.urgent || undefined}
      style={{ "--sg-od": props.tier - 1 } as CSSProperties}
    >
      {board.spec.boss && (
        <p className="pc-surge-boss-badge">
          <Zap aria-hidden="true" />
          High Voltage
          <Zap aria-hidden="true" />
        </p>
      )}
      <div className="pc-tray pc-surge-tray">
        <FinishTrim finish={props.finish} />
        <div
          className="pc-board"
          role="group"
          aria-label={`Surge board ${run.boardNumber}${board.spec.boss ? ", High Voltage Boss" : ""}, ${fed.size} of ${total} ${theme.nodePlural} on`}
          style={{ "--pc-cols": board.cols } as CSSProperties}
        >
          {board.tiles.map((tile, index) => {
            const spin = spins[index] ?? tile.initial;
            const rotation = ((spin % 4) + 4) % 4;
            const { row, col } = rowCol(index, board.cols);
            const locked = run.locked.has(index);
            const isFed = tile.role === "end" && fed.has(index);
            const golden = index === board.golden;
            const place = `row ${row + 1}, column ${col + 1}`;
            const label =
              tile.role === "start"
                ? `Turn ${theme.source}, ${place}`
                : tile.role === "end"
                  ? `${isFed ? "Powered" : "Turn"} ${theme.node}, ${place}`
                  : golden
                    ? `Golden bonus tile${goldenOn ? ", powered" : ""}, ${place}`
                    : locked
                      ? `Spark-locked pipe, ${place}`
                      : `Turn pipe, ${place}`;
            const node = tile.role === "end" ? fixture++ : 0;
            return (
              <button
                key={`${run.seed}-${run.boardNumber}-${index}`}
                type="button"
                className="pc-tile"
                data-index={index}
                data-role={tile.role}
                data-openings={openingIds(cellMask({ kind: tile.kind, rotation, role: tile.role })).join("")}
                data-charged={charged.has(index)}
                data-fed={isFed}
                data-live={false}
                data-spark-locked={locked || undefined}
                data-sparked={(sparked.has(index) && props.sparked?.key) || undefined}
                data-golden={golden ? (goldenOn ? "on" : "off") : undefined}
                data-nudge={props.nudged === index || undefined}
                aria-disabled={!props.playing || locked}
                aria-label={label}
                onClick={() => props.onRotate(index)}
              >
                <span className="pc-depth">
                  <span className="pc-spin" style={{ transform: `rotate(${spin * 90}deg)` }}>
                    <TileArt
                      kind={tile.kind}
                      conduit={theme.conduit}
                      live={false}
                      rotation={rotation}
                      gauge={props.gauge}
                      hub={tile.role === "start" ? "start" : tile.role === "end" ? "end" : "plain"}
                    />
                  </span>
                </span>
                {tile.role === "start" && <span className="pc-mark pc-source">{props.renderSource(board.theme)}</span>}
                {tile.role === "end" && (
                  <span className={isFed ? "pc-mark pc-plant is-fed" : "pc-mark pc-plant"}>
                    {props.renderNode({ theme: board.theme, on: isFed, fixture: node, levelId: run.boardNumber, total })}
                  </span>
                )}
                {golden && (
                  <span className="pc-surge-golden" aria-hidden="true">
                    <Zap />
                  </span>
                )}
                {locked && (
                  <span className="pc-surge-locked" aria-hidden="true">
                    <Zap />
                  </span>
                )}
              </button>
            );
          })}
          {props.flash > 0 && <span key={props.flash} className="pc-surge-flash" aria-hidden="true" />}
        </div>
      </div>
      <div className="pc-surge-callouts" aria-live="polite">
        {props.callouts.map((item) => (
          <span key={item.id} className="pc-surge-callout" data-tone={item.tone}>
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}

const STARBURST_POINTS = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2 - Math.PI / 2;
  const radius = i % 2 === 0 ? 50 : 34;
  return `${(50 + Math.cos(angle) * radius).toFixed(2)},${(50 + Math.sin(angle) * radius).toFixed(2)}`;
}).join(" ");

/** A twelve-point atomic-age starburst. */
function Starburst({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <polygon points={STARBURST_POINTS} />
    </svg>
  );
}

/** A four-point twinkle, the little sparkle on a 1950s sign. */
function Twinkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M12 0c.9 6.6 4.4 10.1 12 12-7.6 1.9-11.1 5.4-12 12-.9-6.6-4.4-10.1-12-12C7.6 10.1 11.1 6.6 12 0Z" />
    </svg>
  );
}

/** Two rings of marquee bulbs that take turns lighting up. */
function Bulbs() {
  return <span className="pc-sg50-bulbs" aria-hidden="true" />;
}

/** How far along the five-rank ladder a score sits, 0 to 1, with each step an equal share. */
function ladderShare(score: number): number {
  const steps = SURGE_RANKS.length - 1;
  for (let i = 0; i < steps; i++) {
    const low = SURGE_RANKS[i]!.min;
    const high = SURGE_RANKS[i + 1]!.min;
    if (score < high) return (i + Math.max(0, score - low) / (high - low)) / steps;
  }
  return 1;
}

function RankLadder({ score, highlight }: { score: number; highlight?: string }) {
  const current = rankFor(score);
  return (
    <div className="pc-sg50-ladder" style={{ "--sg50-share": ladderShare(score) } as CSSProperties}>
      <span className="pc-sg50-ladder-track" aria-hidden="true">
        <span className="pc-sg50-ladder-fill" />
      </span>
      <ol className="pc-surge-ranks" aria-label="Surge ranks">
        {SURGE_RANKS.map((rank) => (
          <li
            key={rank.id}
            data-rank={rank.id}
            data-reached={score >= rank.min || undefined}
            data-current={(highlight ?? current.id) === rank.id || undefined}
          >
            <span className="pc-sg50-ladder-bulb" aria-hidden="true" />
            <span className="pc-surge-rank-name">{rank.title}</span>
            <span className="pc-surge-rank-min tabular">{points(rank.min)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function RankEmblem(props: { rankId: string; title: string; caption: string; shimmer?: boolean; size?: "md" | "lg" }) {
  return (
    <div className="pc-sg50-emblem" data-rank={props.rankId} data-size={props.size ?? "md"} data-shimmer={props.shimmer || undefined}>
      <span className="pc-sg50-emblem-medal" aria-hidden="true">
        <Starburst className="pc-sg50-emblem-burst" />
        <span className="pc-sg50-emblem-face">
          <Trophy />
        </span>
      </span>
      <span className="pc-sg50-emblem-text">
        <span className="pc-sg50-emblem-caption">{props.caption}</span>
        <span className="pc-surge-rank-badge pc-sg50-emblem-title" data-rank={props.rankId}>
          {props.title}
        </span>
      </span>
    </div>
  );
}

function GoalLine({ goal }: { goal: ReturnType<typeof goalToday> | null }) {
  if (!goal) return null;
  const share = Math.min(1, goal.best / goal.goal.target);
  return (
    <div className="pc-surge-goal pc-sg50-ticket" data-done={goal.done || undefined}>
      <p className="pc-surge-goal-head">
        <span className="pc-surge-kicker">Daily Surge Goal</span>
        <span className="pc-surge-goal-state tabular">
          {goal.done ? "Done ✓" : `${points(Math.min(goal.best, goal.goal.target))} / ${points(goal.goal.target)}`}
        </span>
      </p>
      <p className="pc-surge-goal-label">{goal.goal.label}</p>
      <span className="pc-surge-goal-track" aria-hidden="true">
        <span style={{ width: `${Math.round(share * 100)}%` }} />
      </span>
    </div>
  );
}

function SurgeIntro(props: {
  stats: SurgeStats;
  goal: ReturnType<typeof goalToday> | null;
  onStart: () => void;
  backLabel: string;
  onBack: () => void;
}) {
  const { stats } = props;
  const upcoming = nextRank(stats.bestScore);
  const best = rankFor(stats.bestScore);
  const fresh = stats.totalRuns === 0 && stats.bestScore === 0;
  return (
    <div className="pc-surge-scrim pc-sg50-scrim">
      <section className="pc-surge-card pc-sg50-card pc-sg50-intro" role="dialog" aria-modal="true" aria-labelledby="pc-surge-intro-title">
        <header className="pc-sg50-marquee">
          <Bulbs />
          <Twinkle className="pc-sg50-twinkle pc-sg50-twinkle-a" />
          <Twinkle className="pc-sg50-twinkle pc-sg50-twinkle-b" />
          <h2 id="pc-surge-intro-title" className="pc-sg50-marquee-title">
            <span className="pc-sg50-marquee-line">
              <Zap aria-hidden="true" />
              Power Surge
              <Zap aria-hidden="true" />
            </span>
            <span className="pc-sg50-marquee-blast">Blast!</span>
          </h2>
          <p className="pc-sg50-ribbon">60-Second Arcade Challenge</p>
        </header>

        <section className="pc-sg50-plaque" aria-label={fresh ? "High score: no runs yet" : "Your high score"}>
          <span className="pc-sg50-rivets" aria-hidden="true" />
          <div className="pc-sg50-plaque-row">
            <div className="pc-sg50-window">
              <span className="pc-sg50-window-label">High score</span>
              <span className="pc-sg50-window-digits tabular">{points(stats.bestScore)}</span>
              <span className="pc-sg50-window-foot tabular">
                {fresh
                  ? "First run sets the mark"
                  : `${stats.bestBoards} ${stats.bestBoards === 1 ? "board" : "boards"} best · ${stats.totalRuns} ${stats.totalRuns === 1 ? "run" : "runs"}`}
              </span>
            </div>
            <RankEmblem rankId={best.id} title={best.title} caption={fresh ? "Starting rank" : "Best rank"} />
          </div>
          <RankLadder score={stats.bestScore} />
          {upcoming && (
            <p className="pc-surge-next tabular">
              Next rank: {upcoming.title} at {points(upcoming.min)} pts
            </p>
          )}
        </section>

        <GoalLine goal={props.goal} />

        <ul className="pc-surge-howto pc-sg50-placards">
          <li data-tone="teal">
            <span className="pc-sg50-placard-icon" aria-hidden="true">
              <Timer />
            </span>
            <span>Clock caps at 1:00 — any extra seconds convert into +25 bonus pts each.</span>
          </li>
          <li data-tone="cherry">
            <span className="pc-sg50-placard-icon" aria-hidden="true">
              <Zap />
            </span>
            <span>Every 5th board is a High Voltage Boss: +12s, +500 pts, and +1 Spark Lock.</span>
          </li>
          <li data-tone="amber">
            <span className="pc-sg50-placard-icon" aria-hidden="true">
              <Lock />
            </span>
            <span>Stuck? Tap Spark Lock to auto-solve and lock 2 path tiles in place (you start with 1).</span>
          </li>
        </ul>

        <Button autoFocus type="button" className="pc-surge-start pc-sg50-launch" onClick={props.onStart}>
          <Play aria-hidden="true" />
          Start Surge
        </Button>
        <div className="pc-surge-card-links">
          <Button type="button" variant="ghost" onClick={props.onBack}>
            {props.backLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}

function OvertimeOffer(props: {
  offer: OvertimeOffer;
  playing: boolean;
  placeholder: boolean;
  seconds: number;
  score: number;
  boards: number;
  adsRemoved: boolean;
  onFree: () => void;
  onWatch: () => void;
  onEnd: () => void;
  onRemoveAds: () => void;
}) {
  const [left, setLeft] = useState(props.seconds);
  useEffect(() => {
    if (!props.playing) return;
    const started = performance.now();
    setLeft(props.seconds);
    const id = window.setInterval(() => {
      setLeft(Math.max(0, Math.ceil(props.seconds - (performance.now() - started) / 1000)));
    }, 200);
    return () => window.clearInterval(id);
  }, [props.playing, props.seconds]);

  return (
    <div className="pc-surge-scrim pc-sg50-dim">
      <section
        className="pc-surge-card pc-sg50-card pc-surge-overtime"
        data-playing={props.playing || undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pc-surge-ot-title"
      >
        <Bulbs />
        <p className="pc-sg50-buzzer" aria-hidden="true">
          <Zap />
          Low Voltage · Overtime!
          <Zap />
        </p>
        {props.playing ? (
          <>
            <h2 id="pc-surge-ot-title" className="pc-surge-card-title">
              {props.placeholder ? "Ad placeholder" : "Ad playing"}
            </h2>
            <p className="pc-surge-card-sub">
              {props.placeholder
                ? `Rewarded ads are not connected yet. Your +${OVERTIME_AD_SECONDS}s Overtime starts when this finishes.`
                : `Your +${OVERTIME_AD_SECONDS}s Overtime starts when the ad finishes.`}
            </p>
            {props.placeholder && (
              <>
                <div className="pc-ad-meter" aria-hidden="true">
                  <span style={{ width: `${((props.seconds - left) / props.seconds) * 100}%` }} />
                </div>
                <p className="pc-ad-count tabular" aria-live="polite">
                  {left > 0 ? `${left} s left` : "Done"}
                </p>
              </>
            )}
            <Button autoFocus type="button" variant="ghost" onClick={props.onEnd}>
              Close, end run
            </Button>
          </>
        ) : (
          <>
            <p className="pc-surge-kicker pc-sg50-led tabular">0:00</p>
            <h2 id="pc-surge-ot-title" className="pc-surge-card-title pc-surge-oot">
              Out of time!
            </h2>
            <p className="pc-surge-card-sub tabular">
              {points(props.score)} pts · {props.boards} {props.boards === 1 ? "board" : "boards"}. One Overtime per run.
            </p>
            {props.offer === "free" ? (
              <Button autoFocus type="button" className="pc-surge-start pc-sg50-launch" onClick={props.onFree}>
                <Zap aria-hidden="true" />
                Free +{OVERTIME_FREE_SECONDS}s Overtime
              </Button>
            ) : (
              <Button autoFocus type="button" className="pc-surge-start pc-sg50-launch" onClick={props.onWatch}>
                <Play aria-hidden="true" />
                Watch ad for +{OVERTIME_AD_SECONDS}s
              </Button>
            )}
            <Button type="button" variant="ghost" className="pc-surge-end" onClick={props.onEnd}>
              End run
            </Button>
            {!props.adsRemoved && (
              <button type="button" className="pc-surge-upsell" onClick={props.onRemoveAds}>
                Remove Ads: free +{OVERTIME_FREE_SECONDS}s Overtime every run
              </button>
            )}
          </>
        )}
      </section>
    </div>
  );
}

function SurgeSummary(props: {
  finished: Finished;
  stats: SurgeStats;
  rallyStrip?: ReactNode;
  onPlayAgain: () => void;
  backLabel: string;
  onBack: () => void;
}) {
  const { record, run } = props.finished;
  const overtime = run.overtime === "ad" ? `Ad +${OVERTIME_AD_SECONDS}s` : run.overtime === "free" ? `Free +${OVERTIME_FREE_SECONDS}s` : "Not used";
  return (
    <div className="pc-surge-scrim pc-sg50-scrim">
      <section
        className="pc-surge-card pc-sg50-card pc-surge-summary"
        data-new-best={record.newBestScore || undefined}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pc-surge-sum-title"
      >
        <span className="pc-sg50-rivets" aria-hidden="true" />
        <p className="pc-surge-kicker pc-sg50-ribbon">Run complete</p>
        <div className="pc-sg50-window pc-sg50-final-window">
          <Bulbs />
          <span className="pc-sg50-window-label">Final score</span>
          <h2 id="pc-surge-sum-title" className="pc-surge-final tabular">
            {points(run.score)}
            <span>pts</span>
          </h2>
        </div>
        <RankEmblem
          rankId={record.rank.id}
          title={record.rank.title}
          caption="Run rank"
          shimmer={record.newBestScore}
          size="lg"
        />
        {(record.newBestScore || record.newBestBoards) && (
          <p className="pc-surge-new-best">
            <Twinkle />
            {record.newBestScore && record.newBestBoards
              ? "New best score and board count!"
              : record.newBestScore
                ? "New best score!"
                : "New best board count!"}
            <Twinkle />
          </p>
        )}
        <dl className="pc-surge-stats pc-surge-stats-4">
          <div>
            <dt>Boards cleared</dt>
            <dd className="tabular">{run.boardsCleared}</dd>
          </div>
          <div>
            <dt>Best Overdrive</dt>
            <dd className="tabular">×{run.bestOverdrive}</dd>
          </div>
          <div>
            <dt>Overtime</dt>
            <dd>{overtime}</dd>
          </div>
          <div>
            <dt>Golden ⚡</dt>
            <dd className="tabular">{run.golden}</dd>
          </div>
        </dl>
        <div className="pc-surge-goal pc-sg50-ticket" data-done={record.goalDone || undefined}>
          <p className="pc-surge-goal-head">
            <span className="pc-surge-kicker">Daily Surge Goal</span>
            <span className="pc-surge-goal-state">
              {record.goalJustDone ? "Completed today!" : record.goalDone ? "Done ✓" : "Not yet"}
            </span>
          </p>
          <p className="pc-surge-goal-label">
            {record.goal.label}
            {!record.goalDone && (
              <span className="tabular">
                {" "}
                · this run {points(record.goalValue)} / {points(record.goal.target)}
              </span>
            )}
          </p>
        </div>
        {props.rallyStrip}
        <p className="pc-surge-bests tabular">
          Best {points(props.stats.bestScore)} pts · {props.stats.bestBoards} boards
        </p>
        <Button autoFocus type="button" className="pc-surge-start pc-sg50-launch" onClick={props.onPlayAgain}>
          <RotateCcw aria-hidden="true" />
          Play Again
        </Button>
        <div className="pc-surge-card-links">
          <Button type="button" variant="ghost" onClick={props.onBack}>
            {props.backLabel}
          </Button>
        </div>
      </section>
    </div>
  );
}

function SurgeBreak({ onClose }: { onClose: () => void }) {
  return (
    <div className="pc-ad-scrim">
      <section className="pc-ad" role="dialog" aria-modal="true" aria-labelledby="pc-surge-break-title">
        <h3 id="pc-surge-break-title" className="pc-ad-title">
          Ad placeholder
        </h3>
        <p className="pc-ad-body">An interstitial would play before the next Surge run. The ad network is not connected yet.</p>
        <div className="pc-ad-actions">
          <Button autoFocus type="button" className="pc-ad-watch" onClick={onClose}>
            Continue
          </Button>
        </div>
      </section>
    </div>
  );
}
