# 기술 감사

## 구조

- Next.js static export와 Cloudflare Pages Functions를 함께 사용한다.
- D1 migration 파일로 운영 데이터 구조를 관리한다.
- 관리자 API는 `requireAdmin`으로 보호되는 경로를 가진다.
- 환경변수·Secret은 `.env`/`.env.local`/Cloudflare·GitHub 환경에 분리한다.

## 자동 품질 게이트

현재 GitHub Actions는 typecheck·lint·build·AI audit 및 Cloudflare Pages/Worker 배포를 수행한다. 최근 실행은 품질 검사와 두 배포 작업 모두 성공했다.

## 위험·후속

- 서비스 계정 개인키는 로컬·CI Secret에만 보관하고, 노출이 의심되면 즉시 폐기·재발급한다.
- D1 migration과 운영 외부 설정은 승인 후 변경한다.
- 전체 계산기 회귀 테스트가 registry의 모든 slug와 경계값을 자동 순회하는지 추가 확인한다.

