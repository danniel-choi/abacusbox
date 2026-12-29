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
- 2026-12-29 sitemap 리포트: 12월 28일 제출·다운로드, 오류 0·경고 0.
- URL 검사 표본 20개: 색인 1, 크롤링 후 미색인 5, Google 선택 canonical 불일치 3, Google 미발견 9, 적절한 canonical 대체 2.
- 퇴직금·실수령액·DSR 계산기는 Search Console의 저장 상태에서 Google이 apex URL을 선택했다. 2026-12-29 공개 응답에서 apex 경로는 www로 HTTP 301 이동했다. 퇴직금·실수령액·DSR·근로소득세 4개 페이지의 live HTML canonical도 www 주소다. 코드 변경 대신 Google 재수집 후 다시 검사한다.
- GA4(2026-12-01~12-28): 세션 657, 활성 사용자 570, 페이지 조회 3,371. 리니지 클래식 축캐 계산기가 랜딩 세션 349, 계산 시작 이벤트 242, 완료 이벤트 187로 가장 큰 유입·사용 페이지였다. 이벤트 카운트는 사용자 전환율이 아니다.
- GA4 출처/매체: `naver / organic` 299세션, `m.search.naver.com / referral` 244세션, `bing / organic` 36세션, `google / organic` 24세션. Naver 문자열을 포함한 두 source/medium은 543세션(약 83%)이다. 모바일 Naver 검색 referrer 세부 분류는 Search Advisor와 대조해야 한다.
- GSC 클릭 3과 GA4 Google organic 세션 24는 지표 정의와 수집 경로가 다르므로, 차이를 검색 실적으로 합산하지 않고 측정 검증 대상으로 기록한다. `m.blog.naver.com / referral`은 1세션.
- Google API 읽기 전용 연결에서 Search Console `siteOwner`, GA4 조회를 확인했다. AdSense OAuth 사용자 인증이 없어 수익·RPM 데이터는 미확인이다.

원본 집계: `.ai-reports/google-data-2026-12-29.json`. 검색어 단위 데이터와 개인 식별 데이터는 수집하지 않았다.

## 우선순위

1. 배포 후 퇴직금·실수령액·DSR·근로소득세·리니지 클래식 핵심 URL을 다시 검사하고 Google 선택 canonical 변화를 확인
2. 미발견 9개 URL의 현재 sitemap 포함·HTML 내부 링크·실제 응답을 확인하고 중요도 순으로 재검사
3. 크롤링 후 미색인된 최저임금·BMI·리니지 클래식 페이지의 고유 가치와 공식 근거를 추가 검토
4. Search Console의 페이지별 노출·클릭과 GA4 랜딩·계산 완료를 매주 같은 기간으로 비교
5. 네이버 서치어드바이저 소유 확인·RSS 제출 후 네이버 수집·노출 리포트를 GA4 Naver source/medium과 대조

## 2026-12-29 코드 반영

- RSS `/feed.xml`을 정적 생성하고, 검토된 최신 가이드 3개만 피드에 포함한다.
- 리니지 클래식 축캐 계산기의 결과 `상위 약 N%` 문구를 `기대 범위 내 위치`로 바꾸어 실제 이용자 백분위로 오해하지 않도록 했다.
- 해당 페이지에 등급 경계·모형의 한계를 표시하고 PLAYNC 확률 정보와 개발실의 스탯 안내 링크를 추가했다.
- 실제 최신 확률 모델을 전부 대조하기 전까지 계산 공식을 수정하지 않았다.

