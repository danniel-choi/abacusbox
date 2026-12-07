# 월 500만 원 수익화 운영 스코어카드

작성일: 2026-11-30
목표: 광고·디지털 상품·B2B 수익을 합산한 월 매출 5,000,000원

이 문서는 목표를 보장하는 예측표가 아니라, 실제 데이터가 들어올 때 다음 작업을 선택하기 위한 운영 기준이다. 방문자 수, 광고 RPM, 전환율, 상품 가격은 실제 보고서에 기록되기 전까지 비워 둔다.

## 1. 월 매출 산식

`월 합계 = AdSense 실제 수익 + 디지털 상품 순매출 + B2B 계약·유지보수 순매출 + 제휴·후원 수익`

광고만으로 목표를 검토할 때는 다음 산식을 사용한다.

`필요 페이지뷰 = 목표 광고 수익 ÷ 실제 페이지 RPM × 1,000`

상품과 B2B는 결제 수수료, 환불, 세금, 외주·지원 비용을 뺀 순매출로 기록한다. 실제 단가가 없는 상태에서 필요한 판매량이나 계약 건수를 확정하지 않는다. `/calculators/revenue-goal-planner`의 기본값은 사례 입력값이다.

## 2. 매주 확인할 표

| 영역 | 확인할 실제 지표 | 다음 행동을 결정하는 기준 |
| --- | --- | --- |
| 검색 | 노출, 클릭, CTR, 평균 순위, 페이지별 유입 | 노출이 생긴 URL부터 제목·설명·내부 링크를 개선 |
| 계산기 | `calculator_view`, `calculator_start`, `calculator_result_view`, `calculator_complete` | 시작은 있으나 결과 확인이 낮으면 결과 이동 버튼과 입력 흐름 개선 |
| 광고 | 광고 노출수, 페이지 RPM, 슬롯별 가시성, CLS | 정책을 지키면서 가시성과 레이아웃 이동을 점검 |
| 무료 상품 | `template_download`, `template_preview_start` | 다운로드가 생기면 맞춤 항목 수요와 후속 문의를 비교 |
| B2B | `business_lead_submit`, 문의 유형, 데모 클릭 | 문의가 생긴 유형부터 요구사항·범위·견적을 검증 |
| 매출 | 결제액, 환불액, 수수료, 순매출 | 순매출 기준으로 다음 달 목표 배분을 재계산 |

데이터가 없는 지표는 0으로 간주하지 않고 `미확인`으로 기록한다. 이벤트가 없다는 사실만으로 사용자가 없거나 상품 수요가 없다고 결론내리지 않는다.

## 3. 30일 실행 순서

### 1주차: 측정 정상 여부

- GA4에서 공개 페이지의 이벤트가 수집되는지 확인한다.
- 관리자 페이지가 공개 성과 데이터에 섞이지 않는지 확인한다.
- Search Console 사이트맵 상태와 핵심 URL 검사 결과를 기록한다.
- AdSense 보고서에서 계정·페이지 RPM을 확인한다. 계정 목록이 비어 있으면 수익을 추정하지 않는다.

### 2주차: 검색 유입과 계산 완료

- 실제 노출이 발생한 계산기 3~5개를 선정한다.
- 각 페이지의 공식, 기준일, 입력 조건, 예시, 한계, 관련 계산기를 점검한다.
- 조회 대비 계산 시작·완료 흐름을 비교한다.
- 색인되지 않은 URL은 사이트맵·내부 링크·canonical·robots 설정을 먼저 확인한 뒤 Search Console에서 재검사한다.

### 3주차: 무료 상품 수요 검증

- 사업자 마진 템플릿 다운로드 수와 미리보기 시작 수를 비교한다.
- 다운로드 후 맞춤 템플릿 문의까지 이어지는지 확인한다.
- 문의가 반복되는 항목만 유료 상품 후보로 만든다.
- 결제·환불·세금·개인정보 처리 주체가 정해지기 전에는 자동 결제를 열지 않는다.

### 4주차: B2B 제안 검증

- 위젯 데모 클릭과 실제 문의를 분리해 기록한다.
- 문의별로 필요한 계산 공식, 입력값, 임베드 방식, 유지보수 범위를 정리한다.
- 동일 요구가 반복될 때만 표준 패키지와 가격 실험을 설계한다.
- 첫 계약 전에는 API 키, 사용량 제한, 장애 안내, 입력값 보관 정책을 확정한다.

