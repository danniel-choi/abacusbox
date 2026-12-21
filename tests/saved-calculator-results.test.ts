import assert from "node:assert/strict";
import test from "node:test";
import { parseSavedResults } from "../lib/saved-calculator-results";

const original = { id: "one", slug: "minimum-wage", title: "임금", headline: "계산 결과", query: "?hourlyWage=12000" };

test("saved summaries survive missing detail and corrupt neighboring entries", () => {
  const row = { label: "금액", value: "12,000원", tone: "strong" };
  const entries = [null, {}, { ...original, slug: "unknown" }, { ...original, rows: [null, {}, row] }, original];
  assert.deepEqual(parseSavedResults(JSON.stringify(entries)), [{ ...original, rows: [row], savedAt: "", subline: "" }]);
});

test("saved results retain at most twelve valid entries in their original order", () => {
  for (const raw of [null, "{", "null", "{}"]) assert.deepEqual(parseSavedResults(raw), []);
  const entries = Array.from({ length: 15 }, (_, index) => ({ ...original, id: String(index) }));
  assert.deepEqual(parseSavedResults(JSON.stringify(entries)).map(({ id }) => id), entries.slice(0, 12).map(({ id }) => id));
});
