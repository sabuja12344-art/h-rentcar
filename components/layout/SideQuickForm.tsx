import { getSettings, SETTING_DEFAULTS } from "@/lib/settings";
import { siteConfig } from "@/config/site";
import { NaverConvLink } from "@/components/NaverConvLink";
import Link from "next/link";

export async function SideQuickForm() {
  const s = await getSettings(["phone_tel", "kakao_url", "instagram_url"]);
  const phone = s.phone_tel || SETTING_DEFAULTS.phone_tel;
  const kakao = s.kakao_url || SETTING_DEFAULTS.kakao_url;
  const instagram = s.instagram_url || SETTING_DEFAULTS.instagram_url;

  return (
    <div
      className="hidden lg:block"
      style={{
        position: "fixed",
        right: "20px",
        bottom: "230px",
        width: "220px",
        zIndex: 79,
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 12px 40px rgba(26,34,51,.14), 0 2px 8px rgba(26,34,51,.08)",
        border: "1px solid var(--line)",
        background: "#fff",
      }}
    >
      {/* 헤더 */}
      <div style={{ background: "linear-gradient(135deg,#2f6be6,#4f86f0)", padding: "13px 16px", display: "flex", alignItems: "center", gap: "8px" }}>
        <svg viewBox="0 0 24 24" width="16" fill="currentColor" style={{ color: "#fff" }}>
          <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z" />
        </svg>
        <span style={{ color: "#fff", fontWeight: 800, fontSize: "14px" }}>간편 상담 연결</span>
      </div>

      {/* 버튼 목록 */}
      <div style={{ padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>

        {/* 전화 */}
        <NaverConvLink
          href={`tel:${phone}`}
          style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px 14px", borderRadius: "10px", background: "linear-gradient(135deg,#4f86f0,#2f6be6)", color: "#fff", textDecoration: "none", fontWeight: 700, fontSize: "14px" }}
        >
          <svg viewBox="0 0 24 24" width="18" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z" /></svg>
          <span>{siteConfig.phone}</span>
        </NaverConvLink>

        {/* 문자 */}
        <NaverConvLink
          href={`sms:${phone}`}
          style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px 14px", borderRadius: "10px", background: "#f4f6fa", border: "1px solid var(--line)", color: "var(--color-ink)", textDecoration: "none", fontWeight: 700, fontSize: "14px" }}
        >
          <svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1 0 2 .9 2 2v10c0 1-1 2-2 2H8l-4 4V6c0-1 1-2 2-2z" /></svg>
          <span>문자 상담</span>
        </NaverConvLink>

        {/* 카카오톡 */}
        <NaverConvLink
          href={kakao}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px 14px", borderRadius: "10px", background: "#FEE500", color: "#191919", textDecoration: "none", fontWeight: 700, fontSize: "14px" }}
        >
          <svg viewBox="0 0 24 24" width="18" fill="currentColor"><path d="M12 3C6.5 3 2 6.5 2 10.8c0 2.7 1.8 5.1 4.6 6.5l-1 3.6 4-2.6c.8.1 1.6.2 2.4.2 5.5 0 10-3.5 10-7.9S17.5 3 12 3z" /></svg>
          <span>카카오톡</span>
        </NaverConvLink>

        {/* 인스타그램 */}
        {instagram && (
          <Link
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: "10px", padding: "11px 14px", borderRadius: "10px", background: "#f4f6fa", border: "1px solid var(--line)", color: "var(--color-ink)", textDecoration: "none", fontWeight: 700, fontSize: "14px" }}
          >
            <svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
            <span>인스타그램</span>
          </Link>
        )}
      </div>
    </div>
  );
}
