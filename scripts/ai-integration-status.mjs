import process from "node:process";
import { loadLocalEnv } from "./load-env.mjs";

loadLocalEnv();

const requirements = [
  ["GOOGLE_SERVICE_ACCOUNT_JSON", "Google API 서비스 계정 JSON 또는 Secret 값"],
  ["SEARCH_CONSOLE_SITE_URL", "Search Console 속성 URL", "https://www.abacusbox.com/"],
  ["GA4_PROPERTY_ID", "GA4 숫자 Property ID"],
  ["ADSENSE_ACCOUNT_ID", "AdSense 계정 ID"],
  ["GOOGLE_OAUTH_CLIENT_ID", "AdSense OAuth 사용자 Client ID"],
  ["GOOGLE_OAUTH_CLIENT_SECRET", "AdSense OAuth 사용자 Client Secret"],
  ["GOOGLE_ADSENSE_REFRESH_TOKEN", "AdSense OAuth Refresh Token"]
];

const rows = requirements.map(([name, description, example]) => ({
  name,
  description,
  configured: Boolean(process.env[name]),
  example: example || ""
}));

console.log("AI 외부 데이터 연결 상태");
console.log("========================");
for (const row of rows) {
  console.log(`${row.configured ? "READY" : "MISSING"} ${row.name} - ${row.description}${row.example ? ` (예: ${row.example})` : ""}`);
}

const missing = rows.filter((row) => !row.configured);
const coreRows = rows.slice(0, 4);
const adsenseRows = rows.slice(3);
const coreMissing = coreRows.filter((row) => !row.configured);
const adsenseMissing = adsenseRows.filter((row) => !row.configured);
console.log(`\nGoogle 기본 연결: ${coreRows.length - coreMissing.length}/${coreRows.length}`);
console.log(`AdSense 수익 측정 연결: ${adsenseRows.length - adsenseMissing.length}/${adsenseRows.length}`);
if (missing.length > 0) {
  console.log("Search Console·GA4 읽기와 AdSense 수익 조회의 준비 상태를 구분해 확인하세요.");
}
