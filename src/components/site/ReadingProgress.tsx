"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Thin vermilion line pinned to the top of the viewport that fills up as the
 * reader scrolls through an article. Purely decorative.
 *
 * Rendered through a portal because the page wrapper keeps a `transform` from
 * its entrance animation, which would otherwise trap a `fixed` element.
 */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div
        className="h-full origin-left bg-accent shadow-[0_1px_6px_rgb(var(--c-accent)/0.45)] transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>,
    document.body,
  );
}
