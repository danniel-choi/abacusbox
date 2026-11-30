import http from "node:http";
import { loadLocalEnv } from "./load-env.mjs";

loadLocalEnv();

const clientId = String(process.env.GOOGLE_OAUTH_CLIENT_ID || "").trim();
const clientSecret = String(process.env.GOOGLE_OAUTH_CLIENT_SECRET || "").trim();
const port = Number(process.env.ADSENSE_OAUTH_LOCAL_PORT || 8787);
const redirectUri = `http://127.0.0.1:${port}/oauth2callback`;
const scope = "https://www.googleapis.com/auth/adsense.readonly";

if (!clientId || !clientSecret) {
  console.error("GOOGLE_OAUTH_CLIENT_ID와 GOOGLE_OAUTH_CLIENT_SECRET을 먼저 설정하세요.");
  process.exit(1);
}

function printRefreshToken(token) {
  console.log("\nOAuth 승인 완료");
  console.log("아래 refresh token을 파일에 저장하지 말고 GitHub Secret GOOGLE_ADSENSE_REFRESH_TOKEN에 등록하세요.\n");
  console.log(token);
  console.log("\n등록 후 AI_ALLOW_EXTERNAL_READ=1 npm run ai:google-readonly-check 를 실행하세요.");
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url || "/", redirectUri);
  if (requestUrl.pathname !== "/oauth2callback") {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found");
    return;
  }

  const error = requestUrl.searchParams.get("error");
  const code = requestUrl.searchParams.get("code");
  if (error || !code) {
    response.writeHead(400, { "content-type": "text/plain; charset=utf-8" });
    response.end("OAuth 승인이 취소되었거나 code가 없습니다. 터미널을 확인하세요.");
    console.error(`OAuth 승인 실패: ${error || "code missing"}`);
    server.close(() => process.exitCode = 1);
    return;
  }

  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code"
      })
    });
    const body = await tokenResponse.json();
    if (!tokenResponse.ok || !body.refresh_token) throw new Error(body.error_description || `HTTP ${tokenResponse.status}`);
    response.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    response.end("승인이 완료되었습니다. 터미널에 표시된 refresh token을 GitHub Secret에 등록하세요.");
    printRefreshToken(body.refresh_token);
  } catch (tokenError) {
    response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    response.end("토큰 교환에 실패했습니다. 터미널을 확인하세요.");
    console.error(`OAuth token exchange failed: ${tokenError.message}`);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});

server.listen(port, "127.0.0.1", () => {
  const authorizationUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authorizationUrl.searchParams.set("client_id", clientId);
  authorizationUrl.searchParams.set("redirect_uri", redirectUri);
  authorizationUrl.searchParams.set("response_type", "code");
  authorizationUrl.searchParams.set("scope", scope);
  authorizationUrl.searchParams.set("access_type", "offline");
  authorizationUrl.searchParams.set("prompt", "consent");
  console.log(`1. 브라우저에서 다음 URL을 열고 AdSense 계정으로 승인하세요:\n\n${authorizationUrl}\n`);
  console.log(`2. OAuth callback 대기 중: ${redirectUri}`);
});
