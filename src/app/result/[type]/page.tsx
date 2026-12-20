import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import MyResultPanel from "@/components/MyResultPanel";
import RestartButton from "@/components/RestartButton";
import ShareButtons from "@/components/ShareButtons";
import { RESULT_CODES, RESULTS } from "@/data/types";
import { GROUPS, type MbtiCode, type MbtiResult } from "@/lib/mbti";

// 16개 결과 페이지를 빌드할 때 미리 만든다. 그 밖의 주소는 아래 notFound()로 404 처리한다.
export function generateStaticParams() {
  return RESULT_CODES.map((code) => ({ type: code.toLowerCase() }));
}

function getResult(type: string): MbtiResult | null {
  return RESULTS[type.toUpperCase() as MbtiCode] ?? null;
}

export async function generateMetadata({ params }: PageProps<"/result/[type]">): Promise<Metadata> {
  const result = getResult((await params).type);
  if (!result) return {};

  const title = `${result.code} - ${result.nickname}`;
  return {
    title,
    description: `${result.summary}. 나는 어떤 유형일까? 12문항으로 3분 만에 알아보세요.`,
    openGraph: { title, url: `/result/${result.code.toLowerCase()}` },
    twitter: { card: "summary_large_image", title },
  };
}

// 주소값(params)을 읽는 부분을 Suspense 안에 두어, 결과 페이지 간 이동이 즉시 이뤄지게 한다.
export default function ResultPage({ params }: PageProps<"/result/[type]">) {
  return (
    <Suspense fallback={<main className="mx-auto w-full max-w-[480px] flex-1 px-5 py-8" aria-busy="true" />}>
      <ResultContent params={params} />
    </Suspense>
  );
}

async function ResultContent({ params }: { params: Promise<{ type: string }> }) {
  const result = getResult((await params).type);
  if (!result) notFound();

  const group = GROUPS[result.group];

  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 px-5 py-8">
      {/* 유형 헤더 */}
      <header className="rounded-3xl px-6 pt-8 pb-7 text-center" style={{ background: group.soft }}>
        <span
          className="inline-block rounded-full px-3 py-1 text-xs font-bold text-white"
          style={{ background: group.main }}
        >
          {group.name}
        </span>
        <div aria-hidden className="my-5 text-7xl">
          {result.emoji}
        </div>
        <h1>
          <span className="block text-5xl font-black tracking-tight" style={{ color: group.main }}>
            {result.code}
          </span>
          <span className="mt-2 block text-xl font-bold">{result.nickname}</span>
        </h1>
        <p className="mt-3 leading-relaxed text-neutral-700">{result.summary}</p>
      </header>

      <MyResultPanel code={result.code} color={group.main} />

      <Section title="이런 사람이에요">
        <p className="leading-relaxed text-neutral-700">{result.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {result.keywords.map((k) => (
            <li key={k} className="rounded-full px-3 py-1 text-sm font-semibold" style={{ background: group.soft, color: group.main }}>
              #{k}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="💪 강점">
        <List items={result.strengths} />
      </Section>

      <Section title="🌱 약점">
        <List items={result.weaknesses} />
      </Section>

      <Section title="💼 추천 직업">
        <ul className="flex flex-wrap gap-2">
          {result.careers.map((c) => (
            <li key={c} className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm font-medium">
              {c}
            </li>
          ))}
        </ul>
      </Section>

      <ShareButtons result={result} />

      <div className="mt-4 flex flex-col gap-3">
        <RestartButton />
        <Link
          href="/types"
          className="flex h-12 items-center justify-center rounded-2xl text-sm font-semibold text-neutral-600 hover:bg-white"
        >
          다른 유형 둘러보기
        </Link>
      </div>

      <p className="mt-10 text-center text-xs leading-relaxed text-neutral-400">
        이 검사는 공식 MBTI® 검사가 아닌 재미·참고용 약식 검사입니다.
        <br />
        MBTI는 The Myers-Briggs Company의 등록상표입니다.
      </p>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-4 rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="mb-3 text-lg font-bold">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2 leading-relaxed text-neutral-700">
          <span aria-hidden className="text-neutral-400">
            •
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
