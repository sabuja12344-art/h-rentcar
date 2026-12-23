export const dynamic = "force-dynamic";
import { HeroBanner } from "@/components/home/HeroBanner";
import { FleetSection } from "@/components/home/FleetSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CategorySection } from "@/components/home/CategorySection";
import { ReviewSection } from "@/components/home/ReviewSection";
import { CTABanner } from "@/components/home/CTABanner";
import { FAQSection } from "@/components/home/FAQSection";
import { ConsultSection } from "@/components/home/ConsultSection";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;

  return (
    <>
      <HeroBanner />
      <FleetSection rentalType={type} />
      <ProcessSection />
      <CategorySection />
      <ReviewSection />
      <CTABanner />
      <FAQSection />
      <ConsultSection />
    </>
  );
}
