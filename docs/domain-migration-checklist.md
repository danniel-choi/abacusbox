# `calc.soobin.kr` → `www.abacusbox.com` 이전 점검

## 현재 확인 결과

- 애플리케이션의 `SITE_URL`, canonical, robots, sitemap은 `https://www.abacusbox.com`으로 통일되어 있다.
- 운영 `www` 사이트는 `robots.txt`에서 크롤링을 허용하고 sitemap을 지정한다.
- 2026-12-03 14:05 KST 재점검에서도 `calc.soobin.kr`은 DNS가 해석되지 않아 애플리케이션 레벨의 실제 301 응답을 확인할 수 없다. 반면 `https://www.abacusbox.com/`과 `https://www.abacusbox.com/sitemap.xml`은 모두 HTTP 200으로 응답한다.
- `functions/_middleware.js`에는 기존 호스트가 이 Pages 프로젝트로 연결될 경우 모든 경로와 query string을 `www.abacusbox.com`으로 301 전환하는 규칙을 둔다.

## 외부 DNS·Search Console에서 필요한 작업

1. `calc.soobin.kr` DNS를 기존 호스팅 또는 Cloudflare Pages에 다시 연결한다.
2. 기존 도메인 루트와 주요 계산기 URL이 새 도메인의 대응 경로로 301 응답하는지 확인한다.
3. 기존 도메인과 새 도메인을 Search Console에 등록하고, 가능한 경우 주소 변경 절차를 진행한다.
4. 새 도메인의 `https://www.abacusbox.com/sitemap.xml`을 제출한다.
5. 외부 링크·SNS·프로필의 기존 URL을 새 도메인으로 교체한다.
6. 기존 도메인 리디렉션을 최소 6~12개월 유지한다.

## 검증 기준

- 기존 URL의 응답 상태가 301인지 확인한다.
- `Location` 헤더가 동일 경로의 `www.abacusbox.com` URL을 가리키는지 확인한다.
- 새 URL의 canonical이 `www.abacusbox.com`인지 확인한다.
- Search Console URL 검사에서 이전 URL이 아닌 새 URL을 기준으로 색인 상태를 확인한다.

DNS를 복구하거나 기존 도메인을 이 Pages 프로젝트에 연결하지 않으면 이 저장소의 middleware만으로 Google에 이전 신호를 전달할 수 없다.
