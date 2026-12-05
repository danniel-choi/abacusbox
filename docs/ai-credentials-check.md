# AI 외부 계정 형식 검사

- 생성 시각: 2026-12-05T11:50:15.411Z
- 준비된 항목: 4/7
- 상태: WAITING_FOR_SECRETS
- 보안: Secret 원문과 서비스 계정 값은 출력하지 않음

| 항목 | 상태 | 확인 결과 |
| --- | --- | --- |
| `GOOGLE_SERVICE_ACCOUNT_JSON` | VALID | 필수 구조 확인됨 |
| `SEARCH_CONSOLE_SITE_URL` | VALID | abacusbox.com HTTPS 속성 확인됨 |
| `GA4_PROPERTY_ID` | VALID | 숫자 Property ID 확인됨 |
| `ADSENSE_ACCOUNT_ID` | VALID | 계정 ID 형식 확인됨 |
| `GOOGLE_OAUTH_CLIENT_ID` | MISSING | AdSense OAuth 사용자 인증 Secret이 설정되지 않음 |
| `GOOGLE_OAUTH_CLIENT_SECRET` | MISSING | AdSense OAuth 사용자 인증 Secret이 설정되지 않음 |
| `GOOGLE_ADSENSE_REFRESH_TOKEN` | MISSING | AdSense OAuth 사용자 인증 Secret이 설정되지 않음 |

Search Console·GA4는 서비스 계정으로 조회하고, AdSense Management API는 OAuth 사용자 인증 Secret 세 가지가 준비된 뒤 별도 승인하여 실행합니다. Secret 원문은 출력하지 않습니다.
