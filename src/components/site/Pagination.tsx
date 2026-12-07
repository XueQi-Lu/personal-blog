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
          "rounded-lg border border-line/30 px-3 py-2 text-xs text-muted transition-colors",
          page === 1
            ? "pointer-events-none opacity-40"
            : "hover:border-cyan/50 hover:text-cyan",
        )}
      >
        ← 上一页
      </Link>

      {pages.map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-xs text-muted/50">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={makeHref(p)}
            className={cn(
              "min-w-9 rounded-lg border px-3 py-2 text-center text-xs transition-colors",
              p === page
                ? "border-cyan/50 bg-cyan/10 text-cyan"
                : "border-line/30 text-muted hover:border-cyan/40 hover:text-cyan",
            )}
          >
            {p}
          </Link>
        ),
      )}

      <Link
        href={makeHref(Math.min(totalPages, page + 1))}
        aria-disabled={page === totalPages}
        className={cn(
          "rounded-lg border border-line/30 px-3 py-2 text-xs text-muted transition-colors",
          page === totalPages
            ? "pointer-events-none opacity-40"
            : "hover:border-cyan/50 hover:text-cyan",
        )}
      >
        下一页 →
      </Link>
    </nav>
  );
}
