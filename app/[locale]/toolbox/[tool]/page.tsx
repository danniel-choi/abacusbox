import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ToolboxClient } from "@/components/ToolboxClient";
import { SITE_URL } from "@/lib/constants";
import { TOOLBOX_SLUGS, toolboxPages, type ToolboxSlug } from "@/lib/toolbox-pages";

const LOCALES = ["en", "ja"] as const;
type Locale = (typeof LOCALES)[number];
function isLocale(value: string): value is Locale { return LOCALES.includes(value as Locale); }
function isSlug(value: string): value is ToolboxSlug { return TOOLBOX_SLUGS.includes(value as ToolboxSlug); }
export function generateStaticParams() { return LOCALES.flatMap((locale) => TOOLBOX_SLUGS.map((tool) => ({ locale, tool }))); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; tool: string }> }): Promise<Metadata> {
  const { locale, tool } = await params;
  if (!isLocale(locale) || !isSlug(tool)) return {};
  const page = toolboxPages[locale][tool];
  return { title: page.title, description: page.description, keywords: page.keywords, alternates: { canonical: `${SITE_URL}/${locale}/toolbox/${tool}`, languages: { ko: `${SITE_URL}/toolbox/${tool}`, en: `${SITE_URL}/en/toolbox/${tool}`, ja: `${SITE_URL}/ja/toolbox/${tool}` } }, openGraph: { title: `${page.title} | ABACUSBOX`, description: page.description, url: `${SITE_URL}/${locale}/toolbox/${tool}`, type: "website", locale: locale === "en" ? "en_US" : "ja_JP" } };
}

export default async function LocalizedToolboxToolPage({ params }: { params: Promise<{ locale: string; tool: string }> }) {
  const { locale, tool } = await params;
  if (!isLocale(locale) || !isSlug(tool)) notFound();
  const page = toolboxPages[locale][tool];
  const copy = locale === "en" ? { home: "Home", toolbox: "Toolbox", privacy: "Files and input are processed in your browser by default." } : { home: "ホーム", toolbox: "ツール一覧", privacy: "ファイルと入力内容は基本的にブラウザ内で処理されます。" };
  const path = `/${locale}/toolbox/${tool}`;
  return <LanguageProvider initialLocale={locale}><main lang={locale} className="mx-auto max-w-6xl px-4 py-10"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: page.title, description: page.description, url: `${SITE_URL}${path}`, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, inLanguage: locale === "en" ? "en-US" : "ja-JP" }) }} /><nav className="page-breadcrumb mb-5 flex flex-wrap gap-2 text-sm font-bold text-slate-500" aria-label="Breadcrumb"><Link href={`/${locale}`} className="hover:text-brand">{copy.home}</Link><span>/</span><Link href={`/${locale}/toolbox`} className="hover:text-brand">{copy.toolbox}</Link><span>/</span><span className="text-ink">{page.title}</span></nav><section className="rounded-[28px] bg-ink px-6 py-8 text-white shadow-panel"><p className="text-sm font-extrabold text-brand">ABACUSBOX TOOLBOX</p><h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{page.title}</h1><p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-white/72">{page.description} {copy.privacy}</p></section><ToolboxClient initialActive={page.active} /></main></LanguageProvider>;
}
