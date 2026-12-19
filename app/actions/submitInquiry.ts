"use server";

import { z } from "zod";
import { deliverInquiry } from "@/lib/deliverInquiry";

const schema = z.object({
  name: z.string().min(2, "이름을 2자 이상 입력해주세요"),
  phone: z
    .string()
    .min(9, "연락처를 입력해주세요")
    .regex(/^[\d\-\s]+$/, "올바른 연락처를 입력해주세요"),
  inquiryType: z.string().optional(),
  carInterest: z.string().optional(),
  message: z.string().optional(),
  agreedPrivacy: z.enum(["on"], {
    errorMap: () => ({ message: "개인정보 수집 및 이용에 동의해주세요" }),
  }),
});

export type InquiryState = {
  success?: boolean;
  error?: string;
  fallback?: { phone: string; smsBody: string };
  fieldErrors?: Partial<Record<"name" | "phone" | "agreedPrivacy", string>>;
};

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const raw = {
    name: formData.get("name"),
    phone: formData.get("phone"),
    inquiryType: formData.get("inquiryType") || undefined,
    carInterest: formData.get("carInterest") || undefined,
    message: formData.get("message") || undefined,
    agreedPrivacy: formData.get("agreedPrivacy"),
  };

  const result = schema.safeParse(raw);

  if (!result.success) {
    const flat = result.error.flatten().fieldErrors;
    return {
      success: false,
      fieldErrors: Object.fromEntries(
        Object.entries(flat).map(([k, v]) => [k, v?.[0] ?? ""])
      ) as InquiryState["fieldErrors"],
    };
  }

  const { name, phone, inquiryType, carInterest, message } = result.data;

  const r = await deliverInquiry({
    name,
    phone,
    type: inquiryType || null,
    carInterest: carInterest || null,
    message: message || null,
  });
  if (r.ok) return { success: true };
  return {
    success: false,
    error: "지금 온라인 접수가 원활하지 않습니다. 아래 버튼으로 전화나 문자 주시면 바로 상담해 드립니다.",
    fallback: { phone: r.fallbackPhone, smsBody: r.smsBody },
  };
}
