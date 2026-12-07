import { put } from "@vercel/blob";
import { NextResponse } from "next/server";

import { getSession } from "@/lib/auth";

const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const ALLOWED = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/svg+xml"]);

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
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json(
      { error: `不支持的文件类型：${file.type || "未知"}。请上传 PNG / JPG / WebP / GIF / SVG。` },
      { status: 415 },
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "文件过大，请上传 8MB 以内的图片。" }, { status: 413 });
  }

  try {
    const safeName = file.name.replace(/[^\w.\-]/g, "_").slice(-60) || "cover";
    const blob = await put(`covers/${Date.now()}-${safeName}`, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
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
