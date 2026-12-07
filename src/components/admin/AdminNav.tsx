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
    <nav className="space-y-1">
      {ITEMS.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors",
              active
                ? "bg-gradient-to-r from-cyan/15 to-transparent text-cyan"
                : "text-muted hover:bg-panel/50 hover:text-fg",
            )}
          >
            <span className="flex items-center gap-3">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full transition-all",
                  active ? "bg-cyan shadow-[0_0_8px_2px_rgba(56,232,255,0.6)]" : "bg-line/60",
                )}
              />
              {item.label}
            </span>
            <span className="text-[9px] tracking-widest text-muted/40 group-hover:text-cyan/50">
              {item.jp}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
