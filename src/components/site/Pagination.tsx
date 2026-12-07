import Link from "next/link";

import { cn } from "@/lib/utils";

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
    <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="分页">
      <Link
        href={makeHref(Math.max(1, page - 1))}
        aria-disabled={page === 1}
        className={cn(
          "border border-line/40 bg-panel px-3 py-2 font-mono text-[11px] tracking-[0.06em] text-fg transition-colors",
          page === 1
            ? "pointer-events-none opacity-40"
            : "hover:border-cyan hover:text-cyan",
        )}
      >
        ← PREV
      </Link>

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-1 font-mono text-xs text-muted/50">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={makeHref(p)}
            className={cn(
              "min-w-9 border px-3 py-2 text-center font-mono text-[11px] transition-colors",
              p === page
                ? "border-cyan bg-cyan text-bg-soft"
                : "border-line/30 bg-panel text-muted hover:border-cyan/60 hover:text-cyan",
            )}
          >
            {String(p).padStart(2, "0")}
          </Link>
        ),
      )}

      <Link
        href={makeHref(Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={cn(
          "border border-line/40 bg-panel px-3 py-2 font-mono text-[11px] tracking-[0.06em] text-fg transition-colors",
          page === totalPages
            ? "pointer-events-none opacity-40"
            : "hover:border-cyan hover:text-cyan",
        )}
      >
        NEXT →
      </Link>
    </nav>
  );
}
