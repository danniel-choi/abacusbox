# AdSense 수익 측정용 OAuth 설정

이 문서는 Google AdSense Management API의 읽기 전용 보고서를 자동 수집하기 위한 설정 절차입니다. OAuth 인증값은 저장소, 이슈, 채팅, 로그에 기록하지 않습니다.

## 필요한 값

GitHub Actions의 `production` environment Secrets에 다음 세 값을 등록합니다.

| Secret | 용도 |
| --- | --- |
| `GOOGLE_OAUTH_CLIENT_ID` | Google Cloud OAuth 클라이언트 ID |
| `GOOGLE_OAUTH_CLIENT_SECRET` | Google Cloud OAuth 클라이언트 보안값 |
| `GOOGLE_ADSENSE_REFRESH_TOKEN` | AdSense 사용자 승인 후 발급되는 장기 토큰 |

`ADSENSE_ACCOUNT_ID`는 별도 설정값입니다. AdSense 화면의 게시자 ID(`pub-`로 시작하는 값)를 사용하며, Secret 원문과 함께 기록하지 않습니다.

## 1. Google Cloud에서 OAuth 클라이언트 만들기

1. AdSense 계정에 연결된 Google Cloud 프로젝트를 선택하거나 새 프로젝트를 만듭니다.
2. OAuth 동의 화면을 설정합니다. 외부 사용자 유형을 선택하는 경우 테스트 사용자에 AdSense 계정 이메일을 추가합니다.
3. Google AdSense Management API를 활성화합니다.
4. 사용자 인증 정보에서 OAuth 클라이언트 ID를 만듭니다.
5. 애플리케이션 유형은 **데스크톱 앱**으로 선택합니다.
6. 발급된 클라이언트 ID와 클라이언트 Secret만 로컬 `.env`에 임시로 설정합니다.

```dotenv
GOOGLE_OAUTH_CLIENT_ID=발급받은_클라이언트_ID
GOOGLE_OAUTH_CLIENT_SECRET=발급받은_클라이언트_Secret
```

## 2. 로컬에서 AdSense 사용자 승인하기

프로젝트 루트에서 다음 명령을 실행합니다.

```bash
npm run ai:adsense-oauth
```

터미널에 출력된 Google 승인 URL을 브라우저에서 열고, 실제 AdSense 계정으로 로그인한 뒤 읽기 권한을 승인합니다. 이 프로젝트가 요청하는 권한은 다음 하나입니다.

```text
https://www.googleapis.com/auth/adsense.readonly
```

승인 후 터미널에 표시되는 refresh token은 복사만 하고 파일에 저장하지 않습니다. 토큰이 표시된 터미널 로그·클립보드·임시 파일은 작업 후 삭제합니다.

## 3. GitHub Actions Secret 등록

GitHub 저장소의 다음 위치에서 `production` environment를 선택합니다.

```text
Settings → Environments → production → Environment secrets
```

앞의 세 값을 각각 등록합니다. `.env`, `.env.local`, JSON 파일, 커밋 메시지에는 refresh token이나 client secret을 넣지 않습니다.

## 4. 연결 상태 확인

```bash
npm run ai:credentials-check
AI_ALLOW_EXTERNAL_READ=1 npm run ai:google-readonly-check
```

다음 조건을 모두 만족해야 AdSense 수익·RPM을 실제 데이터로 기록할 수 있습니다.

- AdSense 계정 목록이 1개 이상 반환됨
- `ADSENSE_ACCOUNT_ID`가 계정 목록에서 확인됨
- 지정 계정의 보고서 요청이 성공함
- 예상 수입과 페이지 RPM이 응답에 포함됨

하나라도 실패하면 수익과 RPM은 `미확인`으로 유지합니다. 실패를 0원으로 해석하지 않습니다.

## 보안 및 회수

- OAuth 클라이언트 Secret과 refresh token은 공개 저장소에 커밋하지 않습니다.
- 인증값이 노출되었다고 의심되면 Google Cloud에서 클라이언트를 폐기·재발급하고, Google 계정의 앱 액세스 권한을 철회한 뒤 새 토큰을 발급합니다.
- 실제 수익 데이터가 확인되기 전에는 RPM, 월 수익, 목표 달성률을 추정값으로 보고하지 않습니다.

## 현재 프로젝트 상태

Search Console과 GA4 읽기 권한은 자동 점검 대상이며, AdSense 수익 측정은 위 세 OAuth Secret 등록 전까지 대기 상태로 기록합니다. 점검 결과는 [`docs/ai-credentials-check.md`](./ai-credentials-check.md)와 [`docs/ai-google-readonly-check.md`](./ai-google-readonly-check.md)에 갱신합니다.
