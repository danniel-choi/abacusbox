import type { Metadata } from "next";
import { CsatPracticePage } from "@/components/CsatPracticePage";

export const metadata: Metadata = {
  title: "수능 수학 5문제 풀기 · 미니 모의고사 2회",
  description: "등비수열, 함수의 연속, 코사인법칙, 속도와 이동 거리, 곡선의 접선 문제를 풀어 보세요. 틀린 문제는 해설을 열기 전에 다시 풀 수 있습니다.",
  alternates: { canonical: "/practice/csat-math/2" }
};

export default function CsatMathPage() {
  return <CsatPracticePage setId="02" />;
}
