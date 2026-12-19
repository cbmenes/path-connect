/**
 * Development-only progress switcher. The game imports it behind `import.meta.env.DEV`, so
 * production builds drop it entirely.
 */
import { useState } from "react";
import { STORY_TOWNS } from "@/lib/path-connect/town-progress";

export const QA_PRESETS = [0, 1, 7, 8, 39, 40, 168, 319, 320] as const;

export interface QaSwitcherProps {
  completed: number;
  onPreset: (completed: number) => void;
  onIntro: () => void;
  onArrival: (town: number) => void;
  onCeremony: (town: number) => void;
  onResetFlags: () => void;
}

export default function QaSwitcher(props: QaSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [town, setTown] = useState(1);
  const act = (run: () => void) => () => {
    setOpen(false);
    run();
  };
  return (
    <div className="pc-qa">
      {open && (
        <div className="pc-qa-drawer" role="dialog" aria-label="QA switcher">
          <p className="pc-qa-label">Levels done (now {props.completed})</p>
          <div className="pc-qa-row">
            {QA_PRESETS.map((n) => (
              <button key={n} type="button" data-on={n === props.completed || undefined} onClick={act(() => props.onPreset(n))}>
                {n}
              </button>
            ))}
          </div>
          <p className="pc-qa-label">Town</p>
          <div className="pc-qa-row">
            {STORY_TOWNS.map((t) => (
              <button key={t.town} type="button" data-on={t.town === town || undefined} onClick={() => setTown(t.town)}>
                {t.town}
              </button>
            ))}
          </div>
          <div className="pc-qa-row pc-qa-actions">
            <button type="button" onClick={act(props.onIntro)}>
              Intro
            </button>
            <button type="button" onClick={act(() => props.onArrival(town))}>
              Arrival
            </button>
            <button type="button" onClick={act(() => props.onCeremony(town))}>
              Ceremony
            </button>
            <button type="button" onClick={act(props.onResetFlags)}>
              Reset flags
            </button>
          </div>
        </div>
      )}
      <button type="button" className="pc-qa-toggle" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        QA
      </button>
    </div>
  );
}
