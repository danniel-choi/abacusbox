export const minimumWageStandards = {
  2026: { hourlyRate: 10_320, monthlyEquivalent209: 2_156_880 },
  2027: { hourlyRate: 10_700, monthlyEquivalent209: 2_236_300 }
} as const;

export type MinimumWageYear = keyof typeof minimumWageStandards;

export function getMinimumWageDefaultYear(date = new Date()): MinimumWageYear {
  const year = Number(new Intl.DateTimeFormat("en", { timeZone: "Asia/Seoul", year: "numeric" }).format(date));
  return year >= 2027 ? 2027 : 2026;
}

export function getMinimumWageStandard(year: number) {
  return year === 2027 ? minimumWageStandards[2027] : minimumWageStandards[2026];
}
