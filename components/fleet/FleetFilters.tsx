"use client";

import { useState } from "react";
import Link from "next/link";

type FilterItem = { readonly key: string; readonly label: string };

type Filters = { category?: string; price?: string; seats?: string };

type Props = {
  categories: readonly string[];
  priceFilters: readonly FilterItem[];
  seatFilters: readonly FilterItem[];
  current: Filters;
};

function Chip({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={`filter-btn rounded-full text-[13px] font-semibold border transition-colors duration-150 ${
        active
          ? "bg-blue border-blue text-white"
          : "border-[var(--line-strong)] text-ink-soft hover:border-blue-bright hover:text-blue-bright"
      }`}
    >
      {label}
    </Link>
  );
}

export function FleetFilters({ categories, priceFilters, seatFilters, current }: Props) {
  const [open, setOpen] = useState(false);

  function filterHref(overrides: Filters) {
    const params = new URLSearchParams();
    const merged = { ...current, ...overrides };
    Object.entries(merged).forEach(([k, v]) => { if (v) params.set(k, v); });
    const s = params.toString();
    return `/fleet${s ? "?" + s : ""}`;
  }

  const hasFilter = !!(current.category || current.price || current.seats);
  const activeLabels = [
    current.category,
    priceFilters.find(p => p.key === current.price)?.label,
    seatFilters.find(s => s.key === current.seats)?.label,
  ].filter(Boolean).join(" · ");

  return (
    <div className="mb-7">
      {/* 모바일 토글 헤더 */}
      <button
        className="sm:hidden w-full flex items-center justify-between py-3 px-4 rounded-[12px] border border-[var(--line-strong)] bg-white"
        onClick={() => setOpen(o => !o)}
      >
        <span className="text-[14px] font-semibold text-ink">
          {hasFilter ? `필터: ${activeLabels}` : "차종 · 가격 · 인원 필터"}
        </span>
        <span className="flex items-center gap-1 text-[13px] text-blue-bright font-semibold">
          {open ? "접기" : "펼치기"}
          <svg
            viewBox="0 0 20 20"
            width="16"
            fill="currentColor"
            style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform .2s" }}
          >
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" />
          </svg>
        </span>
      </button>

      {/* 필터 내용 — 모바일: 토글, 데스크탑: 항상 표시 */}
      <div className={`${open ? "block" : "hidden"} sm:block`}>
        <div className="mt-3 sm:mt-0 p-4 sm:p-0 rounded-[12px] sm:rounded-none border sm:border-0 border-[var(--line)] bg-white sm:bg-transparent flex flex-col gap-4 sm:gap-0">

          {/* 차종 */}
          <div style={{ marginBottom: "0" }} className="sm:mb-4">
            <div className="text-[11.5px] text-ink-dim font-semibold uppercase tracking-wider mb-[10px]">차종</div>
            <div className="flex gap-2 flex-wrap">
              <Chip href={filterHref({ category: undefined })} active={!current.category} label="전체" />
              {categories.map(cat => (
                <Chip key={cat} href={filterHref({ category: cat })} active={current.category === cat} label={cat} />
              ))}
            </div>
          </div>

          {/* 월 렌트료 */}
          <div className="pt-4 sm:pt-0 border-t sm:border-0 border-[var(--line)] sm:mb-4">
            <div className="text-[11.5px] text-ink-dim font-semibold uppercase tracking-wider mb-[10px]">월 렌트료</div>
            <div className="flex gap-2 flex-wrap">
              <Chip href={filterHref({ price: undefined })} active={!current.price} label="전체" />
              {priceFilters.map(p => (
                <Chip key={p.key} href={filterHref({ price: p.key })} active={current.price === p.key} label={p.label} />
              ))}
            </div>
          </div>

          {/* 인원 */}
          <div className="pt-4 sm:pt-0 border-t sm:border-0 border-[var(--line)] pb-1 sm:pb-4 sm:border-b sm:border-[var(--line)]">
            <div className="text-[11.5px] text-ink-dim font-semibold uppercase tracking-wider mb-[10px]">인원</div>
            <div className="flex gap-2 flex-wrap">
              <Chip href={filterHref({ seats: undefined })} active={!current.seats} label="전체" />
              {seatFilters.map(s => (
                <Chip key={s.key} href={filterHref({ seats: s.key })} active={current.seats === s.key} label={s.label} />
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
