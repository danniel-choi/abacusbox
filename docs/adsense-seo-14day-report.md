# AbacusBox 애드센스·SEO 14일 보고서

작성일: 2026-12-05
상태: 측정 기반 운영 단계

## 실제 수행 작업

- Next.js App Router, static export, Cloudflare Pages·Functions·D1 구조를 점검했다.
- 계산기·블로그·허브의 metadata, canonical, robots, sitemap, JSON-LD를 점검했다.
- 홈페이지와 계산기 페이지의 내부 링크·연관 계산기·검색어 연결을 보완했다.
- 핵심 계산기 결과 화면에 공유, 저장, 관련 계산기, B2B 후속 동선을 연결하고 GA4 이벤트를 구분했다.
- `calc.soobin.kr`에서 `www.abacusbox.com`으로 연결하는 301 middleware와 레거시 도메인 SEO 검사 규칙을 추가했다.
- 사업자 문의의 출처·처리 상태를 관리자 전용으로 관리하도록 보완했다.
- Search Console·GA4 읽기 전용 스냅샷과 KPI 보고서 자동화를 운영했다.
- AdSense OAuth가 없을 때 수익·RPM을 추정하지 않고 `REVIEW_REQUIRED`로 남기도록 했다.
- 리니지 클래식 축캐 계산기와 사냥 효율 계산기 사이의 주제 클러스터 내부 링크를 추가했다.
- AdSense·SEO 운영 계획, 도메인 이전 점검, 인증 상태 문서를 최신 상태로 갱신했다.

## 최신 측정 결과

읽기 전용 Google 스냅샷 기준 기간: 2026-11-07 ~ 2026-12-04

| 항목 | 실제 확인값 |
| --- | ---: |
| Search Console 클릭 | 4 |
| Search Console 노출 | 33 |
| GA4 세션 | 228 |
| GA4 활성 사용자 | 198 |
| GA4 페이지 조회 | 1,498 |
| AdSense 예상 수입 | 미확인 |
| AdSense 페이지 RPM | 미확인 |

주요 이벤트는 `calculator_start` 185회, `calculator_complete` 83회, `calculator_result_view` 40회, `share_prompt_click` 1회였다. 가장 큰 랜딩은 `/calculators/lineage-classic-lucky-character`로 세션 129회·페이지 조회 1,004회였다. 이 수치는 매출이나 사용자 단위 전환율을 의미하지 않는다.

## 검증 결과

- TypeScript 검사: 통과
- ESLint: 통과
- production build: 통과
- 정적 계산기 SEO 검사: `1043 PASS / 0 FAIL`
- 운영 홈페이지: HTTP 200
- 운영 sitemap: HTTP 200
- GitHub Actions 품질 게이트·Cloudflare Pages·블로그 Worker 배포: 성공

## 미완료·외부 계정 의존 항목

- 2026-12-07 Cloudflare `soobin.kr` 존에 `calc.soobin.kr → calcrule.pages.dev` CNAME을 복구했고, 외부 `curl` 검증에서 핵심 계산기 URL의 HTTP 301 및 경로·query string 보존을 확인했다.
- Search Console 사이트맵 제출 쓰기 요청은 서비스 계정 기준 HTTP 403이며, 수동 재검사·색인 생성 요청 성공으로 기록하지 않았다.
- URL 검사 13개 중 홈페이지 1개만 색인 판정이고 12개는 미색인·중복·미발견 상태다.
- AdSense OAuth Client ID·Secret·Refresh Token이 없어 예상 수입과 RPM을 확인하지 못했다.
- 실제 월 500만 원 달성 여부는 확인되지 않았으며 목표 금액을 추정하지 않는다.

## 사용자가 직접 확인할 항목

1. 기존 핵심 URL의 301 응답을 주기적으로 모니터링한다.
2. Search Console에서 새 도메인 URL을 기준으로 핵심 페이지 재검사를 요청한다.
3. 기존·신규 도메인을 Search Console에 등록하고 주소 변경 절차를 검토한다.
4. Search Console에서 리니지 축캐·MBTI·최저임금·실수령액 순으로 URL 재검사를 요청한다.
5. AdSense OAuth 세 가지 Secret을 배포 환경에 등록한다.

## 이후 30일 운영 계획

- 매일: Search Console·GA4 읽기 전용 스냅샷과 오류 여부 확인
- 주 1회: 상위 랜딩 계산기의 결과 보기·공유·관련 이동·B2B 이벤트 비교
- 주 1회: 미색인 URL의 canonical·내부 링크·콘텐츠 차별성 재점검
- OAuth 등록 후: AdSense 페이지 RPM·예상 수입을 실제값으로 기록
- 실제 B2B 문의가 쌓인 뒤: lead status별 처리시간·계약 전환을 별도 집계
- 실제 상품 순매출이 생긴 뒤: 광고·상품·B2B 수익을 합산해 월 500만 원 목표와 비교

측정되지 않은 항목은 성공·실패 또는 수익 0으로 해석하지 않는다.
