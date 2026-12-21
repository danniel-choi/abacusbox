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

test("second set has its own solutions, grading and progress key", async () => {
  const { practiceSets } = await import("../lib/csat-math-practice");
  const { practiceProgressKey, restorePracticeProgress } = await import("../lib/csat-practice-progress");
  const answers = ["48", "6", "19", "013", "12"];
  assert.equal(scorePractice(answers, practiceSets["02"]), 16);
  assert.equal(scorePractice(answers), 0);
  assert.equal(practiceProgressKey("01"), "calcrule:csat-math:01:v1");
  assert.notEqual(practiceProgressKey("02"), practiceProgressKey("01"));
  assert.deepEqual(restorePracticeProgress(JSON.stringify({ answers }), practiceSets["02"]).answers, answers);
});

test("set navigation reflects saved phase and original score for the selected set", async () => {
  const { practiceProgressLabel, newPracticeProgress } = await import("../lib/csat-practice-progress");
  const p = newPracticeProgress();
  assert.equal(practiceProgressLabel("02", "{"), "시작 전");
  p.index = 1;
  assert.equal(practiceProgressLabel("02", JSON.stringify(p)), "풀이 중 · 0/5 응답");
  p.phase = "review";
  p.answers[0] = "48";
  assert.equal(practiceProgressLabel("02", JSON.stringify(p)), "제출 전 확인 · 1/5 응답");
  p.phase = "result";
  p.reviews[1] = { draft: "6", revealed: true, feedback: "correct" };
  assert.equal(practiceProgressLabel("02", JSON.stringify(p)), "채점 완료 · 2/16점");
});

test("question flags survive reload without changing the answer count or score", async () => {
  const { restorePracticeProgress, practiceProgressLabel } = await import("../lib/csat-practice-progress");
  const answers = Array(5).fill("");
  const raw = JSON.stringify({ answers, flagged: [4, -1, 4, "0", 7, 0] });
  assert.deepEqual(restorePracticeProgress(raw).flagged, [0, 4]);
  assert.equal(practiceProgressLabel("01", raw), "풀이 중 · 0/5 응답");
  assert.equal(scorePractice(restorePracticeProgress(raw).answers), 0);
  assert.deepEqual(restorePracticeProgress(JSON.stringify({ answers })).flagged, []);
});

test("timing restores valid milliseconds and supports records from before timing", async () => {
  const { restorePracticeProgress } = await import("../lib/csat-practice-progress");
  const answers = Array(5).fill("");
  assert.deepEqual(restorePracticeProgress(JSON.stringify({ answers })).elapsedMs, [0, 0, 0, 0, 0]);
  const raw = JSON.stringify({ answers, elapsedMs: [1234, -1, null, "8", 9000] });
  assert.deepEqual(restorePracticeProgress(raw).elapsedMs, [1234, 0, 0, 0, 9000]);
});

test("paused practice restores the current question, answer and elapsed time", async () => {
  const { restorePracticeProgress, practiceProgressLabel } = await import("../lib/csat-practice-progress");
  const raw = JSON.stringify({ phase: "paused", index: 1, answers: ["29", "5", "", "", ""], elapsedMs: [700, 900] });
  const restored = restorePracticeProgress(raw);
  assert.equal(restored.phase, "paused");
  assert.equal(restored.answers[restored.index], "5");
  assert.equal(restored.elapsedMs[restored.index], 900);
  assert.equal(practiceProgressLabel("01", raw), "일시정지 · 2번 문항");
});

test("paper answer sheet resumes with choice values and zero-valued short answers", async () => {
  const { restorePracticeProgress, practiceProgressLabel } = await import("../lib/csat-practice-progress");
  const raw = JSON.stringify({ phase: "sheet", answers: ["29", "", "", "0", ""] });
  const p = restorePracticeProgress(raw);
  assert.equal(p.phase, "sheet");
  assert.equal(p.answers[3], "0");
  assert.equal(practiceProgressLabel("01", raw), "답안 입력 · 2/5 응답");
  assert.equal(scorePractice(p.answers), 2);
});
