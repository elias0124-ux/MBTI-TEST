export const SITE_NAME = "12문항 MBTI 검사";

/** 공유 미리보기 이미지 등 절대 주소가 필요한 곳에 쓰는 사이트 주소 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
