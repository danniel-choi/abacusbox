# SEO 감사

## 확인된 구현

- `SITE_URL`은 `https://www.abacusbox.com`으로 고정되어 있다.
- layout에 title template, description, canonical, Open Graph, robots, WebSite JSON-LD가 있다.
- 계산기 상세 페이지에 WebApplication·FAQPage·BreadcrumbList 구조화 데이터 소스가 있다.
- sitemap은 계산기 registry·블로그·허브·웹툴 URL을 생성한다.
- robots는 sitemap 경로를 지정하고 전체 공개 경로를 허용한다.
- 구도메인 301은 운영 외부 감사에서 PASS다.

## 외부 관측

- 최신 Search Console 스냅샷(2026-12-01~12-28): 클릭 3, 노출 29. 페이지 기준 응답은 홈페이지 1개.
- 2026-12-29 sitemap 리포트: 12월 29일 11:28 UTC 제출·다운로드, 오류 0·경고 0. 배포 workflow의 sitemap 제출도 성공했다.
- URL 검사 표본 20개: 색인 1, 크롤링 후 미색인 5, Google 선택 canonical 불일치 3, Google 미발견 9, 적절한 canonical 대체 2.
- 퇴직금·실수령액·DSR은 Search Console이 Google canonical을 apex로 기록했지만 user canonical은 www로 기록했다. 2026-12-29 재검사에서 apex 응답은 www로 HTTP 301이며 세 페이지의 live HTML canonical도 www다. 근로소득세 페이지도 API 검사 데이터의 user canonical은 apex였지만 live HTML은 www canonical이다. 현시점 코드·운영 신호는 정합하므로 방향을 바꾸지 않고 Google의 다음 크롤링 후 재검사한다.
- Search Console 미발견 표본 9개는 모두 현재 sitemap에 포함되어 있고 공개 응답이 HTTP 200이다. sitemap은 검사 당일 Google에 제출·다운로드됐다. 미발견은 robots 차단이나 HTTP 오류로 설명되지 않으며, sitemap 제출 직후의 Google 탐색 지연 가능성을 남긴다.
- GA4(2026-12-01~12-28): 세션 657, 활성 사용자 570, 페이지 조회 3,371. 리니지 클래식 축캐 계산기가 랜딩 세션 349, 계산 시작 이벤트 242, 완료 이벤트 187로 가장 큰 유입·사용 페이지였다. 이벤트 카운트는 사용자 전환율이 아니다.
- GA4 출처/매체: `naver / organic` 299세션, `m.search.naver.com / referral` 244세션, `bing / organic` 36세션, `google / organic` 24세션. Naver 문자열을 포함한 두 source/medium은 543세션(약 83%)이다. 모바일 Naver 검색 referrer 세부 분류는 Search Advisor와 대조해야 한다.
- GSC 클릭 3과 GA4 Google organic 세션 24는 지표 정의와 수집 경로가 다르므로, 차이를 검색 실적으로 합산하지 않고 측정 검증 대상으로 기록한다. `m.blog.naver.com / referral`은 1세션.
- Google API 읽기 전용 연결에서 Search Console `siteOwner`, GA4 조회를 확인했다. AdSense OAuth 사용자 인증이 없어 수익·RPM 데이터는 미확인이다.

원본 집계: `.ai-reports/google-data-2026-12-29.json`. 검색어 단위 데이터와 개인 식별 데이터는 수집하지 않았다.

## 우선순위

1. 배포 후 퇴직금·실수령액·DSR·근로소득세·리니지 클래식 핵심 URL을 다시 검사하고 Google 선택 canonical 변화를 확인
2. 확인 완료: 미발견 9개 URL이 sitemap에 있고 200 응답이다. Google 재탐색 후 발견·크롤링 상태를 다음 스냅샷에서 확인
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

