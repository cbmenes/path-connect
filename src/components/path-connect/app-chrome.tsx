import type { ReactNode } from "react";
import { ArrowLeft, MoreHorizontal, Play, X, Zap } from "lucide-react";
import { GloveboxButton } from "@/components/path-connect/glovebox-button";

/**
 * The one top bar: Back, the screen title, Glovebox, and Settings.
 * Map hubs, the puzzle, and Surge intro/summary all use it.
 */
export function AppTopBar(props: {
  className?: string;
  onBack: () => void;
  backLabel: string;
  backText?: string;
  backIcon?: "back" | "end";
  title: ReactNode;
  subtitle?: ReactNode;
  mark?: ReactNode;
  gloveboxUnread?: boolean;
  onGlovebox?: () => void;
  menuOpen?: boolean;
  onToggleMenu?: () => void;
  menu?: ReactNode;
}) {
  const end = props.backIcon === "end";
  return (
    <div className={props.className ? `pc-app-bar ${props.className}` : "pc-app-bar"}>
      <button type="button" className="pc-app-back pc-back-map" aria-label={props.backLabel} onClick={props.onBack}>
        {end ? <X aria-hidden="true" /> : <ArrowLeft aria-hidden="true" />}
        <span>{props.backText ?? (end ? "End" : "Back")}</span>
      </button>
      <div className="pc-app-title pc-where">
        {props.mark}
        <div className="pc-app-title-copy min-w-0">
          {props.title}
          {props.subtitle}
        </div>
      </div>
      <div className="pc-app-tools">
        {!props.onGlovebox && !props.onToggleMenu && <span className="pc-app-tools-spacer" aria-hidden="true" />}
        {props.onGlovebox && (
          <GloveboxButton unread={props.gloveboxUnread ?? false} onOpen={props.onGlovebox} />
        )}
        {props.onToggleMenu && (
          <button
            type="button"
            className="pc-icon-btn pc-menu-button"
            aria-label="Settings"
            aria-haspopup="menu"
            aria-expanded={props.menuOpen ?? false}
            onClick={props.onToggleMenu}
          >
            <MoreHorizontal aria-hidden="true" />
          </button>
        )}
        {props.menu}
      </div>
    </div>
  );
}

/** Daily and Power Surge shortcuts. Map hubs only — never on the puzzle. */
export function HubShortcuts(props: {
  dailyDone: boolean;
  onDaily: () => void;
  onSurge: () => void;
  surgeDot?: boolean;
}) {
  return (
    <div className="pc-hub-pills" role="group" aria-label="Daily and Power Surge">
      <button
        type="button"
        className="pc-hub-pill"
        aria-label={props.dailyDone ? "Play today's Daily, done today" : "Play today's Daily, not done today"}
        onClick={props.onDaily}
      >
        <Play aria-hidden="true" />
        Daily
        {!props.dailyDone && <span className="pc-dot" aria-hidden="true" />}
      </button>
      <button
        type="button"
        className="pc-hub-pill pc-hub-pill-surge"
        aria-label={props.surgeDot ? "Power Surge, new" : "Power Surge"}
        onClick={props.onSurge}
      >
        <Zap aria-hidden="true" />
        Surge
        {props.surgeDot && <span className="pc-surge-dot" aria-hidden="true" />}
      </button>
    </div>
  );
}