## 4. 목표 배분을 바꾸는 규칙

- 광고 수익과 실제 RPM이 확인되기 전에는 광고 목표 비중을 확정하지 않는다.
- 상품 다운로드는 판매가 아니므로 상품 매출로 집계하지 않는다.
- 문의는 계약이 아니므로 B2B 매출로 집계하지 않는다.
- 7일 이상 실제 데이터가 쌓인 뒤에만 유입·사용·전환 중 가장 큰 병목을 다음 개발 우선순위로 정한다.
- 목표 달성 여부는 총매출이 아니라 환불·수수료·세금을 반영한 순매출로 다시 확인한다.

## 5. 현재 확인된 출발점

2026-11-29 Google 읽기 전용 스냅샷 기준 최근 28일 Search Console은 클릭 4회, 노출 29회였다. GA4는 세션 118, 활성 사용자 105, 페이지 조회 874으로 확인됐다. 이벤트는 `ad_slot_view` 257, `calculator_start` 118, `calculator_view` 67, `calculator_complete` 37, `calculator_result_view` 3이었다. 페이지별로 리니지 클래식 축캐 계산기 세션 56·시작 54·완료 32, MBTI 궁합 계산기 시작 7이 확인됐다. `share_click`은 수집 쿼리에 포함됐지만 이번 스냅샷에서는 발생하지 않았다. 무료 템플릿·B2B 전환 이벤트는 아직 관측되지 않았고, AdSense 계정 목록 0개와 지정 계정 조회 HTTP 404로 RPM·수익을 산정하지 않았다.

읽기 전용 Google 데이터 수집과 KPI 리포트 생성은 GitHub Actions에서 성공했으며, 스냅샷과 리포트 아티팩트를 30일 보관한다. Search Console 사이트맵 제출 쓰기 요청은 HTTP 403으로 남아 있으므로 제출 성공이나 색인 요청 성공으로 기록하지 않는다.

따라서 현재 단계의 목표는 500만 원을 달성했다고 주장하는 것이 아니라, 실제 매출로 이어지는 유입·계산 완료·다운로드·문의·계약의 연결을 측정 가능한 상태로 만드는 것이다.

## 6. 운영 기록 양식

매주 다음 항목만 실제 값으로 채운다.

```text
기간:
Search Console 클릭 / 노출 / CTR / 평균순위:
GA4 세션 / 활성 사용자 / 페이지 조회:
calculator_view / start / result_view / complete:
template_download / business_lead_submit:
AdSense 페이지 RPM / 실제 수익:
상품 순매출:
B2B 순매출:
가장 큰 병목:
다음 주에 바꿀 파일·페이지:
```

## 7. 2026-11-30 자동 점검 기록

최근 28일 Google 읽기 전용 스냅샷에서 Search Console은 클릭 4회·노출 28회, GA4는 세션 129·활성 사용자 113·페이지 조회 959으로 확인됐다. 이벤트는 `ad_slot_view` 257회, `calculator_start` 126회, `calculator_view` 75회, `calculator_complete` 41회, `calculator_result_view` 5회였다. 가장 큰 랜딩 페이지는 `/calculators/lineage-classic-lucky-character`로 세션 63·페이지 조회 561이었다.

URL 검사 결과:

- 리니지 클래식 축캐 계산기: 크롤링은 성공했고 robots·색인은 허용되지만 현재 색인이 생성되지 않음. Google canonical과 사용자 canonical은 일치한다.
- MBTI 궁합 계산기: Google에 아직 알려지지 않은 URL로 확인됨.

따라서 자동 스냅샷의 URL 검사 대상에 위 두 핵심 유입 URL을 추가했다. 이는 색인 생성 요청 성공을 의미하지 않으며, Search Console에서 별도 재검사·색인 요청이 필요한 상태다. AdSense 계정 목록은 0개이고 지정 계정 조회도 HTTP 404이므로 광고 수익·RPM은 여전히 미확인이다.

같은 날짜의 후속 재측정(2026-11-02~2026-11-29)에서는 Search Console 클릭 4회·노출 28회, GA4 세션 129·활성 사용자 114·페이지 조회 959으로 확인됐다. 이벤트 수는 `calculator_start` 126, `calculator_view` 75, `calculator_complete` 41, `calculator_result_view` 5였다. 배포 직후 수집분이 모두 반영된 값으로 해석하지 않으며, 다음 측정 주기에서 결과 확인 추적 개선의 영향을 다시 비교한다.

