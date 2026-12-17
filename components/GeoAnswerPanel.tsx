import type { CalculatorConfig } from "@/lib/calculators";

type Props = {
  calculator: Pick<CalculatorConfig, "title" | "description" | "audience" | "fields" | "category">;
  summary?: string;
};

/** A concise, visible answer-first block shared by users and answer engines. */
export function GeoAnswerPanel({ calculator, summary }: Props) {
  const inputLabels = calculator.fields.slice(0, 4).map((field) => field.label).join(", ");

  return (
    <section className="mx-auto mt-8 max-w-6xl px-4" aria-labelledby="quick-answer-title" data-answer-summary="true">
      <div className="rounded-[20px] border border-brand/20 bg-[#f5fffb] p-5 shadow-sm md:p-6">
        <p className="text-xs font-extrabold tracking-[0.16em] text-brand">QUICK ANSWER</p>
        <h2 id="quick-answer-title" className="mt-2 text-xl font-extrabold text-ink md:text-2xl">
          {calculator.title}는 무엇을 계산하나요?
        </h2>
        <p className="mt-3 text-sm font-medium leading-7 text-slate-700 md:text-base">
          {summary || calculator.description}
        </p>
        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-2xl bg-white px-4 py-3"><dt className="font-extrabold text-slate-500">분야</dt><dd className="mt-1 font-bold text-ink">{calculator.category}</dd></div>
          <div className="rounded-2xl bg-white px-4 py-3"><dt className="font-extrabold text-slate-500">주요 입력값</dt><dd className="mt-1 font-bold text-ink">{inputLabels || "계산기 입력값"}</dd></div>
          <div className="rounded-2xl bg-white px-4 py-3"><dt className="font-extrabold text-slate-500">추천 사용자</dt><dd className="mt-1 font-bold text-ink">{calculator.audience}</dd></div>
        </dl>
        <p className="mt-4 text-xs font-medium leading-6 text-slate-500">
          결과는 입력한 조건과 페이지에 표시된 계산 기준에 따른 참고값입니다. 세금·금융·건강 등 중요한 결정은 공식 자료를 함께 확인하세요.
        </p>
      </div>
    </section>
  );
}
