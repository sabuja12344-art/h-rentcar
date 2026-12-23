import { prisma } from "@/lib/prisma";
import { FleetSectionClient } from "./FleetSectionClient";

export async function FleetSection({ rentalType }: { rentalType?: string }) {
  const cars = await prisma.car.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });

  if (cars.length === 0) return null;

  // key: 상단 메뉴에서 대여 방식을 바꾸면 목록을 새로 시작한다
  return <FleetSectionClient key={rentalType ?? "all"} cars={cars} initialType={rentalType} />;
}
