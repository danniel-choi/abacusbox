import type { Metadata } from "next";
import Link from "next/link";
import { AdSenseAd } from "@/components/AdSenseAd";
import { CalculatorDirectoryClient } from "@/components/CalculatorDirectoryClient";
import { LocalizedDirectoryIntro } from "@/components/LocalizedDirectoryIntro";
import { RelatedSearchTags } from "@/components/RelatedSearchTags";
import { SITE_URL } from "@/lib/constants";

const discoveryLinks = [
  { href: "/calculators/net-salary", title: "연봉 실수령액 계산기", description: "세전 연봉과 공제 후 예상 월급을 비교합니다." },
  { href: "/calculators/loan-dsr", title: "대출 DSR 계산기", description: "소득과 부채를 기준으로 상환 부담을 확인합니다." },
  { href: "/calculators/mbti-compatibility", title: "MBTI 궁합 계산기", description: "남녀 MBTI를 선택해 관계 특징을 비교합니다." },
  { href: "/calculators/revenue-goal-planner", title: "월 수익 목표 플래너", description: "광고·상품·B2B 목표를 나눠 운영 계획을 세웁니다." },
  { href: "/calculators/minimum-wage", title: "최저임금 계산기", description: "근로시간과 월급을 기준으로 최저임금 충족 여부를 확인합니다." },
  { href: "/calculators/severance", title: "퇴직금 계산기", description: "근속기간과 평균임금을 바탕으로 예상 금액을 계산합니다." }
];

export const metadata: Metadata = {
  title: "전체 계산기",
  description: "계산기와 수학 도구를 검색, 그룹 필터, 정렬 기준으로 빠르게 찾고 바로 실행할 수 있습니다.",
  alternates: {
    canonical: "/calculators",
    languages: {
      ko: `${SITE_URL}/calculators`,
      en: `${SITE_URL}/en/calculators`,
      ja: `${SITE_URL}/ja/calculators`
    }
  }
};

export default function CalculatorsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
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

      <div className="mt-8">
        <AdSenseAd placement="top" />
      </div>

      <div className="mt-8">
        <CalculatorDirectoryClient />
      </div>
    </main>
  );
}
