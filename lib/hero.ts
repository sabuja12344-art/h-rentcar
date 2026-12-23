import { getSettings } from "./settings";

/* 메인 배너. 값은 어드민 > 메인 배너에서 바꾸고 hr_settings에 저장한다 */
export const HERO_DEFAULTS = {
  hero_title: "하루부터 장기까지,\n전화 한 통이면 됩니다",
  hero_sub: "단기렌트, 월렌트, 장기렌트, 사고대차",
  hero_image: "",
  hero_image_mobile: "",
  hero_text: "show",
};

export type Hero = typeof HERO_DEFAULTS;
export const HERO_KEYS = Object.keys(HERO_DEFAULTS) as (keyof Hero)[];

export async function getHero(): Promise<Hero> {
  return { ...HERO_DEFAULTS, ...(await getSettings(HERO_KEYS)) };
}
