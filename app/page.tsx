export const dynamic = "force-dynamic";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { TrustBand } from "@/components/home/TrustBand";
import { FleetSection } from "@/components/home/FleetSection";
import { PromoSection } from "@/components/home/PromoSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CategorySection } from "@/components/home/CategorySection";
import { ReviewSection } from "@/components/home/ReviewSection";
import { CTABanner } from "@/components/home/CTABanner";
import { FAQSection } from "@/components/home/FAQSection";
import { ConsultSection } from "@/components/home/ConsultSection";

export default function Home() {
  return (
    <>
      {/* 배너: 항상 최상단 */}
      <HeroCarousel />
      {/*
        HTML 순서 = 모바일 순서: fleet → trust
        PC(>680px)에서만 CSS로 trust를 위로 올림 (order:-1)
      */}
      <div className="trust-fleet-swap">
        <div className="fleet-slot"><FleetSection /></div>
        <div className="trust-slot"><TrustBand /></div>
      </div>
      <PromoSection />
      <ProcessSection />
      <CategorySection />
      <ReviewSection />
      <CTABanner />
      <FAQSection />
      <ConsultSection />
    </>
  );
}
