"use client";

import { startTransition, useActionState, type FormEvent } from "react";
import { saveHero } from "@/app/actions/hero";
import type { Hero } from "@/lib/hero";
import { ImageUpload } from "./ImageUpload";

const inp: React.CSSProperties = { width: "100%", padding: "10px 14px", borderRadius: "8px", fontSize: "14px", lineHeight: 1.6, border: "1px solid #d1d5db", color: "#0f172a", background: "#fff", boxSizing: "border-box", fontFamily: "inherit" };
const lbl: React.CSSProperties = { display: "block", fontSize: "13px", color: "#334155", fontWeight: 600, marginBottom: "6px" };
const help: React.CSSProperties = { fontSize: "12px", color: "#64748b", marginTop: "6px", lineHeight: 1.6 };
const card: React.CSSProperties = { background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "28px", display: "flex", flexDirection: "column", gap: "22px" };

export function HeroForm({ hero }: { hero: Hero }) {
  const [state, action, pending] = useActionState(saveHero, {});

  /* <form action>은 저장 뒤 입력값을 처음 값으로 되돌리므로 직접 보낸다 */
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => action(data));
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: "680px", display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={card}>
        <div>
          <span style={lbl}>PC 배너 사진</span>
          <ImageUpload name="hero_image" defaultValue={hero.hero_image} folder="banners" label="PC 사진" fallback="/images/hero-studio-thumb.webp" clearLabel="기본 사진으로 되돌리기"
            hint="가로 1920 × 세로 600 정도의 넓은 사진이 좋습니다. 새 사진을 올리고 저장하면 바로 바뀝니다." width={240} height={90} />
        </div>
        <div>
          <span style={lbl}>휴대폰 배너 사진 (선택)</span>
          <ImageUpload name="hero_image_mobile" defaultValue={hero.hero_image_mobile} folder="banners" label="휴대폰 사진" clearLabel="휴대폰 사진 빼기"
            hint="가로 800 × 세로 800 정도가 좋습니다. 비워 두면 PC 사진을 씁니다. PC 사진을 올렸을 때만 적용됩니다." width={110} height={110} />
        </div>
        <fieldset style={{ border: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
          <legend style={lbl}>올린 사진에 글자가 있나요?</legend>
          {[
            ["show", "글자 없는 사진입니다. 아래 문구와 전화번호를 사진 위에 보여 줍니다."],
            ["hide", "글자가 들어간 사진입니다. 사진만 보여 주고, 누르면 전화로 연결합니다."],
          ].map(([v, t]) => (
            <label key={v} style={{ display: "flex", gap: "10px", alignItems: "center", fontSize: "14px", color: "#334155", cursor: "pointer" }}>
              <input type="radio" name="hero_text" value={v} defaultChecked={(hero.hero_text === "hide" ? "hide" : "show") === v} style={{ width: "17px", height: "17px" }} />
              {t}
            </label>
          ))}
        </fieldset>
      </div>

      <div style={card}>
        <div>
          <label style={lbl} htmlFor="hero_title">큰 문구</label>
          <textarea id="hero_title" name="hero_title" rows={2} maxLength={60} required defaultValue={hero.hero_title} style={inp} />
          <p style={help}>줄을 바꾸면 사이트에도 그대로 줄이 바뀝니다. 한 줄에 12자 안팎이 보기 좋습니다.</p>
        </div>
        <div>
          <label style={lbl} htmlFor="hero_sub">작은 문구</label>
          <input id="hero_sub" name="hero_sub" maxLength={60} defaultValue={hero.hero_sub} style={inp} />
        </div>
        <p style={{ ...help, marginTop: 0 }}>전화번호는 설정 메뉴의 대표 전화번호가 자동으로 나옵니다.</p>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
        <button type="submit" disabled={pending} style={{ padding: "12px 32px", borderRadius: "10px", fontSize: "15px", fontWeight: 700, background: "#2563eb", color: "#fff", border: "none", cursor: "pointer", opacity: pending ? 0.6 : 1 }}>
          {pending ? "저장 중..." : "저장"}
        </button>
        <a href="/" target="_blank" rel="noreferrer" style={{ fontSize: "14px", color: "#2563eb", fontWeight: 600 }}>사이트에서 보기</a>
        <span role="status" style={{ fontSize: "14px", fontWeight: 600, color: state.error ? "#dc2626" : "#16a34a" }}>
          {pending ? "" : state.error ?? (state.success ? "저장했습니다. 사이트에 바로 반영됩니다." : "")}
        </span>
      </div>
    </form>
  );
}
