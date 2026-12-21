/** The dashboard glove compartment: a rounded door with a chrome push-button latch. */
export function GloveboxIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="pc-glovebox-icon">
      <path
        d="M3.5 8.2c0-1.5 1.1-2.7 2.6-2.8C8 5.2 10 5 12 5s4 .2 5.9.4c1.5.1 2.6 1.3 2.6 2.8v8.1c0 1.4-1 2.6-2.4 2.8-2 .3-4 .4-6.1.4s-4.1-.1-6.1-.4c-1.4-.2-2.4-1.4-2.4-2.8z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M6.5 9h11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
      <rect x="9" y="11.2" width="6" height="3.4" rx="1.7" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12.9" r="0.75" fill="currentColor" />
    </svg>
  );
}

export function GloveboxButton({ unread, onOpen }: { unread: boolean; onOpen: () => void }) {
  return (
    <button
      type="button"
      className="pc-icon-btn pc-glovebox-btn"
      aria-label={unread ? "Glovebox, new keepsakes inside" : "Glovebox"}
      aria-haspopup="dialog"
      onClick={onOpen}
    >
      <GloveboxIcon />
      {unread && <span className="pc-glovebox-dot" aria-hidden="true" />}
    </button>
  );
}
