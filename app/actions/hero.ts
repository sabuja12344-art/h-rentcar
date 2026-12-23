"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { HERO_KEYS } from "@/lib/hero";

export type HeroFormState = { success?: boolean; error?: string };

export async function saveHero(_prev: HeroFormState, formData: FormData): Promise<HeroFormState> {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || (await cookies()).get("admin_session")?.value !== secret) {
    return { error: "로그인이 풀렸습니다. 다시 로그인해 주세요." };
  }

  const value = (key: string) => String(formData.get(key) ?? "").replace(/\r\n/g, "\n").trim();
  if (!value("hero_title")) return { error: "큰 문구를 입력해 주세요." };
  if (["hero_image", "hero_image_mobile"].some((k) => value(k) && !/^(https:\/\/|\/)/.test(value(k)))) {
    return { error: "사진 주소가 올바르지 않습니다. 사진을 다시 올려 주세요." };
  }

  try {
    await prisma.$transaction(
      HERO_KEYS.map((key) =>
        prisma.siteSetting.upsert({ where: { key }, update: { value: value(key) }, create: { key, value: value(key) } }),
      ),
    );
  } catch (e) {
    console.error("[hero]", e);
    return { error: "저장하지 못했습니다. 잠시 후 다시 시도해 주세요." };
  }
  revalidatePath("/");
  revalidatePath("/admin/banners");
  return { success: true };
}
