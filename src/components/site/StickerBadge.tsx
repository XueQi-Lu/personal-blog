/**
 * Round paper sticker used as the site emblem.
 * Drawn with tokens so it flips with the theme (navy disc by day, cream disc at night).
 */
export function StickerBadge({ className }: { className?: string }) {
  const ink = "rgb(var(--c-line))";
  const paper = "rgb(var(--c-bg-soft))";
  const accent = "rgb(var(--c-accent))";
  const azure = "rgb(var(--c-azure))";

  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" aria-hidden>
      <circle cx="50" cy="50" r="46" fill={ink} />
      <circle cx="50" cy="50" r="46" stroke={accent} strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="40" stroke={paper} strokeOpacity="0.28" strokeWidth="0.8" strokeDasharray="1.5 4" />

      {/* cloud */}
      <path
        d="M32 56a8 8 0 0 1 1.6-15.8 11 11 0 0 1 21-2.4 8.5 8.5 0 0 1 12 7.6 7.6 7.6 0 0 1-6.4 10.6Z"
        fill={paper}
        fillOpacity="0.92"
      />

      {/* swirl ribbon */}
      <path
        d="M20 62c14-16 30-20 44-12 8 5 12 12 12 20"
        stroke={accent}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M24 70c12-12 26-15 38-9"
        stroke={azure}
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />

      {/* stars */}
      <path d="M70 24l2.2 5.2 5.4.5-4.1 3.6 1.2 5.3-4.7-2.8-4.7 2.8 1.2-5.3-4.1-3.6 5.4-.5Z" fill={paper} fillOpacity="0.9" />
      <circle cx="30" cy="30" r="1.6" fill={paper} fillOpacity="0.7" />
      <circle cx="84" cy="46" r="1.3" fill={accent} />
    </svg>
  );
}
