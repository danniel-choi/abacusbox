# 계산기 SEO 정적 검사

- 생성 시각: 2026-12-05T20:19:11.991Z
- 검사 대상: `out/calculators/*.html` 실제 정적 빌드 결과
- 계산기 HTML 수: 208
- 결과: 1043 PASS / 0 FAIL

## 검사 항목

- 고유 title 존재
- meta description 존재 및 40자 이상
- canonical이 `https://www.abacusbox.com/calculators/{slug}`와 일치
- H1 존재
- robots noindex 미설정
- 모든 계산기 정식 URL이 빌드 sitemap에 포함
- sitemap URL 중복 없음
- 레거시 호스트(calc.soobin.kr)가 계산기 HTML 및 sitemap에 포함되지 않음

## 실패 항목

없음

## Sitemap 점검

- sitemap URL 수: 285
- 계산기 URL 누락: 0
- 중복 URL: 0
- 레거시 호스트 HTML 포함 파일: 0
- 레거시 호스트 sitemap 포함 여부: 없음

## 참고

이 검사는 정적 HTML로 생성된 계산기만 대상으로 합니다. 외부 검색엔진의 실제 색인 여부, 검색 순위, CTR은 Search Console에서 별도로 확인해야 합니다.
