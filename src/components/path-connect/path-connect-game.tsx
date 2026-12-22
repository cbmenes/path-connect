import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Ban,
  Bell,
  BellOff,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  CirclePlay,
  Flame,
  Lightbulb,
  Play,
  RefreshCw,
  RotateCcw,
  Share2,
  Shield,
  RotateCw,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  Star,
  Timer,
  Undo2,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  trackDailyPlayed,
  trackDailyReminder,
  trackDailyShared,
  trackGameStart,
  trackHintUsed,
  trackLevelComplete,
  trackLevelStart,
  trackReviewPrompt,
  trackTown,
} from "@/lib/analytics";
import {
  EMPTY_STATS,
  dailyBoard,
  dateKey,
  dayNumber,
  formatClock,
  formatDateKey,
  readStats,
  recordFinish,
  settleStreak,
  streakMilestone,
  untilNextDaily,
  writeStats,
  type DailyFinish,
  type DailyStats,
} from "@/lib/path-connect/daily";
import {
  FRESH_FREEZE,
  dailyShareCard,
  finishWithFreeze,
  readFreeze,
  settleWithFreeze,
  weekRow,
  writeFreeze,
  type StreakFreeze,
} from "@/lib/path-connect/daily-streak";
import { EMPTY_UNDO, pushTurn, undoTurn, type UndoStack } from "@/lib/path-connect/undo";
import { winCallout } from "@/lib/path-connect/win-feedback";
import { DailyCalendar } from "@/components/path-connect/daily-calendar";
import { LEVELS, boardCells, type Level } from "@/lib/path-connect/levels";
import {
  DIRS,
  cellMask,
  openingIds,
  reachTargets,
  rowCol,
} from "@/lib/path-connect/logic";
import {
  FREE_HINTS,
  hintOffer,
  keepUses,
  pickHint,
  readHintUses,
  turnsToSolve,
  writeHintUses,
  type Hint,
  type HintUses,
} from "@/lib/path-connect/hint";
import { readSurgeStats } from "@/lib/path-connect/surge";
import {
  EMPTY_STREAK,
  EMPTY_SURGE_DISCOVERY,
  goldenSparkActive,
  markSurgeNudgeSeen,
  markSurgeOpened,
  readStreak,
  readSurgeDiscovery,
  recordCampaignSolve,
  resetStreakOnHint,
  settleSurgeDiscovery,
  spendHintBank,
  streakWinCallout,
  surgeWinNudgeVisible,
  voltagePillLabel,
  voltageTier,
  writeStreak,
  writeSurgeDiscovery,
  type CampaignStreak,
  type StreakReward,
  type SurgeDiscovery,
} from "@/lib/path-connect/streak";
import {
  EMPTY_RALLY,
  awardCampaignRally,
  awardDailyRally,
  awardSurgeBoardRally,
  hintBankButtonCopy,
  rallyIsActive,
  rallyPreviewFromSearch,
  readRally,
  settleRally,
  writeRally,
  type RallyAwardResult,
  type WeekendRally,
} from "@/lib/path-connect/rally";
import { RallyCallouts, RallyModal, RallyStrip } from "@/components/path-connect/rally-ui";
import {
  DEFAULT_FINISH,
  EMPTY_GLOVEBOX,
  demoGlovebox,
  equipFinish,
  gloveboxDemoFromSearch,
  hasUnread,
  markAllSeen,
  readGlovebox,
  settleGlovebox,
  unlockToast,
  unreadIds,
  writeGlovebox,
  type FinishId,
  type GloveboxSnapshot,
  type GloveboxState,
  type UnlockToast,
} from "@/lib/path-connect/glovebox";
import { FinishTrim } from "@/components/path-connect/finish-trim";
import { GloveboxSheet, GloveboxToast, type GloveboxTab } from "@/components/path-connect/glovebox-ui";
import { AppTopBar } from "@/components/path-connect/app-chrome";
import { interstitialAds } from "@/lib/path-connect/interstitial-ad";
import { interstitialStep, shouldShowInterstitial } from "@/lib/path-connect/interstitial";
import { ALL_LEVELS_OPEN, captureDevUnlock, devUnlockAll, readProgress, writeProgress, type Progress } from "@/lib/path-connect/progress";
import {
  launchScreen,
  lessonDue,
  markOnboarded,
  markSourceTipSeen,
  needsSourceTip,
} from "@/lib/path-connect/onboarding";
import { createCelebrationHold } from "@/lib/path-connect/celebration-hold";
import {
  EMPTY_TOWN_FLAGS,
  JOBS_PER_BUILDING,
  LEVELS_PER_TOWN,
  TOWN_COUNT,
  buildingOfLevel,
  celebrationPlan,
  completedLevels,
  currentTown,
  holdsBreaks,
  jobName,
  loadTownFlags,
  markIntroSeen,
  nextJobLevel,
  seedTownFlags,
  storyBuilding,
  storyTown,
  townOfLevel,
  writeTownFlags,
  type CelebrationPlan,
  type TownFlags,
  type TownMoment,
} from "@/lib/path-connect/town-progress";
import { BuildingCardSheet, RoadScreen, TownHub } from "@/components/path-connect/town-meta/town-ui";
import { MomentView, OpeningIntro, TownArrival, WelcomeCard } from "@/components/path-connect/town-meta/town-moments";
import { ensureAdMob, gatherConsent, isAdMobApp, isAndroidApp, isIosApp, showPrivacyOptions } from "@/lib/path-connect/admob";
import { hideSplashAfterPaint } from "@/lib/path-connect/splash";
import {
  isReviewAvailable,
  markReviewPrompted,
  rateApp,
  readPlayDays,
  recordPlayDay,
  requestReview,
  reviewPromptStep,
  reviewPrompted,
  shouldAutoPromptAndroidReview,
  shouldAutoPromptReview,
} from "@/lib/path-connect/review";
import { shareApp, shareDailyResult } from "@/lib/path-connect/share";
import {
  disableReminder,
  enableReminder,
  onReminderTapped,
  readReminderPrefs,
  reminderSupported,
  shouldOfferReminder,
  syncReminder,
  writeReminderPrefs,
  type ReminderPrefs,
} from "@/lib/path-connect/daily-reminder";
import {
  androidBackAction,
  exitAndroidApp,
  setAndroidBackHandler,
  type GameScreen,
} from "@/lib/path-connect/android-back";
import {
  captureOrigin,
  destinationFor,
  gloveboxBlockedBySurge,
  originBackLabel,
  puzzleReturnTarget,
  rallyStripVisible,
  surgeAmberDotVisible,
  surgeInRun,
  surgeReturnTarget,
  type NavOrigin,
  type SurgeVisitPhase,
} from "@/lib/path-connect/navigation";
import { REMOVE_ADS_PRICE, purchaseRemoveAds, readAdsRemoved, restoreRemoveAds } from "@/lib/path-connect/remove-ads";
import {
  HINT_NUDGE_SECONDS,
  dailyReminderVisible,
  hintNudgeVisible,
  shouldOfferHintNudge,
} from "@/lib/path-connect/reminders";
import {
  fixtureColors,
  lampColors,
  phoneColors,
  sconceColors,
  type FixtureColor,
  type LampColor,
  type PhoneColor,
  type SconceColor,
} from "@/lib/path-connect/fixture-colors";
import { rewardedAds } from "@/lib/path-connect/rewarded-ad";
import { pulseHaptic } from "@/lib/path-connect/haptics";
import { energizedNewPower, newlyEnergizedIndices } from "@/lib/path-connect/pipe-feedback";
import { installAudioUnlock, playLock, playTurn, playWin } from "@/lib/path-connect/sound";
import { lessonCopy, themeById, type CircuitTheme, type ThemeId } from "@/lib/path-connect/styles";
import { Surroundings } from "@/components/path-connect/surroundings";
import { TileArt } from "@/components/path-connect/tile-art";
import { JobSparkleBurst } from "@/components/path-connect/town-meta/town-art";
import type { SurgeNodeArgs } from "@/components/path-connect/surge-mode";

type Phase = "play" | "won";
type PlayMode = "levels" | "daily";

interface CampaignSnap {
  levelId: number;
  spins: number[];
  moves: number;
  phase: Phase;
  flowPath: number[] | null;
  flowPaths: number[][] | null;
  note: string | null;
}

interface Point {
  x: number;
  y: number;
}

interface PlayLayout {
  trayTop: number;
  stageHeight: number;
  footerHeight: number;
  /** Free space between the board tray and the footer. */
  room: number;
}

