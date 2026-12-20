import Link from "next/link";
import StartButton from "@/components/StartButton";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col items-center justify-center px-6 py-12 text-center">
      <div aria-hidden className="mb-8 grid grid-cols-2 gap-3 text-4xl">
        {["♟️", "🌷", "📘", "🎨"].map((e) => (
          <span key={e} className="grid h-20 w-20 place-items-center rounded-3xl bg-white shadow-sm">
            {e}
          </span>
        ))}
      </div>

      <p className="mb-2 text-sm font-semibold tracking-wide text-violet-700">MBTI 성격 유형 검사</p>
      <h1 className="mb-4 text-3xl leading-snug font-extrabold">
        3분이면 알 수 있는
        <br />
        나의 성격 유형
      </h1>
      <p className="mb-8 text-base leading-relaxed text-neutral-600">
        12개의 질문에 답하면 16가지 유형 중
        <br />
        나와 가장 닮은 유형을 알려 드려요.
      </p>

      <ul className="mb-10 flex gap-2 text-sm text-neutral-700">
        <li className="rounded-full bg-white px-3 py-1.5 shadow-sm">📝 12문항</li>
        <li className="rounded-full bg-white px-3 py-1.5 shadow-sm">⏱️ 약 3분</li>
        <li className="rounded-full bg-white px-3 py-1.5 shadow-sm">🔒 회원가입 없음</li>
      </ul>

      <StartButton />

      <Link href="/types" className="mt-5 text-sm text-neutral-500 underline underline-offset-4 hover:text-neutral-800">
        16가지 유형 둘러보기
      </Link>

      <p className="mt-12 text-xs leading-relaxed text-neutral-400">
        이 검사는 공식 MBTI® 검사가 아닌 재미·참고용 약식 검사입니다.
      </p>
    </main>
  );
}
