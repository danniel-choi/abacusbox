import type { CalculatorConfig } from "./calculators";

export type CalculatorValues = Record<string, number>;

/**
 * Normalizes values before a calculation runs. HTML min/max attributes are
 * useful hints, but they do not protect the calculation function from query
 * strings, localStorage, or programmatic input.
 */
export function normalizeCalculatorValues(calculator: Pick<CalculatorConfig, "fields">, values: CalculatorValues): CalculatorValues {
  return Object.fromEntries(calculator.fields.map((field) => {
    const raw = Number(values[field.name]);
    let value = Number.isFinite(raw) ? raw : field.defaultValue;

    if (field.min !== undefined && Number.isFinite(field.min)) value = Math.max(value, field.min);
    if (field.max !== undefined && Number.isFinite(field.max)) value = Math.min(value, field.max);

    if (field.options?.length && !field.options.some((option) => option.value === value)) {
      value = field.defaultValue;
    }

    return [field.name, value];
  }));
}

export function hasCalculatorValueError(calculator: Pick<CalculatorConfig, "fields">, values: CalculatorValues) {
  return calculator.fields.some((field) => {
    const value = Number(values[field.name]);
    return !Number.isFinite(value)
      || (field.min !== undefined && value < field.min)
      || (field.max !== undefined && value > field.max)
      || Boolean(field.options?.length && !field.options.some((option) => option.value === value));
  });
}
