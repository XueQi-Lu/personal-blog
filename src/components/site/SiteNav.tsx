"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "首页", jp: "ホーム" },
  { href: "/posts", label: "文章", jp: "記事" },
  { href: "/categories", label: "分类", jp: "カテゴリ" },
  { href: "/tags", label: "标签", jp: "タグ" },
  { href: "/about", label: "关于", jp: "アバウト" },
];

export function SiteNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex items-center gap-1", className)}>
      {LINKS.map((link) => {
        const active =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "relative border-2 px-3 py-1.5 font-display text-[12px] tracking-[0.04em] transition-all",
              active
                ? "-translate-y-0.5 border-line bg-fg text-bg shadow-[2px_2px_0_0_rgb(var(--c-cyan))]"
                : "border-transparent text-muted hover:border-line hover:bg-panel hover:text-fg",
            )}
          >
            {link.label}
            {active && (
              <span className="absolute -right-1 -top-1 h-2 w-2 bg-cyan" aria-hidden />
            )}
            <span className="sr-only">{link.jp}</span>
          </Link>
        );
      })}
    </nav>
  );
}
