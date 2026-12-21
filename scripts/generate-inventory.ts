import { access, readFile, writeFile } from "node:fs/promises";
import { calculators } from "../lib/calculators";

async function generateInventory() {
  const sitemap = await readFile("out/sitemap.txt", "utf8");
  const urls = sitemap.trim().split(/\r?\n/).map((line) => new URL(line));
  const byPath = new Map(urls.map((url) => [url.pathname, url.href]));
  if (byPath.size !== urls.length) throw new Error("사이트맵에 중복 경로가 있습니다.");

  const categories = new Map<string, number>();
  const calculatorPaths = new Set<string>();
  const rows = [];
  for (const { category, slug, title } of calculators) {
    categories.set(category, (categories.get(category) ?? 0) + 1);
    const links = [];
    for (const [language, prefix] of [["한국어", ""], ["English", "/en"], ["日本語", "/ja"]]) {
      const path = prefix + "/calculators/" + slug;
      const url = byPath.get(path);
      if (!url) throw new Error("사이트맵에서 누락된 계산기: " + path);
      if (calculatorPaths.has(path)) throw new Error("중복 계산기: " + path);
      await access("out" + path + ".html");
      calculatorPaths.add(path);
      links.push("[" + language + "](" + url + ")");
    }
    rows.push([category, title, ...links].join(" | "));
  }
  const otherUrls = urls.filter((url) => !calculatorPaths.has(url.pathname));
  for (const url of otherUrls) {
    if (/^\/(?:[^/]+\/)?calculators\/[^/]+\/?$/.test(url.pathname)) {
      throw new Error("레지스트리에 없는 계산기: " + url.pathname);
    }
  }
  const lines = [
    "# 정적 사이트맵 URL 목록", "",
    "프로덕션 빌드 후 `npm run inventory`로 갱신합니다.", "",
    "전체 사이트맵 URL " + urls.length + "개 · 계산기 " + calculators.length + "종 · 언어별 계산기 페이지 합계 " + calculatorPaths.size + "개", "",
    "## 분야별 계산기 수", "", "| 분야 | 계산기 수 |", "| --- | ---: |",
    ...Array.from(categories).sort(([a], [b]) => a.localeCompare(b, "ko")).map(([category, count]) => category + " | " + count),
    "", "## 계산기 URL", "", "| 분야 | 계산기 | 한국어 | 영어 | 일본어 |", "| --- | --- | --- | --- | --- |",
    ...rows, "", "## 기타 사이트맵 URL", "", ...otherUrls.map((url) => "- [" + url.pathname + "](" + url.href + ")"), ""
  ];
  await writeFile("docs/GENERATED_INVENTORY.md", lines.join("\n"));
}

generateInventory().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
