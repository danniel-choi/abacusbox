# AI 외부 데이터 연결 준비

현재 저장소에는 Google API 인증정보가 연결되어 있지 않습니다. 실제 검색·방문·광고 데이터를 수집하려면 다음 값을 Cloudflare Secret 또는 로컬 환경변수로 준비해야 합니다.

GA4 웹 측정 ID는 비밀값이 아니므로 `NEXT_PUBLIC_GA_MEASUREMENT_ID` 공개 환경변수로 Preview와 운영 속성을 분리할 수 있습니다. 미설정 시 현재 사이트의 측정 ID를 기본값으로 사용합니다.

| 환경변수 | 용도 | 비고 |
| --- | --- | --- |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | Google API 인증 | JSON 원문을 코드·Git에 저장하지 않음 |
| `SEARCH_CONSOLE_SITE_URL` | Search Console 속성 | `https://www.abacusbox.com/` |
| `GA4_PROPERTY_ID` | GA4 Data API | 측정 ID `G-...`가 아니라 숫자 Property ID |
| `ADSENSE_ACCOUNT_ID` | AdSense Management API | 계정의 `pub-...` 식별자와 API 요구 형식 확인 |
| `GOOGLE_OAUTH_CLIENT_ID` | AdSense Management API | OAuth 사용자 인증 클라이언트 ID |
| `GOOGLE_OAUTH_CLIENT_SECRET` | AdSense Management API | OAuth 사용자 인증 클라이언트 Secret |
| `GOOGLE_ADSENSE_REFRESH_TOKEN` | AdSense Management API | AdSense 계정 사용자가 승인한 refresh token |

연결 전 필요한 권한:

1. Search Console 속성에 서비스 계정 이메일을 사용자로 추가
2. GA4 속성에 서비스 계정 이메일을 조회자 이상으로 추가
3. AdSense API는 서비스 계정이 아닌 OAuth 사용자 인증을 사용하므로 OAuth 동의 및 refresh token 발급
4. 비밀값은 `.env.local`, Cloudflare Secret 또는 CI Secret에만 저장
5. 보고서에는 원본 토큰·서비스 계정 JSON·개인정보를 기록하지 않음

## 상태 확인

```bash
npm run ai:integration-status
```

이 명령은 값 자체를 출력하지 않고 환경변수의 준비 여부만 표시합니다. 값이 모두 준비되기 전에는 외부 API 수집기를 실행하지 않습니다.

입력 템플릿은 저장소 루트의 `.env.example`에 있습니다. 이를 `.env.local`로 복사한 뒤 `GA4_PROPERTY_ID`와 계정별 값을 입력할 수 있지만, `.env.local`은 절대 Git에 커밋하지 않습니다.

검사 스크립트는 `.env`, `.env.local`, `.dev.vars`를 자동으로 읽습니다. 서비스 계정 JSON을 로컬 `.env`에 넣을 때는 한 줄 JSON 또는 `\\n`으로 이스케이프한 값으로 저장해야 합니다.

인증과 권한을 확인하는 읽기 전용 테스트는 `AI_ALLOW_EXTERNAL_READ=1 npm run ai:google-readonly-check`로 실행합니다. 테스트는 Search Console 속성 접근, GA4 최근 7일 리포트 응답, OAuth 사용자로 AdSense 계정 API 응답을 확인하며 원본 검색어·수익·사용자 데이터는 출력하지 않습니다.

OAuth refresh token은 로컬에서 다음 보조 명령으로 발급할 수 있습니다. 먼저 OAuth 클라이언트 ID·Secret을 `.env.local`에 설정하고, OAuth 클라이언트의 loopback callback이 허용되는지 확인합니다. 명령은 토큰을 파일에 저장하지 않습니다.

```bash
npm run ai:adsense-oauth
```

터미널에 출력된 refresh token을 GitHub Secret `GOOGLE_ADSENSE_REFRESH_TOKEN`에 등록한 뒤 읽기 전용 점검을 다시 실행합니다. refresh token·client secret은 채팅, 문서, Git 저장소에 붙여 넣지 않습니다.

집계 스냅샷은 `AI_ALLOW_EXTERNAL_READ=1 npm run ai:google-data-snapshot`으로 생성합니다. 최근 28일의 페이지·랜딩 페이지 집계만 `.ai-reports/`에 저장하며 검색어와 개인 식별 데이터는 저장하지 않습니다.

## 403 권한 오류가 발생할 때

읽기 전용 테스트에서 세 API가 모두 `HTTP 403`이면 서비스 계정 인증 형식은 통과했지만 Google 서비스 권한이 부족한 상태입니다.

1. Google Cloud 프로젝트에서 Search Console API, Google Analytics Data API, AdSense Management API를 활성화합니다.
2. Search Console 속성의 사용자 권한에 서비스 계정 이메일을 추가합니다.
3. GA4 **관리 → 속성 액세스 관리**에서 서비스 계정 이메일을 조회자 이상으로 추가합니다.
4. Google Cloud에서 OAuth 클라이언트 ID를 만들고 AdSense Management API 동의 흐름으로 사용자가 승인합니다.
5. 발급된 refresh token, OAuth client ID·Secret을 GitHub Secret에 저장합니다.
6. 권한 반영 후 `AI_ALLOW_EXTERNAL_READ=1 npm run ai:google-readonly-check`를 다시 실행합니다.

## 이벤트 데이터 계약

사이트 내부 이벤트는 `npm run ai:data-contract`로 점검합니다. 계산기 식별자와 동작 방식만 전송하며 계산 입력값, 계산 결과, 급여, 생년월일, 이메일, 전화번호는 GA4 매개변수로 보내지 않습니다.

## 인증값 형식 검사

값을 설정한 뒤 `npm run ai:credentials-check`를 실행하면 원문을 출력하지 않고 JSON 구조, 속성 URL, GA4 숫자 Property ID, AdSense 계정 ID 형식만 검사합니다.

사이트맵 재제출은 읽기 전용 조회와 별개의 외부 쓰기 작업입니다. 2026-12-07 재점검에서 서비스 계정은 Search Console 속성에 `siteFullUser`로 접근했지만 `ai:submit-sitemap`은 HTTP 403을 반환했습니다. Google은 사이트맵 제출에 Owner 권한을 요구하므로, Search Console의 **설정 → 사용자 및 권한**에서 `abacusbox@abacusbox.iam.gserviceaccount.com`을 Owner로 추가한 뒤 명시적으로 외부 쓰기를 다시 실행해야 합니다.
