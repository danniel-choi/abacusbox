# Search Console 재검사 대기 큐

- 기준 스냅샷: `.ai-reports/google-data-2026-12-29.json` (2026-12-29 12:06 UTC 수집, 기간 2026-12-01~28)
- sitemap: `https://www.abacusbox.com/sitemap.xml`, 2026-12-29 11:28 UTC 제출·다운로드, 오류 0·경고 0
- 주의: URL 검사 결과는 Google의 해당 시점 관측값이다. 재검사·sitemap 제출은 색인 생성을 보장하지 않는다.
- 외부 작업: 현재 Google API 연결은 읽기 전용이다. URL 색인 요청은 Search Console UI에서 별도로 수행해야 한다.

## URL별 검사 및 조치

| 우선순위 | URL | 2026-12-29 Search Console 상태 | 현재 기술 확인 | 다음 조치 |
| --- | --- | --- | --- | --- |
| P1 | https://www.abacusbox.com/calculators/lineage-classic-lucky-character | 크롤링됨 - 현재 색인이 생성되지 않음 | fetch 성공·canonical 일치. GA4 상위 랜딩이며 백분위 오해 문구와 공식 출처를 수정해 배포 | 다음 검사에서 새 본문 반영 및 색인 상태 확인 |
| P1 | https://www.abacusbox.com/calculators/minimum-wage | 크롤링됨 - 현재 색인이 생성되지 않음 | fetch 성공·canonical 일치 | 고유 계산 예시·최신 기준 출처와 관련 링크 재검토 |
| P1 | https://www.abacusbox.com/calculators/severance | 중복 페이지, Google에서 사용자와 다른 표준을 선택함 | apex 요청 HTTP 301 → www, www 페이지 200, HTML canonical www | 내부 링크·sitemap·redirect 신호 유지 후 Google 재검사 |
| P1 | https://www.abacusbox.com/calculators/net-salary | 중복 페이지, Google에서 사용자와 다른 표준을 선택함 | apex 요청 HTTP 301 → www, HTML canonical www | 내부 링크·sitemap·redirect 신호 유지 후 Google 재검사 |
| P1 | https://www.abacusbox.com/calculators/loan-dsr | 중복 페이지, Google에서 사용자와 다른 표준을 선택함 | 이전 공개 검사에서 apex 요청 301, live canonical www | 내부 링크·sitemap·redirect 신호 유지 후 Google 재검사 |
| P2 | https://www.abacusbox.com/calculators/bmi | 크롤링됨 - 현재 색인이 생성되지 않음 | fetch 성공·canonical 일치 | 고유 계산 예시·공식 근거·관련 링크 재검토 |
| P2 | https://www.abacusbox.com/calculators/retirement-income-tax | 크롤링됨 - 현재 색인이 생성되지 않음 | fetch 성공, Google canonical 미확정 | 입력 가정·공식 기준을 확인하고 다음 검사 |
| P2 | https://www.abacusbox.com/calculators/silver-price-calculator | 크롤링됨 - 현재 색인이 생성되지 않음 | fetch 성공·canonical 일치 | 시세 데이터의 기준일·출처 표시와 페이지 가치 재검토 |
| P2 | https://www.abacusbox.com/calculators/loan-interest | 적절한 표준 태그가 포함된 대체 페이지 | Google apex canonical, user canonical www | apex 301·canonical·내부 링크 정합성 유지 후 재검사 |
| P2 | https://www.abacusbox.com/calculators/earned-income-tax | 적절한 표준 태그가 포함된 대체 페이지 | 검사 데이터의 user canonical은 apex였지만 2026-12-29 live HTML은 www canonical | Google이 현재 www canonical을 다시 읽었는지 다음 검사 |
| P2 | https://www.abacusbox.com/calculators/mbti-compatibility | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 포함, 계산기 디렉터리 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P2 | https://www.abacusbox.com/calculators/revenue-goal-planner | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 포함, 계산기 디렉터리·홈 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P2 | https://www.abacusbox.com/blog/loan-prepayment-before-refinance | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 및 대출 허브 연결 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P3 | https://www.abacusbox.com/calculators/money-value-calculator | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 및 계산기 디렉터리 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P3 | https://www.abacusbox.com/calculators/blox-fruits-calculator | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 및 계산기 디렉터리 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P3 | https://www.abacusbox.com/calculators/daily-intake | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 및 계산기 디렉터리 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P3 | https://www.abacusbox.com/calculators/absolute-magnitude-calculator | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 및 계산기 디렉터리 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P4 | https://www.abacusbox.com/resources/business-template | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 포함, 사업 도구 허브 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |
| P4 | https://www.abacusbox.com/business/widget-demo | Google에는 아직 알려지지 않은 URL | HTTP 200, sitemap 포함, 사업 도구 허브 링크 | 다음 표본에서 발견·크롤링 상태 재확인 |

## 해석 및 운영 순서

1. 2026-12-29 표본에서는 robots 차단이나 fetch 실패가 확인되지 않았다. 미발견 9개 URL도 전부 sitemap에 포함됐고 공개 응답은 200이었다.
2. apex canonical 불일치 3개는 운영 301과 www canonical이 이미 적용되어 있다. 이 신호를 뒤집는 코드 변경은 피하고 Google 재수집 후 검사한다.
3. 미발견 URL은 이번 날 sitemap 제출 직후에도 아직 Google에 알려지지 않은 상태였다. 제출 후 처리 시간을 두고 재검사한다.
4. 크롤링 후 미색인 페이지는 계산기 수를 더 늘리지 않고 페이지 고유 가치·공식 근거·검색 의도 충족 여부를 먼저 다룬다.
5. 수동 URL 색인 요청은 Search Console UI 권한으로만 처리하고, 요청 여부와 실제 색인 결과를 분리해 기록한다.
