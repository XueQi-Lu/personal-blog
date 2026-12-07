export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="halftone-soft absolute inset-0 opacity-70" />
      <div className="speed-lines absolute -right-10 top-0 h-[80vh] w-[72vw] opacity-70" />
      <div className="absolute -left-40 bottom-0 h-[30rem] w-[30rem] rounded-full border-[3px] border-line/15 bg-cyan/[0.035]" />
      <div className="absolute left-1/2 top-24 h-40 w-40 -translate-x-1/2 rounded-full border-[3px] border-line/10" />
      <span className="vertical-jp absolute right-3 top-32 hidden select-none font-manga text-[7rem] leading-none text-line/[0.05] lg:block">
        漫画
      </span>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
