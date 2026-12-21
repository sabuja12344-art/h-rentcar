import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";

const EXT: Record<string, string> = {
  "image/webp": "webp",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};
const FOLDERS = ["cars", "banners", "logo"];
const MAX_BYTES = 4 * 1024 * 1024; // Vercel 요청 크기 한도(4.5MB)보다 작게

// 관리자 로그인 확인은 proxy.ts에서 한다.
export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) return NextResponse.json({ error: "파일이 없습니다." }, { status: 400 });

    const ext = EXT[file.type];
    if (!ext) return NextResponse.json({ error: "JPG, PNG, WebP 사진만 올릴 수 있습니다." }, { status: 400 });
    if (file.size > MAX_BYTES) return NextResponse.json({ error: "사진이 너무 큽니다. 4MB 이하로 올려 주세요." }, { status: 400 });

    const folder = String(formData.get("folder") ?? "cars");
    const { url } = await put(`${FOLDERS.includes(folder) ? folder : "misc"}/${Date.now()}.${ext}`, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
      cacheControlMaxAge: 60 * 60 * 24 * 365,
    });
    return NextResponse.json({ url });
  } catch (e) {
    console.error("[upload]", e);
    return NextResponse.json({ error: "사진 저장 중 오류가 발생했습니다." }, { status: 500 });
  }
}
