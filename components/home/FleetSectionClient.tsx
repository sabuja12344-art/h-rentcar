"use client";

import Link from "next/link";
import { useState } from "react";
import { CarCard } from "@/components/fleet/CarCard";
import type { Car } from "@prisma/client";

const TABS = [
  { label: "전체", key: "전체" },
  { label: "경차", key: "경차" },
  { label: "세단", key: "세단" },
  { label: "중형차", key: "중형차" },
  { label: "SUV", key: "SUV" },
  { label: "승합차", key: "승합차" },
  { label: "수입/프리미엄", key: "수입/프리미엄" },
];

function matchTab(car: Car, tab: string): boolean {
  if (tab === "전체") return true;
  if (tab === "세단") return car.category.includes("세단");
  if (tab === "중형차") return car.category === "중형차";
  if (tab === "승합차") return car.category === "승합/미니밴";
  if (tab === "수입/프리미엄") return car.category === "수입/프리미엄";
  return car.category === tab;
}

export function FleetSectionClient({ cars }: { cars: Car[] }) {
  const [active, setActive] = useState("전체");

  const filtered = cars.filter(c => matchTab(c, active));

  return (
    <>
      {/* 카테고리 탭 */}
      <div className="fleet-tabs-wrap">
        <div className="fleet-tabs">
          {TABS.map(tab => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(tab.key)}
              className={`fleet-tab${active === tab.key ? " fleet-tab-active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 차량 그리드 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[12px] md:gap-[24px]">
        {filtered.map(car => (
          <CarCard key={car.id} car={car} />
        ))}
        {filtered.length === 0 && (
          <p style={{ gridColumn: "1/-1", textAlign: "center", padding: "48px 0", color: "var(--color-ink-soft)", fontSize: "15px" }}>
            해당 차종의 차량이 준비 중입니다.
          </p>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: "32px" }}>
        <Link
          href="/fleet"
          style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "14px", fontWeight: 600, color: "var(--color-blue)", textDecoration: "none" }}
        >
          전체 차량 보기 →
        </Link>
      </div>
    </>
  );
}
