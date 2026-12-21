"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";

export type BannerFormState = { success?: boolean; error?: string };

function parseBanner(formData: FormData) {
  return {
    chipLabel: (formData.get("chipLabel") as string)?.trim() || "배너",
    chipPrice: (formData.get("chipPrice") as string)?.trim() || "",
    caption: (formData.get("caption") as string)?.trim() || null,
    imageUrl: (formData.get("imageUrl") as string)?.trim() || null,
    isActive: formData.get("isActive") === "on",
    sortOrder: Number(formData.get("sortOrder") || 0),
  };
}

export async function createBanner(_prev: BannerFormState, formData: FormData): Promise<BannerFormState> {
  try {
    await prisma.banner.create({ data: parseBanner(formData) });
    revalidatePath("/");
    revalidatePath("/admin/banners");
    return { success: true };
  } catch {
    return { error: "배너 저장 중 오류가 발생했습니다." };
  }
}

export async function updateBanner(id: string, _prev: BannerFormState, formData: FormData): Promise<BannerFormState> {
  try {
    await prisma.banner.update({ where: { id }, data: parseBanner(formData) });
    revalidatePath("/");
    revalidatePath("/admin/banners");
    return { success: true };
  } catch {
    return { error: "배너 수정 중 오류가 발생했습니다." };
  }
}

export async function deleteBanner(id: string) {
  await prisma.banner.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/banners");
}

export async function toggleBannerActive(id: string, current: boolean) {
  await prisma.banner.update({ where: { id }, data: { isActive: !current } });
  revalidatePath("/");
  revalidatePath("/admin/banners");
}
