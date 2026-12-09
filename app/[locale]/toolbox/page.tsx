import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ToolboxClient } from "@/components/ToolboxClient";
import { SITE_URL } from "@/lib/constants";
import { TOOLBOX_SLUGS, toolboxPages } from "@/lib/toolbox-pages";

const LOCALES = ["en", "ja"] as const;
type Locale = (typeof LOCALES)[number];
const HUB_COPY = {
  en: { title: "Free browser tools", description: "Compress images, format JSON, count text, inspect media, and use developer utilities directly in your browser.", eyebrow: "ABACUSBOX TOOLBOX", home: "Home", count: "tools" },
  ja: { title: "無料ブラウザツール", description: "画像圧縮、JSON整形、文字数確認、メディア情報確認、開発者向け処理をブラウザで利用できます。", eyebrow: "ABACUSBOX TOOLBOX", home: "ホーム", count: "個のツール" }
} as const;

function isLocale(value: string): value is Locale { return LOCALES.includes(value as Locale); }
export function generateStaticParams() { return LOCALES.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const copy = HUB_COPY[locale];
  return { title: copy.title, description: copy.description, alternates: { canonical: `${SITE_URL}/${locale}/toolbox`, languages: { ko: `${SITE_URL}/toolbox`, en: `${SITE_URL}/en/toolbox`, ja: `${SITE_URL}/ja/toolbox` } }, openGraph: { title: `${copy.title} | ABACUSBOX`, description: copy.description, url: `${SITE_URL}/${locale}/toolbox`, type: "website", locale: locale === "en" ? "en_US" : "ja_JP" } };
}

export default async function LocalizedToolboxPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = HUB_COPY[locale];
  return <LanguageProvider initialLocale={locale}><main lang={locale} className="mx-auto max-w-6xl px-4 py-10"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: copy.title, description: copy.description, url: `${SITE_URL}/${locale}/toolbox`, inLanguage: locale === "en" ? "en-US" : "ja-JP", mainEntity: { "@type": "ItemList", numberOfItems: TOOLBOX_SLUGS.length, itemListElement: TOOLBOX_SLUGS.map((slug, index) => ({ "@type": "ListItem", position: index + 1, name: toolboxPages[locale][slug].title, url: `${SITE_URL}/${locale}/toolbox/${slug}` })) } }) }} /><nav className="page-breadcrumb mb-5 flex gap-2 text-sm font-bold text-slate-500" aria-label="Breadcrumb"><Link href={`/${locale}`} className="hover:text-brand">{copy.home}</Link><span>/</span><span className="text-ink">{copy.title}</span></nav><section className="rounded-[28px] bg-ink px-6 py-10 text-white shadow-panel"><p className="text-sm font-extrabold tracking-[0.12em] text-brand">{copy.eyebrow}</p><h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">{copy.title}</h1><p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-white/72 md:text-base">{copy.description}</p><p className="mt-5 text-sm font-extrabold text-white/70">{TOOLBOX_SLUGS.length} {copy.count}</p></section><nav aria-label={copy.title} className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{TOOLBOX_SLUGS.map((slug) => { const tool = toolboxPages[locale][slug]; return <Link key={slug} href={`/${locale}/toolbox/${slug}`} className="rounded-2xl border border-line bg-white p-4 transition hover:border-brand hover:shadow-panel"><strong className="block text-sm font-extrabold text-ink">{tool.title}</strong><span className="mt-1 block text-xs font-semibold leading-5 text-slate-500">{tool.description}</span></Link>; })}</nav><ToolboxClient /></main></LanguageProvider>;
}
