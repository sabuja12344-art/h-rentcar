export const dynamic = "force-dynamic";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { CarCard } from "@/components/fleet/CarCard";
import { FleetFilters } from "@/components/fleet/FleetFilters";
import { CAR_CATEGORIES, PRICE_FILTERS, SEAT_FILTERS } from "@/lib/constants";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "차량 안내",
  description: "화성 월 장기렌트 가능한 전 차종. 경차부터 수입/프리미엄까지 120여 종.",
};

type SearchParams = {
  category?: string;
  price?: string;
  seats?: string;
};

export default async function FleetPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const { category, price, seats } = await searchParams;

  const priceRange = PRICE_FILTERS.find(p => p.key === price);
  const seatRange = SEAT_FILTERS.find(s => s.key === seats);

  const cars = await prisma.car.findMany({
    where: {
      isActive: true,
      ...(category ? { category } : {}),
      ...(priceRange ? { monthlyPrice: { gte: priceRange.min, lte: priceRange.max } } : {}),
      ...(seatRange ? { seats: { gte: seatRange.min, lte: seatRange.max } } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <main className="fleet-main">
      <div className="wrap">
        {/* 헤더 */}
        <div className="mb-10">
          <div className="text-[12.5px] font-bold text-blue tracking-[.14em] uppercase mb-[10px]">VEHICLE LINEUP</div>
          <h1 className="text-[clamp(28px,3.8vw,44px)] font-black tracking-[-0.025em] leading-[1.15]">
            차량 안내
          </h1>
          <p className="text-ink-soft text-[15px] mt-3 max-w-[44ch] leading-[1.7]" style={{ wordBreak: "keep-all" }}>
            현대렌트카의 전 차종입니다. 원하는 차종을 선택 후 상담을 신청하세요.
          </p>
        </div>

        <FleetFilters
          categories={CAR_CATEGORIES}
          priceFilters={PRICE_FILTERS}
          seatFilters={SEAT_FILTERS}
          current={{ category, price, seats }}
        />

        {/* 결과 카운트 */}
        <div className="mb-6 text-[14px] text-ink-dim">
          <span className="text-ink font-semibold">{cars.length}종</span> 차량
          {category && <span className="ml-1 text-blue-bright">· {category}</span>}
          {price && <span className="ml-1 text-blue-bright">· 월 {PRICE_FILTERS.find(p => p.key === price)?.label}</span>}
          {seats && <span className="ml-1 text-blue-bright">· {SEAT_FILTERS.find(s => s.key === seats)?.label}</span>}
        </div>

        {/* 차량 그리드 */}
        {cars.length === 0 ? (
          <div className="py-[100px] text-center">
            <div className="text-[40px] mb-4">🔍</div>
            <div className="text-ink-soft text-[16px]">해당 조건의 차량이 없습니다.</div>
            <Link
              href="/fleet"
              className="inline-block mt-6 text-[13px] text-blue-bright underline underline-offset-2"
            >
              전체 차량 보기
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[12px] sm:gap-[24px]">
            {cars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        )}

        {/* 하단 상담 배너 */}
        <div
          className="mt-[60px] sm:mt-[80px] rounded-[20px] border border-[var(--line)] p-[28px] sm:p-[36px] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
          style={{ background: "rgba(47,107,230,.06)" }}
        >
          <div>
            <div className="font-bold text-[17px]">원하는 차량이 없으신가요?</div>
            <div className="text-ink-soft text-[14px] mt-1">
              요청 차종 맞춤 견적 상담이 가능합니다.
            </div>
          </div>
          <Link
            href="/#consult"
            className="shrink-0 inline-flex items-center gap-2 px-[24px] py-[12px] rounded-[12px] text-[14px] font-bold text-white transition-all duration-150 hover:-translate-y-[2px]"
            style={{ background: "linear-gradient(135deg,#4f86f0,#2f6be6)", boxShadow: "0 8px 22px rgba(47,107,230,.3)" }}
          >
            상담 신청하기 →
          </Link>
        </div>
      </div>
    </main>
  );
}
