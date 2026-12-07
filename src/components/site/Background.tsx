export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="tech-grid-fine absolute inset-0 opacity-70" />
      <div className="tech-grid absolute inset-0" />

      {/* Orbital arcs */}
      <svg
        className="absolute -right-48 -top-44 h-[52rem] w-[52rem] text-line/[0.13]"
        viewBox="0 0 800 800"
        fill="none"
      >
        <circle cx="400" cy="400" r="250" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
        <circle cx="400" cy="400" r="330" stroke="currentColor" strokeWidth="1" strokeDasharray="1 14" />
        <ellipse
          cx="400"
          cy="400"
          rx="380"
          ry="160"
          stroke="currentColor"
          strokeWidth="1"
          transform="rotate(-28 400 400)"
          strokeDasharray="5 12"
        />
        <circle cx="400" cy="70" r="2.5" fill="currentColor" />
      </svg>

      <svg
        className="absolute -bottom-40 -left-40 h-[34rem] w-[34rem] text-line/[0.1]"
        viewBox="0 0 500 500"
        fill="none"
      >
        <circle cx="250" cy="250" r="170" stroke="currentColor" strokeDasharray="3 9" />
        <ellipse
          cx="250"
          cy="250"
          rx="235"
          ry="90"
          stroke="currentColor"
          transform="rotate(18 250 250)"
          strokeDasharray="2 10"
        />
      </svg>

      {/* Registration ticks */}
      <div className="absolute left-6 top-28 hidden h-12 w-px bg-line/20 lg:block" />
      <div className="absolute left-6 top-28 hidden h-px w-3 bg-line/20 lg:block" />
      <div className="absolute bottom-28 right-6 hidden h-12 w-px bg-line/20 lg:block" />
      <div className="absolute bottom-28 right-6 hidden h-px w-3 bg-line/20 lg:block" />

      <span className="absolute left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 font-mono text-[9px] tracking-[0.32em] text-line/25 lg:block">
        LAT 34.05 / LON 118.24
      </span>
      <span className="absolute bottom-24 right-4 hidden font-mono text-[9px] tracking-[0.3em] text-line/25 lg:block">
        FRAME 001 · REV C
      </span>
      <span className="absolute right-5 top-32 hidden font-mono text-[9px] tracking-[0.3em] text-line/20 sm:block">
        SEQ 2026.12
      </span>

      <div className="film-grain absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
