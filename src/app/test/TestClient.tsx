"use client";

import dynamic from "next/dynamic";

// 저장된 진행 상황(sessionStorage)은 브라우저에서만 읽을 수 있으므로 서버 렌더링을 끈다.
const TestRunner = dynamic(() => import("@/components/TestRunner"), { ssr: false });

export default function TestClient() {
  return <TestRunner />;
}
