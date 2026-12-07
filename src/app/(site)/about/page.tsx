import Link from "next/link";

import { SmartImage } from "@/components/site/SmartImage";
import { getSite } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata = { title: "关于", alternates: { canonical: "/about" } };

const SKILLS = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "Figma",
  "WebGL",
  "Rust（学习中）",
];

const TIMELINE = [
  {
    year: "2024 —",
    title: "独立开发 & 前端工程",
    text: "把想法做成能跑的东西：一些小工具、播放器、还有这个博客。",
  },
  {
    year: "2022 — 2024",
    title: "在互联网公司写界面",
    text: "组件库、设计系统、性能优化。学会了在约束里做出好看的页面。",
  },
  {
    year: "更早",
    title: "被动画和游戏拯救的少年",
    text: "第一次用 HTML 写出会动的文字时，就决定要一直做这个。",
  },
];

export default async function AboutPage() {
  const site = await getSite();

  return (
    <div className="pt-6">
      <header className="mb-10 border-b border-line/30 pb-5">
        <p className="eyebrow text-cyan">PROFILE / DOSSIER</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-3xl text-fg sm:text-4xl">关于</h1>
          <span className="stamp">REV C · EST. 2022</span>
        </div>
        <p className="mt-3 max-w-2xl font-mono text-[11px] leading-relaxed text-muted">
          {site.tagline}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        {/* Profile card */}
        <aside className="space-y-5">
          <div className="blueprint panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-line/20 px-4 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              <span>CREW FILE / 01</span>
              <span className="text-cyan">ACTIVE</span>
            </div>
            <div className="p-5">
              <div className="film-frame relative aspect-square overflow-hidden border border-line/40">
                <SmartImage
                  src={site.avatarUrl || "/avatar.webp"}
                  alt={`${site.siteName} avatar`}
                  sizes="(min-width: 1024px) 340px, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-4 font-display text-xl text-fg">{site.siteName}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.24em] text-cyan">
                {site.siteNameEn}
              </p>
              <p className="mt-3 font-mono text-[11px] leading-relaxed text-muted">
                {site.description}
              </p>

              <div className="mt-5 space-y-2 border-t border-line/15 pt-4 font-mono text-[10px]">
                {site.githubUrl && (
                  <p className="flex justify-between gap-4">
                    <span className="uppercase tracking-[0.12em] text-muted">GitHub</span>
                    <a
                      href={site.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate text-cyan hover:underline"
                    >
                      {site.githubUrl.replace(/^https?:\/\//, "")}
                    </a>
                  </p>
                )}
                {site.email && (
                  <p className="flex justify-between gap-4">
                    <span className="uppercase tracking-[0.12em] text-muted">Email</span>
                    <a href={`mailto:${site.email}`} className="truncate text-cyan hover:underline">
                      {site.email}
                    </a>
                  </p>
                )}
                <p className="flex justify-between gap-4">
                  <span className="uppercase tracking-[0.12em] text-muted">Coords</span>
                  <span className="text-fg/80">33.9°N / 118.2°W</span>
                </p>
              </div>
            </div>
          </div>

          <div className="panel relative overflow-hidden p-5">
            <div className="tech-grid-fine absolute inset-0 opacity-70" aria-hidden />
            <div className="relative">
              <p className="eyebrow text-fg">STATUS</p>
              <p className="mt-2 flex items-center gap-2 font-mono text-[11px] text-fg/85">
                <span className="signal-pulse h-1.5 w-1.5 bg-cyan" aria-hidden />
                正在写代码，偶尔写博客
              </p>
              <p className="mt-2 font-mono text-[10px] leading-relaxed text-muted">
                如果你也对前端、动画或独立开发感兴趣，欢迎来聊聊。
              </p>
            </div>
          </div>
        </aside>

        {/* Main */}
        <div className="space-y-10">
          <section className="panel p-6 sm:p-8">
            <p className="eyebrow text-cyan">BRIEFING / 简报</p>
            <h2 className="mt-2 font-display text-lg text-fg">关于这个博客</h2>
            <div className="mt-4 space-y-4 font-mono text-[11.5px] leading-[1.9] text-muted">
              <p>
                这里是 {site.siteName}，一个不太正式的个人空间。我会把平时折腾的东西丢在这里：
                前端工程实践、设计笔记、独立开发的过程记录，以及一些看完动画之后无处安放的感想。
              </p>
              <p>
                技术上用 Next.js App Router + TypeScript + Prisma，数据库是 PostgreSQL，
                部署在 Vercel 上。后台是自己写的一套轻量管理界面，够用就好。
              </p>
              <p className="border border-line/40 border-l-[3px] border-l-cyan bg-bg-soft/60 px-4 py-3 text-[12px] text-fg/85">
                「把喜欢的事情，用认真一点的方式做下去。」
              </p>
            </div>
          </section>

          <section>
            <p className="eyebrow text-cyan">TOOLS / 装备</p>
            <h2 className="mt-2 font-display text-lg text-fg">常用工具</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section>
            <p className="eyebrow text-cyan">TIMELINE / 履历</p>
            <h2 className="mt-2 font-display text-lg text-fg">一点履历</h2>
            <ol className="mt-5 space-y-5 border-l border-line/25 pl-6">
              {TIMELINE.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-2.5 w-2.5 border border-cyan bg-bg" aria-hidden />
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan">
                    {item.year}
                  </p>
                  <p className="mt-1 font-display text-sm text-fg">{item.title}</p>
                  <p className="mt-1 font-mono text-[10.5px] leading-relaxed text-muted">
                    {item.text}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-wrap gap-3">
            <Link href="/posts" className="btn-primary">
              开始阅读 →
            </Link>
            {site.email && (
              <a href={`mailto:${site.email}`} className="btn-ghost">
                写封邮件
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
