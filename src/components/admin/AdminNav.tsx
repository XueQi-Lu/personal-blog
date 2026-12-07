"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/admin", label: "概览", jp: "ダッシュボード", exact: true },
  { href: "/admin/posts", label: "文章", jp: "記事" },
  { href: "/admin/categories", label: "分类", jp: "カテゴリ" },
  { href: "/admin/tags", label: "标签", jp: "タグ" },
  { href: "/admin/settings", label: "站点设置", jp: "設定" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1.5">
      {ITEMS.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex items-center justify-between border-2 px-3 py-2.5 text-sm transition-all",
              active
                ? "border-line bg-fg text-bg shadow-[3px_3px_0_0_rgb(var(--c-cyan))]"
                : "border-transparent text-muted hover:border-line/30 hover:bg-bg-soft hover:text-fg",
            )}
          >
            <span className="flex items-center gap-2.5">
              <span
                className={cn(
                  "h-2 w-2 transition-all",
                  active ? "bg-cyan" : "bg-line/40 group-hover:bg-cyan",
                )}
              />
              <span className="font-manga text-[13px]">{item.label}</span>
            </span>
            <span
              className={cn(
                "font-display text-[9px] tracking-widest",
                active ? "text-bg/60" : "text-muted/50 group-hover:text-cyan",
              )}
            >
              {item.jp}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
