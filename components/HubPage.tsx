"use client";

import Link from "next/link";
import Image from "next/image";
import { AdSenseAd } from "@/components/AdSenseAd";
import { useLanguage } from "@/components/LanguageProvider";
import { getCalculatorsByGroup } from "@/lib/calculator-directory";
import { getLocalizedCalculatorPresentation } from "@/lib/calculator-i18n";
import { getLocalizedBlogPresentation } from "@/lib/blog-i18n";
import { calculators, type CalculatorConfig } from "@/lib/calculators";
import { blogPosts, type BlogPost } from "@/lib/content";
import type { HubContent } from "@/lib/hub-content";
import { getLocalizedHubContent } from "@/lib/hub-i18n";
import { SITE_URL } from "@/lib/constants";
import { getFeaturedFortuneYear } from "@/lib/fortune-year";
import { trackAnalyticsEvent } from "@/lib/analytics";

export function HubPage({ hub }: { hub: HubContent }) {
  const { locale, t } = useLanguage();
  const localizedHub = getLocalizedHubContent(hub, locale);
  const groupCalculators = getCalculatorsByGroup(hub.group);
  const featured = hub.featuredSlugs
    .map((slug) => calculators.find((calculator) => calculator.slug === slug))
    .filter((calculator): calculator is CalculatorConfig => Boolean(calculator));
  const posts = hub.blogSlugs
    .map((slug) => blogPosts.find((post) => post.slug === slug))
    .filter((post): post is BlogPost => Boolean(post));
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: localizedHub.title,
    description: localizedHub.description,
    url: `${SITE_URL}${hub.path}`,
    isPartOf: {
      "@type": "WebSite",
      name: "계산의정석",
      url: SITE_URL
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: featured.length,
      itemListElement: featured.map((calculator, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: calculator.title,
        url: `${SITE_URL}/calculators/${calculator.slug}`
      }))
    }
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: localizedHub.title, item: `${SITE_URL}${hub.path}` }
    ]
  };

  return (
    <main className="hub-page mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <nav className="page-breadcrumb mb-5 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-500" aria-label="현재 위치">
        <Link href="/" className="transition hover:text-brand">홈</Link>
        <span aria-hidden="true" className="text-slate-300">/</span>
        <span className="text-ink">{localizedHub.title}</span>
      </nav>
      <section className="hub-hero rounded-[28px] bg-ink px-6 py-10 text-white shadow-panel md:px-8 md:py-12">
        <p className="text-sm font-extrabold text-brand">{localizedHub.eyebrow}</p>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight md:text-5xl">{localizedHub.title}</h1>
        <p className="mt-4 max-w-3xl text-sm font-medium leading-7 text-white/72 md:text-base">{localizedHub.description}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href={`/calculators?group=${hub.group}`} className="rounded-full bg-brand px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#029b72]">
            {t("hub.calculators")}
          </Link>
          <Link href="/blog" className="rounded-full border border-white/15 px-5 py-3 text-sm font-extrabold text-white/88 transition hover:border-brand hover:text-brand">
            {t("hub.relatedBlog")}
          </Link>
        </div>
      </section>

      {hub.key === "saju" && locale === "ko" && (
        <section className="mt-6 overflow-hidden rounded-[28px] border border-[#ead7be] bg-[#211a1b] shadow-panel" aria-labelledby="new-year-fortune-title">
          <div className="relative isolate min-h-[420px] overflow-hidden sm:min-h-[360px]">
            <Image
              src="/saju-newyear-2027.jpg"
              alt="한옥 창 너머 붉은 해가 떠오르는 새해 풍경"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1152px"
              className="z-0 object-cover object-[58%_center]"
            />
            <div className="absolute inset-0 z-[1] bg-gradient-to-r from-[#11151d]/95 via-[#11151d]/80 to-[#11151d]/15" />
            <div className="relative z-10 flex min-h-[420px] max-w-3xl flex-col justify-center px-6 py-8 text-white sm:min-h-[360px] sm:px-10 md:px-12">
              <p className="text-xs font-black tracking-[0.16em] text-[#f2c98e]">{getFeaturedFortuneYear()} NEW YEAR · 무료 운세</p>
              <h2 id="new-year-fortune-title" className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                {getFeaturedFortuneYear()}년, 새해의 흐름을 먼저 살펴보세요
              </h2>
              <p className="mt-4 max-w-xl text-sm font-medium leading-7 text-white/80 sm:text-base">
                생년월일을 입력해 분야별 신년운세를 보거나, 12개월 토정비결 흐름을 확인해 보세요. 결과는 한 해 계획을 돌아보는 재미·참고용 콘텐츠입니다.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-white/85" aria-label="이용 안내">
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">무료 이용</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">회원가입 없이</span>
                <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5">양력·음력 선택</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/calculators/new-year-fortune" onClick={() => trackSajuFortuneChoice("new-year-fortune", "hero_primary")} className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#e85d3f] px-5 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#d64e32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  {getFeaturedFortuneYear()} 신년운세 무료로 보기 <span aria-hidden="true" className="ml-2">→</span>
                </Link>
                <Link href="/calculators/tojeong-bigyeol" onClick={() => trackSajuFortuneChoice("tojeong-bigyeol", "hero_secondary")} className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/55 bg-white/10 px-5 py-3 text-sm font-extrabold text-white backdrop-blur transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                  {getFeaturedFortuneYear()} 토정비결 확인하기
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 bg-[#171a20] p-4 sm:p-6">
            <p className="text-xs font-extrabold tracking-wide text-[#f2c98e]">PICK YOUR READING</p>
            <h3 className="mt-1.5 text-lg font-extrabold text-white sm:text-xl">어떤 운세가 가장 궁금하세요?</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <SeasonalFortuneChoice
                href="/calculators/new-year-fortune"
                slug="new-year-fortune"
                source="choice_overall"
                eyebrow="한 해 전체 흐름"
                title={`${getFeaturedFortuneYear()} 신년운세`}
                text="종합 흐름과 금전·일·관계 키워드를 한 번에 살펴보세요."
                action="분야별 운세 보기"
                featured
              />
              <SeasonalFortuneChoice
                href="/calculators/tojeong-bigyeol"
                slug="tojeong-bigyeol"
                source="choice_monthly"
                eyebrow="1월부터 12월까지"
                title={`${getFeaturedFortuneYear()} 토정비결`}
                text="월별 흐름과 상대적으로 좋은 달, 점검할 달을 확인하세요."
                action="월별 흐름 보기"
              />
              <SeasonalFortuneChoice
                href="/calculators/samjae-calculator"
                slug="samjae-calculator"
                source="choice_samjae"
                eyebrow="띠와 확인 연도 선택"
                title="삼재·띠 확인"
                text="출생 연도와 조회 연도를 넣어 해당 연도의 삼재 여부를 살펴보세요."
                action="내 조건 확인하기"
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-3 text-xs font-bold text-white/65">
              <Link href="/calculators/korean-zodiac" onClick={() => trackSajuFortuneChoice("korean-zodiac", "quick_link")} className="transition hover:text-white">내 띠 계산 →</Link>
              <Link href="/calculators/yearly-fortune-keyword" onClick={() => trackSajuFortuneChoice("yearly-fortune-keyword", "quick_link")} className="transition hover:text-white">올해 운세 키워드 →</Link>
              <span>양력·음력 생년월일 기준을 확인하세요.</span>
            </div>
          </div>
          <p className="bg-[#171a20] px-5 pb-5 text-xs font-medium leading-5 text-white/60 sm:px-6">
            {getFeaturedFortuneYear() === 2027 ? "2027년 설날(음력 1월 1일)은 2월 7일입니다." : `${getFeaturedFortuneYear()}년 설날 날짜는 한국천문연구원 달력자료에서 확인하세요.`} 양력·음력 생일 기준을 확인하고 원하는 조회 연도를 선택하세요. <a href={getFeaturedFortuneYear() === 2027 ? "https://www.kasa.go.kr/bbs/BBSMSTR_000000000018/B000000003234Li6nD2.do" : `https://astro.kasi.re.kr/life/post/calendardata?year=${getFeaturedFortuneYear()}`} target="_blank" rel="noreferrer" className="font-bold text-[#f2c98e] underline underline-offset-2">{getFeaturedFortuneYear() === 2027 ? "우주항공청 2027년 월력요항" : `한국천문연구원 ${getFeaturedFortuneYear()}년 달력자료`} ↗</a> 운세는 미래를 보장하지 않는 참고 콘텐츠입니다.
          </p>
        </section>
      )}

      {hub.key === "saju" && locale === "ko" && (
        <section className="mt-6 rounded-[28px] border border-line bg-white p-6 shadow-panel md:p-8" aria-labelledby="saju-fortune-faq-title">
          <p className="text-sm font-extrabold text-brand">시작하기 전에</p>
          <h2 id="saju-fortune-faq-title" className="mt-2 text-2xl font-extrabold text-ink">새해 운세, 이렇게 골라 보세요</h2>
          <dl className="mt-5 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-paper p-5">
              <dt className="font-extrabold leading-6 text-ink">신년운세와 토정비결 중 무엇부터 볼까요?</dt>
              <dd className="mt-2 text-sm font-medium leading-6 text-slate-600">분야별 키워드와 연간 흐름이 궁금하면 신년운세를, 1월부터 12월까지의 흐름을 살펴보고 싶다면 토정비결을 선택하세요.</dd>
            </div>
            <div className="rounded-2xl border border-line bg-paper p-5">
              <dt className="font-extrabold leading-6 text-ink">음력 생일도 입력할 수 있나요?</dt>
              <dd className="mt-2 text-sm font-medium leading-6 text-slate-600">두 계산기에서 양력·음력 기준을 선택할 수 있습니다. 음력 생일은 평달인지 윤달인지 확인해 입력하세요.</dd>
            </div>
            <div className="rounded-2xl border border-line bg-paper p-5">
              <dt className="font-extrabold leading-6 text-ink">결과가 미래를 확정해 주나요?</dt>
              <dd className="mt-2 text-sm font-medium leading-6 text-slate-600">아닙니다. 전통 운세 형식을 단순화한 재미·참고용 결과입니다. 재정·건강·진로의 중요한 결정은 실제 정보와 전문가 조언을 함께 확인하세요.</dd>
            </div>
          </dl>
        </section>
      )}

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {localizedHub.sections.map((section) => (
          <article key={section.title} className="rounded-[24px] border border-line bg-white p-6 shadow-panel">
            <h2 className="text-lg font-extrabold leading-7 text-ink">{section.title}</h2>
            <p className="mt-3 text-sm font-medium leading-7 text-slate-600">{section.body}</p>
          </article>
        ))}
      </section>

      {hub.key === "real-estate" && <RealEstateDecisionGuide />}

      {hub.key === "labor" && (
        <section className="mt-8 rounded-[28px] border border-brand/20 bg-brand/5 p-6 shadow-panel md:p-7" aria-labelledby="labor-start-title">
          <p className="text-sm font-extrabold text-brand">급여·노무 계산 순서</p>
          <h2 id="labor-start-title" className="mt-2 text-2xl font-extrabold text-ink">어떤 계산기부터 사용해야 할까요?</h2>
          <p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-slate-600">
            먼저 임금 기준과 근로시간을 확인하고, 세전·세후 급여를 구분한 뒤 퇴직·휴가·고용보험 항목을 각각 계산하면 결과를 해석하기 쉽습니다.
          </p>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <StepCard number="01" title="임금 기준 확인" text="최저임금과 월급, 소정근로시간을 먼저 비교합니다." href="/calculators/minimum-wage" label="최저임금 계산기" />
            <StepCard number="02" title="급여명세서 비교" text="세전 급여와 4대 보험·소득세 공제 후 금액을 나눠 봅니다." href="/calculators/net-salary" label="실수령액 계산기" />
            <StepCard number="03" title="퇴직·고용 조건 확인" text="근속기간과 수급 요건을 확인한 뒤 예상 금액을 계산합니다." href="/calculators/severance" label="퇴직금 계산기" />
          </div>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-extrabold text-brand">
            <a href="https://www.moel.go.kr" target="_blank" rel="noreferrer">고용노동부 공식 안내 ↗</a>
            <a href="https://www.law.go.kr" target="_blank" rel="noreferrer">국가법령정보센터 ↗</a>
            <a href="https://www.ei.go.kr" target="_blank" rel="noreferrer">고용보험 공식 안내 ↗</a>
          </div>
        </section>
      )}

      <div className="mt-8">
        <AdSenseAd placement="top" />
      </div>

      <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(280px,0.65fr)]">
        <div className="rounded-[28px] border border-line bg-white p-6 shadow-panel">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold text-brand">{t("hub.featured")}</p>
              <h2 className="mt-2 text-2xl font-extrabold text-ink">{t("hub.featuredTitle")}</h2>
            </div>
            <Link href={`/calculators?group=${hub.group}`} className="text-sm font-extrabold text-brand">
              {groupCalculators.length}{t("hub.allCount")}
            </Link>
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {featured.map((calculator) => {
              const presentation = getLocalizedCalculatorPresentation(calculator, locale);
              return <Link
                key={calculator.slug}
                href={`/calculators/${calculator.slug}`}
                className="rounded-[22px] border border-line bg-paper p-5 transition hover:border-brand hover:bg-white"
              >
                <p className="text-xs font-extrabold text-brand">{presentation.badge}</p>
                <h3 className="mt-2 text-lg font-extrabold text-ink">{presentation.title}</h3>
                <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{presentation.description}</p>
              </Link>
            })}
          </div>
        </div>

        <aside className="rounded-[28px] bg-navy p-6 text-white shadow-panel">
          <p className="text-sm font-extrabold text-brand">{t("hub.checklist")}</p>
          <h2 className="mt-2 text-2xl font-extrabold">{t("hub.checklistTitle")}</h2>
          <div className="mt-5 grid gap-3">
            {localizedHub.checklist.map((item) => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/6 px-4 py-4 text-sm font-semibold leading-6 text-white/82">
                {item}
              </div>
            ))}
          </div>
        </aside>
      </section>

      <div className="mt-8">
        <AdSenseAd placement="bottom" />
      </div>

      <section className="mt-8 rounded-[28px] border border-line bg-white p-6 shadow-panel">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-brand">{t("hub.related")}</p>
            <h2 className="mt-2 text-2xl font-extrabold text-ink">{t("hub.relatedTitle")}</h2>
          </div>
          <Link href="/blog" className="text-sm font-extrabold text-brand">
            {t("hub.blogAll")}
          </Link>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {posts.map((post) => (
            (() => {
              const presentation = getLocalizedBlogPresentation(post, locale);
              return (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="rounded-[22px] border border-line bg-paper p-5 transition hover:border-brand hover:bg-white"
            >
              <p className="text-xs font-extrabold text-brand">{presentation.category}</p>
              <h3 className="mt-2 text-lg font-extrabold leading-7 text-ink">{presentation.title}</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{presentation.excerpt}</p>
            </Link>
              );
            })()
          ))}
        </div>
      </section>
    </main>
  );
}

