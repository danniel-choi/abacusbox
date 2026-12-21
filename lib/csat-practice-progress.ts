import { practiceQuestions } from "./csat-math-practice";

export const practiceProgressKey = "calcrule:csat-math:01:v1";
type Phase = "solve" | "review" | "result";
type RetryFeedback = "" | "correct" | "incorrect";

export type PracticeProgress = {
  phase: Phase;
  index: number;
  answers: string[];
  reviewIndex: number | null;
  reviews: { draft: string; feedback: RetryFeedback; revealed: boolean }[];
};

export function newPracticeProgress(): PracticeProgress {
  return {
    phase: "solve", index: 0, answers: practiceQuestions.map(() => ""),
    reviewIndex: null, reviews: practiceQuestions.map(() => ({ draft: "", feedback: "", revealed: false }))
  };
}

function validIndex(index: unknown): index is number {
  return typeof index === "number" && Number.isInteger(index) && index >= 0 && index < practiceQuestions.length;
}

function answerAt(index: number, value: unknown) {
  if (typeof value !== "string") return "";
  const options = practiceQuestions[index].choices;
  return (options ? options.includes(value) : /^\d{0,3}$/.test(value)) ? value : "";
}

export function restorePracticeProgress(raw: string | null): PracticeProgress {
  const progress = newPracticeProgress();
  if (!raw) return progress;
  try {
    const data = JSON.parse(raw);
    if (!data || !Array.isArray(data.answers) || data.answers.length !== practiceQuestions.length) return progress;
    progress.answers = practiceQuestions.map((_, i) => answerAt(i, data.answers[i]));
    if (validIndex(data.index)) progress.index = data.index;
    if (data.phase === "review" || data.phase === "result") progress.phase = data.phase;
    if (progress.phase !== "result") return progress;
    if (validIndex(data.reviewIndex)) progress.reviewIndex = data.reviewIndex;
    progress.reviews.forEach((review, i) => {
      const saved = data.reviews?.[i];
      if (!saved) return;
      review.draft = answerAt(i, saved.draft);
      review.revealed = saved.revealed === true;
      if (review.draft && (saved.feedback === "correct" || saved.feedback === "incorrect")) review.feedback = saved.feedback;
    });
  } catch {
    return progress;
  }
  return progress;
}
