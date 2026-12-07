"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const ITEMS = [
  {
    href: "/",
    label: "首页",
    icon: <path d="M3.5 10.8 12 3.4l8.5 7.4M5.6 9.6V20h12.8V9.6" />,
  },
  {
    href: "/posts",
    label: "文章",
    icon: <path d="M5.4 3.8h9l4 4v12.4H5.4zM8.4 9.4h7M8.4 13.2h7M8.4 17h4.4" />,
  },
  {
    href: "/categories",
    label: "分类",
    icon: <path d="M4.2 4.6h5.6v5.6H4.2zM14.2 4.6h5.6v5.6h-5.6zM4.2 14.6h5.6v5.6H4.2zM14.2 14.6h5.6v5.6h-5.6z" />,
  },
  {
    href: "/tags",
    label: "标签",
    icon: <path d="M3.6 12.4V3.8h8.6l8 8-8.6 8.6zM7.6 7.8h.01" />,
  },
  {
    href: "/about",
    label: "关于",
    icon: <path d="M12 12.4a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4ZM4.2 20.6a7.8 7.8 0 0 1 15.6 0" />,
  },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line/15 bg-panel/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <span
        aria-hidden
        className="tape tape-cream absolute -top-[9px] left-1/2 h-[18px] w-24 -translate-x-1/2 rotate-[-3deg] opacity-90"
      />
      <ul className="mx-auto flex max-w-md items-stretch justify-between px-2">
        {ITEMS.map((item) => {
          const active =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                className={cn(
                  "relative flex min-h-[54px] flex-col items-center justify-center gap-1 py-2 text-[11px] transition-colors",
                  active ? "text-accent" : "text-muted hover:text-fg",
                )}
              >
                {active && (
                  <span className="absolute inset-x-6 top-0 h-[3px] rounded-full bg-accent/80" aria-hidden />
                )}
                <svg
                  viewBox="0 0 24 24"
                  className="h-[19px] w-[19px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={active ? "1.9" : "1.5"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {item.icon}
                </svg>
                <span className="tracking-wide">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
