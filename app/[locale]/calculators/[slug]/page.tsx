import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CalculatorClient } from "@/components/CalculatorClient";
import { LanguageProvider } from "@/components/LanguageProvider";
import { LocalizedCalculatorHero } from "@/components/LocalizedCalculatorHero";
import { getLocalizedCalculatorPresentation, getLocalizedFieldLabel } from "@/lib/calculator-i18n";
import { calculators, getCalculator } from "@/lib/calculators";
import { getRelatedCalculators } from "@/lib/calculator-directory";
import { SITE_URL } from "@/lib/constants";
import { buildEntityId, getApplicationCategory } from "@/lib/geo";

const SEO_LOCALES = ["en", "ja"] as const;
type SeoLocale = (typeof SEO_LOCALES)[number];
function isSeoLocale(value: string): value is SeoLocale { return SEO_LOCALES.includes(value as SeoLocale); }
function localizedPath(locale: SeoLocale, slug: string) { return `/${locale}/calculators/${slug}`; }

export function generateStaticParams() { return SEO_LOCALES.flatMap((locale) => calculators.map((calculator) => ({ locale, slug: calculator.slug }))); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator || !isSeoLocale(locale)) return {};
  const presentation = getLocalizedCalculatorPresentation(calculator, locale);
  const path = localizedPath(locale, slug);
  return {
    title: presentation.title,
    description: presentation.description,
    keywords: [presentation.title, `${presentation.title} online`, presentation.category],
    alternates: { canonical: path, languages: { ko: `${SITE_URL}/calculators/${slug}`, en: `${SITE_URL}/en/calculators/${slug}`, ja: `${SITE_URL}/ja/calculators/${slug}` } },
    openGraph: { title: `${presentation.title} | ABACUSBOX`, description: presentation.description, url: `${SITE_URL}${path}`, type: "website", locale: locale === "en" ? "en_US" : "ja_JP" }
  };
}

export default async function LocalizedCalculatorPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const calculator = getCalculator(slug);
  if (!calculator || !isSeoLocale(locale)) notFound();
  const presentation = getLocalizedCalculatorPresentation(calculator, locale);
  const related = getRelatedCalculators(calculator.slug, 4);
  const copy = locale === "en"
    ? { home: "Home", calculators: "Calculators", guide: "How to use this calculator", inputs: "Input values", related: "Related calculators", note: "Results are estimates based on the displayed assumptions. Check official sources for important decisions." }
    : { home: "ホーム", calculators: "計算機", guide: "この計算機の使い方", inputs: "入力項目", related: "関連する計算機", note: "結果は表示された条件に基づく参考値です。重要な判断では公式情報も確認してください。" };

  return (
    <LanguageProvider initialLocale={locale}>
      <main lang={locale}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", "@id": buildEntityId(localizedPath(locale, slug)), name: presentation.title, description: presentation.description, url: `${SITE_URL}${localizedPath(locale, slug)}`, applicationCategory: getApplicationCategory(calculator.category), operatingSystem: "Web", inLanguage: locale === "en" ? "en-US" : "ja-JP", isAccessibleForFree: true, publisher: { "@id": `${SITE_URL}#organization` } }) }} />
        <LocalizedCalculatorHero localePrefix={`/${locale}`} calculator={{ slug: calculator.slug, title: calculator.title, description: calculator.description, category: calculator.category, badge: calculator.badge, audience: calculator.audience, checkpoints: calculator.checkpoints }} />
        <div className="calculator-page-shell relative z-10 mx-auto -mt-14 max-w-6xl px-4">
          <Suspense fallback={<div className="rounded-[20px] border border-line bg-white p-6 shadow-panel" />}>
            <CalculatorClient slug={calculator.slug} />
          </Suspense>
        </div>
        <section className="mx-auto mt-10 max-w-6xl px-4">
          <div className="rounded-[28px] border border-line bg-white p-6 shadow-panel md:p-8">
            <h2 className="text-2xl font-extrabold text-ink">{copy.guide}</h2>
            <p className="mt-3 text-base font-medium leading-8 text-slate-600">{presentation.description}</p>
            <h3 className="mt-7 text-lg font-extrabold text-ink">{copy.inputs}</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {calculator.fields.slice(0, 8).map((field) => <li key={field.name} className="rounded-xl bg-paper px-4 py-3 text-sm font-bold text-slate-700">{getLocalizedFieldLabel(field, locale)}{field.unit ? ` · ${field.unit}` : ""}</li>)}
            </ul>
            <p className="mt-6 text-sm font-semibold leading-6 text-slate-500">{copy.note}</p>
          </div>
        </section>
        <section className="mx-auto mt-8 max-w-6xl px-4 pb-12" aria-labelledby="localized-related-calculators">
          <h2 id="localized-related-calculators" className="text-2xl font-extrabold text-ink">{copy.related}</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => { const itemPresentation = getLocalizedCalculatorPresentation(item, locale); return <Link key={item.slug} href={localizedPath(locale, item.slug)} className="rounded-[20px] border border-line bg-white p-4 shadow-panel transition hover:border-brand"><span className="text-xs font-extrabold text-brand">{itemPresentation.category}</span><h3 className="mt-2 text-sm font-extrabold text-ink">{itemPresentation.title}</h3></Link>; })}
          </div>
        </section>
      </main>
    </LanguageProvider>
  );
}
