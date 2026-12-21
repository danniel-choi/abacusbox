import type { Metadata } from "next";
import { CsatPracticePage } from "@/components/CsatPracticePage";

export const metadata: Metadata = {
  title: "수능 수학 5문제 풀기 · 미니 모의고사 1회",
  description: "직접 만든 수능 수학 연습문제 5개를 풀고 원점수를 확인하세요. 틀린 문제는 해설을 열기 전에 다시 풀 수 있습니다.",
  alternates: { canonical: "/practice/csat-math" }
};

export default function CsatMathPage() {
  return <CsatPracticePage setId="01" />;
}
