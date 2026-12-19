/**
 * 차량 사진 경로 결정.
 * Supabase Storage(무료 한도 초과로 사진이 안 뜸) 대신 사이트에 함께 배포되는
 * /public/images/cars 의 사진을 차량명으로 찾아 쓴다. 비용 없음.
 *
 * 우선순위: 직접 넣은 로컬 경로(/images/...) → 차량명 매칭 → Supabase가 아닌 외부 URL → 없음(일러스트)
 */
const NAME_TO_FILE: [string[], string][] = [
  [["하이리무진", "리무진"], "carnival-high-limousine"],
  [["카니발", "carnival"], "carnival"],
  [["스타리아", "staria"], "starex"],
  [["쏠라티", "솔라티", "solati"], "solati"],
  [["gv80"], "gv80"],
  [["gv70"], "gv70"],
  [["g90"], "g90"],
  [["g80"], "g80"],
  [["그랜저", "grandeur"], "grandeur"],
  [["쏘나타", "소나타", "sonata"], "sonata"],
  [["아반떼", "avante"], "avante-cn7"],
  [["k8"], "k8"],
  [["k7"], "k7"],
  [["k5"], "k5"],
  [["k3"], "k3"],
  [["팰리세이드", "palisade"], "palisade"],
  [["싼타페", "산타페", "santafe"], "santa-fe"],
  [["쏘렌토", "소렌토", "sorento"], "sorento"],
  [["투싼", "tucson"], "tucson"],
  [["스포티지", "sportage"], "sportage"],
  [["셀토스", "seltos"], "seltos"],
  [["티볼리", "tivoli"], "tivoli"],
  [["캐스퍼", "casper"], "casper"],
  [["모닝", "morning"], "morning"],
  [["레이", "ray"], "ray"],
  [["스파크", "spark"], "spark"],
  [["s클래스", "벤츠s", "s-class", "sclass", "s580", "s500", "s350"], "s-class"],
  [["e클래스", "벤츠e", "e-class", "eclass", "e300", "e250", "e220"], "e-class"],
  [["5시리즈", "520", "530", "5series", "5-series"], "5-series"],
];

function matchByName(...names: (string | null | undefined)[]): string | null {
  const key = names.filter(Boolean).join(" ").toLowerCase().replace(/\s+/g, "");
  if (!key) return null;
  for (const [words, file] of NAME_TO_FILE) {
    if (words.some((w) => key.includes(w))) return `/images/cars/${file}.webp`;
  }
  return null;
}

export function carImage(car: { name: string; nameEn?: string | null; thumbnail?: string | null }): string | null {
  const t = car.thumbnail?.trim() ?? "";
  if (t.startsWith("/")) return t;
  const local = matchByName(car.name, car.nameEn);
  if (local) return local;
  if (t && !t.includes("supabase.co")) return t;
  return null;
}
