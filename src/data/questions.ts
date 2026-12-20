import type { Question } from "@/lib/mbti";

// 지표가 EI → SN → TF → JP 순으로 돌아가며 나오고, 지표마다 3문항씩이다.
// 첫 번째 선택지로 결과가 쏠리지 않도록 일부 문항은 A/B 순서를 바꿔 두었다.
export const QUESTIONS: Question[] = [
  {
    id: 1,
    dimension: "EI",
    text: "오랜만에 생긴 자유로운 주말, 나는?",
    options: [
      { label: "친구들을 불러 밖에서 논다", trait: "E" },
      { label: "집에서 혼자 푹 쉰다", trait: "I" },
    ],
  },
  {
    id: 2,
    dimension: "SN",
    text: "새로운 요리를 할 때 나는?",
    options: [
      { label: "감으로 이것저것 응용해 본다", trait: "N" },
      { label: "레시피를 그대로 따라 한다", trait: "S" },
    ],
  },
  {
    id: 3,
    dimension: "TF",
    text: "친구가 시험에 떨어졌다고 할 때 나는?",
    options: [
      { label: "다음엔 어떻게 준비할지 같이 고민한다", trait: "T" },
      { label: "많이 속상했겠다며 먼저 위로한다", trait: "F" },
    ],
  },
  {
    id: 4,
    dimension: "JP",
    text: "여행을 떠나기 전 나는?",
    options: [
      { label: "일정과 동선을 미리 짜 둔다", trait: "J" },
      { label: "큰 틀만 정하고 가서 정한다", trait: "P" },
    ],
  },
  {
    id: 5,
    dimension: "EI",
    text: "처음 가는 모임에서 나는?",
    options: [
      { label: "누가 말을 걸어 주길 기다린다", trait: "I" },
      { label: "먼저 말을 걸고 분위기를 띄운다", trait: "E" },
    ],
  },
  {
    id: 6,
    dimension: "SN",
    text: "영화를 보고 나서 주로 하는 이야기는?",
    options: [
      { label: "배우 연기, 장면, 줄거리", trait: "S" },
      { label: "숨은 의미, 결말 해석, 상상", trait: "N" },
    ],
  },
  {
    id: 7,
    dimension: "TF",
    text: "팀 과제에서 의견이 부딪힐 때 나는?",
    options: [
      { label: "모두가 납득할 수 있는 쪽을 찾는다", trait: "F" },
      { label: "더 효율적인 쪽을 따져서 정한다", trait: "T" },
    ],
  },
  {
    id: 8,
    dimension: "JP",
    text: "과제 마감이 일주일 남았을 때 나는?",
    options: [
      { label: "미리 나눠서 조금씩 해 둔다", trait: "J" },
      { label: "마감 직전에 몰아서 한다", trait: "P" },
    ],
  },
  {
    id: 9,
    dimension: "EI",
    text: "기운이 빠질 때 충전하는 방법은?",
    options: [
      { label: "사람들을 만나 수다를 떤다", trait: "E" },
      { label: "조용히 혼자만의 시간을 갖는다", trait: "I" },
    ],
  },
  {
    id: 10,
    dimension: "SN",
    text: "무언가를 배울 때 선호하는 방식은?",
    options: [
      { label: "전체 원리와 개념 위주", trait: "N" },
      { label: "구체적인 예시와 실습 위주", trait: "S" },
    ],
  },
  {
    id: 11,
    dimension: "TF",
    text: "선택을 할 때 더 중요하게 보는 것은?",
    options: [
      { label: "논리적으로 맞는지", trait: "T" },
      { label: "내 마음과 주변 사람의 마음", trait: "F" },
    ],
  },
  {
    id: 12,
    dimension: "JP",
    text: "내 책상이나 방 상태는?",
    options: [
      { label: "어질러져 있어도 어디 있는지 안다", trait: "P" },
      { label: "물건마다 정해진 자리가 있다", trait: "J" },
    ],
  },
];
