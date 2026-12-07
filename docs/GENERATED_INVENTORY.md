# 생성 inventory

> 빌드 산출물과 registry를 기반으로 생성된 문서입니다. 수동으로 수정하지 말고 `npm run inventory`로 다시 생성하세요.

- 생성 시각(KST): 26. 12. 8. 오전 12:58:34
- sitemap URL 수: 285
- 계산기 정적 URL 수: 208
- 블로그 정적 URL 수: 43
- CalculatorSlug 선언 수: 208

## 계산기 카테고리

| 카테고리 | registry 항목 수 |
| --- | ---: |
| 게임 | 16 |
| 과학 | 1 |
| 금융 | 60 |
| 노무 | 12 |
| 사주 | 42 |
| 생활 | 39 |
| 세금 | 7 |
| 수학 | 31 |

## 점검 기준

- 계산기 정적 URL는 `out/sitemap.txt`의 `/calculators/` 경로를 기준으로 셉니다.
- 계산기 제목·분류의 원본은 `lib/calculators.ts`입니다.
- `CalculatorSlug` 선언 수와 실제 정적 URL 수가 다르면 spread registry 또는 빌드 누락 여부를 확인합니다.
- 이 문서는 URL 변경이나 색인 성공을 의미하지 않으며, 빌드 산출물의 구조 점검용입니다.
