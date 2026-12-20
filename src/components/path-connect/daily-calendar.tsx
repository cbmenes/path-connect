import { Check, Flame, Share2, Snowflake, Trophy, X } from "lucide-react";
import type { DailyStats } from "@/lib/path-connect/daily";
import {
  FREEZE_EARN_DAYS,
  calendarMonth,
  nextBadge,
  streakBadges,
  type StreakFreeze,
} from "@/lib/path-connect/daily-streak";
import { Sheet } from "@/components/path-connect/town-meta/town-ui";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

const days = (n: number) => `${n} ${n === 1 ? "day" : "days"}`;

/** The monthly streak calendar behind the Daily streak pill. */
export function DailyCalendar({
  stats,
  freeze,
  today,
  onShare,
  onClose,
}: {
  stats: DailyStats;
  freeze: StreakFreeze;
  today: string;
  /** Set once today's Daily is finished. */
  onShare?: () => void;
  onClose: () => void;
}) {
  const month = calendarMonth(stats.days, freeze, today);
  const badges = streakBadges(stats.longest);
  const chase = nextBadge(stats.streak);
  const ready = freeze.available > 0;
  const untilFreeze = FREEZE_EARN_DAYS - (stats.streak % FREEZE_EARN_DAYS);

  return (
    <Sheet label="Daily streak calendar" onClose={onClose} className="pc-cal-sheet">
      <header className="pc-sheet-head">
        <div className="min-w-0">
          <p className="pc-card-eyebrow">Daily streak</p>
          <h3 className="pc-sheet-title">{month.label}</h3>
        </div>
        <button type="button" className="pc-icon-btn" aria-label="Close the streak calendar" autoFocus onClick={onClose}>
          <X />
        </button>
      </header>

      <dl className="pc-cal-stats">
        <div data-tone="flame">
          <dt>
            <Flame aria-hidden="true" />
            Current
          </dt>
          <dd className="tabular">{days(stats.streak)}</dd>
        </div>
        <div data-tone="gold">
          <dt>
            <Trophy aria-hidden="true" />
            Longest
          </dt>
          <dd className="tabular">{days(stats.longest)}</dd>
        </div>
        <div data-tone="ice" data-off={!ready || undefined}>
          <dt>
            <Snowflake aria-hidden="true" />
            Freeze
          </dt>
          <dd>{ready ? "1 ready" : "Used"}</dd>
        </div>
      </dl>

      <div className="pc-cal" role="group" aria-label={`${month.label}, ${month.done} Dailies finished`}>
        {WEEKDAYS.map((day, i) => (
          <span key={i} className="pc-cal-weekday" aria-hidden="true">
            {day}
          </span>
        ))}
        {Array.from({ length: month.leading }, (_, i) => (
          <span key={`blank-${i}`} aria-hidden="true" />
        ))}
        {month.days.map((day) => (
          <span
            key={day.key}
            role="img"
            className="pc-cal-day tabular"
            data-mark={day.mark}
            aria-label={`${month.label.split(" ")[0]} ${day.day}: ${
              day.mark === "done"
                ? "finished"
                : day.mark === "frozen"
                  ? "saved by a streak freeze"
                  : day.mark === "today"
                    ? "today, still open"
                    : day.mark === "future"
                      ? "coming up"
                      : "missed"
            }`}
          >
            {day.mark === "done" ? <Check aria-hidden="true" /> : day.mark === "frozen" ? <Snowflake aria-hidden="true" /> : day.day}
          </span>
        ))}
      </div>
      <p className="pc-cal-legend">
        <span data-mark="done" /> Finished · <span data-mark="frozen" /> Freeze · {month.done} this month
      </p>

      <section className="pc-cal-badges" aria-label="Streak milestones">
        {badges.map((badge) => (
          <span key={badge.days} className="pc-cal-badge" data-earned={badge.earned || undefined}>
            <span className="pc-cal-badge-num tabular">{badge.days}</span>
            <span className="pc-cal-badge-label">day{badge.days === 1 ? "" : "s"}</span>
            <span className="sr-only">{badge.earned ? "earned" : "not earned yet"}</span>
          </span>
        ))}
      </section>
      <p className="pc-cal-note">
        {chase
          ? `${days(chase - stats.streak)} to your ${chase}-day badge.`
          : "Every streak badge earned. Keep the lights on!"}{" "}
        {ready
          ? "Your freeze covers one missed day on its own."
          : `Reach a ${FREEZE_EARN_DAYS}-day mark (${days(untilFreeze)} to go) to earn your freeze back.`}
      </p>

      {onShare && (
        <button type="button" className="pc-cta pc-cal-share" onClick={onShare}>
          <span className="pc-cta-text">
            <span className="pc-cta-title">Share today's result</span>
            <span className="pc-cta-sub">Time, turns and your streak</span>
          </span>
          <Share2 />
        </button>
      )}
    </Sheet>
  );
}
