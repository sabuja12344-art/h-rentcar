"use client";

import { useState, useRef } from "react";
import { uploadImage } from "@/lib/uploadImage";

type Props = {
  name: string;
  defaultValue?: string;
  folder?: string;
  label?: string;
  hint?: string;
  width?: number;
  height?: number;
  clearLabel?: string;
  /* 올린 사진이 없을 때 대신 쓰이는 기본 사진 */
  fallback?: string;
};

export function ImageUpload({ name, defaultValue = "", folder = "misc", label = "이미지", hint, width = 120, height = 80, clearLabel, fallback }: Props) {
  const [url, setUrl] = useState(defaultValue);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      setUrl(await uploadImage(file, folder));
    } catch (err) {
      setError(err instanceof Error ? err.message : "업로드 중 오류가 발생했습니다.");
    }
    setUploading(false);
  }

  return (
    <div>
      <input type="hidden" name={name} value={url} />
      <input ref={fileRef} type="file" accept="image/*" onChange={handleChange} style={{ display: "none" }} />

      <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
        {/* 미리보기 */}
        <div
          onClick={() => fileRef.current?.click()}
          style={{
            width, height, borderRadius: "8px", border: "2px dashed #d1d5db",
            overflow: "hidden", flexShrink: 0, cursor: "pointer", background: "#f8fafc",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          {url || fallback ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={url || fallback} alt={label} style={{ width: "100%", height: "100%", objectFit: "contain", padding: "4px" }} />
          ) : (
            <svg viewBox="0 0 24 24" width="28" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          )}
        </div>

        <div>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
            style={{ padding: "8px 16px", borderRadius: "8px", fontSize: "13px", fontWeight: 600, background: uploading ? "#e2e8f0" : "#f1f5f9", color: "#374151", border: "1px solid #d1d5db", cursor: uploading ? "not-allowed" : "pointer" }}
          >
            {uploading ? "업로드 중..." : url ? `${label} 교체` : `${label} 선택`}
          </button>
          {clearLabel && url && !uploading && (
            <button
              type="button"
              onClick={() => { setUrl(""); if (fileRef.current) fileRef.current.value = ""; }}
              style={{ marginLeft: "8px", padding: "8px 12px", fontSize: "13px", color: "#dc2626", background: "none", border: "none", cursor: "pointer" }}
            >
              {clearLabel}
            </button>
          )}
          {error && <p style={{ fontSize: "12px", color: "#ef4444", marginTop: "6px" }}>{error}</p>}
          {url && !uploading && <p style={{ fontSize: "12px", color: "#10b981", marginTop: "6px" }}>✓ 업로드 완료</p>}
          {!url && fallback && !uploading && <p style={{ fontSize: "12px", color: "#10b981", marginTop: "6px" }}>✓ 기본 배너가 장착되어 있습니다</p>}
          {hint && <p style={{ fontSize: "11px", color: "#94a3b8", marginTop: "6px" }}>{hint}</p>}
        </div>
      </div>
    </div>
  );
}
