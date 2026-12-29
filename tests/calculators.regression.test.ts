import assert from "node:assert/strict";
import test from "node:test";
import { calculators, type CalculatorConfig } from "../lib/calculators";
import { hasCalculatorValueError, normalizeCalculatorValues } from "../lib/calculator-validation";

function valuesFor(calculator: CalculatorConfig, mode: "default" | "min" | "max") {
  return Object.fromEntries(calculator.fields.map((field) => {
    const bound = mode === "min" && Number.isFinite(field.min)
      ? field.min
      : mode === "max" && Number.isFinite(field.max)
        ? field.max
        : undefined;
    const value = bound ?? field.defaultValue;
    return [field.name, value];
  }));
}

function assertResultShape(calculator: CalculatorConfig, mode: string, result: ReturnType<CalculatorConfig["calculate"]>) {
  assert.equal(typeof result.headline, "string", `${calculator.slug}/${mode}: headline must be a string`);
  assert.ok(result.headline.length > 0, `${calculator.slug}/${mode}: headline must not be empty`);
  assert.equal(typeof result.subline, "string", `${calculator.slug}/${mode}: subline must be a string`);
  assert.ok(Array.isArray(result.rows), `${calculator.slug}/${mode}: rows must be an array`);
  assert.ok(Array.isArray(result.chart), `${calculator.slug}/${mode}: chart must be an array`);
  for (const row of result.rows) {
    assert.ok(row.label, `${calculator.slug}/${mode}: result row label is required`);
    assert.equal(typeof row.value, "string", `${calculator.slug}/${mode}: result row value must be a string`);
  }
  for (const point of result.chart) {
    assert.ok(point.name, `${calculator.slug}/${mode}: chart point name is required`);
    assert.ok(Number.isFinite(point.value), `${calculator.slug}/${mode}: chart point must be finite`);
  }
}

test("every registered calculator has complete content metadata", () => {
  assert.equal(new Set(calculators.map((calculator) => calculator.slug)).size, calculators.length, "calculator slugs must be unique");
  for (const calculator of calculators) {
    assert.ok(calculator.title, `${calculator.slug}: title is required`);
    assert.ok(calculator.description, `${calculator.slug}: description is required`);
    assert.ok(calculator.guide.length > 0, `${calculator.slug}: guide is required`);
    assert.ok(calculator.checkpoints.length > 0, `${calculator.slug}: checkpoints are required`);
    assert.ok(calculator.faqs.length > 0, `${calculator.slug}: FAQ is required`);
    for (const field of calculator.fields) {
      assert.ok(field.name && field.label, `${calculator.slug}: input field name and label are required`);
      assert.ok(Number.isFinite(field.defaultValue), `${calculator.slug}/${field.name}: default value must be finite`);
      if (field.min !== undefined && field.max !== undefined) {
        assert.ok(field.min <= field.max, `${calculator.slug}/${field.name}: min must not exceed max`);
      }
    }
  }
});

for (const calculator of calculators) {
  test(`${calculator.slug} returns a stable result at default and boundaries`, () => {
    for (const mode of ["default", "min", "max"] as const) {
      const result = calculator.calculate(valuesFor(calculator, mode));
      assertResultShape(calculator, mode, result);
    }
  });
}

test("representative financial calculations preserve expected relationships", () => {
  const loan = calculators.find((calculator) => calculator.slug === "loan-interest");
  assert.ok(loan);
  const base = loan.calculate({ principal: 100_000_000, rate: 4, years: 30, repaymentType: 0 });
  const zeroRate = loan.calculate({ principal: 100_000_000, rate: 0, years: 30, repaymentType: 0 });
  assert.notEqual(base.headline, zeroRate.headline, "interest-bearing and zero-rate loans must differ");

  const percent = calculators.find((calculator) => calculator.slug === "percent");
  assert.ok(percent);
  const result = percent.calculate({ baseValue: 200, compareValue: 250, percentValue: 15 });
  assert.match(result.headline, /25/);
});

test("Lineage Classic growth result reports model range position, not player percentile", () => {
  const calculator = calculators.find((item) => item.slug === "lineage-classic-lucky-character");
  assert.ok(calculator);
  const result = calculator.calculate({
    ...valuesFor(calculator, "default"),
    characterClass: 1,
    level: 2,
    con: 10,
    wis: 9,
    currentHp: 31,
    currentMp: 3
  });

  assert.equal(result.rows.find((row) => row.label === "HP 기대 범위 내 위치")?.value, "C급 · 50.0%");
  assert.equal(result.rows.find((row) => row.label === "MP 기대 범위 내 위치")?.value, "S급 · 100.0%");
  assert.doesNotMatch(`${result.headline} ${result.subline} ${result.rows.map((row) => row.value).join(" ")}`, /상위 약|상위 5%권/);
  assert.match(calculator.faqs.find((faq) => faq.question.includes("전체 이용자"))?.answer || "", /실제 확률 분포/);
});

test("shared input normalization protects calculations from invalid values", () => {
  const calculator = calculators.find((item) => item.slug === "loan-interest");
  assert.ok(calculator);
  const normalized = normalizeCalculatorValues(calculator, { principal: -1, rate: 999, years: Number.NaN, repaymentType: 99 });
  assert.deepEqual(normalized, { principal: 1_000_000, rate: 20, years: 20, repaymentType: 0 });
  assert.equal(hasCalculatorValueError(calculator, { principal: -1, rate: 999, years: Number.NaN, repaymentType: 99 }), true);
  assert.equal(hasCalculatorValueError(calculator, normalized), false);
});

test("birth hour comparison uses the same date and the existing time pillar calculation", () => {
  const calculator = calculators.find((item) => item.slug === "saju-time-pillar")!;
  const run = (hour: number, compareHour?: number) => calculator.calculate({
    ...valuesFor(calculator, "default"), hour, ...(compareHour === undefined ? {} : { compareHour })
  }).rows;
  assert.ok(!run(0).some(row => row.label === "두 시각 비교"));
  for (const [first, second, expected] of [[23, 0, "같은 시주"], [0, 1, "다른 시주"], [1, 2, "같은 시주"]] as const) {
    const rows = run(first, second);
    assert.equal(rows.find(row => row.label === "두 시각 비교")?.value, expected);
    assert.equal(rows.find(row => row.label === "비교 시각의 시주")?.value,
      `${second}시 · ${run(second).find(row => row.label === "시주")?.value}`);
  }
});

test("minimum wage translations preserve amounts and both assessment outcomes", () => {
  const calculator = calculators.find(item => item.slug === "minimum-wage")!;
  for (const monthlyComparableWage of [1000000, 3000000]) {
    const inputs = { ...valuesFor(calculator, "default"), monthlyComparableWage };
    const original = calculator.calculate(inputs);
    for (const locale of ["en", "ja"] as const) {
      const result = calculator.calculate(inputs, { locale });
      assert.deepEqual(result.chart, original.chart);
      assert.doesNotMatch([result.headline, result.subline, ...result.rows.map(row => row.value)].join(" "), /[가-힣]/);
      assert.deepEqual(result.rows.map(row => row.value.match(/[\d,.]+/g)), original.rows.map(row => row.value.match(/[\d,.]+/g)));
      assert.match(result.headline, monthlyComparableWage === 1000000 ? /shortfall|不足分/ : /Meets|満たして/);
    }
  }
});