function trackSajuFortuneChoice(calculatorSlug: string, source: string) {
  trackAnalyticsEvent("related_calculator_click", {
    calculator_slug: calculatorSlug,
    source: `saju_fortune_${source}`
  });
}

function SeasonalFortuneChoice({
  href,
  slug,
  source,
  eyebrow,
  title,
  text,
  action,
  featured = false
}: {
  href: string;
  slug: string;
  source: string;
  eyebrow: string;
  title: string;
  text: string;
  action: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={() => trackSajuFortuneChoice(slug, source)}
      className={`group flex min-h-40 flex-col rounded-2xl border p-4 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:p-5 ${featured ? "border-[#f2c98e]/55 bg-[#f2c98e]/10 hover:bg-[#f2c98e]/15" : "border-white/12 bg-white/5 hover:border-[#f2c98e]/60 hover:bg-white/10"}`}
    >
      <p className="text-[11px] font-extrabold tracking-wide text-[#f2c98e]">{eyebrow}</p>
      <h4 className="mt-2 text-base font-extrabold text-white sm:text-lg">{title}</h4>
      <p className="mt-2 text-xs font-medium leading-5 text-white/70 sm:text-sm">{text}</p>
      <span className="mt-auto inline-flex items-center pt-4 text-xs font-extrabold text-white sm:text-sm">{action}<span aria-hidden="true" className="ml-2 text-[#f2c98e] transition group-hover:translate-x-1">→</span></span>
    </Link>
  );
}

