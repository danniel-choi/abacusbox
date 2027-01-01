# SEO 감사

## 확인된 구현

- `SITE_URL`은 `https://www.abacusbox.com`으로 고정되어 있다.
- layout에 title template, description, canonical, Open Graph, robots, WebSite JSON-LD가 있다.
- 계산기 상세 페이지에 WebApplication·FAQPage·BreadcrumbList 구조화 데이터 소스가 있다.
- sitemap은 계산기 registry·블로그·허브·웹툴 URL을 생성한다.
- robots는 sitemap 경로를 지정하고 전체 공개 경로를 허용한다.
- 구도메인 301은 운영 외부 감사에서 PASS다.

## 외부 관측

- 2026-12-29 Search Console 스냅샷(2026-12-01~12-28): 클릭 3, 노출 29. 페이지 기준 응답은 홈페이지 1개.
- 2026-12-29 sitemap 리포트: 12월 29일 11:28 UTC 제출·다운로드, 오류 0·경고 0. 배포 workflow의 sitemap 제출도 성공했다.
- URL 검사 표본 20개: 색인 1, 크롤링 후 미색인 5, Google 선택 canonical 불일치 3, Google 미발견 9, 적절한 canonical 대체 2.
- 퇴직금·실수령액·DSR은 Search Console이 Google canonical을 apex로 기록했지만 user canonical은 www로 기록했다. 2026-12-29 재검사에서 apex 응답은 www로 HTTP 301이며 세 페이지의 live HTML canonical도 www다. 근로소득세 페이지도 API 검사 데이터의 user canonical은 apex였지만 live HTML은 www canonical이다. 현시점 코드·운영 신호는 정합하므로 방향을 바꾸지 않고 Google의 다음 크롤링 후 재검사한다.
- Search Console 미발견 표본 9개는 모두 현재 sitemap에 포함되어 있고 공개 응답이 HTTP 200이다. sitemap은 검사 당일 Google에 제출·다운로드됐다. 미발견은 robots 차단이나 HTTP 오류로 설명되지 않으며, sitemap 제출 직후의 Google 탐색 지연 가능성을 남긴다.
- GA4(2026-12-01~12-28): 세션 657, 활성 사용자 570, 페이지 조회 3,371. 리니지 클래식 축캐 계산기가 랜딩 세션 349, 계산 시작 이벤트 242, 완료 이벤트 187로 가장 큰 유입·사용 페이지였다. 이벤트 카운트는 사용자 전환율이 아니다.
- GA4 출처/매체: `naver / organic` 299세션, `m.search.naver.com / referral` 244세션, `bing / organic` 36세션, `google / organic` 24세션. Naver 문자열을 포함한 두 source/medium은 543세션(약 83%)이다. 모바일 Naver 검색 referrer 세부 분류는 Search Advisor와 대조해야 한다.
- GSC 클릭 3과 GA4 Google organic 세션 24는 지표 정의와 수집 경로가 다르므로, 차이를 검색 실적으로 합산하지 않고 측정 검증 대상으로 기록한다. `m.blog.naver.com / referral`은 1세션.
- Google API 읽기 전용 연결에서 Search Console `siteOwner`, GA4 조회를 확인했다. AdSense OAuth 사용자 인증이 없어 수익·RPM 데이터는 미확인이다.

원본 집계: `.ai-reports/google-data-2026-12-29.json`. 검색어 단위 데이터와 개인 식별 데이터는 수집하지 않았다.

## 2026-12-30 최신 집계

읽기 전용 Google API 수집 결과 `.ai-reports/google-data-2026-12-30.json` 기준 기간은 2026-12-02~12-29다.

- Search Console은 클릭 3·노출 29를 반환했고, 페이지 집계 행은 홈페이지 1개다. 12월 30일 sitemap 제출·다운로드가 기록됐고 오류·경고는 0이다.
- URL 검사 20개 표본 결과는 12월 29일 표본과 같았다. 홈페이지 1개 색인, 5개 크롤링 후 미색인, 3개 canonical 불일치, 9개 미발견, 2개 대체 페이지다. 홈페이지 외 URL의 색인 개선이 확인되지 않았다.
- GA4는 세션 667, 활성 사용자 581, 조회 3,431을 기록했다. 리니지 클래식 계산기는 랜딩 356세션이며, 돈의 가치 계산기 21세션·근로소득세 계산기 14세션이 뒤를 이었다.
- 계산 시작 335회·완료 242회는 이벤트 건수이며 고유 사용자 퍼널이나 전환율로 해석하지 않는다. `/saju`는 해당 기간에 광고 슬롯 이벤트 9건이 있고, 운세 CTA 관련 클릭 이벤트는 기록되지 않았다. 이 기간은 후킹 카드 배포 전날까지이므로 배포 후 효과 비교 기준으로만 사용한다.
- Search Console과 GA4 조회 권한은 통과했고, AdSense는 OAuth refresh token이 없어 여전히 미확인이다.

