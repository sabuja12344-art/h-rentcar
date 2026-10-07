import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code  = searchParams.get("code");
  const error = searchParams.get("error");

  const fail = (reason: string) =>
    NextResponse.redirect(new URL(`/admin/settings?kakao=${reason}`, origin));

  if (error || !code) return fail("denied");

  const [keyRow, secretRow] = await Promise.all([
    prisma.siteSetting.findUnique({ where: { key: "kakao_rest_api_key" } }),
    prisma.siteSetting.findUnique({ where: { key: "kakao_client_secret" } }),
  ]);
  const restApiKey = keyRow?.value;
  if (!restApiKey) return fail("nokey");

  const redirectUri = `${origin}/api/kakao/callback`;

  try {
    const params: Record<string, string> = {
      grant_type:   "authorization_code",
      client_id:    restApiKey,
      redirect_uri: redirectUri,
      code,
    };
    if (secretRow?.value) params.client_secret = secretRow.value;

    const res = await fetch("https://kauth.kakao.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(params),
    });

    const data = await res.json();
    if (!data.access_token) {
      console.error("[Kakao callback] token error:", data, "client_id used:", restApiKey?.slice(0,8));
      const errCode = data.error_code ?? data.error ?? "tokenerror";
      const detail = encodeURIComponent(`${errCode}|key:${restApiKey?.slice(0,8)}|secret:${secretRow?.value ? secretRow.value.slice(0,4) : "none"}`);
      return NextResponse.redirect(new URL(`/admin/settings?kakao=${detail}`, origin));
    }

    await prisma.siteSetting.upsert({
      where: { key: "kakao_access_token" },
      update: { value: data.access_token },
      create: { key: "kakao_access_token", value: data.access_token },
    });
    if (data.refresh_token) {
      await prisma.siteSetting.upsert({
        where: { key: "kakao_refresh_token" },
        update: { value: data.refresh_token },
        create: { key: "kakao_refresh_token", value: data.refresh_token },
      });
    }
    await prisma.siteSetting.upsert({
      where: { key: "kakao_notify_enabled" },
      update: { value: "true" },
      create: { key: "kakao_notify_enabled", value: "true" },
    });

    return NextResponse.redirect(new URL("/admin/settings?kakao=success", origin));
  } catch (e) {
    console.error("[Kakao callback]", e);
    return fail("error");
  }
}
