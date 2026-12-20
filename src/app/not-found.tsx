import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-[480px] flex-1 flex-col items-center justify-center px-6 text-center">
      <p className="text-6xl">🤔</p>
      <h1 className="mt-4 text-2xl font-extrabold">페이지를 찾을 수 없어요</h1>
      <p className="mt-2 text-neutral-500">주소가 잘못되었거나 없는 유형이에요.</p>
      <Link
        href="/"
        className="mt-8 flex h-14 w-full items-center justify-center rounded-2xl bg-violet-700 text-lg font-bold text-white hover:bg-violet-800"
      >
        검사하러 가기
      </Link>
    </main>
  );
}