2026-12-31 URL 검사 표본을 23개로 늘려 `/saju`, `/calculators/new-year-fortune`, `/calculators/tojeong-bigyeol`을 포함했다. 전체 표본 판정은 색인 1, 크롤링 후 미색인 6, Google 선택 canonical 불일치 3, 미발견 11, 적절한 canonical 대체 2다. `/saju`는 Google이 크롤링했지만 현재 미색인으로 판정했고, robots 허용·fetch 성공·Google/user canonical 일치를 확인했다. 신년운세와 토정비결 URL은 Google에 아직 알려지지 않은 상태다. 이 결과만으로 미색인의 구체 원인을 단정할 수 없다. sitemap 제출은 성공했지만 실제 발견·색인은 후속 크롤링을 기다려야 한다.

## 2027-01-01 최신 스냅샷

`.ai-reports/google-data-2027-01-01.json`의 집계 기간은 2026-12-04~12-31이다.

- Search Console은 클릭 4·노출 29, 페이지 집계는 홈페이지 1행을 반환했다. 사이트맵은 12월 31일 제출·다운로드됐고 오류·경고는 0이다.
- URL 검사 23개 표본 상태는 색인 1, 크롤링 후 미색인 6, canonical 불일치 3, 미발견 11, 대체 페이지 2로 이전 표본과 같다. `/saju`는 계속 크롤링 후 미색인이고 신년운세·토정비결 개별 URL은 Google 미발견이다.
- GA4는 세션 656, 활성 사용자 574, 조회 3,401을 기록했다. `/saju`에서 `ad_slot_view` 20회가 집계됐지만 `related_calculator_click`은 집계되지 않았다. 이벤트 카운트는 사용자 수나 전환율이 아니며, 새 홈페이지 배너 배포 전 기간을 기준선으로 삼는다.
- AdSense 조회는 OAuth 사용자 인증이 없어 미확인이다.

## 2027-01-01 리니지 클래식 축캐 계산기 정확도 갱신

