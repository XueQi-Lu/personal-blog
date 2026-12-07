"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const ITEMS = [
  {
    href: "/",
    label: "首页",
    code: "01",
    icon: <path d="M3 10.5 12 3l9 7.5V21H3z" />,
  },
  {
    href: "/posts",
    label: "文章",
    code: "02",
    icon: <path d="M5 4h11l3 3v13H5zM8 9h8M8 13h8M8 17h5" />,
  },
  {
    href: "/categories",
    label: "分类",
    code: "03",
    icon: <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />,
  },
  {
    href: "/tags",
    label: "标签",
    code: "04",
    icon: <path d="M3 12V3h9l9 9-9 9zM7.5 7.5h.01" />,
  },
  {
    href: "/about",
    label: "关于",
    code: "05",
    icon: <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0" />,
  },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line/50 bg-bg-soft/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={cn(
                  "relative flex min-h-[56px] flex-col items-center justify-center gap-1 py-2 font-mono text-[9px] tracking-[0.1em] transition-colors",
                  active ? "text-cyan" : "text-muted hover:text-fg",
                )}
              >
                {active && (
                  <span className="absolute inset-x-4 top-0 h-0.5 bg-cyan" aria-hidden />
                )}
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={active ? "2" : "1.6"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.icon}
                </svg>
                <span className="flex items-baseline gap-1">
                  <span className={cn("text-[7px]", active ? "text-cyan/70" : "text-muted/50")}>
                    {item.code}
                  </span>
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