2026-11-30 자동 측정 결과(최근 28일)는 Search Console 클릭 4회·노출 28회, GA4 세션 143·활성 사용자 127·페이지 조회 1,054였다. 이벤트 수는 `calculator_start` 136, `calculator_view` 88, `calculator_complete` 51, `calculator_result_view` 11이었다. 리니지 클래식 축캐 계산기가 세션 72·결과 보기 9회로 가장 큰 사용 페이지였다. 이 결과 보기 증가는 추적 조건 수정 이후의 관측값이며 매출이나 사용자 단위 전환율을 의미하지 않는다. AdSense는 OAuth Secret 미설정으로 수익·RPM 미확인이다.

2026-12-01 운영 개선 기록: 리니지 클래식 축캐 계산기의 후속 계산기 이동을 `calculator_next_action_click`, 결과 하단 관련 계산기 이동을 `related_calculator_click`로 측정하도록 추가했다. 다음 자동 측정에서 이벤트 발생 여부와 이동 대상별 분포를 확인하되, 이벤트 건수를 사용자 전환이나 매출로 해석하지 않는다.

2026-12-01 측정 기록: 최근 28일 Search Console은 클릭 4회·노출 28회, GA4는 세션 145·활성 사용자 129·페이지 조회 1,065였다. 리니지 클래식 축캐 계산기 세션은 74였고, `calculator_start` 137·`calculator_view` 90·`calculator_complete` 51·`calculator_result_view` 11이 확인됐다. `calculator_next_action_click`과 `related_calculator_click`은 아직 관측되지 않았다. 사이트맵은 마지막 다운로드가 2026-11-22이고 오류 0·경고 0이므로 형식 오류보다 색인 선택·발견 신호를 우선 점검한다. AdSense는 OAuth Secret 미설정으로 수익·RPM 미확인이다.

2026-12-02 자동 측정 기록: GA4 세션 155·활성 사용자 137·페이지 조회 1,126, Search Console 클릭 4회·노출 28회였다. `calculator_start` 143·`calculator_view` 100·`calculator_complete` 53·`calculator_result_view` 14였으며 새 후속 이동 이벤트는 아직 미확인이다. URL 검사에서 홈페이지만 색인되고 핵심 계산기 일부는 크롤링 후 미색인 또는 미발견 상태였다. 코드 점검상 sitemap 오류 0·robots 허용·www canonical을 유지하고 있으므로, 색인 요청 성공으로 기록하지 않고 Search Console 수동 재검사 대상으로 유지한다.

2026-12-02 후속 자동 측정 기록: 리니지 클래식 축캐 계산기 세션 80·시작 76·완료 46·결과 보기 12가 확인됐다. 홈페이지 사업자 허브 클릭 이벤트 `business_hub_click`은 아직 발생하지 않았고, 템플릿·B2B 이벤트도 미확인이다. 이벤트가 추가된 시점과 측정 기간이 겹치는 시간이 짧으므로 다음 주기까지 관찰한다. AdSense는 OAuth Secret 미설정으로 수익·RPM 미확인이다.

2026-12-02 배포 후 재측정 기록: 최근 28일 Search Console은 클릭 4회·노출 28회, GA4는 세션 155·활성 사용자 137·페이지 조회 1,126이었다. `calculator_start` 143·`calculator_view` 100·`calculator_complete` 53·`calculator_result_view` 14가 확인됐다. B2B 출처 추적 코드가 운영 배포된 뒤 첫 측정이지만 `business_hub_click`, `business_lead_submit`, 템플릿·위젯 이벤트는 아직 미확인이다. 따라서 B2B 수요나 문의 전환이 없다고 단정하지 않고, 다음 측정 주기에서 `lead_source`별 이벤트가 나타나는지 확인한다. URL 검사에서는 홈페이지 1개만 색인 판정이며, 일부 핵심 계산기는 크롤링 후 미색인 또는 미발견 상태였다. AdSense OAuth Secret 미설정으로 예상 수입·페이지 RPM은 계속 미확인이다.

