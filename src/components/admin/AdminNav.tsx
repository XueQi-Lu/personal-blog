"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/admin", label: "概览", code: "01", en: "DASH", exact: true },
  { href: "/admin/posts", label: "文章", code: "02", en: "POSTS" },
  { href: "/admin/categories", label: "分类", code: "03", en: "CATS" },
  { href: "/admin/tags", label: "标签", code: "04", en: "TAGS" },
  { href: "/admin/settings", label: "站点设置", code: "05", en: "CONFIG" },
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
              "group relative flex items-center justify-between border-l-2 px-3 py-2.5 transition-colors",
              active
                ? "border-cyan bg-bg-soft text-fg"
                : "border-transparent text-muted hover:bg-bg-soft hover:text-fg",
            )}
          >
            <span className="flex items-center gap-2.5">
              <span className={cn("font-mono text-[8px]", active ? "text-cyan" : "text-muted/50")}>
                {item.code}
              </span>
              <span className="font-mono text-[12px]">{item.label}</span>
            </span>
            <span
              className={cn(
                "font-mono text-[8px] uppercase tracking-[0.16em]",
                active ? "text-cyan" : "text-muted/35 group-hover:text-cyan/70",
              )}
            >
              {item.en}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
