"use client";

import { useMemo, useState } from "react";
import type { Car } from "@prisma/client";
import { CarTile, brandOf } from "@/components/fleet/CarTile";

const ALL = "전체";
const PAGE = 12;

// 관리자 페이지의 대여 방식 옵션과 같은 이름을 쓴다
const RENTAL_TYPES = ["일반대여", "단기렌트", "장기렌트", "월렌트"];

// 심볼만 남긴 같은 색의 로고. 파일이 없는 브랜드는 이름만 나온다. [파일, 너비]
const BRAND_LOGO: Record<string, [string, number]> = {
  기아: ["kia", 66],
  현대: ["hyundai", 54],
  제네시스: ["genesis", 82],
  벤츠: ["benz", 34],
  BMW: ["bmw", 34],
  쉐보레: ["chevrolet", 66],
  KGM: ["kgm", 70],
};


// 관리자 차종 이름이 여러 갈래라 화면에서는 묶어서 보여준다
const KINDS: Record<string, string[]> = {
  경차: ["경차"],
  "소형·준중형": ["소형/준중형 세단"],
  중형: ["중형차", "중형"],
  대형: ["대형", "중형/대형 세단"],
  SUV: ["SUV"],
  "승합·미니밴": ["승합/미니밴"],
  수입: ["수입/프리미엄"],
  "전기·친환경": ["전기·친환경"],
};

const PRICES: Record<string, [number, number]> = {
  "60만 원 이하": [0, 60],
  "60~100만 원": [60.01, 100],
  "100~200만 원": [100.01, 200],
  "200만 원 초과": [200.01, Infinity],
};

const SORTS: Record<string, (a: Car, b: Car) => number> = {
  추천순: (a, b) => a.sortOrder - b.sortOrder,
  "낮은 가격순": (a, b) => a.monthlyPrice - b.monthlyPrice,
  "높은 가격순": (a, b) => b.monthlyPrice - a.monthlyPrice,
  차량명순: (a, b) => a.name.localeCompare(b.name, "ko"),
};

const QUICK = ["그랜저", "카니발", "싼타페", "쏘렌토", "팰리세이드", "투싼", "스포티지", "GV80"];

function typesOf(car: Car): string[] {
  try {
    return JSON.parse(car.rentalTypes);
  } catch {
    return [];
  }
}

// 팰리세이드는 "펠리세이드"로도 많이 적어서 같은 말로 본다
const norm = (s: string) => s.toLowerCase().replace(/\s/g, "").replace("팰리", "펠리");

function FilterRow({
  label,
  items,
  value,
  onChange,
}: {
  label: string;
  items: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="rn-filter" role="group" aria-label={label}>
      <span>{label}</span>
      <div>
        {[ALL, ...items].map((it) => (
          <button key={it} type="button" aria-pressed={value === it} onClick={() => onChange(it)}>
            {it}
          </button>
        ))}
      </div>
    </div>
  );
}

