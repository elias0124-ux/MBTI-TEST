"use client";

import { useMemo, useSyncExternalStore } from "react";
import StartButton from "@/components/StartButton";
import type { TypeResult } from "@/lib/calculateType";
import { DIMENSIONS, type MbtiCode } from "@/lib/mbti";
import { RESULT_KEY } from "@/lib/storage";

const subscribe = () => () => {};
const getSnapshot = () => {
  try {
    return sessionStorage.getItem(RESULT_KEY);
  } catch {
    return null;
  }
};
const getServerSnapshot = () => null;

/**
 * 방금 검사를 마친 사람에게는 지표별 비율을, 공유 링크로 들어온 사람에게는
 * "나도 검사하기"를 보여 준다.
 */
export default function MyResultPanel({ code, color }: { code: MbtiCode; color: string }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const mine = useMemo<TypeResult | null>(() => {
    try {
      const parsed = raw ? (JSON.parse(raw) as TypeResult) : null;
      return parsed?.code === code ? parsed : null;
    } catch {
      return null;
    }
  }, [raw, code]);

  if (!mine) {
    return (
      <section className="animate-fade-up mt-4 rounded-3xl bg-white p-6 text-center shadow-sm">
        <p className="mb-1 text-sm text-neutral-500">친구가 공유한 결과예요</p>
        <p className="mb-4 text-lg font-bold">나는 어떤 유형일까?</p>
        <StartButton label="나도 검사하기" />
      </section>
    );
  }

  return (
    <section className="animate-fade-up mt-4 rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-bold">나의 성향 비율</h2>
      <ul className="space-y-4">
        {DIMENSIONS.map(({ key, traits, labels }) => {
          const { first, second } = mine.ratio[key];
          const firstWins = first > second;
          return (
            <li key={key}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className={firstWins ? "font-bold" : "text-neutral-400"}>
                  {labels[0]} {traits[0]} {first}%
                </span>
                <span className={!firstWins ? "font-bold" : "text-neutral-400"}>
                  {second}% {traits[1]} {labels[1]}
                </span>
              </div>
              <div
                className="flex h-3 overflow-hidden rounded-full bg-neutral-100"
                role="img"
                aria-label={`${labels[0]} ${first}%, ${labels[1]} ${second}%`}
              >
                <div style={{ width: `${first}%`, background: firstWins ? color : "#d4d4d8" }} />
                <div className="ml-auto" style={{ width: `${second}%`, background: firstWins ? "#d4d4d8" : color }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
