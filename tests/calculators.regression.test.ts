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

test("shared input normalization protects calculations from invalid values", () => {
  const calculator = calculators.find((item) => item.slug === "loan-interest");
  assert.ok(calculator);
  const normalized = normalizeCalculatorValues(calculator, { principal: -1, rate: 999, years: Number.NaN, repaymentType: 99 });
  assert.deepEqual(normalized, { principal: 1_000_000, rate: 20, years: 20, repaymentType: 0 });
  assert.equal(hasCalculatorValueError(calculator, { principal: -1, rate: 999, years: Number.NaN, repaymentType: 99 }), true);
  assert.equal(hasCalculatorValueError(calculator, normalized), false);
});
