export const dynamic = "force-dynamic";
import { HeroForm } from "@/components/admin/HeroForm";
import { getHero } from "@/lib/hero";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "메인 배너 | 어드민" };

export default async function AdminHeroPage() {
  return (
    <div>
      <div style={{ marginBottom: "28px" }}>
        <h1 style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>메인 배너</h1>
        <p style={{ fontSize: "14px", color: "#64748b", marginTop: "4px" }}>첫 화면 맨 위에 나오는 배너의 사진과 문구를 바꿉니다.</p>
      </div>
      <HeroForm hero={await getHero()} />
    </div>
  );
}
