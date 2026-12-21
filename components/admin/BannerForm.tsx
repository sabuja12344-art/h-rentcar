"use client";

import { useActionState } from "react";
import type { BannerFormState } from "@/app/actions/banners";
import type { Banner } from "@prisma/client";
import { ImageUpload } from "./ImageUpload";

const inp: React.CSSProperties = { width: "100%", padding: "10px 12px", borderRadius: "8px", fontSize: "13px", border: "1px solid #d1d5db", color: "#0f172a", background: "#fff", outline: "none", boxSizing: "border-box" };
const lbl: React.CSSProperties = { display: "block", fontSize: "11px", color: "#64748b", fontWeight: 600, marginBottom: "6px", textTransform: "uppercase", letterSpacing: "0.05em" };

type Props = {
  action: (prev: BannerFormState, fd: FormData) => Promise<BannerFormState>;
  submitLabel: string;
  banner?: Banner;
};

export function BannerForm({ action, submitLabel, banner }: Props) {
  const [state, formAction] = useActionState(action, {});

  if (state.success) {
    return (
      <div style={{ padding: "48px", textAlign: "center" }}>
        <div style={{ fontSize: "36px", marginBottom: "12px" }}>✓</div>
        <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "8px", color: "#0f172a" }}>저장되었습니다</div>
        <a href="/admin/banners" style={{ fontSize: "13px", color: "#2563eb" }}>목록으로</a>
      </div>
    );
  }

  return (
    <form action={formAction} style={{ maxWidth: "600px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {state.error && (
        <div style={{ padding: "12px 16px", borderRadius: "10px", background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", fontSize: "13px" }}>
          {state.error}
        </div>
      )}

      {/* 배너 이미지 */}
      <div>
        <label style={lbl}>배너 이미지</label>
        <ImageUpload
          name="imageUrl"
          defaultValue={banner?.imageUrl ?? ""}
          folder="banners"
          label="배너 이미지"
          hint="권장 비율 16:9 (예: 1920×1080). 없으면 기본 배경이 표시됩니다."
          width={200}
          height={112}
        />
      </div>

      {/* 제목 / 문구 */}
      <div>
        <label style={lbl}>배너 제목 *</label>
        <input name="chipLabel" style={inp} placeholder="예: 경차 장기렌트 특가" defaultValue={banner?.chipLabel ?? ""} required />
        <p style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>배너 위에 표시되는 굵은 제목입니다.</p>
      </div>

      <div>
        <label style={lbl}>가격 / 서브 텍스트</label>
        <input name="chipPrice" style={inp} placeholder="예: 월 24만원~" defaultValue={banner?.chipPrice ?? ""} />
      </div>

      <div>
        <label style={lbl}>배너 문구 (선택)</label>
        <input name="caption" style={inp} placeholder="예: 초기비용 없이 시작하는 장기렌트" defaultValue={banner?.caption ?? ""} />
      </div>

      {/* 설정 */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div>
          <label style={lbl}>정렬 순서</label>
          <input name="sortOrder" type="number" style={inp} defaultValue={banner?.sortOrder ?? 0} />
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: "2px" }}>
          <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#374151", cursor: "pointer" }}>
            <input name="isActive" type="checkbox" defaultChecked={banner?.isActive ?? true} value="on" style={{ width: "16px", height: "16px" }} />
            배너 활성화
          </label>
        </div>
      </div>

      <div>
        <button type="submit" style={{ padding: "10px 24px", borderRadius: "10px", fontSize: "13px", fontWeight: 700, background: "#2563eb", color: "#fff", border: "none", cursor: "pointer" }}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
