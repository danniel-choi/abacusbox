import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AdSenseAd } from "@/components/AdSenseAd";
import { blogPosts, getBlogPost, getLatestBlogPosts, getCanonicalBlogSlug, getLegacyHourlyBlogSlugs, type BlogVisual } from "@/lib/content";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/constants";
import { getCalculator } from "@/lib/calculators";
import { LocalizedBlogHeader } from "@/components/LocalizedBlogHeader";
import { BlogEngagementTools } from "@/components/BlogEngagementTools";

type Props = {
  params: Promise<{ slug: string }>;
};

// Export every known static blog post as HTML. Unknown slugs are handled by
// the Pages Function/D1 path instead of producing an RSC-only asset.
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...blogPosts.map((post) => ({ slug: post.slug })),
    ...getLegacyHourlyBlogSlugs().map((slug) => ({ slug }))
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "블로그 글",
      description: "계산의정석 블로그 글"
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt || post.publishedAt,
      authors: ["계산의정석"],
      tags: post.tags,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${post.title} - 계산의정석`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [DEFAULT_OG_IMAGE]
    }
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const canonicalSlug = getCanonicalBlogSlug(slug);
  if (canonicalSlug !== slug) redirect(`/blog/${canonicalSlug}`);
  const post = getBlogPost(slug);
  if (!post) notFound();

  const relatedMatches = getLatestBlogPosts()
    .filter((item) => item.slug !== post.slug && (item.category === post.category || item.tags.some((tag) => post.tags.includes(tag))));
  const relatedPosts = [
    ...relatedMatches,
    ...getLatestBlogPosts().filter((item) => item.slug !== post.slug && !relatedMatches.some((match) => match.slug === item.slug))
  ].slice(0, 3);
  const linkedCalculator = post.calculatorSlug ? getCalculator(post.calculatorSlug) : undefined;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      "@type": "Organization",
      name: "계산의정석",
      url: SITE_URL
    },
    publisher: {
      "@type": "Organization",
      name: "계산의정석",
      url: SITE_URL
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "블로그", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` }
    ]
  };

  return (
    <main className="blog-detail-page mx-auto w-full max-w-6xl min-w-0 px-4 py-8 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <nav className="page-breadcrumb mb-5 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-500" aria-label="현재 위치">
        <Link href="/" className="transition hover:text-brand">홈</Link>
        <span aria-hidden="true" className="text-slate-300">/</span>
        <Link href="/blog" className="transition hover:text-brand">블로그</Link>
        <span aria-hidden="true" className="text-slate-300">/</span>
        <span className="max-w-[min(70vw,34rem)] truncate text-ink">{post.title}</span>
      </nav>
      <article className="blog-article readable-content w-full max-w-full min-w-0 overflow-hidden rounded-[28px] border border-line bg-white p-5 shadow-panel sm:p-7">
        <LocalizedBlogHeader post={post} />

        {linkedCalculator && (
          <div className="mt-6 rounded-[22px] border border-brand/30 bg-[#f0fffa] p-5">
            <p className="text-sm font-extrabold text-brand">이 글과 연결된 계산기</p>
            <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="break-words text-xl font-extrabold text-ink">{linkedCalculator.title}</h2>
                <p className="mt-2 break-words text-sm font-medium leading-6 text-slate-600">{linkedCalculator.description}</p>
              </div>
              <Link
                href={`/calculators/${linkedCalculator.slug}`}
                className="w-full rounded-full bg-brand px-5 py-3 text-center text-sm font-extrabold text-white transition hover:bg-[#029b72] sm:w-auto"
              >
                계산기로 바로가기
              </Link>
            </div>
          </div>
        )}

        {post.visual && <BlogVisualBlock visual={post.visual} />}

        {post.visual && <BlogAutoImages slug={post.slug} title={post.title} />}

        <section className="mt-7 grid gap-3 sm:grid-cols-3" aria-label="글 핵심 요약">
          {post.content.slice(0, 3).map((paragraph, index) => (
            <div key={`${post.slug}-summary-${index}`} className="rounded-[20px] border border-line bg-paper p-4">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-extrabold text-white">{index + 1}</span>
              <p className="mt-3 line-clamp-4 text-sm font-bold leading-6 text-ink">{paragraph}</p>
            </div>
          ))}
        </section>

        <BlogEngagementTools
          title={post.title}
          excerpt={post.excerpt}
          url={`${SITE_URL}/blog/${post.slug}`}
          calculatorHref={linkedCalculator ? `/calculators/${linkedCalculator.slug}` : undefined}
        />

        <div className="mt-8 grid min-w-0 gap-5 break-words text-base font-medium leading-8 text-slate-700 [word-break:normal]">
          {post.content.map((paragraph, index) => (
            <div key={paragraph} className="contents">
              <p>{paragraph}</p>
              {index === 2 && <AdSenseAd placement="inArticle" className="my-2" />}
            </div>
          ))}
        </div>

        {post.references && post.references.length > 0 && (
          <section className="mt-8 rounded-2xl border border-line bg-paper p-5" aria-labelledby="blog-references-title">
            <h2 id="blog-references-title" className="text-sm font-extrabold text-ink">참고 자료</h2>
            <ul className="mt-3 grid gap-2">
              {post.references.map((reference) => (
                <li key={reference.url}>
                  <a href={reference.url} target="_blank" rel="noreferrer" className="text-sm font-bold text-brand underline underline-offset-4">
                    {reference.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {linkedCalculator && (
          <div className="mt-8 rounded-[22px] border border-line bg-paper p-5">
            <p className="text-sm font-extrabold text-ink">숫자로 바로 확인하기</p>
            <p className="mt-2 text-sm font-medium leading-6 text-slate-600">
              위 내용을 읽은 뒤 실제 금액이나 기간을 확인하려면 {linkedCalculator.title}에서 입력값을 바꿔가며 비교해 보세요.
            </p>
            <Link
              href={`/calculators/${linkedCalculator.slug}`}
              className="mt-4 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-extrabold text-white transition hover:bg-brand"
            >
              {linkedCalculator.title} 열기
            </Link>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs font-bold text-slate-500">
              #{tag}
            </span>
          ))}
        </div>
      </article>

      <AdSenseAd placement="bottom" className="mt-8" />

      {relatedPosts.length > 0 && (
        <section className="readable-content mt-8 w-full max-w-full min-w-0 overflow-hidden rounded-[28px] border border-line bg-white p-6 shadow-panel">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold text-brand">관련 글</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink">함께 보면 좋은 가이드</h2>
            </div>
            <Link href="/blog" className="text-sm font-extrabold text-brand">
              블로그 전체 보기
            </Link>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="min-w-0 rounded-[20px] border border-line bg-paper p-5 transition hover:border-brand hover:bg-white">
                <p className="text-xs font-extrabold text-brand">{item.category}</p>
                <h3 className="mt-3 break-words text-base font-extrabold leading-6 text-ink [word-break:normal]">{item.title}</h3>
                <p className="mt-2 break-words text-sm font-medium leading-6 text-slate-600 [word-break:normal]">{item.excerpt}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function BlogVisualBlock({ visual }: { visual: BlogVisual }) {
  return (
    <section className="blog-visual mt-7 overflow-hidden rounded-[24px] border border-line bg-paper">
      <div className="grid gap-0 lg:grid-cols-[1fr_1.12fr]">
        <div className="bg-ink p-5 text-white sm:p-6">
          <p className="text-sm font-extrabold text-brand">요약 이미지</p>
          <h2 className="mt-3 break-words text-2xl font-extrabold leading-tight">{visual.headline}</h2>
          <p className="mt-3 break-words text-sm font-medium leading-6 text-white/70">{visual.subhead}</p>
          <div className="mt-5 grid gap-3">
            {visual.cards.map((card) => (
              <div key={card.label} className="rounded-[18px] border border-white/10 bg-white/8 p-4">
                <p className="text-xs font-extrabold text-brand">{card.label}</p>
                <p className="mt-1 break-words text-lg font-extrabold leading-6 text-white">{card.value}</p>
                <p className="mt-1 break-words text-xs font-bold leading-5 text-white/55">{card.caption}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 p-5 sm:p-6">
          <div className="overflow-hidden rounded-[18px] border border-line bg-white">
            <div className="border-b border-line px-4 py-3">
              <h3 className="text-base font-extrabold text-ink">{visual.table.title}</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <thead className="bg-[#f8fafc] text-xs font-extrabold text-slate-500">
                  <tr>
                    {visual.table.columns.map((column) => (
                      <th key={column} className="px-4 py-3">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {visual.table.rows.map((row) => (
                    <tr key={row.join("-")} className="align-top">
                      {row.map((cell, index) => (
                        <td key={`${cell}-${index}`} className={`px-4 py-3 leading-6 ${index === 0 ? "font-extrabold text-ink" : "font-medium text-slate-600"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[18px] border border-line bg-white p-4">
            <h3 className="text-base font-extrabold text-ink">{visual.flow.title}</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-4">
              {visual.flow.steps.map((step, index) => (
                <div key={step.label} className="relative rounded-[16px] border border-line bg-paper p-4">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-extrabold text-white">{index + 1}</span>
                  <p className="mt-3 text-sm font-extrabold text-ink">{step.label}</p>
                  <p className="mt-2 break-words text-xs font-semibold leading-5 text-slate-600">{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BlogAutoImages({ slug, title }: { slug: string; title: string }) {
  const imageRoles = ["핵심 입력값", "비교 포인트", "실행 순서"];
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-3" aria-label="본문 주제 설명 이미지">
      {[1, 2, 3].map((variant) => (
        <figure key={`${slug}-image-${variant}`} className="overflow-hidden rounded-[20px] border border-line bg-paper">
          <Image
            src={`/api/blog-image/${encodeURIComponent(slug)}.svg?variant=${variant}&v=20261210`}
            alt={`${title} ${imageRoles[variant - 1]} 이미지`}
            loading="lazy"
            width={640}
            height={360}
            className="block w-full"
          />
          <figcaption className="px-3 py-2 text-xs font-bold text-slate-500">{title} · {imageRoles[variant - 1]}</figcaption>
        </figure>
      ))}
    </div>
  );
}
