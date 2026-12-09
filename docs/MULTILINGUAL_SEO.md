# 다국어 SEO 적용 기록

## 적용 범위

- 지원 언어: 영어(`en`), 일본어(`ja`), 기존 한국어(`ko`)
- 신규 색인 경로:
  - `/en`, `/ja`
  - `/en/calculators`, `/ja/calculators`
  - 기존 계산기 목록을 기준으로 한 `/en/calculators/{slug}`, `/ja/calculators/{slug}`
- 기존 한국어 URL은 변경하지 않았다.

## 기술 적용

- 언어별 서버 렌더링 페이지와 고유 `title`, `description`, canonical을 추가했다.
- 한국어·영어·일본어 계산기 상세 페이지에 `hreflang` 상호 링크를 추가했다.
- 다국어 URL을 `app/sitemap.ts`에 포함했다.
- 언어별 계산기 페이지의 본문에 `lang` 속성을 지정했다.
- 기존 클라이언트 언어팩은 유지하되, SEO 경로에서는 URL의 언어를 초기 locale로 우선 적용한다.
- 계산기 상세의 클라이언트 기능은 `Suspense` 경계 안에서 렌더링해 정적 생성이 가능하도록 했다.
- 툴박스 허브와 8개 기능별 상세 페이지에도 영어·일본어 경로, 언어별 메타데이터, `WebApplication`/`CollectionPage` 구조화 데이터를 추가했다.

## 확인 결과

- `npm run build` 성공
- 정적 페이지 743개 생성
- 로컬 사이트맵 759개 URL, 중복 0개
- 신규 다국어 URL 420개
- 신규 다국어 툴박스 URL 18개
- 툴박스 세부 기능 URL 36개(한국어 12개, 영어·일본어 24개)
- 영어·일본어 대표 페이지에서 canonical, `hreflang`, H1 확인

## 운영 후 확인할 항목

- 배포 후 `/en`, `/ja`와 대표 계산기 URL의 HTTP 200 응답 확인
- Google Search Console에서 사이트맵 재제출
- 국가·언어별 노출/클릭/색인 데이터를 2~4주 단위로 확인
- 블로그·정책 페이지의 다국어 SEO는 번역 품질과 수요를 확인한 뒤 별도 확장
