import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ToolboxClient } from "@/components/ToolboxClient";
import { SITE_URL } from "@/lib/constants";
import { TOOLBOX_FEATURES, TOOLBOX_SLUGS, toolboxFeatures, toolboxPages, type ToolboxFeatureSlug, type ToolboxSlug } from "@/lib/toolbox-pages";

function isTool(value: string): value is ToolboxSlug { return TOOLBOX_SLUGS.includes(value as ToolboxSlug); }
function isFeature(value: string): value is ToolboxFeatureSlug { return TOOLBOX_FEATURES.includes(value as ToolboxFeatureSlug); }
function getPage(tool: string, feature: string) { if (!isTool(tool) || !isFeature(feature)) return undefined; const page = toolboxFeatures.ko[feature]; return page.parent === tool ? page : undefined; }

export function generateStaticParams() { return TOOLBOX_SLUGS.flatMap((tool) => TOOLBOX_FEATURES.filter((feature) => toolboxFeatures.ko[feature].parent === tool).map((feature) => ({ tool, feature }))); }

export async function generateMetadata({ params }: { params: Promise<{ tool: string; feature: string }> }): Promise<Metadata> {
  const { tool, feature } = await params;
  const page = getPage(tool, feature);
  if (!page) return {};
  const url = `${SITE_URL}/toolbox/${tool}/${feature}`;
  return { title: `${page.title} | 계산의정석 웹툴`, description: page.description, keywords: page.keywords, alternates: { canonical: url, languages: { ko: url, en: `${SITE_URL}/en/toolbox/${tool}/${feature}`, ja: `${SITE_URL}/ja/toolbox/${tool}/${feature}` } }, openGraph: { title: `${page.title} | 계산의정석`, description: page.description, url, type: "website" } };
}

export default async function ToolboxFeaturePage({ params }: { params: Promise<{ tool: string; feature: string }> }) {
  const { tool, feature } = await params;
  const page = getPage(tool, feature);
  if (!page || !isTool(tool)) notFound();
  const parent = toolboxPages.ko[tool];
  return <main className="mx-auto max-w-6xl px-4 py-10"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: page.title, description: page.description, url: `${SITE_URL}/toolbox/${tool}/${feature}`, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", isAccessibleForFree: true, inLanguage: "ko-KR" }) }} /><nav className="page-breadcrumb mb-5 flex flex-wrap gap-2 text-sm font-bold text-slate-500" aria-label="현재 위치"><Link href="/" className="hover:text-brand">홈</Link><span>/</span><Link href="/toolbox" className="hover:text-brand">웹툴 모음</Link><span>/</span><Link href={`/toolbox/${tool}`} className="hover:text-brand">{parent.title}</Link><span>/</span><span className="text-ink">{page.title}</span></nav><section className="rounded-[28px] bg-ink px-6 py-8 text-white shadow-panel"><p className="text-sm font-extrabold text-brand">계산의정석 웹툴 기능</p><h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{page.title}</h1><p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-white/72">{page.description} 입력 파일과 내용은 기본적으로 브라우저에서 처리됩니다.</p></section><ToolboxClient initialActive={parent.active} initialImageTool={page.imageTool} /></main>;
}
