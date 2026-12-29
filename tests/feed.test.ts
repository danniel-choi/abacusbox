import assert from "node:assert/strict";
import test from "node:test";
import { GET } from "../app/feed.xml/route";
import { blogPosts } from "../lib/content";
import { getCalculator } from "../lib/calculators";

function escapeXml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

test("RSS includes full curated article text and its useful links", async () => {
  const response = GET();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") || "", /application\/rss\+xml/i);

  const xml = await response.text();
  const posts = blogPosts.filter((post) => post.includeInFeed);
  assert.equal((xml.match(/<item>/g) || []).length, posts.length);

  for (const post of posts) {
    const url = `https://www.abacusbox.com/blog/${post.slug}`;
    assert.ok(xml.includes(`<link>${url}</link>`), `${post.slug}: article URL must be present`);
    for (const paragraph of post.content) {
      assert.ok(xml.includes(`<p>${escapeXml(paragraph)}</p>`), `${post.slug}: full article paragraph must be present`);
    }

    const calculator = post.calculatorSlug ? getCalculator(post.calculatorSlug) : undefined;
    if (calculator) {
      assert.ok(xml.includes(`href="https://www.abacusbox.com/calculators/${calculator.slug}"`), `${post.slug}: calculator link must be present`);
      assert.ok(xml.includes(`${escapeXml(calculator.title)} 바로가기`), `${post.slug}: calculator link label must be present`);
    }

    for (const reference of post.references || []) {
      assert.ok(xml.includes(`href="${escapeXml(reference.url)}"`), `${post.slug}: source URL must be present`);
      assert.ok(xml.includes(escapeXml(reference.label)), `${post.slug}: source label must be present`);
    }
  }
});
