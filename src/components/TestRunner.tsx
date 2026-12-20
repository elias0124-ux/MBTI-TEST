"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import ProgressBar from "@/components/ProgressBar";
import { QUESTIONS } from "@/data/questions";
import { track } from "@/lib/analytics";
import { calculateType, type Answers } from "@/lib/calculateType";
import type { Trait } from "@/lib/mbti";
import { clearAll, loadProgress, saveProgress, saveResult } from "@/lib/storage";

const TOTAL = QUESTIONS.length;
const PICK_DELAY = 250; // 선택 효과를 보여 주는 시간
const ANALYZE_DELAY = 1200; // "결과 분석 중" 화면을 보여 주는 시간

export default function TestRunner() {
  const router = useRouter();
  const [initial] = useState(() => loadProgress());
  const [index, setIndex] = useState(() => Math.min(initial?.currentIndex ?? 0, TOTAL - 1));
  const [answers, setAnswers] = useState<Answers>(() => initial?.answers ?? {});
  const [startedAt] = useState(() => initial?.startedAt ?? new Date().toISOString());
  const [picking, setPicking] = useState<Trait | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const timers = useRef<number[]>([]);

  const question = QUESTIONS[index];

  // 문항이 바뀌면 질문으로 포커스를 옮겨 스크린리더가 읽게 한다.
  useEffect(() => {
    headingRef.current?.focus();
  }, [index]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const finish = useCallback(
    (finalAnswers: Answers) => {
      const result = calculateType(finalAnswers);
      clearAll();
      saveResult(result);
      track("test_complete", {
        mbti_type: result.code,
        duration_sec: Math.round((Date.now() - new Date(startedAt).getTime()) / 1000),
      });
      setAnalyzing(true);
      timers.current.push(
        window.setTimeout(() => router.push(`/result/${result.code.toLowerCase()}`), ANALYZE_DELAY),
      );
    },
    [router, startedAt],
  );

  const choose = useCallback(
    (trait: Trait) => {
      if (picking || analyzing) return;
      setPicking(trait);
      track("question_answer", { question_id: question.id, trait });

      timers.current.push(
        window.setTimeout(() => {
          const next = { ...answers, [question.id]: trait };
          setAnswers(next);
          setPicking(null);

          if (index === TOTAL - 1) {
            finish(next);
          } else {
            setIndex(index + 1);
            saveProgress({ currentIndex: index + 1, answers: next, startedAt });
          }
        }, PICK_DELAY),
      );
    },
    [picking, analyzing, question, answers, index, startedAt, finish],
  );

  const goBack = () => {
    if (index === 0 || picking) return;
    setIndex(index - 1);
    saveProgress({ currentIndex: index - 1, answers, startedAt });
  };

  // 숫자 키 1, 2로 선택지를 고를 수 있다.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "1" || e.key === "2") choose(question.options[Number(e.key) - 1].trait);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose, question]);

  if (analyzing) {
    return (
      <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col items-center justify-center px-6 text-center">
        <div
          aria-hidden
          className="mb-6 h-14 w-14 animate-spin rounded-full border-4 border-violet-200 border-t-violet-700"
        />
        <p role="status" className="text-lg font-bold">
          당신의 성향을 분석하고 있어요
        </p>
        <p className="mt-2 text-sm text-neutral-500">잠시만 기다려 주세요</p>
      </main>
    );
  }

  const progress = (index + (picking ? 1 : 0)) / TOTAL;
  const previous = answers[question.id];

  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col px-6 pb-8">
      <ProgressBar current={index + 1} total={TOTAL} value={progress} />

      <section key={question.id} className="animate-slide-in flex flex-1 flex-col">
        <div className="flex flex-1 flex-col justify-center py-10">
          <p className="mb-3 text-sm font-bold text-violet-700">Q{question.id}.</p>
          <h1 ref={headingRef} tabIndex={-1} className="text-2xl leading-snug font-extrabold outline-none">
            {question.text}
          </h1>
        </div>

        <div className="flex flex-col gap-3" role="group" aria-label="선택지">
          {question.options.map((option, i) => {
            const isPicked = picking === option.trait;
            const wasChosen = !picking && previous === option.trait;
            return (
              <button
                key={option.trait}
                type="button"
                onClick={() => choose(option.trait)}
                aria-pressed={isPicked || wasChosen}
                className={`flex min-h-16 w-full items-center gap-3 rounded-2xl border-2 px-5 py-4 text-left text-base font-semibold transition duration-200 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-violet-400 active:scale-[0.98] ${
                  isPicked
                    ? "border-violet-700 bg-violet-700 text-white"
                    : wasChosen
                      ? "border-violet-600 bg-violet-50 text-violet-900"
                      : "border-transparent bg-white text-neutral-800 shadow-sm hover:border-violet-300"
                }`}
              >
                <span
                  aria-hidden
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold ${
                    isPicked ? "bg-white/20" : "bg-violet-100 text-violet-700"
                  }`}
                >
                  {i === 0 ? "A" : "B"}
                </span>
                {option.label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-6 flex h-11 items-center justify-between">
        {index > 0 ? (
          <button
            type="button"
            onClick={goBack}
            className="rounded-lg px-3 py-2 text-sm font-semibold text-neutral-500 hover:bg-white hover:text-neutral-800"
          >
            ← 이전 문항
          </button>
        ) : (
          <Link href="/" className="rounded-lg px-3 py-2 text-sm font-semibold text-neutral-500 hover:bg-white">
            ← 처음으로
          </Link>
        )}
        <span className="hidden text-xs text-neutral-400 sm:inline">키보드 1, 2로도 고를 수 있어요</span>
      </div>
    </main>
  );
}
