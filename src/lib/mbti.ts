export type Dimension = "EI" | "SN" | "TF" | "JP";
export type Trait = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export type MbtiCode =
  | "ISTJ" | "ISFJ" | "INFJ" | "INTJ"
  | "ISTP" | "ISFP" | "INFP" | "INTP"
  | "ESTP" | "ESFP" | "ENFP" | "ENTP"
  | "ESTJ" | "ESFJ" | "ENFJ" | "ENTJ";

/** NT 분석가, NF 외교관, SJ 관리자, SP 탐험가 */
export type TypeGroup = "analyst" | "diplomat" | "sentinel" | "explorer";

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  options: [{ label: string; trait: Trait }, { label: string; trait: Trait }];
}

export interface MbtiResult {
  code: MbtiCode;
  nickname: string;
  emoji: string;
  group: TypeGroup;
  summary: string;
  description: string;
  keywords: [string, string, string];
  strengths: string[];
  weaknesses: string[];
  careers: string[];
}

/** 지표별 [앞 성향, 뒤 성향] — 유형 코드를 만드는 순서이기도 하다 */
export const DIMENSIONS: { key: Dimension; traits: [Trait, Trait]; labels: [string, string] }[] = [
  { key: "EI", traits: ["E", "I"], labels: ["외향", "내향"] },
  { key: "SN", traits: ["S", "N"], labels: ["감각", "직관"] },
  { key: "TF", traits: ["T", "F"], labels: ["사고", "감정"] },
  { key: "JP", traits: ["J", "P"], labels: ["판단", "인식"] },
];

export const GROUPS: Record<TypeGroup, { name: string; main: string; soft: string }> = {
  analyst: { name: "분석가형", main: "#6D4AE8", soft: "#F1EDFE" },
  diplomat: { name: "외교관형", main: "#1E8A5C", soft: "#E8F6EF" },
  sentinel: { name: "관리자형", main: "#2563EB", soft: "#EAF1FE" },
  explorer: { name: "탐험가형", main: "#C2410C", soft: "#FEF0E7" },
};
