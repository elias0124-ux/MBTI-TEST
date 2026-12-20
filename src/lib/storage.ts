import type { Answers, TypeResult } from "./calculateType";

// 모든 데이터는 탭을 닫으면 사라지는 sessionStorage에만 저장한다. 서버로는 보내지 않는다.
export const PROGRESS_KEY = "mbti-test-progress";
export const RESULT_KEY = "mbti-test-result";

export interface TestProgress {
  currentIndex: number;
  answers: Answers;
  startedAt: string;
}

function read<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // 시크릿 모드 등 저장소를 쓸 수 없는 환경에서는 저장 없이 진행한다.
  }
}

export const loadProgress = () => read<TestProgress>(PROGRESS_KEY);
export const saveProgress = (p: TestProgress) => write(PROGRESS_KEY, p);
export const saveResult = (r: TypeResult) => write(RESULT_KEY, r);

export function clearAll() {
  try {
    sessionStorage.removeItem(PROGRESS_KEY);
    sessionStorage.removeItem(RESULT_KEY);
  } catch {
    // 무시
  }
}
