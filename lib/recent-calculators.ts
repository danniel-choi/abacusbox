import type { CalculatorSlug } from "./calculators";
import { createCalculatorListStorage } from "./calculator-list-storage";

const recent = createCalculatorListStorage("calcrule:recent-calculators", 8);
export const { snapshot: readRecentSnapshot, parse: parseRecentCalculators, subscribe: subscribeToRecentCalculators } = recent;

export function updateRecentCalculators(visited?: CalculatorSlug) {
  const previous = parseRecentCalculators(readRecentSnapshot());
  recent.write(visited ? [visited, ...previous.filter((slug) => slug !== visited)] : null);
}
