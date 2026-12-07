"use client";

import { useActionState, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ImageUploader } from "@/components/admin/ImageUploader";
import { BookmarkDoodle, ClockDoodle } from "@/components/site/Doodles";
import { savePostAction, type PostFormState } from "@/lib/actions/posts";
import { cn, estimateReadingTime, slugify } from "@/lib/utils";

export type EditorPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  coverImage: string | null;
  status: "DRAFT" | "PUBLISHED";
  publishedAtLocal: string;
  categoryId: string | null;
  tagIds: string[];
};

type Option = { id: string; name: string };

export function PostEditor({
  post,
  categories,
  tags,
}: {
  post?: EditorPost;
  categories: Option[];
  tags: Option[];
}) {
  const [state, formAction, pending] = useActionState<PostFormState, FormData>(
    savePostAction,
    null,
  );

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(post?.slug));
  const [content, setContent] = useState(post?.content ?? "");
  const [status, setStatus] = useState<"DRAFT" | "PUBLISHED">(post?.status ?? "DRAFT");
  const [tab, setTab] = useState<"write" | "preview">("write");

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const readingTime = useMemo(() => estimateReadingTime(content), [content]);

  function onTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value));
  }

  function insert(prefix: string, suffix = "", placeholder = "") {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? content.length;
    const end = el.selectionEnd ?? content.length;
    const selected = content.slice(start, end) || placeholder;
    const next = `${content.slice(0, start)}${prefix}${selected}${suffix}${content.slice(end)}`;
    setContent(next);
    requestAnimationFrame(() => {
      el.focus();
      const cursor = start + prefix.length + selected.length;
      el.setSelectionRange(cursor, cursor);
    });
  }

  /** Ctrl/⌘ + S 保存，B 加粗，I 斜体 — 只拦截编辑器相关的组合键。 */
  function onKeyDown(e: KeyboardEvent<HTMLFormElement>) {
    if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
    const key = e.key.toLowerCase();
    if (key === "s") {
      e.preventDefault();
      formRef.current?.requestSubmit();
    } else if (key === "b" && document.activeElement === textareaRef.current) {
      e.preventDefault();
      insert("**", "**", "加粗文字");
    } else if (key === "i" && document.activeElement === textareaRef.current) {
      e.preventDefault();
      insert("*", "*", "斜体");
    }
  }

  const tools = [
    { label: "H2", run: () => insert("\n## ", "\n", "小标题") },
    { label: "B", run: () => insert("**", "**", "加粗文字") },
    { label: "I", run: () => insert("*", "*", "斜体") },
    { label: "`", run: () => insert("`", "`", "code") },
    { label: "{}", run: () => insert("\n```ts\n", "\n```\n", "console.log('hello')") },
    { label: ">", run: () => insert("\n> ", "\n", "引用") },
    { label: "[]", run: () => insert("[", "](https://)", "链接文字") },
    { label: "img", run: () => insert("![", "](https://)", "图片描述") },
    { label: "——", run: () => insert("\n\n---\n\n") },
  ];

  return (
    <form ref={formRef} action={formAction} onKeyDown={onKeyDown} className="pb-24">
      {post?.id && <input type="hidden" name="id" value={post.id} />}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-brush text-[2rem] leading-none text-fg sm:text-[2.3rem]">
            {post ? "编辑文章" : "新建文章"}
          </h1>
          <p className="hand mt-2 text-[17px] text-muted">
            {post ? "edit · 再改一笔" : "new entry · 写下新的一页"}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/posts" className="btn-ghost">
            取消
          </Link>
          <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
            {pending ? "保存中…" : "保存文章"}
          </button>
        </div>
      </div>

      {state?.error && (
        <p
          role="alert"
          className="note mb-5 !border-accent/30 !bg-accent/10 px-4 py-3 text-[13px] text-accent"
        >
          {state.error}
        </p>
      )}

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="min-w-0 space-y-6">
          <div className="card relative space-y-4 p-5">
            <span
              aria-hidden
              className="tape absolute -right-3 -top-2.5 h-5 w-[66px] rotate-[11deg] opacity-80"
            />
            <div>
              <label htmlFor="title" className="label">
                标题 <span className="text-accent">*</span>
              </label>
              <input
                id="title"
                name="title"
                value={title}
                onChange={(e) => onTitleChange(e.target.value)}
                required
                maxLength={160}
                placeholder="给这一页起个名字"
                className="field !bg-brush !text-[1.35rem] !leading-tight"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="slug" className="label">
                  Slug / 链接别名
                </label>
                <input
                  id="slug"
                  name="slug"
                  value={slug}
                  onChange={(e) => {
                    setSlug(e.target.value);
                    setSlugTouched(true);
                  }}
                  placeholder="auto-generated-from-title"
                  className="field font-mono !text-xs"
                />
                <p className="mt-1.5 text-[12px] text-muted">留空或重复时会自动处理。</p>
              </div>
              <div>
                <label htmlFor="excerpt" className="label">
                  摘要
                </label>
                <textarea
                  id="excerpt"
                  name="excerpt"
                  defaultValue={post?.excerpt ?? ""}
                  rows={2}
                  placeholder="留空会根据正文自动生成"
                  className="field resize-none"
                />
              </div>
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-line/20 px-4 py-2.5">
              <div className="flex gap-1.5">
                {(
                  [
                    ["write", "编辑"],
                    ["preview", "预览"],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setTab(key)}
                    className={cn(
                      "pill",
                      tab === key
                        ? "!border-transparent !bg-accent !text-[#fdfbf6]"
                        : "pill-ink opacity-80",
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1">
                {tools.map((tool) => (
                  <button
                    key={tool.label}
                    type="button"
                    onClick={tool.run}
                    title={tool.label}
                    className="rounded-[6px_3px_7px_4px] border border-line/25 bg-bg-soft px-2 py-1 font-mono text-[11.5px] text-muted transition-colors hover:border-azure hover:bg-panel hover:text-fg"
                  >
                    {tool.label}
                  </button>
                ))}
              </div>
            </div>

            {tab === "write" ? (
              <textarea
                ref={textareaRef}
                name="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={26}
                spellCheck={false}
                placeholder={"在这里用 Markdown 写作…\n\n## 小标题\n\n正文、`代码`、[链接](https://example.com)、列表、引用都可以。"}
                className="ruled min-h-[520px] w-full resize-y bg-transparent px-5 py-4 text-[13.5px] leading-[32px] text-fg/90 outline-none placeholder:text-muted/50"
              />
            ) : (
              <>
                <input type="hidden" name="content" value={content} />
                <div className="ruled min-h-[520px] max-h-[720px] overflow-y-auto px-5 py-4">
                  {content.trim() ? (
                    <div className="prose-journal">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm text-muted">还没有内容。切回「编辑」开始写作。</p>
                  )}
                </div>
              </>
            )}

            <div className="flex items-center justify-between gap-3 border-t border-dashed border-line/20 px-4 py-2 text-[12px] text-muted">
              <span className="hidden font-mono text-[11px] text-muted/70 sm:inline">
                Ctrl/⌘ S 保存 · B 加粗 · I 斜体
              </span>
              <span className="flex items-center gap-4">
                <span>{content.length} 字符</span>
                <span className="hand text-[16px]">约 {readingTime} 分钟读完</span>
              </span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="min-w-0 space-y-6">
          <div className="card space-y-4 p-5">
            <p className="flex items-center gap-2 font-brush text-[1.15rem] text-fg">
              <ClockDoodle className="h-4 w-4 text-azure" />
              状态与时间
            </p>
            <div>
              <label htmlFor="status" className="label">
                状态
              </label>
              <select
                id="status"
                name="status"
                value={status}
                onChange={(e) => setStatus(e.target.value as "DRAFT" | "PUBLISHED")}
                className="field"
              >
                <option value="DRAFT">草稿 (DRAFT)</option>
                <option value="PUBLISHED">已发布 (PUBLISHED)</option>
              </select>
            </div>

            <div>
              <label htmlFor="publishedAt" className="label">
                发布时间（北京时间，可留空）
              </label>
              <input
                id="publishedAt"
                name="publishedAt"
                type="datetime-local"
                defaultValue={post?.publishedAtLocal ?? ""}
                className="field !text-xs"
              />
              <p className="mt-1.5 text-[12px] leading-[1.85] text-muted">
                按北京时间（UTC+8）填写。留空时，发布状态下会自动使用当前时间；未来时间即定时发布。
              </p>
            </div>
          </div>

          <div className="card space-y-4 p-5">
            <p className="flex items-center gap-2 font-brush text-[1.15rem] text-fg">
              <BookmarkDoodle className="h-4 w-4 text-accent" />
              归类
            </p>
            <div>
              <label htmlFor="categoryId" className="label">
                分类
              </label>
              <select
                id="categoryId"
                name="categoryId"
                defaultValue={post?.categoryId ?? ""}
                className="field"
              >
                <option value="">未分类</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="label">标签</span>
              {tags.length === 0 ? (
                <p className="text-[12px] text-muted">
                  还没有标签，
                  <Link href="/admin/tags" className="text-accent hover:underline">
                    去创建
                  </Link>
                  。
                </p>
              ) : (
                <div className="max-h-44 space-y-1 overflow-y-auto pr-1">
                  {tags.map((tag) => (
                    <label
                      key={tag.id}
                      className="flex cursor-pointer items-center gap-2 rounded-[8px_3px_9px_4px] px-2 py-1.5 text-[13px] text-fg/85 transition-colors hover:bg-bg-soft"
                    >
                      <input
                        type="checkbox"
                        name="tagIds"
                        value={tag.id}
                        defaultChecked={post?.tagIds.includes(tag.id)}
                        className="h-3.5 w-3.5 accent-[rgb(var(--c-accent))]"
                      />
                      <span className="font-brush text-[15px]">#{tag.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="card p-5">
            <ImageUploader
              name="coverImage"
              defaultValue={post?.coverImage ?? ""}
              hint="支持 Blob 上传（≤ 4MB）或外链"
            />
          </div>
        </aside>
      </div>

      {/* Mobile sticky save */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line/20 bg-panel/95 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md xl:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-1">
          <span className="text-[12px] text-muted">
            {status === "PUBLISHED" ? "发布后可见" : "草稿不会出现在前台"}
          </span>
          <button type="submit" disabled={pending} className="btn-primary disabled:opacity-60">
            {pending ? "保存中…" : "保存文章"}
          </button>
        </div>
      </div>
    </form>
  );
}
