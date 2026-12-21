"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { trackAnalyticsEvent } from "@/lib/analytics";
import { isPracticeAnswerCorrect, practiceSets, type PracticeSetId, scorePractice, type PracticeQuestion } from "@/lib/csat-math-practice";

import { newPracticeProgress, practiceProgressChanged, practiceProgressKey, restorePracticeProgress, type PracticeProgress } from "@/lib/csat-practice-progress";

const button = "min-h-11 rounded-xl border border-line bg-white px-4 py-2 font-bold text-ink";
const primary = "min-h-11 rounded-xl bg-ink px-5 py-2 font-bold text-white";


function formatDuration(ms: number) {
  if (ms < 1000) return "1초 미만";
  const seconds = Math.floor(ms / 1000);
  return seconds < 60 ? seconds + "초" : Math.floor(seconds / 60) + "분 " + seconds % 60 + "초";
}

function AnswerInput({ question, value, onChange }: { question: PracticeQuestion; value: string; onChange: (v: string) => void }) {
  const selectedChoice = useRef<HTMLInputElement>(null);
  return <fieldset className="grid gap-3">
    <legend className="mb-5 text-lg font-bold leading-relaxed">{question.prompt}</legend>
    {question.choices ? question.choices.map((choice, i) => (
      <label key={choice} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 has-[:checked]:border-brand has-[:checked]:bg-paper">
        <input ref={value === choice ? selectedChoice : undefined} type="radio" name="practice-choice" checked={value === choice} onChange={() => onChange(choice)} />
        <span>{["①", "②", "③", "④", "⑤"][i]}　{choice}</span>
      </label>
    )) : <label className="grid gap-2 text-sm font-semibold">
      답안 (0~999의 정수)
      <input type="text" inputMode="numeric" maxLength={3} value={value} onChange={(e) => {
        if (/^\d{0,3}$/.test(e.target.value)) onChange(e.target.value);
      }} className="min-h-12 rounded-xl border border-line px-4 text-lg" />
    </label>}
    {question.choices && <button type="button" disabled={!value}
      className={button + " justify-self-start disabled:opacity-50"}
      onClick={() => {
        selectedChoice.current?.focus();
        onChange("");
      }}>선택 해제</button>}
  </fieldset>;
}

const subscribeHydration = () => () => {};

export function CsatMathPractice({ setId }: { setId: PracticeSetId }) {
  const ready = useSyncExternalStore(subscribeHydration, () => true, () => false);
  return ready ? <PracticeSession key={setId} setId={setId} /> : <p role="status">풀이 기록을 불러오는 중입니다.</p>;
}