function StepCard({ number, title, text, href, label }: { number: string; title: string; text: string; href: string; label: string }) {
  return (
    <Link href={href} className="rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand">
      <span className="text-xs font-black text-brand">{number}</span>
      <h3 className="mt-2 text-base font-extrabold text-ink">{title}</h3>
      <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{text}</p>
      <span className="mt-3 block text-xs font-extrabold text-brand">{label} →</span>
    </Link>
  );
}

function RealEstateDecisionGuide() {
  const stages = [
    { label: "매수", title: "집을 살 때", text: "취득세·중개보수·대출 한도와 내 자금으로 가능한 매수가를 먼저 확인하세요.", links: [{ href: "/calculators/real-estate-acquisition-tax", label: "취득세" }, { href: "/calculators/real-estate-brokerage-fee", label: "중개보수" }, { href: "/calculators/loan-dsr", label: "대출 한도" }] },
    { label: "매도", title: "집을 팔 때", text: "양도차익, 공제, 남은 대출과 비용을 빼고 실제 손에 남는 금액을 비교하세요.", links: [{ href: "/calculators/capital-gains-tax", label: "양도소득세" }, { href: "/calculators/loan-prepayment", label: "대출 상환" }, { href: "/calculators/real-estate-brokerage-fee", label: "중개보수" }] },
    { label: "보유", title: "집을 보유할 때", text: "재산세와 대출이자, 관리·수선비를 연간·월간 현금흐름으로 환산하세요.", links: [{ href: "/calculators/property-tax", label: "재산세" }, { href: "/calculators/loan-interest", label: "대출 이자" }, { href: "/calculators/rental-property-roi", label: "임대수익률" }] },
    { label: "임대", title: "전세·월세를 고를 때", text: "보증금의 기회비용과 월세, 전환율, 대출이자를 같은 기간으로 비교하세요.", links: [{ href: "/calculators/jeonse-vs-monthly-rent", label: "전세 vs 월세" }, { href: "/calculators/rental-property-roi", label: "임대 현금흐름" }, { href: "/calculators/loan-interest", label: "대출 이자" }] }
  ];

  return (
    <>
      <section className="mt-8 rounded-[28px] border border-brand/20 bg-brand/5 p-6 shadow-panel md:p-7" aria-labelledby="real-estate-stages-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-brand">부동산 의사결정 단계</p>
            <h2 id="real-estate-stages-title" className="mt-2 text-2xl font-extrabold text-ink">지금 상황에 맞는 계산기부터 시작하세요.</h2>
          </div>
          <Link href="/calculators?group=loan" className="text-sm font-extrabold text-brand">전체 계산기 보기 →</Link>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {stages.map((stage) => (
            <article key={stage.label} className="rounded-[22px] border border-line bg-white p-5">
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-extrabold text-white">{stage.label}</span>
              <h3 className="mt-4 text-lg font-extrabold text-ink">{stage.title}</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{stage.text}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {stage.links.map((link) => <Link key={link.href} href={link.href} className="rounded-full border border-brand/30 px-3 py-1.5 text-xs font-extrabold text-brand transition hover:bg-brand hover:text-white">{link.label} ↗</Link>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-[28px] bg-navy p-6 text-white shadow-panel md:p-7" aria-labelledby="real-estate-categories-title">
        <p className="text-sm font-extrabold text-brand">PROPERTY TOOLKIT</p>
        <h2 id="real-estate-categories-title" className="mt-2 text-2xl font-extrabold">목적별 부동산 계산기</h2>
        <p className="mt-3 max-w-3xl text-sm font-medium leading-7 text-white/70">거래비용, 세금, 대출, 전월세를 목적별로 나누어 필요한 도구를 빠르게 찾을 수 있습니다.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <PropertyCategory title="거래비용" items={["/calculators/real-estate-acquisition-tax|취득세", "/calculators/real-estate-brokerage-fee|중개보수", "/calculators/moving-cost|이사 비용"]} />
          <PropertyCategory title="보유·매도" items={["/calculators/capital-gains-tax|양도소득세", "/calculators/property-tax|재산세", "/calculators/loan-prepayment|중도상환"]} />
          <PropertyCategory title="대출계획" items={["/calculators/loan-dsr|DSR·LTV", "/calculators/loan-interest|대출이자", "/calculators/refinance-calculator|대환 손익"]} />
          <PropertyCategory title="임대·전세" items={["/calculators/jeonse-vs-monthly-rent|전세 vs 월세", "/calculators/rental-property-roi|임대수익률", "/calculators/housing-subscription|청약"]} />
        </div>
      </section>

      <section className="mt-8 rounded-[28px] border border-line bg-white p-6 shadow-panel md:p-7" aria-labelledby="real-estate-sources-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div><p className="text-sm font-extrabold text-brand">기준과 신뢰도</p><h2 id="real-estate-sources-title" className="mt-2 text-2xl font-extrabold text-ink">결과와 근거를 함께 확인하세요.</h2></div>
          <Link href="/resources" className="text-sm font-extrabold text-brand">참고 사이트 전체 보기 →</Link>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <a href="https://www.law.go.kr" target="_blank" rel="noreferrer" className="rounded-2xl border border-line bg-paper p-4 transition hover:border-brand"><strong className="text-sm text-brand">국가법령정보센터 ↗</strong><p className="mt-2 text-sm font-semibold leading-6 text-slate-600">취득세·양도소득세 등 적용 법령과 개정 이력을 확인합니다.</p></a>
          <a href="https://www.nts.go.kr" target="_blank" rel="noreferrer" className="rounded-2xl border border-line bg-paper p-4 transition hover:border-brand"><strong className="text-sm text-brand">국세청 ↗</strong><p className="mt-2 text-sm font-semibold leading-6 text-slate-600">양도소득세 신고 안내와 주택 관련 세금 자료를 확인합니다.</p></a>
          <a href="https://www.fsc.go.kr" target="_blank" rel="noreferrer" className="rounded-2xl border border-line bg-paper p-4 transition hover:border-brand"><strong className="text-sm text-brand">금융위원회 ↗</strong><p className="mt-2 text-sm font-semibold leading-6 text-slate-600">DSR·대출 규제와 금융 정책의 공식 안내를 확인합니다.</p></a>
        </div>
        <p className="mt-5 text-sm font-semibold leading-6 text-slate-500">계산 결과는 입력값과 일반적인 기준에 따른 참고용 예상치입니다. 신고·계약·대출 실행 전에는 적용 기준일과 개인별 요건을 다시 확인하세요.</p>
      </section>
    </>
  );
}

function PropertyCategory({ title, items }: { title: string; items: string[] }) {
  return <div className="rounded-[22px] border border-white/10 bg-white/6 p-5"><h3 className="text-base font-extrabold text-white">{title}</h3><div className="mt-4 grid gap-2">{items.map((item) => { const [href, label] = item.split("|"); return <Link key={href} href={href} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-bold text-white/80 transition hover:border-brand hover:text-brand">{label} <span className="text-brand">→</span></Link>; })}</div></div>;
}
