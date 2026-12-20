import { QUESTIONS } from "@/data/questions";
import { DIMENSIONS, type Dimension, type MbtiCode, type Trait } from "./mbti";

export type Answers = Record<number, Trait>;

/** 지표별로 앞 성향(E·S·T·J)의 비율(%)과 뒤 성향의 비율(%) */
export type Ratio = Record<Dimension, { first: number; second: number }>;

export interface TypeResult {
  code: MbtiCode;
  ratio: Ratio;
}

/**
 * 답변을 받아 MBTI 유형과 지표별 비율을 계산한다.
 * 지표마다 3문항(홀수)이라 동점이 나오지 않으며, 더 많이 고른 성향을 채택한다.
 * 모든 문항에 답하지 않았으면 오류를 던진다.
 */
export function calculateType(answers: Answers): TypeResult {
  const missing = QUESTIONS.filter((q) => !answers[q.id]);
  if (missing.length > 0) {
    throw new Error(`답하지 않은 문항이 있습니다: ${missing.map((q) => q.id).join(", ")}`);
  }

  let code = "";
  const ratio = {} as Ratio;

  for (const { key, traits } of DIMENSIONS) {
    const questions = QUESTIONS.filter((q) => q.dimension === key);
    const firstCount = questions.filter((q) => answers[q.id] === traits[0]).length;
    const first = Math.round((firstCount / questions.length) * 100);

    code += firstCount * 2 > questions.length ? traits[0] : traits[1];
    ratio[key] = { first, second: 100 - first };
  }

  return { code: code as MbtiCode, ratio };
}
