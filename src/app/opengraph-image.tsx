import { ImageResponse } from "next/og";

// 시작 페이지 공유 미리보기 이미지. 기본 내장 글꼴에 한글이 없어 영문으로만 그린다.
export const alt = "12문항 MBTI 검사";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const letters = ["E", "N", "F", "P"];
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
          background: "linear-gradient(135deg, #6D4AE8, #1c1b22)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", gap: 24 }}>
          {letters.map((l) => (
            <div
              key={l}
              style={{
                width: 150,
                height: 150,
                borderRadius: 32,
                background: "rgba(255,255,255,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 100,
                fontWeight: 900,
              }}
            >
              {l === "P" ? "?" : l}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, marginTop: 48 }}>MBTI TEST</div>
        <div style={{ fontSize: 34, opacity: 0.85, marginTop: 8 }}>12 QUESTIONS · 3 MINUTES</div>
      </div>
    ),
    size,
  );
}