2026-12-02 최신 읽기 전용 스냅샷 재확인: 동일한 최근 28일 범위에서 Search Console 클릭 4회·노출 28회, GA4 세션 155·활성 사용자 137·페이지 조회 1,126으로 유지됐다. AdSense는 OAuth refresh token 미설정으로 예상 수입·페이지 RPM을 확인할 수 없었다. URL 검사에서는 최저임금·BMI·리니지 축캐 계산기가 `크롤링됨 - 현재 색인이 생성되지 않음`, MBTI·사업자 템플릿·위젯 데모·수익 목표 플래너가 `Google에 아직 알려지지 않음`으로 확인됐다. 퇴직금·실수령액·대출 DSR은 운영 canonical이 www인데 Google이 과거 apex URL을 표준으로 선택한 상태다. 운영 도메인은 apex에서 www로 301 리디렉션되고 www 응답은 200이므로 canonical·sitemap·robots를 다시 흔들지 않고, Search Console 수동 재검사와 내부 발견 링크 강화를 우선한다.

2026-12-02 검색 제목 개선 가설: 홈페이지 기본 title·description을 긴 “계산기 디렉토리” 표현에서 실제 제공 기능을 직접 설명하는 “무료 계산기·웹툴·생활 계산 도구” 중심으로 바꿨다. 이는 검색 클릭률 개선을 보장하는 변경이 아니며, 다음 Search Console 기간의 브랜드 노출·클릭·CTR을 이전 수치와 비교한다.

2026-12-03 최신 자동 측정 확인: GA4 세션 174·활성 사용자 154·페이지 조회 1,204로 집계됐고, 리니지 클래식 축캐 계산기가 세션 91·페이지 조회 748로 가장 큰 랜딩이었다. `calculator_start` 154·`calculator_complete` 58·`calculator_result_view` 19, `ad_slot_view` 285가 확인됐다. Search Console은 클릭 4회·노출 28회로 유지됐으며, 조회 범위가 2026-11-04~12-01이어서 12월 2일 이후 배포한 `share_prompt_click`과 B2B·웹툴 이벤트는 아직 미확인이다. AdSense OAuth 미설정으로 수익·RPM은 계속 미확인이고, 핵심 URL 색인 판정도 이전과 동일하다.

2026-12-03 측정 파이프라인 보완: Search Console의 명시적 `startDate/endDate`와 GA4의 상대 날짜(`28daysAgo/yesterday`)가 서로 다른 기준시각을 사용할 수 있어, GA4 랜딩·이벤트 조회도 스냅샷의 동일한 날짜 범위를 사용하도록 수정했다. 이 변경은 데이터 수집량을 늘리거나 과거 이벤트를 복구하는 기능이 아니며, 다음 실행부터 기간 비교와 신규 이벤트 확인을 일관되게 만든다.

2026-12-03 측정 안정성 보완 후 재실행: Google API 요청에 30초 타임아웃을 적용한 새 실행이 2분 33초 만에 완료됐다. 최근 28일 범위는 2026-11-04~12-01이며 GA4 세션 155·활성 사용자 137·페이지 조회 1,126, Search Console 클릭 4회·노출 28회였다. `business_lead_submit`, 위젯·템플릿·공유 이벤트는 해당 기간에서 아직 확인되지 않았고, AdSense는 OAuth 사용자 인증 미설정으로 수익·RPM을 확인할 수 없다.

2026-12-03 사이트맵 재제출 재확인: 정식 `https://www.abacusbox.com/sitemap.xml` 제출 요청을 서비스 계정으로 다시 실행했지만 Search Console API가 HTTP 403을 반환했다. 읽기 권한과 사이트맵 조회 상태가 정상이어도 제출·색인 생성 요청은 별도 쓰기 권한이 필요하므로, 성공으로 기록하지 않는다.

2026-12-03 B2B 문의 처리 동선 보완: 관리자 자동화 화면의 사업 문의 집계 옆에 관리자 전용 원문 확인 바로가기를 연결했다. 집계 화면은 유형·출처·건수만 표시하고, 문의 본문은 `/admin/moderation`에서 인증된 관리자만 확인한다. 실제 문의가 접수됐다고 추정하지 않으며, 다음 운영 점검에서 CTA·문의 제출 이벤트와 처리 상태를 별도로 확인한다.