- 최근 28일 GA4에서 `/calculators/lineage-classic-lucky-character`가 랜딩 세션 337, 활성 사용자 319, 조회 2,284로 가장 큰 사용 페이지였다. 계산 완료 이벤트 243회는 전체 이벤트 건수이며 이 페이지의 세션 전환율로 해석하지 않는다.
- NC 개발실 Q&A는 현재 CON을 기준으로 HP를 다시 산정하는 방식과 과거 성장형 스탯과의 차이를 설명한다. 공식 회상의 촛불 확률 공시에는 직업별 HP·MP 확률표와 현재 스탯 보너스식이 연결되어 있다.
- 계산 로직은 단순 균등 범위와 레벨별 스탯 가산을 제거하고 직업별 공개 HP·MP 확률을 레벨업 횟수만큼 합성한다. CON HP 보너스와 WIS MP 보너스를 현재 스탯 공식으로 계산하며, 각 outcome 분포의 mid-rank와 대응 컷을 산출한다.
- 결과 설명을 이론 분포 위치로 바꾸고 플레이어 순위로 오해하지 않도록 명시했다. `6fba52e` 자동 품질 게이트와 Cloudflare Pages 배포·sitemap 제출이 성공했다. 운영 계산기 URL은 HTTP 200이고 공개 HTML에서 두 공식 확률표 링크, CON/WIS 설명, mid-rank 주의 문구를 확인했다.
- 출처: [NC 회상의 촛불 HP 확률표](https://probability.plaync.com/lineageclassic/view?probCategoryId=6a98feb6e00849180c97fe70), [NC 회상의 촛불 MP 확률표](https://probability.plaync.com/lineageclassic/view?probCategoryId=6a98febc94508937f3143e2c), [NC 개발실 스탯 시스템 Q&A](https://lounge.plaync.com/feed/71927).

같은 날 07:39 UTC에 읽기 전용 스냅샷을 다시 생성했다. 집계 기간은 2026-12-04~12-31로 동일하며, Search Console 4클릭·29노출, GA4 655세션·573 활성 사용자·3,401 조회다. sitemap은 2027-01-01 01:00 UTC에 제출·다운로드됐고 오류·경고는 0이다. URL 검사 상태는 앞 스냅샷과 동일하므로 새 페이지 색인 효과로 해석할 수 없다.

배포된 `/`, `/saju`, `/calculators/new-year-fortune`, `/calculators/tojeong-bigyeol`의 응답은 모두 HTTP 200이고 세 운세 페이지의 공개 canonical은 `https://www.abacusbox.com` 호스트와 경로에 일치한다. 네 URL은 IndexNow에 제출되어 모두 HTTP 200 접수를 받았다. IndexNow 접수는 Google 색인이나 실제 검색 노출을 뜻하지 않는다.

GA4 기준 기간은 시즌 홈페이지 배너 배포 전까지다. `related_calculator_click` 총 4회는 기존 계산기 상세 페이지에서 발생했고 홈 시즌 배너 효과를 나타내지 않는다. 배너 이후 성과는 다음 날짜가 포함되는 스냅샷부터 별도로 비교한다.

## 우선순위

1. 다음 Google 크롤링 뒤 `/saju`의 크롤링 후 미색인 판정과 신년운세·토정비결의 미발견 상태가 변했는지 확인
2. 미발견 11개 중 신규 운세 URL 2개의 sitemap 제출 후 발견 여부를 다음 스냅샷에서 확인
3. 크롤링 후 미색인된 최저임금·BMI·리니지 클래식 페이지의 고유 가치와 공식 근거를 추가 검토
4. Search Console의 페이지별 노출·클릭과 GA4 랜딩·계산 완료를 매주 같은 기간으로 비교
5. 네이버 서치어드바이저 소유 확인·RSS 제출 후 네이버 수집·노출 리포트를 GA4 Naver source/medium과 대조

## 2026-12-29 코드 반영

- RSS `/feed.xml`을 정적 생성하고, 검토된 최신 가이드 3개만 피드에 포함한다.
- 리니지 클래식 축캐 계산기의 결과 `상위 약 N%` 문구를 `기대 범위 내 위치`로 바꾸어 실제 이용자 백분위로 오해하지 않도록 했다.
- 해당 페이지에 등급 경계·모형의 한계를 표시하고 PLAYNC 확률 정보와 개발실의 스탯 안내 링크를 추가했다.
- 실제 최신 확률 모델을 전부 대조하기 전까지 계산 공식을 수정하지 않았다.

## 2026-12-30 네이버 RSS 준비

- Naver Search Advisor의 RSS 제출 문서는 소유 확인 도메인과 일치하는 item URL, 1개 이상 항목, 전체 본문 공개를 요구한다. 공개 가이드: [RSS 및 사이트맵 제출](https://searchadvisor.naver.com/guide/request-feed).
- `/feed.xml`의 각 선택 항목에 전체 본문 문단, 관련 계산기 링크와 참고 자료 링크를 넣었다. 빌드 결과는 3개 항목, 전체 본문 3개, www 도메인 링크, XML 파싱 성공으로 확인했다.
- 운영 계정에서 피드를 실제 제출하고 수집 리포트를 확인하는 단계는 아직 수행하지 못했다. 제출과 검색 노출은 같은 결과가 아니다.

## 2026-12-30 IndexNow 준비

- 네이버 Search Advisor 수집요청 API 문서는 사이트 소유 확인과 별도로 제휴 신청 및 Search Advisor에서 발급된 accessToken을 요구한다. 현재 로컬 환경에는 Naver 관련 token variable이 없어 이 API를 호출하지 않는다.
- 네이버는 IndexNow 참여 검색엔진으로 등록돼 있으며, IndexNow는 별도 key 파일로 host 소유를 증명한 뒤 변경 URL을 알릴 수 있다. 공개 key 파일과 `npm run ai:indexnow-submit -- <URL>` 제출 도구를 구현했다. 스크립트는 canonical 호스트·HTTP 200·key 파일을 확인하고 `AI_ALLOW_EXTERNAL_WRITE=1`이 있을 때만 네이버 endpoint에 요청한다.
- IndexNow HTTP 200/202는 접수 응답이며 색인 완료가 아니다. 의미 있게 변경된 URL만 제출한다. 운영 key 파일을 HTTP 200으로 확인하고 변경된 `/feed.xml` 제출도 HTTP 200으로 접수됐다. Search Advisor의 실제 크롤링·색인 리포트는 계정 UI에서 이어서 확인해야 한다.

