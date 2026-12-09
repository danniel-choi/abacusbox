import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ToolboxClient } from "@/components/ToolboxClient";
import { SITE_URL } from "@/lib/constants";
import { TOOLBOX_FEATURES, TOOLBOX_SLUGS, toolboxFeatures, toolboxPages, type ToolboxFeatureSlug, type ToolboxSlug } from "@/lib/toolbox-pages";

const LOCALES = ["en", "ja"] as const;
type Locale = (typeof LOCALES)[number];
function isLocale(value: string): value is Locale { return LOCALES.includes(value as Locale); }
function isTool(value: string): value is ToolboxSlug { return TOOLBOX_SLUGS.includes(value as ToolboxSlug); }
function isFeature(value: string): value is ToolboxFeatureSlug { return TOOLBOX_FEATURES.includes(value as ToolboxFeatureSlug); }
function getPage(locale: Locale, tool: string, feature: string) { if (!isTool(tool) || !isFeature(feature)) return undefined; const page = toolboxFeatures[locale][feature]; return page.parent === tool ? page : undefined; }

export function generateStaticParams() { return LOCALES.flatMap((locale) => TOOLBOX_SLUGS.flatMap((tool) => TOOLBOX_FEATURES.filter((feature) => toolboxFeatures[locale][feature].parent === tool).map((feature) => ({ locale, tool, feature })))); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; tool: string; feature: string }> }): Promise<Metadata> {
  const { locale: rawLocale, tool, feature } = await params;
  if (!isLocale(rawLocale)) return {};
  const page = getPage(rawLocale, tool, feature);
  if (!page) return {};
  const url = `${SITE_URL}/${rawLocale}/toolbox/${tool}/${feature}`;
  return { title: page.title, description: page.description, keywords: page.keywords, alternates: { canonical: url, languages: { ko: `${SITE_URL}/toolbox/${tool}/${feature}`, en: `${SITE_URL}/en/toolbox/${tool}/${feature}`, ja: `${SITE_URL}/ja/toolbox/${tool}/${feature}` } }, openGraph: { title: `${page.title} | ABACUSBOX`, description: page.description, url, type: "website", locale: rawLocale === "en" ? "en_US" : "ja_JP" } };
}

export default async function LocalizedToolboxFeaturePage({ params }: { params: Promise<{ locale: string; tool: string; feature: string }> }) {
  const { locale: rawLocale, tool, feature } = await params;
  if (!isLocale(rawLocale) || !isTool(tool)) notFound();
  const page = getPage(rawLocale, tool, feature);
  if (!page) notFound();
  const parent = toolboxPages[rawLocale][tool];
  const copy = rawLocale === "en" ? { home: "Home", toolbox: "Toolbox", privacy: "Files and input are processed in your browser by default." } : { home: "ホーム", toolbox: "ツール一覧", privacy: "ファイルと入力内容は基本的にブラウザ内で処理されます。" };
  return <LanguageProvider initialLocale={rawLocale}><main lang={rawLocale} className="mx-auto max-w-6xl px-4 py-10"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: page.title, description: page.description, url: `${SITE_URL}/${rawLocale}/toolbox/${tool}/${feature}`, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, inLanguage: rawLocale === "en" ? "en-US" : "ja-JP" }) }} /><nav className="page-breadcrumb mb-5 flex flex-wrap gap-2 text-sm font-bold text-slate-500" aria-label="Breadcrumb"><Link href={`/${rawLocale}`} className="hover:text-brand">{copy.home}</Link><span>/</span><Link href={`/${rawLocale}/toolbox`} className="hover:text-brand">{copy.toolbox}</Link><span>/</span><Link href={`/${rawLocale}/toolbox/${tool}`} className="hover:text-brand">{parent.title}</Link><span>/</span><span className="text-ink">{page.title}</span></nav><section className="rounded-[28px] bg-ink px-6 py-8 text-white shadow-panel"><p className="text-sm font-extrabold text-brand">ABACUSBOX TOOLBOX</p><h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{page.title}</h1><p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-white/72">{page.description} {copy.privacy}</p></section><ToolboxClient initialActive={parent.active} initialImageTool={page.imageTool} /></main></LanguageProvider>;
}
