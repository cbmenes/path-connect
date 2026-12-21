import { DEFAULT_FINISH, type FinishId } from "@/lib/path-connect/glovebox";

const CORNERS = ["tl", "tr", "bl", "br"] as const;
const RAILS = ["top", "bottom", "left", "right"] as const;

/**
 * Bezel hardware for a Board Finish: corner screws, studs or registration marks, edge rails,
 * an inner tube, and the blueprint's title strip. Every piece sits in the tray's padding, so it
 * never covers a tile. styles.css draws each piece per finish; Classic (Default) renders nothing.
 */
export function FinishTrim({ finish, mini = false }: { finish: FinishId | undefined; mini?: boolean }) {
  if (!finish || finish === DEFAULT_FINISH) return null;
  return (
    <span className="pcf-trim" data-mini={mini || undefined} aria-hidden="true">
      <span className="pcf-tube" />
      {RAILS.map((at) => (
        <span key={at} className="pcf-rail" data-at={at} />
      ))}
      {CORNERS.map((at) => (
        <span key={at} className="pcf-hw" data-at={at} />
      ))}
      {finish === "blueprint" && (
        <span className="pcf-plate">
          {!mini && <span className="pcf-plate-title">Dwg. RT-66 · Path Connect · Scale 1:1</span>}
          <span className="pcf-stamp">Approved</span>
        </span>
      )}
    </span>
  );
}
