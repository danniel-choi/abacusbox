"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { interpolate, SUPPORTED_LOCALES } from "@/lib/i18n";
import { calculators } from "@/lib/calculators";
import {
  CALCULATOR_GROUP_META,
  getCalculatorsByGroup,
  getFeaturedCalculators,
  getLocalizedGroupMeta,
} from "@/lib/calculator-directory";
import { getLatestBlogPosts } from "@/lib/content";
import { getLocalizedCalculatorPresentation } from "@/lib/calculator-i18n";
import { formatWon } from "@/lib/format";
import { hubContents, hubOrder } from "@/lib/hub-content";
import { AdSenseAd } from "@/components/AdSenseAd";
import { HomeBlogRoller } from "@/components/HomeBlogRoller";
import { Logo } from "@/components/Logo";
import { MarketIndicators } from "@/components/MarketIndicators";
import { RelatedSearchTags } from "@/components/RelatedSearchTags";
import { HomeFormulaCalculator } from "@/components/HomeFormulaCalculator";
import { FavoriteCalculatorsSection } from "@/components/FavoriteCalculatorsSection";
import { RecentCalculatorsSection } from "@/components/RecentCalculatorsSection";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { getFeaturedFortuneYear } from "@/lib/fortune-year";
import { getMinimumWageDefaultYear, getMinimumWageStandard } from "@/lib/minimum-wage";

const brandRelatedLinks: Array<{ href: string; label: string; eventName?: string }> = [
  { href: "/calculators", label: "계산의정석 계산기 모음" },
  { href: "/toolbox", label: "계산의정석 웹툴 모음", eventName: "toolbox_hub_click" },
  { href: "/calculators/minimum-wage", label: "최저임금 계산기" },
  { href: "/calculators/net-salary", label: "실수령액 계산기" },
  { href: "/calculators/severance", label: "퇴직금 계산기" },
  { href: "/calculators/loan-interest", label: "대출 이자 계산기" },
  { href: "/calculators/loan-dsr", label: "대출 DSR 계산기" },
  { href: "/calculators/monthly-home-cost", label: "월 주거비 계산기" },
  { href: "/calculators/mbti-compatibility", label: "MBTI 궁합 계산기" },
  { href: "/calculators/year-end-tax-settlement", label: "연말정산 계산기" },
  { href: "/calculators/lotto-probability", label: "복권 당첨 확률 계산기" },
  { href: "/calculators/lightning-strike-probability", label: "번개 맞을 확률 계산기" },
  { href: "/calculators/si-outsourcing-price", label: "SI 외주 개발 단가 계산기" },
  { href: "/calculators/lineage-classic-lucky-character", label: "리니지 클래식 축캐 계산기" },
  { href: "/side-income", label: "웹 부업·재테크 가이드" },
  { href: "/business", label: "사업자·B2B 계산기", eventName: "business_hub_click" },
  { href: "/resources/business-template", label: "사업자 마진 템플릿" },
  { href: "/business/widget-demo", label: "계산기 위젯 데모" },
  { href: "/calculators/revenue-goal-planner", label: "월 수익 목표 플래너" }
];

const laborFocusLinks = [
  { href: "/calculators/minimum-wage", title: "최저임금 계산기", description: "월급과 근로시간을 입력해 환산 시급을 확인" },
  { href: "/calculators/net-salary", title: "실수령액 계산기", description: "세전 급여와 공제 후 예상 수령액 비교" },
  { href: "/calculators/severance", title: "퇴직금 계산기", description: "평균임금과 근속기간으로 예상 퇴직금 계산" },
  { href: "/calculators/weekly-holiday", title: "주휴수당 계산기", description: "소정근로시간과 근무일을 기준으로 확인" },
  { href: "/calculators/unemployment", title: "실업급여 계산기", description: "수급 조건을 확인한 뒤 예상 금액 계산" }
];

