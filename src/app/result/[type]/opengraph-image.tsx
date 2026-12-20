import { ImageResponse } from "next/og";
import { RESULT_CODES, RESULTS } from "@/data/types";
import { GROUPS, type MbtiCode } from "@/lib/mbti";

// 공유 링크 미리보기 이미지 (1200×630). 기본 내장 글꼴에 한글이 없어 영문으로만 그린다.
export const alt = "MBTI 검사 결과";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return RESULT_CODES.map((code) => ({ type: code.toLowerCase() }));
}

export default async function Image({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const result = RESULTS[type.toUpperCase() as MbtiCode] ?? RESULTS.INTJ;
  const group = GROUPS[result.group];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${group.main}, #1c1b22)`,
          color: "white",
        }}
      >
        <div style={{ fontSize: 36, letterSpacing: 8, opacity: 0.8 }}>MY MBTI TYPE</div>
        <div style={{ fontSize: 220, fontWeight: 900, lineHeight: 1.1, letterSpacing: -4 }}>{result.code}</div>
        <div style={{ fontSize: 34, opacity: 0.85, marginTop: 12 }}>12 QUESTIONS · 3 MINUTES · WHAT&apos;S YOURS?</div>
      </div>
    ),
    size,
  );
}