interface Charge {
  head: Point;
  trail: Point[];
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The existing win glow, flash, and sparkles finish inside this window. */
const WIN_FEEDBACK_MS = 1100;
/** The rating prompt waits this long after a win, then retries while an ad or panel is open. */
const REVIEW_PROMPT_DELAY_MS = 2600;
const REVIEW_PROMPT_RETRY_MS = 1500;
const REVIEW_PROMPT_MAX_TRIES = 12;

/** Side-by-side map and building card on tablets in landscape and other wide screens. */
const WIDE_QUERY = "(min-width: 900px) and (orientation: landscape), (min-width: 1180px)";
/**
 * The app has no banner ad today. When one ships, flip this so the town screens and the footer
 * clear it through `--pc-banner-h`.
 */
const BOTTOM_BANNER_ACTIVE = false;

const QaSwitcher = import.meta.env.DEV ? lazy(() => import("./town-meta/qa-switcher")) : null;
const SurgeMode = lazy(() => import("./surge-mode"));

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const list = window.matchMedia(query);
    const update = () => setMatches(list.matches);
    update();
    list.addEventListener("change", update);
    return () => list.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/**
 * Rotate every tile, including the panel and the nodes, until each node is
 * powered. Hint lights one tile per use.
 */
export function PathConnectGame() {
  const [mode, setMode] = useState<PlayMode>("levels");
  const [levelId, setLevelId] = useState(1);
  // The player's local date. It only moves forward off the Daily, so an open Daily board never swaps mid-solve.
  const [todayKey, setTodayKey] = useState(() => dateKey(new Date()));
  const daily = useMemo(() => dailyBoard(todayKey), [todayKey]);
  const level = mode === "daily" ? daily : (LEVELS[levelId - 1] ?? LEVELS[0]!);
  const [spins, setSpins] = useState<number[]>(() => level.tiles.map((tile) => tile.initial));
  const [moves, setMoves] = useState(0);
  const [phase, setPhase] = useState<Phase>("play");
  const [elapsed, setElapsed] = useState(0);
  const [stats, setStats] = useState<DailyStats>(EMPTY_STATS);
  const [freeze, setFreeze] = useState<StreakFreeze>(FRESH_FREEZE);
  const freezeRef = useRef(freeze);
  freezeRef.current = freeze;
  /** A streak freeze news line for the Daily result: earned on this finish, or spent on a missed day. */
  const [freezeNews, setFreezeNews] = useState<"earned" | "protected" | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  /** The quarter-turns of the current attempt, newest last. Cleared on Restart or a new board. */
  const [undoStack, setUndoStack] = useState<UndoStack>(EMPTY_UNDO);
  const undoRef = useRef(undoStack);
  const [statsReady, setStatsReady] = useState(false);
  const [levelSeconds, setLevelSeconds] = useState(0);
  const [hintNudged, setHintNudged] = useState<ReadonlySet<number>>(() => new Set());
  const [result, setResult] = useState<DailyFinish | null>(null);
  const [reminder, setReminder] = useState<ReminderPrefs>({ enabled: false, asked: false });
  const reminderRef = useRef(reminder);
  reminderRef.current = reminder;
  const [reminderOffer, setReminderOffer] = useState(false);
  const reminderOfferTimerRef = useRef<number | null>(null);
  const spinsRef = useRef(spins);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const movesRef = useRef(moves);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const screenRef = useRef<GameScreen>("puzzle");
  const startedRef = useRef(0);
  const clockKeyRef = useRef(`${mode}:${levelId}`);
  const campaignRef = useRef<CampaignSnap | null>(null);
  const [flowPath, setFlowPath] = useState<number[] | null>(null);
  const [flowPaths, setFlowPaths] = useState<number[][] | null>(null);
  /**
   * Id of the latest win effect, or 0 on a fresh board. Its CSS animations run
   * once, about a second, and rest at their end state, so the board settles
   * without another render.
   */
  const [celebrate, setCelebrate] = useState(0);
  const celebrateIdRef = useRef(0);
  const [note, setNote] = useState<string | null>(null);
  const [motionOn, setMotionOn] = useState(true);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState<Progress>({ level: 1, unlocked: 1 });
  const [devUnlock, setDevUnlock] = useState(false);
  const devUnlockRef = useRef(false);
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const [pickerOpen, setPickerOpen] = useState(false);
  const [nudged, setNudged] = useState<number | null>(null);
  const [tapFx, setTapFx] = useState<{ id: number; index: number; lock: boolean } | null>(null);
  const tapFxIdRef = useRef(0);
  const tapFxTimerRef = useRef<number | null>(null);
  const [energizeFx, setEnergizeFx] = useState<{ id: number; indices: ReadonlySet<number> } | null>(null);
  const energizeIdRef = useRef(0);
  const energizeTimerRef = useRef<number | null>(null);
  const [hintUses, setHintUses] = useState<HintUses>({});
  const hintUsesRef = useRef(hintUses);
  const [hint, setHint] = useState<Hint | null>(null);
  const [streak, setStreak] = useState<CampaignStreak>(EMPTY_STREAK);
  const streakRef = useRef(streak);
  streakRef.current = streak;
  const [streakReward, setStreakReward] = useState<StreakReward | null>(null);
  const [voltageTip, setVoltageTip] = useState(false);
  const [surgeDiscovery, setSurgeDiscovery] = useState<SurgeDiscovery>(EMPTY_SURGE_DISCOVERY);
  const surgeDiscoveryRef = useRef(surgeDiscovery);
  surgeDiscoveryRef.current = surgeDiscovery;
  const [surgeRuns, setSurgeRuns] = useState(0);
  const [rally, setRally] = useState<WeekendRally>(EMPTY_RALLY);
  const rallyRef = useRef(rally);
  rallyRef.current = rally;
  const [rallyPreview, setRallyPreview] = useState(false);
  const rallyPreviewRef = useRef(false);
  rallyPreviewRef.current = rallyPreview;
  const [rallyOpen, setRallyOpen] = useState(false);
  const [rallyNow, setRallyNow] = useState(() => new Date());
  const [rallyCallouts, setRallyCallouts] = useState<string[]>([]);
  const [glovebox, setGlovebox] = useState<GloveboxState>(EMPTY_GLOVEBOX);
  const gloveboxRef = useRef(glovebox);
  gloveboxRef.current = glovebox;
  /** `?glovebox=demo`: everything unlocked in memory, nothing written. */
  const [gloveboxDemo, setGloveboxDemo] = useState(false);
  const [demoFinish, setDemoFinish] = useState<FinishId>(DEFAULT_FINISH);
  const [demoSeen, setDemoSeen] = useState(false);
  const [gloveboxOpen, setGloveboxOpen] = useState<{ tab: GloveboxTab; fresh: ReadonlySet<string> } | null>(null);
  const [gloveboxSnap, setGloveboxSnap] = useState<GloveboxSnapshot | null>(null);
  const [gloveboxToast, setGloveboxToast] = useState<(UnlockToast & { done?: boolean }) | null>(null);
  const gloveboxToastTimerRef = useRef<number | null>(null);
  const gloveboxDemoRef = useRef(false);
  const [adStep, setAdStep] = useState<"offer" | "playing" | null>(null);
  const [launched, setLaunched] = useState(false);
  const [lesson, setLesson] = useState<1 | 2 | null>(null);
  const lessonRef = useRef(lesson);
  lessonRef.current = lesson;
  const [guide, setGuide] = useState(false);
  const [sourceTip, setSourceTip] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [adsRemoved, setAdsRemoved] = useState(false);
  const adsRemovedRef = useRef(false);
  const [interstitialLevel, setInterstitialLevel] = useState<number | null>(null);
  const interstitialLevelRef = useRef<number | null>(null);
  const interstitialPendingRef = useRef(false);
  const reviewTimerRef = useRef<number | null>(null);
  const interstitialTimerRef = useRef<number | null>(null);
  const afterInterstitialRef = useRef<(() => void) | null>(null);
  const [removeOffer, setRemoveOffer] = useState(false);
  const [privacyOptions, setPrivacyOptions] = useState(false);
  const [exitConfirm, setExitConfirm] = useState(false);
  const adAbortRef = useRef<AbortController | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const boardRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  const playLayoutRef = useRef<PlayLayout | null>(null);
  const [screen, setScreen] = useState<GameScreen>("puzzle");
  screenRef.current = screen;
  /** Power Surge covers whichever screen opened it and returns to that exact origin. */
  const [surgeOpen, setSurgeOpen] = useState(false);
  const [surgePhase, setSurgePhase] = useState<SurgeVisitPhase | null>(null);
  const [surgeOrigin, setSurgeOrigin] = useState<NavOrigin>("town");
  const surgeOriginRef = useRef<NavOrigin>("town");
  /** Where Daily was opened from. Campaign back ignores this and returns to Town. */
  const [dailyOrigin, setDailyOrigin] = useState<NavOrigin>("town");
  const dailyOriginRef = useRef<NavOrigin>("town");
  const surgeBackRef = useRef<(() => void) | null>(null);
  const onSurgePhase = useCallback((phase: SurgeVisitPhase) => setSurgePhase(phase), []);
  /** The first-launch welcome card, or the full three-scene intro replayed from Settings. */
  const [intro, setIntro] = useState<"welcome" | "full" | null>(null);
  const introOpen = intro !== null;
  const [townFlags, setTownFlags] = useState<TownFlags>(EMPTY_TOWN_FLAGS);
  const townFlagsRef = useRef(townFlags);
  const [hubTown, setHubTown] = useState(1);
  const [cardBuilding, setCardBuilding] = useState<number | null>(null);
  const [moments, setMoments] = useState<readonly TownMoment[]>([]);
  const [momentIndex, setMomentIndex] = useState(0);
  const [qaArrival, setQaArrival] = useState<number | null>(null);
  /** The celebrations earned by the latest win, played when the player taps Continue. */
  const winPlanRef = useRef<CelebrationPlan | null>(null);
  /** Opens a building or town celebration on its own once the win effect has had its beat. */
  const celebrationTimerRef = useRef<number | null>(null);
  const [celebrationHold] = useState(createCelebrationHold);
  const wide = useMediaQuery(WIDE_QUERY);
  const completed = completedLevels(progress.unlocked, townFlags.routeCompleteSeen);
  const moment = moments[momentIndex];
  const townMomentOpen = introOpen || moment !== undefined || qaArrival !== null;
  const theme = themeById(level.theme);
  const lastLevel = levelId === LEVELS.length;
  const nextUnlock = lastLevel ? undefined : LEVELS[levelId]?.unlock;
  const levelUnlock = level.unlock;
  const linked = linkedIndexes(level, spins);
  const network = reachTargets(boardCells(level, spins), level.cols);
  const fed = new Set(network.reached);
  const charged = new Set(network.paths.flat());
  const nodeTotal = level.tiles.filter((tile) => tile.role === "end").length;
  const fixtureOf = useMemo(() => {
    const map = new Map<number, number>();
    level.tiles.forEach((tile, index) => {
      if (tile.role === "end") map.set(index, map.size);
    });
    return map;
  }, [level]);
  const fixtureColor = useMemo(() => fixtureColors(level.id, nodeTotal), [level.id, nodeTotal]);
  const phoneColor = useMemo(() => phoneColors(level.id, Math.ceil(nodeTotal / 4)), [level.id, nodeTotal]);
  const lampColor = useMemo(() => lampColors(level.id, Math.ceil(nodeTotal / 5)), [level.id, nodeTotal]);
  const sconceColor = useMemo(
    () => sconceColors(level.id, Math.floor(nodeTotal / 5), lampColor.slice(0, Math.floor((nodeTotal + 3) / 5))),
    [level.id, nodeTotal, lampColor],
  );
  const nodeWord = nodeTotal === 1 ? theme.node : theme.nodePlural;
  const meter = nodeTotal === 0 ? 0 : Math.round((fed.size / nodeTotal) * 100);
  // The pulse sweeps the whole path in about a third of a second on any board size.
  const waveStep = flowPath && flowPath.length > 1 ? Math.min(36, 320 / (flowPath.length - 1)) : 0;
  const boardKey = mode === "daily" ? `daily:${todayKey}` : `level:${levelId}`;
  const hintsUsed = hintUses[boardKey] ?? 0;
  const baseOffer = hintOffer(hintsUsed, adsRemoved);
  const offer =
    mode === "levels" && baseOffer === "ad" && streak.hintBank > 0 ? "free" : baseOffer;
  const nextHintUsesBank =
    mode === "levels" && !adsRemoved && hintsUsed >= FREE_HINTS && streak.hintBank > 0 && offer === "free";
  const hintCopy = hintBankButtonCopy({
    hintBank: streak.hintBank,
    boardFreeLeft: hintsUsed < FREE_HINTS,
    nextUsesBank: nextHintUsesBank,
    offer,
  });
  const rallyActive = launched && rallyIsActive(rallyNow, rallyPreview) && Boolean(rally.weekendKey);
  const sparkTrail = mode === "levels" && goldenSparkActive(streak);
  const showVoltagePill = mode === "levels" && voltageTier(streak.current) !== "hidden";
  const showSurgeDot = surgeAmberDotVisible({
    discovery: surgeDiscovery,
    totalRuns: surgeRuns,
    completed,
  });
  const showSurgeWinNudge =
    phase === "won" &&
    mode === "levels" &&
    surgeWinNudgeVisible({ levelId, discovery: surgeDiscovery, totalRuns: surgeRuns });
  const hintTile = hint && phase === "play" ? level.tiles[hint.index] : undefined;
  const hintLeft =
    hint && hintTile ? turnsToSolve(hintTile.kind, spins[hint.index] ?? hintTile.initial, hintTile.solution) : 0;

  const sourceIndex = level.tiles.findIndex((tile) => tile.role === "start");
  const showSourceTip =
    sourceTip &&
    !lesson &&
    !introOpen &&
    screen === "puzzle" &&
    mode === "levels" &&
    levelId === 1 &&
    phase === "play" &&
    sourceIndex >= 0;
  const sourceTipShownRef = useRef(false);

  useEffect(() => {
    if (showSourceTip) {
      sourceTipShownRef.current = true;
      return;
    }
    if (sourceTip && sourceTipShownRef.current && (mode !== "levels" || levelId !== 1)) dismissSourceTip();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showSourceTip, sourceTip, mode, levelId]);

  useEffect(() => () => adAbortRef.current?.abort(), []);

  // Remember where things sit during play, so a win can hold the board still.
  useLayoutEffect(() => {
    if (phase !== "play") return;
    const stage = stageRef.current;
    const footer = footerRef.current;
    const tray = boardRef.current?.parentElement;
    if (!stage || !footer || !tray) return;
    stage.style.minHeight = "";
    stage.style.translate = "";
    footer.style.marginTop = "";
    playLayoutRef.current = {
      trayTop: tray.getBoundingClientRect().top + window.scrollY,
      stageHeight: stage.getBoundingClientRect().height,
      footerHeight: footer.getBoundingClientRect().height,
      room: footer.getBoundingClientRect().top - tray.getBoundingClientRect().bottom - 8,
    };
  });

  // When Next or the Daily result makes the footer taller, it grows upward into
  // the empty space under the board, and the board keeps its place. Whatever
  // does not fit extends the page downward. A header that rewraps is offset too.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const footer = footerRef.current;
    const tray = boardRef.current?.parentElement;
    const before = playLayoutRef.current;
    if (phase !== "won" || !stage || !footer || !tray || !before) return;
    const grow = footer.getBoundingClientRect().height - before.footerHeight;
    stage.style.minHeight = `${before.stageHeight}px`;
    footer.style.marginTop = `${-Math.max(0, Math.min(grow, before.room))}px`;
    const drift = before.trayTop - (tray.getBoundingClientRect().top + window.scrollY);
    if (Math.abs(drift) >= 0.5) stage.style.translate = `0 ${drift}px`;
    const release = () => {
      stage.style.minHeight = "";
      stage.style.translate = "";
      footer.style.marginTop = "";
    };
    window.addEventListener("resize", release);
    return () => window.removeEventListener("resize", release);
  }, [phase, result]);

  useEffect(() => {
    const saved = readStats();
    const savedFreeze = readFreeze();
    const kept = settleWithFreeze(settleStreak(saved, todayKey), savedFreeze, todayKey);
    const settled = kept.stats;
    setStats(settled);
    freezeRef.current = kept.freeze;
    setFreeze(kept.freeze);
    if (kept.protectedDay) setFreezeNews("protected");
    if (kept.freeze !== savedFreeze) writeFreeze(kept.freeze);
    if (settled.streak !== saved.streak || settled.longest !== saved.longest) writeStats(settled);
    setStatsReady(true);
  }, [todayKey]);

  useEffect(() => {
    setReminder(readReminderPrefs());
  }, []);

  useEffect(() => {
    if (!launched) return;
    const tick = () => {
      const now = new Date();
      setRallyNow(now);
      const preview = rallyPreviewFromSearch(window.location.search);
      rallyPreviewRef.current = preview;
      setRallyPreview(preview);
      const next = settleRally(rallyRef.current, now, preview);
      if (next !== rallyRef.current) saveRally(next);
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
    // saveRally is stable enough for this visit clock; rallyRef holds the live record.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [launched]);

  useEffect(() => installAudioUnlock(), []);

  // A WebView can stay alive past midnight. Pick up the new local date on resume or within a minute.
  useEffect(() => {
    const refresh = () => {
      if (modeRef.current === "daily") return;
      const key = dateKey(new Date());
      setTodayKey((current) => (current === key ? current : key));
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    const id = window.setInterval(refresh, 60_000);
    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.clearInterval(id);
    };
  }, []);

  const doneToday = Boolean(stats.days[todayKey]);
  // Keeps the rolling week of reminders current and drops today once it is finished. Never prompts.
  useEffect(() => {
    if (!statsReady || !reminder.enabled) return;
    void syncReminder(doneToday);
  }, [statsReady, reminder.enabled, doneToday, todayKey]);

  const openDailyRef = useRef<() => void>(() => {});
  useEffect(
    () =>
      onReminderTapped(() => {
        openDailyRef.current();
      }),
    [],
  );

  useEffect(
    () => () => {
      if (reminderOfferTimerRef.current !== null) window.clearTimeout(reminderOfferTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    setLevelSeconds(0);
    if (mode !== "levels" || phase !== "play") return;
    const started = performance.now();
    const id = window.setInterval(() => {
      const seconds = Math.floor((performance.now() - started) / 1000);
      if (seconds < HINT_NUDGE_SECONDS) return;
      setLevelSeconds(seconds);
      window.clearInterval(id);
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, phase, levelId]);

  useEffect(() => {
    if (
      !shouldOfferHintNudge({
        campaign: mode === "levels",
        playing: phase === "play" && !lesson,
        hintsUsed: hintUses[boardKey] ?? 0,
        offered: hintNudged.has(levelId),
        seconds: levelSeconds,
        turns: moves,
        par: level.par,
      })
    ) {
      return;
    }
    setHintNudged((prev) => {
      if (prev.has(levelId)) return prev;
      const next = new Set(prev);
      next.add(levelId);
      return next;
    });
  }, [mode, phase, lesson, hintUses, boardKey, hintNudged, levelSeconds, moves, level.par, levelId]);

  // The how-to-play lesson opens on Level 1 once the welcome card is gone, before the first turn.
  // It waits for `launched`: the first render still holds the defaults, not the saved progress
  // and the welcome card.
  useEffect(() => {
    if (!launched || lesson || introOpen || moments.length > 0) return;
    if (screen !== "puzzle" || mode !== "levels" || phase !== "play") return;
    if (lessonDue(levelId, progress.unlocked)) setLesson(1);
  }, [launched, lesson, introOpen, moments.length, screen, mode, phase, levelId, progress.unlocked]);

  useLayoutEffect(() => {
    captureDevUnlock();
    trackGameStart();
    const openAll = ALL_LEVELS_OPEN || devUnlockAll();
    devUnlockRef.current = openAll;
    setDevUnlock(openAll);
    const saved = readProgress(LEVELS.length, { openAll });
    progressRef.current = saved;
    setProgress(saved);
    hintUsesRef.current = readHintUses();
    setHintUses(hintUsesRef.current);
    const savedStreak = readStreak();
    streakRef.current = savedStreak;
    setStreak(savedStreak);
    const preview = rallyPreviewFromSearch(window.location.search);
    rallyPreviewRef.current = preview;
    setRallyPreview(preview);
    const now = new Date();
    setRallyNow(now);
    const savedRally = settleRally(readRally(), now, preview);
    rallyRef.current = savedRally;
    setRally(savedRally);
    writeRally(savedRally);
    const runs = readSurgeStats().totalRuns;
    setSurgeRuns(runs);
    const discovery = settleSurgeDiscovery(readSurgeDiscovery(), runs);
    surgeDiscoveryRef.current = discovery;
    setSurgeDiscovery(discovery);
    if (discovery.opened) writeSurgeDiscovery(discovery);
    const savedGlovebox = readGlovebox();
    gloveboxRef.current = savedGlovebox;
    setGlovebox(savedGlovebox);
    setDemoFinish(savedGlovebox.finish);
    const demo = gloveboxDemoFromSearch(window.location.search);
    gloveboxDemoRef.current = demo;
    setGloveboxDemo(demo);
    const removed = readAdsRemoved();
    adsRemovedRef.current = removed;
    setAdsRemoved(removed);
    if (saved.level !== 1) reset(saved.level, { keepHints: true });
    else trackLevelStart(1);
    const flags = loadTownFlags(saved.unlocked);
    saveTownFlags(flags, false);
    const done = completedLevels(saved.unlocked, flags.routeCompleteSeen);
    setHubTown(currentTown(done));
    const first = launchScreen(saved.unlocked, flags.introSeen);
    if (first === "intro") {
      setIntro("welcome");
      trackTown("town_intro_shown");
    } else if (first === "town") setScreen("town");
    setSourceTip(needsSourceTip());
    syncGlovebox(false);
    setLaunched(true);
    // Read once after mount, so the server render and the first client render match.
    // A layout effect, so the saved level is on screen at the first paint and level 1 never flashes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Billing and consent are not needed to show the board, so they start after the first paint.
  useEffect(() => {
    void restoreRemoveAds().then((owned) => {
      if (!owned) return;
      adsRemovedRef.current = true;
      setAdsRemoved(true);
    });
    if (isAdMobApp() && !adsRemovedRef.current) {
      void gatherConsent().then((result) => setPrivacyOptions(result.privacyOptionsRequired));
      // iOS: consent, then the tracking prompt, then the ads SDK, all at launch so the prompt
      // never lands in the middle of a level. Android keeps starting ads at the first ad break.
      if (isIosApp()) void ensureAdMob().catch(() => {});
    }
    // The saved level and the board are on screen by now, so the launch splash can go.
    hideSplashAfterPaint();
  }, []);

  useEffect(
    () => () => {
      if (interstitialTimerRef.current !== null) window.clearTimeout(interstitialTimerRef.current);
      if (reviewTimerRef.current !== null) window.clearTimeout(reviewTimerRef.current);
      if (celebrationTimerRef.current !== null) window.clearTimeout(celebrationTimerRef.current);
      if (tapFxTimerRef.current !== null) window.clearTimeout(tapFxTimerRef.current);
      if (energizeTimerRef.current !== null) window.clearTimeout(energizeTimerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (nudged === null) return;
    const id = window.setTimeout(() => setNudged(null), 360);
    return () => window.clearTimeout(id);
  }, [nudged]);

  useEffect(() => {
    if (mode !== "daily" || phase !== "play") return;
    const tick = () => {
      if (phaseRef.current !== "play") return;
      setElapsed(Math.floor((performance.now() - startedRef.current) / 1000));
    };
    tick();
    const id = window.setInterval(tick, 250);
    return () => window.clearInterval(id);
  }, [mode, phase]);


  function cancelInterstitial() {
    if (interstitialTimerRef.current !== null) {
      window.clearTimeout(interstitialTimerRef.current);
      interstitialTimerRef.current = null;
    }
    interstitialPendingRef.current = false;
    interstitialLevelRef.current = null;
    afterInterstitialRef.current = null;
    setInterstitialLevel(null);
    celebrationHold.clear();
  }

  /**
   * The ad break for a completed level. It keeps the same schedule, but a building or town
   * celebration holds it until the celebration ends, so an ad never covers one.
   */
  function scheduleInterstitial(completedId: number) {
    cancelInterstitial();
    if (modeRef.current !== "levels" || lessonRef.current) return;
    const step = interstitialStep(completedId, adsRemovedRef.current, celebrationHold.active);
    if (step === "none") return;
    interstitialPendingRef.current = true;
    if (step === "hold") {
      celebrationHold.whenClear(() => showInterstitialNow(completedId));
      return;
    }
    const delay = prefersReducedMotion() ? 0 : WIN_FEEDBACK_MS;
    interstitialTimerRef.current = window.setTimeout(() => {
      interstitialTimerRef.current = null;
      showInterstitialNow(completedId);
    }, delay);
  }

  function showInterstitialNow(completedId: number) {
    if (lessonRef.current) {
      interstitialPendingRef.current = false;
      afterInterstitialRef.current = null;
      return;
    }
    if (modeRef.current !== "levels" || adsRemovedRef.current) {
      interstitialPendingRef.current = false;
      const follow = afterInterstitialRef.current;
      afterInterstitialRef.current = null;
      follow?.();
      return;
    }
    interstitialPendingRef.current = false;
    interstitialLevelRef.current = completedId;
    const shown = interstitialAds.show(completedId);
    if (interstitialAds.placeholder) {
      setInterstitialLevel(completedId);
      return;
    }
    void Promise.resolve(shown).finally(() => {
      if (interstitialLevelRef.current !== completedId) return;
      finishInterstitial();
    });
  }

  /**
   * One automatic rating prompt. iOS keeps its old rule (after level 15). Android asks after a win
   * with no ad break and no hint, from a player with 12+ levels done, or 7+ levels done who came
   * back on another day (see shouldAutoPromptAndroidReview). It waits for the win
   * feedback and for any interstitial to finish, and only fires while the win screen is still up,
   * so it never lands mid-puzzle or on top of an ad. If the player has moved on by then, it waits
   * for the next completed level instead, because the once-only flag is saved only when it fires.
   */
  function queueReviewPrompt(completedId: number, completedCount: number) {
    if (isAndroidApp()) {
      const allowed = shouldAutoPromptAndroidReview({
        completedLevel: completedId,
        completedCount,
        adBreak: shouldShowInterstitial(completedId, adsRemovedRef.current),
        hintUsed: (hintUsesRef.current[`level:${completedId}`] ?? 0) > 0,
        returned: readPlayDays()?.returned === true,
        prompted: reviewPrompted(),
        android: true,
      });
      if (!allowed) return;
    } else if (!shouldAutoPromptReview(completedId)) return;
    if (reviewTimerRef.current !== null) window.clearTimeout(reviewTimerRef.current);
    let tries = 0;
    const attempt = () => {
      reviewTimerRef.current = null;
      const step = reviewPromptStep({
        won: phaseRef.current === "won",
        campaign: modeRef.current === "levels",
        lesson: lessonRef.current !== null,
        celebrating: celebrationHold.active,
        busy:
          interstitialPendingRef.current ||
          interstitialLevelRef.current !== null ||
          document.querySelector(".pc-ad, .pc-menu, .pc-picker, .pc-town-sheet, .pc-moment") !== null,
      });
      if (step === "drop") return;
      if (step === "wait") {
        celebrationHold.whenClear(attempt);
        return;
      }
      if (step === "retry") {
        if (++tries < REVIEW_PROMPT_MAX_TRIES) reviewTimerRef.current = window.setTimeout(attempt, REVIEW_PROMPT_RETRY_MS);
        return;
      }
      markReviewPrompted();
      if (isAndroidApp()) trackReviewPrompt(completedId);
      void requestReview();
    };
    reviewTimerRef.current = window.setTimeout(attempt, REVIEW_PROMPT_DELAY_MS);
  }

  function holdForInterstitial(action: () => void): boolean {
    if (!interstitialPendingRef.current && interstitialLevelRef.current === null) return false;
    afterInterstitialRef.current = action;
    return true;
  }

  function finishInterstitial() {
    interstitialPendingRef.current = false;
    interstitialLevelRef.current = null;
    setInterstitialLevel(null);
    const follow = afterInterstitialRef.current;
    afterInterstitialRef.current = null;
    follow?.();
  }

  function loadBoard(next: Level, nextId?: number) {
    cancelInterstitial();
    const initial = next.tiles.map((tile) => tile.initial);
    spinsRef.current = initial;
    movesRef.current = 0;
    phaseRef.current = "play";
    clearUndo();
    setMotionOn(false);
    if (nextId !== undefined) {
      setLevelId(nextId);
      trackLevelStart(nextId);
    }
    setSpins(initial);
    setMoves(0);
    setPhase("play");
    setFlowPath(null);
    setFlowPaths(null);
    setCelebrate(0);
    setNote(null);
    setResult(null);
    closeAd();
    setHint(null);
    setStreakReward(null);
    setRallyCallouts([]);
    setVoltageTip(false);
    setTapFx(null);
    setEnergizeFx(null);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setMotionOn(true));
    });
  }

  function flashTap(index: number, lock: boolean) {
    if (!motionOn || prefersReducedMotion()) return;
    tapFxIdRef.current += 1;
    const id = tapFxIdRef.current;
    setTapFx({ id, index, lock });
    if (tapFxTimerRef.current !== null) window.clearTimeout(tapFxTimerRef.current);
    tapFxTimerRef.current = window.setTimeout(() => {
      setTapFx((current) => (current?.id === id ? null : current));
      tapFxTimerRef.current = null;
    }, lock ? 360 : 160);
  }

  function flashEnergize(indices: readonly number[]) {
    if (!motionOn || prefersReducedMotion() || indices.length === 0) return;
    energizeIdRef.current += 1;
    const id = energizeIdRef.current;
    setEnergizeFx({ id, indices: new Set(indices) });
    if (energizeTimerRef.current !== null) window.clearTimeout(energizeTimerRef.current);
    energizeTimerRef.current = window.setTimeout(() => {
      setEnergizeFx((current) => (current?.id === id ? null : current));
      energizeTimerRef.current = null;
    }, 380);
  }

  function clearUndo() {
    undoRef.current = EMPTY_UNDO;
    setUndoStack(EMPTY_UNDO);
  }

  /** Takes back the last quarter-turn of this attempt, and the turn it cost. */
  function undo() {
    if (phaseRef.current !== "play" || adStep) return;
    const step = undoTurn(spinsRef.current, undoRef.current);
    if (!step) return;
    spinsRef.current = step.spins;
    undoRef.current = step.stack;
    movesRef.current = Math.max(0, movesRef.current - 1);
    setSpins(step.spins);
    setUndoStack(step.stack);
    setMoves(movesRef.current);
    setNote(null);
    playTurn(mutedRef.current);
    pulseHaptic("click", mutedRef.current);
    flashTap(step.index, false);
    const tile = level.tiles[step.index];
    if (hint && tile && hint.index === step.index && turnsToSolve(tile.kind, step.spins[step.index]!, tile.solution) > 0) {
      setNote("Your hint is still glowing on the board.");
    }
  }

  function saveHintUses(next: HintUses, campaignId: number) {
    const kept = keepUses(next, [`level:${campaignId}`, `daily:${todayKey}`]);
    hintUsesRef.current = kept;
    setHintUses(kept);
    writeHintUses(kept);
  }

  function saveStreak(next: CampaignStreak) {
    streakRef.current = next;
    setStreak(next);
    writeStreak(next);
  }

  function saveRally(next: WeekendRally) {
    rallyRef.current = next;
    setRally(next);
    writeRally(next);
  }

  function saveGlovebox(next: GloveboxState) {
    gloveboxRef.current = next;
    setGlovebox(next);
    if (!gloveboxDemoRef.current) writeGlovebox(next);
  }

  function gloveboxSnapshot(): GloveboxSnapshot {
    const surge = readSurgeStats();
    const streakNow = streakRef.current;
    return {
      completed: completedLevels(progressRef.current.unlocked, townFlagsRef.current.routeCompleteSeen),
      dailyDays: Object.keys(readStats().days).length,
      surgeBest: surge.bestScore,
      surgeRuns: surge.totalRuns,
      bestStreak: streakNow.bestStreak,
      hintBank: streakNow.hintBank,
      rally: rallyRef.current,
    };
  }

  /** Picks up anything newly earned. After a clear, a new finish or keepsake gets a toast. */
  function syncGlovebox(announce: boolean, delay = WIN_FEEDBACK_MS + 900) {
    const settled = settleGlovebox(gloveboxRef.current, gloveboxSnapshot());
    if (settled.newly.length === 0) return;
    saveGlovebox(settled.state);
    const toast = announce ? unlockToast(settled.newly) : null;
    if (!toast) return;
    if (gloveboxToastTimerRef.current !== null) window.clearTimeout(gloveboxToastTimerRef.current);
    gloveboxToastTimerRef.current = window.setTimeout(() => {
      gloveboxToastTimerRef.current = null;
      setGloveboxToast(toast);
    }, delay);
  }

  function dismissOverlays() {
    closeTownPanels();
    setRallyOpen(false);
    setCalendarOpen(false);
    setReminderOffer(false);
    setRemoveOffer(false);
    setExitConfirm(false);
  }

  function openGlovebox(tab: GloveboxTab = "keepsakes") {
    if (gloveboxBlockedBySurge(surgeOpen, surgePhase)) return;
    dismissOverlays();
    setGloveboxToast(null);
    setGloveboxSnap(gloveboxSnapshot());
    setGloveboxOpen({ tab, fresh: new Set(unreadIds(gloveboxRef.current)) });
    if (gloveboxDemoRef.current) setDemoSeen(true);
    else saveGlovebox(markAllSeen(gloveboxRef.current));
  }

  function equipBoardFinish(id: FinishId) {
    if (gloveboxDemoRef.current) {
      setDemoFinish(id);
      return;
    }
    saveGlovebox(equipFinish(gloveboxRef.current, id));
  }

  function onGloveboxToastAction() {
    const toast = gloveboxToast;
    if (!toast) return;
    if (toast.finish) {
      equipBoardFinish(toast.finish);
      setGloveboxToast({ ...toast, done: true });
      return;
    }
    openGlovebox("keepsakes");
  }

  function applyRallyAward(result: RallyAwardResult) {
    saveRally(result.state);
    if (result.hintsGranted > 0) {
      saveStreak({ ...streakRef.current, hintBank: streakRef.current.hintBank + result.hintsGranted });
    }
    if (result.claims.length > 0) setRallyCallouts(result.claims.map((claim) => claim.callout));
    return result.claims.map((claim) => claim.callout);
  }

  function awardSurgeRallyBoard(): string[] {
    const now = new Date();
    setRallyNow(now);
    return applyRallyAward(awardSurgeBoardRally(rallyRef.current, { now, preview: rallyPreviewRef.current }));
  }

  function saveSurgeDiscovery(next: SurgeDiscovery) {
    surgeDiscoveryRef.current = next;
    setSurgeDiscovery(next);
    writeSurgeDiscovery(next);
  }

  function dismissSurgeWinNudge() {
    if (modeRef.current !== "levels" || phaseRef.current !== "won") return;
    if (levelId !== 3 || surgeDiscoveryRef.current.nudgeSeen) return;
    saveSurgeDiscovery(markSurgeNudgeSeen(surgeDiscoveryRef.current));
  }

  function reset(nextId: number, { keepHints = false } = {}) {
    const next = LEVELS[nextId - 1];
    if (!next) return;
    // Restart keeps the hints already used. A new level starts with its free hint.
    if (nextId !== levelId && !keepHints) {
      saveHintUses({ ...hintUsesRef.current, [`level:${nextId}`]: 0 }, nextId);
    }
    loadBoard(next, nextId);
    saveProgress({ ...progressRef.current, level: nextId });
  }

  function saveProgress(next: Progress) {
    progressRef.current = next;
    setProgress(next);
    writeProgress(next);
  }

  function saveTownFlags(next: TownFlags, write = true) {
    townFlagsRef.current = next;
    setTownFlags(next);
    if (write) writeTownFlags(next);
  }

  function closeTownPanels() {
    setPickerOpen(false);
    setMenuOpen(false);
    setCardBuilding(null);
  }

  /** Drops the celebrations of a win the player walked away from, and lets held breaks run. */
  function releaseWinPlan() {
    clearCelebrationTimer();
    winPlanRef.current = null;
    celebrationHold.end();
  }

  function clearCelebrationTimer() {
    if (celebrationTimerRef.current === null) return;
    window.clearTimeout(celebrationTimerRef.current);
    celebrationTimerRef.current = null;
  }

  /** A building or town celebration earned by the win on the board that has not played yet. */
  function celebrationPending(): boolean {
    const plan = winPlanRef.current;
    return Boolean(plan && !plan.replay && plan.moments.length > 0 && holdsBreaks(plan));
  }

  function openTown(town: number, building: number | null = null) {
    closeTownPanels();
    setHubTown(town);
    setCardBuilding(building);
    setScreen("town");
  }

  function openRoad() {
    closeTownPanels();
    setScreen("road");
  }

  /** Opens a job's puzzle. The job in progress resumes where the player left it. */
  function playLevel(nextId: number, replay = false) {
    closeTownPanels();
    if (!devUnlockRef.current && nextId > progressRef.current.unlocked) return;
    if (celebrationPending()) {
      continueAfterWin();
      return;
    }
    if (replay) trackTown("building_replay", { building: buildingOfLevel(nextId), level: nextId });
    if (winPlanRef.current && !winPlanRef.current.replay && winPlanRef.current.moments.length > 0) releaseWinPlan();
    const go = () => {
      setScreen("puzzle");
      if (modeRef.current === "levels" && nextId === levelId && phaseRef.current === "play") return;
      if (modeRef.current === "daily") {
        modeRef.current = "levels";
        campaignRef.current = null;
        setMode("levels");
      }
      reset(nextId);
    };
    if (holdForInterstitial(go)) return;
    go();
  }

  function playNextJob() {
    dismissSurgeWinNudge();
    const next = nextJobLevel(completedLevels(progressRef.current.unlocked, townFlagsRef.current.routeCompleteSeen));
    if (next !== null) playLevel(next);
    else openRoad();
  }

  function rememberDailyOrigin(from: NavOrigin) {
    if (from === "daily") return;
    dailyOriginRef.current = from;
    setDailyOrigin(from);
  }

  /** Opens the Daily puzzle and remembers the screen it was opened from. */
  function beginDaily(from: NavOrigin) {
    if (lessonRef.current) return;
    rememberDailyOrigin(from);
    if (modeRef.current === "daily") {
      setSurgeOpen(false);
      setSurgePhase(null);
      setScreen("puzzle");
      return;
    }
    if (celebrationPending()) {
      continueAfterWin();
      return;
    }
    setSurgeOpen(false);
    setSurgePhase(null);
    setScreen("puzzle");
    switchMode("daily");
  }

  function openDaily() {
    closeTownPanels();
    if (celebrationPending()) {
      continueAfterWin();
      return;
    }
    if (winPlanRef.current && !winPlanRef.current.replay && winPlanRef.current.moments.length > 0) releaseWinPlan();
    beginDaily(captureOrigin({ screen: screenRef.current, mode: modeRef.current }));
  }

  openDailyRef.current = () => {
    if (lessonRef.current) return;
    releaseWinPlan();
    beginDaily(captureOrigin({ screen: screenRef.current, mode: modeRef.current }));
  };

  function openSurge() {
    closeTownPanels();
    if (celebrationPending()) {
      continueAfterWin();
      return;
    }
    const origin = captureOrigin({ screen: screenRef.current, mode: modeRef.current });
    const open = () => {
      surgeOriginRef.current = origin;
      setSurgeOrigin(origin);
      setMenuOpen(false);
      setCalendarOpen(false);
      setRallyOpen(false);
      saveSurgeDiscovery(markSurgeOpened(surgeDiscoveryRef.current));
      setSurgeOpen(true);
    };
    if (holdForInterstitial(open)) return;
    open();
  }

  function trySurgeFromWin() {
    saveSurgeDiscovery(markSurgeOpened(surgeDiscoveryRef.current));
    openSurge();
  }

  function goToOrigin(origin: NavOrigin) {
    const dest = destinationFor(origin);
    const onCampaignPuzzle = modeRef.current === "levels" && screenRef.current === "puzzle";
    const town = origin === "town" && onCampaignPuzzle ? townOfLevel(levelId) : hubTown;
    setSurgeOpen(false);
    setSurgePhase(null);
    closeTownPanels();
    if (dest.screen === "road") openRoad();
    else if (dest.screen === "town") openTown(town);
    else setScreen("puzzle");
    if (dest.mode === "levels" && modeRef.current === "daily") switchMode("levels");
    else if (dest.mode === "daily" && modeRef.current !== "daily") switchMode("daily");
  }

  function exitSurge() {
    const runs = readSurgeStats().totalRuns;
    setSurgeRuns(runs);
    const discovery = settleSurgeDiscovery(surgeDiscoveryRef.current, runs);
    if (discovery !== surgeDiscoveryRef.current) saveSurgeDiscovery(discovery);
    syncGlovebox(true, 500);
    goToOrigin(surgeReturnTarget(surgeOriginRef.current));
  }

  /** The win screen's Continue: the earned celebrations on a first solve, the building on a replay. */
  function continueAfterWin() {
    dismissSurgeWinNudge();
    clearCelebrationTimer();
    const plan = winPlanRef.current;
    const open = () => {
      if (!plan || plan.replay || plan.moments.length === 0) {
        openTown(townOfLevel(levelId), buildingOfLevel(levelId));
        return;
      }
      winPlanRef.current = { ...plan, moments: [] };
      setMenuOpen(false);
      setPickerOpen(false);
      setMomentIndex(0);
      setMoments(plan.moments);
    };
    if (!celebrationHold.active && holdForInterstitial(open)) return;
    open();
  }

  function finishMoments(then?: () => void) {
    const last = moments[moments.length - 1];
    setMoments([]);
    setMomentIndex(0);
    const landing =
      last?.kind === "arrival" ? last.town : last?.kind === "finale" ? TOWN_COUNT : townOfLevel(levelId);
    openTown(landing);
    celebrationHold.end();
    then?.();
  }

  function nextMoment() {
    if (momentIndex < moments.length - 1) setMomentIndex(momentIndex + 1);
    else finishMoments();
  }

  function skipMoment() {
    if (moment?.kind === "arrival") trackTown("town_arrival_skipped", { town: moment.town });
    nextMoment();
  }

  function finishIntro(skipped: boolean) {
    setIntro(null);
    if (skipped) trackTown("town_intro_skipped");
    saveTownFlags(markIntroSeen(townFlagsRef.current));
    if (progressRef.current.unlocked > 1) return;
    setScreen("puzzle");
  }

  /** Development only: jump to `done` solved levels, as an existing player would arrive there. */
  function qaPreset(done: number) {
    const unlocked = Math.max(1, Math.min(LEVELS.length, done + 1));
    const routeDone = done >= LEVELS.length;
    releaseWinPlan();
    setMoments([]);
    setQaArrival(null);
    const flags = done === 0 ? EMPTY_TOWN_FLAGS : { ...seedTownFlags(unlocked), routeCompleteSeen: routeDone };
    saveTownFlags(flags);
    saveProgress({ level: unlocked, unlocked });
    if (modeRef.current === "daily") {
      modeRef.current = "levels";
      campaignRef.current = null;
      setMode("levels");
    }
    reset(unlocked, { keepHints: true });
    if (done === 0) {
      closeTownPanels();
      setScreen("puzzle");
      setIntro("welcome");
      trackTown("town_intro_shown");
      return;
    }
    openTown(currentTown(completedLevels(unlocked, routeDone)));
  }

  function replayIntro() {
    closeTownPanels();
    setIntro("full");
    trackTown("town_intro_shown");
  }

  function startDaily() {
    startedRef.current = performance.now();
    setElapsed(0);
    // Starting the Daily is where a new local day takes over, even mid-session.
    const key = dateKey(new Date());
    if (key !== todayKey) setTodayKey(key);
    loadBoard(key === todayKey ? daily : dailyBoard(key));
    trackDailyPlayed();
  }

  function switchMode(next: PlayMode) {
    if (next === mode) return;
    if (next === "daily" && celebrationPending()) {
      continueAfterWin();
      return;
    }
    if (next === "daily") {
      cancelInterstitial();
      campaignRef.current = {
        levelId,
        spins: spinsRef.current,
        moves: movesRef.current,
        phase: phaseRef.current,
        flowPath,
        flowPaths,
        note,
      };
      setMode("daily");
      startDaily();
      return;
    }
    const snap = campaignRef.current;
    setMode("levels");
    if (!snap) {
      reset(levelId);
      return;
    }
    spinsRef.current = snap.spins;
    movesRef.current = snap.moves;
    phaseRef.current = snap.phase;
    clearUndo();
    setLevelId(snap.levelId);
    setSpins(snap.spins);
    setMoves(snap.moves);
    setPhase(phaseRef.current);
    setFlowPath(snap.flowPath);
    setFlowPaths(snap.flowPaths);
    setCelebrate(0);
    setNote(snap.note);
    setResult(null);
    closeAd();
    setHint(null);
  }

  function dismissSourceTip() {
    setSourceTip(false);
    markSourceTipSeen();
  }

  function onRotate(index: number) {
    const tile = level.tiles[index];
    // phaseRef updates in the same click, so a second tap cannot undo a win
    // before React re-renders. spinsRef does the same for quick quarter-turns.
    if (!tile || phaseRef.current !== "play") return;
    if (tile.fixed) {
      setNudged(index);
      setNote("Bolted tiles stay put. Turn the tiles around them.");
      return;
    }
    if (sourceTip) dismissSourceTip();
    const previousSpins = spinsRef.current;
    const nextSpins = previousSpins.map((spin, i) => (i === index ? spin + 1 : spin));
    spinsRef.current = nextSpins;
    movesRef.current += 1;
    undoRef.current = pushTurn(undoRef.current, index);
    setUndoStack(undoRef.current);
    setSpins(nextSpins);
    setMoves(movesRef.current);
    setNote(null);
    const previousCells = boardCells(level, previousSpins);
    const nextCells = boardCells(level, nextSpins);
    const network = reachTargets(nextCells, level.cols);
    const connected = energizedNewPower(previousCells, nextCells, level.cols);
    flashTap(index, connected && !network.complete);
    if (!network.complete) {
      if (connected) {
        playLock(mutedRef.current);
        pulseHaptic("lock", mutedRef.current);
        flashEnergize(newlyEnergizedIndices(previousCells, nextCells, level.cols));
      } else {
        playTurn(mutedRef.current);
        pulseHaptic("click", mutedRef.current);
      }
    }
    if (hint && hint.index === index && turnsToSolve(tile.kind, nextSpins[index]!, tile.solution) === 0) {
      setHint(null);
      setNote("That one is set. Keep going.");
    }
    if (!network.complete) return;
    setHint(null);
    setRallyCallouts([]);
    if (modeRef.current === "daily") {
      const seconds = Math.floor((performance.now() - startedRef.current) / 1000);
      const kept = finishWithFreeze(
        recordFinish(readStats(), todayKey, { seconds, turns: movesRef.current }),
        freezeRef.current,
        todayKey,
      );
      const finish = kept.finish;
      if (finish.counted) writeStats(finish.stats);
      if (kept.freeze !== freezeRef.current) {
        freezeRef.current = kept.freeze;
        setFreeze(kept.freeze);
        writeFreeze(kept.freeze);
      }
      setFreezeNews(kept.earnedFreeze ? "earned" : null);
      setStats(finish.stats);
      setElapsed(seconds);
      setResult(finish);
      const now = new Date();
      setRallyNow(now);
      applyRallyAward(
        awardDailyRally(rallyRef.current, {
          dateKey: todayKey,
          counted: finish.counted,
          now,
          preview: rallyPreviewRef.current,
        }),
      );
      syncGlovebox(true);
      if (shouldOfferReminder({ supported: reminderSupported(), counted: finish.counted, prefs: reminderRef.current })) {
        // After the win effect and the result panel have had a moment on screen.
        if (reminderOfferTimerRef.current !== null) window.clearTimeout(reminderOfferTimerRef.current);
        reminderOfferTimerRef.current = window.setTimeout(() => {
          reminderOfferTimerRef.current = null;
          setReminderOffer(true);
        }, 1800);
      }
    } else {
      const reached = progressRef.current.unlocked;
      const opened = levelId === reached ? Math.min(LEVELS.length, reached + 1) : reached;
      const plan = celebrationPlan(levelId, reached, townFlagsRef.current);
      winPlanRef.current = plan;
      if (!plan.replay) {
        saveTownFlags(plan.flags);
        trackTown("building_job_done", { building: buildingOfLevel(levelId), level: levelId });
      }
      if (holdsBreaks(plan)) {
        celebrationHold.begin();
        clearCelebrationTimer();
        celebrationTimerRef.current = window.setTimeout(
          () => {
            celebrationTimerRef.current = null;
            if (winPlanRef.current !== plan || modeRef.current !== "levels" || phaseRef.current !== "won") return;
            continueAfterWin();
          },
          prefersReducedMotion() ? 400 : WIN_FEEDBACK_MS + 300,
        );
      } else if (levelId === 1 && !plan.replay) {
        // The very first win goes straight to the Porch Light reveal, one tap from Maple Falls.
        clearCelebrationTimer();
        celebrationTimerRef.current = window.setTimeout(
          () => {
            celebrationTimerRef.current = null;
            if (winPlanRef.current !== plan || modeRef.current !== "levels" || phaseRef.current !== "won") return;
            continueAfterWin();
          },
          prefersReducedMotion() ? 400 : WIN_FEEDBACK_MS + 300,
        );
      }
      saveProgress({ level: levelId, unlocked: opened });
      const usedHint = (hintUsesRef.current[`level:${levelId}`] ?? 0) > 0;
      const solved = recordCampaignSolve(streakRef.current, {
        levelId,
        usedHint,
        firstClear: !plan.replay,
      });
      saveStreak(solved.state);
      setStreakReward(solved.reward);
      const now = new Date();
      setRallyNow(now);
      applyRallyAward(
        awardCampaignRally(rallyRef.current, {
          levelId,
          firstClear: !plan.replay,
          now,
          preview: rallyPreviewRef.current,
        }),
      );
      syncGlovebox(true);
      scheduleInterstitial(levelId);
      recordPlayDay();
      queueReviewPrompt(levelId, Math.max(levelId, opened - 1));
      trackLevelComplete(levelId);
    }
    setFlowPaths(network.paths);
    setFlowPath(spreadOrder(network.paths));
    // The board counts as won at once, so Next works while the effect plays.
    phaseRef.current = "won";
    setPhase("won");
    playWin(mutedRef.current, theme.id);
    pulseHaptic("win", mutedRef.current);
    if (!prefersReducedMotion()) {
      celebrateIdRef.current += 1;
      setCelebrate(celebrateIdRef.current);
    }
  }

  function giveHint() {
    const next = pickHint(level, spinsRef.current);
    if (!next) return;
    const uses = hintUsesRef.current;
    const used = uses[boardKey] ?? 0;
    saveHintUses({ ...uses, [boardKey]: used + 1 }, levelId);
    if (modeRef.current === "levels") {
      let nextStreak = resetStreakOnHint(streakRef.current);
      if (!adsRemovedRef.current && used >= FREE_HINTS && nextStreak.hintBank > 0) {
        nextStreak = spendHintBank(nextStreak);
      }
      saveStreak(nextStreak);
      setVoltageTip(false);
    }
    setHint(next);
    const tile = level.tiles[next.index]!;
    const what = (tile.role === "start" ? theme.source : tile.role === "end" ? theme.node : "pipe").toLowerCase();
    setNote(`Hint: turn the glowing ${what} ${next.turns === 1 ? "once" : `${next.turns} times`}.`);
    trackHintUsed(modeRef.current, level.id);
  }

  function onHint() {
    if (phaseRef.current !== "play" || adStep) return;
    if (hint) {
      setNote("Your hint is still glowing on the board.");
      return;
    }
    if (offer === "free") giveHint();
    else if (offer === "ad") setAdStep("offer");
    else setNote("No hints left on this board. You've got this.");
  }

  function closeAd() {
    adAbortRef.current?.abort();
    adAbortRef.current = null;
    setAdStep(null);
  }

  function declineAd() {
    const playing = adStep === "playing";
    closeAd();
    setNote(playing ? "The ad closed early, so no extra hint." : "No extra hint this time. Keep going.");
  }

  async function watchAd() {
    const controller = new AbortController();
    adAbortRef.current = controller;
    setAdStep("playing");
    const outcome = await rewardedAds.show(controller.signal);
    if (adAbortRef.current !== controller) return;
    adAbortRef.current = null;
    setAdStep(null);
    if (outcome === "rewarded") giveHint();
    else if (outcome === "unavailable") setNote("No ad is ready right now, so no extra hint.");
    else setNote("The ad closed early, so no extra hint.");
  }

  function onShare() {
    void shareApp().then((outcome) => {
      if (outcome === "copied") setNote("Link copied. Paste it to a friend.");
      else if (outcome === "failed") setNote("Sharing isn't available on this device.");
    });
  }

  function onShareDaily() {
    // A replay shares the day's first finish, the one that counts.
    const run = stats.days[todayKey] ?? result?.run;
    if (!run) return;
    const text = dailyShareCard({
      date: formatDateKey(todayKey),
      seconds: run.seconds,
      turns: run.turns,
      streak: stats.streak,
      week: weekRow(stats.days, freeze, todayKey),
    });
    void shareDailyResult(text).then((outcome) => {
      if (outcome === "shared" || outcome === "copied") trackDailyShared(outcome);
      if (outcome === "copied") setNote("Result copied. Paste it to a friend.");
      else if (outcome === "failed") setNote("Sharing isn't available on this device.");
    });
  }

  function saveReminder(next: ReminderPrefs) {
    reminderRef.current = next;
    setReminder(next);
    writeReminderPrefs(next);
  }

  async function turnOnReminder() {
    const outcome = await enableReminder(Boolean(readStats().days[todayKey]));
    if (outcome === "on") {
      saveReminder({ enabled: true, asked: true });
      trackDailyReminder("on");
      setNote("Daily reminder on. We'll nudge you at 6 PM when the Daily is still open.");
      return;
    }
    saveReminder({ enabled: false, asked: true });
    if (outcome === "denied") {
      trackDailyReminder("denied");
      setNote("Notifications are off for Path Connect. Turn them on in Settings to get reminders.");
    } else {
      setNote("Reminders aren't available on this device.");
    }
  }

  function turnOffReminder() {
    saveReminder({ enabled: false, asked: true });
    void disableReminder();
    trackDailyReminder("off");
    setNote("Daily reminder off.");
  }

  function answerReminderOffer(accept: boolean) {
    setReminderOffer(false);
    if (accept) {
      void turnOnReminder();
      return;
    }
    saveReminder({ ...reminderRef.current, asked: true });
    trackDailyReminder("declined");
  }

  function restart() {
    if (adStep) closeAd();
    if (mode === "daily") startDaily();
    else reset(levelId);
  }

  async function buyRemoveAds() {
    const result = await purchaseRemoveAds();
    if (result !== "purchased") {
      if (result === "pending") setNote("The purchase is waiting for approval.");
      else if (result === "unavailable") setNote("The App Store purchase didn't finish, so ads stay on.");
      return;
    }
    adsRemovedRef.current = true;
    setAdsRemoved(true);
    setRemoveOffer(false);
    if (interstitialLevelRef.current !== null) return;
    if (interstitialTimerRef.current !== null) {
      window.clearTimeout(interstitialTimerRef.current);
      interstitialTimerRef.current = null;
    }
    interstitialPendingRef.current = false;
    const follow = afterInterstitialRef.current;
    afterInterstitialRef.current = null;
    follow?.();
  }

  async function restorePurchases() {
    const owned = await restoreRemoveAds();
    if (!owned) {
      setNote("No previous purchase found.");
      return;
    }
    adsRemovedRef.current = true;
    setAdsRemoved(true);
    setRemoveOffer(false);
    setNote("Purchase restored, ads are off.");
    if (interstitialLevelRef.current !== null) return;
    if (interstitialTimerRef.current !== null) {
      window.clearTimeout(interstitialTimerRef.current);
      interstitialTimerRef.current = null;
    }
    interstitialPendingRef.current = false;
    const follow = afterInterstitialRef.current;
    afterInterstitialRef.current = null;
    follow?.();
  }

  useEffect(() => {
    if (!isAndroidApp()) return;
    setAndroidBackHandler(() => {
      const action = androidBackAction({
        exitConfirm,
        removeOffer,
        reminderOffer,
        interstitialPlaceholder: interstitialLevel !== null,
        nativeAdOpen: interstitialLevelRef.current !== null && interstitialLevel === null,
        townMoment: townMomentOpen,
        hintAd: adStep !== null,
        lesson: lesson !== null,
        menuOpen,
        pickerOpen: false,
        jobList: pickerOpen,
        buildingCard: screen === "town" && cardBuilding !== null && !wide,
        sourceTip: showSourceTip,
        rallyOpen,
        calendarOpen,
        gloveboxOpen: gloveboxOpen !== null,
        surgeOpen,
        surgeInRun: surgeOpen && surgeInRun(surgePhase),
        screen,
      });
      switch (action) {
        case "skip-town-moment":
          if (introOpen) finishIntro(true);
          else if (qaArrival !== null) setQaArrival(null);
          else skipMoment();
          return true;
        case "close-job-list":
          setPickerOpen(false);
          return true;
        case "close-building-card":
          setCardBuilding(null);
          return true;
        case "close-rally":
          setRallyOpen(false);
          return true;
        case "close-calendar":
          setCalendarOpen(false);
          return true;
        case "close-reminder":
          setReminderOffer(false);
          return true;
        case "close-glovebox":
          setGloveboxOpen(null);
          return true;
        case "end-surge-run":
          surgeBackRef.current?.();
          return true;
        case "exit-surge":
          exitSurge();
          return true;
        case "leave-puzzle":
          leavePuzzle();
          return true;
        case "to-road-map":
          openRoad();
          return true;
        case "dismiss-exit":
          setExitConfirm(false);
          return true;
        case "close-remove-ads":
          setRemoveOffer(false);
          return true;
        case "close-interstitial":
          finishInterstitial();
          return true;
        case "ignore-native-ad":
          return true;
        case "close-hint-ad":
          declineAd();
          return true;
        case "close-lesson":
          markOnboarded();
          setLesson(null);
          setGuide(false);
          return true;
        case "close-menu":
          setMenuOpen(false);
          return true;
        case "close-picker":
          setPickerOpen(false);
          return true;
        case "close-source-tip":
          dismissSourceTip();
          return true;
        case "confirm-exit":
          setExitConfirm(true);
          return true;
      }
    });
    return () => setAndroidBackHandler(null);
  }, [
    surgeOpen,
    surgePhase,
    gloveboxOpen,
    exitConfirm,
    removeOffer,
    reminderOffer,
    rallyOpen,
    interstitialLevel,
    adStep,
    lesson,
    menuOpen,
    pickerOpen,
    showSourceTip,
    townMomentOpen,
    introOpen,
    calendarOpen,
    qaArrival,
    moments,
    momentIndex,
    screen,
    cardBuilding,
    wide,
    levelId,
    hubTown,
  ]);

  useEffect(() => {
    if (surgeOpen && surgePhase === "play") {
      setMenuOpen(false);
      setGloveboxOpen(null);
    }
  }, [surgeOpen, surgePhase]);

  useEffect(() => {
    if (screen === "town" && !townMomentOpen) trackTown("map_opened", { town: hubTown });
    if (screen === "road" && !townMomentOpen) trackTown("road_map_opened");
  }, [screen, hubTown, townMomentOpen]);

  useEffect(() => {
    if (!moment) return;
    if (moment.kind === "building") trackTown("building_complete", { building: moment.building, level: moment.level });
    else if (moment.kind === "ceremony") trackTown("town_complete", { town: moment.town });
    else if (moment.kind === "arrival") trackTown("town_arrival_shown", { town: moment.town });
    else if (moment.kind === "finale") trackTown("route_complete");
  }, [moment]);

  const clockKey = `${mode}:${levelId}`;
  if (clockKeyRef.current !== clockKey) {
    clockKeyRef.current = clockKey;
    if (levelSeconds !== 0) setLevelSeconds(0);
  }

  const today = stats.days[todayKey];
  const showHintNudge = hintNudgeVisible({
    campaign: mode === "levels",
    playing: phase === "play" && !lesson,
    hintsUsed: hintUses[boardKey] ?? 0,
    offered: hintNudged.has(levelId),
  });
  const showDailyReminder =
    !lesson &&
    dailyReminderVisible({
      onCampaign: mode === "levels",
      statsReady,
      completed: Boolean(today),
      unlocked: progress.unlocked,
    });
  const status =
    phase === "won"
      ? mode === "daily" && result
        ? result.counted
          ? dailyCheer(result)
          : "Practice run. Bests count your first finish each day."
        : `${lastLevel ? "That was the last board. " : ""}${theme.complete}${nextUnlock ? ` Unlocked next: ${nextUnlock}.` : ""}`
      : (note ??
        (mode === "daily" && today
          ? `You finished today in ${formatClock(today.seconds)} with ${turnsLabel(today.turns)}. Replays are practice.`
          : null));

  const openAll = ALL_LEVELS_OPEN || devUnlock;
  const callout = phase === "won" && mode === "levels" ? winCallout(moves, level.par) : null;
  /** Jobs 1 to 7 of a building: the win bar offers the next job right away. */
  const jobWin = phase === "won" && mode === "levels" && levelId !== 1 && levelId % JOBS_PER_BUILDING !== 0;
  const canUndo = phase === "play" && undoStack.length > 0 && !adStep;
  const hintLabel = hintCopy.aria;
  const showRallyStrip =
    launched &&
    Boolean(rally.weekendKey) &&
    rallyStripVisible({ active: rallyIsActive(rallyNow, false), preview: rallyPreview, completed });
  const rallyStrip = showRallyStrip ? (
    <RallyStrip rally={rally} now={rallyNow} onOpen={() => setRallyOpen(true)} />
  ) : null;

  function leavePuzzle() {
    if (phaseRef.current === "won" && modeRef.current === "levels") continueAfterWin();
    else goToOrigin(puzzleReturnTarget({ mode: modeRef.current, dailyOrigin: dailyOriginRef.current }));
  }

  const puzzleTarget = puzzleReturnTarget({ mode, dailyOrigin });
  const puzzleBackLabel =
    puzzleTarget === "town"
      ? `Back to ${storyTown(mode === "levels" ? townOfLevel(levelId) : hubTown).name}`
      : originBackLabel(puzzleTarget);

  const gameMenu = menuOpen && (
    <GameMenu
      muted={muted}
      dailyDone={doneToday}
      surgeDot={showSurgeDot}
      onDaily={() => beginDaily(captureOrigin({ screen: screenRef.current, mode: modeRef.current }))}
      onSurge={openSurge}
      onToggleSound={() => setMuted((value) => !value)}
      onGuide={() => {
        setGuide(true);
        setLesson(1);
        setSurgeOpen(false);
        setScreen("puzzle");
      }}
      onReplayIntro={replayIntro}
      adsRemoved={adsRemoved}
      onRemoveAds={() => setRemoveOffer(true)}
      onRestorePurchases={isIosApp() || isAndroidApp() ? restorePurchases : undefined}
      onRate={isReviewAvailable() ? () => void rateApp() : undefined}
      onShare={onShare}
      reminderOn={reminder.enabled}
      onToggleReminder={
        reminderSupported() ? () => (reminder.enabled ? turnOffReminder() : void turnOnReminder()) : undefined
      }
      onPrivacySettings={privacyOptions ? () => void showPrivacyOptions() : undefined}
      onClose={() => setMenuOpen(false)}
    />
  );

  const holdGloveboxToast =
    menuOpen ||
    rallyOpen ||
    calendarOpen ||
    reminderOffer ||
    removeOffer ||
    pickerOpen ||
    (screen === "town" && cardBuilding !== null && !wide) ||
    gloveboxOpen !== null ||
    exitConfirm ||
    adStep !== null ||
    lesson !== null ||
    intro !== null ||
    Boolean(moment) ||
    qaArrival !== null ||
    interstitialLevel !== null ||
    gloveboxBlockedBySurge(surgeOpen, surgePhase);

  const gloveboxView = gloveboxDemo
    ? demoGlovebox({ ...glovebox, finish: demoFinish }, rally.stamps)
    : { state: glovebox, stamps: rally.stamps };
  const boardFinish = gloveboxView.state.finish;
  const gloveboxUnread = gloveboxDemo ? !demoSeen : hasUnread(glovebox);

  return (
    <div
      className="path-connect min-h-dvh"
      data-style="cozy"
      data-theme={theme.id}
      data-screen={screen}
      data-finish={boardFinish === DEFAULT_FINISH ? undefined : boardFinish}
      data-banner={(BOTTOM_BANNER_ACTIVE && !adsRemoved) || undefined}
    >
      {surgeOpen && (
        <Suspense fallback={null}>
          <SurgeMode
            muted={muted}
            adsRemoved={adsRemoved}
            gauge={PIPE_GAUGE}
            renderSource={(id) => <SourceGlyph theme={id} />}
            renderNode={surgeNode}
            onExit={exitSurge}
            backLabel={originBackLabel(surgeOrigin)}
            onGlovebox={() => openGlovebox()}
            gloveboxUnread={gloveboxUnread}
            menuOpen={menuOpen}
            onToggleMenu={() => {
              setPickerOpen(false);
              setMenuOpen((open) => !open);
            }}
            menu={gameMenu}
            onPhase={onSurgePhase}
            onRemoveAds={() => setRemoveOffer(true)}
            backRef={surgeBackRef}
            rallyStrip={rallyStrip}
            onBoardCleared={awardSurgeRallyBoard}
            finish={boardFinish}
          />
        </Suspense>
      )}
      {!surgeOpen && screen === "town" && (
        <TownHub
          town={hubTown}
          completed={completed}
          openAll={openAll}
          wide={wide}
          card={cardBuilding !== null ? storyBuilding(cardBuilding) : null}
          dailyDone={doneToday}
          menuOpen={menuOpen}
          menu={gameMenu}
          onSelectBuilding={(building) => setCardBuilding(building.number)}
          onCloseCard={() => setCardBuilding(null)}
          onPlay={playLevel}
          onNextJob={playNextJob}
          onOpenRoad={openRoad}
          onDaily={openDaily}
          onSurge={openSurge}
          surgeDot={showSurgeDot}
          onGlovebox={() => openGlovebox()}
          gloveboxDot={gloveboxUnread}
          onToggleMenu={() => {
            setPickerOpen(false);
            setMenuOpen((open) => !open);
          }}
          rallyStrip={rallyStrip}
        />
      )}
      {!surgeOpen && screen === "road" && (
        <RoadScreen
          completed={completed}
          town={hubTown}
          onOpenTown={(town) => openTown(town)}
          onBack={() => openTown(hubTown)}
          onNextJob={playNextJob}
          rallyStrip={rallyStrip}
          dailyDone={doneToday}
          onDaily={openDaily}
          onSurge={openSurge}
          surgeDot={showSurgeDot}
          onGlovebox={() => openGlovebox()}
          gloveboxDot={gloveboxUnread}
          menuOpen={menuOpen}
          onToggleMenu={() => {
            setPickerOpen(false);
            setMenuOpen((open) => !open);
          }}
          menu={gameMenu}
        />
      )}
      {!surgeOpen && screen === "puzzle" && (
      <main
        className="pc-shell"
        data-phase={phase}
        data-level={levelId}
        data-mode={mode}
        data-size={level.size}
        data-rows={level.rows}
        data-celebrate={celebrate > 0 || undefined}
        data-golden-spark={sparkTrail || undefined}
      >
        <h1 className="sr-only">Path Connect · {theme.title}</h1>
        <header className="pc-top" data-chrome="shared" data-daily={showDailyReminder ? "go" : undefined}>
          <AppTopBar
            onBack={leavePuzzle}
            backLabel={puzzleBackLabel}
            mark={<ThemeMark theme={theme.id} />}
            title={
              <h2 className="pc-level-name">
                <span className="pc-level-title">
                  {mode === "daily" ? `Daily · ${formatDateKey(todayKey)}` : jobName(levelId)}
                </span>
                {mode === "levels" && levelUnlock && <span className="pc-new">New: {levelUnlock}</span>}
              </h2>
            }
            subtitle={
              <p className="pc-level-sub">
                {mode === "daily"
                  ? stats.bestSeconds !== null && stats.bestTurns !== null
                    ? `Best ${formatClock(stats.bestSeconds)} · ${stats.bestTurns} turns`
                    : "Same board for everyone today."
                  : `${storyBuilding(buildingOfLevel(levelId)).name} · ${storyTown(townOfLevel(levelId)).name}`}
              </p>
            }
            gloveboxUnread={gloveboxUnread}
            onGlovebox={() => openGlovebox()}
            menuOpen={menuOpen}
            onToggleMenu={() => {
              setPickerOpen(false);
              setMenuOpen((open) => !open);
            }}
            menu={gameMenu}
          />
          {showDailyReminder && (
            <button
              type="button"
              className="pc-daily-ready pc-daily-go"
              aria-label={
                stats.streak > 0
                  ? `Play today's Daily. Your streak is ${stats.streak} ${stats.streak === 1 ? "day" : "days"}.`
                  : "Play today's Daily"
              }
              onClick={() => beginDaily("campaign")}
            >
              <span className="pc-daily-go-title">
                Today's Daily is ready
                <ArrowRight aria-hidden="true" />
              </span>
              {stats.streak > 0 ? (
                <span className="pc-daily-go-streak">
                  <Flame aria-hidden="true" />
                  {stats.streak}-day streak · keep it going
                </span>
              ) : (
                <span className="pc-daily-go-streak">Tap to play · new board every day</span>
              )}
            </button>
          )}
          <div className="pc-hud">
            <div className="pc-meter" aria-label={`${fed.size} of ${nodeTotal} ${nodeWord} connected`}>
              <NodeGlyph theme={theme.id} on={fed.size > 0} />
              <span className="pc-meter-track">
                <span className="pc-meter-fill" style={{ width: `${meter}%` }} />
              </span>
              <span className="pc-meter-count tabular">
                {fed.size} / {nodeTotal}
              </span>
            </div>
            <p className="pc-hud-stats tabular">
              {mode === "daily" ? (
                <span className="pc-timer" role="timer" aria-label={`Time ${formatClock(elapsed)}`}>
                  <Timer aria-hidden="true" />
                  {formatClock(elapsed)}
                </span>
              ) : (
                <button
                  type="button"
                  className="pc-level-pick"
                  aria-haspopup="dialog"
                  aria-expanded={pickerOpen}
                  aria-label={`Job ${((levelId - 1) % 8) + 1} of 8. Open the ${storyBuilding(buildingOfLevel(levelId)).name} building card`}
                  onClick={() => {
                    setMenuOpen(false);
                    if (celebrationPending()) {
                      continueAfterWin();
                      return;
                    }
                    const openPicker = () => setPickerOpen(true);
                    if (holdForInterstitial(openPicker)) return;
                    setPickerOpen((open) => !open);
                  }}
                >
                  Job {((levelId - 1) % 8) + 1} of 8
                  <ChevronDown aria-hidden="true" />
                </button>
              )}
              <span className="text-pc-muted">
                {moves} {moves === 1 ? "turn" : "turns"}
              </span>
              {mode === "daily" && (
                <button
                  type="button"
                  className="pc-daily-ready pc-streak-chip"
                  data-milestone={streakMilestone(stats.streak) ? "" : undefined}
                  aria-haspopup="dialog"
                  aria-expanded={calendarOpen}
                  aria-label={`Streak ${stats.streak}, longest ${stats.longest}. Open the streak calendar`}
                  onClick={() => {
                    setMenuOpen(false);
                    setCalendarOpen(true);
                  }}
                >
                  <StreakWords current={stats.streak} longest={stats.longest} />
                  {freeze.available > 0 && <Snowflake className="pc-streak-freeze" aria-hidden="true" />}
                  <CalendarDays className="pc-streak-open" aria-hidden="true" />
                </button>
              )}
              {showVoltagePill && (
                <VoltagePill
                  current={streak.current}
                  tipOpen={voltageTip}
                  onToggle={() => setVoltageTip((open) => !open)}
                />
              )}
            </p>
          </div>
        </header>
        {rallyStrip}

        <div ref={stageRef} className="pc-stage">
        <div className="pc-scene pc-board-wrap" data-room={theme.id}>
          <Surroundings
            theme={theme.id}
            seed={mode === "daily" ? level.id * 31 + dayNumber(todayKey) : levelId}
            level={mode === "daily" ? 8 : levelId}
          />
          <div className="pc-tray">
          <FinishTrim finish={boardFinish} />
          <div
            ref={boardRef}
            className="pc-board"
            role="group"
            aria-label={mode === "daily" ? "Daily board" : `Campaign board, ${jobName(levelId)}`}
            style={{ "--pc-cols": level.cols } as CSSProperties}
          >
            {level.tiles.map((tile, index) => {
              const spin = spins[index] ?? tile.initial;
              const rotation = ((spin % 4) + 4) % 4;
              const { row, col } = rowCol(index, level.cols);
              const locked = phase !== "play" || tile.fixed;
              const powered = tile.role === "end" && fed.has(index);
              const hot = charged.has(index);
              const order = flowPath ? flowPath.indexOf(index) : -1;
              const openings = openingIds(
                cellMask({ kind: tile.kind, rotation, role: tile.role }),
              ).join("");
              const place = `row ${row + 1}, column ${col + 1}`;
              const label =
                tile.role === "start"
                  ? `Turn ${theme.source}, ${place}`
                  : tile.role === "end"
                    ? `${powered ? "Powered" : "Turn"} ${theme.node}, ${place}`
                    : tile.fixed
                      ? `Bolted pipe, ${place}`
                      : `Turn pipe, ${place}`;
              return (
                <button
                  key={`${level.id}-${index}`}
                  type="button"
                  className="pc-tile"
                  data-index={index}
                  data-role={tile.role}
                  data-openings={openings}
                  data-linked={linked.has(index)}
                  data-charged={hot}
                  data-fed={powered}
                  data-live={order >= 0}
                  data-fixed={tile.fixed || undefined}
                  data-nudge={nudged === index || undefined}
                  data-tap={tapFx?.index === index ? (tapFx.id % 2 === 0 ? "even" : "odd") : undefined}
                  data-energize={
                    energizeFx?.indices.has(index) ? (energizeFx.id % 2 === 0 ? "even" : "odd") : undefined
                  }
                  data-hint={(hintTile && hint?.index === index && hintLeft > 0) || undefined}
                  data-source-tip={(showSourceTip && index === sourceIndex) || undefined}
                  aria-disabled={locked}
                  aria-label={
                    hint?.index === index && hintLeft > 0
                      ? `${label}. Hint: ${hintLeft === 1 ? "one turn" : `${hintLeft} turns`}`
                      : label
                  }
                  style={
                    {
                      "--delay": order >= 0 ? `${order * 180}ms` : "0ms",
                      "--wave": order >= 0 ? `${Math.round(order * waveStep)}ms` : "0ms",
                    } as CSSProperties
                  }
                  onClick={() => onRotate(index)}
                >
                  <span className="pc-depth">
                    <span
                      className={motionOn ? "pc-spin" : "pc-spin pc-spin-off"}
                      style={{ transform: `rotate(${spin * 90}deg)` }}
                    >
                      <TileArt
                        kind={tile.kind}
                        conduit={theme.conduit}
                        live={order >= 0}
                        rotation={rotation}
                        gauge={PIPE_GAUGE}
                        hub={tile.role === "start" ? "start" : tile.role === "end" ? "end" : "plain"}
                      />
                    </span>
                  </span>
                  {tile.fixed && <span className="pc-bolts" aria-hidden="true" />}
                  {hintTile && hint?.index === index && hintLeft > 0 && (
                    <span className="pc-hint-badge tabular" aria-hidden="true">
                      <RotateCw />
                      {hintLeft}
                    </span>
                  )}
                  {tile.role === "start" && (
                    <span className="pc-mark pc-source">
                      <SourceGlyph theme={theme.id} />
                    </span>
                  )}
                  {tile.role === "end" && (
                    <span className={powered ? "pc-mark pc-plant is-fed" : "pc-mark pc-plant"}>
                      <NodeGlyph
                        theme={theme.id}
                        on={powered || order >= 0}
                        fixture={fixtureOf.get(index)}
                        color={fixtureColor[fixtureOf.get(index) ?? 0]}
                        phone={phoneColor[Math.floor((fixtureOf.get(index) ?? 0) / 4)]}
                        lamp={lampColor[Math.floor((fixtureOf.get(index) ?? 0) / 5)]}
                        sconce={sconceColor[Math.floor((fixtureOf.get(index) ?? 0) / 5)]}
                      />
                    </span>
                  )}
                </button>
              );
            })}
            {showSourceTip && <SourceTip index={sourceIndex} cols={level.cols} rows={level.rows} />}
            {tapFx?.lock && (
              <PowerLockBurst
                key={tapFx.id}
                index={tapFx.index}
                cols={level.cols}
                rows={level.rows}
              />
            )}
            {celebrate > 0 && flowPaths && (
              <ChargeRun key={celebrate} paths={flowPaths} boardRef={boardRef} />
            )}
            {celebrate > 0 && flowPath && (
              <span className="pc-sparkles" aria-hidden="true">
                {sparkleCells(flowPath).map((cell) => {
                  const { row, col } = rowCol(cell, level.cols);
                  return (
                    <span
                      key={`${celebrate}-${cell}`}
                      className="pc-sparkle"
                      style={
                        {
                          left: `${((col + 0.5) / level.cols) * 100}%`,
                          top: `${((row + 0.5) / level.rows) * 100}%`,
                          "--wave": `${Math.round(flowPath.indexOf(cell) * waveStep)}ms`,
                        } as CSSProperties
                      }
                    />
                  );
                })}
              </span>
            )}
            {celebrate > 0 && phase === "won" && (
              <span key={`burst-${celebrate}`} className="pc-win-burst" aria-hidden="true">
                <Suspense fallback={null}>
                  <JobSparkleBurst animated count={6} />
                </Suspense>
              </span>
            )}
            {callout && (
              <span className="pc-win-callout" data-tone={callout.tone}>
                <Sparkles aria-hidden="true" />
                {callout.text}
              </span>
            )}
            {phase === "won" && mode === "levels" && streakReward && (
              <span className="pc-win-callout pc-streak-callout" data-tone="streak">
                <Zap aria-hidden="true" />
                {streakWinCallout(streakReward)}
              </span>
            )}
            {phase === "won" && <RallyCallouts lines={rallyCallouts} />}
            {phase === "won" && (
              <>
                <span className="pc-flash" aria-hidden="true" />
                <span className="pc-flash pc-flash-late" aria-hidden="true" />
              </>
            )}
          </div>
          </div>
        </div>

        <nav className="pc-phone-bar" aria-label="Board tools">
          <button type="button" className="pc-pill" data-action="undo" disabled={!canUndo} onClick={undo}>
            <Undo2 aria-hidden="true" />
            Undo
          </button>
          <button type="button" className="pc-pill" data-action="restart" onClick={restart}>
            <RotateCcw aria-hidden="true" />
            Restart
          </button>
          <button
            type="button"
            className="pc-pill pc-hint"
            data-action="hint"
            data-offer={offer}
            aria-label={hintLabel}
            disabled={phase !== "play"}
            onClick={onHint}
          >
            <Lightbulb aria-hidden="true" />
            Hint
            {offer === "ad" && <span className="pc-hint-tag">Ad</span>}
            {hintCopy.showFree && hintCopy.bankCount !== null && <span className="pc-hint-tag">Free</span>}
            {hintCopy.bankCount !== null && <span className="pc-hint-tag pc-hint-bank">{hintCopy.bankCount}</span>}
            {offer === "none" && hintCopy.bankCount === null && <span className="pc-hint-tag">0 left</span>}
          </button>
        </nav>

        {adStep && (
          <RewardedHint
            step={adStep}
            seconds={rewardedAds.placeholderSeconds}
            placeholder={rewardedAds.placeholder}
            onWatch={watchAd}
            onDecline={declineAd}
          />
        )}

        {lesson && (
          <PowerLesson
            step={lesson}
            theme={theme}
            tip={guide ? lessonCopy(theme).turnTip : undefined}
            onNext={() => setLesson(2)}
            onDone={() => {
              markOnboarded();
              setLesson(null);
              setGuide(false);
            }}
          />
        )}
        </div>

        {showHintNudge && (
          <button type="button" className="pc-hint-nudge" onClick={onHint}>
            Need a hint?
          </button>
        )}

        <footer ref={footerRef} className="pc-bottom" data-idle={(phase === "play" && !note) || undefined}>
          {phase === "won" && mode === "daily" && result && (
            <DailyResult
              result={result}
              stats={stats}
              freezeNews={freezeNews}
              rallyCallouts={rallyCallouts}
              onShare={onShareDaily}
              onCalendar={() => setCalendarOpen(true)}
            />
          )}
          <p className="pc-status pc-tip text-sm text-pretty" aria-live="polite">
            <NodeGlyph theme={theme.id} on={phase === "won"} />
            <span>
              {phase === "won" ? (
                <>
                  <span className="font-semibold text-pc-flow">
                    {mode === "daily" ? "Challenge complete. " : `${callout?.text ?? "Level complete"}. `}
                  </span>
                  {streakReward && mode === "levels" ? (
                    <span className="pc-streak-win-badge">{streakWinCallout(streakReward)} </span>
                  ) : null}
                  {phase === "won" && rallyCallouts.length > 0 ? (
                    <span className="pc-rally-win-badge">{rallyCallouts.join(" ")} </span>
                  ) : null}
                  <span className="text-pc-muted">{status}</span>
                </>
              ) : (
                <span className="text-pc-muted">{status ?? theme.rule}</span>
              )}
            </span>
          </p>

          <div className="pc-actions">
            <Button type="button" variant="ghost" className="pc-tool" disabled={!canUndo} onClick={undo}>
              <Undo2 />
              Undo
            </Button>
            <Button type="button" variant="ghost" className="pc-tool" onClick={restart}>
              <RotateCcw />
              Restart
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="pc-tool pc-hint"
              data-offer={offer}
              aria-label={hintLabel}
              disabled={phase !== "play"}
              onClick={onHint}
            >
              <Lightbulb />
              Hint
              {offer === "ad" && <span className="pc-hint-tag">Ad</span>}
              {hintCopy.showFree && hintCopy.bankCount !== null && <span className="pc-hint-tag">Free</span>}
              {hintCopy.bankCount !== null && <span className="pc-hint-tag pc-hint-bank">{hintCopy.bankCount}</span>}
              {offer === "none" && hintCopy.bankCount === null && <span className="pc-hint-tag">0 left</span>}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="pc-tool"
              onClick={() => {
                setGuide(true);
                setLesson(1);
              }}
            >
              <CircleHelp />
              How to play
            </Button>
            {jobWin && (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  className="pc-next pc-next-alt"
                  data-action="continue"
                  onClick={continueAfterWin}
                >
                  See building
                </Button>
                <Button type="button" className="pc-next" data-action="next-job" onClick={playNextJob}>
                  Next job
                  <ArrowRight />
                </Button>
              </>
            )}
            {phase === "won" && mode === "levels" && !jobWin && (
              <Button type="button" className="pc-next" data-action="continue" onClick={continueAfterWin}>
                Continue
                <ArrowRight />
              </Button>
            )}
            {showSurgeWinNudge && (
              <Button
                type="button"
                variant="ghost"
                className="pc-next pc-next-alt pc-surge-nudge"
                data-action="try-surge"
                onClick={trySurgeFromWin}
              >
                ⚡ Try Power Surge — 60s Arcade Mode
              </Button>
            )}
            {phase === "won" && mode === "daily" && (
              <Button type="button" className="pc-next" onClick={startDaily}>
                Practice again
                <ArrowRight />
              </Button>
            )}
          </div>
        </footer>
      </main>
      )}
      {pickerOpen && (
        <BuildingCardSheet
          building={storyBuilding(buildingOfLevel(levelId))}
          completed={completed}
          current={mode === "levels" && screen === "puzzle" ? levelId : null}
          openAll={openAll}
          onPlay={playLevel}
          onOpenTown={leavePuzzle}
          onOpenRoad={() => {
            if (celebrationPending()) continueAfterWin();
            else openRoad();
          }}
          onClose={() => setPickerOpen(false)}
        />
      )}
      {intro === "welcome" && <WelcomeCard onStart={() => finishIntro(false)} onSkip={() => finishIntro(true)} />}
      {intro === "full" && <OpeningIntro onDone={finishIntro} />}
      {rallyOpen && rallyActive && (
        <RallyModal rally={rally} now={rallyNow} onClose={() => setRallyOpen(false)} />
      )}
      {gloveboxOpen && !gloveboxBlockedBySurge(surgeOpen, surgePhase) && (
        <GloveboxSheet
          state={gloveboxView.state}
          stamps={gloveboxView.stamps}
          snapshot={gloveboxSnap ?? gloveboxSnapshot()}
          fresh={gloveboxOpen.fresh}
          demo={gloveboxDemo}
          initialTab={gloveboxOpen.tab}
          onEquip={equipBoardFinish}
          onClose={() => setGloveboxOpen(null)}
        />
      )}
      {gloveboxToast && !holdGloveboxToast && (
        <GloveboxToast toast={gloveboxToast} onAction={onGloveboxToastAction} onClose={() => setGloveboxToast(null)} />
      )}
      {calendarOpen && (
        <DailyCalendar
          stats={stats}
          freeze={freeze}
          today={todayKey}
          onShare={doneToday ? onShareDaily : undefined}
          onClose={() => setCalendarOpen(false)}
        />
      )}
      {moment && (
        <MomentView
          key={`${momentIndex}-${moment.kind}`}
          moment={moment}
          handlers={{
            onContinue: nextMoment,
            onNextJob: () => finishMoments(playNextJob),
            onSkip: skipMoment,
            more: momentIndex < moments.length - 1,
            nextLevel: nextJobLevel(completed),
          }}
        />
      )}
      {qaArrival !== null && (
        <TownArrival
          key={qaArrival}
          town={qaArrival}
          onDone={() => {
            setQaArrival(null);
            openTown(qaArrival);
          }}
          onSkip={() => {
            trackTown("town_arrival_skipped", { town: qaArrival });
            setQaArrival(null);
            openTown(qaArrival);
          }}
        />
      )}
      {QaSwitcher && (
        <Suspense fallback={null}>
          <QaSwitcher
            completed={completed}
            onPreset={qaPreset}
            onIntro={replayIntro}
            onArrival={(town) => {
              closeTownPanels();
              trackTown("town_arrival_shown", { town });
              setQaArrival(town);
            }}
            onCeremony={(town) => {
              closeTownPanels();
              const last = town * LEVELS_PER_TOWN;
              const plan = celebrationPlan(last, last, EMPTY_TOWN_FLAGS);
              setMomentIndex(0);
              setMoments(plan.moments.filter((m) => m.kind !== "building"));
            }}
            onResetFlags={() => saveTownFlags(EMPTY_TOWN_FLAGS)}
          />
        </Suspense>
      )}
      {interstitialLevel !== null && (
        <InterstitialPlaceholder levelId={interstitialLevel} onClose={finishInterstitial} />
      )}
      {reminderOffer && <ReminderOffer onAnswer={answerReminderOffer} />}
      {removeOffer && (
        <RemoveAdsOffer
          onBuy={buyRemoveAds}
          onRestore={isIosApp() || isAndroidApp() ? restorePurchases : undefined}
          onClose={() => setRemoveOffer(false)}
        />
      )}
      {exitConfirm && (
        <ExitConfirm onCancel={() => setExitConfirm(false)} onExit={() => void exitAndroidApp()} />
      )}
    </div>
  );
}

/** A Surge board's node, painted like the campaign's: the board number picks the pastels. */
function surgeNode({ theme, on, fixture, levelId, total }: SurgeNodeArgs) {
  const lamps = lampColors(levelId, Math.ceil(total / 5));
  const sconces = sconceColors(levelId, Math.floor(total / 5), lamps.slice(0, Math.floor((total + 3) / 5)));
  return (
    <NodeGlyph
      theme={theme}
      on={on}
      fixture={fixture}
      color={fixtureColors(levelId, total)[fixture]}
      phone={phoneColors(levelId, Math.ceil(total / 4))[Math.floor(fixture / 4)]}
      lamp={lamps[Math.floor(fixture / 5)]}
      sconce={sconces[Math.floor(fixture / 5)]}
    />
  );
}

function ExitConfirm({ onCancel, onExit }: { onCancel: () => void; onExit: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="pc-ad-scrim">
      <section className="pc-ad" role="dialog" aria-modal="true" aria-labelledby="pc-exit-title">
        <h3 id="pc-exit-title" className="pc-ad-title">
          Exit Path Connect?
        </h3>
        <div className="pc-ad-actions">
          <Button autoFocus type="button" variant="ghost" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" className="pc-ad-watch" onClick={onExit}>
            Exit
          </Button>
        </div>
      </section>
    </div>
  );
}

interface LessonTile {
  kind: Level["tiles"][number]["kind"];
  rotation: number;
  role: "start" | "end" | "play";
  /** Steps from the source along the lit path, or -1 for a pipe off the path. */
  order: number;
}

/**
 * Three by two: the source feeds a tee, which branches to one node on the
 * right and, through a corner, to a second node below it. The last tile is
 * the second node, which step two first points at the back of the first node.
 */
const LESSON_TILES: readonly LessonTile[] = [
  { kind: "cap", rotation: 1, role: "start", order: 0 },
  { kind: "tee", rotation: 1, role: "play", order: 1 },
  { kind: "cap", rotation: 3, role: "end", order: 2 },
  { kind: "corner", rotation: 0, role: "play", order: -1 },
  { kind: "corner", rotation: 0, role: "play", order: 2 },
  { kind: "cap", rotation: 3, role: "end", order: 3 },
];
const LESSON_STEP_MS = 260;
const LESSON_TURN_AT = 1700;

/** With `tip`, the lesson reopens from the menu as a guide and shows the turning rule too. */
function PowerLesson({
  step,
  theme,
  tip,
  onNext,
  onDone,
}: {
  step: 1 | 2;
  theme: CircuitTheme;
  tip?: string;
  onNext: () => void;
  onDone: () => void;
}) {
  const copy = lessonCopy(theme);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDone();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDone]);

  return (
    <div className="pc-ad-scrim">
      <section
        className="pc-ad pc-lesson"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pc-lesson-title"
        aria-describedby="pc-lesson-body"
      >
        <p className="pc-lesson-step">
          <span className="sr-only">Step {step} of 2</span>
          <span className="pc-lesson-dot" data-on={step === 1 || undefined} aria-hidden="true" />
          <span className="pc-lesson-dot" data-on={step === 2 || undefined} aria-hidden="true" />
        </p>
        <LessonBoard key={step} step={step} theme={theme.id} />
        {step === 1 ? (
          <>
            <h3 id="pc-lesson-title" className="pc-ad-title">
              {copy.title1}
            </h3>
            <p id="pc-lesson-body" className="pc-ad-body">
              {copy.body1}
            </p>
            <p className="pc-lesson-note">
              <span className="pc-lesson-icon" aria-hidden="true">
                <SourceGlyph theme={theme.id} />
              </span>
              {copy.note1}
            </p>
            {tip && (
              <p className="pc-lesson-tip">
                <RotateCw aria-hidden="true" />
                {tip}
              </p>
            )}
          </>
        ) : (
          <>
            <h3 id="pc-lesson-title" className="pc-ad-title">
              {copy.title2}
            </h3>
            <p id="pc-lesson-body" className="pc-ad-body">
              {copy.body2}
            </p>
            <p className="pc-lesson-note">
              <span className="pc-lesson-icon pc-lesson-stop-icon" aria-hidden="true">
                <Ban />
              </span>
              {copy.note2}
            </p>
          </>
        )}
        <div className="pc-ad-actions">
          {step === 1 ? (
            <>
              <Button key="skip" type="button" variant="ghost" onClick={onDone}>
                {tip ? "Close" : "Skip"}
              </Button>
              <Button key="next" autoFocus type="button" className="pc-ad-watch" onClick={onNext}>
                Next
                <ArrowRight />
              </Button>
            </>
          ) : (
            <Button key="start" autoFocus type="button" className="pc-ad-watch" onClick={onDone}>
              {tip ? "Back to the board" : "Start playing"}
              <ArrowRight />
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

function LessonBoard({ step, theme }: { step: 1 | 2; theme: ThemeId }) {
  const [elapsed, setElapsed] = useState(0);
  const motion = !prefersReducedMotion();
  const end = step === 1 ? 300 + 4 * LESSON_STEP_MS : LESSON_TURN_AT + 4 * LESSON_STEP_MS;

  useEffect(() => {
    const started = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now() - started;
      setElapsed(now);
      if (now >= end) window.clearInterval(id);
    }, 60);
    return () => window.clearInterval(id);
  }, [end]);

  const turns = step === 1 ? 3 : elapsed < LESSON_TURN_AT ? 0 : Math.min(3, 1 + Math.floor((elapsed - LESSON_TURN_AT) / LESSON_STEP_MS));
  const blocked = step === 2 && turns < 3;
  const lit = (tile: LessonTile, index: number) => {
    if (tile.order < 0) return false;
    if (index === 5 && step === 2) return turns === 3 && elapsed >= LESSON_TURN_AT + 3 * LESSON_STEP_MS;
    return elapsed >= 300 + tile.order * LESSON_STEP_MS;
  };

  return (
    <div className="pc-lesson-board pc-tray" aria-hidden="true">
      <div className="pc-board" style={{ "--pc-cols": 3 } as CSSProperties}>
        {LESSON_TILES.map((tile, index) => {
          const rotation = index === 5 ? (step === 1 ? 3 : turns) : tile.rotation;
          const on = lit(tile, index);
          return (
            <span
              key={index}
              className="pc-tile"
              data-role={tile.role}
              data-live={on}
              data-charged={on}
              data-fed={tile.role === "end" && on}
              data-spot={(step === 1 && tile.role === "start") || undefined}
            >
              <span className="pc-depth">
                <span
                  className={motion ? "pc-spin" : "pc-spin pc-spin-off"}
                  style={{ transform: `rotate(${rotation * 90}deg)` }}
                >
                  <TileArt
                    kind={tile.kind}
                    conduit="pipe"
                    gauge={PIPE_GAUGE}
                    live={on}
                    rotation={rotation}
                    hub={tile.role === "start" ? "start" : tile.role === "end" ? "end" : "plain"}
                  />
                </span>
              </span>
              {tile.role === "start" && (
                <span className="pc-mark pc-source">
                  <SourceGlyph theme={theme} />
                </span>
              )}
              {tile.role === "end" && (
                <span className={on ? "pc-mark pc-plant is-fed" : "pc-mark pc-plant"}>
                  <NodeGlyph theme={theme} on={on} />
                </span>
              )}
            </span>
          );
        })}
        {blocked && (
          <span className="pc-lesson-stop">
            <Ban />
          </span>
        )}
      </div>
    </div>
  );
}

function InterstitialPlaceholder({ levelId, onClose }: { levelId: number; onClose: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="pc-ad-scrim">
      <section className="pc-ad" role="dialog" aria-modal="true" aria-labelledby="pc-interstitial-title" aria-describedby="pc-interstitial-body">
        <h3 id="pc-interstitial-title" className="pc-ad-title">
          Ad placeholder
        </h3>
        <p id="pc-interstitial-body" className="pc-ad-body">
          An interstitial would play after level {levelId}. The ad network is not connected yet.
        </p>
        <div className="pc-ad-actions">
          <Button autoFocus type="button" className="pc-ad-watch" onClick={onClose}>
            Continue
          </Button>
        </div>
      </section>
    </div>
  );
}

function RemoveAdsOffer({
  onBuy,
  onRestore,
  onClose,
}: {
  onBuy: () => void;
  onRestore?: () => void;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="pc-ad-scrim">
      <section className="pc-ad" role="dialog" aria-modal="true" aria-labelledby="pc-remove-ads-title" aria-describedby="pc-remove-ads-body">
        <h3 id="pc-remove-ads-title" className="pc-ad-title">
          Remove ads
        </h3>
        <p id="pc-remove-ads-body" className="pc-ad-body">
          One time, {REMOVE_ADS_PRICE}. Breaks between levels stay off on this device, and Power Surge includes a free Overtime on every run.
        </p>
        <div className="pc-ad-actions">
          <Button type="button" variant="ghost" onClick={onClose}>
            Not now
          </Button>
          <Button autoFocus type="button" className="pc-ad-watch" onClick={onBuy}>
            Remove ads · {REMOVE_ADS_PRICE}
          </Button>
        </div>
        {onRestore && (
          <div className="pc-ad-actions">
            <Button type="button" variant="ghost" onClick={onRestore}>
              Restore purchases
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}

function RewardedHint({
  step,
  seconds,
  placeholder,
  onWatch,
  onDecline,
}: {
  step: "offer" | "playing";
  seconds: number;
  placeholder: boolean;
  onWatch: () => void;
  onDecline: () => void;
}) {
  const [left, setLeft] = useState(seconds);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDecline();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onDecline]);

  useEffect(() => {
    if (step !== "playing") return;
    const started = performance.now();
    setLeft(seconds);
    const id = window.setInterval(() => {
      setLeft(Math.max(0, Math.ceil(seconds - (performance.now() - started) / 1000)));
    }, 200);
    return () => window.clearInterval(id);
  }, [step, seconds]);

  return (
    <div className="pc-ad-scrim">
      <section
        className="pc-ad"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pc-ad-title"
        aria-describedby="pc-ad-body"
      >
        {step === "offer" ? (
          <>
            <h3 id="pc-ad-title" className="pc-ad-title">
              Want one more hint?
            </h3>
            <p id="pc-ad-body" className="pc-ad-body">
              Your free hint is used. Watch a short ad to light up one more tile.
            </p>
            <div className="pc-ad-actions">
              <Button type="button" variant="ghost" onClick={onDecline}>
                No thanks
              </Button>
              <Button autoFocus type="button" className="pc-ad-watch" onClick={onWatch}>
                Watch ad
              </Button>
            </div>
          </>
        ) : (
          <>
            <h3 id="pc-ad-title" className="pc-ad-title">
              {placeholder ? "Ad placeholder" : "Ad playing"}
            </h3>
            <p id="pc-ad-body" className="pc-ad-body">
              {placeholder
                ? "Rewarded ads are not connected yet. Your hint arrives when this finishes."
                : "Your hint arrives when the ad finishes."}
            </p>
            <div className="pc-ad-meter" aria-hidden="true">
              <span style={{ width: `${((seconds - left) / seconds) * 100}%` }} />
            </div>
            <p className="pc-ad-count tabular" aria-live="polite">
              {left > 0 ? `${left} s left` : "Done"}
            </p>
            <div className="pc-ad-actions">
              <Button autoFocus type="button" variant="ghost" onClick={onDecline}>
                Close, skip hint
              </Button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

/**
 * The charge bead that runs the finished circuit. It keeps its own state, so
 * each frame re-renders only the bead and its trail, not the whole board.
 */
function ChargeRun({
  paths: allPaths,
  boardRef,
}: {
  paths: readonly number[][];
  boardRef: RefObject<HTMLDivElement | null>;
}) {
  const [charge, setCharge] = useState<Charge | null>(null);

  useEffect(() => {
    const paths = allPaths.filter((path) => path.length > 1);
    if (paths.length === 0) return;
    let frame = 0;
    let cancelled = false;
    let centers = measureCenters(boardRef.current);
    const started = performance.now();
    const spans = paths.map((path) => path.length - 1);
    const total = spans.reduce((sum, span) => sum + span, 0);
    const duration = Math.min(800, Math.max(450, total * 30));
    const tick = (now: number) => {
      if (cancelled) return;
      const t = Math.min(1, (now - started) / duration);
      const eased = t * t * (3 - 2 * t);
      let remain = eased * total;
      let path = paths[0]!;
      for (let index = 0; index < paths.length; index++) {
        const span = spans[index]!;
        path = paths[index]!;
        if (remain <= span || index === paths.length - 1) break;
        remain -= span;
      }
      const step = Math.min(path.length - 2, Math.floor(remain));
      const along = Math.min(1, remain - step);
      const from = centers[path[step]!];
      const to = centers[path[step + 1]!];
      if (from && to) {
        const head = {
          x: from.x + (to.x - from.x) * along,
          y: from.y + (to.y - from.y) * along,
        };
        setCharge((prev) => ({
          head,
          trail: prev ? [prev.head, ...prev.trail].slice(0, 22) : [],
        }));
      }
      if (t < 1) frame = requestAnimationFrame(tick);
      else setCharge(null);
    };
    frame = requestAnimationFrame(tick);
    const observer = new ResizeObserver(() => {
      centers = measureCenters(boardRef.current);
    });
    if (boardRef.current) observer.observe(boardRef.current);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [allPaths, boardRef]);

  if (!charge) return null;
  return (
    <>
      {charge.trail.map((point, index) => (
        <span
          key={index}
          className="pc-bead pc-bead-trail"
          style={{
            transform: `translate(${point.x}px, ${point.y}px) translate(-50%, -50%)`,
            opacity: Math.max(0.15, 0.85 - index * 0.05),
          }}
        />
      ))}
      <span
        className="pc-bead"
        style={{
          transform: `translate(${charge.head.x}px, ${charge.head.y}px) translate(-50%, -50%)`,
        }}
      />
    </>
  );
}

const LOCK_SPARKS = [0, 1, 2, 3, 4] as const;

/** Brief golden ring and radial sparks on the tile that just locked new power. */
function PowerLockBurst({
  index,
  cols,
  rows,
}: {
  index: number;
  cols: number;
  rows: number;
}) {
  const { row, col } = rowCol(index, cols);
  return (
    <span
      className="pc-lock-burst"
      aria-hidden="true"
      style={
        {
          left: `${((col + 0.5) / cols) * 100}%`,
          top: `${((row + 0.5) / rows) * 100}%`,
        } as CSSProperties
      }
    >
      <span className="pc-lock-ring" />
      {LOCK_SPARKS.map((spark) => (
        <span key={spark} className="pc-lock-spark" style={{ "--i": spark } as CSSProperties} />
      ))}
    </span>
  );
}

/** A few evenly spaced path cells for sparkles, so the effect stays light. */
function sparkleCells(path: readonly number[]): number[] {
  const count = Math.min(7, path.length);
  if (count === 0) return [];
  const step = path.length / count;
  return Array.from({ length: count }, (_, index) => path[Math.floor(index * step + step / 2)]!);
}

function turnsLabel(turns: number): string {
  return `${turns} ${turns === 1 ? "turn" : "turns"}`;
}

function VoltagePill({
  current,
  tipOpen,
  onToggle,
}: {
  current: number;
  tipOpen: boolean;
  onToggle: () => void;
}) {
  const tier = voltageTier(current);
  const label = voltagePillLabel(current);
  return (
    <span className="pc-voltage-wrap">
      <button
        type="button"
        className="pc-voltage-pill"
        data-tier={tier}
        aria-label={label}
        title="Clean solves in a row · +1 Free Hint every 5"
        aria-expanded={tipOpen}
        onClick={onToggle}
      >
        <Zap aria-hidden="true" />
        <span className="tabular">{current}</span>
      </button>
      {tipOpen && (
        <span className="pc-voltage-tip" role="status">
          Clean solves in a row · +1 Free Hint every 5
        </span>
      )}
    </span>
  );
}

function StreakWords({ current, longest, stacked = false }: { current: number; longest: number; stacked?: boolean }) {
  const milestone = streakMilestone(current);
  return (
    <>
      {milestone ? <span className="pc-streak-hit">{milestone}-day streak!</span> : `Streak ${current}`}
      {stacked ? <span className="pc-streak-best">Longest {longest}</span> : ` · Longest ${longest}`}
    </>
  );
}

function dailyCheer(result: DailyFinish): string {
  if (result.newBestTime && result.newBestTurns) return "New best time and fewest turns.";
  if (result.newBestTime) return "New best time.";
  if (result.newBestTurns) return "New best for fewest turns.";
  return "Solid run. Come back tomorrow to beat your bests.";
}

function DailyResult({
  result,
  stats,
  freezeNews,
  rallyCallouts,
  onShare,
  onCalendar,
}: {
  result: DailyFinish;
  stats: DailyStats;
  freezeNews: "earned" | "protected" | null;
  rallyCallouts?: readonly string[];
  onShare: () => void;
  onCalendar: () => void;
}) {
  const [wait, setWait] = useState(() => untilNextDaily(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setWait(untilNextDaily(new Date())), 30_000);
    return () => window.clearInterval(id);
  }, []);
  const cells = [
    {
      label: "Time",
      value: formatClock(result.run.seconds),
      isNew: result.newBestTime,
      best: stats.bestSeconds === null ? null : formatClock(stats.bestSeconds),
    },
    {
      label: "Turns",
      value: String(result.run.turns),
      isNew: result.newBestTurns,
      best: stats.bestTurns === null ? null : String(stats.bestTurns),
    },
  ];
  return (
    <section className="pc-daily-result" aria-label="Daily result">
      {rallyCallouts && rallyCallouts.length > 0 && (
        <p className="pc-rally-win-badge">{rallyCallouts.join(" ")}</p>
      )}
      {cells.map((cell) => (
        <div key={cell.label} className="pc-daily-stat" data-new={cell.isNew || undefined}>
          <span className="pc-daily-label">{cell.label}</span>
          <span className="pc-daily-value tabular">{cell.value}</span>
          <span className="pc-daily-best">
            {cell.isNew ? <span className="pc-new">New best</span> : cell.best ? `Best ${cell.best}` : null}
          </span>
        </div>
      ))}
      <p className="pc-daily-next pc-daily-streak" data-milestone={streakMilestone(stats.streak) ? "" : undefined}>
        <StreakWords current={stats.streak} longest={stats.longest} />
        <span className="pc-daily-wait">
          {" "}
          · Next board in <span className="tabular">{wait}</span>
        </span>
      </p>
      {freezeNews && (
        <p className="pc-daily-freeze">
          <Snowflake aria-hidden="true" />
          {freezeNews === "earned"
            ? "Streak freeze earned. It covers one missed day on its own."
            : "Your streak freeze saved a missed day."}
        </p>
      )}
      <div className="pc-daily-links">
        <button type="button" className="pc-daily-share" onClick={onShare}>
          <Share2 aria-hidden="true" />
          Share result
        </button>
        <button type="button" className="pc-daily-share pc-daily-cal" onClick={onCalendar}>
          <Flame aria-hidden="true" />
          Streak calendar
        </button>
      </div>
    </section>
  );
}

/** The one-time reminder offer after a finished Daily. Permission is only asked if the player says yes. */
function ReminderOffer({ onAnswer }: { onAnswer: (accept: boolean) => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onAnswer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onAnswer]);

  return (
    <div className="pc-ad-scrim">
      <section
        className="pc-ad pc-reminder-offer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pc-reminder-title"
        aria-describedby="pc-reminder-body"
      >
        <span className="pc-reminder-bell" aria-hidden="true">
          <Bell />
        </span>
        <h3 id="pc-reminder-title" className="pc-ad-title">
          Want a nudge for tomorrow's Daily?
        </h3>
        <p id="pc-reminder-body" className="pc-ad-body">
          One quiet reminder at 6 PM, only on days you haven't played yet. Turn it off anytime in the menu.
        </p>
        <div className="pc-ad-actions">
          <Button type="button" variant="ghost" onClick={() => onAnswer(false)}>
            Not now
          </Button>
          <Button autoFocus type="button" className="pc-ad-watch" onClick={() => onAnswer(true)}>
            <Bell aria-hidden="true" />
            Remind me
          </Button>
        </div>
      </section>
    </div>
  );
}

function GameMenu({
  muted,
  dailyDone,
  surgeDot,
  onDaily,
  onSurge,
  onToggleSound,
  onGuide,
  onReplayIntro,
  adsRemoved,
  onRemoveAds,
  onRestorePurchases,
  onRate,
  onShare,
  reminderOn,
  onToggleReminder,
  onPrivacySettings,
  onClose,
}: {
  muted: boolean;
  dailyDone: boolean;
  surgeDot?: boolean;
  onDaily: () => void;
  onSurge: () => void;
  onToggleSound: () => void;
  onGuide: () => void;
  onReplayIntro: () => void;
  adsRemoved: boolean;
  onRemoveAds: () => void;
  onRestorePurchases?: () => void;
  onRate?: () => void;
  onShare: () => void;
  reminderOn: boolean;
  onToggleReminder?: () => void;
  onPrivacySettings?: () => void;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // Bound once on open: the Daily timer re-renders often and must not steal focus.
  useEffect(() => {
    const onClose = () => closeRef.current();
    // Wide layouts hide the items that already have a button on the page, so skip anything not shown.
    const items = () =>
      [...(panelRef.current?.querySelectorAll<HTMLButtonElement>("[role^='menuitem']:not(:disabled)") ?? [])].filter(
        (item) => item.getClientRects().length > 0,
      );
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        document.querySelector<HTMLButtonElement>(".pc-menu-button")?.focus();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const list = items();
      if (list.length === 0) return;
      event.preventDefault();
      const at = list.indexOf(document.activeElement as HTMLButtonElement);
      const step = event.key === "ArrowDown" ? 1 : -1;
      list[(at + step + list.length) % list.length]?.focus();
    };
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if ((target as Element).closest?.(".pc-menu-button")) return;
      onClose();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    items()[0]?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  const pick = (action: () => void) => () => {
    onClose();
    action();
  };

  return (
    <div ref={panelRef} className="pc-menu" role="menu" aria-label="Settings">
      <button type="button" role="menuitem" onClick={pick(onDaily)}>
        <Play aria-hidden="true" />
        Play today's Daily
        {!dailyDone && <span className="pc-dot pc-menu-dot" aria-hidden="true" />}
      </button>
      <button type="button" role="menuitem" onClick={pick(onSurge)}>
        <Zap aria-hidden="true" />
        Power Surge
        {surgeDot && <span className="pc-surge-dot pc-menu-dot" aria-hidden="true" />}
      </button>
      <span className="pc-menu-rule" role="separator" />
      <button type="button" role="menuitemcheckbox" aria-checked={!muted} onClick={pick(onToggleSound)}>
        {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        {muted ? "Sound off" : "Sound on"}
      </button>
      <button type="button" role="menuitem" onClick={pick(onGuide)}>
        <CircleHelp aria-hidden="true" />
        How to play
      </button>
      {adsRemoved ? (
        <button type="button" role="menuitem" disabled>
          <Ban aria-hidden="true" />
          Ads removed
        </button>
      ) : (
        <button type="button" role="menuitem" onClick={pick(onRemoveAds)}>
          <Ban aria-hidden="true" />
          Remove ads
          <span className="pc-hint-tag">{REMOVE_ADS_PRICE}</span>
        </button>
      )}
      {onRestorePurchases && (
        <button type="button" role="menuitem" onClick={pick(onRestorePurchases)}>
          <RefreshCw aria-hidden="true" />
          Restore purchases
        </button>
      )}
      {onToggleReminder && (
        <button type="button" role="menuitemcheckbox" aria-checked={reminderOn} onClick={pick(onToggleReminder)}>
          {reminderOn ? <Bell aria-hidden="true" /> : <BellOff aria-hidden="true" />}
          {reminderOn ? "Daily reminder on" : "Daily reminder off"}
        </button>
      )}
      <button type="button" role="menuitem" onClick={pick(onReplayIntro)}>
        <CirclePlay aria-hidden="true" />
        Replay intro
      </button>
      {onRate && (
        <button type="button" role="menuitem" onClick={pick(onRate)}>
          <Star aria-hidden="true" />
          Rate Path Connect
        </button>
      )}
      <button type="button" role="menuitem" onClick={pick(onShare)}>
        <Share2 aria-hidden="true" />
        Share Path Connect
      </button>
      <Link to="/privacy" role="menuitem" onClick={onClose}>
        <Shield aria-hidden="true" />
        Privacy Policy
      </Link>
      {onPrivacySettings && (
        <button type="button" role="menuitem" onClick={pick(onPrivacySettings)}>
          <SlidersHorizontal aria-hidden="true" />
          Privacy settings
        </button>
      )}
    </div>
  );
}

function ThemeMark({ theme }: { theme: ThemeId }) {
  if (theme === "plumbing") return <FaucetMark />;
  if (theme === "alarm") return <HornMark />;
  if (theme === "fire") return <FireMark />;
  return <HouseArt small />;
}

/** Points at the house from above, or from below when the house sits on the top row. */
function SourceTip({ index, cols, rows }: { index: number; cols: number; rows: number }) {
  const { row, col } = rowCol(index, cols);
  const below = row === 0;
  return (
    <p
      className="pc-source-tip"
      role="status"
      data-below={below || undefined}
      data-align={col === 0 ? "start" : col === cols - 1 ? "end" : undefined}
      style={{
        left: `${((col + 0.5) / cols) * 100}%`,
        top: `${((below ? row + 1 : row) / rows) * 100}%`,
      }}
    >
      Flow starts from the house.
    </p>
  );
}

function SourceGlyph({ theme }: { theme: ThemeId }) {
  if (theme === "plumbing") return <MainSource />;
  if (theme === "alarm") return <PaHouseSource />;
  if (theme === "fire") return <FireHouseSource />;
  return <HouseSource />;
}

function HouseSource() {
  return (
    <svg viewBox="0 0 64 60" className="pc-source-icon">
      <path d="M12 29 32 13.5 52 29v18.5a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7V29z" fill="#f5e4c4" />
      <path d="M14.5 30.5 32 17" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M13 48.5a6.5 6.5 0 0 0 6 5h26a6.5 6.5 0 0 0 6.2-6V30" fill="none" stroke="#b98e5c" strokeWidth="2.4" strokeLinecap="round" opacity="0.35" />
      <path d="M8.5 33 32 15 55.5 33" fill="none" stroke="#8a4a20" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.28" />
      <path d="M8 30.5 32 11.5l24 19" fill="none" stroke="#c4743c" strokeWidth="8.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.6 28.6 32 10.1" fill="none" stroke="#e29a62" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <path d="M17.5 54.5V43.5a5.5 5.5 0 0 1 11 0v11z" fill="#b07a52" />
      <path d="M19.2 43.4a3.8 3.8 0 0 1 3.8-3.6" fill="none" stroke="#cfa078" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="25.6" cy="48.6" r="1.2" fill="#e6c9a2" />
      <rect x="31" y="29.5" width="20.5" height="19.5" rx="7" fill="#ffd27a" opacity="0.28" />
      <rect x="35" y="33.5" width="12.5" height="11.5" rx="2.6" fill="#ffe1a0" stroke="#c9a97c" strokeWidth="1.2" />
      <rect x="36" y="34.5" width="10.5" height="9.5" rx="2" fill="#ffc96a" opacity="0.45" />
      <path d="M41.25 34.5v9.5M36 39.25h10.5" stroke="#c9a97c" strokeWidth="1.6" />
      <rect x="36.2" y="34.7" width="10.1" height="9.1" rx="1.8" fill="none" stroke="#fff6e6" strokeWidth="1" opacity="0.8" />
    </svg>
  );
}

/** `fixture` is the node's place in board order: Lighting cycles bulb, lamp, bulb, caged light, sconce with each lamp and sconce in its `lamp` / `sconce` pastel; plumbing cycles tub, toilet, sink in the board's pastel `color`; PA cycles horn, microphone, radio, telephone with each telephone in its `phone` pastel; fire cycles bull horn, bell, pull station, heat detector. */
function NodeGlyph({
  theme,
  on,
  fixture = 2,
  color = "ivory",
  phone = "ivory",
  lamp = "sage",
  sconce = "aqua",
}: {
  theme: ThemeId;
  on: boolean;
  fixture?: number;
  color?: FixtureColor;
  phone?: PhoneColor;
  lamp?: LampColor;
  sconce?: SconceColor;
}) {
  if (theme === "plumbing") {
    const pick = fixture % 3;
    const paint = PORCELAIN[color];
    if (pick === 0) return <Tub on={on} paint={paint} />;
    if (pick === 1) return <Toilet on={on} paint={paint} />;
    return <Sink on={on} paint={paint} />;
  }
  if (theme === "alarm") {
    const pick = fixture % 4;
    if (pick === 0) return <Horn on={on} />;
    if (pick === 1) return <Microphone on={on} />;
    if (pick === 2) return <Radio on={on} />;
    return <Telephone on={on} paint={PHONE_PAINT[phone]} />;
  }
  if (theme === "fire") {
    const pick = fixture % 4;
    if (pick === 0) return <Horn on={on} />;
    if (pick === 1) return <FireBell on={on} />;
    if (pick === 3) return <HeatDetector on={on} />;
    return <PullStation on={on} />;
  }
  const pick = fixture % 5;
  if (pick === 1) return <SageLamp on={on} paint={LAMP_PAINT[lamp]} />;
  if (pick === 3) return <CageLight on={on} />;
  if (pick === 4) return <Sconce on={on} paint={SCONCE_PAINT[sconce]} />;
  return <Bulb on={on} />;
}

interface SconcePaint {
  body: string;
  lit: string;
  shade: string;
  deep: string;
}

/** Sconce shade pastels, a little richer than the plumbing ones so they hold up on the cream Lighting board. Aqua is the original. */
const SCONCE_PAINT: Record<SconceColor, SconcePaint> = {
  aqua: { body: "#bfe3dc", lit: "#d6f0ea", shade: "#9ccbc3", deep: "#7fb3aa" },
  sage: { body: "#b6cba9", lit: "#c4d7b8", shade: "#97ae89", deep: "#738d66" },
  pink: { body: "#f0bac2", lit: "#f5c9cf", shade: "#dc99a4", deep: "#bc7884" },
  yellow: { body: "#f2d987", lit: "#f6e2a0", shade: "#debf5f", deep: "#bc9b3e" },
};
const SCONCE_TRIM = "#fbf3df";
const SCONCE_TRIM_EDGE = "#d6c49c";

/** 1950s wall sconce: a tapered pastel shade with ivory trim and faint white fan motifs on a curved brass arm and round wall plate. */
function Sconce({ on, paint }: { on: boolean; paint: SconcePaint }) {
  const fans: [number, number][] = [
    [13.4, 14],
    [20, 11.6],
    [26.6, 14],
    [10.6, 24.6],
    [17, 22.2],
    [23.4, 22.2],
    [29.8, 24.6],
  ];
  return (
    <svg viewBox="0 0 48 60" className={on ? "pc-glyph pc-lamp is-on" : "pc-glyph pc-lamp"}>
      {on && <path d="M5 33 0 54h40l-5-21z" fill="#fff1c2" opacity="0.3" />}
      <ellipse cx="38.6" cy="46.6" rx="7.2" ry="9.8" fill={BRASS_DARK} />
      <ellipse cx="38" cy="46.2" rx="6.8" ry="9.4" fill={BRASS} />
      <ellipse cx="37.6" cy="46" rx="5" ry="7.4" fill="none" stroke={BRASS_LIGHT} strokeWidth="0.9" opacity="0.8" />
      <path d="M33.4 40.6c.8-2 2-3.2 3.4-3.6" fill="none" stroke={BRASS_LIGHT} strokeWidth="1.2" strokeLinecap="round" />
      {[
        [37.6, 39.6],
        [41.4, 47.6],
      ].map(([cx, cy]) => (
        <circle key={cx} cx={cx} cy={cy} r="0.9" fill={BRASS_DARK} />
      ))}
      <path d="M20 37.6v4.6a6.4 6.4 0 0 0 6.4 6.4h9" fill="none" stroke={BRASS_DARK} strokeWidth="3.6" strokeLinecap="round" />
      <path d="M20 37.6v4.6a6.4 6.4 0 0 0 6.4 6.4h9" fill="none" stroke={BRASS} strokeWidth="2.3" strokeLinecap="round" />
      <path d="M19.4 39v3.4a6 6 0 0 0 2.4 4.8" fill="none" stroke={BRASS_LIGHT} strokeWidth="0.8" strokeLinecap="round" opacity="0.9" />
      <circle cx="35.6" cy="48.6" r="2.6" fill={BRASS} stroke={BRASS_DARK} strokeWidth="0.9" />
      <rect x="16.6" y="33.4" width="6.8" height="4.6" rx="1.6" fill={BRASS} stroke={BRASS_DARK} strokeWidth="0.9" />
      <path d="M17.4 36.2h5.2" stroke={BRASS_DARK} strokeWidth="0.8" strokeLinecap="round" />
      <path
        d="M10 6.6h20l6.6 24.4Q20 34.2 3.4 31z"
        fill={on ? paint.lit : paint.body}
        stroke={paint.deep}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path d="M26 6.6h4l6.6 24.4q-2.6.7-5.6 1.1z" fill={paint.shade} opacity="0.75" />
      <g fill="white" opacity={on ? 0.75 : 0.6}>
        {fans.map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <path d="M0 0c-1.1-1.4-1.1-3.4 0-4.8 1.1 1.4 1.1 3.4 0 4.8z" />
            <path d="M0 0c-1.1-1.4-1.1-3.4 0-4.8 1.1 1.4 1.1 3.4 0 4.8z" transform="rotate(-38)" />
            <path d="M0 0c-1.1-1.4-1.1-3.4 0-4.8 1.1 1.4 1.1 3.4 0 4.8z" transform="rotate(38)" />
          </g>
        ))}
      </g>
      <path d="M11.4 9.6 6.6 27.4" stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
      <rect x="9.2" y="4.6" width="21.6" height="3.4" rx="1.7" fill={SCONCE_TRIM} stroke={SCONCE_TRIM_EDGE} strokeWidth="0.8" />
      <path d="M3 30.2Q20 33.6 37 30.2l.5 2.6Q20 36.4 2.5 32.8z" fill={SCONCE_TRIM} stroke={SCONCE_TRIM_EDGE} strokeWidth="0.8" strokeLinejoin="round" />
      <ellipse cx="20" cy="34.4" rx="13.4" ry="1.5" fill={on ? "#fff4cc" : paint.deep} />
      {on && <ellipse cx="20" cy="34.5" rx="6" ry="1" fill="white" opacity="0.9" />}
    </svg>
  );
}

interface LampPaint {
  shade: string;
  dark: string;
  light: string;
  deep: string;
}

/** Lamp pastels, a little richer than the plumbing ones so they hold up on the cream Lighting board. Sage is the original. */
const LAMP_PAINT: Record<LampColor, LampPaint> = {
  sage: { shade: "#a9bd9f", dark: "#7f9476", light: "#d3dfca", deep: "#6a7f62" },
  aqua: { shade: "#93d0c7", dark: "#66a89f", light: "#c7e9e3", deep: "#518b83" },
  teal: { shade: "#72b3b1", dark: "#4b8c8a", light: "#acd7d4", deep: "#3b716f" },
  pink: { shade: "#eeb0b9", dark: "#c8818d", light: "#f8d6db", deep: "#a86672" },
  yellow: { shade: "#efd077", dark: "#c9a547", light: "#f8e7ac", deep: "#a88730" },
};

/** 1950s mushroom-dome table lamp with a matching stem and rounded base, all in one pastel `paint`. */
function SageLamp({ on, paint }: { on: boolean; paint: LampPaint }) {
  const { shade, dark, light, deep } = paint;
  return (
    <svg viewBox="0 0 48 60" className={on ? "pc-glyph pc-lamp is-on" : "pc-glyph pc-lamp"}>
      {on && <path d="M8 31 3 50h42l-5-19z" fill="#fff1c2" opacity="0.32" />}
      <ellipse cx="24" cy="55.6" rx="14.4" ry="3.8" fill={deep} />
      <path d="M9.6 55.2v-2.4c0-3.6 6.4-6.2 14.4-6.2s14.4 2.6 14.4 6.2v2.4c0 2.2-6.4 3.8-14.4 3.8s-14.4-1.6-14.4-3.8z" fill={dark} />
      <ellipse cx="24" cy="52.6" rx="14.4" ry="5.4" fill={shade} />
      <path d="M13.4 51.2c2.6-1.8 6.4-2.6 10.6-2.6" fill="none" stroke={light} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19.2 51.4 21 33h6l1.8 18.4c-1.4 1-8.2 1-9.6 0z" fill={dark} />
      <path d="M27 33l1.8 18.4c-.6.4-1.6.7-2.8.8L24.6 33z" fill={deep} opacity="0.45" />
      <path d="M22.2 35.4 21.4 49.6" stroke={light} strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="24" cy="42" rx="4.6" ry="1.7" fill={shade} />
      <ellipse cx="24" cy="33.4" rx="5" ry="1.9" fill={shade} />
      <path d="M2 30.6C2 15 11.6 3.4 24 3.4S46 15 46 30.6c0 1.4-.6 2.4-2 2.6H4c-1.4-.2-2-1.2-2-2.6z" fill={shade} />
      <path d="M46 30.6C46 17 39 6.8 29.4 4.2 36 9.4 40 18.6 40 30.6c0 1.2-.4 2.2-1.4 2.6H44c1.4-.2 2-1.2 2-2.6z" fill={dark} opacity="0.5" />
      <path d="M8 22.4C9.6 13.6 15.4 7.6 22.4 6.4" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round" />
      <path d="M7 26.6c.2-1.8.6-3.4 1.2-5" fill="none" stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
      <ellipse cx="24" cy="31.8" rx="21.6" ry="3.4" fill={dark} />
      <ellipse cx="24" cy="32.4" rx="17.4" ry="2.4" fill={on ? "#fff4cc" : deep} />
      {on && <ellipse cx="24" cy="32.6" rx="7" ry="1.4" fill="white" opacity="0.9" />}
    </svg>
  );
}

/** Bronze caged lamp: a full barrel cage around a warm bulb, with a domed cap and a round base. */
function CageLight({ on }: { on: boolean }) {
  const bars = [-1, -0.5, 0, 0.5, 1];
  const back = [-0.75, -0.25, 0.25, 0.75];
  return (
    <svg viewBox="0 0 48 60" className={on ? "pc-glyph pc-lamp is-on" : "pc-glyph pc-lamp"}>
      <ellipse cx="24" cy="56" rx="15" ry="3.4" fill={BRONZE_DARK} />
      <path d="M9 54.6v-3.4c0-2.4 6.6-4 15-4s15 1.6 15 4v3.4c0 1.8-6.6 3.2-15 3.2s-15-1.4-15-3.2z" fill={BRONZE} />
      <ellipse cx="24" cy="51.2" rx="15" ry="3.2" fill={BRONZE_LIGHT} opacity="0.55" />
      <path d="M12 53.4c3 1 7.4 1.6 12 1.6" fill="none" stroke={BRONZE_DARK} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      {back.map((t) => (
        <path key={t} d={`M${24 + t * 13} 16Q${24 + t * 19} 32 ${24 + t * 14} 49`} fill="none" stroke={BRONZE_DARK} strokeWidth="1.2" opacity="0.55" />
      ))}
      <ellipse cx="24" cy="33" rx="10.4" ry="13" fill={on ? "#fff1c0" : "#f1dfb2"} />
      <ellipse cx="24" cy="34" rx={on ? 6.4 : 5} ry={on ? 8.4 : 6.6} fill={on ? "white" : "#f8ecca"} opacity={on ? 0.95 : 0.8} />
      <path d="M21 45c0-5-1.4-9-1-13.4M27 45c0-5 1.4-9 1-13.4" fill="none" stroke={on ? "#ffc93c" : "#a57d42"} strokeWidth="1.3" strokeLinecap="round" />
      <path d="M20 31.4q4 2.8 8 0" fill="none" stroke={on ? "#fff3b0" : "#a57d42"} strokeWidth="1.2" strokeLinecap="round" />
      <path d="M19.6 40.4c-1.6-2-2.4-4.6-2.4-7.4" fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      {bars.map((t) => (
        <g key={t}>
          <path d={`M${24 + t * 13.4} 16Q${24 + t * 20.4} 32 ${24 + t * 14.4} 49`} fill="none" stroke={BRONZE_DARK} strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M${24 + t * 13.4 - 0.5} 17Q${24 + t * 20.4 - 0.6} 32 ${24 + t * 14.4 - 0.5} 48`} fill="none" stroke={BRONZE_LIGHT} strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
      {[
        [24, 12.4],
        [36, 17.2],
      ].map(([y, half]) => (
        <path key={y} d={`M${24 - half} ${y}Q24 ${y + 4} ${24 + half} ${y}`} fill="none" stroke={BRONZE} strokeWidth="2" strokeLinecap="round" />
      ))}
      <path d="M8.6 17.4Q9.6 4.6 24 4.2q14.4.4 15.4 13.2z" fill={BRONZE} />
      <path d="M39.4 17.4Q38.6 7.4 29 4.8c4.4 3 6.6 7.4 7 12.6z" fill={BRONZE_DARK} opacity="0.45" />
      <path d="M13.4 12.8c1.6-3.6 4.8-5.8 9-6.4" fill="none" stroke={BRONZE_LIGHT} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="8.2" y="15.6" width="31.6" height="4" rx="2" fill={BRONZE_DARK} />
      <path d="M10 16.6h28" stroke={BRONZE_LIGHT} strokeWidth="0.9" strokeLinecap="round" opacity="0.7" />
      <rect x="20.6" y="0.8" width="6.8" height="4.6" rx="2" fill={BRONZE_DARK} />
      <path d="M22 1.8h4" stroke={BRONZE_LIGHT} strokeWidth="0.9" strokeLinecap="round" />
    </svg>
  );
}

const GLASS =
  "M24 2.5c-10.2 0-16.5 8.2-16.5 17.6 0 6.4 3.5 10.8 6.6 13.8 1.2 1.2 2.1 2.9 2.1 4.8V42h15.6v-3.3c0-1.9.9-3.6 2.1-4.8 3.1-3 6.6-7.4 6.6-13.8C40.5 10.7 34.2 2.5 24 2.5z";

function Bulb({ on }: { on: boolean }) {
  const lead = on ? "#ffc93c" : "#a57d42";
  return (
    <svg viewBox="0 0 48 60" className={on ? "pc-glyph pc-bulb is-on" : "pc-glyph pc-bulb"}>
      <path d={GLASS} fill={on ? "#fff4c4" : "#f6dc9c"} stroke={on ? "#d9a63e" : "#9c6a2c"} strokeWidth="1.8" />
      {on && (
        <>
          <ellipse cx="24" cy="29" rx="12" ry="11" fill="#fff8d6" opacity="0.9" />
          <ellipse cx="24" cy="30" rx="6.5" ry="7.5" fill="white" opacity="0.85" />
        </>
      )}
      <path d="M31 9.5c5.2 3.6 7 10.4 4.4 16" fill="none" stroke={on ? "#e8b84e" : "#b98a44"} strokeWidth="2" strokeLinecap="round" opacity="0.3" />
      <path d="M14.6 9.2c-2.7 3.2-3.3 7.8-1.3 11.6" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" opacity={on ? 0.9 : 0.75} />
      <path d="M21 40c0-7-2.4-12.2-2-18M27 40c0-7 2.4-12.2 2-18" fill="none" stroke={lead} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M24 40V27.5" stroke={lead} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19 22q5 3.6 10 0" fill="none" stroke={on ? "white" : lead} strokeWidth={on ? 1.5 : 1.1} strokeLinecap="round" />
      <circle cx="19" cy="22" r={on ? 2.2 : 1.8} fill={on ? "#fff3b0" : lead} />
      <circle cx="29" cy="22" r={on ? 2.2 : 1.8} fill={on ? "#fff3b0" : lead} />
      <rect x="20" y="37.4" width="8" height="4" rx="1.5" fill={on ? "#ffe39a" : "#dcc08a"} />
      <rect x="15.5" y="41.6" width="17" height="3.8" rx="1.4" fill="#cbb37c" />
      {[45.6, 48.8, 52].map((y) => (
        <g key={y}>
          <rect x="15" y={y} width="18" height="3" rx="1.5" fill="#a38c5a" />
          <path d={`M16.6 ${y + 0.8}h14.8`} stroke="#e2d2a4" strokeWidth="0.9" strokeLinecap="round" />
        </g>
      ))}
      <path d="M18.6 55h10.8l-1.7 3a2 2 0 0 1-1.8 1h-3.8a2 2 0 0 1-1.8-1z" fill="#86703f" />
    </svg>
  );
}

const FIRE_RED = "#c94a3c";
const FIRE_RED_DARK = "#9e3328";
const FIRE_RED_LIGHT = "#ef8f7f";
const FIRE_IVORY = "#fbf4e6";
const FIRE_IVORY_SHADE = "#e6d8bf";
const FIRE_IVORY_EDGE = "#c9b99e";
const FIRE_GLOW = "#ffe2ad";

/** Cream house with a brick-red roof, a red door, and an amber alarm lamp in the gable: where the power starts. */
function FireHouseSource() {
  return (
    <svg viewBox="0 0 64 60" className="pc-source-icon">
      <path d="M12 29 32 13.5 52 29v18.5a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7V29z" fill={FIRE_IVORY} />
      <path d="M14.5 30.5 32 17" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M13 48.5a6.5 6.5 0 0 0 6 5h26a6.5 6.5 0 0 0 6.2-6V30" fill="none" stroke={FIRE_IVORY_EDGE} strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />
      <path d="M8.5 33 32 15 55.5 33" fill="none" stroke="#5c2a22" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
      <path d="M8 30.5 32 11.5l24 19" fill="none" stroke="#a5402f" strokeWidth="8.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.6 28.6 32 10.1" fill="none" stroke="#dd8a74" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <circle cx="32" cy="26.5" r="4.4" fill="#7e2f22" />
      <circle cx="32" cy="26.5" r="3.3" fill="#ffb020" />
      <circle cx="31" cy="25.5" r="1.1" fill="#fff1c9" />
      <path d="M17.5 54.5V43.5a5.5 5.5 0 0 1 11 0v11z" fill="#a5402f" />
      <path d="M19.2 43.4a3.8 3.8 0 0 1 3.8-3.6" fill="none" stroke="#dd8a74" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="25.6" cy="48.6" r="1.2" fill="#f0cf86" />
      <rect x="35" y="35.5" width="12.5" height="11.5" rx="2.6" fill="#f3e6cf" stroke={FIRE_IVORY_EDGE} strokeWidth="1.2" />
      <path d="M41.25 36.5v9.5M36 41.25h10.5" stroke={FIRE_IVORY_EDGE} strokeWidth="1.6" />
    </svg>
  );
}

/** Red alarm bell on an ivory wall plate with a brass striker. */
function FireBell({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 56 56" className={on ? "pc-glyph pc-badge is-on" : "pc-glyph pc-badge"}>
      <circle cx="28" cy="28" r="23" fill={FIRE_IVORY} stroke={FIRE_IVORY_EDGE} strokeWidth="1.1" />
      <path d="M48 36A21.6 21.6 0 0 1 14 46.4 23 23 0 0 0 48.6 24c.6 4 .4 8-.6 12z" fill={FIRE_IVORY_SHADE} />
      {[
        [28, 8.6],
        [28, 47.4],
      ].map(([cx, cy]) => (
        <circle key={cy} cx={cx} cy={cy} r="1.7" fill={FIRE_IVORY_EDGE} />
      ))}
      <circle cx="28" cy="27" r="15.6" fill={FIRE_RED_DARK} />
      <circle cx="27.4" cy="26.2" r="14.4" fill={FIRE_RED} />
      <path d="M16.4 22.4A12 12 0 0 1 26 13.4" fill="none" stroke={on ? FIRE_GLOW : FIRE_RED_LIGHT} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="27.4" cy="26.2" r="3.4" fill="#c9953f" />
      <circle cx="26.6" cy="25.4" r="1.2" fill="#f0cf86" />
      <path d="M28 42.6v4" stroke="#9a6c28" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="28" cy="42.4" r="2.6" fill="#c9953f" />
      {on && <circle cx="27.4" cy="26.2" r="9" fill="none" stroke={FIRE_GLOW} strokeWidth="1.2" opacity="0.7" />}
    </svg>
  );
}

/** Classic 1950s red pull station: a rounded rectangular box with an ivory FIRE plate and an ivory pull-down handle in a recess. */
function PullStation({ on }: { on: boolean }) {
  const id = svgId(useId());
  return (
    <svg viewBox="0 0 56 56" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={FIRE_RED_LIGHT} />
          <stop offset="0.22" stopColor={FIRE_RED} />
          <stop offset="1" stopColor={FIRE_RED_DARK} />
        </linearGradient>
      </defs>
      <ellipse cx="29" cy="52.6" rx="15" ry="2.2" fill="#3f2a22" opacity="0.16" />
      <rect x="15.4" y="4.4" width="27" height="47.2" rx="6" fill="#7e2a21" />
      <rect x="13.6" y="3.4" width="26.4" height="47" rx="5.8" fill={`url(#${id}b)`} />
      <path d="M16.6 9.2a4.4 4.4 0 0 1 4.2-3.6h12" fill="none" stroke="#f6b2a4" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      <rect x="17.4" y="8.6" width="18.8" height="9.2" rx="2.2" fill={on ? FIRE_GLOW : FIRE_IVORY} stroke={FIRE_RED_DARK} strokeWidth="0.9" />
      <text x="26.8" y="15.6" textAnchor="middle" fontSize="6.6" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif" letterSpacing="0.4" fill={FIRE_RED_DARK}>
        FIRE
      </text>
      <rect x="17.8" y="21.4" width="18" height="18.4" rx="3" fill="#6f241c" />
      <rect x="18.8" y="22.4" width="16" height="16.4" rx="2.4" fill="#8d2d23" />
      <rect x="24.6" y="24.6" width="4.4" height="9.4" rx="1.6" fill={FIRE_IVORY_SHADE} />
      <rect x="16" y="31.4" width="21.6" height="6.8" rx="3.2" fill={FIRE_IVORY_EDGE} />
      <rect x="16" y="30.4" width="21.6" height="6.4" rx="3.2" fill={on ? "#fff7e6" : FIRE_IVORY} />
      <path d="M18.4 32.2h16.8" stroke="white" strokeWidth="1.3" strokeLinecap="round" opacity="0.9" />
      <path d="M23.4 41.6h6.8M24.8 44h4" stroke={FIRE_IVORY} strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
      <circle cx="18.2" cy="46.4" r="1.2" fill="#f0cf86" />
      <circle cx="35.4" cy="46.4" r="1.2" fill="#f0cf86" />
      {on && <circle cx="26.8" cy="13.2" r="8" fill={FIRE_GLOW} opacity="0.35" />}
    </svg>
  );
}

const DETECTOR_BRASS = "#cdb067";
const DETECTOR_BRASS_LIGHT = "#f1e0a8";
const DETECTOR_BRASS_DARK = "#8e7536";
const DETECTOR_CHROME = "#efeadf";
const DETECTOR_CHROME_EDGE = "#8f8778";

/** 1950s heat detector: a round brass dome with a chrome ring, four slim chrome star points, and an ivory sensor ringed in red. */
function HeatDetector({ on }: { on: boolean }) {
  const id = svgId(useId());
  return (
    <svg viewBox="0 0 56 56" className={on ? "pc-glyph pc-badge is-on" : "pc-glyph pc-badge"}>
      <defs>
        <radialGradient id={`${id}d`} cx="0.36" cy="0.32" r="0.75">
          <stop offset="0" stopColor={DETECTOR_BRASS_LIGHT} />
          <stop offset="0.45" stopColor={DETECTOR_BRASS} />
          <stop offset="1" stopColor={DETECTOR_BRASS_DARK} />
        </radialGradient>
      </defs>
      <ellipse cx="29" cy="52" rx="19" ry="2.6" fill="#3f2a22" opacity="0.16" />
      <circle cx="28" cy="28" r="23.4" fill={DETECTOR_BRASS_DARK} />
      <circle cx="27.6" cy="27.4" r="22.6" fill={`url(#${id}d)`} />
      <path d="M10.4 20.4A19 19 0 0 1 22 8.6" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" opacity="0.5" />
      <g transform="rotate(-14 28 28)">
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            d="M26.6 18.4 28 6.4l1.4 12z"
            transform={`rotate(${angle} 28 28)`}
            fill={DETECTOR_CHROME}
            stroke={DETECTOR_CHROME_EDGE}
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
        ))}
      </g>
      <circle cx="28" cy="28" r="10.6" fill="none" stroke={DETECTOR_CHROME_EDGE} strokeWidth="2.6" />
      <circle cx="28" cy="28" r="10.6" fill="none" stroke={DETECTOR_CHROME} strokeWidth="1.5" />
      <circle cx="28" cy="28.4" r="7.6" fill={DETECTOR_BRASS_DARK} opacity="0.5" />
      <circle cx="28" cy="28" r="7.4" fill={DETECTOR_BRASS} stroke={DETECTOR_BRASS_DARK} strokeWidth="0.7" />
      <path d="M23.4 25.6a5.4 5.4 0 0 1 4-3.2" fill="none" stroke={DETECTOR_BRASS_LIGHT} strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="28" cy="28" r="3.9" fill={on ? FIRE_GLOW : FIRE_IVORY} stroke={FIRE_RED} strokeWidth="1.4" />
      <circle cx="27.1" cy="27.1" r="1" fill="white" opacity="0.9" />
      {on && <circle cx="28" cy="28" r="12.6" fill="none" stroke={FIRE_GLOW} strokeWidth="1.2" opacity="0.7" />}
    </svg>
  );
}

function FireMark() {
  return (
    <svg viewBox="0 0 80 72" className="pc-mark-icon">
      <circle cx="40" cy="36" r="30" fill={FIRE_IVORY} stroke={FIRE_IVORY_EDGE} strokeWidth="1.6" />
      <circle cx="40" cy="35" r="20" fill={FIRE_RED_DARK} />
      <circle cx="39" cy="34" r="18.6" fill={FIRE_RED} />
      <path d="M25 29a16 16 0 0 1 12-11" fill="none" stroke={FIRE_RED_LIGHT} strokeWidth="3" strokeLinecap="round" />
      <circle cx="39" cy="34" r="4.4" fill="#c9953f" />
    </svg>
  );
}

/** Every theme runs the same slim conduit. */
const PIPE_GAUGE = 0.7;
const IVORY = "#fbf6ec";
const IVORY_SHADE = "#e6dac6";
const IVORY_EDGE = "#c9b99e";
const BRASS = "#c9953f";
const BRASS_DARK = "#9a6c28";
const BRASS_LIGHT = "#f0cf86";
const WATER = "#8fd3df";

interface Porcelain {
  body: string;
  rim: string;
  shade: string;
  edge: string;
  water: string;
}

/** 1950s bathroom pastels. Ivory is the original white fixture. */
const PORCELAIN: Record<FixtureColor, Porcelain> = {
  ivory: { body: IVORY, rim: "white", shade: IVORY_SHADE, edge: IVORY_EDGE, water: WATER },
  aqua: { body: "#bfe3dc", rim: "#e4f4f0", shade: "#9ccbc3", edge: "#7bada5", water: "#5fbccb" },
  yellow: { body: "#f6e4a6", rim: "#fcf3d2", shade: "#e6cd80", edge: "#c6aa5e", water: "#7fcbd8" },
  pink: { body: "#f4d0d3", rim: "#fcecee", shade: "#e2b0b6", edge: "#c08f96", water: "#7fcbd8" },
};

const BRONZE = "#b07a3e";
const BRONZE_DARK = "#7a4f24";
const BRONZE_LIGHT = "#e8bf86";
const PA_GLOW = "#ffe2ad";

/** Cream house with a deep teal roof, a copper door, and a round speaker grille in the gable. */
function PaHouseSource() {
  return (
    <svg viewBox="0 0 64 60" className="pc-source-icon">
      <path d="M12 29 32 13.5 52 29v18.5a7 7 0 0 1-7 7H19a7 7 0 0 1-7-7V29z" fill={IVORY} />
      <path d="M14.5 30.5 32 17" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M13 48.5a6.5 6.5 0 0 0 6 5h26a6.5 6.5 0 0 0 6.2-6V30" fill="none" stroke={IVORY_EDGE} strokeWidth="2.4" strokeLinecap="round" opacity="0.5" />
      <path d="M8.5 33 32 15 55.5 33" fill="none" stroke="#233f3c" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.3" />
      <path d="M8 30.5 32 11.5l24 19" fill="none" stroke="#3f6f6a" strokeWidth="8.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.6 28.6 32 10.1" fill="none" stroke="#8fb8b1" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <circle cx="32" cy="26.5" r="4.4" fill={BRONZE_DARK} />
      <circle cx="32" cy="26.5" r="3.3" fill={BRONZE} />
      <path d="M29.8 25.4h4.4M29.4 27h5.2M29.8 28.6h4.4" stroke={BRONZE_DARK} strokeWidth="0.7" strokeLinecap="round" />
      <path d="M17.5 54.5V43.5a5.5 5.5 0 0 1 11 0v11z" fill={BRONZE} />
      <path d="M19.2 43.4a3.8 3.8 0 0 1 3.8-3.6" fill="none" stroke={BRONZE_LIGHT} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="25.6" cy="48.6" r="1.2" fill={BRONZE_LIGHT} />
      <rect x="35" y="35.5" width="12.5" height="11.5" rx="2.6" fill="#f3e6cf" stroke={IVORY_EDGE} strokeWidth="1.2" />
      <path d="M41.25 36.5v9.5M36 41.25h10.5" stroke={IVORY_EDGE} strokeWidth="1.6" />
    </svg>
  );
}

function svgId(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "");
}

/** Bronze 1950s bull horn: a rounded, bulging bell with a wide round mouth and rolled rim, held in a yoke on a short post. */
function Horn({ on }: { on: boolean }) {
  const id = svgId(useId());
  return (
    <svg viewBox="0 0 64 56" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      <defs>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e2b27a" />
          <stop offset="0.45" stopColor={BRONZE} />
          <stop offset="1" stopColor={BRONZE_DARK} />
        </linearGradient>
        <radialGradient id={`${id}m`} cx="0.42" cy="0.5" r="0.6">
          <stop offset="0" stopColor={on ? "#fff6de" : "#2e1c0c"} />
          <stop offset="0.45" stopColor={on ? PA_GLOW : "#5a3818"} />
          <stop offset="1" stopColor={on ? "#e8b46a" : "#8a5a2c"} />
        </radialGradient>
        <radialGradient id={`${id}d`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#e8c08c" />
          <stop offset="1" stopColor={BRONZE_DARK} />
        </radialGradient>
      </defs>
      <ellipse cx="22" cy="51.4" rx="12.6" ry="3.6" fill={BRONZE_DARK} />
      <ellipse cx="22" cy="50" rx="10.6" ry="2.8" fill={`url(#${id}b)`} />
      <rect x="19.6" y="36" width="4.8" height="14" rx="2" fill={BRONZE_DARK} />
      <path d="M20.8 37.4v11" stroke={BRONZE_LIGHT} strokeWidth="1.1" strokeLinecap="round" opacity="0.7" />
      <path d="M14.6 27.6v6.4a3 3 0 0 0 3 3h8.8a3 3 0 0 0 3-3v-6.4" fill="none" stroke={BRONZE_DARK} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="9.6" cy="27.4" rx="6.4" ry="7.8" fill={`url(#${id}d)`} />
      <path d="M6.4 23c1-1.8 2.6-2.8 4.4-3" fill="none" stroke={BRONZE_LIGHT} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M13 23.4C21 22.8 26 18.6 29.6 9.6 31.4 5.6 34 4.2 37.6 4.6L41.8 46.4C38.2 47 35.4 45.6 33.4 42 29 34.8 22 31.8 13 31.4z" fill={`url(#${id}b)`} />
      <path d="M14.6 25.2C21.4 24.6 26 21 29 14.2" fill="none" stroke="#f3d3a6" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
      <g transform="rotate(-6 39.6 25.5)">
        <ellipse cx="39.6" cy="25.5" rx="14" ry="21" fill={BRONZE_DARK} />
        <ellipse cx="39.6" cy="25.5" rx="12.8" ry="19.8" fill={`url(#${id}b)`} />
        <ellipse cx="40.2" cy="25.7" rx="10.4" ry="17" fill={`url(#${id}m)`} />
        <ellipse cx="37.6" cy="26" rx="3" ry="5.4" fill={on ? "#fffaf0" : "#24160a"} />
        <path d="M28.4 18.4A12.8 19.8 0 0 1 38 5.8" fill="none" stroke="#f3d3a6" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** Bronze 1950s broadcast microphone with a ribbed grille on a short stand. */
function Microphone({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 64 56" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      <ellipse cx="32" cy="51" rx="14" ry="3.6" fill={BRONZE_DARK} />
      <ellipse cx="32" cy="49.6" rx="12" ry="2.6" fill={BRONZE} />
      <rect x="30" y="34" width="4" height="15" rx="2" fill={BRONZE_DARK} />
      <path d="M19 20v6a13 10 0 0 0 26 0v-6" fill="none" stroke={BRONZE_DARK} strokeWidth="3" strokeLinecap="round" />
      <rect x="21" y="4" width="22" height="32" rx="11" fill={BRONZE} />
      <path d="M43 15v10a11 11 0 0 1-11 11 11 11 0 0 0 8-10.6V15a11 11 0 0 0-8-10.6A11 11 0 0 1 43 15z" fill={BRONZE_DARK} opacity="0.35" />
      {[10, 14, 18, 22, 26, 30].map((y) => (
        <path key={y} d={`M24 ${y}h16`} stroke={on ? PA_GLOW : BRONZE_DARK} strokeWidth="1.4" strokeLinecap="round" opacity={on ? 0.9 : 0.55} />
      ))}
      <path d="M32 5v30" stroke={BRONZE_DARK} strokeWidth="1.2" opacity="0.5" />
      <path d="M25 10c0-2.6 1.6-4.6 4-5.4" fill="none" stroke={BRONZE_LIGHT} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/** Bronze tabletop radio with a cloth grille, an ivory dial, and two knobs. */
function Radio({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 64 56" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      <rect x="10" y="46" width="6" height="5" rx="1.6" fill={BRONZE_DARK} />
      <rect x="48" y="46" width="6" height="5" rx="1.6" fill={BRONZE_DARK} />
      <rect x="5" y="9" width="54" height="39" rx="10" fill={BRONZE} />
      <path d="M59 19v19a10 10 0 0 1-10 10H15a10 10 0 0 0 9-6h25a4 4 0 0 0 4-4V9.6A10 10 0 0 1 59 19z" fill={BRONZE_DARK} opacity="0.35" />
      <path d="M12 11.6h40" stroke={BRONZE_LIGHT} strokeWidth="2" strokeLinecap="round" />
      <rect x="11" y="16" width="24" height="26" rx="6" fill="#e7d6b4" stroke={BRONZE_DARK} strokeWidth="1.2" />
      {[16, 21, 26, 31].map((x) => (
        <path key={x} d={`M${x} 19v20`} stroke="#c9b48c" strokeWidth="1.6" strokeLinecap="round" />
      ))}
      <circle cx="47" cy="24" r="7.4" fill={on ? PA_GLOW : IVORY} stroke={IVORY_EDGE} strokeWidth="1.2" />
      <path d="M47 24l3.6-4" stroke={BRONZE_DARK} strokeWidth="1.4" strokeLinecap="round" />
      {[42, 52].map((x) => (
        <g key={x}>
          <circle cx={x} cy="38" r="3.4" fill={IVORY} stroke={IVORY_EDGE} strokeWidth="1" />
          <circle cx={x - 0.8} cy="37.2" r="1" fill="white" />
        </g>
      ))}
    </svg>
  );
}

interface PhonePaint {
  body: string;
  shade: string;
  edge: string;
  hole: string;
}

/** 1950s telephone pastels. Ivory is the original phone. */
const PHONE_PAINT: Record<PhoneColor, PhonePaint> = {
  ivory: { body: "#f6ecd6", shade: "#e3d2b2", edge: "#bca580", hole: "#d9c7a6" },
  pink: { body: "#f4d0d3", shade: "#e2b0b6", edge: "#c08f96", hole: "#e8bfc4" },
  sage: { body: "#d3dfca", shade: "#b4c6a8", edge: "#8a9f7f", hole: "#bfd0b4" },
  yellow: { body: "#f6e4a6", shade: "#e6cd80", edge: "#c6aa5e", hole: "#ecd692" },
};

/** 1950s rotary desk telephone in a pastel `paint`: a deep body, a large finger-wheel dial, a cradled handset, and a coiled cord. */
function Telephone({ on, paint }: { on: boolean; paint: PhonePaint }) {
  const { body, shade, edge, hole } = paint;
  return (
    <svg viewBox="0 0 64 56" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      <rect x="9" y="43" width="46" height="9.4" rx="3.6" fill={shade} stroke={edge} strokeWidth="1" />
      <path d="M11.6 45.4C11.6 36 15 28 20.4 23.4h23.2C49 28 52.4 36 52.4 45.4z" fill={body} stroke={edge} strokeWidth="1" />
      <path d="M43.6 23.4C49 28 52.4 36 52.4 45.4h-6.6c0-8.6-2.6-16-6.8-22z" fill={shade} opacity="0.9" />
      <path d="M19.8 27.6c-2.8 4-4.6 9.2-5.2 15" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
      <path d="M12 47.4h40" stroke="white" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <circle cx="31" cy="37" r="10.4" fill={shade} stroke={edge} strokeWidth="1.1" />
      <circle cx="31" cy="36.6" r="9" fill="white" stroke={edge} strokeWidth="0.6" />
      {Array.from({ length: 10 }, (_, i) => {
        const angle = ((i * 28 - 76) * Math.PI) / 180;
        return <circle key={i} cx={31 + Math.cos(angle) * 6.2} cy={36.6 + Math.sin(angle) * 6.2} r="1.6" fill={hole} stroke={edge} strokeWidth="0.7" />;
      })}
      <circle cx="31" cy="36.6" r="3.2" fill={on ? PA_GLOW : body} stroke={edge} strokeWidth="0.8" />
      <circle cx="30" cy="35.6" r="1" fill="white" opacity="0.9" />
      <path d="M38.6 42.6l2.6 2.4" stroke={BRONZE_DARK} strokeWidth="1.3" strokeLinecap="round" />
      {[21, 43].map((x) => (
        <rect key={x} x={x - 3.4} y="19" width="6.8" height="6" rx="2.4" fill={shade} stroke={edge} strokeWidth="0.9" />
      ))}
      <path d="M17 13.6h30" stroke={edge} strokeWidth="9" strokeLinecap="round" />
      <path d="M17 13.6h30" stroke={body} strokeWidth="7.2" strokeLinecap="round" />
      <path d="M18.6 11.2h26.8" stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.9" />
      {[12.4, 51.6].map((x) => (
        <g key={x}>
          <path d={`M${x - 7} 14.6a7 5.4 0 0 1 14 0v4.4a7 4.4 0 0 1-14 0z`} fill={body} stroke={edge} strokeWidth="1.1" />
          <ellipse cx={x} cy="19.6" rx="5.6" ry="2.2" fill={shade} />
          <path d={`M${x - 4.6} 13.6a5 3 0 0 1 6.6-2.2`} fill="none" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.9" />
        </g>
      ))}
      <path
        d="M7.4 23.6c-3 .8-3 3.2 0 3.6c-3 .8-3 3.2 0 3.6c-3 .8-3 3.2 0 3.6c-3 .8-3 3.2 0 3.6c-3 .8-3 3.2 0 3.6c1 .6 1.6 1.4 1.8 2.4"
        fill="none"
        stroke={edge}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HornMark() {
  return (
    <svg viewBox="0 0 80 72" className="pc-mark-icon">
      <rect x="8" y="26" width="8" height="22" rx="3" fill={BRONZE_DARK} />
      <rect x="14" y="28" width="16" height="18" rx="5" fill={BRONZE} />
      <path d="M28 30 62 12c5 8 7 16 7 24s-2 16-7 24L28 42z" fill={BRONZE} />
      <path d="M31 31 59 16" stroke={BRONZE_LIGHT} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="63" cy="36" rx="6" ry="24" fill={BRONZE_DARK} />
    </svg>
  );
}


/** Cream cottage with a terracotta tile roof, a chimney, and a lit round window. */
function MainSource() {
  return (
    <svg viewBox="0 0 64 60" className="pc-source-icon">
      <rect x="40" y="6" width="8" height="15" rx="1.6" fill="#eadfca" />
      <rect x="39" y="4.5" width="10" height="3.6" rx="1.4" fill="#d8c9ae" />
      <path d="M41 9.5v9" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      <path d="M13 29 32 14.5 51 29v19a7 7 0 0 1-7 7H20a7 7 0 0 1-7-7V29z" fill="#f4ead6" />
      <path d="M15.5 30.5 32 18" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
      <path d="M14 49a6.5 6.5 0 0 0 6 5.2h24a6.5 6.5 0 0 0 6.2-6V30" fill="none" stroke="#bda57f" strokeWidth="2.4" strokeLinecap="round" opacity="0.35" />
      <path d="M8.5 33.5 32 15.5 55.5 33.5" fill="none" stroke="#7d3b22" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" opacity="0.26" />
      <path d="M8 31 32 12l24 19" fill="none" stroke="#bf5f3c" strokeWidth="9.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12.6 27.2 32 12M51.4 27.2 32 12" fill="none" stroke="#9f4a2c" strokeWidth="1.1" strokeDasharray="2.2 2.6" opacity="0.75" />
      <path d="M8.7 29 32 10.6" fill="none" stroke="#e08a64" strokeWidth="2.6" strokeLinecap="round" opacity="0.85" />
      <path d="M26 55V45.5a6 6 0 0 1 12 0V55z" fill="#a8754e" />
      <path d="M28 45.4a4 4 0 0 1 4-3.9" fill="none" stroke="#cc9d74" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="32" cy="33.5" r="5.2" fill="#ffe7a6" stroke="#d6b98a" strokeWidth="1.4" />
      <circle cx="32" cy="33.5" r="2.8" fill="#fff6d8" />
      <circle cx="30.6" cy="32.1" r="1" fill="white" />
    </svg>
  );
}

function FaucetMark() {
  return (
    <svg viewBox="0 0 80 72" className="pc-mark-icon">
      <path d="M22 30V22a10 10 0 0 1 10-10h18a8 8 0 0 1 8 8v6" fill="none" stroke={BRASS_DARK} strokeWidth="9" strokeLinecap="round" />
      <path d="M22 30V22a10 10 0 0 1 10-10h18a8 8 0 0 1 8 8v6" fill="none" stroke={BRASS} strokeWidth="6.5" strokeLinecap="round" />
      <path d="M24 26v-4a8 8 0 0 1 8-8h16" fill="none" stroke={BRASS_LIGHT} strokeWidth="2" strokeLinecap="round" />
      <rect x="30" y="4" width="16" height="6" rx="3" fill={BRASS} />
      <path d="M58 34c0 0-7 9-7 14a7 7 0 0 0 14 0c0-5-7-14-7-14z" fill={WATER} />
      <path d="M55.5 46a3 3 0 0 0 2.5 3.6" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="10" y="56" width="60" height="8" rx="4" fill="#a8b993" />
    </svg>
  );
}

function Tub({ on, paint }: { on: boolean; paint: Porcelain }) {
  return (
    <svg viewBox="0 0 64 56" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      {[15, 49].map((x) => (
        <g key={x}>
          <path d={`M${x - 3} 42q-2.4 5 -1.4 9.4h4.6q-0.4-3.6 2.2-6.6z`} fill={BRASS_DARK} transform={x > 32 ? `translate(${2 * x} 0) scale(-1 1)` : undefined} />
          <path d={`M${x - 2.4} 43q-1.6 4 -1 7.2`} fill="none" stroke={BRASS_LIGHT} strokeWidth="1.1" strokeLinecap="round" transform={x > 32 ? `translate(${2 * x} 0) scale(-1 1)` : undefined} />
        </g>
      ))}
      <path d="M7 22h50c0 13-5 23-25 23S7 35 7 22z" fill={paint.body} />
      <path d="M57 22c0 13-5 23-25 23-9 0-15-2-18.6-5.6C18 42 23 42.6 30 42.6c17 0 23-8 23.4-20.6z" fill={paint.shade} />
      <path d="M11 26c1 7 5 12 12 14" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
      <rect x="4.5" y="18" width="55" height="6" rx="3" fill={paint.rim} stroke={paint.edge} strokeWidth="1.1" />
      {on && (
        <>
          <rect x="9" y="18.8" width="46" height="2.8" rx="1.4" fill={paint.water} />
          <path d="M16 19.9h9" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )}
      <path d="M12 18.5v-6.5a4 4 0 0 1 4-4h4.5" fill="none" stroke={BRASS_DARK} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M12 18.5v-6.5a4 4 0 0 1 4-4h4.5" fill="none" stroke={BRASS} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20.5 8v3" stroke={BRASS} strokeWidth="2.2" strokeLinecap="round" />
      {[8.6, 15.4].map((x) => (
        <circle key={x} cx={x} cy="14.5" r="1.9" fill={BRASS} stroke={BRASS_DARK} strokeWidth="0.8" />
      ))}
      {on && <path d="M20.5 12v5" stroke={WATER} strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}

function Toilet({ on, paint }: { on: boolean; paint: Porcelain }) {
  return (
    <svg viewBox="0 0 56 60" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      <rect x="15" y="6" width="26" height="20" rx="4" fill={paint.body} stroke={paint.edge} strokeWidth="1" />
      <path d="M36 8.5v15" stroke={paint.shade} strokeWidth="4" strokeLinecap="round" />
      <path d="M18.5 10v11" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="13" y="3" width="30" height="5.4" rx="2.7" fill={paint.rim} stroke={paint.edge} strokeWidth="1" />
      <rect x="17" y="11" width="6" height="2.6" rx="1.3" fill={BRASS} stroke={BRASS_DARK} strokeWidth="0.6" />
      <path d="M21 40h14l2 12a3 3 0 0 1-3 3H22a3 3 0 0 1-3-3z" fill={paint.shade} />
      <path d="M22.5 42l-1 10" stroke="white" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
      <rect x="17" y="53.5" width="22" height="4" rx="2" fill={paint.edge} />
      <path d="M10 31c0 8 7 13 18 13s18-5 18-13z" fill={paint.body} />
      <path d="M46 31c0 8-7 13-18 13-4 0-7.5-.6-10.2-1.8 2.4.4 4.8.6 7.2.6 10.6 0 17-4.4 17.6-11.8z" fill={paint.shade} />
      <ellipse cx="28" cy="30.5" rx="18.5" ry="5.6" fill={paint.rim} stroke={paint.edge} strokeWidth="1.1" />
      <ellipse cx="28" cy="30.6" rx="12" ry="3.2" fill={on ? paint.water : paint.shade} />
      {on && <path d="M21.5 30h5" stroke="white" strokeWidth="1.1" strokeLinecap="round" />}
    </svg>
  );
}

/** 1950s pedestal sink with brass taps. */
function Sink({ on, paint }: { on: boolean; paint: Porcelain }) {
  return (
    <svg viewBox="0 0 56 60" className={on ? "pc-glyph pc-fixture is-on" : "pc-glyph pc-fixture"}>
      <path d="M22 32c1.4 8 .8 15-2.6 22h17.2c-3.4-7-4-14-2.6-22z" fill={paint.body} />
      <path d="M34 32c-1.4 8-.8 15 2.6 22h-4.2c-2.6-7-3-14-2-22z" fill={paint.shade} />
      <path d="M24.4 35c.6 6 .2 11-1.6 16" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
      <ellipse cx="28" cy="55" rx="11" ry="2.6" fill={paint.edge} />
      <path d="M6 19h44c0 8.6-7.6 15-22 15S6 27.6 6 19z" fill={paint.body} />
      <path d="M50 19c0 8.6-7.6 15-22 15-5 0-9.2-.8-12.4-2.2 2.6.4 5.4.6 8.4.6 13.6 0 21.6-5.6 22-13.4z" fill={paint.shade} />
      <path d="M10 22.5c1.6 4.6 6 7.6 12 8.8" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="4" y="15.5" width="48" height="6" rx="3" fill={paint.rim} stroke={paint.edge} strokeWidth="1.1" />
      <ellipse cx="28" cy="18.4" rx="17" ry="1.9" fill={on ? paint.water : paint.shade} />
      <path d="M28 16V8.6a3.4 3.4 0 0 1 3.4-3.4H35v3.2" fill="none" stroke={BRASS_DARK} strokeWidth="3.4" strokeLinecap="round" />
      <path d="M28 16V8.6a3.4 3.4 0 0 1 3.4-3.4H35v3.2" fill="none" stroke={BRASS} strokeWidth="2.2" strokeLinecap="round" />
      {[19, 37].map((x) => (
        <g key={x}>
          <path d={`M${x} 15.6v-3.4`} stroke={BRASS_DARK} strokeWidth="2.4" strokeLinecap="round" />
          <path d={`M${x - 2.6} 11.4h5.2`} stroke={BRASS} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      {on && <path d="M35 9.4v6" stroke={WATER} strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}

function HouseArt({ small = false }: { small?: boolean }) {
  return (
    <svg viewBox="0 0 80 72" className={small ? "pc-mark-icon" : "pc-corner-art"}>
      <path d="M8 34 40 8l32 26v30a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V34z" fill="#f4d7b0" />
      <path d="M4 36 40 4l36 32" fill="none" stroke="#c47a45" strokeWidth="6" strokeLinejoin="round" />
      <rect x="33" y="40" width="14" height="22" rx="2" fill="#a86a3a" />
      <rect x="18" y="40" width="10" height="10" rx="1.5" fill="#ffe7a3" />
      <rect x="52" y="40" width="10" height="10" rx="1.5" fill="#ffe7a3" />
    </svg>
  );
}

function spreadOrder(paths: readonly (readonly number[])[]): number[] {
  const seen = new Set<number>();
  const order: number[] = [];
  const longest = Math.max(0, ...paths.map((path) => path.length));
  for (let step = 0; step < longest; step++) {
    for (const path of paths) {
      const cell = path[step];
      if (cell === undefined || seen.has(cell)) continue;
      seen.add(cell);
      order.push(cell);
    }
  }
  return order;
}

function linkedIndexes(
  level: (typeof LEVELS)[number],
  spins: readonly number[],
): Set<number> {
  const cells = boardCells(level, spins);
  const { rows, cols } = level;
  const linked = new Set<number>();
  cells.forEach((cell, index) => {
    const mask = cellMask(cell);
    const { row, col } = rowCol(index, cols);
    for (const dir of DIRS) {
      if ((mask & dir.bit) === 0) continue;
      const nextRow = row + dir.dr;
      const nextCol = col + dir.dc;
      if (nextRow < 0 || nextCol < 0 || nextRow >= rows || nextCol >= cols) continue;
      const neighbor = nextRow * cols + nextCol;
      const neighborMask = cellMask(cells[neighbor]!);
      if ((neighborMask & dir.opposite) === 0) continue;
      linked.add(index);
      linked.add(neighbor);
    }
  });
  return linked;
}

function measureCenters(board: HTMLDivElement | null): Point[] {
  if (!board) return [];
  const bounds = board.getBoundingClientRect();
  const points: Point[] = [];
  for (const node of board.querySelectorAll<HTMLElement>("[data-index]")) {
    const index = Number(node.dataset.index);
    const rect = node.getBoundingClientRect();
    points[index] = {
      x: rect.left - bounds.left + rect.width / 2,
      y: rect.top - bounds.top + rect.height / 2,
    };
  }
  return points;
}
