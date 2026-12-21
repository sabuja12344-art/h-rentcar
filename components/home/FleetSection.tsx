import { prisma } from "@/lib/prisma";
import { FleetSectionClient } from "./FleetSectionClient";

export async function FleetSection() {
  const cars = await prisma.car.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  if (cars.length === 0) return null;

  return (
    <section id="fleet" className="section-py border-t border-[var(--line)]">
      <div className="wrap">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sec-header fleet-mobile-header">
          <div>
            <h2 className="sec-h2">바로예약 가능차량</h2>
            <p className="fleet-desc text-ink-soft text-[16px] mt-3">
              집앞까지 배차해드리며, 청결한 차량을 유지합니다.
            </p>
          </div>
        </div>

        <FleetSectionClient cars={cars} />
      </div>
    </section>
  );
}
