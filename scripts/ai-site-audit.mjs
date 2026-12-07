import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const outputPath = path.join(root, "docs", "ai-site-audit.md");
const baseUrl = process.argv.find((value) => value.startsWith("--base-url="))?.split("=").slice(1).join("=")
  || process.env.SITE_AUDIT_BASE_URL
  || "https://www.abacusbox.com";
const legacyUrl = "https://calc.soobin.kr/";

async function read(relativePath) {
  try {
    return await readFile(path.join(root, relativePath), "utf8");
  } catch {
    return "";
  }
}

function status(ok, label, detail) {
  return { ok, label, detail };
}

async function checkUrl(relativePath, label) {
  if (!baseUrl) return status(null, label, "외부 URL 미지정으로 미검증");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, "")}${relativePath}`, { signal: controller.signal, redirect: "follow" });
    return status(response.ok, label, `${response.status} ${response.url}`);
  } catch (error) {
    return status(null, label, `접속 확인 실패로 수동 확인 필요: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    clearTimeout(timer);
  }
}

async function checkLegacyRedirect() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const legacyProbe = `${legacyUrl}calculators/net-salary?utm_source=legacy-check`;
    const response = await fetch(legacyProbe, { signal: controller.signal, redirect: "manual" });
    const location = response.headers.get("location") || "";
    const expectedLocation = "https://www.abacusbox.com/calculators/net-salary?utm_source=legacy-check";
    const redirectsToCanonical = response.status === 301 && location === expectedLocation;
    return status(
      redirectsToCanonical,
      "레거시 도메인 301 이전",
      redirectsToCanonical
        ? `${response.status} ${location}`
        : `${response.status} 응답 또는 경로·쿼리 보존 불일치: ${location || "Location 없음"}`
    );
  } catch (error) {
    return status(null, "레거시 도메인 301 이전", `DNS/접속 확인 필요: ${error instanceof Error ? error.message : String(error)}`);
  } finally {
    clearTimeout(timer);
  }
}

const packageJson = JSON.parse(await read("package.json") || "{}");
const sitemapSource = await read("app/sitemap.ts");
const sitemapFunction = await read("functions/sitemap.xml.js");
const robotsSource = await read("app/robots.ts");
const layoutSource = await read("app/layout.tsx");
const adsenseLoaderSource = await read("components/AdSenseLoader.tsx");
const adsenseAdSource = await read("components/AdSenseAd.tsx");
const homeSource = await read("app/page.tsx");
const constantsSource = await read("lib/constants.ts");
const generatedSitemap = await read("out/sitemap.xml");

const checks = [
  status(Boolean(packageJson.scripts?.build && packageJson.scripts?.typecheck && packageJson.scripts?.lint), "검증 명령", "build·typecheck·lint 스크립트 존재 여부"),
  status(sitemapSource.includes("export default function sitemap"), "정적 sitemap 소스", "app/sitemap.ts 확인"),
  status(sitemapSource && !sitemapSource.includes("lastModified"), "정적 sitemap 날짜", sitemapSource.includes("lastModified") ? "lastModified가 남아 있음" : "lastmod 자동 생성 없음"),
  status(sitemapFunction && !sitemapFunction.includes("lastmod"), "동적 sitemap 날짜", sitemapFunction.includes("lastmod") ? "동적 함수에 lastmod 참조가 남아 있음" : "동적 lastmod 출력 없음"),
  status(robotsSource.includes("/sitemap.xml"), "robots sitemap 연결", "robots.ts의 sitemap 경로 확인"),
  status(constantsSource.includes('SITE_URL = "https://www.abacusbox.com"'), "canonical 호스트 고정", "운영 canonical을 www 호스트로 고정"),
  status(layoutSource.includes('index: true') && layoutSource.includes('follow: true'), "기본 robots 정책", "layout.tsx index/follow 확인"),
  status(layoutSource.includes("<AdSenseLoader />") && adsenseLoaderSource.includes("ADSENSE_SCRIPT_ID"), "AdSense 공통 스크립트", "공통 레이아웃에서 식별자 기반 1회 로더 확인"),
  status(adsenseAdSource.includes("calcruleAdPushed") && adsenseAdSource.includes("window.adsbygoogle.push"), "AdSense 중복 push 방지", "광고 슬롯별 push 가드 확인"),
  status(adsenseAdSource.includes('aria-label="광고"') && adsenseAdSource.includes("data-ad-placement"), "광고 구분 표시", "광고 라벨과 placement 메타데이터 확인"),
  status(/<h1[\s>]/.test(homeSource), "홈페이지 H1", "app/page.tsx의 H1 존재 여부"),
  status(homeSource.includes("/calculators") && homeSource.includes("/toolbox"), "홈페이지 내부 링크", "계산기·웹툴 링크 확인"),
  status(generatedSitemap ? !generatedSitemap.includes("<lastmod>") : null, "빌드 sitemap 결과", generatedSitemap ? "out/sitemap.xml 확인" : "빌드 산출물 없음")
];

