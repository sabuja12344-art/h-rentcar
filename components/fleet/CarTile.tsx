import Link from "next/link";
import type { Car } from "@prisma/client";
import { fuelsOf } from "@/lib/constants";
import { siteConfig } from "@/config/site";
import { NaverConvLink } from "@/components/NaverConvLink";

const BRAND_LABEL: Record<string, string> = { "Mercedes-Benz": "벤츠", KG모빌리티: "KGM" };
export const brandOf = (car: Car) => BRAND_LABEL[car.brand ?? ""] ?? car.brand ?? "기타";

export function CarTile({ car }: { car: Car }) {
  const spec = [car.seats && `${car.seats}인승`, fuelsOf(car.fuel).join(", ")].filter(Boolean).join(" · ");
  return (
    <article className="rn-card">
      <Link href={`/fleet/${car.id}`} className="rn-card-img">
        {car.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={car.thumbnail} alt={car.name} loading="lazy" />
        )}
        {car.label && <em>{car.label}</em>}
      </Link>
      <div className="rn-card-body">
        <small>{brandOf(car)}</small>
        <h3>
          <Link href={`/fleet/${car.id}`}>{car.name}</Link>
        </h3>
        <p>{spec}</p>
        <dl>
          <div>
            <dt>1일</dt>
            <dd>{car.dailyPrice ? `${car.dailyPrice.toLocaleString("ko-KR")}원~` : "문의"}</dd>
          </div>
          <div>
            <dt>1개월</dt>
            <dd>{car.monthlyPrice ? `${car.monthlyPrice}만 원~` : "문의"}</dd>
          </div>
        </dl>
        <NaverConvLink href={`tel:${siteConfig.phone}`} className="rn-card-btn">
          예약하기
        </NaverConvLink>
      </div>
    </article>
  );
}
