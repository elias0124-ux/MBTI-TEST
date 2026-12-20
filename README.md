# 12문항 MBTI 검사

12개의 질문에 답하면 16가지 MBTI 유형 중 하나를 알려 주는 웹 서비스입니다.
결과 페이지에서 유형 특징, 강점과 약점, 추천 직업을 보여 주고, 결과를 이미지로 저장하거나 SNS로 공유할 수 있습니다.

> 공식 MBTI® 검사가 아닌 재미·참고용 약식 검사입니다. MBTI는 The Myers-Briggs Company의 등록상표입니다.

## 주요 기능

- 12문항 검사 (E/I, S/N, T/F, J/P 지표마다 3문항)
- 진행 상황 프로그레스 바, 이전 문항으로 돌아가기, 새로고침해도 진행 상황 유지
- 16개 유형 결과 페이지 (`/result/intj` 등) 와 지표별 성향 비율
- 결과 이미지 저장 (1080×1920), 링크 복사, 카카오톡·X·페이스북·기기 기본 공유
- 유형별 공유 미리보기 이미지 (OG 이미지)

## 기술 스택

Next.js 16 (App Router) · TypeScript · Tailwind CSS · html-to-image · Vitest

## 시작하기

```bash
npm install
npm run dev      # http://localhost:3000
```

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 배포용 빌드 |
| `npm test` | 판정 로직 단위 테스트 |
| `npm run lint` | 코드 검사 |

## 환경 변수

`.env.example`을 `.env.local`로 복사해 값을 채웁니다. 비워 두면 해당 기능만 꺼집니다.

| 변수 | 용도 |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | 배포한 사이트 주소 (Vercel에서는 자동 설정) |
| `NEXT_PUBLIC_KAKAO_JS_KEY` | 카카오톡 공유용 JavaScript 키 |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 측정 ID |

## 폴더 구조

```
src/
├─ app/            # 페이지 (시작, 검사, 결과, 유형 목록)
├─ components/     # 프로그레스 바, 문항 진행, 공유 버튼, 결과 카드
├─ data/           # 문항(questions.ts)과 16개 유형 결과(types.ts)
└─ lib/            # 판정 로직, 저장소, 통계
docs/PRD.md        # 기획 문서
```
