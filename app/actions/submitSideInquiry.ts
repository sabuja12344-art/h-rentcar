"use server";

import { z } from "zod";
import { deliverInquiry } from "@/lib/deliverInquiry";

const schema = z.object({
  name: z.string().min(2, "성함을 2자 이상 입력해주세요"),
  phone: z
    .string()
    .min(9, "연락처를 입력해주세요")
    .regex(/^[\d\-\s]+$/, "올바른 연락처를 입력해주세요"),
  carInterest: z.string().min(1, "희망 차종을 입력해주세요"),
  contactMethod: z.enum(["전화", "문자", "카톡"]),
  agreedPrivacy: z.enum(["on"], {
    errorMap: () => ({ message: "개인정보 수집 및 이용에 동의해주세요" }),
  }),
});

export type SideInquiryState = {
  success?: boolean;
  error?: string;
  fallback?: { phone: string; smsBody: string };
  fieldErrors?: Partial<Record<"name" | "phone" | "carInterest" | "agreedPrivacy", string>>;
};

export async function submitSideInquiry(
  _prev: SideInquiryState,
  formData: FormData
): Promise<SideInquiryState> {
  const raw = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    carInterest: formData.get("carInterest"),
    contactMethod: formData.get("contactMethod") || "전화",
    agreedPrivacy: formData.get("agreedPrivacy"),
  };

  const result = schema.safeParse(raw);
  if (!result.success) {
    const flat = result.error.flatten().fieldErrors;
    return {
      fieldErrors: Object.fromEntries(
        Object.entries(flat).map(([k, v]) => [k, v?.[0] ?? ""])
      ) as SideInquiryState["fieldErrors"],
    };
  }

  const { name, phone, carInterest, contactMethod } = result.data;

  const r = await deliverInquiry({
    name,
    phone,
    carInterest,
    type: "사이드폼",                          /* 유입 구분 */
    message: `안내방법: ${contactMethod}`,      /* 안내 방법 저장 */
    emailMessage: `[빠른 견적] 안내방법: ${contactMethod}`,
  });
  if (r.ok) return { success: true };
  return {
    error: "온라인 접수가 지연되고 있습니다. 전화나 문자로 바로 문의해주세요.",
    fallback: { phone: r.fallbackPhone, smsBody: r.smsBody },
  };
}
