import type { Metadata } from "next";
import Link from "next/link";
import { AdSenseAd } from "@/components/AdSenseAd";
import { CalculatorDirectoryClient } from "@/components/CalculatorDirectoryClient";
import { LocalizedDirectoryIntro } from "@/components/LocalizedDirectoryIntro";
import { RelatedSearchTags } from "@/components/RelatedSearchTags";
import { calculators } from "@/lib/calculators";
import { SITE_URL } from "@/lib/constants";

const discoveryLinks = [
  { href: "/calculators/net-salary", title: "연봉 실수령액 계산기", description: "세전 연봉과 공제 후 예상 월급을 비교합니다." },
  { href: "/calculators/loan-dsr", title: "대출 DSR 계산기", description: "소득과 부채를 기준으로 상환 부담을 확인합니다." },
  { href: "/calculators/mbti-compatibility", title: "MBTI 궁합 계산기", description: "남녀 MBTI를 선택해 관계 특징을 비교합니다." },
  { href: "/calculators/revenue-goal-planner", title: "월 수익 목표 플래너", description: "광고·상품·B2B 목표를 나눠 운영 계획을 세웁니다." },
  { href: "/calculators/minimum-wage", title: "최저임금 계산기", description: "근로시간과 월급을 기준으로 최저임금 충족 여부를 확인합니다." },
  { href: "/calculators/severance", title: "퇴직금 계산기", description: "근속기간과 평균임금을 바탕으로 예상 금액을 계산합니다." }
];

const priorityFlows = [
  {
    title: "월급·퇴직 흐름",
    description: "급여가 최저임금 기준을 충족하는지 확인한 뒤 실수령액과 퇴직 관련 금액을 이어서 점검합니다.",
    links: [
      ["/calculators/minimum-wage", "최저임금 계산기"],
      ["/calculators/net-salary", "연봉 실수령액"],
      ["/calculators/severance", "퇴직금 계산기"]
    ]
  },
  {
    title: "대출·부동산 흐름",
    description: "대출 가능 범위, 월 상환액, 대환 비용과 부동산 취득 비용을 한 흐름으로 비교합니다.",
    links: [
      ["/calculators/loan-dsr", "DSR·LTV 계산기"],
      ["/calculators/loan-interest", "대출 이자 계산기"],
      ["/calculators/real-estate-acquisition-tax", "취득세 계산기"]
    ]
  },
  {
    title: "세금·연말정산 흐름",
    description: "월급에서 빠지는 세금과 연간 정산, 사업·자산 관련 세금을 구분해 확인합니다.",
    links: [
      ["/calculators/earned-income-tax", "근로소득세"],
      ["/calculators/year-end-tax-settlement", "연말정산 환급액"],
      ["/calculators/comprehensive-income-tax", "종합소득세"]
    ]
  },
  {
    title: "투자·수익률 흐름",
    description: "투입금과 수익률을 계산한 뒤 평균매입단가와 장기 복리 시나리오를 비교합니다.",
    links: [
      ["/calculators/stock-return", "주식 수익률"],
      ["/calculators/stock-average-price", "주식 물타기"],
      ["/calculators/compound-interest", "복리 계산기"]
    ]
  },
  {
    title: "건강·운동 흐름",
    description: "체중 지표와 기초대사량을 확인하고 섭취량·운동 목표를 함께 조정합니다.",
    links: [
      ["/calculators/bmi", "BMI 계산기"],
      ["/calculators/bmr-calculator", "기초대사량"],
      ["/calculators/calorie-calculator", "칼로리 계산기"]
    ]
  },
  {
    title: "수학·과학 학습 흐름",
    description: "기본 수식에서 지수·로그·방정식, 전기·과학 계산으로 확장해 풀이 과정을 확인합니다.",
    links: [
      ["/calculators/four-function-calculator", "기본 수식 계산기"],
      ["/calculators/power-calculator", "거듭제곱 계산기"],
      ["/calculators/current-voltage-calculator", "전류·전압 계산기"]
    ]
  }
];

const directoryFaqs = [
  {
    question: "계산의정석에서는 어떤 계산기를 사용할 수 있나요?",
    answer: "연봉·실수령액·퇴직금·대출이자·세금·부동산·투자·건강·날짜·수학·과학·게임 등 입력 목적에 맞는 무료 온라인 계산기를 분야별로 찾을 수 있습니다. 계산기마다 입력값, 공식, 주의사항과 관련 도구를 함께 제공합니다."
  },
  {
    question: "계산 결과는 실제 금액과 항상 같나요?",
    answer: "계산 결과는 입력 조건과 페이지에 표시된 기준을 바탕으로 한 참고값입니다. 세금·급여·대출·건강처럼 개인 조건이나 적용 시점에 따라 달라지는 항목은 공식 기관 자료와 실제 명세서·계약 조건을 함께 확인해야 합니다."
  },
  {
    question: "원하는 계산기를 빠르게 찾는 방법은 무엇인가요?",
    answer: "계산기 목록에서 이름이나 키워드로 검색하고, 급여·금융·세금·건강·생활·수학·과학·게임 등 카테고리 필터를 사용할 수 있습니다. 목적별 추천 흐름은 함께 확인하면 다음에 필요한 계산기로 바로 이동할 수 있습니다."
  },
  {
    question: "모바일에서도 계산기를 사용할 수 있나요?",
    answer: "대부분의 계산기는 모바일 화면에 맞춰 입력 폼과 결과 영역을 제공하며, 별도 설치 없이 브라우저에서 사용할 수 있습니다. 숫자 입력 전에는 단위와 적용 기준을 먼저 확인하는 것이 좋습니다."
  }
];

