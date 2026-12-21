// 관리자 페이지에서 고른 사진을 브라우저에서 줄여 올린다. (무료 전송 한도 절약)
const MAX_SIZE: Record<string, number> = { banners: 1920, logo: 600 };
const DEFAULT_MAX = 1000;

function encode(canvas: HTMLCanvasElement, type: string) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, type, 0.85));
}

async function shrink(file: File, folder: string): Promise<Blob> {
  if (file.type === "image/svg+xml" || file.type === "image/gif") return file;

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("이 사진 형식은 열 수 없습니다. JPG, PNG, WebP로 올려 주세요.");
  }

  const scale = Math.min(1, (MAX_SIZE[folder] ?? DEFAULT_MAX) / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // WebP를 만들지 못하는 브라우저는 PNG를 돌려준다. 투명 배경이 사라지지 않게 그대로 쓴다.
  const small = await encode(canvas, "image/webp");
  return small && small.size < file.size ? small : file;
}

export async function uploadImage(file: File, folder: string): Promise<string> {
  const body = new FormData();
  body.append("file", await shrink(file, folder));
  body.append("folder", folder);

  const res = await fetch("/api/upload", { method: "POST", body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error(data.error ?? "업로드에 실패했습니다.");
  return data.url;
}
