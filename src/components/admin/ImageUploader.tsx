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

      <div className="flex gap-3">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-lg border border-line/25 bg-bg-soft/70">
          {url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url} alt="封面预览" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[10px] text-muted/60">
              无封面
            </div>
          )}
          {uploading && (
            <div className="absolute inset-0 grid place-items-center bg-bg/70 text-[10px] text-cyan">
              上传中…
            </div>
          )}
        </div>

        <div className="min-w-0 flex-1 space-y-2">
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
              accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
              onChange={onFileChange}
              className="hidden"
              id={`upload-${name}`}
            />
            <label
              htmlFor={`upload-${name}`}
              className="cursor-pointer rounded-lg border border-line/30 px-2.5 py-1.5 text-[11px] text-muted transition-colors hover:border-cyan/40 hover:text-cyan"
            >
              {uploading ? "上传中…" : "上传图片"}
            </label>
            {url && (
              <button
                type="button"
                onClick={() => setUrl("")}
                className="rounded-lg border border-line/25 px-2.5 py-1.5 text-[11px] text-muted transition-colors hover:border-pink/40 hover:text-pink"
              >
                移除
              </button>
            )}
            {hint && <span className="text-[10px] text-muted/60">{hint}</span>}
          </div>
        </div>
      </div>

      {error && (
        <p className="mt-2 rounded-lg border border-pink/35 bg-pink/10 px-3 py-2 text-[11px] leading-relaxed text-pink">
          {error}
          未配置 Vercel Blob 时，请直接把图片外链粘贴到上面的输入框。
        </p>
      )}
    </div>
  );
}
