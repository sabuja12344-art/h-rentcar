import type { Metadata } from "next";
import "./globals.css";
import "./renewal.css";
import { getSettings } from "@/lib/settings";
import { SiteShell } from "@/components/layout/SiteShell";
import { Footer } from "@/components/layout/Footer";
import { FloatingButtons } from "@/components/layout/FloatingButtons";
import { FooterSlot } from "@/components/layout/FooterSlot";

export const metadata: Metadata = {
  metadataBase: new URL("https://h-rentcar.vercel.app"),
  title: {
    default: "현대렌트카 | 화성 월 장기렌트",
    template: "%s | 현대렌트카",
  },
  description:
    "화성·경기 당일배차/월장기/장기렌트 현대렌트카. 경차부터 수입/프리미엄까지 120여 종, 보험·정비 포함, 초기비용 없이 월 45만원부터 시작.",
  keywords: ["화성 장기렌트", "화성 월렌트", "장기렌트", "현대렌트카", "화성 렌트카", "경기 렌트카"],
  openGraph: {
    title: "현대렌트카 | 화성 월 장기렌트",
    description: "화성·경기 당일배차/월장기/장기렌트 현대렌트카. 보험·정비 포함, 월 45만원부터 시작.",
    url: "https://h-rentcar.vercel.app",
    images: [{ url: "/images/og-2.jpg", width: 1200, height: 630, alt: "현대렌트카 단기렌트, 월렌트, 장기렌트" }],
    siteName: "현대렌트카",
    locale: "ko_KR",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const s = await getSettings(["logo_url", "kakao_url"]);

  return (
    <html lang="ko" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.css"
        />
        {/* Naver WCS 공통 스크립트 */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts */}
        <script type="text/javascript" src="//wcs.naver.net/wcslog.js" />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `if(!wcs_add)var wcs_add={};wcs_add["wa"]="s_4b5dc677bbb";if(!_nasa)var _nasa={};if(window.wcs){wcs.inflow();wcs_do();}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-deep text-ink">
        <SiteShell logoUrl={s.logo_url} kakaoUrl={s.kakao_url}>{children}</SiteShell>
        <FooterSlot>
          <Footer />
          <FloatingButtons />
        </FooterSlot>
      </body>
    </html>
  );
}
