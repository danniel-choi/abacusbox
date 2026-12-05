# Google API 읽기 전용 연결 점검

## 최근 점검 결과 (2026-11-30)

- 서비스 계정 JSON 형식: 통과
- Search Console: `PASS` — 대상 속성 확인
- GA4 Data API: `PASS` — 최근 7일 리포트 응답 확인
- AdSense Management API: `REVIEW` — 서비스 계정으로는 일반 AdSense 계정 조회를 진행하지 않도록 OAuth 사용자 인증 구조로 전환
- 지정 AdSense 계정 조회: `REVIEW` — OAuth refresh token 미설정
- 데이터 원문 저장·출력: 없음

## 의미

Search Console과 GA4는 읽기 권한이 정상 확인되어 검색 실적·랜딩·이벤트 스냅샷을 자동 수집할 수 있습니다. Google 공식 AdSense Management API 문서에 따르면 일반 AdSense API 요청은 OAuth 2.0 사용자 인증이 필요하고 서비스 계정을 지원하지 않습니다. 따라서 AdSense 수익·RPM 수집은 OAuth client ID·Secret·refresh token을 준비한 뒤에만 실행합니다.

이전 서비스 계정 방식의 재점검에서는 계정 목록 0개와 지정 `pub-5568924428249376` 상세 조회 HTTP 404가 확인됐다. 이 결과는 광고 수익이 0원이라는 뜻이 아니며, 현재는 서비스 계정으로 AdSense를 호출하지 않고 OAuth 인증 설정 대기 상태로 기록한다.

자동 점검은 계정 목록 응답, 설정된 계정 ID의 목록 포함 여부, 지정 계정 상세 조회 및 보고서 조회를 각각 기록합니다. 계정 목록이 비어 있거나 지정 계정이 404이면 수익·RPM을 `미확인`으로 유지합니다.

## AdSense 재연결 확인 순서

1. 서비스 계정 JSON의 `client_email`을 확인하되 JSON 원문이나 개인키는 공유하지 않는다.
2. AdSense 계정의 사용자·접근 권한에서 해당 서비스 계정 이메일이 실제 게시자 계정에 추가되어 있는지 확인한다.
3. AdSense 화면에 표시되는 게시자 ID가 `ADSENSE_ACCOUNT_ID`와 같은지 확인한다. API 요청에는 `accounts/pub-숫자` 형식으로 변환되므로 환경변수에는 `pub-숫자` 또는 숫자만 입력한다.
4. 권한 변경 후 `AI_ALLOW_EXTERNAL_READ=1 npm run ai:google-readonly-check`를 실행한다.
5. `계정 목록 1개 이상`, `지정 계정 목록·접근 확인`, `보고서 PASS`가 모두 확인될 때만 수익·RPM을 운영 지표에 기록한다.

현재는 2~3단계의 외부 계정 상태를 저장소에서 확인할 수 없어, 수익값을 추정하거나 0원으로 기록하지 않는다.

계정 접근이 확인되면 자동 스냅샷은 최근 28일의 페이지 조회수, 노출수, 클릭수, 예상 수입, 페이지 RPM을 함께 요청하도록 준비되어 있습니다. 접근 전까지 해당 값은 `미확인`으로 유지합니다.

Search Console 사이트맵 제출 같은 쓰기 작업은 읽기 권한과 별개이며, 2026-12-05 재제출에서도 HTTP 403과 `User does not have sufficient permission for site 'https://www.abacusbox.com/'` 응답이 확인됐습니다. 따라서 이 점검 결과만으로 사이트맵 제출이나 색인 요청이 성공했다고 해석하지 않습니다. Search Console 속성의 소유자 또는 전체 권한 계정에 현재 서비스 계정을 추가한 뒤 다시 실행해야 합니다.

## 재점검 명령

```bash
AI_ALLOW_EXTERNAL_READ=1 npm run ai:google-readonly-check
```

재점검에서 Search Console·GA4가 `PASS`이므로 검색 실적과 GA4 랜딩·전환 데이터를 별도 보고서로 수집하고 있습니다. AdSense 수익 데이터는 계정 목록이 확인된 뒤에만 수집·기록합니다.
