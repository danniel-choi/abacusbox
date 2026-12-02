"use client";

import Link from "next/link";
import { trackAnalyticsEvent } from "@/lib/analytics";

type Props = {
  calculatorSlug: string;
};

export function CalculatorBusinessCta({ calculatorSlug }: Props) {
  return (
    <Link
      href="/business/widget-demo?source=calculator_page"
      onClick={() => trackAnalyticsEvent("business_widget_cta_click", { calculator_slug: calculatorSlug })}
      className="mt-5 inline-flex rounded-full bg-brand px-5 py-3 text-sm font-extrabold text-white transition hover:bg-[#029b72]"
    >
      위젯 데모 확인하기
    </Link>
  );
}
