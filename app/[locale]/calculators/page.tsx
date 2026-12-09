import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LanguageProvider } from "@/components/LanguageProvider";
import { calculators } from "@/lib/calculators";
import { getLocalizedCalculatorPresentation } from "@/lib/calculator-i18n";
import { SITE_URL } from "@/lib/constants";

const SEO_LOCALES = ["en", "ja"] as const;
type SeoLocale = (typeof SEO_LOCALES)[number];

const COPY = {
  en: { title: "All calculators", description: "Browse free calculators for labor, finance, tax, health, business, games, math, science, and everyday planning.", home: "Home", count: "calculators" },
  ja: { title: "すべての計算機", description: "労務、金融、税金、健康、ビジネス、ゲーム、数学、科学、日常生活に使える無料計算機を探せます。", home: "ホーム", count: "件の計算機" }
} as const;

function isSeoLocale(value: string): value is SeoLocale { return SEO_LOCALES.includes(value as SeoLocale); }
export function generateStaticParams() { return SEO_LOCALES.map((locale) => ({ locale })); }

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSeoLocale(locale)) return {};
  const copy = COPY[locale];
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: `/${locale}/calculators`, languages: { ko: `${SITE_URL}/calculators`, en: `${SITE_URL}/en/calculators`, ja: `${SITE_URL}/ja/calculators` } },
    openGraph: { title: `${copy.title} | ABACUSBOX`, description: copy.description, url: `${SITE_URL}/${locale}/calculators`, type: "website", locale: locale === "en" ? "en_US" : "ja_JP" }
  };
}

export default async function LocalizedCalculatorsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSeoLocale(locale)) notFound();
  const copy = COPY[locale];
  return (
    <LanguageProvider initialLocale={locale}>
      <main lang={locale} className="mx-auto max-w-6xl px-4 py-10">
        <nav className="page-breadcrumb mb-5 flex gap-2 text-sm font-bold text-slate-500" aria-label="Breadcrumb"><Link href={`/${locale}`} className="hover:text-brand">{copy.home}</Link><span>/</span><span className="text-ink">{copy.title}</span></nav>
        <section className="directory-hero rounded-[28px] px-6 py-10 text-white shadow-panel md:px-8 md:py-12">
          <p className="text-sm font-extrabold text-brand">ABACUSBOX</p>
          <h1 className="mt-3 text-4xl font-extrabold">{copy.title}</h1>
          <p className="mt-4 max-w-3xl text-base font-medium leading-8 text-white/72">{copy.description}</p>
          <p className="mt-5 text-sm font-extrabold text-white/70">{calculators.length.toLocaleString(locale === "en" ? "en-US" : "ja-JP")} {copy.count}</p>
        </section>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {calculators.map((calculator) => {
            const presentation = getLocalizedCalculatorPresentation(calculator, locale);
            return <Link key={calculator.slug} href={`/${locale}/calculators/${calculator.slug}`} className="rounded-[22px] border border-line bg-white p-5 shadow-panel transition hover:-translate-y-1 hover:border-brand hover:shadow-float">
              <p className="text-xs font-extrabold text-brand">{presentation.category} · {presentation.badge}</p>
              <h2 className="mt-3 text-lg font-extrabold text-ink">{presentation.title}</h2>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{presentation.description}</p>
            </Link>;
          })}
        </div>
      </main>
    </LanguageProvider>
  );
}
