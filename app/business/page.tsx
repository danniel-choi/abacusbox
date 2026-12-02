import type { Metadata } from "next";
import { HubPage } from "@/components/HubPage";
import { BusinessRevenueSection } from "@/components/BusinessRevenueSection";
import { hubContents } from "@/lib/hub-content";
import { buildHubMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = buildHubMetadata("/business", "사업·판매 계산기", "부가세, 판매수익, 손익분기점, 구독 매출, 물류비 계산기로 사업 숫자를 점검하고 맞춤 계산기·위젯 문의를 확인하세요.");

export default function BusinessHubPage() {
  const businessOfferLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "계산의정석 사업자·B2B 제공 항목",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "계산기 위젯·맞춤 도구",
        description: "쇼핑몰·커뮤니티·사내 페이지에 적용할 계산기 위젯 설계",
        url: `${SITE_URL}/business/widget-demo`
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "사업자용 계산 템플릿",
        description: "마진·부가세·손익분기·광고 효율을 관리하는 실무용 템플릿",
        url: `${SITE_URL}/resources/business-template`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "콘텐츠·제휴 검토",
        description: "계산 기준과 출처를 확인하는 콘텐츠·도구 제휴 검토",
        url: `${SITE_URL}/contact?topic=partnership&source=business_hub`
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessOfferLd) }} />
      <HubPage hub={hubContents.business} />
      <BusinessRevenueSection />
    </>
  );
}
