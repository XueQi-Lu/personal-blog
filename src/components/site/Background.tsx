import {
  CatSilhouette,
  CompassRose,
  Heart,
  Paperclip,
  Sakura,
  Sparkle,
  Star,
} from "@/components/site/Doodles";

export function Background({ edgeText = true }: { edgeText?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* graph paper */}
      <div className="paper-grid-fine absolute inset-0 opacity-70" />
      <div className="paper-grid absolute inset-0 opacity-60" />

      {/* warm paper washes — 让"纸面"不是一片素色 */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            "radial-gradient(38rem 30rem at 12% 6%, rgb(var(--c-gold) / 0.18), transparent 62%)",
            "radial-gradient(44rem 34rem at 88% 16%, rgb(var(--c-accent) / 0.07), transparent 60%)",
            "radial-gradient(36rem 30rem at 8% 84%, rgb(var(--c-azure) / 0.11), transparent 62%)",
            "radial-gradient(30rem 26rem at 80% 90%, rgb(var(--c-gold) / 0.10), transparent 58%)",
          ].join(", "),
        }}
      />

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

      {/* notebook margin line + punch holes */}
      <div className="absolute bottom-0 left-14 top-0 hidden w-px bg-accent/20 sm:block" />
      {[18, 48, 78].map((t) => (
        <span
          key={t}
          className="absolute left-5 hidden h-3.5 w-3.5 rounded-full border border-line/20 bg-bg shadow-[inset_0_1.5px_3px_rgb(var(--c-shadow)/0.22)] lg:block"
          style={{ top: `${t}%` }}
        />
      ))}

      {/* coffee ring stain */}
      <svg
        className="absolute bottom-[5%] left-[2.5%] hidden h-44 w-44 text-accent/[0.13] lg:block"
        viewBox="0 0 160 160"
        fill="none"
        stroke="currentColor"
      >
        <ellipse cx="80" cy="80" rx="58" ry="54" strokeWidth="7" strokeOpacity="0.5" transform="rotate(-6 80 80)" />
        <ellipse cx="80" cy="80" rx="48" ry="45" strokeWidth="2" strokeOpacity="0.7" transform="rotate(-6 80 80)" />
        <path d="M96 30c14 6 24 16 28 30" strokeWidth="5" strokeOpacity="0.35" strokeLinecap="round" />
      </svg>

      {/* washi tape scraps pinned to the desk */}
      <span className="tape absolute left-[6%] top-[112px] hidden h-5 w-[104px] rotate-[-5deg] opacity-40 md:block" />
      <span className="tape-blue absolute right-[9%] top-[44%] hidden h-5 w-[96px] rotate-[8deg] opacity-30 lg:block" />
      <span className="tape-cream absolute bottom-[10%] left-[7%] hidden h-5 w-[84px] rotate-[12deg] opacity-40 lg:block" />

      {/* doodles in the margins */}
      <CompassRose className="absolute right-7 top-[192px] hidden h-10 w-10 rotate-[-9deg] text-azure/[0.16] xl:block" />
      <Paperclip className="absolute left-7 top-[170px] hidden h-7 w-7 rotate-[14deg] text-azure/[0.22] xl:block" />
      <Star className="absolute left-6 top-1/2 hidden h-4 w-4 text-accent/[0.18] xl:block" />
      <Sparkle className="absolute left-8 bottom-[16%] hidden h-5 w-5 text-azure/[0.18] lg:block" />
      <Heart className="absolute left-[31%] bottom-3 hidden h-4 w-4 rotate-[-8deg] text-accent/[0.12] lg:block" />
      <CatSilhouette className="absolute bottom-5 right-7 hidden h-8 w-8 rotate-[7deg] text-line/[0.12] lg:block" />

      {/* sakura petals drifting across the margins */}
      <Sakura className="absolute left-[3%] top-[30%] hidden h-5 w-5 rotate-[14deg] text-accent/30 md:block" />
      <Sakura className="absolute right-[3.5%] top-[58%] hidden h-6 w-6 rotate-[-10deg] text-accent/25 lg:block" />
      <Sakura className="absolute left-[42%] top-[3.5%] hidden h-4 w-4 rotate-[28deg] text-accent/25 xl:block" />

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

      {/* vignette — 边缘略暗，纸面有纵深 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 92% at 50% 40%, transparent 58%, rgb(var(--c-shadow) / 0.055) 100%)",
        }}
      />

      <div className="grain absolute inset-0" />
    </div>
  );
}
