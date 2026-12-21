import assert from "node:assert/strict";
import test from "node:test";
import { calculators } from "../lib/calculators";
import { parseRecentCalculators } from "../lib/recent-calculators";

test("invalid recent calculator storage yields an empty history", () => {
  for (const raw of [null, "", "{", "null", "123", "{}", '"minimum-wage"']) {
    assert.deepEqual(parseRecentCalculators(raw), []);
  }
});

test("recent history preserves the first eight distinct registered slugs in order", () => {
  const slugs = calculators.slice(0, 10).map(({ slug }) => slug);
  const mixed = [null, {}, "removed-calculator", slugs[0], slugs[0], ...slugs];
  assert.deepEqual(parseRecentCalculators(JSON.stringify(mixed)), slugs.slice(0, 8));
});
