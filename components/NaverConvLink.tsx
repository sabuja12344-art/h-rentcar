"use client";

/* 세션 내 타입별 1회만 발화 — 이중클릭/터치 중복 방지 */
const firedTypes = new Set<string>();

function getConvType(href: string): string {
  if (href.startsWith("tel:")) return "phone";
  if (href.startsWith("sms:")) return "sms";
  if (href.includes("kakao")) return "kakao";
  return "general";
}

function naverConvert(href: string) {
  const convType = getConvType(href);
  if (firedTypes.has(convType)) return;
  firedTypes.add(convType);
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    if (w.wcs) {
      if (!w.wcs_add) w.wcs_add = {};
      w.wcs_add["wa"] = "s_4b5dc677bbb";
      w.wcs.trans({ type: "lead" });
    }
  } catch {}
}

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function NaverConvLink({ onClick, children, ...props }: Props) {
  return (
    <a
      {...props}
      onClick={(e) => {
        naverConvert(props.href);
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
