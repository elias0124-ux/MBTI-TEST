import { forwardRef } from "react";
import { GROUPS, type MbtiResult } from "@/lib/mbti";

export const CARD_WIDTH = 360;
export const CARD_HEIGHT = 640;

/**
 * 이미지로 저장되는 결과 카드. 360×640으로 그린 뒤 3배로 키워 1080×1920(인스타 스토리 비율) PNG를 만든다.
 * 화면 밖에 숨겨 두고 저장할 때만 캡처한다.
 */
const ResultCard = forwardRef<HTMLDivElement, { result: MbtiResult; siteHost: string }>(function ResultCard(
  { result, siteHost },
  ref,
) {
  const group = GROUPS[result.group];
  return (
    <div
      ref={ref}
      style={{
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        background: `linear-gradient(160deg, ${group.main} 0%, #1c1b22 120%)`,
        fontFamily: "var(--font-sans)",
      }}
      className="flex flex-col items-center px-8 pt-14 pb-10 text-center text-white"
    >
      <p className="text-sm font-semibold tracking-widest opacity-80">MY MBTI TYPE</p>
      <div className="mt-10 grid h-36 w-36 place-items-center rounded-full bg-white/15 text-7xl">{result.emoji}</div>
      <p className="mt-8 text-6xl font-black tracking-tight">{result.code}</p>
      <p className="mt-3 text-xl font-bold">{result.nickname}</p>
      <p className="mt-3 text-sm leading-relaxed opacity-85">{result.summary}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {result.keywords.map((k) => (
          <span key={k} className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">
            #{k}
          </span>
        ))}
      </div>
      <div className="mt-auto text-xs opacity-75">
        <p className="font-semibold">나도 검사해 보기 👉 {siteHost}</p>
      </div>
    </div>
  );
});

export default ResultCard;
