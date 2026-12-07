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
              "group relative rounded-lg px-3.5 py-2 text-sm transition-colors",
              active ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            <span className="relative z-10">{link.label}</span>
            <span className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-cyan via-violet to-pink opacity-0 transition-opacity group-hover:opacity-70" />
            {active && (
              <span className="absolute inset-0 -z-0 rounded-lg bg-gradient-to-r from-cyan/10 to-pink/10" />
            )}
            <span className="pointer-events-none absolute right-1.5 top-1.5 h-1 w-1 rounded-full bg-cyan opacity-0 shadow-[0_0_6px_2px_rgba(56,232,255,0.6)] transition-opacity group-hover:opacity-100" />
            <span className="sr-only">{link.jp}</span>
          </Link>
        );
      })}
    </nav>
  );
}
