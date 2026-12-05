import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const reportDir = path.join(root, ".ai-reports");
const outputPath = path.join(root, "docs", "search-console-reinspection-queue.md");

const files = (await readdir(reportDir).catch(() => []))
  .filter((file) => /^google-data-\d{4}-\d{2}-\d{2}\.json$/.test(file))
  .sort()
  .reverse();

if (files.length === 0) {
  await writeFile(outputPath, "# Search Console 재검사 대기 큐\n\nGoogle 스냅샷이 아직 없습니다. `npm run ai:google-data-snapshot`을 먼저 실행하세요.\n", "utf8");
  console.log(`재검사 큐 생성: ${path.relative(root, outputPath)} (스냅샷 없음)`);
  process.exit(0);
}

const sourceFile = files[0];
const snapshot = JSON.parse(await readFile(path.join(reportDir, sourceFile), "utf8"));
const inspections = Array.isArray(snapshot.urlInspection?.items) ? snapshot.urlInspection.items : [];
const topLandingPaths = new Set((snapshot.ga4?.top || []).slice(0, 5).map((item) => item.landingPage));

function priority(item) {
  const pathname = new URL(item.url).pathname;
  if (topLandingPaths.has(pathname)) return 1;
  if (pathname.startsWith("/calculators/")) return 2;
  if (pathname.startsWith("/blog/")) return 3;
  if (pathname.startsWith("/business/") || pathname.startsWith("/resources/")) return 4;
  return 5;
}

function action(item) {
  if (item.coverageState?.includes("중복")) return "canonical·301·내부 링크를 확인한 뒤 URL 검사 재실행";
  if (item.coverageState?.includes("크롤링됨")) return "본문 독창성·내부 링크를 확인한 뒤 URL 검사 재실행";
  if (item.coverageState?.includes("알려지지 않은")) return "sitemap·내부 링크 확인 후 URL 검사 및 수동 색인 요청";
  return "Search Console URL 검사에서 상태와 canonical 재확인";
}

const queue = inspections
  .filter((item) => item.verdict !== "PASS")
  .map((item) => ({ ...item, priority: priority(item) }))
  .sort((a, b) => a.priority - b.priority || a.url.localeCompare(b.url));

const rows = queue.length === 0
  ? "| - | - | 현재 추가 확인 URL 없음 | - |"
  : queue.map((item, index) => [
    `| ${index + 1} | P${item.priority} | ${item.url} | ${item.coverageState || item.status || "상태 미확인"} | ${action(item)} |`
  ].join("\n")).join("\n");

const report = `# Search Console 재검사 대기 큐

- 기준 스냅샷: ${sourceFile}
- 생성 시각: ${snapshot.generatedAt || new Date().toISOString()}
- 주의: 이 문서는 URL 검사 우선순위만 정리하며, 색인 요청 성공을 의미하지 않습니다.
- 외부 작업: Search Console 속성의 전체 권한이 있어야 URL 검사·수동 색인 요청을 진행할 수 있습니다.

## 재검사 큐

| 순서 | 우선순위 | URL | 현재 상태 | 다음 확인 |
| --- | --- | --- | --- | --- |
${rows}

## 운영 순서

1. P1부터 운영 URL의 HTTP 응답, robots, canonical, 본문 품질을 확인합니다.
2. Search Console URL 검사에서 Google canonical과 사용자 canonical을 비교합니다.
3. 미발견 URL은 sitemap과 내부 링크가 확인된 뒤 수동 색인 요청을 실행합니다.
4. 요청 결과를 성공으로 기록하지 말고 다음 Google 스냅샷에서 실제 색인 여부를 재확인합니다.
5. AdSense 수익·RPM과 색인 상태를 동일한 지표로 해석하지 않습니다.
`;

await writeFile(outputPath, report, "utf8");
console.log(`재검사 큐 생성: ${path.relative(root, outputPath)} (${queue.length}개)`);
