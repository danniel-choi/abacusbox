import assert from "node:assert/strict";
import test from "node:test";
import { getCalculatorBySlug } from "../lib/calculators";

test("final exam target handles both weight endpoints and rounds the threshold upward", () => {
  const grade = (courseAverage: number, targetGrade: number, examWeight: number) =>
    getCalculatorBySlug("final-exam-target").calculate({ courseAverage, targetGrade, examWeight }).headline;
  assert.equal(grade(80, 85, 40), "92.5점");
  assert.equal(grade(80, 85, 30), "96.67점");
  assert.equal(grade(80, 80, 0), "목표 확보");
  assert.equal(grade(80, 81, 0), "목표 달성 불가");
  assert.equal(grade(80, 100, 100), "100점");
  assert.equal(grade(80, 99, 40), "목표 달성 불가");
});

test("flooring separates measured area from allowances and rounds boxes up", () => {
  const calculate = getCalculatorBySlug("floor-area-square-feet").calculate;
  const input = { roomLength: 5, roomWidth: 4, floorAllowance: 10, boxCoverage: 2 };
  assert.equal(calculate(input).headline, "215.28 ft²");
  assert.deepEqual(calculate(input).rows.map(row => row.value), ["20 m²", "22 m²", "11상자"]);
  assert.equal(calculate({ ...input, floorAllowance: 10.1 }).rows[2].value, "12상자");
});

test("concrete converts cm to m and litres to whole bags without rounding early", () => {
  const calculate = getCalculatorBySlug("concrete-slab-volume").calculate;
  const input = { slabLength: 4, slabWidth: 3, slabThickness: 10, concreteAllowance: 5, bagYield: 15 };
  assert.equal(calculate(input).headline, "1.26 m³");
  assert.deepEqual(calculate(input).rows.map(row => row.value), ["1.2 m³", "1260 L", "84포대"]);
  assert.equal(calculate({ ...input, concreteAllowance: 5.1 }).rows[2].value, "85포대");
});
