import assert from "node:assert/strict";
import test from "node:test";
import { isPracticeAnswerCorrect, maxPracticeScore, practiceQuestions, scorePractice } from "../lib/csat-math-practice";

test("mini exam scores original submissions including skips and short answers", () => {
  assert.equal(scorePractice([]), 0);
  assert.equal(maxPracticeScore, 16);
  assert.equal(scorePractice(["29", "5", "−12/25", "023", "22"]), 16);
  assert.equal(scorePractice(["29", "", "12/25", "23", "0"]), 6);
  assert.equal(isPracticeAnswerCorrect(practiceQuestions[3], "2.3e1"), false);
  assert.equal(isPracticeAnswerCorrect(practiceQuestions[4], ""), false);
});

test("restoring practice keeps submitted answers independent of retry drafts", async () => {
  const { newPracticeProgress, restorePracticeProgress } = await import("../lib/csat-practice-progress");
  const progress = newPracticeProgress();
  progress.phase = "result";
  progress.index = 4;
  progress.answers[0] = "23";
  progress.reviewIndex = 0;
  progress.reviews[0] = { draft: "29", feedback: "correct", revealed: true };
  const restored = restorePracticeProgress(JSON.stringify(progress));
  assert.deepEqual(restored, progress);
  assert.equal(scorePractice(restored.answers), 0);
  assert.deepEqual(restorePracticeProgress("{"), newPracticeProgress());
  assert.deepEqual(restorePracticeProgress('{"answers":[]}'), newPracticeProgress());
});
