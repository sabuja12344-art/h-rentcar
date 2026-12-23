import Link from "next/link";
import { getSettings, SETTING_DEFAULTS } from "@/lib/settings";
import { NaverConvLink } from "@/components/NaverConvLink";

export async function HeroBanner() {
  const s = await getSettings(["phone_display", "phone_tel"]);
  const phone = s.phone_display || SETTING_DEFAULTS.phone_display;
  const tel = s.phone_tel || SETTING_DEFAULTS.phone_tel;

  return (
    <section className="rn-hero">
      {/* 글자 없는 배경 사진. 글자와 전화번호는 아래에 진짜 글자로 얹는다 */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="rn-hero-bg" src="/images/hero-studio.webp" alt="" width={3772} height={1961} fetchPriority="high" />
      <div className="wrap rn-hero-in">
        <div className="rn-hero-copy">
          <h1>
            하루부터 장기까지,
            <br />
            전화 한 통이면 됩니다
          </h1>
          <NaverConvLink href={`tel:${tel}`} className="rn-hero-tel">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.3 1l-2.2 2.2z" />
            </svg>
            {phone}
          </NaverConvLink>
          <p>단기렌트, 월렌트, 장기렌트, 사고대차</p>
          <Link href="/#consult" className="rn-btn rn-btn-line">견적 상담</Link>
        </div>
      </div>
    </section>
  );
}
