// Brand mark: a key plan — a circle split into quadrants with one quadrant filled and a north arrow, as drawn in
// the corner of an architect's sheet. Decorative only; replaces the number box the agency sites used to share.
export function SiteMark({ className = '' }: Readonly<{ className?: string }>) {
  return (
    <span className={`site-mark ${className}`.trim()} aria-hidden="true">
      <svg viewBox="0 0 48 48" focusable="false">
        <path className="mk-fill" d="M24 26 L24 10 A16 16 0 0 1 40 26 Z" />
        <circle className="mk-ring" cx="24" cy="26" r="16" />
        <line className="mk-line" x1="8" y1="26" x2="40" y2="26" />
        <line className="mk-line" x1="24" y1="10" x2="24" y2="42" />
        <path className="mk-north" d="M24 1 L29 10 L24 8 L19 10 Z" />
      </svg>
    </span>
  );
}
