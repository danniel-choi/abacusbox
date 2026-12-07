# 페이지 inventory

## 라우트 소스

Next.js App Router의 `app/**/page.tsx`를 정식 페이지 목록의 기준으로 사용한다.

| 유형 | 현재 경로군 | 상태 |
| --- | --- | --- |
| 메인 | `/` | 운영 확인 필요 |
| 계산기 허브·상세 | `/calculators`, `/calculators/[slug]` | registry 기반 |
| 카테고리 허브 | `/labor`, `/loan`, `/tax`, `/health`, `/business`, `/math`, `/science`, `/game`, `/saju`, `/real-estate`, `/stock`, `/daily` | 운영 소스 확인 |
| 웹툴 | `/toolbox`, `/toolbox/[tool]` | 운영 소스 확인 |
| 콘텐츠 | `/blog`, `/blog/[slug]`, `/resources` | D1·fallback 연동 |
| 커뮤니티·문의 | `/community`, `/contact` | Functions API 연동 |
| 정책·소개 | `/about`, `/editorial-policy`, `/privacy`, `/terms` | 정적 문서 |
| 운세·생활 | `/tarot`, `/daily`, `/life`, `/side-income` | 운영 소스 확인 |
| 관리자 | `/admin`, `/admin/automation`, `/admin/moderation` | 인증 필요 |

## 조사 원칙

- URL 변경은 기존 주소와 301·canonical·sitemap을 함께 검증한다.
- 실제 이용 데이터가 없는 페이지를 인기 페이지로 표시하지 않는다.
- 전체 상세 목록은 `app/` route source와 `lib/calculators.ts`를 기준으로 다음 inventory 자동화 작업에서 확정한다.