export default function HomePage() {
  const { locale, t } = useLanguage();
  const minimumWageYear = getMinimumWageDefaultYear();
  const minimumWageStandard = getMinimumWageStandard(minimumWageYear);
  const featured = getFeaturedCalculators().slice(0, 4);
  const latestBlogPosts = getLatestBlogPosts(3);
  const groups = Object.entries(CALCULATOR_GROUP_META).map(([key]) => ({
    key,
    ...getLocalizedGroupMeta(locale, key as keyof typeof CALCULATOR_GROUP_META),
    count: getCalculatorsByGroup(key as keyof typeof CALCULATOR_GROUP_META).length
  }));

  return (
    <main className="home-page pb-4">
      <section className="home-hero bg-ink text-white">
        <div className="page-shell grid gap-10 pb-14 pt-10 md:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] md:items-center md:pb-20 md:pt-16">
          <div className="max-w-3xl">
            <p className="home-eyebrow mb-5 inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/10 px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-brand">
              <span className="h-2 w-2 rounded-full bg-brand shadow-[0_0_0_4px_rgba(2,181,133,0.16)]" />
              {interpolate(t("home.heroBadge"), { count: calculators.length })}
            </p>
            <h1 className="max-w-3xl text-[clamp(2.35rem,9vw,4.5rem)] font-extrabold leading-[1.08] tracking-[-0.06em] md:text-7xl">
              필요한 계산을<br />
              <span className="home-gradient-text">정확하고 쉽게.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base font-medium leading-7 text-white/68 md:mt-5 md:text-lg md:leading-8">
              계산의정석은 급여·금융·세금·건강·사업에 필요한 계산을 한곳에서 제공하고, 결과를 이해할 수 있는 기준과 설명까지 함께 보여드립니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="#directory" className="min-h-12 w-full rounded-full bg-brand px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#029b72] sm:w-auto">
                {t("home.findCalculator")}
              </Link>
              <Link href="/tarot" className="min-h-12 w-full rounded-full border border-white/15 px-5 py-3 text-sm font-extrabold text-white/88 transition hover:border-brand hover:text-brand sm:w-auto">
                오늘의 운세
              </Link>
              <Link href="/calculators/mbti-compatibility" className="min-h-12 w-full rounded-full border border-white/15 px-5 py-3 text-sm font-extrabold text-white/88 transition hover:border-brand hover:text-brand sm:w-auto">
                MBTI 궁합 보기
              </Link>
              <Link href="/calculators/net-salary" className="min-h-12 w-full rounded-full border border-white/15 px-5 py-3 text-sm font-extrabold text-white/88 transition hover:border-brand hover:text-brand sm:w-auto">
                연봉 실수령액
              </Link>
              <Link href="/calculators/loan-interest" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-extrabold leading-none text-white/88 transition hover:border-brand hover:text-brand sm:w-auto">
                대출 이자
              </Link>
              <Link href="/calculators/si-outsourcing-price" className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/15 px-5 py-3 text-sm font-extrabold leading-none text-white/88 transition hover:border-brand hover:text-brand sm:w-auto">
                SI 외주 단가 계산기
              </Link>
              <HomeFormulaCalculator trigger="desktop" />
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <HeroStat label={t("home.calculatorCount")} value={`${calculators.length}${t("directory.countCalculators")}`} />
              <HeroStat label={t("home.groupCount")} value={`${Object.keys(CALCULATOR_GROUP_META).length}${t("directory.countCalculators")}`} />
              <HeroStat label={t("home.supportedLanguages")} value={`${SUPPORTED_LOCALES.length}`} />
            </div>
          </div>
          <div className="grid gap-4 self-stretch">
            <div className="home-feature-panel rounded-[28px] border border-white/10 bg-white p-5 text-ink shadow-float md:p-6">
              <div className="mb-5 flex items-center justify-between">
                <Logo />
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-extrabold text-brand">{t("home.live")}</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <Metric label={interpolate(t("home.metricMinimumWage"), { year: minimumWageYear })} value={formatWon(minimumWageStandard.hourlyRate)} compact />
                <Metric label={t("home.metricMonthlyWage")} value={formatWon(minimumWageStandard.monthlyEquivalent209)} compact />
                <Metric label={t("home.supportedLanguages")} value={`${SUPPORTED_LOCALES.length}`} compact />
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-2">
                {featured.map((calculator) => {
                  const presentation = getLocalizedCalculatorPresentation(calculator, locale);
                  return <Link
                    key={calculator.slug}
                    href={`/calculators/${calculator.slug}`}
                    className="home-feature-card flex h-full flex-col justify-between rounded-2xl border border-line bg-paper px-4 py-4 text-left transition hover:border-brand hover:bg-white"
                  >
                    <p className="text-xs font-extrabold text-brand">{presentation.badge}</p>
                    <h3 className="mt-2 text-base font-extrabold text-ink">{presentation.title}</h3>
                    <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{presentation.audience}</p>
                    <span className="mt-4 text-xs font-extrabold text-brand">바로 계산 →</span>
                  </Link>
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {locale === "ko" && (
        <section className="page-shell py-3 md:py-4" aria-labelledby="home-seasonal-fortune-title">
          <div className="flex flex-col gap-5 rounded-[26px] border border-[#ead7be] bg-gradient-to-r from-[#211a1b] via-[#382624] to-[#4a2e28] p-5 text-white shadow-panel sm:p-6 md:flex-row md:items-center md:justify-between md:p-7">
            <div className="max-w-2xl">
              <p className="text-xs font-black tracking-[0.14em] text-[#f2c98e]">{getFeaturedFortuneYear()} NEW YEAR · 무료 운세</p>
              <h2 id="home-seasonal-fortune-title" className="mt-2 text-xl font-extrabold leading-tight sm:text-2xl">{getFeaturedFortuneYear()}년 운세, 궁금한 흐름부터 살펴보세요</h2>
              <p className="mt-2 text-sm font-medium leading-6 text-white/75">생년월일과 양력·음력 기준으로 분야별 신년운세나 12개월 토정비결 흐름을 확인할 수 있습니다. 결과는 재미·참고용 콘텐츠입니다.</p>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
              <Link
                href="/calculators/new-year-fortune"
                onClick={() => trackAnalyticsEvent("related_calculator_click", { calculator_slug: "new-year-fortune", source: "homepage_seasonal_fortune" })}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#e85d3f] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#d64e32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                신년운세 보기 <span aria-hidden="true" className="ml-2">→</span>
              </Link>
              <Link
                href="/calculators/tojeong-bigyeol"
                onClick={() => trackAnalyticsEvent("related_calculator_click", { calculator_slug: "tojeong-bigyeol", source: "homepage_seasonal_fortune" })}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/35 bg-white/5 px-5 py-3 text-sm font-extrabold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                토정비결 보기
              </Link>
            </div>
          </div>
        </section>
      )}

      <FavoriteCalculatorsSection />
      <RecentCalculatorsSection />

      <section className="page-shell py-2 md:py-3">
        <div className="overflow-hidden rounded-[28px] border border-brand/20 bg-gradient-to-br from-[#e9fbf5] via-white to-[#eef3ff] p-6 shadow-panel md:p-7">
          <p className="text-sm font-extrabold text-brand">{t("home.indicatorEyebrow")}</p>
          <h2 className="mt-2 text-2xl font-extrabold leading-tight text-ink md:text-3xl">{t("home.indicatorTitle")}</h2>
          <p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-slate-600 md:text-base">{t("home.indicatorDescription")}</p>
          <div className="mt-6">
            <MarketIndicators />
          </div>
        </div>
      </section>

      <section className="page-shell py-2 md:py-3" aria-labelledby="labor-focus-title">
        <div className="rounded-[28px] border border-line bg-white p-6 shadow-panel md:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-sm font-extrabold text-brand">급여·노무 계산기 모음</p>
              <h2 id="labor-focus-title" className="mt-2 text-2xl font-extrabold leading-tight text-ink md:text-3xl">월급부터 퇴직까지, 필요한 계산을 한 흐름으로 확인하세요.</h2>
              <p className="mt-3 text-sm font-medium leading-7 text-slate-600 md:text-base">
                최저임금 충족 여부를 확인한 뒤 실수령액, 주휴수당, 퇴직금, 실업급여를 이어서 비교할 수 있습니다. 계산 결과는 참고용이며 실제 정산과 수급 판단은 공식기관 기준을 함께 확인하세요.
              </p>
            </div>
            <Link href="/labor" className="shrink-0 rounded-full bg-ink px-5 py-3 text-sm font-extrabold text-white transition hover:bg-brand">급여·노무 허브 보기</Link>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {laborFocusLinks.map((item, index) => (
              <Link key={item.href} href={item.href} className="home-card rounded-2xl border border-line bg-paper p-4 transition hover:-translate-y-0.5 hover:border-brand hover:bg-white">
                <span className="text-xs font-black text-brand">0{index + 1}</span>
                <h3 className="mt-2 text-base font-extrabold text-ink">{item.title}</h3>
                <p className="mt-2 text-xs font-semibold leading-5 text-slate-500">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-2 md:py-3">
        <AdSenseAd placement="top" />
      </section>

      <section id="directory" className="page-shell py-2 md:py-3">
        <div className="rounded-[28px] border border-line bg-white p-5 shadow-panel md:p-6">
          <div className="section-heading mb-4">
            <div>
            <p className="text-sm font-extrabold text-brand">{t("home.directoryEyebrow")}</p>
              <h2 className="mt-1 text-xl font-extrabold text-ink md:text-2xl">{t("home.directoryTitle")}</h2>
            </div>
            <Link href="/calculators" className="text-sm font-extrabold text-brand transition hover:text-ink">
              {t("home.viewAll")}
            </Link>
          </div>
          <div className="grid gap-3 xl:grid-cols-6">
            {groups.map((group) => (
              <Link
                key={group.key}
                href={`/calculators?group=${group.key}`}
                className="flex h-full rounded-[22px] border border-line bg-paper px-4 py-4 text-left transition hover:border-brand hover:bg-white"
              >
                <div className="flex w-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-extrabold text-brand">
                      {group.icon} {group.label}
                    </p>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-slate-600">{group.count}{t("directory.countCalculators")}</span>
                  </div>
                  <p className="text-sm font-medium leading-6 text-slate-600">{group.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-6 rounded-2xl border border-brand/15 bg-brand/5 px-4 py-4">
            <p className="text-sm font-extrabold text-ink">계산의정석 계산기 빠른 검색</p>
            <p className="mt-1 text-sm font-medium leading-6 text-slate-600">
              계산의 정석에서 찾는 무료 온라인 계산기와 생활 계산기 모음을 분야별로 바로 확인하세요.
            </p>
            <nav aria-label="계산의정석 주요 계산기" className="mt-3 flex flex-wrap gap-2">
              {brandRelatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    if (link.eventName) trackAnalyticsEvent(link.eventName, { source: "homepage_related_links" });
                  }}
                  className="rounded-full border border-line bg-white px-3 py-2 text-xs font-extrabold text-brand transition hover:border-brand hover:text-ink"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-4">
            <RelatedSearchTags />
          </div>
        </div>
      </section>

      <section className="page-shell section-shell">
        <div className="section-heading mb-6">
          <div>
            <p className="text-sm font-extrabold text-brand">{t("home.guideEyebrow")}</p>
            <h2 className="mt-2 text-2xl font-extrabold leading-tight text-ink md:text-3xl">{t("home.guideTitle")}</h2>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {hubOrder.slice(0, 6).map((key) => {
            const hub = hubContents[key];
            return (
              <Link
                key={hub.key}
                href={hub.path}
                className="home-card rounded-[24px] border border-line bg-white p-6 shadow-panel transition hover:-translate-y-1 hover:border-brand hover:shadow-float"
              >
                <p className="text-sm font-extrabold text-brand">{hub.eyebrow}</p>
                <h3 className="mt-3 text-xl font-extrabold text-ink">{hub.title}</h3>
                <p className="mt-3 text-sm font-medium leading-7 text-slate-600">{hub.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="page-shell py-2 md:py-3">
        <AdSenseAd placement="bottom" />
      </section>

      <section className="page-shell grid gap-6 pb-16">
        <div className="rounded-[28px] border border-line bg-white p-6 shadow-panel">
          <div className="section-heading">
            <div>
              <p className="text-sm font-extrabold text-brand">{t("home.blogEyebrow")}</p>
              <h2 className="mt-2 text-2xl font-extrabold leading-tight md:text-3xl text-ink">{t("home.blogTitle")}</h2>
            </div>
            <Link href="/blog" className="text-sm font-extrabold text-brand">
              {t("home.viewAll")}
            </Link>
          </div>
          <HomeBlogRoller posts={latestBlogPosts} />
        </div>
      </section>

      <section className="page-shell pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 py-4 shadow-panel">
          <p className="text-sm font-semibold text-slate-600">{t("home.trustDescription")}</p>
          <nav aria-label="사이트 안내" className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-extrabold text-brand">
            <Link href="/resources" className="transition hover:text-ink">{t("home.checkSources")}</Link>
            <Link href="/editorial-policy" className="transition hover:text-ink">{t("home.policy")}</Link>
            <Link href="/privacy" className="transition hover:text-ink">{t("home.privacy")}</Link>
            <Link href="/contact" className="transition hover:text-ink">{t("home.contact")}</Link>
          </nav>
        </div>
      </section>
    </main>
  );
}

function Metric({ label, value, compact = false }: { label: string; value: string; compact?: boolean }) {
  return (
    <div className={`rounded-2xl border border-line bg-white px-4 ${compact ? "py-4" : "py-4"}`}>
      <span className="block text-sm font-bold text-slate-500">{label}</span>
      <strong className={`mt-2 block font-extrabold text-ink ${compact ? "text-lg leading-6" : "text-xl"}`}>{value}</strong>
    </div>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-4">
      <p className="text-sm font-bold text-white/60">{label}</p>
      <p className="mt-2 text-2xl font-extrabold text-white">{value}</p>
    </div>
  );
}
