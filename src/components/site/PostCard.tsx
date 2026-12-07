import Link from "next/link";

import {
  ClockDoodle,
  Heart,
  Paperclip,
  Sparkle,
  Star,
} from "@/components/site/Doodles";
import { SmartImage } from "@/components/site/SmartImage";
import type { PostWithRelations } from "@/lib/posts";
import { cn, formatDate } from "@/lib/utils";

export function PostCard({
  post,
  className,
  priority = false,
  no,
}: {
  post: PostWithRelations;
  className?: string;
  priority?: boolean;
  no?: string;
}) {
  const number = no ?? String(post.id.replace(/[^0-9]/g, "").slice(-2) || "01");

  return (
    <article className={cn("group h-full", className)}>
      <Link href={`/posts/${post.slug}`} className="block h-full">
        <div className="relative flex h-full flex-col rounded-torn border border-line/[0.12] bg-panel p-3 shadow-paper-sm transition-all duration-200 ease-out group-hover:-translate-y-1 group-hover:shadow-lift">
          {/* washi tape */}
          <span
            aria-hidden
            className="tape absolute -left-3 -top-2 h-5 w-[70px] rotate-[-9deg]"
          />
          <span
            aria-hidden
            className="tape tape-blue absolute -right-3 -top-1.5 h-5 w-[58px] rotate-[8deg] opacity-80"
          />
          <Paperclip
            aria-hidden
            className="absolute -right-1 bottom-6 hidden h-5 w-5 rotate-[18deg] text-azure/60 sm:block"
          />

          {/* photo */}
          <div className="relative overflow-hidden rounded-[3px] border-[5px] border-white bg-line/[0.06] shadow-inner dark:border-panel">
            <div className="aspect-[16/10] w-full">
              {post.coverImage ? (
                <SmartImage
                  src={post.coverImage}
                  alt={post.title}
                  priority={priority}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="photo-img h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <div className="paper-grid-fine flex h-full w-full flex-col items-center justify-center gap-1 bg-bg-soft">
                  <Sparkle className="h-5 w-5 text-azure/70" />
                  <span className="hand text-[16px] text-muted">这里空着</span>
                </div>
              )}
            </div>

            {post.category && (
              <span className="absolute left-2 top-2 max-w-[78%] truncate rounded-[4px_10px_4px_10px] border border-line/25 bg-bg-soft/95 px-2 py-0.5 font-brush text-[13px] tracking-wide text-fg">
                {post.category.name}
              </span>
            )}
          </div>

          <div className="mt-3 flex items-baseline gap-3 px-1">
            <span className="hand text-[19px] leading-none font-bold text-accent">
              NO.{number}
            </span>
            <time dateTime={post.publishedAt?.toISOString()} className="font-mono text-[11px] text-muted">
              {formatDate(post.publishedAt)}
            </time>
          </div>

          <h3 className="mt-2 px-1 font-brush text-[21px] leading-snug text-fg transition-colors group-hover:text-accent">
            {post.title}
            <Star className="ml-1.5 inline h-3.5 w-3.5 -translate-y-0.5 text-accent/80" />
          </h3>

          {post.excerpt && (
            <p className="mt-2 line-clamp-2 px-1 text-[13.5px] leading-relaxed text-muted">
              {post.excerpt}
            </p>
          )}

          <div className="mt-auto flex items-end justify-between gap-3 px-1 pt-4">
            <span className="flex items-center gap-1.5 text-[12.5px] text-muted">
              <ClockDoodle className="h-4 w-4 text-azure" />
              {post.readingTime} 分钟阅读
            </span>
            <span className="flex items-center gap-2 text-accent/70">
              <Heart className="h-4 w-4" />
              <span
                aria-hidden
                className="hidden h-4 w-6 rounded-[2px] border border-dashed border-azure/60 sm:block"
              />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
