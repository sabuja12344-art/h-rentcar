import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const existing = await prisma.banner.count();
  if (existing > 0) {
    console.log(`배너 이미 ${existing}개 존재. 건너뜀.`);
    return;
  }
  await prisma.banner.createMany({
    data: [
      {
        id: "static-banner-1",
        chipLabel: "현대렌트카",
        chipPrice: "월 24만원~",
        caption: "광주 월 장기렌트 전문",
        imageUrl: "/images/banner-1.png",
        isActive: true,
        sortOrder: 1,
      },
      {
        id: "static-banner-2",
        chipLabel: "장기렌트 특가",
        chipPrice: "월 43만원~",
        caption: "경차부터 수입차까지",
        imageUrl: "/images/banner-2.png",
        isActive: true,
        sortOrder: 2,
      },
    ],
  });
  console.log("배너 2개 등록 완료");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => { console.error(e); prisma.$disconnect(); });
