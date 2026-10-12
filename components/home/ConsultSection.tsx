import { siteConfig } from "@/config/site";
import { getSettings, SETTING_DEFAULTS } from "@/lib/settings";
import { NaverConvLink } from "@/components/NaverConvLink";
import Link from "next/link";

export async function ConsultSection() {
  const s = await getSettings(["phone_tel", "kakao_url", "instagram_url", "sms_enabled"]);
  const phone = s.phone_tel || SETTING_DEFAULTS.phone_tel;
  const kakao = s.kakao_url || SETTING_DEFAULTS.kakao_url;
  const instagram = s.instagram_url || SETTING_DEFAULTS.instagram_url;

  return (
    <section id="consult" className="section-py section-soft border-t border-[var(--line)]">
      <div className="wrap">
        {/* 섹션 헤더 */}
        <div className="text-center sec-header">
          <div className="text-[13px] font-bold text-blue tracking-[.14em] uppercase mb-3">Contact</div>
          <h2 className="sec-h2">
            현대렌트카, 지금 바로 상담하세요
          </h2>
          <p style={{ fontSize: "16px", color: "var(--color-ink-soft)", marginTop: "12px", maxWidth: "38ch", marginLeft: "auto", marginRight: "auto", lineHeight: 1.7, textAlign: "center", wordBreak: "keep-all" }}>
            차량·기간·예산만 알려주시면 담당자가 맞춤 견적을 바로 안내해 드립니다.
          </p>
        </div>

        {/* 상담 카드 */}
        <div className="consult-box">
          <div
            className="absolute pointer-events-none"
            style={{
              right: "-90px", top: "-90px",
              width: "340px", height: "340px",
              background: "radial-gradient(circle, rgba(47,107,230,.08), transparent 65%)",
            }}
          />

          <div className="consult-grid">
            {/* 왼쪽: 전화 */}
            <div style={{ wordBreak: "keep-all" }}>
              <h3 style={{ fontSize: "clamp(23px,2.8vw,32px)", fontWeight: 800, lineHeight: 1.25, letterSpacing: "-.02em" }}>
                전화 한 통이면<br />맞춤 견적 완성
              </h3>
              <p className="text-ink-soft mt-[14px] text-[15px] leading-[1.7]">
                편하신 방법으로 연락해주세요.
              </p>

              <div className="mt-[26px]">
                <NaverConvLink
                  href={`tel:${phone}`}
                  style={{ fontSize: "30px", fontWeight: 900, display: "inline-flex", alignItems: "center", gap: "12px", color: "var(--color-ink)", textDecoration: "none" }}
                >
                  <span
                    style={{ width: "44px", height: "44px", borderRadius: "11px", background: "rgba(47,107,230,.1)", color: "var(--color-blue-bright)", display: "grid", placeItems: "center", flexShrink: 0 }}
                  >
                    <svg viewBox="0 0 24 24" width="22" fill="currentColor">
                      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z" />
                    </svg>
                  </span>
                  {siteConfig.phone}
                </NaverConvLink>
                <div className="text-[13px] text-ink-dim mt-3 leading-[1.9]">
                  평일 09:00 – 18:00 · 토요일 09:00 – 13:00<br />
                  일요일·공휴일 온라인 상담 가능
                </div>
              </div>
            </div>

            {/* 오른쪽: 연락 수단 버튼 */}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px", justifyContent: "center" }}>

              {/* 전화 */}
              <NaverConvLink
                href={`tel:${phone}`}
                style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 22px", borderRadius: "14px", background: "linear-gradient(135deg,#4f86f0,#2f6be6)", color: "#fff", textDecoration: "none", boxShadow: "0 6px 20px rgba(47,107,230,.3)" }}
              >
                <span style={{ width: "44px", height: "44px", borderRadius: "11px", background: "rgba(255,255,255,.2)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <svg viewBox="0 0 24 24" width="22" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z" /></svg>
                </span>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 800 }}>전화 상담</div>
                  <div style={{ fontSize: "13px", opacity: 0.85, marginTop: "2px" }}>{siteConfig.phone}</div>
                </div>
              </NaverConvLink>

              {/* 문자 */}
              <NaverConvLink
                href={`sms:${phone}`}
                style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 22px", borderRadius: "14px", background: "#f4f6fa", border: "1px solid var(--line)", color: "var(--color-ink)", textDecoration: "none" }}
              >
                <span style={{ width: "44px", height: "44px", borderRadius: "11px", background: "rgba(47,107,230,.1)", color: "var(--color-blue-bright)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <svg viewBox="0 0 24 24" width="22" fill="currentColor"><path d="M4 4h16c1 0 2 .9 2 2v10c0 1-1 2-2 2H8l-4 4V6c0-1 1-2 2-2z" /></svg>
                </span>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 800 }}>문자 상담</div>
                  <div style={{ fontSize: "13px", color: "var(--color-ink-soft)", marginTop: "2px" }}>{siteConfig.phone}</div>
                </div>
              </NaverConvLink>

              {/* 카카오톡 */}
              <NaverConvLink
                href={kakao}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 22px", borderRadius: "14px", background: "#FEE500", color: "#191919", textDecoration: "none" }}
              >
                <span style={{ width: "44px", height: "44px", borderRadius: "11px", background: "rgba(0,0,0,.08)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <svg viewBox="0 0 24 24" width="22" fill="currentColor"><path d="M12 3C6.5 3 2 6.5 2 10.8c0 2.7 1.8 5.1 4.6 6.5l-1 3.6 4-2.6c.8.1 1.6.2 2.4.2 5.5 0 10-3.5 10-7.9S17.5 3 12 3z" /></svg>
                </span>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 800 }}>카카오톡 상담</div>
                  <div style={{ fontSize: "13px", opacity: 0.7, marginTop: "2px" }}>카카오 채널 바로가기</div>
                </div>
              </NaverConvLink>

              {/* 인스타그램 */}
              {instagram && (
                <Link
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "16px", padding: "18px 22px", borderRadius: "14px", background: "#f4f6fa", border: "1px solid var(--line)", color: "var(--color-ink)", textDecoration: "none" }}
                >
                  <span style={{ width: "44px", height: "44px", borderRadius: "11px", background: "linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <svg viewBox="0 0 24 24" width="22" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none" /></svg>
                  </span>
                  <div>
                    <div style={{ fontSize: "16px", fontWeight: 800 }}>인스타그램</div>
                    <div style={{ fontSize: "13px", color: "var(--color-ink-soft)", marginTop: "2px" }}>DM으로 문의하기</div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
