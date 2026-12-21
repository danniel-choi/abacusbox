"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { isPracticeAnswerCorrect, maxPracticeScore, practiceQuestions, scorePractice, type PracticeQuestion } from "@/lib/csat-math-practice";

import { newPracticeProgress, practiceProgressKey, restorePracticeProgress, type PracticeProgress } from "@/lib/csat-practice-progress";

const button = "min-h-11 rounded-xl border border-line bg-white px-4 py-2 font-bold text-ink";
const primary = "min-h-11 rounded-xl bg-ink px-5 py-2 font-bold text-white";


function AnswerInput({ question, value, onChange }: { question: PracticeQuestion; value: string; onChange: (v: string) => void }) {
  return <fieldset className="grid gap-3">
    <legend className="mb-5 text-lg font-bold leading-relaxed">{question.prompt}</legend>
    {question.choices ? question.choices.map((choice, i) => (
      <label key={choice} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 has-[:checked]:border-brand has-[:checked]:bg-paper">
        <input type="radio" name="practice-choice" checked={value === choice} onChange={() => onChange(choice)} />
        <span>{["①", "②", "③", "④", "⑤"][i]}　{choice}</span>
      </label>
    )) : <label className="grid gap-2 text-sm font-semibold">
      답안 (0~999의 정수)
      <input type="text" inputMode="numeric" maxLength={3} value={value} onChange={(e) => {
        if (/^\d{0,3}$/.test(e.target.value)) onChange(e.target.value);
      }} className="min-h-12 rounded-xl border border-line px-4 text-lg" />
    </label>}
  </fieldset>;
}

const subscribeHydration = () => () => {};

export function CsatMathPractice() {
  const ready = useSyncExternalStore(subscribeHydration, () => true, () => false);
  return ready ? <PracticeSession /> : <p role="status">풀이 기록을 불러오는 중입니다.</p>;
}

