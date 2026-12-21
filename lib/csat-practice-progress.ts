import { practiceQuestions, practiceSets, scorePractice, type PracticeSetId, type PracticeQuestion } from "./csat-math-practice";

export const practiceProgressKey = (id: PracticeSetId) => `calcrule:csat-math:${id}:v1`;
type Phase = "sheet" | "solve" | "paused" | "review" | "result";
type RetryFeedback = "" | "correct" | "incorrect";

export type PracticeProgress = {
  phase: Phase;
  index: number;
  answers: string[];
  flagged: number[];
  elapsedMs: number[];
  reviewIndex: number | null;
  reviews: { draft: string; feedback: RetryFeedback; revealed: boolean }[];
};

export function newPracticeProgress(questions = practiceQuestions): PracticeProgress {
  return {
    phase: "solve", index: 0, flagged: [], elapsedMs: questions.map(() => 0), answers: questions.map(() => ""),
    reviewIndex: null, reviews: questions.map(() => ({ draft: "", feedback: "", revealed: false }))
  };
}

function validIndex(index: unknown, count: number): index is number {
  return typeof index === "number" && Number.isInteger(index) && index >= 0 && index < count;
}

function answerAt(question: PracticeQuestion, value: unknown) {
  if (typeof value !== "string") return "";
  const options = question.choices;
  return (options ? options.includes(value) : /^\d{0,3}$/.test(value)) ? value : "";
}

export function restorePracticeProgress(raw: string | null, questions = practiceQuestions): PracticeProgress {
  const progress = newPracticeProgress(questions);
  if (!raw) return progress;
  try {
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.answers) || data.answers.length !== questions.length) return progress;
    progress.answers = questions.map((question, i) => answerAt(question, data.answers[i]));
    if (Array.isArray(data.elapsedMs)) {
      progress.elapsedMs = questions.map((_, i) => {
        const value = data.elapsedMs[i];
        return Number.isSafeInteger(value) && value > 0 ? value : 0;
      });
    }
    if (Array.isArray(data.flagged)) {
      progress.flagged = questions.flatMap((_, i) => data.flagged.includes(i) ? [i] : []);
    }
    if (validIndex(data.index, questions.length)) progress.index = data.index;
    if (data.phase === "sheet" || data.phase === "paused" || data.phase === "review" || data.phase === "result") progress.phase = data.phase;
    if (progress.phase !== "result") return progress;
    if (validIndex(data.reviewIndex, questions.length)) progress.reviewIndex = data.reviewIndex;
    progress.reviews.forEach((review, i) => {
      const saved = data.reviews?.[i];
      if (!saved) return;
      review.draft = answerAt(questions[i], saved.draft);
      review.revealed = saved.revealed === true;
      if (review.draft && (saved.feedback === "correct" || saved.feedback === "incorrect")) review.feedback = saved.feedback;
    });
  } catch {
    return progress;
  }
  return progress;
}

export const practiceProgressChanged = "calcrule:practice-progress-changed";

export function practiceProgressLabel(id: PracticeSetId, raw: string | null) {
  const questions = practiceSets[id];
  const progress = restorePracticeProgress(raw, questions);
  if (progress.phase === "result") {
    const maximum = questions.reduce((sum, question) => sum + question.points, 0);
    return `채점 완료 · ${scorePractice(progress.answers, questions)}/${maximum}점`;
  }
  const answered = progress.answers.filter(Boolean).length;
  if (progress.phase === "sheet") return `답안 입력 · ${answered}/${questions.length} 응답`;
  if (progress.phase === "paused") return `일시정지 · ${progress.index + 1}번 문항`;
  if (progress.phase === "review") return `제출 전 확인 · ${answered}/${questions.length} 응답`;
  if (answered || progress.index > 0 || progress.flagged.length) return `풀이 중 · ${answered}/${questions.length} 응답`;
  return "시작 전";
}
