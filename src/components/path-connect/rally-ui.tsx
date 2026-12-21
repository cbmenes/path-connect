import { Flag, X } from "lucide-react";
import { Sheet } from "@/components/path-connect/town-meta/town-ui";
import {
  RALLY_GOAL_MILES,
  RALLY_TIERS,
  rallyCountdown,
  rallyHowMilesWork,
  rallyStripLabel,
  rallyTitle,
  type WeekendRally,
} from "@/lib/path-connect/rally";

export function RallyStrip({
  rally,
  now,
  onOpen,
}: {
  rally: WeekendRally;
  now: Date;
  onOpen: () => void;
}) {
  if (!rally.weekendKey) return null;
  const title = rallyTitle(rally.weekendKey);
  const label = rallyStripLabel(rally, title);
  const done = rally.miles >= RALLY_GOAL_MILES;
  const countdown = rallyCountdown(now, rally.weekendKey);
  return (
    <button
      type="button"
      className="pc-rally-strip"
      data-complete={done || undefined}
      aria-haspopup="dialog"
      aria-label={`Weekend Road Rally, ${label}. ${countdown.endsLabel}. Open rally details`}
      onClick={onOpen}
    >
      <Flag aria-hidden="true" />
      <span className="pc-rally-strip-label">{label}</span>
      <span className="pc-rally-strip-track" aria-hidden="true">
        <span
          className="pc-rally-strip-fill"
          style={{ width: `${Math.min(100, Math.round((rally.miles / RALLY_GOAL_MILES) * 100))}%` }}
        />
      </span>
    </button>
  );
}

export function RallyModal({
  rally,
  now,
  onClose,
}: {
  rally: WeekendRally;
  now: Date;
  onClose: () => void;
}) {
  if (!rally.weekendKey) return null;
  const title = rallyTitle(rally.weekendKey);
  const countdown = rallyCountdown(now, rally.weekendKey);
  const fill = Math.min(100, Math.round((rally.miles / RALLY_GOAL_MILES) * 100));
  return (
    <Sheet label={`${title} Weekend Road Rally`} onClose={onClose} className="pc-rally-sheet">
      <header className="pc-rally-head">
        <div>
          <p className="pc-rally-kicker">Weekend Road Rally</p>
          <h2 className="pc-rally-title">{title}</h2>
          <p className="pc-rally-count">
            {countdown.endsLabel}
            {countdown.leftLabel ? ` · ${countdown.leftLabel}` : ""}
          </p>
        </div>
        <button type="button" className="pc-icon-btn" aria-label="Close rally" onClick={onClose}>
          <X />
        </button>
      </header>
      <p className="pc-rally-how">{rallyHowMilesWork()}</p>
      <p className="pc-rally-miles tabular">
        {rally.miles >= RALLY_GOAL_MILES ? "Rally Complete ✓" : `${rally.miles} / ${RALLY_GOAL_MILES} mi`}
      </p>
      <div className="pc-rally-bar" aria-hidden="true">
        <span className="pc-rally-bar-fill" style={{ width: `${fill}%` }} />
        {RALLY_TIERS.map((tier) => (
          <span
            key={tier.id}
            className="pc-rally-mark"
            data-earned={rally.claimedTiers.includes(tier.id) || undefined}
            style={{ left: `${(tier.miles / RALLY_GOAL_MILES) * 100}%` }}
          />
        ))}
      </div>
      <ol className="pc-rally-tiers">
        {RALLY_TIERS.map((tier) => {
          const earned = rally.claimedTiers.includes(tier.id) || rally.miles >= tier.miles;
          return (
            <li key={tier.id} data-earned={earned || undefined}>
              <span className="pc-rally-tier-name">Tier {tier.id}</span>
              <span>{tier.label}</span>
              <span className="pc-rally-tier-state">{earned ? "Earned" : "Upcoming"}</span>
            </li>
          );
        })}
      </ol>
    </Sheet>
  );
}

export function RallyCallouts({ lines }: { lines: readonly string[] }) {
  if (lines.length === 0) return null;
  return (
    <>
      {lines.map((line) => (
        <span key={line} className="pc-win-callout pc-rally-callout" data-tone="rally">
          <Flag aria-hidden="true" />
          {line}
        </span>
      ))}
    </>
  );
}
