import fs from "node:fs/promises";
import path from "node:path";

const SITE_URL = "https://www.abacusbox.com";
const INDEXNOW_ENDPOINT = "https://searchadvisor.naver.com/indexnow";
const REQUEST_TIMEOUT_MS = 20_000;

function fail(message) {
  console.error(message);
  process.exit(1);
}

if (process.env.AI_ALLOW_EXTERNAL_WRITE !== "1") {
  fail("IndexNow 외부 제출은 AI_ALLOW_EXTERNAL_WRITE=1일 때만 실행됩니다.");
}

const requestedUrls = [...new Set(process.argv.slice(2))];
if (requestedUrls.length === 0) fail("제출할 URL을 인자로 전달해 주세요.");
if (requestedUrls.length > 100) fail("한 번에 100개 이하의 변경 URL만 제출할 수 있습니다.");

const origin = new URL(SITE_URL).origin;
const urls = requestedUrls.map((value) => {
  const url = new URL(value);
  if (url.origin !== origin || url.search || url.hash || url.username || url.password) {
    fail(`정식 도메인의 query/hash 없는 URL만 제출할 수 있습니다: ${value}`);
  }
  return url;
});

const keyFiles = (await fs.readdir(path.join(process.cwd(), "public")))
  .filter((name) => /^[A-Za-z0-9-]{8,128}\.txt$/.test(name));
if (keyFiles.length !== 1) fail(`public 루트에서 IndexNow key 파일을 하나 찾을 것으로 예상했지만 ${keyFiles.length}개를 찾았습니다.`);

const key = keyFiles[0].slice(0, -4);
const keyContents = (await fs.readFile(path.join(process.cwd(), "public", keyFiles[0]), "utf8")).trim();
if (keyContents !== key) fail("IndexNow key 파일 이름과 내용이 일치하지 않습니다.");

for (const url of urls) {
  const page = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (page.status !== 200 || page.redirected) {
    fail(`운영 URL이 redirect 없이 HTTP 200을 반환하지 않아 제출을 중단했습니다: ${url.href} (HTTP ${page.status})`);
  }

  const endpoint = new URL(INDEXNOW_ENDPOINT);
  endpoint.searchParams.set("url", url.href);
  endpoint.searchParams.set("key", key);

  const response = await fetch(endpoint, { signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) });
  if (response.status !== 200 && response.status !== 202) {
    const detail = (await response.text()).slice(0, 300);
    fail(`IndexNow 제출 실패: HTTP ${response.status} ${url.href}${detail ? ` — ${detail}` : ""}`);
  }
  console.log(`IndexNow accepted (HTTP ${response.status}): ${url.href}`);
}

console.log("접수는 색인 생성을 보장하지 않습니다. Search Advisor 리포트에서 수집 상태를 확인하세요.");
