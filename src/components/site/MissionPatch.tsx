export function MissionPatch({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      aria-hidden
    >
      <defs>
        <path
          id={id}
          d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
        />
      </defs>

      <circle cx="100" cy="100" r="95" stroke="currentColor" strokeWidth="1" opacity="0.9" />
      <circle
        cx="100"
        cy="100"
        r="88"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeDasharray="2 5"
        opacity="0.45"
      />

      <text
        fill="currentColor"
        fontSize="7.2"
        letterSpacing="2.5"
        fontFamily="var(--font-mono)"
        opacity="0.85"
      >
        <textPath href={`#${id}`} startOffset="3%">
          YUKI NO MA · PERSONAL MISSION LOG · REV C ·
        </textPath>
      </text>

      <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
      <ellipse
        cx="100"
        cy="100"
        rx="66"
        ry="23"
        stroke="rgb(var(--c-cyan))"
        strokeWidth="1"
        strokeDasharray="3 4"
        transform="rotate(-28 100 100)"
        opacity="0.9"
      />
      <circle cx="100" cy="100" r="27" stroke="currentColor" strokeWidth="1" />
      <path d="M100 73a27 27 0 0 0 0 54Z" fill="rgb(var(--c-cyan))" opacity="0.82" />
      <circle cx="100" cy="100" r="9" stroke="currentColor" strokeWidth="0.75" opacity="0.7" />

      <circle cx="150" cy="72" r="2.6" fill="currentColor" />
      <circle cx="48" cy="126" r="1.8" fill="rgb(var(--c-cyan))" />
      <circle cx="140" cy="138" r="1.5" fill="currentColor" opacity="0.7" />

      <path d="M100 38v8M100 154v8M38 100h8M154 100h8" stroke="currentColor" strokeWidth="0.75" opacity="0.55" />

      {/* satellite */}
      <g transform="translate(154 44)" stroke="currentColor" strokeWidth="0.8" opacity="0.9">
        <rect x="-4" y="-4" width="8" height="8" fill="rgb(var(--c-cyan))" stroke="none" />
        <path d="M-10 -4h-6M10 -4h6M-4 4v6M4 4v6" />
      </g>
    </svg>
  );
}
