"use client";

/** 온라인 접수가 실패했을 때 바로 전화/문자로 이어주는 버튼 (문자 내용 자동 입력) */
export function InquiryFallback({ phone, smsBody, compact = false }: { phone: string; smsBody: string; compact?: boolean }) {
  const sms = `sms:${phone}?&body=${encodeURIComponent(smsBody)}`;
  const btn = {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    padding: compact ? "8px 0" : "11px 0",
    borderRadius: "9px",
    fontSize: compact ? "12px" : "14px",
    fontWeight: 800,
    textDecoration: "none",
  } as const;
  return (
    <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
      <a href={`tel:${phone}`} style={{ ...btn, background: "var(--color-blue)", color: "#fff" }}>전화 상담</a>
      <a href={sms} style={{ ...btn, background: "#fff", color: "var(--color-blue)", border: "1px solid var(--color-blue)" }}>문자 보내기</a>
    </div>
  );
}
