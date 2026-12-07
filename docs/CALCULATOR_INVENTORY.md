# 계산기 inventory

## Source of truth

- registry: `lib/calculators.ts`의 `calculators`
- 상세 라우트: `app/calculators/[slug]/page.tsx`
- 공통 UI: `components/CalculatorClient.tsx`, `components/LocalizedCalculatorHero.tsx`
- 검색·분류: `lib/calculator-directory.ts`

2026-12-07 production build 로그에서 계산기 상세 정적 페이지 209개가 생성된 것을 확인했다. 이 수치는 build 결과에 근거한 현재 runtime inventory이며, registry를 수정할 때마다 다시 확인해야 한다.

## 현재 분류

`노무`, `금융`, `세금`, `생활`, `수학`, `과학`, `게임`, `사주` 카테고리가 선언되어 있다. registry에는 급여·노무, 대출·세금, 건강·생활, 사업·투자, 게임, 수학·과학, 사주·운세 계산기가 포함되어 있다.

## 대표 URL 샘플

- `/calculators/net-salary`
- `/calculators/loan-dsr`
- `/calculators/severance`
- `/calculators/mbti-compatibility`
- `/calculators/lotto-probability`
- `/calculators/lightning-strike-probability`
- `/calculators/power-calculator`
- `/calculators/current-voltage-calculator`
- `/calculators/korean-zodiac`

## 검증 상태

- 공통 계산기 SEO 정적 검사는 기존 품질 게이트에서 통과했다.
- 모든 계산기의 수식·경계값 회귀 검증은 아직 전수 완료로 보고하지 않는다.
- 법률·세금·금융 계산기는 기준연도와 공식 출처를 개별 재검토해야 한다.