const urlChecks = await Promise.all([
  checkUrl("/", "홈페이지 응답"),
  checkUrl("/robots.txt", "robots.txt 응답"),
  checkUrl("/sitemap.xml", "sitemap.xml 응답")
]);
const legacyCheck = await checkLegacyRedirect();

const formatStatus = (value) => value === true ? "PASS" : value === false ? "FAIL" : "MANUAL";
const generatedAt = new Date().toISOString();
const passCount = checks.filter((item) => item.ok === true).length;
const failCount = checks.filter((item) => item.ok === false).length;

const report = `# AI 사이트 감사 보고서

- 생성 시각: ${generatedAt}
- 감사 방식: 로컬 소스·빌드 산출물 기반 읽기 전용 점검
- 외부 URL: ${baseUrl} 응답 점검 포함
- Google 데이터: Search Console·GA4 읽기 전용 스냅샷은 별도 수집하며, AdSense 수익·RPM은 OAuth 인증 전까지 미확인
- 결과: ${passCount} PASS / ${failCount} FAIL / ${checks.length - passCount - failCount} MANUAL

## 점검 결과

| 상태 | 항목 | 확인 내용 |
| --- | --- | --- |
${checks.map((item) => `| ${formatStatus(item.ok)} | ${item.label} | ${item.detail} |`).join("\n")}

## 외부 URL 점검

| 상태 | 항목 | 결과 |
| --- | --- | --- |
${urlChecks.map((item) => `| ${formatStatus(item.ok)} | ${item.label} | ${item.detail} |`).join("\n")}
| ${formatStatus(legacyCheck.ok)} | ${legacyCheck.label} | ${legacyCheck.detail} |

## AI 에이전트 다음 작업 후보

1. 레거시 도메인이 301 → https://www.abacusbox.com/으로 이전되는지 확인하고, DNS가 끊긴 경우 DNS 레코드를 복구합니다.
2. Search Console 읽기 전용 스냅샷으로 색인 제외 URL과 검색 CTR을 계속 비교합니다.
3. GA4 랜딩·계산 완료 이벤트와 B2B 후속 이벤트를 다음 측정 주기에서 비교합니다.
4. AdSense OAuth Secret 등록 후에만 페이지 RPM·예상 수입을 수집합니다.
5. 계산 공식·법률 기준·광고 설정은 자동 배포 금지 목록으로 유지합니다.
6. typecheck·lint·build와 계산 회귀 테스트를 통과한 변경만 Preview 배포합니다.

## 안전 정책

- 이 보고서는 코드를 수정하거나 외부 계정 설정을 변경하지 않습니다.
- 외부 검색·수익 수치가 없으면 추정값을 생성하지 않습니다.
- 운영 배포는 사람이 승인한 변경 또는 명시적인 배포 작업만 허용합니다.
`;

await writeFile(outputPath, report, "utf8");
console.log(`Wrote ${path.relative(root, outputPath)}`);
console.log(`Result: ${passCount} PASS / ${failCount} FAIL / ${checks.length - passCount - failCount} MANUAL`);
