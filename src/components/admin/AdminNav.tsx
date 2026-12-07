"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  BookmarkDoodle,
  GearDoodle,
  GridDoodle,
  Heart,
  NoteDoodle,
} from "@/components/site/Doodles";
import { cn } from "@/lib/utils";

const ITEMS = [
  { href: "/admin", label: "概览", en: "desk", Icon: GridDoodle, exact: true },
  { href: "/admin/posts", label: "文章", en: "notes", Icon: NoteDoodle },
  { href: "/admin/categories", label: "分类", en: "topics", Icon: BookmarkDoodle },
  { href: "/admin/tags", label: "标签", en: "sticks", Icon: Heart },
  { href: "/admin/settings", label: "站点设置", en: "setup", Icon: GearDoodle },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav className="space-y-1.5">
      {ITEMS.map(({ href, label, en, Icon, exact }) => {
        const active = exact ? pathname === href : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              "group relative flex items-center gap-2.5 rounded-full px-3 py-2 transition-colors",
              active
                ? "bg-[#f2eee2]/10 text-[#fbf7ec]"
                : "text-[#f2eee2]/60 hover:bg-[#f2eee2]/5 hover:text-[#fbf7ec]",
            )}
          >
            {active && (
              <span
                aria-hidden
                className="absolute -left-1 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-accent"
              />
            )}
            <Icon className={cn("h-4 w-4 shrink-0", active && "text-accent")} />
            <span className="min-w-0 flex-1 truncate font-brush text-[15px] leading-none">
              {label}
            </span>
            <span
              className={cn(
                "hand shrink-0 text-[14px] leading-none",
                active ? "text-[#f2eee2]/70" : "text-[#f2eee2]/30",
              )}
            >
              {en}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
