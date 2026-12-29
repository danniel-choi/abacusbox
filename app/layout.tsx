import type { Metadata } from "next";
import "./globals.css";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/constants";
import { AdSenseLoader } from "@/components/AdSenseLoader";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { Header } from "@/components/Header";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "계산의정석",
  title: {
    default: "계산의정석(계산의 정석) - 무료 계산기·웹툴·생활 계산 도구",
    template: "%s | 계산의정석"
  },
  description: "계산의정석, 계산의 정석에서 노무·금융·세금·건강·사업 계산기와 무료 웹툴을 바로 사용하세요. 계산 기준과 설명, 관련 도구를 함께 제공합니다.",
  alternates: {
    canonical: SITE_URL
  },
  keywords: [
    "계산의정석",
    "계산의 정석",
    "계산의정석 계산기",
    "계산의 정석 계산기",
    "무료 온라인 계산기",
    "생활 계산기 모음",
    "세금 계산기",
    "연말정산 계산기",
    "실수령액 계산기",
    "퇴직금 계산기",
    "대출 계산기"
  ],
  openGraph: {
    title: "계산의정석(계산의 정석) - 무료 계산기·웹툴·생활 계산 도구",
    description: "계산의 정석에서 노무·금융·세금·건강·사업 계산기와 무료 웹툴을 바로 사용하고 계산 기준을 확인하세요.",
    type: "website",
    locale: "ko_KR",
    url: SITE_URL,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "계산의정석 계산기 디렉토리"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "계산의정석(계산의 정석) - 무료 계산기·웹툴·생활 계산 도구",
    description: "계산의 정석에서 노무·금융·세금·건강·사업 계산기와 무료 웹툴을 바로 사용하고 계산 기준을 확인하세요.",
    images: [DEFAULT_OG_IMAGE]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}#website`,
    name: "계산의정석",
    alternateName: ["계산의 정석", "Abacusbox", "abacusbox"],
    url: SITE_URL,
    inLanguage: "ko-KR",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/calculators?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    },
    publisher: {
      "@type": "Organization",
      name: "계산의정석",
      alternateName: "계산의 정석",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`
    }
  };

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}#organization`,
    name: "계산의정석",
    alternateName: ["계산의 정석", "ABACUSBOX", "AbacusBox"],
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description: "계산 기준과 설명을 함께 제공하는 무료 온라인 계산기·웹툴 플랫폼"
  };

  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="alternate" type="application/rss+xml" href="/feed.xml" title="계산의정석 블로그 RSS" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI-readable site overview" />
        <meta name="google-adsense-account" content="ca-pub-5568924428249376" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </head>
      <body className="min-h-screen antialiased">
        <LanguageProvider>
          <AdSenseLoader />
          <GoogleAnalytics />
          <Header />
          {children}
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
