"use server";

import { sendKakaoNotification } from "@/lib/kakao";

export async function sendTestKakaoNotification(): Promise<{ ok: boolean; error?: string }> {
  return sendKakaoNotification(
    "[현대렌트카] 테스트 알림\n어드민 설정에서 카카오 알림이 정상 연동되었습니다. ✅"
  );
}
