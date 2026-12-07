import Link from "next/link";

import type { PostWithRelations } from "@/lib/posts";
import { cn, formatDate } from "@/lib/utils";
import { SmartImage } from "@/components/site/SmartImage";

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
    <article className={cn("group relative h-full", className)}>
      <Link href={`/posts/${post.slug}`} className="block h-full">
        <div className="gradient-frame h-full transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <div className="flex h-full flex-col overflow-hidden bg-bg-soft/95">
            <div className="relative aspect-[16/9] overflow-hidden">
              {post.coverImage ? (
                <SmartImage
                  src={post.coverImage}
                  alt={post.title}
                  priority={priority}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet/20 via-bg to-cyan/10">
                  <span className="font-jp text-2xl tracking-[0.3em] text-cyan/40">記事</span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-soft via-bg-soft/10 to-transparent opacity-80" />
              {post.category && (
                <span className="absolute left-3 top-3 rounded-full border border-cyan/40 bg-bg/70 px-2.5 py-1 text-[11px] tracking-wider text-cyan backdrop-blur">
                  {post.category.name}
                </span>
              )}
              <span className="absolute bottom-3 right-3 rounded-full bg-bg/70 px-2 py-0.5 text-[11px] text-muted backdrop-blur">
                {post.readingTime} MIN
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-2 flex items-center gap-2 text-[11px] tracking-wider text-muted">
                <time dateTime={post.publishedAt?.toISOString()}>{formatDate(post.publishedAt)}</time>
                <span className="h-px w-6 bg-line/50" />
                <span className="font-display text-cyan/70">LOG</span>
              </div>

              <h3 className="font-jp text-[17px] font-bold leading-snug text-fg transition-colors group-hover:text-cyan">
                {post.title}
              </h3>
              {post.excerpt && (
                <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
              )}

              <div className="mt-auto flex items-center justify-between pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map(({ tag }) => (
                    <span key={tag.id} className="text-[11px] text-violet/80">
                      #{tag.name}
                    </span>
                  ))}
                </div>
                <span className="text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-cyan">
                  →
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
