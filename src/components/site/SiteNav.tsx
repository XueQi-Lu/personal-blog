"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "首页", code: "01" },
  { href: "/posts", label: "文章", code: "02" },
  { href: "/categories", label: "分类", code: "03" },
  { href: "/tags", label: "标签", code: "04" },
  { href: "/about", label: "关于", code: "05" },
];

export function SiteNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex items-center", className)}>
      {LINKS.map((link) => {
        const active =
          link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "relative px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] transition-colors",
              active ? "text-cyan" : "text-muted hover:text-fg",
            )}
          >
            <span className="mr-1.5 text-[8px] text-muted/55">{link.code}</span>
            {link.label}
            {active && (
              <span className="absolute inset-x-2 bottom-0 h-px bg-cyan" aria-hidden />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
