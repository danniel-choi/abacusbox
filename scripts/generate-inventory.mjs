import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const sitemapPath = path.join(root, "out", "sitemap.txt");
const calculatorSourcePath = path.join(root, "lib", "calculators.ts");
const outputPath = path.join(root, "docs", "GENERATED_INVENTORY.md");

const [sitemapText, calculatorSource] = await Promise.all([
  readFile(sitemapPath, "utf8"),
  readFile(calculatorSourcePath, "utf8")
]);

const urls = sitemapText.split(/\r?\n/).map((value) => value.trim()).filter(Boolean);
const calculatorUrls = urls.filter((url) => new URL(url).pathname.startsWith("/calculators/"));
const blogUrls = urls.filter((url) => new URL(url).pathname.startsWith("/blog/") && new URL(url).pathname !== "/blog/");
const declaredSlugBlock = calculatorSource.match(/export type CalculatorSlug =([\s\S]*?);/u)?.[1] || "";
const declaredSlugs = [...declaredSlugBlock.matchAll(/"([^"]+)"/gu)].map((match) => match[1]);
const categoryCounts = new Map();
const calculatorEntryPattern = /slug:\s*"([^"]+)"[\s\S]{0,400}?category:\s*"([^"]+)"/gu;
for (const match of calculatorSource.matchAll(calculatorEntryPattern)) {
  categoryCounts.set(match[2], (categoryCounts.get(match[2]) || 0) + 1);
}
const sajuStart = calculatorSource.indexOf("const sajuCalculators");
const astronomyStart = calculatorSource.indexOf("const astronomyCalculators");
const sajuCalculatorBlock = sajuStart >= 0 && astronomyStart > sajuStart
  ? calculatorSource.slice(sajuStart, astronomyStart)
  : "";
const generatedSajuCount = (sajuCalculatorBlock.match(/makeSajuCalculator\(/gu) || []).length
  + (sajuCalculatorBlock.match(/makeAnnualFortuneCalculator\(/gu) || []).length;
if (generatedSajuCount > 0) {
  categoryCounts.set("사주", (categoryCounts.get("사주") || 0) + generatedSajuCount);
}

const generatedAt = new Intl.DateTimeFormat("ko-KR", {
  timeZone: "Asia/Seoul",
  dateStyle: "short",
  timeStyle: "medium"
}).format(new Date());

const categoryRows = [...categoryCounts.entries()]
  .sort(([left], [right]) => left.localeCompare(right, "ko"))
  .map(([category, count]) => `| ${category} | ${count} |`)
  .join("\n");

const report = `# 생성 inventory\n\n> 빌드 산출물과 registry를 기반으로 생성된 문서입니다. 수동으로 수정하지 말고 \`npm run inventory\`로 다시 생성하세요.\n\n- 생성 시각(KST): ${generatedAt}\n- sitemap URL 수: ${urls.length}\n- 계산기 정적 URL 수: ${calculatorUrls.length}\n- 블로그 정적 URL 수: ${blogUrls.length}\n- CalculatorSlug 선언 수: ${declaredSlugs.length}\n\n## 계산기 카테고리\n\n| 카테고리 | registry 항목 수 |\n| --- | ---: |\n${categoryRows || "| 확인 필요 | 0 |"}\n\n## 점검 기준\n\n- 계산기 정적 URL는 \`out/sitemap.txt\`의 \`/calculators/\` 경로를 기준으로 셉니다.\n- 계산기 제목·분류의 원본은 \`lib/calculators.ts\`입니다.\n- \`CalculatorSlug\` 선언 수와 실제 정적 URL 수가 다르면 spread registry 또는 빌드 누락 여부를 확인합니다.\n- 이 문서는 URL 변경이나 색인 성공을 의미하지 않으며, 빌드 산출물의 구조 점검용입니다.\n`;

await writeFile(outputPath, report, "utf8");
console.log(`Wrote ${outputPath}`);
console.log(`Calculator URLs: ${calculatorUrls.length}; blog URLs: ${blogUrls.length}; declared slugs: ${declaredSlugs.length}`);