2026-12-03 최신 읽기 전용 스냅샷(2026-11-05~12-02): Search Console 클릭 4회·노출 28회, 사이트맵은 마지막 제출·다운로드가 2026-12-03 03:05 UTC이고 오류 0·경고 0이었다. URL 검사 결과는 13개 중 홈페이지 1개 색인, 12개 추가 확인 필요였다. 일부 URL은 Google이 apex canonical을 선택했고, 일부는 크롤링 후 미색인 또는 미발견으로 남아 있다. GA4는 이번 실행의 API 타임아웃으로 지표를 기록하지 않았고, AdSense는 OAuth 미설정으로 수익·RPM을 기록하지 않았다. 다음 조치는 사이트맵 형식 변경이 아니라 legacy 도메인 301 연결, apex/www canonical 재검사, 핵심 URL 내부 링크와 Search Console 수동 재검사다.

2026-12-03 GA4 측정 안정화 후 재실행: 상위 랜딩·이벤트 경로 조회 행을 제한한 스크립트가 `GA4 PASS`로 완료됐다. 최근 28일 GA4는 세션 178·활성 사용자 158·페이지 조회 1,219, Search Console은 클릭 4회·노출 28회였다. 리니지 클래식 축캐 계산기가 세션 96·페이지 조회 769로 가장 컸고, `calculator_start` 156·`calculator_complete` 61·`calculator_result_view` 21이었다. B2B·템플릿·공유 이벤트는 미확인이고, AdSense OAuth 미설정으로 수익·RPM은 미확인이다. 이벤트 수의 단순 비율은 사용자 단위 전환율로 해석하지 않는다.

2026-12-03 유입 1위 CTA 위치 개선: 리니지 클래식 축캐 계산기와 사업자 계산기의 위젯 도입 CTA를 계산기 결과 직후로 이동했다. 광고 클릭을 유도하는 배치는 추가하지 않았으며, 다음 측정에서 `business_widget_cta_click`과 위젯 데모 시작·문의 제출 이벤트를 순서별로 확인한다.

2026-12-03 B2B 문의 품질 보완: 문의 유형별로 적용 위치·필요 항목·기준일·일정 안내를 폼에 표시한다. 안내 노출은 문의 수요나 전환을 의미하지 않으며, 다음 측정에서 `business_lead_submit`과 관리자 처리 상태를 별도로 확인한다.

2026-12-03 B2B 상담 상태 관리: 관리자 문의 전용 화면에서 사업 문의의 `lead_status`를 신규·검토 중·계약·진행·종료로 변경할 수 있도록 추가했다. 상태 변경은 관리자 세션과 사업 문의 topic을 모두 확인하며, 상태 변경 자체를 매출로 해석하지 않는다.

2026-12-03 14:15 KST 최신 읽기 전용 스냅샷(2026-11-05~12-02): Search Console 클릭 4회·노출 28회, GA4 세션 178·활성 사용자 158·페이지 조회 1,219로 확인됐다. 이벤트는 `ad_slot_view` 290·`calculator_start` 156·`calculator_view` 123·`calculator_complete` 61·`calculator_result_view` 21이었다. 리니지 클래식 축캐 계산기가 세션 96·페이지 조회 769로 가장 큰 랜딩이었다. B2B·템플릿·공유 이벤트는 해당 기간에 미확인이고, AdSense OAuth 사용자 인증이 없어 예상 수입·페이지 RPM은 미확인이다. 사이트맵은 오류 0·경고 0이며 URL 검사 13개 중 홈페이지 1개만 색인 판정, 12개는 추가 확인 필요로 남아 있다. 이 수치는 매출이나 사용자 단위 전환율을 의미하지 않는다.

2026-12-04 09:08 KST 최신 읽기 전용 스냅샷(2026-11-06~12-03): Search Console 클릭 4회·노출 32회, GA4 세션 205·활성 사용자 181·페이지 조회 1,401로 확인됐다. 이벤트는 `ad_slot_view` 301·`calculator_start` 174·`calculator_view` 152·`calculator_complete` 76·`calculator_result_view` 33·`share_prompt_click` 1이었다. 리니지 클래식 축캐 계산기가 세션 114·페이지 조회 932로 가장 큰 랜딩이었다. B2B·템플릿 이벤트는 미확인이고, AdSense OAuth 사용자 인증이 없어 예상 수입·페이지 RPM은 미확인이다. URL 검사 결과는 홈페이지 1개 색인, 12개 추가 확인 필요로 유지됐다. 전일 대비 유입 증가를 매출 증가나 사용자 단위 전환율로 해석하지 않는다.