function PracticeSession() {
  const [progress, setProgress] = useState(() => {
    try {
      return restorePracticeProgress(window.localStorage.getItem(practiceProgressKey));
    } catch {
      return newPracticeProgress();
    }
  });
  const [saveFailed, setSaveFailed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const { phase, index, answers, reviewIndex, reviews } = progress;
  const currentReview = reviewIndex === null ? null : reviews[reviewIndex];
  const started = useRef(answers.some(Boolean));

  function update(changes: Partial<PracticeProgress>) {
    const next = { ...progress, ...changes };
    setProgress(next);
    try {
      window.localStorage.setItem(practiceProgressKey, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }

  function updateReview(changes: Partial<PracticeProgress["reviews"][number]>) {
    update({ reviews: reviews.map((r, i) => i === reviewIndex ? { ...r, ...changes } : r) });
  }

  const heading = useRef<HTMLHeadingElement>(null);
  const question = practiceQuestions[index];
  const answered = answers.filter(Boolean).length;
  const focusHeading = () => requestAnimationFrame(() => heading.current?.focus());

  function openQuestion(i: number) {
    update({ index: i, phase: "solve" });
    focusHeading();
  }

  function submit() {
    update({ phase: "result" });
    trackAnalyticsEvent("practice_submit", { practice_set: "csat_math_01", answered_count: answered });
    focusHeading();
  }

  function review(i: number) {
    update({ reviewIndex: i });
  }

  const selected = reviewIndex === null ? null : practiceQuestions[reviewIndex];
  return <section className="rounded-3xl border border-line bg-white p-5 shadow-panel sm:p-8">
    {phase === "solve" && <>
      <h2 ref={heading} tabIndex={-1} className="mb-4 font-bold text-brand">문항 {index + 1} / {practiceQuestions.length} · {question.points}점</h2>
      <AnswerInput question={question} value={answers[index]} onChange={(value) => {
        if (!started.current) {
          started.current = true;
          trackAnalyticsEvent("practice_start", { practice_set: "csat_math_01" });
        }
        update({ answers: answers.map((old, i) => i === index ? value : old) });
      }} />
      <div className="mt-6 flex flex-wrap gap-2">
        {index > 0 && <button className={button} onClick={() => openQuestion(index - 1)}>이전 문항</button>}
        {index + 1 < practiceQuestions.length && <button className={primary} onClick={() => openQuestion(index + 1)}>{answers[index] ? "다음 문항" : "건너뛰기"}</button>}
        <button className={button} onClick={() => { update({ phase: "review" }); focusHeading(); }}>답안 확인</button>
      </div>
    </>}
    {phase === "review" && <>
      <h2 ref={heading} tabIndex={-1} className="text-xl font-bold">제출 전 답안 확인</h2>
      <p className="my-3">응답 {answered} / {practiceQuestions.length}문항 · 미응답 문항은 0점입니다.</p>
      <div className="grid gap-2">{practiceQuestions.map((q, i) =>
        <button key={q.topic} className={button + " text-left"} onClick={() => openQuestion(i)}>
          {i + 1}번 · {q.points}점　{answers[i] || "미응답"}　수정
        </button>)}</div>
      <button className={primary + " mt-5"} onClick={submit}>제출하고 채점하기</button>
    </>}
    {phase === "result" && <>
      <h2 ref={heading} tabIndex={-1} className="text-2xl font-extrabold">원점수 {scorePractice(answers)} / {maxPracticeScore}점</h2>
      <p className="my-3 text-slate-600">문항을 선택해 풀이를 복습하세요. 재도전은 처음 받은 점수에 영향을 주지 않습니다.</p>
      <div className="grid gap-2">{practiceQuestions.map((q, i) =>
        <button key={q.topic} aria-pressed={reviewIndex === i} className={button + " text-left"} onClick={() => review(i)}>
          {i + 1}번 · {q.topic} · {q.points}점　{isPracticeAnswerCorrect(q, answers[i]) ? "정답" : answers[i] ? "오답" : "미응답"}
        </button>)}</div>
      {selected && currentReview && reviewIndex !== null && <div className="mt-5 rounded-xl bg-paper p-4" key={reviewIndex}>
        <h3 className="mb-2 font-bold">{reviewIndex + 1}번 복습 · 제출 답안 {answers[reviewIndex] || "미응답"}</h3>
        {currentReview.revealed || isPracticeAnswerCorrect(selected, answers[reviewIndex]) ? <>
          <p className="my-3">{selected.prompt}</p><p className="font-bold">정답　{selected.answer}</p>
          <p className="mt-2 leading-7">{selected.solution}</p>
          <p className="mt-2 leading-7"><strong>오답 포인트　</strong>{selected.pitfall}</p>
        </> : <>
          <AnswerInput question={selected} value={currentReview.draft} onChange={(draft) => updateReview({ draft, feedback: "" })} />
          <div className="mt-4 flex flex-wrap gap-2">
            <button disabled={!currentReview.draft} className={primary + " disabled:opacity-50"} onClick={() => {
              const correct = isPracticeAnswerCorrect(selected, currentReview.draft);
              trackAnalyticsEvent("practice_retry", { practice_set: "csat_math_01", question_number: reviewIndex + 1 });
              updateReview({ revealed: correct, feedback: correct ? "correct" : "incorrect" });
            }}>다시 채점</button>
            <button className={button} onClick={() => updateReview({ revealed: true, feedback: "" })}>정답과 해설 보기</button>
          </div>
        </>}
        <p role="status" className="mt-2 font-bold">{currentReview.feedback === "correct" ? "다시 풀어 맞혔습니다." : currentReview.feedback === "incorrect" ? "다시 생각해 보세요." : ""}</p>
      </div>}
    </>}
    <footer className="mt-6 border-t border-line pt-4">
      <p role="status" className="text-sm text-slate-600">{saveFailed ? "이 브라우저에 저장할 수 없습니다. 페이지를 나가면 진행 상황이 사라질 수 있습니다." : "풀이와 복습 기록은 이 브라우저에 자동 저장됩니다."}</p>
      {(answers.some(Boolean) || phase !== "solve" || index > 0) && (confirmReset ? (
        <div className="mt-3">
          <p className="mb-2 font-bold">이 회차의 답안과 복습 기록을 지우고 다시 시작할까요?</p>
          <button className={button} onClick={() => setConfirmReset(false)}>취소</button>{" "}
          <button className={primary} onClick={() => {
            update(newPracticeProgress());
            started.current = false;
            setConfirmReset(false);
            focusHeading();
          }}>기록 지우고 시작</button>
        </div>
      ) : <button className={button + " mt-2"} onClick={() => setConfirmReset(true)}>처음부터 다시 풀기</button>)}
    </footer>
  </section>;
}
