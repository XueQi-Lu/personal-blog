"use client";

import { useRef, useState } from "react";

export function ImageUploader({
  name,
  defaultValue = "",
  label = "封面图",
  hint,
}: {
  name: string;
  defaultValue?: string;
  label?: string;
  hint?: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function onFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error || `上传失败（HTTP ${res.status}）。可以改用「图片 URL」。`);
        return;
      }
      setUrl(data.url);
    } catch {
      setError("上传请求失败，请检查网络，或直接填写图片 URL。");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <span className="label">{label}</span>

      <div className="flex items-start gap-3">
        <div className="photo relative w-24 shrink-0 -rotate-2">
          <div className="relative overflow-hidden rounded-[3px] border-[4px] border-white bg-line/[0.06] shadow-inner dark:border-panel">
            <div className="aspect-[4/3] w-full">
              {url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={url} alt="封面预览" className="photo-img h-full w-full object-cover" />
              ) : (
                <div className="paper-grid-fine flex h-full w-full items-center justify-center text-[11px] text-muted">
                  还没有照片
                </div>
              )}
            </div>
            {uploading && (
              <div className="absolute inset-0 grid place-items-center bg-bg/85 text-[11px] text-accent">
                贴照片中…
              </div>
            )}
          </div>
          <span className="tape -left-3 -top-2 h-4 w-9 -rotate-[38deg]" aria-hidden="true" />
          <span className="tape tape-blue -bottom-2 -right-3 h-4 w-9 rotate-[38deg]" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1 space-y-2.5">
          <input
            type="text"
            name={name}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://… 或留空"
            className="field"
          />
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={onFileChange}
              className="peer sr-only"
              id={`upload-${name}`}
            />
            <label
              htmlFor={`upload-${name}`}
              className="btn btn-ghost cursor-pointer !px-3 !py-1.5 text-xs peer-focus-visible:ring-2 peer-focus-visible:ring-accent/50"
            >
              {uploading ? "贴照片中…" : "选一张照片"}
            </label>
            {url && (
              <button
                type="button"
                onClick={() => setUrl("")}
                className="pill py-1 text-[11px]"
              >
                取下
              </button>
            )}
            {hint && <span className="hand text-sm text-muted">{hint}</span>}
          </div>
          <p className="text-[11px] leading-relaxed text-muted/85">
            PNG / JPG / WebP / GIF，≤ 4MB；也可以直接粘贴外链。
          </p>
        </div>
      </div>

      {error && (
        <p role="alert" className="note mt-3 text-sm">
          <span className="block text-accent">{error}</span>
          <span className="mt-1 block text-muted">未配置 Vercel Blob 时，请直接把图片外链粘贴到上面的输入框。</span>
        </p>
      )}
    </div>
  );
}