2026-12-05 10:40 KST 최신 읽기 전용 스냅샷(2026-11-07~12-04): Search Console 클릭 4회·노출 33회, GA4 세션 228·활성 사용자 198·페이지 조회 1,498로 확인됐다. 이벤트는 `ad_slot_view` 303·`calculator_start` 185·`calculator_view` 170·`calculator_complete` 83·`calculator_result_view` 40·`share_prompt_click` 1이었다. 리니지 클래식 축캐 계산기가 세션 129·페이지 조회 1,004로 가장 큰 랜딩이었다. B2B·템플릿 이벤트는 미확인이고, AdSense OAuth 사용자 인증이 없어 예상 수입·페이지 RPM은 미확인이다. URL 검사 결과는 홈페이지 1개 색인, 12개 추가 확인 필요로 유지됐다. 증가한 유입을 매출 증가나 사용자 단위 전환율로 해석하지 않는다.

2026-12-05 11:12 KST 인증 형식 점검: `GOOGLE_SERVICE_ACCOUNT_JSON`, `SEARCH_CONSOLE_SITE_URL`, `GA4_PROPERTY_ID`, `ADSENSE_ACCOUNT_ID`는 형식이 확인됐다. `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `GOOGLE_ADSENSE_REFRESH_TOKEN`은 미등록 상태이므로 AdSense Management API의 예상 수입·페이지 RPM을 수집하지 않는다. 인증값 원문은 저장하거나 보고서에 출력하지 않는다.

2026-12-05 13:39 KST 최신 읽기 전용 스냅샷(2026-11-07~12-04): Search Console 클릭 4회·노출 33회, GA4 세션 227·활성 사용자 198·페이지 조회 1,498로 확인됐다. 이벤트는 `ad_slot_view` 303·`calculator_start` 185·`calculator_view` 170·`calculator_complete` 83·`calculator_result_view` 40·`share_prompt_click` 1이었다. 리니지 클래식 축캐 계산기가 세션 129·페이지 조회 1,018로 가장 큰 랜딩이었다. URL 검사 13개 중 홈페이지 1개만 색인 판정이며, 12개는 크롤링 후 미색인·중복 canonical·미발견 상태로 추가 확인이 필요하다. AdSense 계정 응답은 0개이고 OAuth Secret 3개가 미등록이므로 예상 수입·페이지 RPM은 미확인이다. 이 수치는 매출이나 사용자 단위 전환율을 의미하지 않는다.

2026-12-05 13:55 KST 사이트맵 쓰기 권한 재확인: `https://www.abacusbox.com/sitemap.xml` 제출 요청은 HTTP 403과 `User does not have sufficient permission for site 'https://www.abacusbox.com/'` 응답으로 실패했다. 읽기 전용 Search Console 조회와 사이트맵 상태 확인은 가능하지만, 현재 서비스 계정에는 제출 쓰기 권한이 없다. 따라서 사이트맵 제출·색인 생성 요청 성공으로 기록하지 않으며, Search Console 속성에 서비스 계정을 소유자 또는 전체 권한으로 추가한 뒤 재시도한다.

2026-12-07 18:15 KST 최신 읽기 전용 스냅샷(2026-11-09~12-06): Search Console 클릭 2회·노출 24회, GA4 세션 278·활성 사용자 244·페이지 조회 1,691로 확인됐다. 이벤트는 `ad_slot_view` 317·`calculator_view` 220·`calculator_start` 210·`calculator_complete` 96·`calculator_result_view` 52·`calculator_next_action_click` 1·`share_prompt_click` 1이었다. 리니지 클래식 축캐 계산기가 세션 167·페이지 조회 1,174로 가장 큰 랜딩이었다. Search Console sitemap 상태는 마지막 제출·다운로드 기록이 있고 오류 0·경고 0이었다. URL 검사 13개 중 홈페이지 1개만 색인 판정이며, 12개는 크롤링 후 미색인·apex canonical 선택·미발견 상태로 남아 있다. AdSense OAuth가 미설정되어 예상 수입·페이지 RPM은 확인하지 않았다. 이 수치는 매출이나 사용자 단위 전환율을 의미하지 않는다.

