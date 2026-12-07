# `calc.soobin.kr` → `www.abacusbox.com` 이전 점검

## 현재 확인 결과

- 애플리케이션의 `SITE_URL`, canonical, robots, sitemap은 `https://www.abacusbox.com`으로 통일되어 있다.
- 운영 `www` 사이트는 `robots.txt`에서 크롤링을 허용하고 sitemap을 지정한다.
- 2026-12-07 13:54 KST Cloudflare `soobin.kr` 존에 `CNAME calc.soobin.kr → calcrule.pages.dev`를 생성했다. 외부 검증에서 계산기 URL이 HTTP 301로 응답하고, `Location`이 동일 경로·query string을 유지한 `www.abacusbox.com` URL을 가리키는 것을 확인했다.
- `functions/_middleware.js`에는 기존 호스트가 이 Pages 프로젝트로 연결될 경우 모든 경로와 query string을 `www.abacusbox.com`으로 301 전환하는 규칙을 둔다.

## 외부 DNS·Search Console에서 필요한 작업

1. `calc.soobin.kr` DNS와 Pages custom domain 연결 상태를 주기적으로 확인한다.
2. 기존 도메인 루트와 주요 계산기 URL이 새 도메인의 대응 경로로 301 응답하는지 확인한다.
3. 기존 도메인과 새 도메인을 Search Console에 등록하고, 가능한 경우 주소 변경 절차를 진행한다.
4. 새 도메인의 `https://www.abacusbox.com/sitemap.xml`을 제출한다.
5. 외부 링크·SNS·프로필의 기존 URL을 새 도메인으로 교체한다.
6. 기존 도메인 리디렉션을 최소 6~12개월 유지한다.

## 검증 기준

- 기존 URL의 응답 상태가 정확히 301인지 확인한다. 302·307·308 또는 404는 이전 완료로 보지 않는다.
- `Location` 헤더가 동일 경로와 query string을 유지한 `www.abacusbox.com` URL을 가리키는지 확인한다.
- 새 URL의 canonical이 `www.abacusbox.com`인지 확인한다.
- Search Console URL 검사에서 이전 URL이 아닌 새 URL을 기준으로 색인 상태를 확인한다.

## DNS 복구 후 빠른 검증 명령

아래 명령에서 경로는 실제로 이전에 사용하던 핵심 URL로 바꿔 확인한다. 첫 번째 응답은 `301`이어야 하며, `Location`은 동일한 경로를 유지한 `www.abacusbox.com` URL이어야 한다.

```sh
curl -sS -I --max-redirs 0 'https://calc.soobin.kr/calculators/net-salary?utm_source=legacy-check'
curl -sS -I https://www.abacusbox.com/calculators/net-salary
```

검증이 끝나면 기존 도메인과 새 도메인의 Search Console 속성을 모두 확인하고, 도메인 이전을 적용한 경우 새 sitemap을 다시 제출한다. DNS가 해석되지 않거나 기존 URL이 `404`·`200`으로 직접 제공되면 301 이전 신호가 전달되지 않은 상태다.

현재 DNS와 Pages custom domain 연결은 복구되었으며, middleware와 함께 Google에 이전 신호를 전달할 수 있는 상태다. 리디렉션은 최소 1년 이상 유지한다.
