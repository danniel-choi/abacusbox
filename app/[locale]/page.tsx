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
  en: { title: "Free online calculators and practical tools", description: "Use practical calculators for salary, loans, tax, health, business, math, and everyday decisions. Review assumptions and related guides in one place.", eyebrow: "ABACUSBOX GLOBAL", action: "Browse calculators", featured: "Featured tools", language: "English" },
  ja: { title: "無料オンライン計算機と実用ツール", description: "給与、ローン、税金、健康、ビジネス、数学、日常の判断に使える計算機をまとめて利用できます。計算条件と関連ガイドも確認できます。", eyebrow: "ABACUSBOX GLOBAL", action: "計算機を見る", featured: "おすすめの計算機", language: "日本語" }
} as const;

function isSeoLocale(value: string): value is SeoLocale {
  return SEO_LOCALES.includes(value as SeoLocale);
}

export function generateStaticParams() {
  return SEO_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isSeoLocale(locale)) return {};
  const copy = COPY[locale];
  return {
    title: copy.title,
    description: copy.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ko: SITE_URL,
        en: `${SITE_URL}/en`,
        ja: `${SITE_URL}/ja`
      }
    },
    openGraph: { title: `${copy.title} | ABACUSBOX`, description: copy.description, url: `${SITE_URL}/${locale}`, type: "website", locale: locale === "en" ? "en_US" : "ja_JP" }
  };
}

export default async function LocalizedHomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSeoLocale(locale)) notFound();
  const copy = COPY[locale];
  const featured = calculators.slice(0, 12);

  return (
    <LanguageProvider initialLocale={locale}>
      <main lang={locale} className="mx-auto max-w-6xl px-4 py-10">
        <section className="home-hero rounded-[28px] px-6 py-12 text-white shadow-panel md:px-10 md:py-16">
          <p className="text-sm font-extrabold tracking-[0.16em] text-brand">{copy.eyebrow} · {copy.language}</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">{copy.title}</h1>
          <p className="mt-5 max-w-3xl text-base font-medium leading-8 text-white/72 md:text-lg">{copy.description}</p>
          <Link href={`/${locale}/calculators`} className="mt-8 inline-flex rounded-full bg-brand px-6 py-3 text-sm font-extrabold text-white transition hover:bg-[#029b72]">{copy.action} →</Link>
        </section>
        <section className="mt-8 rounded-[28px] border border-line bg-white p-6 shadow-panel md:p-8" aria-labelledby="localized-featured-title">
          <h2 id="localized-featured-title" className="text-2xl font-extrabold text-ink">{copy.featured}</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((calculator) => {
              const presentation = getLocalizedCalculatorPresentation(calculator, locale);
              return <Link key={calculator.slug} href={`/${locale}/calculators/${calculator.slug}`} className="rounded-[20px] border border-line bg-paper p-5 transition hover:-translate-y-0.5 hover:border-brand hover:bg-white">
                <p className="text-xs font-extrabold text-brand">{presentation.category}</p>
                <h3 className="mt-2 text-lg font-extrabold text-ink">{presentation.title}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{presentation.description}</p>
              </Link>;
            })}
          </div>
        </section>
      </main>
    </LanguageProvider>
  );
}
