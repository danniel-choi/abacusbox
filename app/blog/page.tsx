import type { Metadata } from "next";
import Link from "next/link";
import { BlogPageClient } from "@/components/BlogPageClient";
import type { ContentListItem } from "@/components/ContentListClient";
import { getBlogPost, getLatestBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "블로그",
  description: "노무·금융 계산과 연결되는 제도 해설, 실무 가이드, 운영 업데이트를 제공합니다.",
  alternates: { canonical: "/blog" }
};

export default function BlogPage() {
  const fallbackItems: ContentListItem[] = getLatestBlogPosts().map((post, index) => ({
    id: index + 1,
    type: "blog",
    board: "guide",
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    published_at: post.publishedAt,
    featured: 0,
    view_count: 0,
    comment_count: 0,
    like_count: 0,
    author_name: "계산의정석"
  }));
  const refinanceGuide = getBlogPost("loan-prepayment-before-refinance");

  return (
    <main className="blog-page mx-auto max-w-6xl px-4 py-12">
      <section className="mb-8 rounded-[24px] border border-line bg-white p-5 shadow-panel" aria-labelledby="featured-blog-links">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-brand">계산기와 함께 보는 가이드</p>
            <h2 id="featured-blog-links" className="mt-1 text-xl font-extrabold text-ink">최근 계산·금융 가이드</h2>
          </div>
          <Link href="/feed.xml" className="text-xs font-bold text-brand underline underline-offset-4">RSS 피드</Link>
        </div>
        <nav className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="주요 블로그 글">
          {fallbackItems.slice(0, 6).map((item) => (
            <a
              key={item.slug}
              href={`/blog/${encodeURIComponent(item.slug)}`}
              className="rounded-[18px] border border-line bg-paper p-4 transition hover:border-brand hover:bg-white"
            >
              <p className="text-xs font-extrabold text-brand">{item.published_at || "계산 가이드"}</p>
              <p className="mt-2 line-clamp-2 text-sm font-extrabold leading-6 text-ink">{item.title}</p>
            </a>
          ))}
        </nav>
        {refinanceGuide && (
          <Link href={`/blog/${refinanceGuide.slug}`} className="mt-4 block rounded-[18px] border border-brand/20 bg-brand/5 p-4 transition hover:border-brand hover:bg-white">
            <p className="text-xs font-extrabold text-brand">금융 판단 전에 읽어볼 가이드</p>
            <p className="mt-2 text-sm font-extrabold text-ink">{refinanceGuide.title}</p>
            <p className="mt-1 text-xs font-semibold leading-5 text-slate-600">{refinanceGuide.excerpt}</p>
          </Link>
        )}
      </section>

      <section className="mb-8 rounded-[24px] border border-line bg-white p-5 shadow-panel" aria-labelledby="all-blog-links">
        <details>
          <summary id="all-blog-links" className="cursor-pointer list-none text-base font-extrabold text-ink marker:hidden">
            <span className="text-sm font-extrabold text-brand">전체 콘텐츠 탐색</span>
            <span className="ml-3 text-sm font-extrabold text-ink">모든 계산·금융 가이드 보기</span>
            <span className="ml-2 text-xs font-semibold text-slate-500">({fallbackItems.length}개)</span>
          </summary>
          <nav className="mt-4 grid gap-2 border-t border-line pt-4 sm:grid-cols-2" aria-label="전체 블로그 글 목록">
            {fallbackItems.map((item) => (
              <Link
                key={`all-${item.slug}`}
                href={`/blog/${encodeURIComponent(item.slug)}`}
                className="min-w-0 rounded-xl border border-line bg-paper px-3 py-3 transition hover:border-brand hover:bg-white"
              >
                <span className="block truncate text-sm font-extrabold text-ink">{item.title}</span>
                <span className="mt-1 block text-xs font-semibold text-slate-500">{item.published_at || "계산 가이드"}</span>
              </Link>
            ))}
          </nav>
        </details>
      </section>

      <BlogPageClient fallbackItems={fallbackItems} />
    </main>
  );
}
