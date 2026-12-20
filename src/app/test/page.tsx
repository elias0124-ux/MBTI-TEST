import type { Metadata } from "next";
import TestClient from "./TestClient";

export const metadata: Metadata = {
  title: "검사 진행 중",
  robots: { index: false },
};

export default function TestPage() {
  return <TestClient />;
}
