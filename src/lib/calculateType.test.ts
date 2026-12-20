import { describe, expect, it } from "vitest";
import { QUESTIONS } from "@/data/questions";
import { RESULTS, RESULT_CODES } from "@/data/types";
import { calculateType, type Answers } from "./calculateType";
import { DIMENSIONS, type Trait } from "./mbti";

/** 유형 코드에 해당하는 성향을 모든 문항에서 고른 답변 */
function answersFor(code: string): Answers {
  const answers: Answers = {};
  for (const q of QUESTIONS) {
    const pick = q.options.find((o) => code.includes(o.trait));
    answers[q.id] = pick!.trait;
  }
  return answers;
}

describe("문항 데이터", () => {
  it("12문항이고 지표마다 3문항씩이다", () => {
    expect(QUESTIONS).toHaveLength(12);
    for (const { key } of DIMENSIONS) {
      expect(QUESTIONS.filter((q) => q.dimension === key)).toHaveLength(3);
    }
  });

  it("각 문항의 두 선택지는 그 지표의 서로 다른 두 성향이다", () => {
    for (const q of QUESTIONS) {
      const dim = DIMENSIONS.find((d) => d.key === q.dimension)!;
      const traits = q.options.map((o) => o.trait).sort();
      expect(traits).toEqual([...dim.traits].sort());
    }
  });
});

describe("결과 데이터", () => {
  it("16개 유형이 모두 있고 내용이 채워져 있다", () => {
    expect(RESULT_CODES).toHaveLength(16);
    for (const code of RESULT_CODES) {
      const r = RESULTS[code];
      expect(r.code).toBe(code);
      expect(r.strengths.length).toBeGreaterThanOrEqual(3);
      expect(r.weaknesses.length).toBeGreaterThanOrEqual(3);
      expect(r.careers.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("calculateType", () => {
  it.each(RESULT_CODES)("모든 문항에서 %s 성향을 고르면 %s가 나온다", (code) => {
    const { code: result, ratio } = calculateType(answersFor(code));
    expect(result).toBe(code);
    for (const { key, traits } of DIMENSIONS) {
      expect(ratio[key].first).toBe(code.includes(traits[0]) ? 100 : 0);
    }
  });

  it("2:1이면 많이 고른 쪽을 채택하고 비율을 계산한다", () => {
    const answers = answersFor("ESTJ");
    // EI 문항 중 하나만 I로 바꾼다 → E 2 : I 1
    const firstEI = QUESTIONS.find((q) => q.dimension === "EI")!;
    answers[firstEI.id] = "I" as Trait;

    const { code, ratio } = calculateType(answers);
    expect(code).toBe("ESTJ");
    expect(ratio.EI).toEqual({ first: 67, second: 33 });
  });

  it("1:2이면 반대 성향이 된다", () => {
    const answers = answersFor("ESTJ");
    const ei = QUESTIONS.filter((q) => q.dimension === "EI");
    answers[ei[0].id] = "I";
    answers[ei[1].id] = "I";
    expect(calculateType(answers).code).toBe("ISTJ");
  });

  it("답하지 않은 문항이 있으면 오류를 던진다", () => {
    const answers = answersFor("INFP");
    delete answers[5];
    expect(() => calculateType(answers)).toThrow("5");
  });
});
