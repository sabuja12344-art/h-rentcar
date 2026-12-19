"use client";

import { usePathname } from "next/navigation";

/** 어드민 화면에서는 사이트 푸터·플로팅 버튼을 숨긴다 (SiteShell과 같은 규칙) */
export function FooterSlot({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
