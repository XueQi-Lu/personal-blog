"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/", label: "首页" },
  { href: "/posts", label: "文章" },
  { href: "/categories", label: "分类" },
  { href: "/tags", label: "标签" },
  { href: "/about", label: "关于" },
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
              "group relative px-3 py-1.5 text-[15px] tracking-wide transition-colors",
              active ? "text-fg" : "text-muted hover:text-fg",
            )}
          >
            {link.label}
            <span
              className={cn(
                "pointer-events-none absolute -bottom-0.5 left-2 right-2 h-[7px] transition-opacity",
                active ? "opacity-100" : "opacity-0 group-hover:opacity-60",
              )}
              aria-hidden
            >
              <svg
                viewBox="0 0 60 8"
                preserveAspectRatio="none"
                className="h-full w-full text-accent"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M2 5.4C12 2.2 22 6.6 32 3.6s18 2.2 26-.4" />
              </svg>
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
