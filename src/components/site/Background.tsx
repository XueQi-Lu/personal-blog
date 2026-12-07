export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine bg-grid-fine opacity-[0.18] [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_72%)]" />
      <div className="absolute -top-48 left-1/2 h-[560px] w-[860px] -translate-x-1/2 animate-drift rounded-full bg-cyan/10 blur-[130px]" />
      <div className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full bg-pink/10 blur-[130px]" />
      <div className="absolute left-[-12%] top-1/3 h-[440px] w-[440px] rounded-full bg-violet/10 blur-[130px]" />
      <div className="scanline top-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  );
}
