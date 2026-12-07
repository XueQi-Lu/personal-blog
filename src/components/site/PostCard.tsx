import Link from "next/link";

import { SmartImage } from "@/components/site/SmartImage";
import type { PostWithRelations } from "@/lib/posts";
import { cn, formatDate } from "@/lib/utils";

export function PostCard({
  post,
  className,
  priority = false,
}: {
  post: PostWithRelations;
  className?: string;
  priority?: boolean;
}) {
  return (
    <article className={cn("group h-full", className)}>
      <Link href={`/posts/${post.slug}`} className="block h-full">
        <div className="relative flex h-full flex-col border border-line/50 bg-panel shadow-print-sm transition-all duration-200 ease-out group-hover:-translate-y-0.5 group-hover:border-cyan/70 group-hover:shadow-print">
          <div className="film-frame relative aspect-[16/9] overflow-hidden border-b border-line/30">
            {post.coverImage ? (
              <SmartImage
                src={post.coverImage}
                alt={post.title}
                priority={priority}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
              />
            ) : (
              <div className="tech-grid-fine flex h-full w-full items-center justify-center bg-bg">
                <span className="font-mono text-[10px] tracking-[0.32em] text-cyan/70">
                  NO SIGNAL
                </span>
              </div>
            )}
            {post.category && (
              <span className="absolute left-2.5 top-2.5 z-10 max-w-[70%] truncate border border-cyan/60 bg-bg-soft/95 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-cyan">
                {post.category.name}
              </span>
            )}
            <span className="absolute bottom-2.5 right-2.5 z-10 border border-line/40 bg-bg-soft/95 px-1.5 py-0.5 font-mono text-[9px] tracking-[0.1em] text-fg">
              T+{post.readingTime}M
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between gap-2 border-b border-line/15 pb-2 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <time dateTime={post.publishedAt?.toISOString()}>{formatDate(post.publishedAt)}</time>
              <span className="text-cyan">LOG / {post.id.slice(-4).toUpperCase()}</span>
            </div>

            <h3 className="mt-3 font-display text-[19px] leading-[1.3] text-fg transition-colors group-hover:text-cyan">
              {post.title}
            </h3>
            {post.excerpt && (
              <p className="mt-2.5 line-clamp-3 text-[13px] leading-relaxed text-muted">
                {post.excerpt}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
              <div className="flex min-w-0 flex-wrap gap-x-2 gap-y-1">
                {post.tags.slice(0, 2).map(({ tag }) => (
                  <span key={tag.id} className="truncate font-mono text-[10px] text-pink">
                    #{tag.name}
                  </span>
                ))}
              </div>
              <span className="grid h-7 w-7 shrink-0 place-items-center border border-line/40 font-mono text-xs text-muted transition-all group-hover:border-cyan group-hover:bg-cyan group-hover:text-bg-soft">
                →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
