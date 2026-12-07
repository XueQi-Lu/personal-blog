import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";

const MAX_BYTES = 4 * 1024 * 1024; // 4MB
const MAX_MULTIPART_BYTES = MAX_BYTES + 512 * 1024; // file + multipart overhead

const EXTENSION: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/gif": "gif",
  "image/webp": "webp",
};

/** Detect the real image type from magic bytes; never trust the client MIME. */
function detectImageType(buffer: Buffer): string | null {
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return "image/png";
  }
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "image/jpeg";
  }
  const ascii = buffer.subarray(0, 6).toString("ascii");
  if (ascii === "GIF87a" || ascii === "GIF89a") {
    return "image/gif";
  }
  if (
    buffer.length >= 12 &&
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "image/webp";
  }
  return null;
}

export const runtime = "nodejs";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "未登录，无法上传。" }, { status: 401 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      {
        error:
          "未配置图片存储（BLOB_READ_WRITE_TOKEN）。你可以继续使用「填写图片 URL」的方式。",
      },
      { status: 501 },
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_MULTIPART_BYTES) {
    return NextResponse.json({ error: "文件过大，请上传 4MB 以内的图片。" }, { status: 413 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "请求格式不正确，需要 multipart/form-data。" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "没有找到要上传的文件。" }, { status: 400 });
  }
  if (file.size === 0) {
    return NextResponse.json({ error: "文件为空，请重新选择图片。" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "文件过大，请上传 4MB 以内的图片。" }, { status: 413 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const contentType = detectImageType(buffer);
  if (!contentType) {
    return NextResponse.json(
      { error: "仅支持 PNG / JPG / WebP / GIF 图片，且文件内容必须与格式一致。" },
      { status: 415 },
    );
  }

  try {
    const baseName =
      file.name
        .replace(/\.[^.]+$/, "")
        .replace(/[^\w.\-]/g, "_")
        .slice(-50) || "cover";
    const blob = await put(`covers/${Date.now()}-${baseName}.${EXTENSION[contentType]}`, buffer, {
      access: "public",
      addRandomSuffix: true,
      contentType,
    });
    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error("[api/upload]", error);
    return NextResponse.json(
      { error: "上传到 Vercel Blob 失败，请检查 BLOB_READ_WRITE_TOKEN 是否有效，或改用图片 URL。" },
      { status: 502 },
    );
  }
}
