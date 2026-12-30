import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";
import { hubContents } from "@/lib/hub-content";
import { buildHubMetadata } from "@/lib/seo";
import Link from "next/link";
import { getFeaturedFortuneYear } from "@/lib/fortune-year";

const featuredFortuneYear = getFeaturedFortuneYear();
const pageTitle = `사주·운세 계산기 | ${featuredFortuneYear} 신년운세·토정비결·띠별 운세`;
const pageDescription = `${featuredFortuneYear} 신년운세와 토정비결을 생년월일로 확인하고, 삼재·띠별 운세·만세력·사주 오행 계산기를 무료로 이용하세요.`;

export const metadata: Metadata = {
  ...buildHubMetadata("/saju", pageTitle, pageDescription),
  keywords: [`${featuredFortuneYear} 신년운세`, `${featuredFortuneYear} 토정비결`, `${featuredFortuneYear} 띠별 운세`, "신년운세 무료", "토정비결 무료", "삼재 계산기", "띠별 운세", "사주 계산기"]
};

export default function SajuHubPage() {
  return (
    <>
      <HubPage hub={hubContents.saju} />
      <div className="mx-auto -mt-4 max-w-6xl px-4 pb-10">
        <Link href="/tarot" className="block rounded-[24px] border border-[#eadcff] bg-[#f8f2ff] p-6 shadow-panel transition hover:border-[#7040a4]">
          <p className="text-sm font-extrabold text-[#7040a4]">새로운 운세 콘텐츠</p>
          <h2 className="mt-2 text-2xl font-extrabold text-ink">오늘의 타로 운세 한 장 뽑기</h2>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-600">오늘의 흐름과 실천 메시지를 타로 카드 한 장으로 가볍게 확인해 보세요.</p>
        </Link>
      </div>
    </>
  );
}
