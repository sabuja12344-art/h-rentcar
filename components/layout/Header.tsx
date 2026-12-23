"use client";

import Link from "next/link";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { NaverConvLink } from "@/components/NaverConvLink";

const navLinks = [
  { href: "/#fleet", label: "차량 찾기" },
  { href: "/?type=단기렌트#lineup", label: "단기렌트" },
  { href: "/?type=장기렌트#lineup", label: "장기렌트" },
  { href: "/#steps", label: "이용 안내" },
  { href: "/#consult", label: "상담 문의" },
];

export function Header({ logoUrl }: { logoUrl?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="rn-header">
      <div className="wrap">
        <Link href="/" onClick={close} className="rn-logo" aria-label="경기현대렌트카 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoUrl || "/images/logo.png"} alt="경기현대렌트카" />
        </Link>
        <nav className={open ? "is-open" : ""} aria-label="주 메뉴">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={close}>
              {l.label}
            </Link>
          ))}
        </nav>
        <NaverConvLink href={`tel:${siteConfig.phone}`} className="rn-tel">
          {siteConfig.phone}
        </NaverConvLink>
        <button type="button" className="rn-burger" aria-label="메뉴" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <i /><i /><i />
        </button>
      </div>
    </header>
  );
}
