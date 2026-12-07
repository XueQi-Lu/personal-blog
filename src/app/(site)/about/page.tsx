import Link from "next/link";

import {
  BrushUnderline,
  CatSilhouette,
  GithubDoodle,
  Heart,
  MailDoodle,
  Paperclip,
  Sparkle,
  Star,
} from "@/components/site/Doodles";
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
    text: "把想法做成能跑的东西：一些小工具、播放器，还有这个博客。",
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
      <header className="mb-9">
        <p className="eyebrow text-muted">
          <Star className="h-3.5 w-3.5 text-accent" />
          about · 关于这个本子
        </p>
        <div className="mt-2.5 flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-brush text-[2.4rem] leading-none text-fg sm:text-[2.9rem]">关于</h1>
          <span className="stamp -rotate-[1.5deg] text-[14px]">EST. 2022</span>
        </div>
        <p className="mt-3.5 max-w-2xl text-[14px] leading-[1.95] text-muted">{site.tagline}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
        {/* 名片 ------------------------------------------------------- */}
        <aside className="space-y-6">
          <div className="card relative p-5">
            <span
              aria-hidden
              className="tape absolute -left-3 -top-2.5 h-5 w-[70px] rotate-[-13deg]"
            />
            <span
              aria-hidden
              className="tape tape-blue absolute -right-3 -bottom-2 h-5 w-[60px] rotate-[9deg] opacity-85"
            />
            <div className="photo mx-auto max-w-[240px] -rotate-[1deg] p-1.5">
              <div className="relative aspect-square overflow-hidden rounded-[3px]">
                <SmartImage
                  src={site.avatarUrl || "/avatar.webp"}
                  alt={`${site.siteName} 的头像`}
                  sizes="(min-width: 1024px) 300px, 100vw"
                  className="photo-img h-full w-full object-cover"
                />
              </div>
            </div>
            <p className="mt-4 text-center font-brush text-[1.7rem] leading-tight text-fg">
              {site.siteName}
            </p>
            <p className="mt-1 text-center hand text-[17px] text-muted">{site.siteNameEn}</p>
            <p className="mt-3 text-center text-[13px] leading-[1.95] text-muted">
              {site.description}
            </p>

            <div className="mt-5 space-y-2 border-t border-dashed border-line/25 pt-4 text-[13px]">
              {site.githubUrl && (
                <p className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5 text-muted">
                    <GithubDoodle className="h-3.5 w-3.5" />
                    GitHub
                  </span>
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="truncate text-accent hover:underline"
                  >
                    {site.githubUrl.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
              {site.email && (
                <p className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-1.5 text-muted">
                    <MailDoodle className="h-3.5 w-3.5" />
                    Email
                  </span>
                  <a href={`mailto:${site.email}`} className="truncate text-accent hover:underline">
                    {site.email}
                  </a>
                </p>
              )}
              <p className="flex items-center justify-between gap-4">
                <span className="text-muted">此刻</span>
                <span className="hand text-[16px] text-fg/80">33.9°N / 118.2°W</span>
              </p>
            </div>

            <CatSilhouette className="pointer-events-none absolute -bottom-4 -right-1 h-9 w-9 rotate-[8deg] text-line/25" />
          </div>

          <div className="note relative -rotate-[1deg] p-5">
            <span
              aria-hidden
              className="tape absolute -right-3 -top-2 h-4 w-[54px] rotate-[12deg] opacity-80"
            />
            <p className="flex items-center gap-2 font-brush text-[1.1rem] text-fg">
              <Heart className="h-4 w-4 text-accent" />
              正在做的事
            </p>
            <p className="mt-2 text-[13px] leading-[1.9] text-fg/75">
              写代码，偶尔写博客；把生活里好看的东西剪下来，贴在这一页。
            </p>
          </div>
        </aside>

        {/* 正文 ------------------------------------------------------- */}
        <div className="min-w-0 space-y-10">
          <section className="card relative p-6 sm:p-8">
            <span
              aria-hidden
              className="tape tape-blue absolute -right-3 -top-2.5 h-5 w-[66px] rotate-[11deg] opacity-85"
            />
            <div className="pointer-events-none absolute -top-9 right-7 hidden w-[96px] rotate-[5deg] sm:block">
              <span aria-hidden className="screentone absolute -left-4 top-8 h-14 w-14 rounded-full opacity-60" />
              <span className="sticker relative block w-full">
                <span className="relative block aspect-[384/500] w-full">
                  <SmartImage
                    src="/doodles/chibi-neko.webp"
                    alt=""
                    sizes="96px"
                    className="h-full w-full object-contain"
                  />
                </span>
              </span>
            </div>
            <h2 className="relative inline-block font-brush text-[1.6rem] leading-tight text-fg">
              关于这个博客
              <BrushUnderline className="absolute -bottom-2 left-0 h-2.5 w-full text-accent/55" />
            </h2>
            <div className="mt-6 space-y-4 text-[14px] leading-[2] text-fg/85">
              <p>
                这里是 {site.siteName}，一个不太正式的个人空间。我会把平时折腾的东西丢在这里：
                前端工程实践、设计笔记、独立开发的过程记录，以及一些看完动画之后无处安放的感想。
              </p>
              <p>
                技术上用 Next.js App Router + TypeScript + Prisma，数据库是 PostgreSQL，
                部署在 Vercel 上。后台是自己写的一套轻量管理界面，够用就好。
              </p>
              <p className="note -rotate-[0.4deg] px-4 py-3 text-[14px] text-fg/85">
                「把喜欢的事情，用认真一点的方式做下去。」
              </p>
            </div>
          </section>

          <section>
            <h2 className="inline-block font-brush text-[1.5rem] leading-tight text-fg">
              常用工具
            </h2>
            <p className="mt-1 hand text-[17px] text-muted">tools · 手边这些东西</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKILLS.map((skill, i) => (
                <span
                  key={skill}
                  className={`pill ${i % 4 === 1 ? "pill-ink" : ""} ${
                    i % 5 === 0 ? "-rotate-[1.2deg]" : i % 5 === 3 ? "rotate-[1.2deg]" : ""
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section>
            <h2 className="inline-block font-brush text-[1.5rem] leading-tight text-fg">
              一点履历
            </h2>
            <p className="mt-1 hand text-[17px] text-muted">timeline · 剪贴簿的几页</p>
            <ol className="mt-5 space-y-6 border-l-2 border-dashed border-line/25 pl-6">
              {TIMELINE.map((item) => (
                <li key={item.year} className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-[31px] top-1 grid h-4 w-4 place-items-center rounded-full bg-accent text-[#fff]"
                  >
                    <Star className="h-2.5 w-2.5" />
                  </span>
                  <p className="hand text-[18px] text-accent">{item.year}</p>
                  <p className="mt-0.5 font-brush text-[1.15rem] leading-snug text-fg">
                    {item.title}
                  </p>
                  <p className="mt-1.5 text-[13.5px] leading-[1.95] text-muted">{item.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <div className="flex flex-wrap items-center gap-3">
            <Link href="/posts" className="btn-primary">
              <Paperclip className="h-4 w-4" />
              开始阅读 →
            </Link>
            {site.email && (
              <a href={`mailto:${site.email}`} className="btn-ghost">
                写封邮件
              </a>
            )}
            <Sparkle className="h-5 w-5 text-azure" />
          </div>
        </div>
      </div>
    </div>
  );
}
