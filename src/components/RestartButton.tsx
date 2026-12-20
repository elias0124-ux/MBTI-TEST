"use client";

import { useRouter } from "next/navigation";
import { clearAll } from "@/lib/storage";

export default function RestartButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        clearAll();
        router.push("/");
      }}
      className="h-14 w-full rounded-2xl border-2 border-violet-700 bg-white text-base font-bold text-violet-700 transition hover:bg-violet-50 active:scale-[0.98]"
    >
      ↺ 다시 검사하기
    </button>
  );
}
