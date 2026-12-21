import type { Metadata } from "next";
import Link from "next/link";
import { CsatMathPractice } from "@/components/CsatMathPractice";

export const metadata: Metadata = {
  title: "수능 수학 5문제 풀기 · 미니 모의고사 1회",
  description: "직접 만든 수능 수학 연습문제 5개를 풀고 원점수를 확인하세요. 틀린 문제는 해설을 열기 전에 다시 풀 수 있습니다.",
  alternates: { canonical: "/practice/csat-math" }
};

export default function CsatMathPage() {
  return <main className="mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:py-12">
    <nav aria-label="상위 페이지" className="text-sm font-bold text-brand"><Link href="/calculators/csat-score-calculator">← 수능 점수 계산기</Link></nav>
    <header>
      <p className="font-bold text-brand">수능 수학 · 미니 모의고사 1회</p>
      <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">수능 수학 5문제 풀기</h1>
      <p className="mt-3 leading-7 text-slate-600">계산의정석 자체 제작 연습문제입니다. 객관식 3문항과 단답형 2문항을 풀면 16점 만점으로 채점합니다. 제출 전까지 답안을 바꿀 수 있습니다.</p>
    </header>
    <CsatMathPractice />
  </main>;
}
