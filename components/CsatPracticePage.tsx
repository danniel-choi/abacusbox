import Link from "next/link";
import { CsatPracticeSetNav } from "./CsatPracticeSetNav";
import { CsatMathPractice } from "./CsatMathPractice";
import { PrintPracticeButton } from "./PrintPracticeButton";
import { practiceSets, type PracticeSetId, type PracticeQuestion } from "@/lib/csat-math-practice";

export function CsatPracticePage({ setId }: { setId: PracticeSetId }) {
  const questions: readonly PracticeQuestion[] = practiceSets[setId];
  return <main className="csat-practice-page mx-auto grid max-w-3xl gap-6 px-4 py-8 sm:py-12">
    <nav aria-label="상위 페이지" className="text-sm font-bold text-brand"><Link href="/calculators/csat-score-calculator">← 수능 점수 계산기</Link></nav>
    <header>
      <p className="font-bold text-brand">수능 수학 · 미니 모의고사 {Number(setId)}회</p>
      <h1 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">수능 수학 5문제 풀기</h1>
      <p className="mt-3 leading-7 text-slate-600">계산의정석 자체 제작 연습문제입니다. 객관식 3문항과 단답형 2문항을 풀면 16점 만점으로 채점합니다. 제출 전까지 답안을 바꿀 수 있습니다.</p>
    </header>
    <PrintPracticeButton key={setId} />
    <CsatPracticeSetNav setId={setId} />
    <CsatMathPractice setId={setId} />
    <article className="csat-worksheet hidden">
      <h1>수능 수학 미니 모의고사 {Number(setId)}회</h1>
      <p>계산의정석 · {questions.length}문항 · {questions.reduce((sum, q) => sum + q.points, 0)}점 만점</p>
      {questions.map((q, i) => <section key={q.topic}>
        <h2>{i + 1}번 · {q.points}점</h2>
        <p>{q.prompt}</p>
        {q.choices ? <ol>{q.choices.map((choice, j) => <li key={choice}>{["①", "②", "③", "④", "⑤"][j]} {choice}</li>)}</ol>
          : <p className="csat-answer-line">답: __________________</p>}
      </section>)}
    </article>
    <article className="csat-worksheet csat-solutions hidden">
      <h1>수능 수학 미니 모의고사 {Number(setId)}회 정답·해설</h1>
      {questions.map((q, i) => <section key={q.topic}>
        <h2>{i + 1}번 · {q.topic} · {q.points}점</h2>
        <p className="my-2 font-bold">정답　{q.choices && `${["①", "②", "③", "④", "⑤"][q.choices.indexOf(q.answer)]}　`}{q.answer}</p>
        <p>{q.solution}</p>
        <p className="mt-2"><strong>오답 포인트　</strong>{q.pitfall}</p>
      </section>)}
    </article>
  </main>;
}