export const metadata: Metadata = {
  title: "무료 온라인 계산기 모음 | 생활·금융·세금·수학 계산기",
  description: "연봉·대출·세금·건강·투자·날짜·수학·과학·게임 계산기를 검색하고 계산 공식과 참고 기준을 함께 확인하세요.",
  alternates: {
    canonical: "/calculators",
    languages: {
      ko: `${SITE_URL}/calculators`,
      en: `${SITE_URL}/en/calculators`,
      ja: `${SITE_URL}/ja/calculators`,
      "x-default": `${SITE_URL}/calculators`
    }
  },
  openGraph: {
    title: "무료 온라인 계산기 모음 | 생활·금융·세금·수학 계산기",
    description: "연봉·대출·세금·건강·투자·날짜·수학·과학·게임 계산기를 목적별로 찾고 계산 기준과 설명을 함께 확인하세요.",
    type: "website",
    url: `${SITE_URL}/calculators`
  },
  twitter: {
    card: "summary",
    title: "무료 온라인 계산기 모음 | 계산의정석",
    description: "생활·금융·세금·건강·수학·과학 계산기를 목적별로 찾아보세요."
  }
};

export default function CalculatorsPage() {
  const itemList = calculators.map((calculator, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: calculator.title,
    url: `${SITE_URL}/calculators/${calculator.slug}`
  }));

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/calculators#collection`,
            name: "무료 온라인 계산기 모음",
            description: "생활·금융·세금·건강·수학·과학·게임 계산기를 분야별로 검색하고 사용할 수 있는 계산기 디렉토리입니다.",
            url: `${SITE_URL}/calculators`,
            isPartOf: { "@id": `${SITE_URL}#website` },
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: calculators.length,
              itemListElement: itemList
            }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: directoryFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer
              }
            }))
          })
        }}
      />
      <LocalizedDirectoryIntro />

      <div className="mt-6">
        <RelatedSearchTags />
      </div>

      <section className="mt-8 rounded-[24px] border border-brand/20 bg-gradient-to-br from-[#effff8] via-white to-[#eef3ff] p-5 shadow-panel sm:p-6" aria-labelledby="discovery-links-title">
        <p className="text-sm font-extrabold text-brand">자주 찾는 계산기</p>
        <h2 id="discovery-links-title" className="mt-1 text-xl font-extrabold text-ink">목적별 계산기를 바로 시작하세요.</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {discoveryLinks.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand">
              <h3 className="text-sm font-extrabold text-ink">{item.title}</h3>
              <p className="mt-2 text-xs font-semibold leading-5 text-slate-500">{item.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-8" aria-labelledby="priority-flows-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-extrabold text-brand">계산 순서별 추천</p>
            <h2 id="priority-flows-title" className="mt-1 text-xl font-extrabold text-ink">한 번 계산하고 끝나지 않도록 관련 도구를 연결했습니다.</h2>
          </div>
          <p className="max-w-xl text-sm font-medium leading-6 text-slate-500">입력값과 판단 목적이 이어지는 계산기를 함께 확인하면 결과를 더 정확하게 해석할 수 있습니다.</p>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {priorityFlows.map((flow) => (
            <article key={flow.title} className="rounded-[22px] border border-line bg-white p-5 shadow-panel">
              <h3 className="text-base font-extrabold text-ink">{flow.title}</h3>
              <p className="mt-2 text-sm font-medium leading-6 text-slate-600">{flow.description}</p>
              <nav aria-label={`${flow.title} 관련 계산기`} className="mt-4 flex flex-wrap gap-2">
                {flow.links.map(([href, label]) => (
                  <Link key={href} href={href} className="rounded-full border border-brand/20 bg-brand/5 px-3 py-2 text-xs font-extrabold text-brand transition hover:border-brand hover:bg-brand hover:text-white">
                    {label}
                  </Link>
                ))}
              </nav>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 rounded-[24px] border border-line bg-white p-5 shadow-panel sm:p-6" aria-labelledby="directory-faq-title">
        <p className="text-sm font-extrabold text-brand">계산기 이용 안내</p>
        <h2 id="directory-faq-title" className="mt-1 text-xl font-extrabold text-ink">계산기를 고르기 전에 자주 묻는 질문</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {directoryFaqs.map((faq) => (
            <details key={faq.question} className="rounded-2xl border border-line bg-paper p-4">
              <summary className="cursor-pointer font-extrabold text-ink">{faq.question}</summary>
              <p className="mt-3 text-sm font-medium leading-7 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="mt-8">
        <AdSenseAd placement="top" />
      </div>

      <div className="mt-8">
        <CalculatorDirectoryClient />
      </div>
    </main>
  );
}
