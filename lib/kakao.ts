import { prisma } from "./prisma";

const TOKEN_URL = "https://kauth.kakao.com/oauth/token";
const MEMO_URL  = "https://kapi.kakao.com/v2/api/talk/memo/default/send";

async function getKakaoSettings() {
  const keys = ["kakao_rest_api_key", "kakao_access_token", "kakao_refresh_token", "kakao_notify_enabled"];
  const rows = await prisma.siteSetting.findMany({ where: { key: { in: keys } } });
  const map: Record<string, string> = {};
  for (const r of rows) map[r.key] = r.value;
  return map;
}

async function saveTokens(accessToken: string, refreshToken?: string) {
  const ops = [
    prisma.siteSetting.upsert({
      where: { key: "kakao_access_token" },
      update: { value: accessToken },
      create: { key: "kakao_access_token", value: accessToken },
    }),
  ];
  if (refreshToken) {
    ops.push(
      prisma.siteSetting.upsert({
        where: { key: "kakao_refresh_token" },
        update: { value: refreshToken },
        create: { key: "kakao_refresh_token", value: refreshToken },
      })
    );
  }
  await Promise.all(ops);
}

async function refreshAccessToken(restApiKey: string, refreshToken: string): Promise<string | null> {
  try {
    const res = await fetch(TOKEN_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        client_id: restApiKey,
        refresh_token: refreshToken,
      }),
    });
    const data = await res.json();
    if (data.access_token) {
      await saveTokens(data.access_token, data.refresh_token);
      return data.access_token;
    }
    console.error("[Kakao] refresh failed:", data);
    return null;
  } catch (e) {
    console.error("[Kakao] refresh error:", e);
    return null;
  }
}

/** DB에 저장된 토큰으로 카카오 나에게 보내기 */
export async function sendKakaoNotification(text: string): Promise<{ ok: boolean; error?: string }> {
  const s = await getKakaoSettings();

  if (s.kakao_notify_enabled !== "true")  return { ok: false, error: "disabled" };
  if (!s.kakao_access_token)              return { ok: false, error: "no_token" };
  if (!s.kakao_rest_api_key)              return { ok: false, error: "no_key" };

  const template = {
    object_type: "text",
    text: text.slice(0, 200),
    link: {
      web_url: "https://h-rentcar.vercel.app/admin/inquiries",
      mobile_web_url: "https://h-rentcar.vercel.app/admin/inquiries",
    },
  };

  const doSend = (token: string) =>
    fetch(MEMO_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ template_object: JSON.stringify(template) }),
    });

  let res = await doSend(s.kakao_access_token);

  /* 401 → 토큰 만료 → refresh 시도 */
  if (res.status === 401 && s.kakao_refresh_token) {
    const newToken = await refreshAccessToken(s.kakao_rest_api_key, s.kakao_refresh_token);
    if (newToken) res = await doSend(newToken);
  }

  if (res.ok) return { ok: true };

  const body = await res.json().catch(() => ({}));
  console.error("[Kakao] send failed:", res.status, body);
  return { ok: false, error: `${res.status}: ${body?.msg ?? "unknown"}` };
}
