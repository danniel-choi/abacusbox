# AI 사이트 감사 보고서

- 생성 시각: 2026-12-29 (공개 응답 재확인)
- 감사 방식: 로컬 소스·빌드 산출물 기반 읽기 전용 점검
- 외부 URL: https://www.abacusbox.com 응답 점검 포함
- Google 데이터: Search Console·GA4 읽기 전용 스냅샷은 별도 수집하며, AdSense 수익·RPM은 OAuth 인증 전까지 미확인
- 결과: 13 PASS / 0 FAIL / 0 MANUAL

## 점검 결과

| 상태 | 항목 | 확인 내용 |
| --- | --- | --- |
| PASS | 검증 명령 | build·typecheck·lint 스크립트 존재 여부 |
| PASS | 정적 sitemap 소스 | app/sitemap.ts 확인 |
| PASS | 정적 sitemap 날짜 | lastmod 자동 생성 없음 |
| PASS | 동적 sitemap 날짜 | 동적 lastmod 출력 없음 |
| PASS | robots sitemap 연결 | robots.ts의 sitemap 경로 확인 |
| PASS | canonical 호스트 고정 | 운영 canonical을 www 호스트로 고정 |
| PASS | 기본 robots 정책 | layout.tsx index/follow 확인 |
| PASS | AdSense 공통 스크립트 | 공통 레이아웃에서 식별자 기반 1회 로더 확인 |
| PASS | AdSense 중복 push 방지 | 광고 슬롯별 push 가드 확인 |
| PASS | 광고 구분 표시 | 광고 라벨과 placement 메타데이터 확인 |
| PASS | 홈페이지 H1 | app/page.tsx의 H1 존재 여부 |
| PASS | 홈페이지 내부 링크 | 계산기·웹툴 링크 확인 |
| PASS | 빌드 sitemap 결과 | out/sitemap.xml 확인 |

## 외부 URL 점검

| 상태 | 항목 | 결과 |
| --- | --- | --- |
| PASS | 홈페이지 응답 | HTTP 200 https://www.abacusbox.com/ |
| PASS | robots.txt 응답 | HTTP 200 https://www.abacusbox.com/robots.txt |
| PASS | sitemap.xml 응답 | HTTP 200 https://www.abacusbox.com/sitemap.xml |
| PASS | 레거시 호스트 canonical 경로 | https://abacusbox.com/calculators/net-salary 는 www 주소로 이동해 최종 HTTP 200 |
| MANUAL | 신규 RSS 피드 | /feed.xml 은 이번 배포에 포함 예정이며 배포 후 HTTP 200 확인 필요 |

## AI 에이전트 다음 작업 후보

1. 레거시 도메인이 301 → https://www.abacusbox.com/으로 이전되는지 확인하고, DNS가 끊긴 경우 DNS 레코드를 복구합니다.
2. Search Console 읽기 전용 스냅샷으로 색인 제외 URL과 검색 CTR을 계속 비교합니다.
3. GA4 랜딩·계산 완료 이벤트와 B2B 후속 이벤트를 다음 측정 주기에서 비교합니다.
4. AdSense OAuth Secret 등록 후에만 페이지 RPM·예상 수입을 수집합니다.
5. 계산 공식·법률 기준·광고 설정은 자동 배포 금지 목록으로 유지합니다.
6. typecheck·lint·build와 계산 회귀 테스트를 통과한 변경만 Preview 배포합니다.

## 안전 정책

- 이 보고서는 코드를 수정하거나 외부 계정 설정을 변경하지 않습니다.
- 외부 검색·수익 수치가 없으면 추정값을 생성하지 않습니다.
- 운영 배포는 사람이 승인한 변경 또는 명시적인 배포 작업만 허용합니다.
