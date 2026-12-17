import type { CalculatorCategory } from "@/lib/calculators";

export const GEO_LOCALES = ["ko-KR", "en-US", "ja-JP"] as const;

export function getApplicationCategory(category: CalculatorCategory): string {
  switch (category) {
    case "금융":
    case "세금":
      return "FinanceApplication";
    case "수학":
    case "과학":
      return "EducationalApplication";
    case "게임":
      return "GameApplication";
    default:
      return "UtilitiesApplication";
  }
}

export function buildEntityId(path: string): string {
  return `https://www.abacusbox.com${path}#calculator`;
}
