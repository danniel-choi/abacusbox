import { blogPosts } from "@/lib/content";
import { getCalculator } from "@/lib/calculators";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function toRssDate(value: string) {
  const date = new Date(`${value}T00:00:00+09:00`);
  return Number.isNaN(date.getTime()) ? new Date(0).toUTCString() : date.toUTCString();
}

function toCdata(value: string) {
  return `<![CDATA[${value.replaceAll("]]>", "]]]]><![CDATA[>")}]]>`;
}

export function GET() {
  const posts = blogPosts
    .filter((post) => post.includeInFeed)
    .sort((left, right) => right.publishedAt.localeCompare(left.publishedAt))
    .slice(0, 20);

  const latestDate = posts.reduce((latest, post) => {
    const postDate = post.updatedAt || post.publishedAt;
    return postDate > latest ? postDate : latest;
  }, "1970-01-01");

  const items = posts.map((post) => {
    const url = `${SITE_URL}/blog/${post.slug}`;
    const linkedCalculator = post.calculatorSlug ? getCalculator(post.calculatorSlug) : undefined;
    const paragraphs = post.content.map((paragraph) => `<p>${escapeXml(paragraph)}</p>`).join("\n");
    const calculatorLink = linkedCalculator
      ? `<p><a href="${escapeXml(`${SITE_URL}/calculators/${linkedCalculator.slug}`)}">${escapeXml(linkedCalculator.title)} 바로가기</a></p>`
      : "";
    const references = post.references?.length
      ? `<section><h2>참고 자료</h2><ul>${post.references.map((reference) => `<li><a href="${escapeXml(reference.url)}">${escapeXml(reference.label)}</a></li>`).join("")}</ul></section>`
      : "";
    const htmlContent = `${paragraphs}${calculatorLink}${references}`;

    return `
      <item>
        <title>${escapeXml(post.title)}</title>
        <link>${escapeXml(url)}</link>
        <guid isPermaLink="true">${escapeXml(url)}</guid>
        <description>${escapeXml(post.excerpt)}</description>
        <pubDate>${toRssDate(post.publishedAt)}</pubDate>
        <content:encoded>${toCdata(htmlContent)}</content:encoded>
        <category>${escapeXml(post.category)}</category>
      </item>`;
  }).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>계산의정석 블로그</title>
    <link>${escapeXml(`${SITE_URL}/blog`)}</link>
    <description>계산 기준과 실용 가이드를 제공하는 계산의정석의 최신 글입니다.</description>
    <language>ko-KR</language>
    <lastBuildDate>${toRssDate(latestDate)}</lastBuildDate>
    <atom:link href="${escapeXml(`${SITE_URL}/feed.xml`)}" rel="self" type="application/rss+xml" />${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600"
    }
  });
}
