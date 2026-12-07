"use client";

import { useActionState, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { ImageUploader } from "@/components/admin/ImageUploader";
import { savePostAction, type PostFormState } from "@/lib/actions/posts";
import { estimateReadingTime, slugify } from "@/lib/utils";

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

  const tools = [
    { label: "H2", run: () => insert("\n## ", "\n", "小标题") },
    { label: "B", run: () => insert("**", "**", "加粗文字") },
    { label: "I", run: () => insert("*", "*", "斜体") },
    { label: "`", run: () => insert("`", "`", "code") },
    { label: "{}", run: () => insert("\n```ts\n", "\n```\n", "console.log('hello')") },
    { label: ">", run: () => insert("\n> ", "\n", "引用") },
    { label: "[]", run: () => insert("[", "](https://)", "链接文字") },
    { label: "——", run: () => insert("\n\n---\n\n") },
  ];

  return (
    <form action={formAction} className="pb-24">
      {post?.id && <input type="hidden" name="id" value={post.id} />}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line/40 pb-4">
        <div>
          <p className="eyebrow text-cyan">
            {post ? "MISSION LOG · EDIT ENTRY" : "MISSION LOG · NEW ENTRY"}
          </p>
          <h1 className="mt-1 font-display text-2xl text-fg">
            {post ? "编辑文章" : "新建文章"}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/admin/posts" className="btn-ghost text-xs">
            取消
          </Link>
          <button type="submit" disabled={pending} className="btn-primary text-xs disabled:opacity-60">
            {pending ? "保存中…" : "保存文章"}
          </button>
        </div>
      </div>

      {state?.error && (
        <p role="alert" className="mb-5 border border-cyan bg-cyan/10 px-4 py-3 font-mono text-sm text-cyan">
          {state.error}
        </p>
      )}

      <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
        {/* Main column */}
        <div className="space-y-5">
          <div className="panel p-5">
            <label htmlFor="title" className="label">
              标题 <span className="text-pink">*</span>
            </label>
            <input
              id="title"
              name="title"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              required
              maxLength={160}
              placeholder="给这篇文章起一个标题"
              className="field !text-lg !font-semibold"
            />

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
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
                <p className="mt-1.5 text-[11px] text-muted/80">留空或重复时会自动处理。</p>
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

          <div className="panel overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-line/40 px-4 py-2.5">
              <div className="flex gap-1">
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
                    className={
                      tab === key
                        ? "border border-cyan bg-cyan px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-bg-soft"
                        : "border border-transparent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted hover:border-line/40 hover:text-fg"
                    }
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
                    className="border border-line/40 bg-panel px-1.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-line hover:bg-fg hover:text-bg"
                    title={tool.label}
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
                className="min-h-[520px] w-full resize-y bg-transparent px-5 py-4 font-mono text-[13px] leading-relaxed text-fg/90 outline-none placeholder:text-muted/40"
              />
            ) : (
              <>
                <input type="hidden" name="content" value={content} />
                <div className="min-h-[520px] max-h-[720px] overflow-y-auto px-5 py-4">
                  {content.trim() ? (
                    <div className="prose-cyber">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
                    </div>
                  ) : (
                    <p className="text-sm text-muted/80">还没有内容。切回「编辑」开始写作。</p>
                  )}
                </div>
              </>
            )}

            <div className="flex items-center justify-between border-t border-line/20 px-4 py-2 font-mono text-[11px] text-muted/85">
              <span>{content.length} 字符</span>
              <span>约 {readingTime} 分钟阅读</span>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="panel space-y-4 p-5">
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
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted/80">
                按北京时间（UTC+8）填写。留空时，发布状态下会自动使用当前时间；未来时间即定时发布。
              </p>
            </div>
          </div>

          <div className="panel space-y-4 p-5">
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
                <p className="text-[11px] text-muted/80">
                  还没有标签，<Link href="/admin/tags" className="text-cyan">去创建</Link>。
                </p>
              ) : (
                <div className="max-h-44 space-y-1.5 overflow-y-auto pr-1">
                  {tags.map((tag) => (
                    <label
                      key={tag.id}
                      className="flex cursor-pointer items-center gap-2 rounded-none px-2 py-1.5 text-xs text-fg/80 hover:bg-bg-soft"
                    >
                      <input
                        type="checkbox"
                        name="tagIds"
                        value={tag.id}
                        defaultChecked={post?.tagIds.includes(tag.id)}
                        className="h-3.5 w-3.5 accent-[rgb(var(--c-cyan))]"
                      />
                      #{tag.name}
                    </label>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="panel p-5">
            <ImageUploader
              name="coverImage"
              defaultValue={post?.coverImage ?? ""}
              hint="支持 Blob 上传（≤ 4MB）或外链"
            />
          </div>
        </aside>
      </div>

      {/* Mobile sticky save */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line/60 bg-bg-soft p-3 xl:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-1">
          <span className="text-[11px] text-muted">
            {status === "PUBLISHED" ? "发布后可见" : "草稿不会出现在前台"}
          </span>
          <button type="submit" disabled={pending} className="btn-primary text-xs disabled:opacity-60">
            {pending ? "保存中…" : "保存文章"}
          </button>
        </div>
      </div>
    </form>
  );
}
