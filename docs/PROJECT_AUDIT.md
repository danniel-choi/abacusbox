# AbacusBox 프로젝트 감사

- 기준일: 2026-12-07
- 운영 URL: `https://www.abacusbox.com/`
- 감사 범위: 저장소 구조, 라우팅, 계산기 registry, SEO 소스, 배포·측정 설정

## 확인된 구조

- Frontend: Next.js 16, React 19, TypeScript, Tailwind CSS
- 배포: 정적 export와 Cloudflare Pages Functions
- 데이터/API: Cloudflare Functions, D1 migration 파일, 관리자 인증 API
- 분석: GA4 측정 코드, Search Console·GA4 읽기 전용 수집 스크립트
- 수익화: 공통 AdSense loader와 슬롯 컴포넌트
- 자동화: GitHub Actions 품질 게이트·Pages 배포·블로그 scheduler Worker

## 현재 강점

- `www.abacusbox.com`을 canonical·robots·sitemap 기준 호스트로 통일
- `calc.soobin.kr`에서 `www`로 가는 301과 경로·query string 보존을 운영 검증
- 계산기 registry와 공통 계산기 페이지 구조를 재사용
- 외부 감사 결과 `13 PASS / 0 FAIL / 0 MANUAL`

## 미완료 또는 외부 의존

- Search Console 서비스 계정은 `siteFullUser`이며 sitemap 쓰기 권한이 없음
- URL 검사 13개 중 홈페이지 외 12개는 미색인·중복 canonical·미발견 상태
- AdSense OAuth가 없어 실제 수익·RPM은 확인하지 않음
- 전체 계산기 브라우저 회귀 테스트와 Core Web Vitals 실측은 별도 수행 필요

