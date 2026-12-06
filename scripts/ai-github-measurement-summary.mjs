import fs from "node:fs";
import path from "node:path";

const reportDir = path.join(process.cwd(), ".ai-reports");
const snapshotPath = fs.readdirSync(reportDir, { withFileTypes: true })
  .filter((entry) => entry.isFile() && /^google-data-\d{4}-\d{2}-\d{2}\.json$/.test(entry.name))
  .map((entry) => path.join(reportDir, entry.name))
  .sort()
  .at(-1);

if (!snapshotPath) throw new Error("Google 데이터 스냅샷을 찾을 수 없습니다.");

const snapshot = JSON.parse(fs.readFileSync(snapshotPath, "utf8"));
const search = snapshot.searchConsole;
const ga4 = snapshot.ga4;
const adsense = snapshot.adsense;
const inspections = snapshot.urlInspection?.items || [];
const indexed = inspections.filter((item) => item.verdict === "PASS").length;
const needsReview = inspections.length - indexed;

function value(item, key) {
  const result = item?.[key];
  return result === undefined || result === null ? "미확인" : Number(result).toLocaleString("ko-KR");
}

const markdown = `## Google 측정 요약

- 측정 기간: ${snapshot.dateRange?.startDate || "미확인"} ~ ${snapshot.dateRange?.endDate || "미확인"}
- Search Console: ${search?.status || "미확인"} · 클릭 ${value(search?.totals, "clicks")} · 노출 ${value(search?.totals, "impressions")}
- GA4: ${ga4?.status || "미확인"} · 세션 ${value(ga4?.totals, "sessions")} · 활성 사용자 ${value(ga4?.totals, "activeUsers")}
- AdSense: ${adsense?.status || "미확인"} · 수익/RPM은 OAuth 상태에 따라 확인
- URL 검사: 색인 판정 ${indexed}개 · 추가 확인 ${needsReview}개

> 이 요약은 읽기 전용 API 응답을 표시하며, 수익·전환·색인 생성을 추정하지 않습니다.
`;

const summaryPath = process.env.GITHUB_STEP_SUMMARY;
if (summaryPath) fs.appendFileSync(summaryPath, markdown, "utf8");
else process.stdout.write(markdown);