function PracticeSession({ setId }: { setId: PracticeSetId }) {
  const practiceQuestions: readonly PracticeQuestion[] = practiceSets[setId];
  const maxPracticeScore = practiceQuestions.reduce((total, q) => total + q.points, 0);
  const [progress, setProgress] = useState(() => {
    try {
      return restorePracticeProgress(window.localStorage.getItem(practiceProgressKey(setId)), practiceQuestions);
    } catch {
      return newPracticeProgress(practiceQuestions);
    }
  });
  const [saveFailed, setSaveFailed] = useState(false);
  const [flaggedOnly, setFlaggedOnly] = useState(false);
  const [longestFirst, setLongestFirst] = useState(false);
  const [missedOnly, setMissedOnly] = useState(false);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const { phase, index, answers, flagged, reviewIndex, reviews } = progress;
  const currentReview = reviewIndex === null ? null : reviews[reviewIndex];
  const started = useRef(answers.some(Boolean));

  const latest = useRef(progress);
  const since = useRef<number | null>(null);

  const update = useCallback((changes: Partial<PracticeProgress>, visible = !document.hidden) => {
    const now = performance.now();
    const previous = latest.current;
    const duration = since.current === null ? 0 : Math.round(now - since.current);
    const next = { ...previous, ...changes };
    if (duration > 0 && !changes.elapsedMs) {
      next.elapsedMs = previous.elapsedMs.map((ms, i) => i === previous.index ? ms + duration : ms);
    }
    since.current = visible && next.phase === "solve" ? now : null;
    if (!duration && !Object.keys(changes).length) return;
    latest.current = next;
    setProgress(next);
    try {
      window.localStorage.setItem(practiceProgressKey(setId), JSON.stringify(next));
      window.dispatchEvent(new Event(practiceProgressChanged));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true);
    }
  }, [setId]);

  useEffect(() => {
    const visibility = () => update({}, !document.hidden);
    const pause = () => update({}, false);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("pagehide", pause);
    window.addEventListener("pageshow", visibility);
    return () => {
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("pageshow", visibility);
      pause();
    };
  }, [update]);

  function updateReview(changes: Partial<PracticeProgress["reviews"][number]>) {
    update({ reviews: reviews.map((r, i) => i === reviewIndex ? { ...r, ...changes } : r) });
  }

  const heading = useRef<HTMLHeadingElement>(null);
  const question = practiceQuestions[index];
  const answered = answers.filter(Boolean).length;
  const firstUnanswered = answers.findIndex(answer => answer === "");
  const focusHeading = () => requestAnimationFrame(() => heading.current?.focus());

  function openQuestion(i: number) {
    update({ index: i, phase: "solve" });
    focusHeading();
  }

  function enterAnswer(position: number, value: string) {
    if (!started.current && value) {
      started.current = true;
      trackAnalyticsEvent("practice_start", { practice_set: `csat_math_${setId}` });
    }
    update({ answers: answers.map((old, i) => i === position ? value : old) });
  }

  function openAnswerSheet() {
    update({ phase: "sheet" });
    focusHeading();
  }

  function submit() {
    setFlaggedOnly(false);
    update({ phase: "result" });
    trackAnalyticsEvent("practice_submit", { practice_set: `csat_math_${setId}`, answered_count: answered });
    focusHeading();
  }

  function review(i: number) {
    update({ reviewIndex: i });
    requestAnimationFrame(() => reviewHeading.current?.focus());
  }

  const missed = practiceQuestions.flatMap((q, i) => isPracticeAnswerCorrect(q, answers[i]) ? [] : [i]);
  const reviewOrder = practiceQuestions.map((_, i) => i);
  if (longestFirst) reviewOrder.sort((a, b) => progress.elapsedMs[b] - progress.elapsedMs[a] || a - b);
  const visibleOrder = reviewOrder.filter(i => (!missedOnly || missed.includes(i)) && (!flaggedOnly || flagged.includes(i)));
  const nextReview = reviewIndex === null ? undefined
    : visibleOrder.slice(visibleOrder.indexOf(reviewIndex) + 1).find(i => flaggedOnly || missed.includes(i));
  const selected = reviewIndex === null ? null : practiceQuestions[reviewIndex];
  return <section className="rounded-3xl border border-line bg-white p-5 shadow-panel sm:p-8">
    {phase === "solve" && <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 ref={heading} tabIndex={-1} className="font-bold text-brand">문항 {index + 1} / {practiceQuestions.length} · {question.points}점</h2>
        <button type="button" className={button} onClick={() => { update({ phase: "paused" }); focusHeading(); }}>풀이 일시정지</button>
      </div>
      <AnswerInput question={question} value={answers[index]} onChange={value => enterAnswer(index, value)} />
      <label className="mt-3 flex min-h-11 items-center gap-2 font-bold">
        <input type="checkbox" checked={flagged.includes(index)} onChange={event => {
          const next = event.target.checked ? [...flagged, index] : flagged.filter(i => i !== index);
          if (!next.length) setFlaggedOnly(false);
          update({ flagged: next });
        }} /> 나중에 검토할 문항
      </label>
      <div className="mt-6 flex flex-wrap gap-2">
        {index > 0 && <button className={button} onClick={() => openQuestion(index - 1)}>이전 문항</button>}
        {index + 1 < practiceQuestions.length && <button className={primary} onClick={() => openQuestion(index + 1)}>{answers[index] ? "다음 문항" : "건너뛰기"}</button>}
        <button className={button} onClick={openAnswerSheet}>문제지 답안 입력</button>
        <button className={button} onClick={() => { update({ phase: "review" }); focusHeading(); }}>답안 확인</button>
      </div>
    </>}
    {phase === "sheet" && <>
      <h2 ref={heading} tabIndex={-1} className="text-xl font-bold">문제지 답안 입력</h2>
      <p className="my-3 text-slate-600">종이에 적은 보기 번호 또는 단답을 옮겨 적으세요. 이미 입력한 답안도 여기에서 수정할 수 있습니다.</p>
      <div className="grid gap-3">{practiceQuestions.map((q, i) =>
        <label key={q.topic} className="grid gap-1 font-bold">
          {i + 1}번 · {q.choices ? "객관식" : "단답형 (0~999)"}
          {q.choices ? <select className={button} value={answers[i]} onChange={e => enterAnswer(i, e.target.value)}>
            <option value="">미응답</option>
            {q.choices.map((choice, j) => <option key={choice} value={choice}>{j + 1}번 · {choice}</option>)}
          </select> : <input className={button} type="text" inputMode="numeric" maxLength={3} value={answers[i]}
            onChange={e => { if (/^\d{0,3}$/.test(e.target.value)) enterAnswer(i, e.target.value); }} />}
        </label>)}</div>
      <button className={primary + " mt-5"} onClick={() => { update({ phase: "review" }); focusHeading(); }}>답안 확인</button>
    </>}
    {phase === "paused" && <>
      <h2 ref={heading} tabIndex={-1} className="text-xl font-bold">풀이 일시정지 중</h2>
      <p className="my-3 text-slate-600">{index + 1}번 문항에서 멈췄습니다. 이어 풀면 시간 측정을 다시 시작합니다.</p>
      <button type="button" className={primary} onClick={() => openQuestion(index)}>이 문항 이어 풀기</button>
    </>}
    {phase === "review" && <>
      <h2 ref={heading} tabIndex={-1} className="text-xl font-bold">제출 전 답안 확인</h2>
      <p className="my-3">응답 {answered} / {practiceQuestions.length}문항
        {firstUnanswered >= 0 ? ` · 미응답 ${answers.length - answered}문항은 0점으로 채점됩니다.` : " · 모든 답안을 입력했습니다."}
      </p>
      {firstUnanswered >= 0 && <button className={button + " mb-3"} onClick={() => openQuestion(firstUnanswered)}>
        첫 미응답 문항 풀기 ({firstUnanswered + 1}번)
      </button>}
      {flagged.length > 0 && <label className="mb-3 flex min-h-11 items-center gap-2 font-bold">
        <input type="checkbox" checked={flaggedOnly} onChange={event => setFlaggedOnly(event.target.checked)} />
        표시한 문항만 보기 ({flagged.length}문항)
      </label>}
      <div className="grid gap-2">{practiceQuestions.map((q, i) => (!flaggedOnly || flagged.includes(i)) &&
        <button key={q.topic} className={button + " text-left"} onClick={() => openQuestion(i)}>
          {i + 1}번 · {q.points}점　{answers[i] || "미응답"}　{flagged.includes(i) && "검토 표시 · "}수정
        </button>)}</div>
      <button className={button + " mt-5 mr-2"} onClick={openAnswerSheet}>답안 한 번에 수정</button>
      <button className={primary + " mt-5"} onClick={submit}>제출하고 채점하기</button>
    </>}
    {phase === "result" && <>
      <h2 ref={heading} tabIndex={-1} className="text-2xl font-extrabold">원점수 {scorePractice(answers, practiceQuestions)} / {maxPracticeScore}점</h2>
      {progress.elapsedMs.some(ms => ms > 0) && <p className="mt-2 text-sm text-slate-600">
        풀이 화면을 열어 둔 시간 합계 {formatDuration(progress.elapsedMs.reduce((sum, ms) => sum + ms, 0))}
      </p>}
      <p className="my-3 text-slate-600">문항을 선택해 풀이를 복습하세요. 재도전은 처음 받은 점수에 영향을 주지 않습니다.</p>
      {missed.length > 0 && missed.length < practiceQuestions.length && (
        <label className="my-3 flex min-h-11 items-center gap-2 font-bold">
          <input type="checkbox" checked={missedOnly} onChange={event => {
            const checked = event.target.checked;
            setMissedOnly(checked);
            if (checked && reviewIndex !== null && !missed.includes(reviewIndex)) update({ reviewIndex: null });
          }} />
          오답·미응답만 보기 ({missed.length}문항)
        </label>
      )}
      {flagged.length > 0 && <label className="mb-3 flex min-h-11 items-center gap-2 font-bold">
        <input type="checkbox" checked={flaggedOnly} onChange={event => {
          const checked = event.target.checked;
          setFlaggedOnly(checked);
          if (checked && reviewIndex !== null && !flagged.includes(reviewIndex)) update({ reviewIndex: null });
        }} />
        검토 표시한 문항만 보기 ({flagged.length}문항)
      </label>}
      {progress.elapsedMs.some(ms => ms > 0) && <label className="mb-3 flex flex-wrap items-center gap-2 font-bold">
        복습 순서
        <select className={button} value={longestFirst ? "time" : "number"} onChange={e => setLongestFirst(e.target.value === "time")}>
          <option value="number">문항 번호순</option>
          <option value="time">오래 걸린 순</option>
        </select>
      </label>}
      {!visibleOrder.length && <p role="status" className="my-3 text-slate-600">검토 표시한 문항은 모두 맞혔습니다. 정답 문항을 복습하려면 오답·미응답 필터를 해제하세요.</p>}
      <div className="grid gap-2">{visibleOrder.map(i => {
        const q = practiceQuestions[i];
        return <button key={i} aria-pressed={reviewIndex === i} className={button + " text-left"} onClick={() => review(i)}>
          {i + 1}번 · {q.topic} · {q.points}점　{isPracticeAnswerCorrect(q, answers[i]) ? "정답" : answers[i] ? "오답" : "미응답"}
          {flagged.includes(i) && <span className="ml-2 text-sm">검토 표시</span>}
          {progress.elapsedMs[i] > 0 && <span className="ml-2 text-sm font-medium text-slate-600">{formatDuration(progress.elapsedMs[i])}</span>}
        </button>;
      })}</div>
      {selected && currentReview && reviewIndex !== null && <div className="mt-5 rounded-xl bg-paper p-4" key={reviewIndex}>
        <h3 ref={reviewHeading} tabIndex={-1} className="mb-2 font-bold">{reviewIndex + 1}번 복습 · 제출 답안 {answers[reviewIndex] || "미응답"}</h3>
        {currentReview.revealed || isPracticeAnswerCorrect(selected, answers[reviewIndex]) ? <>
          <p className="my-3">{selected.prompt}</p><p className="font-bold">정답　{selected.answer}</p>
          <p className="mt-2 leading-7">{selected.solution}</p>
          <p className="mt-2 leading-7"><strong>오답 포인트　</strong>{selected.pitfall}</p>
        </> : <>
          <AnswerInput question={selected} value={currentReview.draft} onChange={(draft) => updateReview({ draft, feedback: "" })} />
          <div className="mt-4 flex flex-wrap gap-2">
            <button disabled={!currentReview.draft} className={primary + " disabled:opacity-50"} onClick={() => {
              const correct = isPracticeAnswerCorrect(selected, currentReview.draft);
              trackAnalyticsEvent("practice_retry", { practice_set: `csat_math_${setId}`, question_number: reviewIndex + 1 });
              updateReview({ revealed: correct, feedback: correct ? "correct" : "incorrect" });
            }}>다시 채점</button>
            <button className={button} onClick={() => updateReview({ revealed: true, feedback: "" })}>정답과 해설 보기</button>
          </div>
        </>}
        <p role="status" className="mt-2 font-bold">{currentReview.feedback === "correct" ? "다시 풀어 맞혔습니다." : currentReview.feedback === "incorrect" ? "다시 생각해 보세요." : ""}</p>
        {nextReview !== undefined && <button className={button + " mt-3"} onClick={() => review(nextReview)}>
          {flaggedOnly ? "다음 검토 문항" : "다음 오답·미응답"} ({nextReview + 1}번)
        </button>}
      </div>}
    </>}
    <footer className="mt-6 border-t border-line pt-4">
      <p role="status" className="text-sm text-slate-600">{saveFailed ? "이 브라우저에 저장할 수 없습니다. 페이지를 나가면 진행 상황이 사라질 수 있습니다." : "풀이와 복습 기록은 이 브라우저에 자동 저장됩니다."}</p>
      {(answers.some(Boolean) || flagged.length > 0 || phase !== "solve" || index > 0) && (confirmReset ? (
        <div className="mt-3">
          <p className="mb-2 font-bold">이 회차의 답안과 복습 기록을 지우고 다시 시작할까요?</p>
          <button className={button} onClick={() => setConfirmReset(false)}>취소</button>{" "}
          <button className={primary} onClick={() => {
            update(newPracticeProgress(practiceQuestions));
            setFlaggedOnly(false);
            setMissedOnly(false);
            setLongestFirst(false);
            started.current = false;
            setConfirmReset(false);
            focusHeading();
          }}>기록 지우고 시작</button>
        </div>
      ) : <button className={button + " mt-2"} onClick={() => setConfirmReset(true)}>처음부터 다시 풀기</button>)}
    </footer>
  </section>;
}
