export function Background({ edgeText = true }: { edgeText?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* graph paper */}
      <div className="paper-grid-fine absolute inset-0 opacity-70" />
      <div className="paper-grid absolute inset-0 opacity-60" />

      {/* pale blue technical line work */}
      <svg
        className="absolute -left-40 top-10 h-[36rem] w-[36rem] text-azure/[0.28]"
        viewBox="0 0 600 600"
        fill="none"
        stroke="currentColor"
      >
        <circle cx="300" cy="300" r="230" strokeWidth="1" strokeDasharray="1 7" />
        <circle cx="300" cy="300" r="168" strokeWidth="1" strokeOpacity="0.7" />
        <circle cx="300" cy="300" r="96" strokeWidth="1" strokeDasharray="4 8" />
        <path d="M300 60v480M60 300h480" strokeWidth="0.8" strokeOpacity="0.45" />
        <path d="M130 130 470 470M470 130 130 470" strokeWidth="0.7" strokeOpacity="0.3" />
        <path d="M300 108l14 178-14 24-14-24Z" strokeWidth="0.9" strokeOpacity="0.5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="300"
            y1="52"
            x2="300"
            y2="70"
            strokeWidth="1.2"
            transform={`rotate(${deg} 300 300)`}
          />
        ))}
      </svg>

      <svg
        className="absolute -right-52 bottom-[-8rem] h-[40rem] w-[40rem] text-azure/[0.22]"
        viewBox="0 0 600 600"
        fill="none"
        stroke="currentColor"
      >
        <ellipse cx="300" cy="300" rx="280" ry="120" strokeWidth="1" strokeDasharray="3 9" transform="rotate(-18 300 300)" />
        <ellipse cx="300" cy="300" rx="220" ry="90" strokeWidth="0.9" strokeOpacity="0.7" transform="rotate(12 300 300)" />
        <path d="M20 420C140 340 300 400 420 320 500 268 540 250 580 250" strokeWidth="1" strokeDasharray="6 8" />
        <path d="M20 470C150 400 320 450 440 380" strokeWidth="0.8" strokeOpacity="0.6" />
        <circle cx="300" cy="300" r="4" fill="currentColor" stroke="none" fillOpacity="0.5" />
      </svg>

      {/* coordinate ruler along the top */}
      <svg
        className="absolute inset-x-0 top-0 h-8 w-full text-azure/[0.35]"
        viewBox="0 0 1200 32"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
      >
        <line x1="0" y1="8" x2="1200" y2="8" strokeWidth="0.8" strokeOpacity="0.5" />
        {Array.from({ length: 25 }, (_, i) => (
          <line key={i} x1={i * 50} y1="8" x2={i * 50} y2={i % 5 === 0 ? 22 : 15} strokeWidth="0.9" />
        ))}
      </svg>

      {/* registration marks */}
      <div className="absolute left-7 top-24 hidden h-10 w-px bg-azure/40 lg:block" />
      <div className="absolute left-7 top-24 hidden h-px w-10 bg-azure/40 lg:block" />
      <div className="absolute bottom-24 right-7 hidden h-10 w-px bg-azure/40 lg:block" />
      <div className="absolute bottom-24 right-7 hidden h-px w-10 bg-azure/40 lg:block" />

      {edgeText && (
        <>
          <span className="absolute left-4 top-1/2 hidden -translate-y-1/2 -rotate-90 font-hand text-[15px] tracking-wide text-azure/70 lg:block">
            lat 34.05 / lon 118.24
          </span>
          <span className="absolute bottom-28 right-4 hidden font-hand text-[15px] tracking-wide text-azure/70 lg:block">
            no. 07 · rev c
          </span>
          <span className="absolute right-6 top-32 hidden font-hand text-[15px] text-azure/60 sm:block">
            2026.12
          </span>
        </>
      )}

      <div className="grain absolute inset-0" />
    </div>
  );
}
