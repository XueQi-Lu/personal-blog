/** Route-level skeleton shown while a page's data is in flight. Deliberately
 *  generic: it only mirrors the shared page rhythm (eyebrow → title → cards). */
export default function SiteLoading() {
  return (
    <div role="status" aria-live="polite" className="py-4">
      <span className="sr-only">正在翻页…</span>

      <div className="skeleton h-4 w-40" />
      <div className="skeleton mt-4 h-12 w-3/4 max-w-xl sm:h-16" />
      <div className="skeleton mt-5 h-4 w-2/3 max-w-md" />

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="card px-5 py-6">
            <div className="skeleton aspect-[16/9] w-full" />
            <div className="skeleton mt-5 h-3 w-20" />
            <div className="skeleton mt-3 h-6 w-4/5" />
            <div className="skeleton mt-3 h-4 w-full" />
            <div className="skeleton mt-2 h-4 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
