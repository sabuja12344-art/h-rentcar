export const dynamic = "force-dynamic";
import { prisma } from "@/lib/prisma";
import { SettingsForm } from "@/components/admin/SettingsForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "설정 | 어드민" };

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const sp = await searchParams;
  const rows = await prisma.siteSetting.findMany();
  const settings: Record<string, string> = {};
  for (const row of rows) settings[row.key] = row.value;

  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>설정</h1>
        <p style={{ fontSize: "14px", color: "#64748b", marginTop: "4px" }}>여기서 변경한 값이 방문자 사이트에 즉시 반영됩니다.</p>
      </div>
      <SettingsForm settings={settings} flashParam={sp.saved === "1" ? "saved" : sp.kakao ?? ""} />
    </div>
  );
}
