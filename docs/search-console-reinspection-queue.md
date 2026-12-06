# Search Console 재검사 대기 큐

- 기준 스냅샷: google-data-2026-12-06.json
- 생성 시각: 2026-12-06T01:30:42.275Z
- 주의: 이 문서는 URL 검사 우선순위만 정리하며, 색인 요청 성공을 의미하지 않습니다.
- 외부 작업: Search Console 속성의 전체 권한이 있어야 URL 검사·수동 색인 요청을 진행할 수 있습니다.

## 재검사 큐

| 순서 | 우선순위 | URL | 현재 상태 | 다음 확인 |
| --- | --- | --- | --- | --- |
| 1 | P1 | https://www.abacusbox.com/calculators/lineage-classic-lucky-character | 크롤링됨 - 현재 색인이 생성되지 않음 | 본문 독창성·내부 링크를 확인한 뒤 URL 검사 재실행 |
| 2 | P1 | https://www.abacusbox.com/calculators/loan-dsr | 중복 페이지, Google에서 사용자와 다른 표준을 선택함 | canonical·301·내부 링크를 확인한 뒤 URL 검사 재실행 |
| 3 | P2 | https://www.abacusbox.com/calculators/bmi | 크롤링됨 - 현재 색인이 생성되지 않음 | 본문 독창성·내부 링크를 확인한 뒤 URL 검사 재실행 |
| 4 | P2 | https://www.abacusbox.com/calculators/loan-interest | 적절한 표준 태그가 포함된 대체 페이지 | Search Console URL 검사에서 상태와 canonical 재확인 |
| 5 | P2 | https://www.abacusbox.com/calculators/mbti-compatibility | Google에는 아직 알려지지 않은 URL입니다. | sitemap·내부 링크 확인 후 URL 검사 및 수동 색인 요청 |
| 6 | P2 | https://www.abacusbox.com/calculators/minimum-wage | 크롤링됨 - 현재 색인이 생성되지 않음 | 본문 독창성·내부 링크를 확인한 뒤 URL 검사 재실행 |
| 7 | P2 | https://www.abacusbox.com/calculators/net-salary | 중복 페이지, Google에서 사용자와 다른 표준을 선택함 | canonical·301·내부 링크를 확인한 뒤 URL 검사 재실행 |
| 8 | P2 | https://www.abacusbox.com/calculators/revenue-goal-planner | Google에는 아직 알려지지 않은 URL입니다. | sitemap·내부 링크 확인 후 URL 검사 및 수동 색인 요청 |
| 9 | P2 | https://www.abacusbox.com/calculators/severance | 중복 페이지, Google에서 사용자와 다른 표준을 선택함 | canonical·301·내부 링크를 확인한 뒤 URL 검사 재실행 |
| 10 | P3 | https://www.abacusbox.com/blog/loan-prepayment-before-refinance | Google에는 아직 알려지지 않은 URL입니다. | sitemap·내부 링크 확인 후 URL 검사 및 수동 색인 요청 |
| 11 | P4 | https://www.abacusbox.com/business/widget-demo | Google에는 아직 알려지지 않은 URL입니다. | sitemap·내부 링크 확인 후 URL 검사 및 수동 색인 요청 |
| 12 | P4 | https://www.abacusbox.com/resources/business-template | Google에는 아직 알려지지 않은 URL입니다. | sitemap·내부 링크 확인 후 URL 검사 및 수동 색인 요청 |

## 운영 순서

1. P1부터 운영 URL의 HTTP 응답, robots, canonical, 본문 품질을 확인합니다.
2. Search Console URL 검사에서 Google canonical과 사용자 canonical을 비교합니다.
3. 미발견 URL은 sitemap과 내부 링크가 확인된 뒤 수동 색인 요청을 실행합니다.
4. 요청 결과를 성공으로 기록하지 말고 다음 Google 스냅샷에서 실제 색인 여부를 재확인합니다.
5. AdSense 수익·RPM과 색인 상태를 동일한 지표로 해석하지 않습니다.
