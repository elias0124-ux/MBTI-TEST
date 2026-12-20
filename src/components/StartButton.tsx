"use client";

import { useRouter } from "next/navigation";
import { track } from "@/lib/analytics";
import { clearAll } from "@/lib/storage";

/** 이전 진행 기록을 지우고 검사를 처음부터 시작한다 */
export default function StartButton({ label = "검사 시작하기" }: { label?: string }) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        clearAll();
        track("test_start", { referrer_type: document.referrer ? "link" : "direct" });
        router.push("/test");
      }}
      className="h-14 w-full rounded-2xl bg-violet-700 text-lg font-bold text-white shadow-lg shadow-violet-700/20 transition hover:bg-violet-800 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-violet-400 active:scale-[0.98]"
    >
      {label}
    </button>
  );
}