export function FleetSectionClient({ cars, initialType }: { cars: Car[]; initialType?: string }) {
  const [text, setText] = useState("");
  const [type, setType] = useState(RENTAL_TYPES.includes(initialType ?? "") ? initialType! : ALL);
  const [brand, setBrand] = useState(ALL);
  const [price, setPrice] = useState(ALL);
  const [kind, setKind] = useState(ALL);
  const [fuel, setFuel] = useState(ALL);
  const [sort, setSort] = useState("추천순");
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState(false);

  const { brands, kinds, fuels, types } = useMemo(() => {
    const count = new Map<string, number>();
    cars.forEach((c) => count.set(brandOf(c), (count.get(brandOf(c)) ?? 0) + 1));
    return {
      brands: [...count].sort((a, b) => b[1] - a[1]),
      kinds: Object.keys(KINDS).filter((k) => cars.some((c) => KINDS[k].includes(c.category))),
      fuels: [...new Set(cars.map((c) => c.fuel).filter((f): f is string => !!f))],
      types: RENTAL_TYPES.filter((t) => cars.some((c) => typesOf(c).includes(t))),
    };
  }, [cars]);

  const q = norm(text);
  const list = cars
    .filter(
      (c) =>
        (!q || norm(`${brandOf(c)}${c.name}${c.nameEn ?? ""}${c.brand ?? ""}`).includes(q)) &&
        (type === ALL || typesOf(c).includes(type)) &&
        (brand === ALL || brandOf(c) === brand) &&
        (kind === ALL || KINDS[kind].includes(c.category)) &&
        (fuel === ALL || c.fuel === fuel) &&
        (price === ALL || (c.monthlyPrice >= PRICES[price][0] && c.monthlyPrice <= PRICES[price][1]))
    )
    .sort(SORTS[sort]);

  const on = <T,>(set: (v: T) => void) => (v: T) => {
    set(v);
    setLimit(PAGE);
  };
  const detail = [price, kind, fuel].filter((v) => v !== ALL).length;
  const filtered = !!q || detail > 0 || type !== ALL || brand !== ALL;
  const reset = () => {
    setText("");
    [setType, setBrand, setPrice, setKind, setFuel].forEach((s) => s(ALL));
    setLimit(PAGE);
  };
  const goList = () => document.getElementById("lineup")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="fleet" className="rn-fleet">
      <div className="wrap">
        <form
          className="rn-search"
          onSubmit={(e) => {
            e.preventDefault();
            goList();
          }}
        >
          <label htmlFor="car-search">차량 찾기</label>
          <div className="rn-search-box">
            <input
              id="car-search"
              type="search"
              value={text}
              onChange={(e) => on(setText)(e.target.value)}
              placeholder="차량명이나 브랜드를 입력하세요"
              autoComplete="off"
            />
            <button type="submit" className="rn-btn rn-btn-navy">검색</button>
          </div>
          <div className="rn-quick" role="group" aria-labelledby="quick-label">
            <span id="quick-label">자주 찾는 차종</span>
            {QUICK.filter((n) => cars.some((c) => norm(c.name).includes(norm(n)))).map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={q === norm(n)}
                onClick={() => {
                  /* 다른 조건이 남아 있으면 차가 안 나올 수 있어 먼저 비운다 */
                  reset();
                  setText(n);
                  goList();
                }}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className="is-all"
              onClick={() => {
                reset();
                goList();
              }}
            >
              전체 차량
            </button>
          </div>
        </form>

        <div id="lineup" className="rn-head">
          <h2>보유 차량</h2>
          <div className="rn-seg" role="group" aria-label="대여 방식">
            {[ALL, ...types].map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => on(setType)(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="rn-brands" role="group" aria-label="브랜드">
          <button type="button" aria-pressed={brand === ALL} onClick={() => on(setBrand)(ALL)}>
            <i className="rn-brand-logo">ALL</i>
            <b>전체 <span>{cars.length}</span></b>
          </button>
          {brands.map(([b, n]) => (
            <button key={b} type="button" aria-pressed={brand === b} onClick={() => on(setBrand)(b)}>
              <i className="rn-brand-logo">
                {BRAND_LOGO[b] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={`/images/brands/${BRAND_LOGO[b][0]}.png`} alt="" width={BRAND_LOGO[b][1]} />
                ) : (
                  b
                )}
              </i>
              <b>{b} <span>{n}</span></b>
            </button>
          ))}
        </div>

        <button type="button" className="rn-more-filter" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          요금 · 차종 · 연료 선택{detail > 0 && ` (${detail})`}
        </button>
        <div className={`rn-filters${open ? " is-open" : ""}`}>
          <FilterRow label="월 요금" items={Object.keys(PRICES)} value={price} onChange={on(setPrice)} />
          <FilterRow label="차종" items={kinds} value={kind} onChange={on(setKind)} />
          <FilterRow label="연료" items={fuels} value={fuel} onChange={on(setFuel)} />
        </div>

        <div className="rn-bar">
          <p aria-live="polite">
            차량 <b>{list.length}</b>대
            {filtered && (
              <button type="button" onClick={reset}>선택 초기화</button>
            )}
          </p>
          <select aria-label="정렬" value={sort} onChange={(e) => on(setSort)(e.target.value)}>
            {Object.keys(SORTS).map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        {list.length === 0 ? (
          <div className="rn-empty">
            <p>조건에 맞는 차량이 없습니다. 원하는 차량을 말씀해 주시면 찾아드리겠습니다.</p>
            <button type="button" className="rn-btn rn-btn-line" onClick={reset}>전체 차량 보기</button>
          </div>
        ) : (
          <div className="rn-grid">
            {list.slice(0, limit).map((car) => (
              <CarTile key={car.id} car={car} />
            ))}
          </div>
        )}
        {list.length > limit && (
          <button type="button" className="rn-btn rn-btn-line rn-loadmore" onClick={() => setLimit(list.length)}>
            나머지 {list.length - limit}대 더 보기
          </button>
        )}
      </div>
    </section>
  );
}
