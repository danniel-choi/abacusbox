# SEO 감사

## 확인된 구현

- `SITE_URL`은 `https://www.abacusbox.com`으로 고정되어 있다.
- layout에 title template, description, canonical, Open Graph, robots, WebSite JSON-LD가 있다.
- 계산기 상세 페이지에 WebApplication·FAQPage·BreadcrumbList 구조화 데이터 소스가 있다.
- sitemap은 계산기 registry·블로그·허브·웹툴 URL을 생성한다.
- robots는 sitemap 경로를 지정하고 전체 공개 경로를 허용한다.
- 구도메인 301은 운영 외부 감사에서 PASS다.

## 외부 관측

- 최근 Search Console 스냅샷(2026-11-09~12-06): 클릭 2, 노출 24
- URL 검사 13개 중 홈페이지 1개만 색인 판정
- 일부 URL은 Google이 apex canonical을 선택하고, 일부는 크롤링 후 미색인·미발견 상태
- sitemap 상태는 오류 0·경고 0으로 확인되었다.

## 우선순위

1. Search Console Owner 권한 확보 후 sitemap·핵심 URL 재검사
2. apex/www canonical 선택이 남은 핵심 계산기 재검사
3. 미발견 계산기·블로그·리소스의 서버 렌더링 내부 링크 확인
4. 계산기별 고유 설명·공식 출처·FAQ 품질 점검

