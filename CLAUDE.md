@AGENTS.md


# 운영 안내

- 실제 사이트: https://h-rentcar.vercel.app (관리자: `/admin`). 응답은 한국어로 한다.
- `master`에 푸시하면 Vercel이 실제 사이트에 자동 배포한다. 작업은 브랜치에서 하고, 빌드를 확인한 뒤 `master`에 합친다. 배포 전에는 사용자에게 확인받는다.
- 저장소가 공개 상태다. 비밀번호·키·고객 정보를 커밋하지 않는다. 값은 Vercel 환경 변수와 로컬 `.env`에만 둔다(이름은 `.env.example` 참고).
- 차량·배너·문의·설정은 DB(Supabase, `hr_` 테이블)에 있다. 관리자 페이지에서 올린 이미지는 브라우저에서 줄인 뒤(`lib/uploadImage.ts`) Vercel Blob `h-rentcar-images`에 저장된다(2026-12-21부터, 그전 사진은 Supabase `hr-images`). 무료 한도는 저장 1GB·월 전송 10GB이고, 넘으면 30일간 막힌다. 코드를 되돌려도 이미지는 돌아오지 않는다.
- `prisma/seed.ts`는 차량·배너·후기를 모두 지우고 다시 넣는다. 실제 DB에 실행하지 않는다.

## 이미지 상태 (2026-12-21)

- Supabase 전송량 한도 초과로 `hr-images`가 402로 막혀 있다. 배너 2개는 Vercel Blob에 있고(원본 `public/images/banner-1.png`, `banner-2.png`), 차량 26대는 `image-host` 브랜치의 임시 이미지를 쓴다. 차량 사진을 원본으로 되돌리기 전에는 이 브랜치를 지우거나 저장소를 비공개로 바꾸지 않는다(사진이 깨질 수 있다).
- 한도가 풀리면 원본을 먼저 백업하고, Vercel Blob으로 옮긴 주소를 `hr_cars.thumbnail`에 넣는다. 등록 시각으로 찾은 원본 후보(눈으로 확인 후 적용):
  - 쏠라티: `cars/1790410654761-338j9ht6o5j.jfif`
  - 벤츠S클래스: `cars/1790411157892-yqiutcyv5ge.jfif`
  - 토레스: `cars/1790412483172-6eg9zfl9q4c.jfif`
  - 카니발 하이리무진: `cars/1790413583135-yj0z3cfrfkg.jfif`
  - 제네시스 G80: `cars/1790593098397-7qsjdnb5983.jfif`
  - 제네시스 G90: `cars/1790593416649-9dfof07bcj.jfif`
  - 제네시스 GV80: `cars/1790593609476-pp95qwsljvh.jfif`
  - K5: `cars/1790594277598-126ittzscufi.jfif`
  - 쏘렌토: `cars/1790594905229-k92vdtgrdw.jfif`
  - K7: `cars/1790597170337-57kk08swjrd.jfif`
  - K8: `cars/1790597677998-85o4iqo6jai.jfif`
  - 스파크: `cars/1790598592641-fsi0kjws6nv.jfif`
  - 스포티지: `cars/1791356514174-bkjwksjcaaw.jfif`
  - 펠리세이드: `cars/1791356835867-jqkmzsptvtr.jfif`
- 나머지 12대(모닝, 레이, 아반떼, K3, 쏘나타, 그랜저, 투싼, 싼타페, 스타리아, 카니발, E클래스, 5시리즈)는 사진을 열어 보고 맞춘다.
