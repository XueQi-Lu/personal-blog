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
        <div className="relative flex h-full flex-col border-[3px] border-line bg-panel shadow-[6px_6px_0_0_rgb(var(--c-shadow))] transition-all duration-200 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:shadow-[8px_8px_0_0_rgb(var(--c-cyan))]">
          <div className="manga-image relative aspect-[16/9] overflow-hidden border-b-[3px] border-line">
            {post.coverImage ? (
              <SmartImage
                src={post.coverImage}
                alt={post.title}
                priority={priority}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
              />
            ) : (
              <div className="halftone flex h-full w-full items-center justify-center bg-bg">
                <span className="font-manga text-3xl tracking-[0.2em] text-cyan">記事</span>
              </div>
            )}
            {post.category && (
              <span className="absolute left-3 top-3 z-10 max-w-[70%] -rotate-1 truncate border-2 border-line bg-cyan px-2 py-0.5 font-display text-[10px] tracking-wider text-bg-soft shadow-[2px_2px_0_0_rgb(var(--c-shadow))]">
                {post.category.name}
              </span>
            )}
            <span className="absolute bottom-3 right-3 z-10 border-2 border-line bg-bg-soft px-2 py-0.5 font-display text-[10px] tracking-wider text-fg shadow-[2px_2px_0_0_rgb(var(--c-shadow))]">
              {post.readingTime} MIN
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-center justify-between gap-2 border-b-2 border-line/20 pb-2 font-display text-[9px] tracking-[0.12em] text-muted">
              <time dateTime={post.publishedAt?.toISOString()}>{formatDate(post.publishedAt)}</time>
              <span className="text-cyan">PANEL / LOG</span>
            </div>

            <h3 className="mt-3 font-manga text-[21px] leading-[1.25] text-fg transition-colors group-hover:text-cyan">
              {post.title}
            </h3>
            {post.excerpt && (
              <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                {post.excerpt}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between gap-3 pt-5">
              <div className="flex min-w-0 flex-wrap gap-x-2 gap-y-1">
                {post.tags.slice(0, 2).map(({ tag }) => (
                  <span key={tag.id} className="truncate text-[11px] text-pink">
                    #{tag.name}
                  </span>
                ))}
              </div>
              <span className="grid h-8 w-8 shrink-0 place-items-center border-2 border-line bg-bg-soft font-display text-sm text-fg transition-all group-hover:bg-cyan group-hover:text-bg-soft">
                →
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
