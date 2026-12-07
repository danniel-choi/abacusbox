# Google 색인 진단 및 조치 기록

## 결론

현재 확인된 색인 저하의 주된 원인은 사이트 전체가 검색 차단된 상태라기보다 다음 요소가 함께 작용한 것으로 판단한다.

1. 과거 `calc.soobin.kr`·apex 도메인에서 `www.abacusbox.com`으로 이전한 뒤 Google이 일부 URL의 다른 canonical을 선택한 이력이 있다.
2. Search Console의 이전 스냅샷에서 홈페이지를 제외한 여러 핵심 URL이 `크롤링됨 - 현재 색인이 생성되지 않음`, `중복 페이지`, `Google에서 사용자와 다른 표준을 선택함`, `Google에 아직 알려지지 않음` 상태였다.
3. 계산기 페이지 수가 많아 sitemap에만 의존하면 새 URL의 발견과 품질 판단이 늦어질 수 있다. 내부 링크와 페이지별 고유 콘텐츠가 계속 중요하다.
4. BMI 계산기가 registry에서 금융 카테고리로 잘못 분류되어 페이지 주제·건강 허브·내부 분류 신호가 불일치했다. 이번 작업에서 생활 카테고리로 수정했다.

## 코드에서 확인한 정상 항목

- 정식 사이트 URL은 `https://www.abacusbox.com`으로 고정되어 있다.
- `calc.soobin.kr`과 `abacusbox.com`은 middleware에서 `www.abacusbox.com`으로 301 리디렉션한다.
- 계산기 상세 페이지는 페이지별 canonical, title, description, H1, WebApplication, FAQPage, BreadcrumbList를 출력한다.
- robots는 전체 공개 경로를 허용하고 `/sitemap.xml`을 지정한다.
- 빌드 sitemap에는 계산기 208개와 블로그 43개를 포함한 총 285개 URL이 생성된다.
- 계산기 정적 SEO 검사 결과는 `1043 PASS / 0 FAIL`이었다.

## 이번 조치

- `bmi` 계산기의 카테고리를 `금융`에서 `생활`로 수정했다.
- `npm run inventory`로 registry 선언 수, 실제 정적 URL 수, 카테고리별 수를 점검할 수 있도록 자동 inventory를 추가했다.
- 블로그 상세 페이지에 시각적 breadcrumb와 BreadcrumbList 구조화 데이터를 추가했다.
- 계산기 입력·결과 패널의 접근성 landmark와 결과 갱신 알림을 추가했다.

## 아직 색인을 보장할 수 없는 이유

- 현재 실행 환경에서 최신 Search Console API 스냅샷은 네트워크 `fetch failed`로 확인하지 못했다.
- 이전 읽기 스냅샷은 2026-11-09~12-06 기간의 데이터이며, 현재 Google 색인 상태로 단정하면 안 된다.
- sitemap 제출과 URL 수동 색인 요청은 Search Console 속성 Owner 권한이 필요하다. 기존 확인 권한은 `siteFullUser`였으므로 성공했다고 보고하지 않는다.
- 색인 생성은 콘텐츠 품질, canonical 신호, 내부 링크, 크롤링 일정과 Google의 판단에 따라 지연될 수 있다.

## 사용자 측 Search Console 작업

1. 속성 `https://www.abacusbox.com/`에 서비스 계정을 Owner로 추가한다.
2. `https://www.abacusbox.com/sitemap.xml`을 다시 제출한다. 날짜가 불안정한 `lastmod`를 임의로 추가하지 않는다.
3. 다음 URL을 우선 검사한다.
   - `/calculators/bmi`
   - `/calculators/minimum-wage`
   - `/calculators/net-salary`
   - `/calculators/loan-dsr`
   - `/calculators/severance`
   - `/blog/loan-prepayment-before-refinance`
4. URL 검사에서 사용자 canonical이 `https://www.abacusbox.com/...`인지 확인한다.
5. 수동 색인 요청 후 1~4주 뒤 실제 색인 상태와 검색 노출을 다시 측정한다.

## 운영 원칙

- `site:` 검색 결과만으로 전체 색인 상태를 판단하지 않는다.
- Search Console의 페이지 색인 보고서와 URL 검사 결과를 기준으로 기록한다.
- 새 블로그를 대량 생성해 색인을 유도하지 않고, 계산기와 직접 연결되는 독창적인 안내 콘텐츠만 추가한다.
- 법률·세금·건강 페이지는 기준일과 공식 출처를 계속 명시한다.
