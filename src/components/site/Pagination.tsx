import Link from "next/link";

import { cn } from "@/lib/utils";
import { ArrowLeftDoodle, ArrowRightDoodle } from "./Doodles";

export function Pagination({
  page,
  totalPages,
  makeHref,
}: {
  page: number;
  totalPages: number;
  makeHref: (page: number) => string;
}) {
  if (totalPages <= 1) return null;

  const pages: (number | "…")[] = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "…") {
      pages.push("…");
    }
  }

  return (
    <nav
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
      aria-label="分页"
    >
      <Link
        href={makeHref(Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={cn(
          "pill border border-line/30 bg-panel px-3.5 py-2 text-[13px] text-fg transition-colors",
          page === 1
            ? "pointer-events-none opacity-40"
            : "hover:border-line hover:bg-line/5",
        )}
      >
        <ArrowLeftDoodle className="h-3.5 w-6 text-accent" />
        上一页
      </Link>

      <span className="flex flex-wrap items-center justify-center gap-1.5">
        {pages.map((p, i) =>
          p === "…" ? (
            <span key={`gap-${i}`} className="px-1 font-hand text-sm text-muted/70">
              …
            </span>
          ) : (
            <Link
              key={p}
              href={makeHref(p)}
              aria-current={p === page ? "page" : undefined}
              className={cn(
                "h-9 min-w-9 rounded-full border px-2.5 text-center text-[13px] transition-colors",
                p === page
                  ? "border-transparent bg-accent text-[rgb(var(--c-bg-soft))] stamp"
                  : "border-line/25 bg-panel text-muted hover:border-line/60 hover:text-fg",
              )}
            >
              {p}
            </Link>
          ),
        )}
      </span>

      <Link
        href={makeHref(Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={cn(
          "pill border border-line/30 bg-panel px-3.5 py-2 text-[13px] text-fg transition-colors",
          page === totalPages
            ? "pointer-events-none opacity-40"
            : "hover:border-line hover:bg-line/5",
        )}
      >
        下一页
        <ArrowRightDoodle className="h-3.5 w-6 text-accent" />
      </Link>
    </nav>
  );
}
