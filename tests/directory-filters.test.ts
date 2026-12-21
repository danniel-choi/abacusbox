import assert from "node:assert/strict";
import test from "node:test";
import { calculators } from "../lib/calculators";
import { CALCULATOR_GROUP_META, readDirectoryFilters } from "../lib/calculator-directory";

test("directory links accept every registered category and group", () => {
  for (const category of new Set(calculators.map((item) => item.category))) {
    const params = new URLSearchParams({ category, q: "수수료 계산" });
    const filters = readDirectoryFilters(new URLSearchParams(params.toString()));
    assert.equal(filters.initialCategory, category);
    assert.equal(filters.initialQuery, "수수료 계산");
  }
  for (const group of Object.keys(CALCULATOR_GROUP_META)) {
    assert.equal(readDirectoryFilters(new URLSearchParams({ group })).initialGroup, group);
  }
});

test("missing and unknown filters preserve page defaults", () => {
  for (const search of ["", "group=constructor&category=unknown", "group=__proto__"]) {
    assert.deepEqual(readDirectoryFilters(new URLSearchParams(search), "게임", "game"), {
      initialCategory: "게임", initialGroup: "game", initialQuery: "", initialSort: "recommended"
    });
  }
});

test("directory links restore supported sort orders", () => {
  for (const sort of ["group", "name", "recommended", "invalid"]) {
    const filters = readDirectoryFilters(new URLSearchParams({ sort }));
    assert.equal(filters.initialSort, sort === "invalid" ? "recommended" : sort);
  }
});
