import type { Metadata } from "next";
import Link from "next/link";
import { RESULT_CODES, RESULTS } from "@/data/types";
import { GROUPS, type TypeGroup } from "@/lib/mbti";

export const metadata: Metadata = {
  title: "16가지 유형 둘러보기",
};

const ORDER: TypeGroup[] = ["analyst", "diplomat", "sentinel", "explorer"];

export default function TypesPage() {
  return (
    <main className="mx-auto w-full max-w-[480px] flex-1 px-5 py-8">
      <Link href="/" className="text-sm font-semibold text-neutral-500 hover:text-neutral-800">
        ← 처음으로
      </Link>
      <h1 className="mt-4 mb-6 text-2xl font-extrabold">16가지 유형 둘러보기</h1>

      {ORDER.map((g) => {
        const group = GROUPS[g];
        const codes = RESULT_CODES.filter((c) => RESULTS[c].group === g);
        return (
          <section key={g} className="mb-6">
            <h2 className="mb-3 text-sm font-bold" style={{ color: group.main }}>
              {group.name}
            </h2>
            <ul className="grid grid-cols-2 gap-3">
              {codes.map((code) => {
                const r = RESULTS[code];
                return (
                  <li key={code}>
                    <Link
                      href={`/result/${code.toLowerCase()}`}
                      className="block h-full rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-md"
                      style={{ background: group.soft }}
                    >
                      <span aria-hidden className="text-3xl">
                        {r.emoji}
                      </span>
                      <span className="mt-2 block text-lg font-black" style={{ color: group.main }}>
                        {code}
                      </span>
                      <span className="block text-sm leading-snug text-neutral-700">{r.nickname}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </main>
  );
}
