import { prisma } from "./prisma";
import { sendInquiryEmail } from "./email";
import { SETTING_DEFAULTS } from "./settings";

type InquiryData = {
  name: string;
  phone: string;
  carInterest?: string | null;
  type?: string | null;
  message?: string | null;
  emailMessage?: string;
};

export type DeliveryResult =
  | { ok: true }
  | { ok: false; fallbackPhone: string; smsBody: string };

const DB_TIMEOUT_MS = 8000;

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    p,
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error(`timeout ${ms}ms`)), ms)),
  ]);
}

/**
 * 상담 접수: DB 저장과 이메일 알림을 서로 독립적으로 시도한다.
 * 하나라도 성공하면 접수 완료. (Supabase가 막혀도 이메일이 설정돼 있으면 문의가 들어온다)
 * 둘 다 실패하면 고객이 바로 전화/문자로 넘어갈 수 있도록 번호와 문자 내용을 돌려준다.
 */
export async function deliverInquiry(data: InquiryData): Promise<DeliveryResult> {
  const [db, mail] = await Promise.allSettled([
    withTimeout(
      prisma.inquiry.create({
        data: {
          name: data.name,
          phone: data.phone,
          carInterest: data.carInterest || null,
          type: data.type || null,
          message: data.message || null,
          agreedPrivacy: true,
        },
      }),
      DB_TIMEOUT_MS
    ),
    sendInquiryEmail({
      name: data.name,
      phone: data.phone,
      carInterest: data.carInterest ?? undefined,
      message: data.emailMessage ?? data.message ?? undefined,
    }),
  ]);

  const dbOk = db.status === "fulfilled";
  const mailOk = mail.status === "fulfilled" && mail.value === true;
  if (!dbOk) console.error("[inquiry] DB 저장 실패", db.reason);
  if (mail.status === "rejected") console.error("[inquiry] 이메일 발송 실패", mail.reason);

  if (dbOk || mailOk) return { ok: true };

  const smsBody = [
    "[현대렌트카 상담 신청]",
    `이름: ${data.name}`,
    `연락처: ${data.phone}`,
    data.carInterest ? `희망 차종: ${data.carInterest}` : "",
    data.message ? `문의: ${data.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return { ok: false, fallbackPhone: SETTING_DEFAULTS.phone_tel, smsBody };
}
