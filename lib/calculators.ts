import { planningCalculators } from "./planning-calculators";
import Decimal from "decimal.js";
import { floorToTen, formatPercent, formatWon } from "@/lib/format";
import { legalStandards } from "@/lib/constants";
import { getFeaturedFortuneYear } from "@/lib/fortune-year";
import { getMinimumWageDefaultYear, getMinimumWageStandard } from "@/lib/minimum-wage";

const minimumWageDefaultYear = getMinimumWageDefaultYear();
const defaultFortuneYear = getFeaturedFortuneYear();

export type CalculatorSlug =
  | "minimum-wage"
  | "unpaid-wage"
  | "unemployment"
  | "severance"
  | "weekly-holiday"
  | "hourly-wage"
  | "annual-leave"
  | "annual-leave-grant"
  | "parental-leave"
  | "net-salary"
  | "samsung-skhynix-bonus"
  | "debt-relief-calculator"
  | "loan-interest"
  | "loan-dsr"
  | "apr-calculator"
  | "housing-subscription"
  | "comprehensive-income-tax"
  | "earned-income-tax"
  | "year-end-tax-settlement"
  | "inheritance-tax"
  | "capital-gains-tax"
  | "compound-interest"
  | "wealth-planning-calculator"
  | "inflation-calculator"
  | "money-value-calculator"
  | "roi-calculator"
  | "present-value"
  | "bmi"
  | "calorie-calculator"
  | "daily-intake"
  | "ovulation-calculator"
  | "pregnancy-week-calculator"
  | "alcohol-metabolism-time-calculator"
  | "pet-age"
  | "korean-age"
  | "anniversary-calculator"
  | "milestone-birthday"
  | "lunar-solar-converter"
  | "zodiac-sign"
  | "unit-converter"
  | "real-estate-acquisition-tax"
  | "car-maintenance"
  | "traffic-fine-penalty"
  | "vehicle-inspection-period"
  | "moving-cost"
  | "mobile-plan"
  | "seller-profit"
  | "si-outsourcing-price"
  | "ad-performance-calculator"
  | "marketing-budget-calculator"
  | "revenue-goal-planner"
  | "adsense-revenue"
  | "youtube-ad-revenue"
  | "military-discharge-date"
  | "lump-sum-deposit"
  | "break-even"
  | "jeonse-vs-monthly-rent"
  | "gpa"
  | "csat-score-calculator"
  | "school-grade"
  | "kinship-calculator"
  | "exchange-rate"
  | "vat"
  | "discount-rate"
  | "distance-calculator"
  | "speed-distance-calculator"
  | "date-diff"
  | "dday"
  | "date-add"
  | "stopwatch"
  | "internet-speed-test"
  | "pyeong-converter"
  | "random-number"
  | "draw-probability"
  | "game-item-sale-tax"
  | "lineage-classic-lucky-character"
  | "lineage-classic-hunting-efficiency"
  | "blox-fruits-calculator"
  | "robux-calculator"
  | "clash-of-clans-calculator"
  | "lol-skill-haste"
  | "diablo2-attack-speed"
  | "diablo3-gem-calculator"
  | "fc-transfer-fee"
  | "market-exchange-calculator"
  | "win-rate-calculator"
  | "edpi-calculator"
  | "mouse-sensitivity-converter"
  | "rank-climb-calculator"
  | "game-effective-health-calculator"
  | "rank-rarity-calculator"
  | "text-counter"
  | "tip-calculator"
  | "poker-equity-calculator"
  | "spending-habit-score"
  | "salary-vanish-calculator"
  | "fire-retirement-age"
  | "password-generator"
  | "standard-deviation"
  | "bmr-calculator"
  | "ideal-weight"
  | "one-rep-max"
  | "sleep-calculator"
  | "running-pace"
  | "loan-prepayment"
  | "refinance-calculator"
  | "credit-card-payoff"
  | "retirement-savings"
  | "rental-property-roi"
  | "percent"
  | "loan-amortization"
  | "youth-future-savings"
  | "youth-leap-account"
  | "earned-income-tax-credit"
  | "kpass-refund"
  | "childbirth-grant"
  | "child-support-calculator"
  | "divorce-child-support-calculator"
  | "isa-tax"
  | "card-installment"
  | "retirement-income-tax"
  | "savings"
  | "pension-tax"
  | "survivor-pension"
  | "kr-etf"
  | "stock-return"
  | "coin-profit-calculator"
  | "stock-average-price"
  | "stock-valuation"
  | "crypto-investment-growth"
  | "gold-price-calculator"
  | "silver-price-calculator"
  | "auto-installment"
  | "fuel-cost"
  | "estimated-mileage-calculator"
  | "lotto-generator"
  | "lotto-probability"
  | "lightning-strike-probability"
  | "cbm-freight"
  | "subscription-revenue"
  | "real-estate-brokerage-fee"
  | "property-tax"
  | "monthly-home-cost"
  | "graphing-calculator"
  | "scientific-calculator"
  | "four-function-calculator"
  | "math-notes"
  | "matrix-calculator"
  | "derivative-calculator"
  | "integral-calculator"
  | "quadratic-formula"
  | "factoring-calculator"
  | "logarithm-calculator"
  | "power-calculator"
  | "current-voltage-calculator"
  | "inequality-calculator"
  | "geometry-tool"
  | "three-d-calculator"
  | "web-calculator"
  | "korean-zodiac"
  | "samjae-calculator"
  | "sexagenary-cycle"
  | "lunar-leap-month"
  | "saju-five-elements"
  | "ipchun-calculator"
  | "saju-day-master"
  | "yearly-fortune-keyword"
  | "new-year-fortune"
  | "tojeong-bigyeol"
  | "saju-time-pillar"
  | "manse-ryeok"
  | "birth-tree"
  | "hwagaesal-calculator"
  | "hongyeomsal-calculator"
  | "yeokmasal-calculator"
  | "banansal-calculator"
  | "zodiac-compatibility"
  | "mbti-compatibility"
  | "jangseongsal-calculator"
  | "taegeuk-gwiin-calculator"
  | "gwimungwan-sal-calculator"
  | "age-nine-calculator"
  | "jisal-calculator"
  | "geopsal-calculator"
  | "jaesal-calculator"
  | "cheonsal-calculator"
  | "nyeonsal-calculator"
  | "wolsal-calculator"
  | "mangsinsal-calculator"
  | "yukhaesal-calculator"
  | "munchang-gwiin-calculator"
  | "hwang-eun-daesa-calculator"
  | "hakdang-gwiin-calculator"
  | "cheonju-gwiin-calculator"
  | "cheoneul-gwiin-calculator"
  | "cheondeok-gwiin-calculator"
  | "woldeok-gwiin-calculator"
  | "bokseong-gwiin-calculator"
  | "mungok-gwiin-calculator"
  | "gwangwi-hakgwan-calculator"
  | "orbital-period-calculator"
  | "light-year-parsec-converter"
  | "moon-phase-calculator"
  | "albedo-calculator"
  | "escape-velocity-calculator"
  | "asteroid-close-approach-calculator"
  | "absolute-magnitude-calculator"
  | "apparent-magnitude-calculator"
  | "sunrise-sunset-calculator"
  | "final-exam-target"
  | "floor-area-square-feet"
  | "concrete-slab-volume"
  | "tarot-birth-card-calculator";

export type CalculatorCategory = "노무" | "금융" | "세금" | "생활" | "수학" | "과학" | "게임" | "사주";

export type InputField = {
  name: string;
  label: string;
  type: "number" | "select";
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  options?: { label: string; value: number }[];
  defaultValue: number;
  help?: string;
};

export type ResultRow = {
  label: string;
  value: string;
  tone?: "strong" | "muted";
};

export type ChartPoint = {
  name: string;
  value: number;
};

export type CalculatorResult = {
  headline: string;
  subline: string;
  rows: ResultRow[];
  chart: ChartPoint[];
};

type CalculatorContext = {
  locale?: import("./i18n").Locale;
  refreshKey?: number;
};

export type CalculatorConfig = {
  slug: CalculatorSlug;
  title: string;
  description: string;
  category: CalculatorCategory;
  keywords: string[];
  badge: string;
  audience: string;
  fields: InputField[];
  actionLabel?: string;
  guideTitle: string;
  guide: string[];
  checkpoints: string[];
  faqs: { question: string; answer: string }[];
  calculate: (values: Record<string, number>, context?: CalculatorContext) => CalculatorResult;
};

function d(value: number) {
  return new Decimal(Number.isFinite(value) ? value : 0);
}

function unemploymentDays(age: number, months: number) {
  const years = months / 12;
  if (years < 1) return 0;
  if (age >= 50) {
    if (years < 3) return 150;
    if (years < 5) return 180;
    if (years < 10) return 210;
    return 270;
  }
  if (years < 3) return 120;
  if (years < 5) return 150;
  if (years < 10) return 180;
  return 240;
}

function monthlyLoanPayment(principal: number, annualRate: number, years: number) {
  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) return principal / months;
  return principal * (monthlyRate * (1 + monthlyRate) ** months) / ((1 + monthlyRate) ** months - 1);
}

const CHILD_SUPPORT_INCOME_BANDS = [
  { label: "0~199만원", min: 0, max: 1999999 },
  { label: "200~299만원", min: 2000000, max: 2999999 },
  { label: "300~399만원", min: 3000000, max: 3999999 },
  { label: "400~499만원", min: 4000000, max: 4999999 },
  { label: "500~599만원", min: 5000000, max: 5999999 },
  { label: "600~699만원", min: 6000000, max: 6999999 },
  { label: "700~799만원", min: 7000000, max: 7999999 },
  { label: "800~899만원", min: 8000000, max: 8999999 },
  { label: "900~999만원", min: 9000000, max: 9999999 },
  { label: "1,000~1,199만원", min: 10000000, max: 11999999 },
  { label: "1,200만원 이상", min: 12000000, max: Infinity }
];

const CHILD_SUPPORT_AGE_BANDS = [
  { label: "0~2세", min: 0, max: 2, minimum: 264000, amounts: [621000, 752000, 945000, 1098000, 1245000, 1401000, 1582000, 1789000, 1997000, 2095000, 2207000] },
  { label: "3~5세", min: 3, max: 5, minimum: 268000, amounts: [631000, 759000, 949000, 1113000, 1266000, 1422000, 1598000, 1807000, 2017000, 2116000, 2245000] },
  { label: "6~8세", min: 6, max: 8, minimum: 272000, amounts: [648000, 767000, 959000, 1140000, 1292000, 1479000, 1614000, 1850000, 2065000, 2137000, 2312000] },
  { label: "9~11세", min: 9, max: 11, minimum: 281000, amounts: [667000, 782000, 988000, 1163000, 1318000, 1494000, 1630000, 1887000, 2137000, 2180000, 2405000] },
  { label: "12~14세", min: 12, max: 14, minimum: 295000, amounts: [679000, 790000, 998000, 1280000, 1423000, 1598000, 1711000, 1984000, 2159000, 2223000, 2476000] },
  { label: "15~18세", min: 15, max: 18, minimum: 319000, amounts: [703000, 957000, 1227000, 1402000, 1604000, 1794000, 1964000, 2163000, 2246000, 2540000, 2883000] }
];

function childSupportIncomeBandIndex(monthlyIncome: number) {
  const safeIncome = Math.max(monthlyIncome, 0);
  const index = CHILD_SUPPORT_INCOME_BANDS.findIndex((band) => safeIncome >= band.min && safeIncome <= band.max);
  return index >= 0 ? index : CHILD_SUPPORT_INCOME_BANDS.length - 1;
}

function childSupportAgeBand(age: number) {
  const safeAge = Math.min(Math.max(Math.floor(age), 0), 18);
  return CHILD_SUPPORT_AGE_BANDS.find((band) => safeAge >= band.min && safeAge <= band.max) || CHILD_SUPPORT_AGE_BANDS[0];
}

function childSupportChildrenFactor(childCount: number, applyAdjustment: boolean) {
  if (!applyAdjustment) return 1;
  if (childCount <= 1) return 1.065;
  if (childCount >= 3) return 0.783;
  return 1;
}

function childSupportRegionFactor(regionType: number) {
  if (regionType === 1) return 1.079;
  if (regionType === 2) return 0.835;
  return 1;
}

function equalPrincipalFirstPayment(principal: number, annualRate: number, years: number) {
  const months = years * 12;
  const monthlyPrincipal = principal / months;
  const firstInterest = principal * (annualRate / 100 / 12);
  return monthlyPrincipal + firstInterest;
}

function equalPrincipalAveragePayment(principal: number, annualRate: number, years: number) {
  const months = years * 12;
  return (equalPrincipalFirstPayment(principal, annualRate, years) + principal / months) / 2;
}

function estimateApr(principal: number, monthlyPayment: number, months: number, fees: number) {
  const netProceeds = Math.max(principal - fees, 0);
  if (netProceeds <= 0 || monthlyPayment <= 0 || months <= 0) return 0;

  let low = 0;
  let high = 1;
  for (let i = 0; i < 80; i += 1) {
    const mid = (low + high) / 2;
    const presentValue = monthlyPayment * (1 - (1 + mid) ** -months) / mid;
    if (presentValue > netProceeds) {
      low = mid;
    } else {
      high = mid;
    }
  }

  return ((low + high) / 2) * 12 * 100;
}

function compoundFutureValue(initial: number, monthlyContribution: number, annualRate: number, years: number) {
  const months = years * 12;
  const monthlyRate = annualRate / 100 / 12;
  if (monthlyRate === 0) {
    return initial + monthlyContribution * months;
  }

  const initialFuture = initial * (1 + monthlyRate) ** months;
  const contributionFuture = monthlyContribution * (((1 + monthlyRate) ** months - 1) / monthlyRate);
  return initialFuture + contributionFuture;
}

function parentalLeaveMonthlyBenefit(monthlyWage: number, monthIndex: number) {
  if (monthIndex <= 3) {
    return Math.min(Math.max(monthlyWage, 700000), 2500000);
  }
  if (monthIndex <= 6) {
    return Math.min(Math.max(monthlyWage, 700000), 2000000);
  }
  return Math.min(Math.max(monthlyWage * 0.8, 700000), 1600000);
}

function annualLeaveGrantedDays(yearsWorked: number, attendanceRate: number, fullMonthAttendanceDays: number) {
  if (yearsWorked < 1) {
    return Math.min(Math.max(Math.floor(fullMonthAttendanceDays), 0), 11);
  }

  if (attendanceRate < 80) {
    return Math.min(Math.max(Math.floor(fullMonthAttendanceDays), 0), 11);
  }

  const extra = Math.min(Math.floor((yearsWorked - 1) / 2), 10);
  return Math.min(15 + extra, 25);
}

const trafficFineRules = {
  speed20: {
    label: "속도위반 20km/h 이하",
    penalty: { passenger: 40000, van: 40000, motorcycle: 30000 },
    fine: { passenger: 30000, van: 30000, motorcycle: 20000 },
    points: 0,
    earlyDiscountable: true
  },
  speed40: {
    label: "속도위반 20km/h 초과~40km/h 이하",
    penalty: { passenger: 70000, van: 80000, motorcycle: 50000 },
    fine: { passenger: 60000, van: 70000, motorcycle: 40000 },
    points: 15,
    earlyDiscountable: false
  },
  speed60: {
    label: "속도위반 40km/h 초과~60km/h 이하",
    penalty: { passenger: 100000, van: 110000, motorcycle: 70000 },
    fine: { passenger: 90000, van: 100000, motorcycle: 60000 },
    points: 30,
    earlyDiscountable: false
  },
  speedOver60: {
    label: "속도위반 60km/h 초과",
    penalty: { passenger: 130000, van: 140000, motorcycle: 90000 },
    fine: { passenger: 120000, van: 130000, motorcycle: 80000 },
    points: 60,
    earlyDiscountable: false
  },
  signal: {
    label: "신호·지시 위반",
    penalty: { passenger: 70000, van: 80000, motorcycle: 50000 },
    fine: { passenger: 60000, van: 70000, motorcycle: 40000 },
    points: 15,
    earlyDiscountable: false
  },
  centerLine: {
    label: "중앙선 침범",
    penalty: { passenger: 90000, van: 100000, motorcycle: 70000 },
    fine: { passenger: 60000, van: 70000, motorcycle: 40000 },
    points: 30,
    earlyDiscountable: false
  },
  busLane: {
    label: "버스전용차로 위반",
    penalty: { passenger: 60000, van: 70000, motorcycle: 50000 },
    fine: { passenger: 50000, van: 60000, motorcycle: 40000 },
    points: 10,
    earlyDiscountable: false
  },
  parking: {
    label: "주정차 위반",
    penalty: { passenger: 40000, van: 50000, motorcycle: 40000 },
    fine: { passenger: 40000, van: 50000, motorcycle: 40000 },
    points: 0,
    earlyDiscountable: true
  },
  phone: {
    label: "운전 중 휴대전화 사용",
    penalty: { passenger: 70000, van: 80000, motorcycle: 50000 },
    fine: { passenger: 60000, van: 70000, motorcycle: 40000 },
    points: 15,
    earlyDiscountable: false
  },
  seatbelt: {
    label: "안전띠 미착용",
    penalty: { passenger: 30000, van: 30000, motorcycle: 30000 },
    fine: { passenger: 30000, van: 30000, motorcycle: 30000 },
    points: 0,
    earlyDiscountable: false
  }
} as const;

type TrafficFineRuleKey = keyof typeof trafficFineRules;
type TrafficVehicleKey = "passenger" | "van" | "motorcycle";

function trafficRuleKey(value: number): TrafficFineRuleKey {
  const keys = Object.keys(trafficFineRules) as TrafficFineRuleKey[];
  return keys[Math.min(Math.max(Math.round(value), 0), keys.length - 1)];
}

function trafficVehicleKey(value: number): TrafficVehicleKey {
  if (value === 1) return "van";
  if (value === 2) return "motorcycle";
  return "passenger";
}

function applyTrafficProtectionZone(amount: number, isProtectionZone: boolean, ruleKey: TrafficFineRuleKey) {
  if (!isProtectionZone) return amount;
  if (!["speed20", "speed40", "speed60", "speedOver60", "signal", "parking"].includes(ruleKey)) return amount;
  return amount * 2;
}

function comprehensiveIncomeTax(taxBase: number) {
  if (taxBase <= 14000000) return taxBase * 0.06;
  if (taxBase <= 50000000) return 840000 + (taxBase - 14000000) * 0.15;
  if (taxBase <= 88000000) return 6240000 + (taxBase - 50000000) * 0.24;
  if (taxBase <= 150000000) return 15360000 + (taxBase - 88000000) * 0.35;
  if (taxBase <= 300000000) return 37060000 + (taxBase - 150000000) * 0.38;
  if (taxBase <= 500000000) return 94060000 + (taxBase - 300000000) * 0.4;
  if (taxBase <= 1000000000) return 174060000 + (taxBase - 500000000) * 0.42;
  return 384060000 + (taxBase - 1000000000) * 0.45;
}

function earnedIncomeDeduction(grossPay: number) {
  const deduction =
    grossPay <= 5000000
      ? grossPay * 0.7
      : grossPay <= 15000000
        ? 3500000 + (grossPay - 5000000) * 0.4
        : grossPay <= 45000000
          ? 7500000 + (grossPay - 15000000) * 0.15
          : grossPay <= 100000000
            ? 12000000 + (grossPay - 45000000) * 0.05
            : 14750000 + (grossPay - 100000000) * 0.02;

  return Math.min(deduction, 20000000);
}

function earnedIncomeTaxCredit(incomeTax: number, grossPay: number) {
  const baseCredit = incomeTax <= 1300000 ? incomeTax * 0.55 : 715000 + (incomeTax - 1300000) * 0.3;
  const cap =
    grossPay <= 33000000
      ? 740000
      : grossPay <= 70000000
        ? Math.max(740000 - (grossPay - 33000000) * 0.008, 660000)
        : grossPay <= 120000000
          ? Math.max(660000 - (grossPay - 70000000) * 0.5, 500000)
          : Math.max(500000 - (grossPay - 120000000) * 0.5, 200000);

  return Math.min(baseCredit, cap);
}

function childWithholdingReductionMonthly(children: number) {
  const count = Math.max(Math.floor(children), 0);
  if (count <= 0) return 0;
  if (count === 1) return 20830;
  if (count === 2) return 45830;
  return 45830 + (count - 2) * 33330;
}

function creditCardIncomeDeduction(grossPay: number, creditCard: number, checkCash: number, marketTransit: number) {
  let threshold = grossPay * 0.25;
  const applyAfterThreshold = (amount: number, rate: number) => {
    const usedForThreshold = Math.min(amount, threshold);
    threshold -= usedForThreshold;
    return Math.max(amount - usedForThreshold, 0) * rate;
  };

  const rawDeduction =
    applyAfterThreshold(creditCard, 0.15) +
    applyAfterThreshold(checkCash, 0.3) +
    applyAfterThreshold(marketTransit, 0.4);
  const cap = grossPay <= 70000000 ? 3000000 : grossPay <= 120000000 ? 2500000 : 2000000;

  return Math.min(rawDeduction, cap);
}

function housingHomelessScore(years: number, isIneligible = false) {
  if (isIneligible) return 0;
  const safeYears = Math.max(Math.floor(years), 0);
  if (safeYears >= 15) return 32;
  return Math.min((safeYears + 1) * 2, 30);
}

function housingDependentScore(dependents: number) {
  const safeDependents = Math.min(Math.max(Math.floor(dependents), 0), 6);
  return 5 + safeDependents * 5;
}

function housingSubscriptionScore(months: number) {
  const safeMonths = Math.max(Math.floor(months), 0);
  if (safeMonths < 6) return 1;
  if (safeMonths < 12) return 2;
  if (safeMonths >= 180) return 17;
  return Math.min(Math.floor(safeMonths / 12) + 2, 16);
}

function housingPeriodLabel(months: number) {
  const safeMonths = Math.max(Math.floor(months), 0);
  const years = Math.floor(safeMonths / 12);
  const remainMonths = safeMonths % 12;
  if (years === 0) return `${remainMonths.toLocaleString("ko-KR")}개월`;
  if (remainMonths === 0) return `${years.toLocaleString("ko-KR")}년`;
  return `${years.toLocaleString("ko-KR")}년 ${remainMonths.toLocaleString("ko-KR")}개월`;
}

function inheritanceTax(taxBase: number) {
  if (taxBase <= 100000000) return taxBase * 0.1;
  if (taxBase <= 500000000) return taxBase * 0.2 - 10000000;
  if (taxBase <= 1000000000) return taxBase * 0.3 - 60000000;
  if (taxBase <= 3000000000) return taxBase * 0.4 - 160000000;
  return taxBase * 0.5 - 460000000;
}

function realEstateAcquisitionRate(homePrice: number) {
  if (homePrice <= 600000000) return 0.01;
  if (homePrice <= 900000000) {
    return (((homePrice * 2) / 300000000) - 3) / 100;
  }
  return 0.03;
}

function addMonthsClampedUtc(date: Date, monthsToAdd: number) {
  const targetMonthIndex = date.getUTCMonth() + monthsToAdd;
  const targetYear = date.getUTCFullYear() + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  return makeUtcDate(targetYear, targetMonth + 1, Math.min(date.getUTCDate(), lastDay));
}

function addMonthsClampedUtcWithStatus(date: Date, monthsToAdd: number) {
  const targetMonthIndex = date.getUTCMonth() + monthsToAdd;
  const targetYear = date.getUTCFullYear() + Math.floor(targetMonthIndex / 12);
  const targetMonth = ((targetMonthIndex % 12) + 12) % 12;
  const lastDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clamped = date.getUTCDate() > lastDay;
  return {
    date: makeUtcDate(targetYear, targetMonth + 1, Math.min(date.getUTCDate(), lastDay)),
    clamped
  };
}

function daysBetweenDates(from: Date, to: Date) {
  const dayMs = 1000 * 60 * 60 * 24;
  return Math.round((to.getTime() - from.getTime()) / dayMs);
}

function youthLeapMonthlyContribution(monthlyDeposit: number, incomeBand: number) {
  const deposit = Math.min(Math.max(monthlyDeposit, 0), 700000);
  if (incomeBand === 0) {
    return Math.min(deposit, 400000) * 0.06 + Math.min(Math.max(deposit - 400000, 0), 300000) * 0.03;
  }
  if (incomeBand === 1) {
    return Math.min(deposit, 500000) * 0.046 + Math.min(Math.max(deposit - 500000, 0), 200000) * 0.03;
  }
  if (incomeBand === 2) {
    return Math.min(deposit, 600000) * 0.037 + Math.min(Math.max(deposit - 600000, 0), 100000) * 0.03;
  }
  if (incomeBand === 3) {
    return Math.min(deposit, 700000) * 0.03;
  }
  return 0;
}

function retirementServiceDeduction(years: number) {
  const serviceYears = Math.max(Math.floor(years), 1);
  if (serviceYears <= 5) return serviceYears * 1000000;
  if (serviceYears <= 10) return 5000000 + (serviceYears - 5) * 2000000;
  if (serviceYears <= 20) return 15000000 + (serviceYears - 10) * 2500000;
  return 40000000 + (serviceYears - 20) * 3000000;
}

function retirementConvertedSalaryDeduction(convertedSalary: number) {
  if (convertedSalary <= 8000000) return convertedSalary;
  if (convertedSalary <= 70000000) return 8000000 + (convertedSalary - 8000000) * 0.6;
  if (convertedSalary <= 100000000) return 45200000 + (convertedSalary - 70000000) * 0.55;
  if (convertedSalary <= 300000000) return 61700000 + (convertedSalary - 100000000) * 0.45;
  return 151700000 + (convertedSalary - 300000000) * 0.35;
}

function formatNumber(value: number, digits = 0) {
  return value.toLocaleString("ko-KR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
  });
}

function makeUtcDate(year: number, month: number, day: number) {
  return new Date(Date.UTC(year, month - 1, day));
}

function clampDate(year: number, month: number, day: number) {
  const safeYear = Math.min(Math.max(Math.floor(year), 1900), 2100);
  const safeMonth = Math.min(Math.max(Math.floor(month), 1), 12);
  const lastDay = new Date(Date.UTC(safeYear, safeMonth, 0)).getUTCDate();
  const safeDay = Math.min(Math.max(Math.floor(day), 1), lastDay);
  return makeUtcDate(safeYear, safeMonth, safeDay);
}

function formatIsoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function formatKoreanDate(date: Date) {
  return `${date.getUTCFullYear()}년 ${date.getUTCMonth() + 1}월 ${date.getUTCDate()}일`;
}

type VehicleInspectionRule = {
  label: string;
  firstMonths: number;
  recurringMonths: (ageYears: number) => number;
  note: string;
};

const vehicleInspectionRules: VehicleInspectionRule[] = [
  {
    label: "비사업용 승용·피견인",
    firstMonths: 60,
    recurringMonths: () => 24,
    note: "비사업용 승용차는 신규 등록 후 최초 5년, 이후 2년 주기를 적용합니다."
  },
  {
    label: "사업용 승용",
    firstMonths: 24,
    recurringMonths: () => 12,
    note: "사업용 승용차는 신규 등록 후 최초 2년, 이후 1년 주기를 적용합니다."
  },
  {
    label: "비사업용 경형·소형 승합·화물",
    firstMonths: 24,
    recurringMonths: (ageYears) => (ageYears <= 4 ? 24 : 12),
    note: "차령 4년 이하 2년, 4년 초과 1년 주기를 적용합니다."
  },
  {
    label: "사업용 경형·소형 승합",
    firstMonths: 24,
    recurringMonths: (ageYears) => (ageYears <= 4 ? 24 : 12),
    note: "차령 4년 이하 2년, 4년 초과 1년 주기를 적용합니다."
  },
  {
    label: "사업용 경형·소형 화물",
    firstMonths: 24,
    recurringMonths: () => 12,
    note: "사업용 경형·소형 화물차는 최초 2년 후 1년 주기를 적용합니다."
  },
  {
    label: "중형·대형 승합",
    firstMonths: 12,
    recurringMonths: (ageYears) => (ageYears <= 8 ? 12 : 6),
    note: "차령 8년 이하 1년, 8년 초과 6개월 주기를 적용합니다."
  },
  {
    label: "비사업용 중형·대형 화물",
    firstMonths: 12,
    recurringMonths: (ageYears) => (ageYears <= 5 ? 12 : 6),
    note: "차령 5년 이하 1년, 5년 초과 6개월 주기를 적용합니다."
  },
  {
    label: "사업용 중형 화물",
    firstMonths: 12,
    recurringMonths: (ageYears) => (ageYears <= 5 ? 12 : 6),
    note: "차령 5년 이하 1년, 5년 초과 6개월 주기를 적용합니다."
  },
  {
    label: "사업용 대형 화물",
    firstMonths: 12,
    recurringMonths: (ageYears) => (ageYears <= 2 ? 12 : 6),
    note: "차령 2년 이하 1년, 2년 초과 6개월 주기를 적용합니다."
  },
  {
    label: "특수자동차",
    firstMonths: 12,
    recurringMonths: (ageYears) => (ageYears <= 5 ? 12 : 6),
    note: "차령 5년 이하 1년, 5년 초과 6개월 주기를 적용합니다."
  }
];

function vehicleInspectionRule(index: number) {
  return vehicleInspectionRules[Math.min(Math.max(Math.floor(index), 0), vehicleInspectionRules.length - 1)] ?? vehicleInspectionRules[0];
}

function vehicleAgeYears(registrationDate: Date, referenceDate: Date) {
  return Math.max((referenceDate.getTime() - registrationDate.getTime()) / (1000 * 60 * 60 * 24 * 365.2425), 0);
}

function vehicleInspectionFineEstimate(overdueDays: number) {
  if (overdueDays <= 0) return 0;
  if (overdueDays <= 30) return 40000;
  return Math.min(600000, 40000 + Math.ceil((overdueDays - 30) / 3) * 20000);
}

function formatVehicleInspectionMonths(months: number) {
  if (months % 12 === 0) return `${months / 12}년`;
  return `${months}개월`;
}

const schoolGradeThresholds = {
  9: [4, 11, 23, 40, 60, 77, 89, 96, 100],
  5: [10, 34, 66, 90, 100]
} as const;

function schoolGradeSystem(value: number) {
  return value === 5 ? 5 : 9;
}

function schoolGradeFromPercent(percentile: number, system: 5 | 9) {
  const thresholds = schoolGradeThresholds[system];
  const safePercentile = Math.min(Math.max(percentile, 0), 100);
  const index = thresholds.findIndex((threshold) => safePercentile <= threshold);
  return index >= 0 ? index + 1 : thresholds.length;
}

function schoolGradePercentRange(grade: number, system: 5 | 9) {
  const thresholds = schoolGradeThresholds[system];
  const safeGrade = Math.min(Math.max(Math.round(grade), 1), thresholds.length);
  const lower = safeGrade === 1 ? 0 : thresholds[safeGrade - 2];
  const upper = thresholds[safeGrade - 1];
  return `${lower}% 초과~${upper}% 이내`;
}

type KinshipPreset = {
  label: string;
  degree: number;
  category: "직계혈족" | "방계혈족" | "인척";
  personGenerations: number;
  relativeGenerations: number;
  note: string;
};

const kinshipPresets: KinshipPreset[] = [
  { label: "배우자", degree: 0, category: "인척", personGenerations: 0, relativeGenerations: 0, note: "혼인으로 맺어진 관계로 혈족 촌수와 구분해 0촌처럼 설명합니다." },
  { label: "부모 ↔ 자녀", degree: 1, category: "직계혈족", personGenerations: 0, relativeGenerations: 1, note: "한 세대를 바로 오르내리는 직계 관계입니다." },
  { label: "형제·자매", degree: 2, category: "방계혈족", personGenerations: 1, relativeGenerations: 1, note: "나와 형제·자매가 각각 부모까지 1세대씩 올라가므로 2촌입니다." },
  { label: "조부모 ↔ 손자녀", degree: 2, category: "직계혈족", personGenerations: 0, relativeGenerations: 2, note: "두 세대를 오르내리는 직계 관계입니다." },
  { label: "삼촌·이모·고모·외삼촌 ↔ 조카", degree: 3, category: "방계혈족", personGenerations: 2, relativeGenerations: 1, note: "한쪽은 조부모까지 2세대, 다른 쪽은 부모까지 1세대로 보아 3촌입니다." },
  { label: "사촌 형제·자매", degree: 4, category: "방계혈족", personGenerations: 2, relativeGenerations: 2, note: "두 사람이 각각 조부모까지 2세대씩 올라가므로 4촌입니다." },
  { label: "종조부모·대고모 ↔ 종손자녀", degree: 4, category: "방계혈족", personGenerations: 3, relativeGenerations: 1, note: "한쪽은 증조부모까지 3세대, 다른 쪽은 부모까지 1세대로 보아 4촌입니다." },
  { label: "오촌 조카·오촌 당숙", degree: 5, category: "방계혈족", personGenerations: 3, relativeGenerations: 2, note: "공통 조상까지의 세대 수가 3세대와 2세대이면 5촌입니다." },
  { label: "육촌 형제·자매", degree: 6, category: "방계혈족", personGenerations: 3, relativeGenerations: 3, note: "두 사람이 각각 증조부모까지 3세대씩 올라가므로 6촌입니다." },
  { label: "팔촌 형제·자매", degree: 8, category: "방계혈족", personGenerations: 4, relativeGenerations: 4, note: "두 사람이 각각 고조부모까지 4세대씩 올라가므로 8촌입니다." }
];

function kinshipPreset(index: number) {
  return kinshipPresets[Math.min(Math.max(Math.floor(index), 0), kinshipPresets.length - 1)] ?? kinshipPresets[0];
}

function kinshipCategory(personGenerations: number, relativeGenerations: number, degree: number) {
  if (degree === 0) return "인척";
  return personGenerations === 0 || relativeGenerations === 0 ? "직계혈족" : "방계혈족";
}

function ovulationPhaseLabel(today: Date, fertileStart: Date, ovulationDate: Date, fertileEnd: Date, nextPeriodDate: Date) {
  if (today < fertileStart) return `가임기 전 · 시작까지 D-${utcDaysBetween(today, fertileStart).toLocaleString("ko-KR")}`;
  if (today <= fertileEnd) {
    if (today.getTime() === ovulationDate.getTime()) return "예상 배란일";
    return `가임기 참고 기간 · 종료까지 D-${Math.max(utcDaysBetween(today, fertileEnd), 0).toLocaleString("ko-KR")}`;
  }
  if (today < nextPeriodDate) return `가임기 이후 · 다음 생리 예정까지 D-${utcDaysBetween(today, nextPeriodDate).toLocaleString("ko-KR")}`;
  return "다음 주기 시작 예정일";
}

function pregnancyTrimester(days: number) {
  if (days < 0) return "임신 전 또는 기준일 확인 필요";
  if (days < 14 * 7) return "임신 초기";
  if (days < 28 * 7) return "임신 중기";
  return "임신 후기";
}

function pregnancyMonthLabel(days: number) {
  if (days < 0) return "기준일 전";
  const month = Math.min(Math.floor(days / 28) + 1, 10);
  return `임신 ${month}개월차`;
}

function pregnancyWeeksLabel(days: number) {
  const safeDays = Math.max(Math.floor(days), 0);
  return `${Math.floor(safeDays / 7).toLocaleString("ko-KR")}주 ${Math.floor(safeDays % 7).toLocaleString("ko-KR")}일`;
}

function addUtcDays(date: Date, days: number) {
  const next = new Date(date);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function utcDaysBetween(start: Date, end: Date) {
  return Math.round((Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate()) - Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate())) / 86400000);
}

function todayKstDate() {
  const kst = new Date(Date.now() + 9 * 60 * 60 * 1000);
  return makeUtcDate(kst.getUTCFullYear(), kst.getUTCMonth() + 1, kst.getUTCDate());
}

function lunarDateParts(date: Date) {
  const formatter = new Intl.DateTimeFormat("ko-KR-u-ca-chinese", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  });
  const parts = formatter.formatToParts(date);
  const relatedYear = Number(parts.find((part) => String(part.type) === "relatedYear")?.value || date.getUTCFullYear());
  const yearName = String(parts.find((part) => String(part.type) === "yearName")?.value || "");
  const monthText = String(parts.find((part) => part.type === "month")?.value || "");
  const day = Number(parts.find((part) => part.type === "day")?.value || 1);
  const isLeapMonth = monthText.includes("윤");
  const month = Number(monthText.replace(/[^0-9]/g, "")) || 1;
  return { year: relatedYear, yearName, month, day, isLeapMonth };
}

function formatLunarDate(parts: ReturnType<typeof lunarDateParts>) {
  return `${parts.year}년${parts.yearName ? `(${parts.yearName}년)` : ""} ${parts.isLeapMonth ? "윤" : ""}${parts.month}월 ${parts.day}일`;
}

function findSolarDateFromLunar(year: number, month: number, day: number, isLeapMonth: boolean) {
  const searchStart = makeUtcDate(year, 1, 1);
  const searchEnd = makeUtcDate(year + 1, 3, 31);
  for (let cursor = new Date(searchStart); cursor <= searchEnd; cursor = addUtcDays(cursor, 1)) {
    const lunar = lunarDateParts(cursor);
    if (lunar.year === year && lunar.month === month && lunar.day === day && lunar.isLeapMonth === isLeapMonth) {
      return cursor;
    }
  }
  return null;
}

function binomialAtLeastProbability(trials: number, target: number, probability: number) {
  const n = Math.max(0, Math.floor(trials));
  const k = Math.max(0, Math.floor(target));
  const p = Math.min(Math.max(probability, 0), 1);

  if (k <= 0) return 1;
  if (n <= 0) return 0;
  if (k > n) return 0;
  if (p <= 0) return 0;
  if (p >= 1) return 1;

  let belowTarget = Math.pow(1 - p, n);
  let pmf = belowTarget;

  for (let success = 1; success < k; success += 1) {
    pmf *= ((n - success + 1) / success) * (p / (1 - p));
    belowTarget += pmf;
    if (!Number.isFinite(belowTarget)) return 1;
  }

  return Math.min(Math.max(1 - belowTarget, 0), 1);
}

function combination(n: number, k: number) {
  const wholeN = Math.floor(n);
  const wholeK = Math.floor(k);
  if (wholeK < 0 || wholeK > wholeN) return 0;
  const reducedK = Math.min(wholeK, wholeN - wholeK);
  let result = 1;
  for (let index = 1; index <= reducedK; index += 1) {
    result = result * (wholeN - reducedK + index) / index;
  }
  return result;
}

function formatLotteryProbability(probability: number) {
  if (probability <= 0) return "0%";
  if (probability >= 1) return "100%";
  const percent = probability * 100;
  if (percent >= 0.01) return formatPercent(percent, 2);
  if (percent >= 0.0001) return formatPercent(percent, 4);
  return `${percent.toExponential(2)}%`;
}

function createSeededRandom(seed: number) {
  let state = Math.floor(Math.abs(seed)) % 2147483647;
  if (state <= 0) state = 1;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

function generateRandomIntegers(min: number, max: number, count: number, unique: boolean, seed: number) {
  const range = max - min + 1;
  if (range <= 0) return [];
  const random = createSeededRandom(seed);

  if (unique) {
    const pool = Array.from({ length: range }, (_, index) => min + index);
    for (let index = pool.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1));
      [pool[index], pool[swapIndex]] = [pool[swapIndex], pool[index]];
    }
    return pool.slice(0, count).sort((a, b) => a - b);
  }

  return Array.from({ length: count }, () => min + Math.floor(random() * range));
}

function generatePassword(length: number, includeUpper: boolean, includeLower: boolean, includeNumbers: boolean, includeSymbols: boolean, seed: number) {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const numbers = "23456789";
  const symbols = "!@#$%^&*_-+=?";
  const pools = [
    includeUpper ? upper : "",
    includeLower ? lower : "",
    includeNumbers ? numbers : "",
    includeSymbols ? symbols : ""
  ].filter(Boolean);
  const fallbackPools = pools.length ? pools : [upper, lower, numbers];
  const all = fallbackPools.join("");
  const random = createSeededRandom(seed);
  const chars: string[] = [];

  fallbackPools.forEach((pool) => {
    chars.push(pool[Math.floor(random() * pool.length)]);
  });

  while (chars.length < length) {
    chars.push(all[Math.floor(random() * all.length)]);
  }

  for (let index = chars.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [chars[index], chars[swapIndex]] = [chars[swapIndex], chars[index]];
  }

  return chars.slice(0, length).join("");
}

function progressiveTax(value: number, brackets: { limit: number; rate: number }[]) {
  let total = 0;
  let previousLimit = 0;

  for (const bracket of brackets) {
    const taxable = Math.min(value, bracket.limit) - previousLimit;
    if (taxable > 0) total += taxable * bracket.rate;
    if (value <= bracket.limit) break;
    previousLimit = bracket.limit;
  }

  return total;
}

function rentalTradeValue(deposit: number, monthlyRent: number) {
  const byHundred = deposit + monthlyRent * 100;
  return byHundred < 50000000 ? deposit + monthlyRent * 70 : byHundred;
}

function housingBrokerageTerms(transactionType: number, tradeValue: number) {
  if (transactionType === 0) {
    if (tradeValue < 50000000) return { rate: 0.006, cap: 250000, label: "5천만원 미만 매매 상한" };
    if (tradeValue < 200000000) return { rate: 0.005, cap: 800000, label: "5천만원 이상 2억원 미만 매매 상한" };
    if (tradeValue < 900000000) return { rate: 0.004, cap: null, label: "2억원 이상 9억원 미만 매매 상한" };
    if (tradeValue < 1200000000) return { rate: 0.005, cap: null, label: "9억원 이상 12억원 미만 매매 상한" };
    if (tradeValue < 1500000000) return { rate: 0.006, cap: null, label: "12억원 이상 15억원 미만 매매 상한" };
    return { rate: 0.007, cap: null, label: "15억원 이상 매매 상한" };
  }

  if (tradeValue < 50000000) return { rate: 0.005, cap: 200000, label: "5천만원 미만 임대차 상한" };
  if (tradeValue < 100000000) return { rate: 0.004, cap: 300000, label: "5천만원 이상 1억원 미만 임대차 상한" };
  if (tradeValue < 600000000) return { rate: 0.003, cap: null, label: "1억원 이상 6억원 미만 임대차 상한" };
  if (tradeValue < 1200000000) return { rate: 0.004, cap: null, label: "6억원 이상 12억원 미만 임대차 상한" };
  if (tradeValue < 1500000000) return { rate: 0.005, cap: null, label: "12억원 이상 15억원 미만 임대차 상한" };
  return { rate: 0.006, cap: null, label: "15억원 이상 임대차 상한" };
}

function calculateHousingPropertyTax(taxBase: number) {
  if (taxBase <= 60000000) return { tax: taxBase * 0.001 };
  if (taxBase <= 150000000) return { tax: taxBase * 0.0015 - 30000 };
  if (taxBase <= 300000000) return { tax: taxBase * 0.0025 - 180000 };
  return { tax: taxBase * 0.004 - 630000 };
}

function calculateComprehensiveRealEstateTax(taxBase: number, homeCount: number) {
  const rates =
    homeCount >= 3
      ? [
          { limit: 300000000, rate: 0.005 },
          { limit: 600000000, rate: 0.007 },
          { limit: 1200000000, rate: 0.01 },
          { limit: 2500000000, rate: 0.02 },
          { limit: 5000000000, rate: 0.03 },
          { limit: 9400000000, rate: 0.04 },
          { limit: Number.POSITIVE_INFINITY, rate: 0.05 }
        ]
      : [
          { limit: 300000000, rate: 0.005 },
          { limit: 600000000, rate: 0.007 },
          { limit: 1200000000, rate: 0.01 },
          { limit: 2500000000, rate: 0.013 },
          { limit: 5000000000, rate: 0.015 },
          { limit: 9400000000, rate: 0.02 },
          { limit: Number.POSITIVE_INFINITY, rate: 0.027 }
        ];

  return progressiveTax(taxBase, rates);
}

function lotteryTax(prizeAmount: number) {
  const prize = Math.max(prizeAmount, 0);
  if (prize <= 50000) {
    return {
      taxable: 0,
      lowBase: 0,
      highBase: 0,
      incomeTax: 0,
      localTax: 0,
      totalTax: 0,
      netPrize: prize
    };
  }

  const taxable = prize;
  const lowBase = Math.min(taxable, 300000000);
  const highBase = Math.max(taxable - 300000000, 0);
  const incomeTax = Math.floor(lowBase * 0.2 + highBase * 0.3);
  const localTax = Math.floor(incomeTax * 0.1);
  const totalTax = incomeTax + localTax;

  return {
    taxable,
    lowBase,
    highBase,
    incomeTax,
    localTax,
    totalTax,
    netPrize: Math.max(prize - totalTax, 0)
  };
}

function formatKcal(value: number) {
  return `${Math.round(value).toLocaleString("ko-KR")} kcal`;
}

function bmiStatus(bmi: number) {
  if (bmi < 18.5) return "저체중";
  if (bmi < 23) return "정상";
  if (bmi < 25) return "과체중";
  if (bmi < 30) return "비만";
  return "고도비만";
}

function petLifeStage(species: number, ageYears: number) {
  if (ageYears < 1) return "성장기";
  if (species === 1) {
    if (ageYears < 7) return "성견";
    if (ageYears < 10) return "시니어";
    return "노령견";
  }
  if (ageYears < 7) return "성묘";
  if (ageYears < 11) return "시니어";
  return "노령묘";
}

function dogHumanAge(ageYears: number, sizeType: number) {
  if (ageYears <= 0) return 0;
  if (ageYears <= 1) return ageYears * 15;
  if (ageYears <= 2) return 15 + (ageYears - 1) * 9;

  const yearlyRate = sizeType === 0 ? 4 : sizeType === 1 ? 5 : 6;
  return 24 + (ageYears - 2) * yearlyRate;
}

function catHumanAge(ageYears: number) {
  if (ageYears <= 0) return 0;
  if (ageYears <= 1) return ageYears * 15;
  if (ageYears <= 2) return 15 + (ageYears - 1) * 9;
  return 24 + (ageYears - 2) * 4;
}

const heavenlyStems = ["갑", "을", "병", "정", "무", "기", "경", "신", "임", "계"];
const earthlyBranches = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];
const zodiacAnimals = ["쥐", "소", "호랑이", "토끼", "용", "뱀", "말", "양", "원숭이", "닭", "개", "돼지"];
const stemElements = ["목", "목", "화", "화", "토", "토", "금", "금", "수", "수"];
const branchElements = ["수", "토", "목", "목", "토", "화", "화", "토", "금", "금", "토", "수"];
const elementEmoji: Record<string, string> = { 목: "🌿", 화: "🔥", 토: "⛰", 금: "⚙", 수: "💧" };

const sajuMajorSolarTerms = [
  { month: 1, day: 6, branchIndex: 1, label: "소한" },
  { month: 2, day: 4, branchIndex: 2, label: "입춘" },
  { month: 3, day: 6, branchIndex: 3, label: "경칩" },
  { month: 4, day: 5, branchIndex: 4, label: "청명" },
  { month: 5, day: 6, branchIndex: 5, label: "입하" },
  { month: 6, day: 6, branchIndex: 6, label: "망종" },
  { month: 7, day: 7, branchIndex: 7, label: "소서" },
  { month: 8, day: 8, branchIndex: 8, label: "입추" },
  { month: 9, day: 8, branchIndex: 9, label: "백로" },
  { month: 10, day: 8, branchIndex: 10, label: "한로" },
  { month: 11, day: 7, branchIndex: 11, label: "입동" },
  { month: 12, day: 7, branchIndex: 0, label: "대설" }
] as const;

type SajuProfile = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  solarYear: number;
  monthTermLabel: string;
  nearSolarTermLabel: string | null;
  dayDateLabel: string;
  timeKnown: boolean;
  yearStemIndex: number;
  yearBranchIndex: number;
  monthStemIndex: number;
  monthBranchIndex: number;
  dayStemIndex: number;
  dayBranchIndex: number;
  hourStemIndex: number;
  hourBranchIndex: number;
};

function cycleName(stemIndex: number, branchIndex: number) {
  return `${heavenlyStems[stemIndex % 10]}${earthlyBranches[branchIndex % 12]}`;
}

function positiveMod(value: number, divisor: number) {
  return ((value % divisor) + divisor) % divisor;
}

function solarTermDate(year: number, term: (typeof sajuMajorSolarTerms)[number]) {
  return makeUtcDate(year, term.month, term.day);
}

function isBeforeSajuDateTime(month: number, day: number, hour: number, minute: number, targetMonth: number, targetDay: number) {
  if (month !== targetMonth) return month < targetMonth;
  if (day !== targetDay) return day < targetDay;
  return hour * 60 + minute < 0;
}

function getSajuMonthTerm(year: number, month: number, day: number) {
  const current = makeUtcDate(year, month, day);
  let selected = sajuMajorSolarTerms[sajuMajorSolarTerms.length - 1];
  let selectedYear = year - 1;

  for (const term of sajuMajorSolarTerms) {
    if (current >= solarTermDate(year, term)) {
      selected = term;
      selectedYear = year;
    }
  }

  return { ...selected, termYear: selectedYear };
}

function getNearSolarTermLabel(year: number, month: number, day: number) {
  const current = makeUtcDate(year, month, day);
  const candidates = [
    ...sajuMajorSolarTerms.map((term) => ({ ...term, termYear: year - 1 })),
    ...sajuMajorSolarTerms.map((term) => ({ ...term, termYear: year })),
    ...sajuMajorSolarTerms.map((term) => ({ ...term, termYear: year + 1 }))
  ];
  const nearest = candidates
    .map((term) => ({ term, days: Math.abs(utcDaysBetween(current, solarTermDate(term.termYear, term))) }))
    .sort((a, b) => a.days - b.days)[0];

  if (!nearest || nearest.days > 1) return null;
  return `${nearest.term.label} 전후 ${nearest.days === 0 ? "당일" : "24시간 이내"}`;
}

function getAdjacentSolarTerm(year: number, month: number, day: number, direction: "next" | "previous") {
  const current = makeUtcDate(year, month, day);
  const candidates = [
    ...sajuMajorSolarTerms.map((term) => ({ ...term, termYear: year - 1 })),
    ...sajuMajorSolarTerms.map((term) => ({ ...term, termYear: year })),
    ...sajuMajorSolarTerms.map((term) => ({ ...term, termYear: year + 1 }))
  ]
    .map((term) => ({ term, date: solarTermDate(term.termYear, term) }))
    .filter((item) => direction === "next" ? item.date > current : item.date < current)
    .sort((a, b) => direction === "next" ? a.date.getTime() - b.date.getTime() : b.date.getTime() - a.date.getTime());

  return candidates[0] ?? null;
}

function sajuMonthOrdinalFromBranch(branchIndex: number) {
  return positiveMod(branchIndex - 2, 12) + 1;
}

function buildDaewoonRows(profile: SajuProfile, gender: number): ResultRow[] {
  const isYangYearStem = profile.yearStemIndex % 2 === 0;
  const genderLabel = gender === 1 ? "남성" : gender === 2 ? "여성" : "성별 선택 안 함";

  if (gender !== 1 && gender !== 2) {
    return [
      { label: "대운 간이표", value: "성별을 선택하면 연간 음양 기준으로 순행/역행과 대운 구간을 표시합니다." }
    ];
  }

  const isForward = (gender === 1 && isYangYearStem) || (gender === 2 && !isYangYearStem);
  const adjacentTerm = getAdjacentSolarTerm(profile.year, profile.month, profile.day, isForward ? "next" : "previous");
  const birthDate = makeUtcDate(profile.year, profile.month, profile.day);
  const termGapDays = adjacentTerm ? Math.abs(utcDaysBetween(birthDate, adjacentTerm.date)) : 0;
  const startAge = Math.max(1, Math.round(termGapDays / 3) || 1);
  const directionLabel = isForward ? "순행" : "역행";
  const daewoonItems = Array.from({ length: 8 }, (_, index) => {
    const step = isForward ? index + 1 : -(index + 1);
    const stemIndex = positiveMod(profile.monthStemIndex + step, 10);
    const branchIndex = positiveMod(profile.monthBranchIndex + step, 12);
    const age = startAge + index * 10;
    return `${age}세 ${cycleName(stemIndex, branchIndex)}`;
  });

  return [
    { label: "대운 방향", value: `${genderLabel} · ${heavenlyStems[profile.yearStemIndex]}년(${isYangYearStem ? "양" : "음"}) 기준 ${directionLabel}`, tone: "strong" },
    { label: "대운 시작", value: adjacentTerm ? `${startAge}세 전후 · ${adjacentTerm.term.label}까지 ${termGapDays}일 기준` : `${startAge}세 전후` },
    { label: "대운 간이표", value: daewoonItems.slice(0, 4).join(" · ") },
    { label: "대운 간이표 계속", value: daewoonItems.slice(4).join(" · ") },
    { label: "대운 계산 기준", value: "생일과 다음/이전 절기 차이를 3으로 나눈 간이값입니다. 실제 대운 시작 시점은 절기 시각·출생지 보정에 따라 달라질 수 있습니다." }
  ];
}

function getSajuProfile(values: Record<string, number>): SajuProfile {
  const date = clampDate(values.year ?? 1990, values.month ?? 1, values.day ?? 1);
  const year = date.getUTCFullYear();
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hour = Math.min(Math.max(Math.floor(values.hour ?? 12), 0), 23);
  const minute = Math.min(Math.max(Math.floor(values.minute ?? 0), 0), 59);
  const timeKnown = Math.floor(values.birthTimeKnown ?? 1) !== 0;
  const nightZiApplies = Math.floor(values.nightZi ?? 0) === 1 && timeKnown && hour === 23;
  const dayPillarDate = nightZiApplies ? addUtcDays(date, 1) : date;
  const solarYear = isBeforeSajuDateTime(month, day, hour, minute, 2, 4) ? year - 1 : year;
  const yearStemIndex = positiveMod(solarYear - 4, 10);
  const yearBranchIndex = positiveMod(solarYear - 4, 12);
  const monthTerm = getSajuMonthTerm(year, month, day);
  const monthBranchIndex = monthTerm.branchIndex;
  const monthOrdinal = sajuMonthOrdinalFromBranch(monthBranchIndex);
  const monthStemIndex = positiveMod((yearStemIndex % 5) * 2 + monthOrdinal + 1, 10);
  const dayDiff = Math.floor((dayPillarDate.getTime() - Date.UTC(2024, 0, 1)) / 86400000);
  const dayStemIndex = positiveMod(dayDiff, 10);
  const dayBranchIndex = positiveMod(dayDiff, 12);
  const hourBranchIndex = Math.floor(((hour + 1) % 24) / 2);
  const hourStemIndex = positiveMod((dayStemIndex % 5) * 2 + hourBranchIndex, 10);

  return {
    year,
    month,
    day,
    hour,
    minute,
    solarYear,
    monthTermLabel: monthTerm.label,
    nearSolarTermLabel: getNearSolarTermLabel(year, month, day),
    dayDateLabel: formatKoreanDate(dayPillarDate),
    timeKnown,
    yearStemIndex,
    yearBranchIndex,
    monthStemIndex,
    monthBranchIndex,
    dayStemIndex,
    dayBranchIndex,
    hourStemIndex,
    hourBranchIndex
  };
}

function sajuCommonFields(includeHour = false): InputField[] {
  return [
    { name: "year", label: "생년", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 1990 },
    { name: "month", label: "생월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 1 },
    { name: "day", label: "생일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 1 },
    ...(includeHour ? [{ name: "hour", label: "출생시각", type: "number" as const, unit: "시", min: 0, max: 23, step: 1, defaultValue: 12 }] : [])
  ];
}

function sajuBaseRows(profile: SajuProfile): ResultRow[] {
  return [
    { label: "연주", value: cycleName(profile.yearStemIndex, profile.yearBranchIndex) },
    { label: "월주", value: cycleName(profile.monthStemIndex, profile.monthBranchIndex) },
    { label: "일주", value: cycleName(profile.dayStemIndex, profile.dayBranchIndex), tone: "strong" },
    { label: "시주", value: cycleName(profile.hourStemIndex, profile.hourBranchIndex) }
  ];
}

function sajuElementCounts(profile: SajuProfile, includeHour = true) {
  const counts: Record<string, number> = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 };
  const elements = [
    stemElements[profile.yearStemIndex],
    branchElements[profile.yearBranchIndex],
    stemElements[profile.monthStemIndex],
    branchElements[profile.monthBranchIndex],
    stemElements[profile.dayStemIndex],
    branchElements[profile.dayBranchIndex],
    ...(includeHour ? [stemElements[profile.hourStemIndex], branchElements[profile.hourBranchIndex]] : [])
  ];
  elements.forEach((element) => {
    counts[element] += 1;
  });
  return counts;
}

function zodiacSignByDate(month: number, day: number) {
  const mmdd = month * 100 + day;
  const signs = [
    { limit: 120, name: "염소자리" },
    { limit: 219, name: "물병자리" },
    { limit: 321, name: "물고기자리" },
    { limit: 420, name: "양자리" },
    { limit: 521, name: "황소자리" },
    { limit: 622, name: "쌍둥이자리" },
    { limit: 723, name: "게자리" },
    { limit: 823, name: "사자자리" },
    { limit: 923, name: "처녀자리" },
    { limit: 1023, name: "천칭자리" },
    { limit: 1122, name: "전갈자리" },
    { limit: 1222, name: "사수자리" },
    { limit: 1232, name: "염소자리" }
  ];
  return signs.find((sign) => mmdd < sign.limit)?.name ?? "염소자리";
}

function birthTree(month: number, day: number) {
  const trees = ["전나무", "느릅나무", "편백나무", "미루나무", "개암나무", "밤나무", "물푸레나무", "자작나무", "올리브나무", "단풍나무", "호두나무", "무화과나무"];
  const traits = ["차분한 집중", "관계 조율", "섬세한 관찰", "빠른 적응", "호기심", "꾸준함", "독립성", "새 출발", "균형감", "표현력", "깊은 사고", "따뜻한 배려"];
  const index = positiveMod(month - 1 + Math.floor((day - 1) / 3), trees.length);
  return { tree: trees[index], trait: traits[index] };
}

function samjaeInfo(yearBranchIndex: number, targetYear: number) {
  const targetBranch = positiveMod(targetYear - 4, 12);
  const group = yearBranchIndex % 4;
  const branchesByGroup = [
    [2, 3, 4],
    [11, 0, 1],
    [8, 9, 10],
    [5, 6, 7]
  ];
  const hitIndex = branchesByGroup[group].indexOf(targetBranch);
  const labels = ["들삼재", "눌삼재", "날삼재"];
  return hitIndex >= 0 ? labels[hitIndex] : "삼재 아님";
}

function twelveSalBranch(yearBranchIndex: number, offset: number) {
  return positiveMod(yearBranchIndex + offset, 12);
}

function branchHitText(profile: SajuProfile, branchIndex: number) {
  const matches = [
    profile.yearBranchIndex === branchIndex ? "연지" : "",
    profile.monthBranchIndex === branchIndex ? "월지" : "",
    profile.dayBranchIndex === branchIndex ? "일지" : "",
    profile.hourBranchIndex === branchIndex ? "시지" : ""
  ].filter(Boolean);
  return matches.length ? `${matches.join(", ")}에 위치` : "주요 지지에는 없음";
}

const tarotMajorArcana: Record<number, { ko: string; en: string; keyword: string }> = {
  1: { ko: "마법사", en: "The Magician", keyword: "시작, 의지, 표현력" },
  2: { ko: "여사제", en: "The High Priestess", keyword: "직관, 내면, 통찰" },
  3: { ko: "여황제", en: "The Empress", keyword: "창조성, 풍요, 돌봄" },
  4: { ko: "황제", en: "The Emperor", keyword: "질서, 책임, 리더십" },
  5: { ko: "교황", en: "The Hierophant", keyword: "가르침, 전통, 신념" },
  6: { ko: "연인", en: "The Lovers", keyword: "선택, 관계, 조화" },
  7: { ko: "전차", en: "The Chariot", keyword: "추진력, 승부, 방향성" },
  8: { ko: "힘", en: "Strength", keyword: "용기, 인내, 자기 조절" },
  9: { ko: "은둔자", en: "The Hermit", keyword: "성찰, 탐구, 지혜" },
  10: { ko: "운명의 수레바퀴", en: "Wheel of Fortune", keyword: "전환, 흐름, 기회" },
  11: { ko: "정의", en: "Justice", keyword: "균형, 판단, 공정함" },
  12: { ko: "매달린 사람", en: "The Hanged Man", keyword: "관점 전환, 멈춤, 수용" },
  13: { ko: "죽음", en: "Death", keyword: "끝맺음, 변화, 재탄생" },
  14: { ko: "절제", en: "Temperance", keyword: "조율, 회복, 중용" },
  15: { ko: "악마", en: "The Devil", keyword: "욕망, 집착, 현실 감각" },
  16: { ko: "탑", en: "The Tower", keyword: "충격, 해체, 새 기준" },
  17: { ko: "별", en: "The Star", keyword: "희망, 영감, 치유" },
  18: { ko: "달", en: "The Moon", keyword: "감정, 무의식, 불확실성" },
  19: { ko: "태양", en: "The Sun", keyword: "활력, 성공, 명료함" },
  20: { ko: "심판", en: "Judgement", keyword: "각성, 부름, 재평가" },
  21: { ko: "세계", en: "The World", keyword: "완성, 통합, 성취" }
};

function tarotReductionSteps(total: number) {
  const steps: { from: number; to: number; expression: string }[] = [];
  let current = total;
  while (current > 21) {
    const text = String(current);
    const parts = text.length >= 3 ? [text.slice(0, -1), text.slice(-1)] : text.split("");
    const next = parts.reduce((sum, part) => sum + Number(part), 0);
    steps.push({ from: current, to: next, expression: `${parts.join(" + ")} = ${next}` });
    current = next;
  }
  return { firstReduced: current, steps };
}

function tarotBirthCards(total: number) {
  const { firstReduced, steps } = tarotReductionSteps(total);
  if (firstReduced === 19) return { numbers: [19, 10, 1], firstReduced, steps };
  if (firstReduced >= 10 && firstReduced <= 21) {
    const finalNumber = firstReduced >= 10 ? String(firstReduced).split("").reduce((sum, digit) => sum + Number(digit), 0) : firstReduced;
    return { numbers: finalNumber === firstReduced ? [firstReduced] : [firstReduced, finalNumber], firstReduced, steps };
  }
  return { numbers: [firstReduced + 9, firstReduced], firstReduced, steps };
}

function calculateTarotBirthCard(values: Record<string, number>): CalculatorResult {
  const inputDate = clampDate(values.birthYear ?? 1992, values.birthMonth ?? 6, values.birthDay ?? 11);
  const dateBasis = Math.floor(values.dateBasis ?? 0);
  const isLunarInput = dateBasis === 1;
  const isLeapMonth = Math.floor(values.lunarLeap ?? 0) === 1;
  const convertedSolarDate = isLunarInput
    ? findSolarDateFromLunar(inputDate.getUTCFullYear(), inputDate.getUTCMonth() + 1, inputDate.getUTCDate(), isLeapMonth)
    : null;

  if (isLunarInput && !convertedSolarDate) {
    return {
      headline: "해당 음력 날짜를 찾지 못했습니다",
      subline: "입력한 연도에 해당 음력 날짜 또는 윤달이 없을 수 있습니다.",
      rows: [
        { label: "입력 기준", value: `음력 ${isLeapMonth ? "윤달" : "평달"}`, tone: "strong" },
        { label: "입력 생년월일", value: `${inputDate.getUTCFullYear()}년 ${inputDate.getUTCMonth() + 1}월 ${inputDate.getUTCDate()}일` },
        { label: "확인 방법", value: "평달/윤달 여부와 음력 날짜를 다시 확인해 주세요." }
      ],
      chart: [{ name: "변환 실패", value: 1 }]
    };
  }

  const birthDate = convertedSolarDate ?? inputDate;
  const year = birthDate.getUTCFullYear();
  const month = birthDate.getUTCMonth() + 1;
  const day = birthDate.getUTCDate();
  const centuryPart = Math.floor(year / 100);
  const yearPart = year % 100;
  const total = month + day + centuryPart + yearPart;
  const { numbers, firstReduced, steps } = tarotBirthCards(total);
  const cards = numbers.map((number) => tarotMajorArcana[number]).filter(Boolean);
  const cardTitle = cards.map((card) => card.ko).join(" · ");
  const cardNumbers = numbers.join(" / ");
  const firstCard = cards[0];
  const soulCard = cards[cards.length - 1];
  const firstLine = `${String(month).padStart(2, "0")} + ${String(day).padStart(2, "0")} + ${centuryPart} + ${String(yearPart).padStart(2, "0")} = ${total}`;
  const reductionLine = steps.length
    ? steps.map((step) => `${step.from} → ${step.expression}`).join(" / ")
    : "이미 21 이하라 추가 축약 없음";
  const basisLabel = isLunarInput ? `음력 ${isLeapMonth ? "윤달" : "평달"}` : "양력";

  return {
    headline: `탄생 카드는 ${cardTitle}입니다`,
    subline: `${formatKoreanDate(birthDate)} 양력 기준 · 카드 번호 ${cardNumbers}`,
    rows: [
      { label: "입력 기준", value: basisLabel, tone: "strong" },
      { label: "입력 생년월일", value: `${formatKoreanDate(inputDate)} (${basisLabel})`, tone: "strong" },
      ...(isLunarInput ? [{ label: "변환 양력", value: formatKoreanDate(birthDate), tone: "strong" as const }] : []),
      { label: "기본 계산식", value: firstLine },
      { label: "축약 과정", value: reductionLine },
      { label: "탄생 카드 조합", value: `${cardTitle} (${cards.map((card) => card.en).join(" · ")})`, tone: "strong" },
      { label: "카드 번호", value: cardNumbers },
      { label: "대표 키워드", value: cards.map((card) => card.keyword).join(" / ") },
      { label: "성격 카드", value: firstCard ? `${numbers[0]}번 ${firstCard.ko} · ${firstCard.keyword}` : "확인 필요" },
      { label: "영혼 카드", value: soulCard ? `${numbers[numbers.length - 1]}번 ${soulCard.ko} · ${soulCard.keyword}` : "확인 필요" },
      { label: "계산 기준", value: `첫 축약값 ${firstReduced} 기준으로 10~21번 조합을 우선 확인합니다.` }
    ],
    chart: numbers.map((number) => ({ name: `${number} ${tarotMajorArcana[number]?.ko ?? ""}`.trim(), value: number }))
  };
}

function usesSajuBirthDateBasis(mode: string) {
  return [
    "manse",
    "zodiac",
    "samjae",
    "jisal",
    "geopsal",
    "jaesal",
    "cheonsal",
    "nyeonsal",
    "wolsal",
    "mangsin",
    "yukhae",
    "munchang",
    "hwang",
    "hakdang",
    "cheonju",
    "cheoneul",
    "cheondeok",
    "woldeok",
    "bokseong",
    "mungok",
    "gwangwi"
  ].includes(mode);
}

function makeSimpleSajuResult(title: string, values: Record<string, number>, mode: string): CalculatorResult {
  const usesBirthDateBasis = usesSajuBirthDateBasis(mode);
  const dateBasis = Math.floor(values.dateBasis ?? 0);
  const inputDate = clampDate(values.year ?? 1990, values.month ?? 1, values.day ?? 1);
  const convertedSolarDate = usesBirthDateBasis && dateBasis === 1
    ? findSolarDateFromLunar(inputDate.getUTCFullYear(), inputDate.getUTCMonth() + 1, inputDate.getUTCDate(), Math.floor(values.lunarLeap ?? 0) === 1)
    : inputDate;

  if (usesBirthDateBasis && !convertedSolarDate) {
    const lunarType = Math.floor(values.lunarLeap ?? 0) === 1 ? "윤달" : "평달";
    return {
      headline: "해당 음력 날짜를 찾지 못했습니다",
      subline: "입력한 연도에 해당 음력 날짜 또는 윤달이 없을 수 있습니다.",
      rows: [
        { label: "입력 기준", value: `음력 ${lunarType}`, tone: "strong" },
        { label: "입력 날짜", value: `${inputDate.getUTCFullYear()}년 ${inputDate.getUTCMonth() + 1}월 ${inputDate.getUTCDate()}일` },
        { label: "확인 방법", value: "평달/윤달 여부와 음력 날짜를 다시 확인해 주세요." }
      ],
      chart: [{ name: "변환 실패", value: 1 }]
    };
  }

  const calculationValues = convertedSolarDate
    ? {
        ...values,
        year: convertedSolarDate.getUTCFullYear(),
        month: convertedSolarDate.getUTCMonth() + 1,
        day: convertedSolarDate.getUTCDate()
      }
    : values;
  const profile = getSajuProfile(calculationValues);
  const yearGanji = cycleName(profile.yearStemIndex, profile.yearBranchIndex);
  const dayGanji = cycleName(profile.dayStemIndex, profile.dayBranchIndex);
  const animal = zodiacAnimals[profile.yearBranchIndex];
  const targetYear = Math.floor(values.targetYear ?? new Date().getFullYear());
  const counts = sajuElementCounts(profile);
  const sortedElements = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const mainElement = sortedElements[0]?.[0] ?? "목";
  const baseRows = sajuBaseRows(profile);
  const birthBasisLabel = dateBasis === 1
    ? `음력 ${Math.floor(values.lunarLeap ?? 0) === 1 ? "윤달" : "평달"}`
    : "양력";
  const convertedDateLabel = `${profile.year}년 ${profile.month}월 ${profile.day}일`;

  if (mode === "zodiac") {
    return {
      headline: `${profile.year}년생은 ${animal}띠입니다`,
      subline: `${yearGanji}년 기준 지지는 ${earthlyBranches[profile.yearBranchIndex]}입니다.`,
      rows: [
        { label: "생년월일 기준", value: birthBasisLabel, tone: "strong" },
        ...(dateBasis === 1 ? [{ label: "변환 양력", value: convertedDateLabel, tone: "strong" as const }] : []),
        { label: "띠", value: `${animal}띠`, tone: "strong" },
        { label: "연도 간지", value: yearGanji },
        { label: "오행", value: branchElements[profile.yearBranchIndex] }
      ],
      chart: [{ name: animal, value: 1 }]
    };
  }

  if (mode === "samjae") {
    const status = samjaeInfo(profile.yearBranchIndex, targetYear);
    return {
      headline: `${targetYear}년 기준 ${status}`,
      subline: `${animal}띠의 삼재 흐름을 태어난 해 기준으로 간단히 확인합니다.`,
      rows: [
        { label: "내 띠", value: `${animal}띠` },
        { label: "확인 연도", value: `${targetYear}년` },
        { label: "삼재 결과", value: status, tone: "strong" }
      ],
      chart: [{ name: "위험도", value: status === "삼재 아님" ? 25 : 80 }]
    };
  }

  if (mode === "ganji" || mode === "manse") {
    if (mode === "manse") {
      const manseCounts = sajuElementCounts(profile, profile.timeKnown);
      const daewoonRows = buildDaewoonRows(profile, Math.floor(values.gender ?? 0));
      const manseRows: ResultRow[] = [
        { label: "생년월일 기준", value: birthBasisLabel, tone: "strong" },
        ...(dateBasis === 1 ? [{ label: "변환 양력", value: convertedDateLabel, tone: "strong" as const }] : []),
        { label: "연주", value: cycleName(profile.yearStemIndex, profile.yearBranchIndex), tone: "strong" },
        { label: "월주", value: cycleName(profile.monthStemIndex, profile.monthBranchIndex), tone: "strong" },
        { label: "일주", value: dayGanji, tone: "strong" },
        { label: "시주", value: profile.timeKnown ? cycleName(profile.hourStemIndex, profile.hourBranchIndex) : "시간 모름" },
        { label: "입춘 기준 연도", value: `${profile.solarYear}년 ${cycleName(profile.yearStemIndex, profile.yearBranchIndex)}` },
        { label: "월주 기준 절기", value: `${profile.monthTermLabel} 기준 ${earthlyBranches[profile.monthBranchIndex]}월` },
        { label: "일주 기준", value: Math.floor(values.nightZi ?? 0) === 1 ? `야자시 적용 · ${profile.dayDateLabel}` : "00시 기준" },
        { label: "절기 경계", value: profile.nearSolarTermLabel ?? "주요 절기 전후 24시간 밖" },
        { label: "오행 분포", value: Object.entries(manseCounts).map(([element, count]) => `${element}${count}`).join(" · ") },
        ...daewoonRows
      ];

      return {
        headline: `${cycleName(profile.yearStemIndex, profile.yearBranchIndex)} ${cycleName(profile.monthStemIndex, profile.monthBranchIndex)} ${dayGanji} ${profile.timeKnown ? cycleName(profile.hourStemIndex, profile.hourBranchIndex) : "시주 미상"}`,
        subline: "KST 기준 간이 만세력입니다. 월주는 음력 월이 아니라 12절기 기준으로 계산합니다.",
        rows: manseRows,
        chart: Object.entries(manseCounts).map(([name, value]) => ({ name, value }))
      };
    }

    return {
      headline: `${profile.year}년은 ${yearGanji}년입니다`,
      subline: "양력 기준 간이 만세력입니다. 절기 경계일은 전문 만세력과 차이가 날 수 있습니다.",
      rows: [{ label: "연도 간지", value: yearGanji, tone: "strong" }, { label: "띠", value: `${animal}띠` }, { label: "60갑자 순번", value: `${positiveMod(profile.year - 4, 60) + 1}번째` }],
      chart: baseRows.map((row, index) => ({ name: row.label, value: index + 1 }))
    };
  }

  if (mode === "leap-month") {
    const isLeapLike = profile.month === 2 || profile.month === 5 || profile.month === 8 ? (profile.year + profile.month) % 3 === 0 : false;
    return {
      headline: isLeapLike ? "윤달 가능성이 있는 달" : "평달로 보는 달",
      subline: "정확한 음력 윤월 여부는 음력 변환 표가 필요하므로 간이 참고값으로 제공합니다.",
      rows: [
        { label: "입력 월", value: `${profile.month}월`, tone: "strong" },
        { label: "판정", value: isLeapLike ? "윤달 가능" : "평달 참고" },
        { label: "주의", value: "실제 음력 윤월은 역법 데이터로 재확인" }
      ],
      chart: [{ name: "윤달 가능성", value: isLeapLike ? 70 : 20 }]
    };
  }

  if (mode === "elements") {
    return {
      headline: `가장 두드러진 오행은 ${elementEmoji[mainElement]} ${mainElement}입니다`,
      subline: "연월일시 천간·지지를 단순 배점해 오행 분포를 보여줍니다.",
      rows: Object.entries(counts).map(([element, count]) => ({ label: `${elementEmoji[element]} ${element}`, value: `${count}개`, tone: element === mainElement ? "strong" : undefined })),
      chart: Object.entries(counts).map(([name, value]) => ({ name, value }))
    };
  }

  if (mode === "ipchun") {
    const afterIpchun = profile.month > 2 || (profile.month === 2 && profile.day >= 4);
    const sajuYear = afterIpchun ? profile.year : profile.year - 1;
    return {
      headline: `사주 기준 연도는 ${sajuYear}년 참고`,
      subline: "입춘을 2월 4일 전후로 보는 간이 계산입니다.",
      rows: [
        { label: "입춘 기준", value: `${profile.year}년 2월 4일 전후` },
        { label: "입춘 이후 여부", value: afterIpchun ? "이후" : "이전" },
        { label: "사주 기준 연도", value: `${sajuYear}년`, tone: "strong" }
      ],
      chart: [{ name: "입춘 기준", value: afterIpchun ? 1 : 0 }]
    };
  }

  if (mode === "day-master") {
    return {
      headline: `나의 일간은 ${heavenlyStems[profile.dayStemIndex]}(${stemElements[profile.dayStemIndex]})입니다`,
      subline: `${dayGanji} 일주 기준으로 일간과 일지를 확인합니다.`,
      rows: [
        { label: "일간", value: heavenlyStems[profile.dayStemIndex], tone: "strong" },
        { label: "일지", value: earthlyBranches[profile.dayBranchIndex] },
        { label: "일주", value: dayGanji }
      ],
      chart: [{ name: stemElements[profile.dayStemIndex], value: 1 }]
    };
  }

  if (mode === "fortune") {
    const keywords = ["정리와 회복", "관계 확장", "도전과 실행", "학습과 준비", "재정 점검", "이동과 변화", "집중과 성취", "휴식과 균형", "협업과 조율", "브랜딩과 표현"];
    const keyword = keywords[positiveMod(targetYear + profile.dayStemIndex + profile.yearBranchIndex, keywords.length)];
    return {
      headline: `${targetYear}년 운세 키워드는 '${keyword}'`,
      subline: "입춘 기준 세운과 일간을 단순 조합한 재미용 키워드입니다.",
      rows: [
        { label: "일간", value: heavenlyStems[profile.dayStemIndex] },
        { label: "확인 연도", value: `${targetYear}년` },
        { label: "키워드", value: keyword, tone: "strong" }
      ],
      chart: [{ name: keyword, value: 1 }]
    };
  }

  if (mode === "time") {
    const comparisonRows: ResultRow[] = [];
    if (values.compareHour >= 0 && values.compareHour <= 23) {
      const other = getSajuProfile({ ...values, hour: values.compareHour });
      comparisonRows.push(
        { label: "비교 시각의 시주", value: `${other.hour}시 · ${cycleName(other.hourStemIndex, other.hourBranchIndex)}` },
        { label: "두 시각 비교", value: profile.hourBranchIndex === other.hourBranchIndex ? "같은 시주" : "다른 시주" }
      );
    }
    return {
      headline: `${profile.hour}시는 ${earthlyBranches[profile.hourBranchIndex]}시입니다`,
      subline: "두 시간 단위의 전통 시각으로 시지와 시주를 계산합니다.",
      rows: [
        { label: "시지", value: earthlyBranches[profile.hourBranchIndex], tone: "strong" },
        { label: "시주", value: cycleName(profile.hourStemIndex, profile.hourBranchIndex) },
        { label: "시간대", value: `${profile.hour}시 기준` },
        ...comparisonRows
      ],
      chart: [{ name: "시지", value: profile.hourBranchIndex + 1 }]
    };
  }

  if (mode === "tree") {
    const tree = birthTree(profile.month, profile.day);
    return {
      headline: `나의 탄생목은 ${tree.tree}`,
      subline: `${profile.month}월 ${profile.day}일 기준 성향 키워드는 ${tree.trait}입니다.`,
      rows: [
        { label: "탄생목", value: tree.tree, tone: "strong" },
        { label: "성향", value: tree.trait },
        { label: "계절", value: profile.month <= 2 || profile.month === 12 ? "겨울" : profile.month <= 5 ? "봄" : profile.month <= 8 ? "여름" : "가을" }
      ],
      chart: [{ name: tree.tree, value: 1 }]
    };
  }

  if (mode === "compatibility") {
    const partnerSign = zodiacSignByDate(Math.floor(values.partnerMonth ?? 1), Math.floor(values.partnerDay ?? 1));
    const mySign = zodiacSignByDate(profile.month, profile.day);
    const score = 55 + positiveMod(mySign.length * 7 + partnerSign.length * 11 + profile.day, 41);
    return {
      headline: `${mySign} × ${partnerSign} 궁합 ${score}점`,
      subline: "별자리 원소와 날짜를 조합한 재미용 궁합 점수입니다.",
      rows: [
        { label: "나의 별자리", value: mySign },
        { label: "상대 별자리", value: partnerSign },
        { label: "궁합 점수", value: `${score}점`, tone: "strong" }
      ],
      chart: [{ name: "궁합", value: score }]
    };
  }

  if (mode === "age-nine") {
    const birth = clampDate(values.year ?? 1990, values.month ?? 1, values.day ?? 1);
    const base = clampDate(values.baseYear ?? 2026, values.baseMonth ?? 10, values.baseDay ?? 8);
    const birthYear = birth.getUTCFullYear();
    const baseYear = base.getUTCFullYear();
    const birthdayThisYear = clampDate(baseYear, birth.getUTCMonth() + 1, birth.getUTCDate());
    const hasBirthdayPassed = base >= birthdayThisYear;
    const countingAge = Math.max(baseYear - birthYear + 1, 0);
    const yearAge = Math.max(baseYear - birthYear, 0);
    const fullAge = Math.max(baseYear - birthYear - (hasBirthdayPassed ? 0 : 1), 0);
    const basis = Math.min(Math.max(Math.floor(values.ageBasis ?? 0), 0), 2);
    const basisLabels = ["세는나이", "연 나이", "만 나이"];
    const selectedAge = basis === 0 ? countingAge : basis === 1 ? yearAge : fullAge;
    const selectedIsNine = selectedAge > 0 && selectedAge % 10 === 9;
    const nextNineAge = selectedIsNine ? selectedAge : selectedAge + positiveMod(9 - selectedAge, 10);
    const nextNineYear = basis === 0 ? birthYear + nextNineAge - 1 : basis === 1 ? birthYear + nextNineAge : birthYear + nextNineAge;
    const nextNineStart = basis === 2 ? clampDate(nextNineYear, birth.getUTCMonth() + 1, birth.getUTCDate()) : makeUtcDate(nextNineYear, 1, 1);
    const nextNineEnd = basis === 2 ? addUtcDays(clampDate(nextNineYear + 1, birth.getUTCMonth() + 1, birth.getUTCDate()), -1) : makeUtcDate(nextNineYear, 12, 31);
    const daysUntilStart = utcDaysBetween(base, nextNineStart);
    const statusText = selectedIsNine ? "현재 아홉수" : `${Math.max(daysUntilStart, 0).toLocaleString("ko-KR")}일 후 시작`;

    const ageRows = [
      { label: "세는나이", age: countingAge, period: `${birthYear + countingAge - 1}년 1월 1일 ~ 12월 31일` },
      { label: "연 나이", age: yearAge, period: `${birthYear + yearAge}년 1월 1일 ~ 12월 31일` },
      { label: "만 나이", age: fullAge, period: `${formatKoreanDate(clampDate(birthYear + fullAge, birth.getUTCMonth() + 1, birth.getUTCDate()))} ~ ${formatKoreanDate(addUtcDays(clampDate(birthYear + fullAge + 1, birth.getUTCMonth() + 1, birth.getUTCDate()), -1))}` }
    ];

    return {
      headline: selectedIsNine ? `${basisLabels[basis]} ${selectedAge}세, 아홉수입니다` : `${basisLabels[basis]} ${selectedAge}세, 아홉수는 아닙니다`,
      subline: `다음 아홉수는 ${nextNineAge}세 · ${formatKoreanDate(nextNineStart)}부터 ${formatKoreanDate(nextNineEnd)}까지`,
      rows: [
        { label: "선택 기준", value: basisLabels[basis] },
        { label: "기준일", value: formatKoreanDate(base) },
        { label: "현재 나이", value: `${selectedAge}세`, tone: "strong" },
        { label: "아홉수 여부", value: selectedIsNine ? "해당" : "해당 없음", tone: "strong" },
        { label: "다음 아홉수", value: `${nextNineAge}세` },
        { label: "다음 아홉수 기간", value: `${formatKoreanDate(nextNineStart)} ~ ${formatKoreanDate(nextNineEnd)}` },
        { label: "시작까지", value: selectedIsNine ? "이미 해당 기간" : statusText },
        ...ageRows.map((row) => ({
          label: `${row.label} 비교`,
          value: `${row.age}세 · ${row.age > 0 && row.age % 10 === 9 ? "아홉수" : "해당 없음"} · ${row.period}`
        }))
      ],
      chart: [
        { name: "세는나이", value: countingAge },
        { name: "연 나이", value: yearAge },
        { name: "만 나이", value: fullAge }
      ]
    };
  }

  const salOffsetByMode: Record<string, number> = {
    hwagae: 8,
    yeokma: 2,
    banan: 6,
    jangseong: 4,
    jisal: 0,
    geopsal: 1,
    jaesal: 2,
    cheonsal: 3,
    nyeonsal: 4,
    wolsal: 5,
    mangsin: 6,
    yukhae: 7,
    cheondeok: 9,
    woldeok: 10
  };
  const gwiinStemByMode: Record<string, number[]> = {
    hongyeom: [2, 3, 6, 7],
    taegeuk: [0, 1, 4, 5],
    gwimun: [8, 9],
    munchang: [0, 3, 6, 9],
    hwang: [1, 5, 7],
    hakdang: [2, 4, 8],
    cheonju: [4, 5],
    cheoneul: [0, 1, 6, 7],
    mungok: [0, 2, 5, 7],
    gwangwi: [3, 6, 9]
  };

  if (salOffsetByMode[mode] !== undefined) {
    const branchIndex = twelveSalBranch(profile.yearBranchIndex, salOffsetByMode[mode]);
    const hit = branchHitText(profile, branchIndex);
    const basisRows: ResultRow[] = usesBirthDateBasis
      ? [
          { label: "생년월일 기준", value: birthBasisLabel },
          ...(dateBasis === 1 ? [{ label: "변환 양력", value: convertedDateLabel }] : [])
        ]
      : [];
    return {
      headline: `${earthlyBranches[branchIndex]} 지지를 중심으로 확인`,
      subline: `${title}은 연지 기준의 간이 신살 위치를 보여줍니다.`,
      rows: [
        ...basisRows,
        { label: "기준 띠", value: `${animal}띠` },
        { label: "해당 지지", value: earthlyBranches[branchIndex], tone: "strong" },
        { label: "내 사주 위치", value: hit }
      ],
      chart: [{ name: earthlyBranches[branchIndex], value: hit.includes("없음") ? 25 : 85 }]
    };
  }

  if (mode === "bokseong") {
    const bokseongTargetsByDayStem: Record<number, number[]> = {
      0: [2, 0],
      1: [3, 1],
      2: [2, 0],
      3: [11],
      4: [8],
      5: [7],
      6: [6],
      7: [5],
      8: [4],
      9: [3, 1]
    };
    const targets = bokseongTargetsByDayStem[profile.dayStemIndex] ?? [];
    const branchPositions = [
      { label: "연지", branchIndex: profile.yearBranchIndex, area: "성장 환경·가족 배경·초년기 기반" },
      { label: "월지", branchIndex: profile.monthBranchIndex, area: "학교·직장·사회생활 기반" },
      { label: "일지", branchIndex: profile.dayBranchIndex, area: "나의 일상·가까운 관계·생활 안정" },
      { label: "시지", branchIndex: profile.hourBranchIndex, area: "후반기·자녀·장래 기반" }
    ];
    const matches = branchPositions.filter((position) => targets.includes(position.branchIndex));
    const targetNames = targets.map((target) => earthlyBranches[target]).join(" · ");
    const positionText = matches.length
      ? matches.map((match) => `${match.label}(${earthlyBranches[match.branchIndex]})`).join(", ")
      : "연지·월지·일지·시지에 없음";

    return {
      headline: matches.length ? `복성귀인이 ${matches.length}곳에 있습니다` : "확인 가능한 지지에는 복성귀인이 없습니다",
      subline: `일간 ${heavenlyStems[profile.dayStemIndex]} 기준 복성귀인 지지는 ${targetNames}입니다.`,
      rows: [
        { label: "생년월일 기준", value: birthBasisLabel },
        ...(dateBasis === 1 ? [{ label: "변환 양력", value: convertedDateLabel }] : []),
        { label: "일간", value: `${heavenlyStems[profile.dayStemIndex]}(${stemElements[profile.dayStemIndex]})`, tone: "strong" },
        { label: "복성귀인 지지", value: targetNames },
        { label: "확인 위치", value: positionText },
        { label: "자리 해석", value: matches.length ? matches.map((match) => `${match.label}: ${match.area}`).join(" / ") : "해당 지지가 없으면 복성귀인 없음으로 참고" }
      ],
      chart: branchPositions.map((position) => ({
        name: position.label,
        value: targets.includes(position.branchIndex) ? 100 : 20
      }))
    };
  }

  const stems = gwiinStemByMode[mode] ?? [];
  const hasGwiin = stems.includes(profile.dayStemIndex) || stems.includes(profile.yearStemIndex);
  const basisRows: ResultRow[] = usesBirthDateBasis
    ? [
        { label: "생년월일 기준", value: birthBasisLabel },
        ...(dateBasis === 1 ? [{ label: "변환 양력", value: convertedDateLabel }] : [])
      ]
    : [];
  return {
    headline: hasGwiin ? `${title.replace(" 계산기", "")} 기운이 있습니다` : `${title.replace(" 계산기", "")}은 약하게 봅니다`,
    subline: "일간과 연간을 기준으로 한 간이 귀인 판정입니다.",
    rows: [
      ...basisRows,
      { label: "연간", value: heavenlyStems[profile.yearStemIndex] },
      { label: "일간", value: heavenlyStems[profile.dayStemIndex], tone: "strong" },
      { label: "판정", value: hasGwiin ? "해당 가능" : "해당 약함" }
    ],
    chart: [{ name: "판정", value: hasGwiin ? 80 : 25 }]
  };
}

function makeSajuCalculator(config: {
  slug: CalculatorSlug;
  title: string;
  description: string;
  badge: string;
  mode: string;
  includeHour?: boolean;
  extraFields?: InputField[];
  keywords?: string[];
}): CalculatorConfig {
  const isBokseong = config.mode === "bokseong";
  const isAgeNine = config.mode === "age-nine";
  const isManse = config.mode === "manse";
  const usesBirthDateBasis = usesSajuBirthDateBasis(config.mode);
  const birthDateBasisFields: InputField[] = [
    {
      name: "dateBasis",
      label: "생년월일 기준",
      type: "select",
      defaultValue: 0,
      options: [
        { label: "양력", value: 0 },
        { label: "음력", value: 1 }
      ]
    },
    ...sajuCommonFields(Boolean(config.includeHour)),
    {
      name: "lunarLeap",
      label: "음력 평달/윤달",
      type: "select",
      defaultValue: 0,
      help: "음력 생년월일을 선택한 경우에만 사용합니다.",
      options: [
        { label: "평달", value: 0 },
        { label: "윤달", value: 1 }
      ]
    },
    ...(config.extraFields ?? [])
  ];
  const manseFields: InputField[] = [
    {
      name: "dateBasis",
      label: "날짜 기준",
      type: "select",
      defaultValue: 0,
      options: [
        { label: "양력", value: 0 },
        { label: "음력", value: 1 }
      ]
    },
    { name: "year", label: "생년", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 1990 },
    { name: "month", label: "생월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 1 },
    { name: "day", label: "생일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 1 },
    {
      name: "lunarLeap",
      label: "음력 평달/윤달",
      type: "select",
      defaultValue: 0,
      help: "음력 생년월일을 선택한 경우에만 사용합니다.",
      options: [
        { label: "평달", value: 0 },
        { label: "윤달", value: 1 }
      ]
    },
    {
      name: "birthTimeKnown",
      label: "출생시각",
      type: "select",
      defaultValue: 1,
      options: [
        { label: "알고 있음", value: 1 },
        { label: "시간 모름", value: 0 }
      ]
    },
    { name: "hour", label: "출생 시간", type: "number", unit: "시", min: 0, max: 23, step: 1, defaultValue: 12 },
    { name: "minute", label: "출생 분", type: "number", unit: "분", min: 0, max: 59, step: 1, defaultValue: 0 },
    {
      name: "gender",
      label: "성별",
      type: "select",
      defaultValue: 0,
      help: "대운 방향 참고에만 사용됩니다.",
      options: [
        { label: "선택 안 함", value: 0 },
        { label: "남성", value: 1 },
        { label: "여성", value: 2 }
      ]
    },
    {
      name: "nightZi",
      label: "일주 기준",
      type: "select",
      defaultValue: 0,
      help: "일반적으로는 00시 기준을 사용하고, 야자시는 23시 이후를 다음 날로 봅니다.",
      options: [
        { label: "00시 기준", value: 0 },
        { label: "야자시 적용", value: 1 }
      ]
    }
  ];
  return {
    slug: config.slug,
    title: config.title,
    description: config.description,
    category: "사주",
    keywords: [config.title.replace(" 계산기", ""), "사주", "만세력", ...(config.keywords ?? [])],
    badge: config.badge,
    audience: "사주, 띠, 간지, 신살·귀인 정보를 간단히 확인하려는 사용자",
    fields: isManse ? manseFields : usesBirthDateBasis ? birthDateBasisFields : [...sajuCommonFields(Boolean(config.includeHour)), ...(config.extraFields ?? [])],
    actionLabel: "사주 계산하기",
    guideTitle: isBokseong ? "복성귀인 계산 방법" : `${config.title} 사용 기준`,
    guide: isBokseong
      ? [
          "생년월일 기준에서 양력 또는 음력을 선택할 수 있고, 음력인 경우 평달·윤달 여부를 함께 입력합니다.",
          "복성귀인은 일간(日干)을 먼저 구한 뒤 일간에 대응하는 복성귀인 지지를 연지·월지·일지·시지에서 찾습니다.",
          "갑·병은 인·자, 을·계는 묘·축, 정은 해, 무는 신, 기는 미, 경은 오, 신은 사, 임은 진을 복성귀인 지지로 봅니다.",
          "복성귀인은 평안, 복록, 의식주와 생활 기반의 안정을 상징하는 참고 요소이며 사주 전체를 단정하는 기준은 아닙니다."
        ]
      : isAgeNine
        ? [
            "아홉수는 나이의 끝자리가 9로 끝나는 시기를 말하며, 세는나이·연 나이·만 나이 기준에 따라 기간이 달라질 수 있습니다.",
            "세는나이와 연 나이는 해당 연도의 1월 1일부터 12월 31일까지를 한 나이의 기간으로 보고, 만 나이는 생일부터 다음 생일 전날까지를 봅니다.",
            "아홉수는 전통적·문화적 표현이므로 운세나 미래 사건을 단정하지 말고 일정 점검용 참고 정보로 활용하세요."
          ]
      : [
          isManse ? "양력 또는 음력 생년월일과 출생시각을 기준으로 연주, 월주, 일주, 시주를 계산합니다." : "양력 생년월일을 기준으로 간단한 사주 정보를 계산합니다.",
          ...(usesBirthDateBasis ? ["생년월일 기준에서 양력 또는 음력을 선택할 수 있고, 음력인 경우 평달·윤달 여부를 함께 입력합니다."] : []),
          isManse ? "연주는 입춘 기준, 월주는 음력 월이 아니라 입춘·경칩·청명 등 12절기 기준으로 계산합니다." : "입춘, 절기, 지역 시차처럼 정밀 만세력에 필요한 조건은 간이 처리됩니다.",
          ...(isManse ? ["야자시 적용을 선택하면 23시 이후 출생의 일주를 다음 날 기준으로 계산합니다."] : []),
          ...(isManse ? ["대운 간이표는 성별과 연간 음양으로 순행·역행을 정하고, 생일과 다음 또는 이전 절기 차이를 3으로 나누어 시작 나이를 추정합니다."] : []),
          "결과는 재미와 참고용이며 중요한 의사결정의 근거로 단독 사용하지 않는 것이 좋습니다."
        ],
    checkpoints: isBokseong
      ? ["양력/음력 기준 선택", "음력은 평달·윤달 여부 확인", "일간과 복성귀인 대상 지지 확인", "연지·월지·일지·시지 위치 비교"]
      : isAgeNine
        ? ["생년월일과 기준일 확인", "세는나이·연 나이·만 나이 차이 비교", "다음 아홉수 기간 확인", "아홉수만으로 중요한 결정을 단정하지 않기"]
      : usesBirthDateBasis
        ? ["양력/음력 기준 선택", "음력은 평달·윤달 여부 확인", "일간과 연간 확인", "귀인 판정은 참고용으로 활용"]
        : ["양력/음력 기준을 확인했는지 점검", "출생시각을 모르면 정오 12시로 먼저 확인", "입춘 경계일 출생자는 전문 만세력과 비교", "신살·귀인은 해석보다 위치 확인용으로 활용"],
    faqs: isBokseong
      ? [
          { question: "복성귀인은 무엇을 기준으로 계산하나요?", answer: "태어난 날의 천간인 일간을 기준으로 복성귀인 지지를 정한 뒤 연지, 월지, 일지, 시지에 해당 지지가 있는지 확인합니다." },
          { question: "음력 생일도 계산할 수 있나요?", answer: "네. 생년월일 기준에서 음력을 선택하고 평달 또는 윤달을 지정하면 양력 날짜로 변환한 뒤 복성귀인을 계산합니다." },
          { question: "복성귀인이 여러 자리에 있을 수도 있나요?", answer: "네. 대상 지지가 여러 지지에 반복되면 두 자리 이상에서 확인될 수 있습니다." },
          { question: "복성귀인이 있으면 부자가 된다는 뜻인가요?", answer: "그렇게 단정하지 않습니다. 복성귀인은 생활 안정과 복록을 보는 참고 요소이며 실제 재물과 삶은 사주 전체와 현실 조건을 함께 봐야 합니다." }
        ]
      : isAgeNine
        ? [
            { question: "아홉수는 몇 살을 말하나요?", answer: "보통 19세, 29세, 39세, 49세처럼 나이 끝자리가 9인 시기를 말합니다. 넓게는 9세, 59세, 69세도 아홉수로 볼 수 있습니다." },
            { question: "아홉수는 세는나이 기준인가요?", answer: "전통적으로는 세는나이 기준으로 말하는 경우가 많지만, 이 계산기는 세는나이·연 나이·만 나이를 모두 비교해 보여줍니다." },
            { question: "생일 전이면 결과가 달라지나요?", answer: "만 나이 기준에서는 생일 전후에 나이가 달라지므로 아홉수 기간도 달라질 수 있습니다. 세는나이와 연 나이는 연도 기준입니다." }
          ]
      : [
          { question: "정확한 만세력과 완전히 같나요?", answer: "아니요. 브라우저에서 빠르게 보는 간이 계산기이며 절기 경계와 음력 윤달은 전문 역법 데이터와 차이가 날 수 있습니다." },
          { question: "음력 생일도 입력할 수 있나요?", answer: usesBirthDateBasis ? "네. 생년월일 기준에서 음력을 선택하고 평달 또는 윤달을 지정하면 양력 날짜로 변환한 뒤 계산합니다." : "현재는 양력 기준 입력을 우선 지원합니다. 음력 생일은 음력 양력 변환기로 양력 날짜를 먼저 확인해 주세요." }
        ],
    calculate: (values) => makeSimpleSajuResult(config.title, values, config.mode)
  };
}

function fortuneSeed(values: Record<string, number>, targetYear: number) {
  const year = Math.floor(values.year ?? 1990);
  const month = Math.floor(values.month ?? 1);
  const day = Math.floor(values.day ?? 1);
  return Math.abs(year * 31 + month * 17 + day * 13 + targetYear * 7);
}

function fortuneScore(seed: number, offset: number) {
  return 60 + positiveMod(seed + offset * 19, 36);
}

function calculateNewYearFortune(values: Record<string, number>): CalculatorResult {
  const targetYear = Math.floor(values.targetYear ?? new Date().getFullYear());
  const seed = fortuneSeed(values, targetYear);
  const keywords = ["정리와 회복", "관계 확장", "도전과 실행", "학습과 준비", "재정 점검", "이동과 변화", "집중과 성취", "휴식과 균형"];
  const keyword = keywords[positiveMod(seed, keywords.length)];
  const scores = [fortuneScore(seed, 1), fortuneScore(seed, 2), fortuneScore(seed, 3), fortuneScore(seed, 4)];
  const labels = ["전체 흐름", "금전·소비", "일·학습", "관계·소통"];
  const dateBasis = Math.floor(values.dateBasis ?? 0) === 1 ? "음력" : "양력";
  const average = Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
  return {
    headline: `${targetYear}년 신년운세 키워드는 '${keyword}'`,
    subline: `${dateBasis} 생년월일과 기준연도를 조합한 오락·참고용 결과입니다.`,
    rows: [
      { label: "기준 생년월일", value: `${dateBasis} ${Math.floor(values.year ?? 1990)}년 ${Math.floor(values.month ?? 1)}월 ${Math.floor(values.day ?? 1)}일` },
      { label: "확인 연도", value: `${targetYear}년` },
      { label: "핵심 키워드", value: keyword, tone: "strong" },
      { label: "종합 흐름", value: `${average}점` },
      ...labels.slice(1).map((label, index) => ({ label, value: `${scores[index + 1]}점` }))
    ],
    chart: labels.map((name, index) => ({ name, value: scores[index] }))
  };
}

function calculateTojeongBigyeol(values: Record<string, number>): CalculatorResult {
  const targetYear = Math.floor(values.targetYear ?? new Date().getFullYear());
  const seed = fortuneSeed(values, targetYear);
  const monthlyScores = Array.from({ length: 12 }, (_, index) => fortuneScore(seed + index * 23, index + 1));
  const bestMonth = monthlyScores.indexOf(Math.max(...monthlyScores)) + 1;
  const cautionMonth = monthlyScores.indexOf(Math.min(...monthlyScores)) + 1;
  const average = Math.round(monthlyScores.reduce((sum, score) => sum + score, 0) / monthlyScores.length);
  const phase = average >= 78 ? "상승 흐름" : average >= 68 ? "완만한 흐름" : "점검이 필요한 흐름";
  const dateBasis = Math.floor(values.dateBasis ?? 0) === 1 ? "음력" : "양력";
  return {
    headline: `${targetYear}년 토정비결 흐름은 '${phase}'입니다`,
    subline: `${dateBasis} 생년월일을 바탕으로 월별 키워드를 단순화한 오락·참고용 결과입니다.`,
    rows: [
      { label: "기준 생년월일", value: `${dateBasis} ${Math.floor(values.year ?? 1990)}년 ${Math.floor(values.month ?? 1)}월 ${Math.floor(values.day ?? 1)}일` },
      { label: "확인 연도", value: `${targetYear}년` },
      { label: "연간 평균 흐름", value: `${average}점`, tone: "strong" },
      { label: "상대적으로 좋은 달", value: `${bestMonth}월 · ${monthlyScores[bestMonth - 1]}점` },
      { label: "주의해서 점검할 달", value: `${cautionMonth}월 · ${monthlyScores[cautionMonth - 1]}점` },
      { label: "활용 방법", value: "월별 일정과 소비 계획을 점검하는 참고 자료로 활용" }
    ],
    chart: monthlyScores.map((value, index) => ({ name: `${index + 1}월`, value }))
  };
}

function makeAnnualFortuneCalculator(config: {
  slug: "new-year-fortune" | "tojeong-bigyeol";
  title: string;
  description: string;
  badge: string;
  keywords: string[];
  calculate: (values: Record<string, number>) => CalculatorResult;
}): CalculatorConfig {
  const base = makeSajuCalculator({
    slug: config.slug,
    title: config.title,
    description: config.description,
    badge: config.badge,
    mode: "fortune",
    extraFields: [{ name: "targetYear", label: "확인 연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: defaultFortuneYear }],
    keywords: config.keywords
  });
  return {
    ...base,
    actionLabel: `${config.badge} 확인하기`,
    guideTitle: `${config.title} 이용 기준`,
    guide: [
      "양력 또는 음력 생년월일과 확인 연도를 입력해 결과를 확인합니다.",
      "신년운세는 분야별 점수와 핵심 키워드, 토정비결은 1월부터 12월까지의 흐름을 보여줍니다.",
      "이 페이지의 결과는 전통 운세를 현대적인 입력·표시 방식으로 단순화한 오락·참고용 콘텐츠입니다.",
      "재정, 건강, 진로와 같은 중요한 결정은 실제 상황과 전문가의 조언을 함께 고려하세요."
    ],
    checkpoints: ["양력·음력 기준 확인", "음력은 평달·윤달 여부 확인", "확인 연도 입력", "결과를 중요한 의사결정의 단독 근거로 사용하지 않기"],
    faqs: [
      { question: "음력 생년월일도 입력할 수 있나요?", answer: "네. 양력 또는 음력을 선택할 수 있으며 음력을 선택하면 평달·윤달 여부를 함께 확인해야 합니다." },
      { question: "토정비결 결과가 실제 미래를 예측하나요?", answer: "아니요. 전통적인 운세 형식을 참고해 만든 간이 콘텐츠이며 미래의 사건이나 결과를 보장하거나 예측하지 않습니다." },
      { question: "확인 연도는 바꿀 수 있나요?", answer: "네. 1900년부터 2100년 사이의 연도를 입력해 원하는 연도의 참고 흐름을 확인할 수 있습니다." }
    ],
    calculate: config.calculate
  };
}

const MBTI_TYPES = [
  { code: "ISTJ", name: "현실적인 관리자" },
  { code: "ISFJ", name: "따뜻한 수호자" },
  { code: "INFJ", name: "통찰력 있는 조언자" },
  { code: "INTJ", name: "전략적인 설계자" },
  { code: "ISTP", name: "유연한 해결사" },
  { code: "ISFP", name: "감각적인 모험가" },
  { code: "INFP", name: "가치 중심의 이상가" },
  { code: "INTP", name: "논리적인 탐구자" },
  { code: "ESTP", name: "현실적인 실행가" },
  { code: "ESFP", name: "즐거운 분위기 메이커" },
  { code: "ENFP", name: "열정적인 아이디어 메이커" },
  { code: "ENTP", name: "재치 있는 발명가" },
  { code: "ESTJ", name: "추진력 있는 관리자" },
  { code: "ESFJ", name: "다정한 협력자" },
  { code: "ENFJ", name: "사람을 이끄는 조율자" },
  { code: "ENTJ", name: "목표 지향 리더" }
] as const;

function calculateMbtiCompatibility(values: Record<string, number>): CalculatorResult {
  const first = MBTI_TYPES[Math.min(Math.max(Math.floor(values.firstMbti ?? 0), 0), MBTI_TYPES.length - 1)];
  const second = MBTI_TYPES[Math.min(Math.max(Math.floor(values.secondMbti ?? 1), 0), MBTI_TYPES.length - 1)];
  const firstType = first.code;
  const secondType = second.code;
  const dimensions = [0, 1, 2, 3].map((index) => firstType[index] === secondType[index]);
  const sameCount = dimensions.filter(Boolean).length;
  const oppositeCount = 4 - sameCount;
  const score = Math.min(96, 50 + sameCount * 8 + oppositeCount * 6 + (firstType[2] === secondType[2] ? 3 : 0));
  const level = score >= 85 ? "아주 좋은 조화" : score >= 75 ? "좋은 균형" : score >= 65 ? "맞춰 가는 궁합" : "차이를 이해하면 좋아지는 궁합";
  const strengths = sameCount >= 3
    ? "생각의 방향과 생활 리듬이 비슷해 서로의 의도를 빠르게 이해할 수 있습니다."
    : "서로 다른 관점이 새로운 아이디어와 행동 변화를 만들어 낼 수 있습니다.";
  const caution = sameCount <= 1
    ? "결정 속도와 감정 표현 방식이 다를 수 있으니 상대의 침묵이나 직설을 단정하지 않는 것이 좋습니다."
    : "비슷한 방식으로 판단하는 만큼 서로의 전제를 당연하게 여기지 않도록 구체적으로 확인해 주세요.";
  const dateAdvice = firstType[0] === secondType[0]
    ? "함께 편한 장소에서 각자의 속도로 대화하는 시간을 만들어 보세요."
    : "한 사람은 즉흥적인 선택을, 다른 사람은 미리 정한 약속을 맡는 식으로 역할을 나눠 보세요.";

  return {
    headline: `${firstType} × ${secondType} 궁합 ${score}점`,
    subline: `${level} · MBTI 네 가지 선호 지표를 비교한 재미용 참고 결과입니다.`,
    rows: [
      { label: "남자 MBTI", value: `${firstType} · ${first.name}`, tone: "strong" },
      { label: "여자 MBTI", value: `${secondType} · ${second.name}`, tone: "strong" },
      { label: "궁합 점수", value: `${score}점 / 100점`, tone: "strong" },
      { label: "같은 선호 지표", value: `${sameCount}개` },
      { label: "다른 선호 지표", value: `${oppositeCount}개` },
      { label: "잘 맞는 부분", value: strengths },
      { label: "주의할 부분", value: caution },
      { label: "관계 팁", value: dateAdvice }
    ],
    chart: [
      { name: "궁합 점수", value: score },
      { name: "같은 지표", value: sameCount * 25 },
      { name: "다른 지표", value: oppositeCount * 25 }
    ]
  };
}

const sajuCalculators: CalculatorConfig[] = [
  {
    slug: "tarot-birth-card-calculator",
    title: "타로 탄생 카드 계산기",
    description: "양력 또는 음력 생년월일을 기준으로 타로 메이저 아르카나 탄생 카드 조합과 성격·영혼 카드 키워드를 계산합니다.",
    category: "사주",
    keywords: ["타로 탄생 카드", "birth card", "타로 생일 카드", "메이저 아르카나", "성격 카드", "영혼 카드"],
    badge: "타로",
    audience: "생년월일로 나의 타로 탄생 카드와 핵심 키워드를 가볍게 확인하려는 사용자",
    fields: [
      {
        name: "dateBasis",
        label: "생년월일 기준",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "양력", value: 0 },
          { label: "음력", value: 1 }
        ]
      },
      {
        name: "lunarLeap",
        label: "음력 평달/윤달",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "평달", value: 0 },
          { label: "윤달", value: 1 }
        ],
        help: "음력 생년월일을 선택한 경우에만 사용합니다."
      },
      { name: "birthYear", label: "출생연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 1992 },
      { name: "birthMonth", label: "출생월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 6 },
      { name: "birthDay", label: "출생일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 11 }
    ],
    actionLabel: "탄생 카드 계산하기",
    guideTitle: "타로 탄생 카드 계산 방법",
    guide: [
      "양력 생년월일을 기준으로 월, 일, 연도의 앞 두 자리, 뒤 두 자리를 더합니다.",
      "음력 생년월일을 선택하면 평달·윤달 여부를 반영해 양력 날짜로 변환한 뒤 같은 방식으로 계산합니다.",
      "합계가 21보다 크면 세 자리 수는 앞부분과 마지막 한 자리를 더하고, 두 자리 수는 각 자리 수를 더해 21 이하로 줄입니다.",
      "예를 들어 1992년 6월 11일은 06 + 11 + 19 + 92 = 128, 128은 12 + 8 = 20, 20은 2 + 0 = 2가 되어 심판·여사제 조합으로 봅니다.",
      "음력 윤달 날짜는 해당 연도에 실제 윤달이 있을 때만 변환됩니다."
    ],
    checkpoints: ["양력/음력 기준 선택", "음력은 평달·윤달 여부 확인", "탄생 카드 조합과 키워드 함께 확인", "타로 해석은 재미와 자기성찰용으로 활용"],
    faqs: [
      { question: "음력 생일도 바로 입력할 수 있나요?", answer: "네. 생년월일 기준에서 음력을 선택하고 평달 또는 윤달을 지정하면 양력 날짜로 변환한 뒤 타로 탄생 카드를 계산합니다." },
      { question: "카드가 두 장 또는 세 장으로 나오는 이유는 무엇인가요?", answer: "메이저 아르카나 번호를 줄여 가며 서로 연결되는 번호를 함께 보기 때문입니다. 19/10/1처럼 세 장 조합이 나올 수도 있습니다." },
      { question: "0번 바보 카드는 나오지 않나요?", answer: "참조한 탄생 카드 방식은 생년월일 합계를 1~21번 메이저 아르카나 조합으로 줄여 계산하므로 0번 카드는 결과 조합에 포함하지 않습니다." },
      { question: "결과가 운명을 뜻하나요?", answer: "아니요. 타로 탄생 카드는 성향과 자기성찰을 위한 상징적 참고값이며 미래를 단정하는 기준으로 보기는 어렵습니다." }
    ],
    calculate: calculateTarotBirthCard
  },
  makeSajuCalculator({ slug: "korean-zodiac", title: "띠 계산기", description: "양력 또는 음력 생년월일을 입력해 쥐띠부터 돼지띠까지 내 띠와 연도 간지를 계산합니다.", badge: "띠", mode: "zodiac", keywords: ["띠 계산", "태어난 해 띠", "음력 띠 계산", "양력 띠 계산"] }),
  makeSajuCalculator({ slug: "samjae-calculator", title: "삼재 계산기", description: "태어난 해와 확인 연도를 기준으로 들삼재, 눌삼재, 날삼재 여부를 계산합니다.", badge: "삼재", mode: "samjae", extraFields: [{ name: "targetYear", label: "확인 연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: defaultFortuneYear }] }),
  makeSajuCalculator({ slug: "sexagenary-cycle", title: "육십갑자(간지) 계산기", description: "생년 또는 날짜 기준 연도 간지와 60갑자 순번을 계산합니다.", badge: "간지", mode: "ganji" }),
  makeSajuCalculator({ slug: "lunar-leap-month", title: "평달 윤달 계산기", description: "입력한 날짜의 월이 평달인지 윤달 가능성이 있는지 간단히 확인합니다.", badge: "윤달", mode: "leap-month" }),
  makeSajuCalculator({ slug: "saju-five-elements", title: "사주 오행 계산기", description: "생년월일시의 천간과 지지를 기준으로 목·화·토·금·수 오행 분포를 계산합니다.", badge: "오행", mode: "elements", includeHour: true }),
  makeSajuCalculator({ slug: "ipchun-calculator", title: "입춘 계산기", description: "입춘 기준 사주 연도와 생년 적용 기준을 계산합니다.", badge: "입춘", mode: "ipchun" }),
  makeSajuCalculator({ slug: "saju-day-master", title: "사주 일간 계산기", description: "생년월일로 나의 일간과 일주를 계산합니다.", badge: "일간", mode: "day-master" }),
  makeSajuCalculator({ slug: "yearly-fortune-keyword", title: "올해 운세 키워드 계산기", description: "입춘 기준 세운과 일간을 조합해 올해 운세 키워드를 계산합니다.", badge: "운세", mode: "fortune", extraFields: [{ name: "targetYear", label: "확인 연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: defaultFortuneYear }] }),
  makeAnnualFortuneCalculator({ slug: "new-year-fortune", title: "신년운세 계산기", description: "생년월일과 확인 연도를 바탕으로 새해 운세 키워드와 분야별 흐름을 확인합니다.", badge: "신년운세", keywords: ["새해 운세", "신년 운세", "새해 운세 무료", "연도별 운세"], calculate: calculateNewYearFortune }),
  makeAnnualFortuneCalculator({ slug: "tojeong-bigyeol", title: "토정비결 계산기", description: "생년월일과 확인 연도를 바탕으로 토정비결 형식의 월별 운세 흐름을 확인합니다.", badge: "토정비결", keywords: ["토정비결", "토정비결 무료", "월별 운세", "연간 운세"], calculate: calculateTojeongBigyeol }),
  makeSajuCalculator({ slug: "saju-time-pillar", title: "사주 시간 계산기", description: "출생시각의 시지와 시주를 계산하고 같은 생일의 두 후보 시각을 비교합니다.", badge: "시주", mode: "time", includeHour: true,
    extraFields: [{
      name: "compareHour", label: "비교할 출생시각", type: "select", defaultValue: -1,
      help: "같은 양력 날짜에서 비교합니다. 날짜는 0시에 바뀌는 기준입니다.",
      options: [{ label: "비교 안 함", value: -1 }, ...Array.from({ length: 24 }, (_, hour) => ({ label: `${hour}시`, value: hour }))]
    }] }),
  makeSajuCalculator({ slug: "manse-ryeok", title: "만세력 계산기", description: "생년월일시로 연주·월주·일주·시주 사주팔자를 계산합니다.", badge: "만세력", mode: "manse", includeHour: true }),
  makeSajuCalculator({ slug: "birth-tree", title: "탄생목 계산기", description: "생일을 기준으로 탄생목과 간단한 성향 키워드를 확인합니다.", badge: "탄생목", mode: "tree" }),
  makeSajuCalculator({ slug: "hwagaesal-calculator", title: "화개살 계산기", description: "생년월일시를 기준으로 화개살 위치 여부를 계산합니다.", badge: "화개", mode: "hwagae", includeHour: true }),
  makeSajuCalculator({ slug: "hongyeomsal-calculator", title: "홍염살 계산기", description: "생년월일을 기준으로 홍염살 여부를 계산합니다.", badge: "홍염", mode: "hongyeom" }),
  makeSajuCalculator({ slug: "yeokmasal-calculator", title: "역마살 계산기", description: "생년월일시를 기준으로 역마살 위치를 계산합니다.", badge: "역마", mode: "yeokma", includeHour: true }),
  makeSajuCalculator({ slug: "banansal-calculator", title: "반안살 계산기", description: "생년월일과 출생시간으로 반안살 위치를 계산합니다.", badge: "반안", mode: "banan", includeHour: true }),
  makeSajuCalculator({ slug: "zodiac-compatibility", title: "별자리 궁합 계산기", description: "생년월일과 상대 생일을 기준으로 별자리 궁합 점수를 계산합니다.", badge: "궁합", mode: "compatibility", extraFields: [{ name: "partnerMonth", label: "상대 생월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 7 }, { name: "partnerDay", label: "상대 생일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 15 }] }),
  {
    slug: "mbti-compatibility",
    title: "MBTI 궁합 계산기",
    description: "두 사람의 MBTI 유형을 선택해 궁합 점수, 잘 맞는 부분, 주의할 부분과 관계 팁을 확인합니다.",
    category: "사주",
    keywords: ["MBTI 궁합", "MBTI 궁합 계산기", "엠비티아이 궁합", "MBTI 유형 궁합", "커플 궁합"],
    badge: "MBTI 궁합",
    audience: "두 사람의 MBTI 유형을 비교해 관계의 강점과 소통 포인트를 가볍게 확인하려는 사용자",
    fields: [
      {
        name: "firstMbti",
        label: "남자 MBTI",
        type: "select",
        defaultValue: 6,
        options: MBTI_TYPES.map((item, index) => ({ label: `${item.code} · ${item.name}`, value: index }))
      },
      {
        name: "secondMbti",
        label: "여자 MBTI",
        type: "select",
        defaultValue: 14,
        options: MBTI_TYPES.map((item, index) => ({ label: `${item.code} · ${item.name}`, value: index }))
      }
    ],
    actionLabel: "MBTI 궁합 계산하기",
    guideTitle: "MBTI 궁합 계산 기준",
    guide: [
      "두 사람의 MBTI 네 글자를 비교해 같은 선호 지표와 다른 선호 지표의 수를 계산합니다.",
      "같은 성향은 서로를 빠르게 이해하는 데 도움이 되고, 다른 성향은 새로운 관점과 역할 분담의 장점이 될 수 있습니다.",
      "궁합 점수는 MBTI 유형 조합을 재미로 비교하기 위한 참고값이며 실제 관계의 만족도나 미래를 예측하지 않습니다."
    ],
    checkpoints: [
      "검사 결과가 아니라 평소 실제 행동과 소통 방식을 함께 고려하세요.",
      "같은 유형이어도 가치관, 생활 습관, 관계 경험에 따라 대화 방식은 달라질 수 있습니다.",
      "점수보다 잘 맞는 부분과 주의할 부분의 설명을 관계 대화 소재로 활용하세요."
    ],
    faqs: [
      { question: "MBTI 궁합 점수는 과학적으로 검증된 수치인가요?", answer: "아니요. 네 가지 선호 지표를 비교해 만든 재미용 참고 점수이며 실제 관계를 진단하거나 보장하는 결과가 아닙니다." },
      { question: "같은 MBTI끼리 궁합이 가장 좋은가요?", answer: "반드시 그렇지는 않습니다. 같은 점은 이해의 장점이 될 수 있고, 다른 점은 서로 보완하는 장점이 될 수 있습니다." },
      { question: "연인 외에 친구나 동료도 계산할 수 있나요?", answer: "네. 연인뿐 아니라 친구·가족·동료 등 두 사람의 관계를 가볍게 비교하는 용도로 사용할 수 있습니다." }
    ],
    calculate: calculateMbtiCompatibility
  },
  makeSajuCalculator({ slug: "jangseongsal-calculator", title: "장성살 계산기", description: "생년월일시로 장성살 위치와 기운을 계산합니다.", badge: "장성", mode: "jangseong", includeHour: true }),
  makeSajuCalculator({ slug: "taegeuk-gwiin-calculator", title: "태극귀인 계산기", description: "내 사주 태극귀인 여부와 선택 연도 운을 계산합니다.", badge: "태극", mode: "taegeuk", includeHour: true }),
  makeSajuCalculator({ slug: "gwimungwan-sal-calculator", title: "귀문관살 계산기", description: "생년월일로 귀문관살 조합과 위치를 확인합니다.", badge: "귀문", mode: "gwimun" }),
  makeSajuCalculator({
    slug: "age-nine-calculator",
    title: "아홉수 계산기",
    description: "생년월일과 기준일을 입력해 세는나이, 연 나이, 만 나이 기준의 현재 아홉수 여부와 다음 아홉수 기간을 계산합니다.",
    badge: "아홉수",
    mode: "age-nine",
    keywords: ["아홉수", "세는나이", "연나이", "만나이", "다음 아홉수"],
    extraFields: [
      { name: "baseYear", label: "기준 연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "baseMonth", label: "기준 월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 10 },
      { name: "baseDay", label: "기준 일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 8 },
      {
        name: "ageBasis",
        label: "아홉수 기준",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "세는나이", value: 0 },
          { label: "연 나이", value: 1 },
          { label: "만 나이", value: 2 }
        ]
      }
    ]
  }),
  makeSajuCalculator({ slug: "jisal-calculator", title: "지살 계산기", description: "생년월일·출생시간으로 지살 위치를 계산합니다.", badge: "지살", mode: "jisal", includeHour: true }),
  makeSajuCalculator({ slug: "geopsal-calculator", title: "겁살 계산기", description: "생년월일·출생시간으로 겁살 여부를 계산합니다.", badge: "겁살", mode: "geopsal", includeHour: true }),
  makeSajuCalculator({ slug: "jaesal-calculator", title: "재살 계산기", description: "생년월일·출생시간으로 재살 여부를 계산합니다.", badge: "재살", mode: "jaesal", includeHour: true }),
  makeSajuCalculator({ slug: "cheonsal-calculator", title: "천살 계산기", description: "생년월일·출생시간으로 천살 여부를 계산합니다.", badge: "천살", mode: "cheonsal", includeHour: true }),
  makeSajuCalculator({ slug: "nyeonsal-calculator", title: "년살 계산기", description: "생년월일·출생시간으로 년살(도화살) 위치를 계산합니다.", badge: "년살", mode: "nyeonsal", includeHour: true }),
  makeSajuCalculator({ slug: "wolsal-calculator", title: "월살 계산기", description: "생년월일·출생시간으로 월살 위치를 계산합니다.", badge: "월살", mode: "wolsal", includeHour: true }),
  makeSajuCalculator({ slug: "mangsinsal-calculator", title: "망신살 계산기", description: "생년월일·출생시간으로 망신살 위치를 계산합니다.", badge: "망신", mode: "mangsin", includeHour: true }),
  makeSajuCalculator({ slug: "yukhaesal-calculator", title: "육해살 계산기", description: "생년월일·출생시간으로 육해살 위치를 계산합니다.", badge: "육해", mode: "yukhae", includeHour: true }),
  makeSajuCalculator({ slug: "munchang-gwiin-calculator", title: "문창귀인 계산기", description: "생년월일시로 문창귀인 여부와 위치를 확인합니다.", badge: "문창", mode: "munchang", includeHour: true }),
  makeSajuCalculator({ slug: "hwang-eun-daesa-calculator", title: "황은대사 계산기", description: "생년월일시로 황은대사 여부와 위치를 확인합니다.", badge: "황은", mode: "hwang", includeHour: true }),
  makeSajuCalculator({ slug: "hakdang-gwiin-calculator", title: "학당귀인 계산기", description: "생년월일시로 학당귀인 여부와 위치를 확인합니다.", badge: "학당", mode: "hakdang", includeHour: true }),
  makeSajuCalculator({ slug: "cheonju-gwiin-calculator", title: "천주귀인 계산기", description: "생년월일시로 천주귀인 여부와 위치를 확인합니다.", badge: "천주", mode: "cheonju", includeHour: true }),
  makeSajuCalculator({ slug: "cheoneul-gwiin-calculator", title: "천을귀인 계산기", description: "생년월일시로 천을귀인 여부와 위치를 확인합니다.", badge: "천을", mode: "cheoneul", includeHour: true }),
  makeSajuCalculator({ slug: "cheondeok-gwiin-calculator", title: "천덕귀인 계산기", description: "월지 기준 천덕귀인 여부와 위치를 확인합니다.", badge: "천덕", mode: "cheondeok", includeHour: true }),
  makeSajuCalculator({ slug: "woldeok-gwiin-calculator", title: "월덕귀인 계산기", description: "생년월일·출생시간으로 월덕귀인 위치를 확인합니다.", badge: "월덕", mode: "woldeok", includeHour: true }),
  makeSajuCalculator({ slug: "bokseong-gwiin-calculator", title: "복성귀인 계산기", description: "생년월일과 출생시간으로 일간을 구하고, 일간별 복성귀인 지지가 연지·월지·일지·시지 중 어디에 있는지 확인합니다.", badge: "복성", mode: "bokseong", includeHour: true, keywords: ["복성귀인", "복성귀인 조견표", "일간", "연지", "월지", "일지", "시지"] }),
  makeSajuCalculator({ slug: "mungok-gwiin-calculator", title: "문곡귀인 계산기", description: "생년월일시로 문곡귀인 여부와 위치를 확인합니다.", badge: "문곡", mode: "mungok", includeHour: true }),
  makeSajuCalculator({ slug: "gwangwi-hakgwan-calculator", title: "관귀학관 계산기", description: "생년월일로 사주 관귀학관 위치를 계산합니다.", badge: "학관", mode: "gwangwi" })
];

function degreesToRadians(value: number) {
  return (value * Math.PI) / 180;
}

function radiansToDegrees(value: number) {
  return (value * 180) / Math.PI;
}

function getDayOfYear(date: Date) {
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  return Math.floor((date.getTime() - start) / 86400000);
}

function formatClockFromMinutes(minutes: number) {
  const normalized = positiveMod(Math.round(minutes), 1440);
  const hours = Math.floor(normalized / 60);
  const mins = normalized % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function formatDayLength(minutes: number) {
  const rounded = Math.max(0, Math.round(minutes));
  const hours = Math.floor(rounded / 60);
  const mins = rounded % 60;
  return `${hours}시간 ${mins}분`;
}

function getSolarPositionApproximation(dayOfYear: number) {
  const gamma = ((2 * Math.PI) / 365) * (dayOfYear - 1);
  const equationOfTime =
    229.18 *
    (0.000075 +
      0.001868 * Math.cos(gamma) -
      0.032077 * Math.sin(gamma) -
      0.014615 * Math.cos(2 * gamma) -
      0.040849 * Math.sin(2 * gamma));
  const declination =
    0.006918 -
    0.399912 * Math.cos(gamma) +
    0.070257 * Math.sin(gamma) -
    0.006758 * Math.cos(2 * gamma) +
    0.000907 * Math.sin(2 * gamma) -
    0.002697 * Math.cos(3 * gamma) +
    0.00148 * Math.sin(3 * gamma);

  return { equationOfTime, declination };
}

function getSolarEventMinutes(date: Date, latitude: number, longitude: number, utcOffset: number, zenithDegrees: number) {
  const { equationOfTime, declination } = getSolarPositionApproximation(getDayOfYear(date));
  const latRad = degreesToRadians(latitude);
  const zenithRad = degreesToRadians(zenithDegrees);
  const cosHourAngle =
    (Math.cos(zenithRad) - Math.sin(latRad) * Math.sin(declination)) /
    (Math.cos(latRad) * Math.cos(declination));
  const solarNoon = 720 - 4 * longitude - equationOfTime + utcOffset * 60;

  if (cosHourAngle > 1) {
    return { solarNoon, status: "below" as const };
  }
  if (cosHourAngle < -1) {
    return { solarNoon, status: "above" as const };
  }

  const hourAngle = radiansToDegrees(Math.acos(cosHourAngle));
  return {
    solarNoon,
    status: "normal" as const,
    morning: solarNoon - 4 * hourAngle,
    evening: solarNoon + 4 * hourAngle
  };
}

const astronomyCalculators: CalculatorConfig[] = [
  {
    slug: "sunrise-sunset-calculator",
    title: "일출일몰시각계산",
    description: "날짜와 위도·경도를 입력해 해뜨는 시각, 남중, 해지는 시각, 낮의 길이와 박명 시간을 계산합니다.",
    category: "수학",
    keywords: ["일출일몰시각계산", "일출 시간", "일몰 시간", "시민박명", "항해박명", "천문박명"],
    badge: "태양 시각",
    audience: "여행, 촬영, 관측, 생활 계획을 위해 특정 위치의 일출·일몰과 박명 시간을 확인하려는 사용자",
    fields: [
      { name: "year", label: "연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "month", label: "월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 10 },
      { name: "day", label: "일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 12 },
      { name: "latitude", label: "위도", type: "number", unit: "°", min: -89.9, max: 89.9, step: 0.0001, defaultValue: 37.5665, help: "북위는 양수, 남위는 음수로 입력합니다." },
      { name: "longitude", label: "경도", type: "number", unit: "°", min: -180, max: 180, step: 0.0001, defaultValue: 126.978, help: "동경은 양수, 서경은 음수로 입력합니다." },
      { name: "utcOffset", label: "표준시간대", type: "number", unit: "UTC", min: -12, max: 14, step: 0.5, defaultValue: 9, help: "한국 표준시는 UTC+9입니다." }
    ],
    guideTitle: "일출일몰 계산 기준",
    guide: [
      "날짜와 좌표를 기준으로 태양의 적위와 균시차를 근사 계산해 일출, 남중, 일몰 시각을 구합니다.",
      "일출·일몰은 태양 중심 고도 -0.833도 기준을 사용해 대기 굴절과 태양 반지름을 간단히 반영합니다.",
      "시민박명, 항해박명, 천문박명은 각각 태양 고도 -6도, -12도, -18도 기준으로 계산합니다."
    ],
    checkpoints: [
      "기본값은 서울시청 근처 좌표와 한국 표준시(UTC+9)입니다.",
      "고위도 지역에서는 계절에 따라 해가 뜨지 않거나 지지 않는 날이 있어 일부 시간이 표시되지 않을 수 있습니다.",
      "지형, 고도, 날씨, 정밀 역서 보정은 반영하지 않는 참고용 계산입니다."
    ],
    faqs: [
      { question: "KASI 결과와 완전히 같은가요?", answer: "입력 항목과 결과 구성을 참고했지만, 이 계산기는 공개 근사식을 사용하므로 공식 역서 기반 값과 약간 차이가 날 수 있습니다." },
      { question: "주소 입력은 되나요?", answer: "현재는 위도와 경도를 직접 입력하는 방식입니다. 주소를 좌표로 변환한 뒤 입력하면 해당 위치 기준으로 계산할 수 있습니다." }
    ],
    calculate(values) {
      const date = clampDate(values.year ?? 2026, values.month ?? 10, values.day ?? 12);
      const latitude = Math.min(Math.max(values.latitude ?? 37.5665, -89.9), 89.9);
      const longitude = Math.min(Math.max(values.longitude ?? 126.978, -180), 180);
      const utcOffset = Math.min(Math.max(values.utcOffset ?? 9, -12), 14);
      const sunrise = getSolarEventMinutes(date, latitude, longitude, utcOffset, 90.833);
      const civil = getSolarEventMinutes(date, latitude, longitude, utcOffset, 96);
      const nautical = getSolarEventMinutes(date, latitude, longitude, utcOffset, 102);
      const astronomical = getSolarEventMinutes(date, latitude, longitude, utcOffset, 108);
      const dateLabel = `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(date.getUTCDate()).padStart(2, "0")}`;
      const formatPair = (event: ReturnType<typeof getSolarEventMinutes>) => {
        if (event.status === "below") return "해당 고도에 도달하지 않음";
        if (event.status === "above") return "하루 종일 해당 고도 이상";
        return `${formatClockFromMinutes(event.morning)} / ${formatClockFromMinutes(event.evening)}`;
      };
      const latitudeLabel = `${latitude >= 0 ? "북위" : "남위"} ${formatNumber(Math.abs(latitude), 4)}°`;
      const longitudeLabel = `${longitude >= 0 ? "동경" : "서경"} ${formatNumber(Math.abs(longitude), 4)}°`;
      const daylight = sunrise.status === "normal" ? sunrise.evening - sunrise.morning : sunrise.status === "above" ? 1440 : 0;
      const headline = sunrise.status === "normal" ? `${formatClockFromMinutes(sunrise.morning)} / ${formatClockFromMinutes(sunrise.evening)}` : sunrise.status === "above" ? "해가 지지 않는 날" : "해가 뜨지 않는 날";
      const subline = sunrise.status === "normal" ? `낮의 길이 ${formatDayLength(daylight)} · 남중 ${formatClockFromMinutes(sunrise.solarNoon)}` : `남중 ${formatClockFromMinutes(sunrise.solarNoon)} · 고위도 특수 조건`;

      return {
        headline,
        subline: `${subline} · UTC${utcOffset >= 0 ? "+" : ""}${formatNumber(utcOffset, 1)}`,
        rows: [
          { label: "날짜", value: dateLabel },
          { label: "위치", value: `${longitudeLabel} / ${latitudeLabel}` },
          { label: "해뜨는 시각(일출)", value: sunrise.status === "normal" ? formatClockFromMinutes(sunrise.morning) : "계산 불가", tone: "strong" },
          { label: "한낮의 시각(남중)", value: formatClockFromMinutes(sunrise.solarNoon), tone: "strong" },
          { label: "해지는 시각(일몰)", value: sunrise.status === "normal" ? formatClockFromMinutes(sunrise.evening) : "계산 불가", tone: "strong" },
          { label: "낮의 길이", value: sunrise.status === "normal" ? formatDayLength(daylight) : sunrise.status === "above" ? "24시간에 가까움" : "0시간에 가까움" },
          { label: "시민박명(아침/저녁)", value: formatPair(civil) },
          { label: "항해박명(아침/저녁)", value: formatPair(nautical) },
          { label: "천문박명(아침/저녁)", value: formatPair(astronomical) },
          { label: "계산 기준", value: "태양 고도 -0.833° 및 박명 -6°/-12°/-18° 근사" }
        ],
        chart: [
          { name: "낮", value: daylight / 60 },
          { name: "밤", value: (1440 - daylight) / 60 },
          { name: "남중", value: positiveMod(sunrise.solarNoon, 1440) / 60 }
        ]
      };
    }
  },
  {
    slug: "orbital-period-calculator",
    title: "공전 주기 계산기",
    description: "케플러 제3법칙으로 궤도 장반경과 중심천체 질량을 입력해 공전 주기와 평균 궤도 속도를 계산합니다.",
    category: "수학",
    keywords: ["공전 주기 계산기", "케플러 제3법칙", "궤도 주기", "천문 계산기"],
    badge: "케플러 법칙",
    audience: "행성, 위성, 소행성의 대략적인 공전 주기를 계산하려는 사용자",
    fields: [
      { name: "semiMajorAxisAu", label: "장반경", type: "number", unit: "AU", min: 0.0001, max: 100000, step: 0.01, defaultValue: 1 },
      { name: "centralMassSolar", label: "중심천체 질량", type: "number", unit: "태양질량", min: 0.000001, max: 100000000, step: 0.01, defaultValue: 1 }
    ],
    guideTitle: "공전 주기 계산 기준",
    guide: [
      "태양질량과 AU 단위를 쓰면 P² = a³ / M 형태의 케플러 제3법칙으로 공전 주기를 년 단위로 계산할 수 있습니다.",
      "중심천체 질량이 태양 1개이고 장반경이 1AU이면 결과는 약 1년입니다.",
      "궤도 이심률, 다른 천체의 중력 섭동, 상대론 효과는 반영하지 않는 기본 2체 문제 근사입니다."
    ],
    checkpoints: ["장반경은 평균 거리와 비슷하지만 타원 궤도에서는 정확히 같은 값이 아닙니다.", "중심천체 질량은 태양 질량 단위로 입력합니다.", "정밀 궤도 예측에는 전문 천체력 자료가 필요합니다."],
    faqs: [
      { question: "지구를 넣으면 1년이 나오나요?", answer: "네. 장반경 1AU, 중심천체 질량 1태양질량을 입력하면 약 1년이 나옵니다." },
      { question: "위성도 계산할 수 있나요?", answer: "가능하지만 중심천체 질량을 태양질량 단위로 환산해야 합니다." }
    ],
    calculate(values) {
      const axis = Math.max(values.semiMajorAxisAu, 0.0001);
      const mass = Math.max(values.centralMassSolar, 0.000001);
      const years = Math.sqrt(axis ** 3 / mass);
      const days = years * 365.256;
      const axisKm = axis * 149597870.7;
      const speed = (2 * Math.PI * axisKm) / (days * 86400);
      return {
        headline: `${formatNumber(years, 4)}년`,
        subline: `${formatNumber(days, 2)}일 · 평균 궤도 속도 ${formatNumber(speed, 2)}km/s`,
        rows: [
          { label: "공전 주기", value: `${formatNumber(years, 4)}년`, tone: "strong" },
          { label: "공전 주기(일)", value: `${formatNumber(days, 2)}일`, tone: "strong" },
          { label: "장반경", value: `${formatNumber(axis, 4)}AU` },
          { label: "중심천체 질량", value: `${formatNumber(mass, 6)}태양질량` },
          { label: "평균 궤도 속도", value: `${formatNumber(speed, 2)}km/s` }
        ],
        chart: [
          { name: "주기(년)", value: years },
          { name: "주기(일)/100", value: days / 100 },
          { name: "속도(km/s)", value: speed }
        ]
      };
    }
  },
  {
    slug: "light-year-parsec-converter",
    title: "광년 파섹 변환기",
    description: "광년, 파섹, 천문단위, 킬로미터를 서로 변환해 천문 거리를 비교합니다.",
    category: "수학",
    keywords: ["광년 파섹 변환", "천문 거리 변환", "light year parsec", "AU 변환"],
    badge: "천문 거리",
    audience: "별과 은하 거리 단위를 빠르게 바꿔 보려는 사용자",
    fields: [
      { name: "distance", label: "거리", type: "number", min: 0, max: 1000000000, step: 0.01, defaultValue: 1 },
      {
        name: "unit",
        label: "입력 단위",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "광년", value: 0 },
          { label: "파섹", value: 1 },
          { label: "천문단위(AU)", value: 2 },
          { label: "킬로미터", value: 3 }
        ]
      }
    ],
    guideTitle: "천문 거리 단위 변환 기준",
    guide: [
      "1파섹은 약 3.26156광년입니다.",
      "1광년은 빛이 율리우스년 1년 동안 이동한 거리로 약 9.4607조 km입니다.",
      "1AU는 지구와 태양 사이 평균 거리로 약 149,597,870.7km입니다."
    ],
    checkpoints: ["입력 단위를 먼저 확인합니다.", "큰 거리에서는 지수 표기 대신 반올림된 일반 숫자로 보여줍니다.", "우주론적 거리 계산의 팽창 효과는 반영하지 않습니다."],
    faqs: [
      { question: "파섹과 광년 중 어느 쪽이 더 큰가요?", answer: "1파섹은 약 3.26광년이므로 파섹이 더 큰 단위입니다." },
      { question: "은하 거리도 변환할 수 있나요?", answer: "단순 단위 변환은 가능하지만 우주론적 적색편이 거리는 별도 모델이 필요합니다." }
    ],
    calculate(values) {
      const distance = Math.max(values.distance, 0);
      const unit = Math.floor(values.unit ?? 0);
      const kmByUnit = [9460730472580.8, 30856775814913.672, 149597870.7, 1];
      const km = distance * (kmByUnit[unit] ?? kmByUnit[0]);
      const lightYears = km / kmByUnit[0];
      const parsecs = km / kmByUnit[1];
      const au = km / kmByUnit[2];
      return {
        headline: `${formatNumber(parsecs, 6)} pc`,
        subline: `${formatNumber(lightYears, 6)}광년 · ${formatNumber(au, 2)}AU`,
        rows: [
          { label: "광년", value: `${formatNumber(lightYears, 6)} ly`, tone: "strong" },
          { label: "파섹", value: `${formatNumber(parsecs, 6)} pc`, tone: "strong" },
          { label: "천문단위", value: `${formatNumber(au, 2)} AU` },
          { label: "킬로미터", value: `${formatNumber(km, 2)} km` }
        ],
        chart: [
          { name: "광년", value: lightYears },
          { name: "파섹", value: parsecs },
          { name: "AU/100k", value: au / 100000 }
        ]
      };
    }
  },
  {
    slug: "moon-phase-calculator",
    title: "달의 위상 계산기",
    description: "날짜를 입력해 삭망월 기준 달의 나이, 조명 비율, 가까운 달 위상을 계산합니다.",
    category: "수학",
    keywords: ["달의 위상 계산기", "월령 계산", "보름달", "초승달", "moon phase"],
    badge: "월령",
    audience: "오늘 달의 모양과 월령을 간단히 확인하려는 사용자",
    fields: [
      { name: "year", label: "연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "month", label: "월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 10 },
      { name: "day", label: "일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 12 }
    ],
    guideTitle: "달의 위상 계산 기준",
    guide: [
      "2000년 1월 6일 기준 신월과 평균 삭망월 29.530588853일을 사용해 월령을 계산합니다.",
      "조명 비율은 달-태양 위상각을 단순 코사인식으로 환산합니다.",
      "정밀 월출·월몰, 지형 관측, 실제 천문력의 신월·보름 시각은 반영하지 않는 간이 계산입니다."
    ],
    checkpoints: ["날짜는 UTC 기준 0시 근사로 계산합니다.", "월령 0일 부근은 신월, 14.8일 부근은 보름달입니다.", "정확한 관측 시각은 지역과 시간대에 따라 달라질 수 있습니다."],
    faqs: [
      { question: "보름달 날짜를 정확히 알려주나요?", answer: "가까운 위상을 보여주는 간이값입니다. 정확한 보름 시각은 천문력과 지역 시간을 확인해야 합니다." },
      { question: "월령은 무엇인가요?", answer: "신월 이후 지난 날짜 수입니다. 평균적으로 약 29.53일마다 다시 신월이 됩니다." }
    ],
    calculate(values) {
      const date = clampDate(values.year ?? 2026, values.month ?? 10, values.day ?? 12);
      const synodic = 29.530588853;
      const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
      const daysSince = (date.getTime() - knownNewMoon) / 86400000;
      const age = positiveMod(daysSince, synodic);
      const illumination = (1 - Math.cos((2 * Math.PI * age) / synodic)) / 2;
      const phaseLabels = [
        { limit: 1.84566, label: "신월" },
        { limit: 5.53699, label: "초승달" },
        { limit: 9.22831, label: "상현달" },
        { limit: 12.91963, label: "상현 후 차오르는 달" },
        { limit: 16.61096, label: "보름달" },
        { limit: 20.30228, label: "하현 전 기우는 달" },
        { limit: 23.99361, label: "하현달" },
        { limit: 27.68493, label: "그믐달" },
        { limit: synodic, label: "신월 전" }
      ];
      const phase = phaseLabels.find((item) => age < item.limit)?.label ?? "신월";
      const daysToFull = positiveMod(synodic / 2 - age, synodic);
      const daysToNew = positiveMod(synodic - age, synodic);
      return {
        headline: phase,
        subline: `월령 ${formatNumber(age, 2)}일 · 조명 ${formatPercent(illumination * 100, 1)}`,
        rows: [
          { label: "달의 위상", value: phase, tone: "strong" },
          { label: "월령", value: `${formatNumber(age, 2)}일`, tone: "strong" },
          { label: "조명 비율", value: formatPercent(illumination * 100, 1) },
          { label: "보름까지", value: `${formatNumber(daysToFull, 2)}일` },
          { label: "다음 신월까지", value: `${formatNumber(daysToNew, 2)}일` }
        ],
        chart: [
          { name: "월령", value: age },
          { name: "조명률", value: illumination * 100 },
          { name: "다음신월", value: daysToNew }
        ]
      };
    }
  },
  {
    slug: "albedo-calculator",
    title: "반사율 계산기",
    description: "입사 복사량과 반사 복사량을 입력해 알베도와 흡수 에너지 비율을 계산합니다.",
    category: "수학",
    keywords: ["반사율 계산기", "알베도 계산", "albedo", "행성 반사율"],
    badge: "알베도",
    audience: "행성 표면이나 물체의 빛 반사 비율을 계산하려는 사용자",
    fields: [
      { name: "incidentRadiation", label: "입사 복사량", type: "number", unit: "W/m²", min: 0.0001, max: 1000000, step: 0.1, defaultValue: 1361 },
      { name: "reflectedRadiation", label: "반사 복사량", type: "number", unit: "W/m²", min: 0, max: 1000000, step: 0.1, defaultValue: 408.3 }
    ],
    guideTitle: "반사율 계산 기준",
    guide: [
      "알베도는 반사 복사량을 입사 복사량으로 나눈 값입니다.",
      "0이면 모두 흡수, 1이면 모두 반사하는 이상적인 상태입니다.",
      "실제 행성 알베도는 파장, 구름, 표면 상태, 관측 각도에 따라 달라질 수 있습니다."
    ],
    checkpoints: ["입사량과 반사량은 같은 단위로 입력합니다.", "반사량이 입사량보다 크면 100%를 초과할 수 있어 입력값을 다시 확인해야 합니다.", "흡수 비율은 1 - 알베도로 계산합니다."],
    faqs: [
      { question: "지구 알베도는 어느 정도인가요?", answer: "대표적으로 약 0.3 전후로 설명되는 경우가 많습니다. 구름과 표면 상태에 따라 달라집니다." },
      { question: "알베도가 높으면 어떤 뜻인가요?", answer: "들어온 빛 중 더 많은 비율을 반사한다는 뜻입니다." }
    ],
    calculate(values) {
      const incident = Math.max(values.incidentRadiation, 0.0001);
      const reflected = Math.max(values.reflectedRadiation, 0);
      const albedo = reflected / incident;
      const absorbed = Math.max(1 - albedo, 0);
      return {
        headline: formatPercent(albedo * 100, 2),
        subline: `흡수 비율 ${formatPercent(absorbed * 100, 2)} · 반사/입사 ${formatNumber(reflected, 2)} / ${formatNumber(incident, 2)}`,
        rows: [
          { label: "알베도", value: formatNumber(albedo, 4), tone: "strong" },
          { label: "반사율", value: formatPercent(albedo * 100, 2), tone: "strong" },
          { label: "흡수 비율", value: formatPercent(absorbed * 100, 2) },
          { label: "입사 복사량", value: `${formatNumber(incident, 2)}W/m²` },
          { label: "반사 복사량", value: `${formatNumber(reflected, 2)}W/m²` }
        ],
        chart: [
          { name: "반사", value: albedo * 100 },
          { name: "흡수", value: absorbed * 100 }
        ]
      };
    }
  },
  {
    slug: "escape-velocity-calculator",
    title: "탈출 속도 계산기",
    description: "천체 질량과 반지름을 입력해 표면에서 벗어나기 위한 탈출 속도를 계산합니다.",
    category: "수학",
    keywords: ["탈출 속도 계산기", "escape velocity", "행성 중력", "천체 물리 계산"],
    badge: "중력",
    audience: "행성, 위성, 별의 탈출 속도를 비교하려는 사용자",
    fields: [
      { name: "massEarth", label: "천체 질량", type: "number", unit: "지구질량", min: 0.000001, max: 100000000, step: 0.01, defaultValue: 1 },
      { name: "radiusEarth", label: "천체 반지름", type: "number", unit: "지구반지름", min: 0.000001, max: 100000, step: 0.01, defaultValue: 1 }
    ],
    guideTitle: "탈출 속도 계산 기준",
    guide: [
      "탈출 속도는 v = √(2GM/R) 공식으로 계산합니다.",
      "입력은 지구 질량과 지구 반지름 단위이며 내부에서 SI 단위로 환산합니다.",
      "대기 저항, 자전, 고도, 추진 방식은 반영하지 않는 이상적인 표면 탈출 속도입니다."
    ],
    checkpoints: ["질량이 클수록 탈출 속도가 커집니다.", "반지름이 클수록 같은 질량에서 표면 중력이 약해져 탈출 속도가 작아질 수 있습니다.", "지구 기본값은 약 11.2km/s입니다."],
    faqs: [
      { question: "지구 탈출 속도와 비슷하게 나오나요?", answer: "기본값 1지구질량, 1지구반지름이면 약 11.2km/s가 나옵니다." },
      { question: "로켓이 실제로 이 속도를 바로 내야 하나요?", answer: "아닙니다. 실제 궤도 진입과 탈출은 추진 시간, 대기, 궤도역학을 함께 고려합니다." }
    ],
    calculate(values) {
      const mass = Math.max(values.massEarth, 0.000001);
      const radius = Math.max(values.radiusEarth, 0.000001);
      const earthMass = 5.9722e24;
      const earthRadius = 6371000;
      const g = 6.67430e-11;
      const velocity = Math.sqrt((2 * g * mass * earthMass) / (radius * earthRadius));
      const kmPerSecond = velocity / 1000;
      const surfaceGravity = 9.80665 * mass / (radius ** 2);
      return {
        headline: `${formatNumber(kmPerSecond, 2)}km/s`,
        subline: `${formatNumber(velocity, 0)}m/s · 표면중력 ${formatNumber(surfaceGravity, 2)}m/s²`,
        rows: [
          { label: "탈출 속도", value: `${formatNumber(kmPerSecond, 2)}km/s`, tone: "strong" },
          { label: "탈출 속도(m/s)", value: `${formatNumber(velocity, 0)}m/s`, tone: "strong" },
          { label: "표면 중력", value: `${formatNumber(surfaceGravity, 2)}m/s²` },
          { label: "질량", value: `${formatNumber(mass, 4)}지구질량` },
          { label: "반지름", value: `${formatNumber(radius, 4)}지구반지름` }
        ],
        chart: [
          { name: "탈출속도", value: kmPerSecond },
          { name: "표면중력", value: surfaceGravity }
        ]
      };
    }
  },
  {
    slug: "asteroid-close-approach-calculator",
    title: "소행성 근접 접근 계산기",
    description: "소행성의 지구 접근 거리, 상대 속도, 크기를 입력해 달 거리 환산과 간단한 위험 참고값을 계산합니다.",
    category: "수학",
    keywords: ["소행성 근접 접근", "NEO 계산기", "달 거리 변환", "소행성 위험도"],
    badge: "근접 접근",
    audience: "소행성 접근 거리를 달 거리와 지구 반지름 기준으로 비교하려는 사용자",
    fields: [
      { name: "distanceKm", label: "접근 거리", type: "number", unit: "km", min: 0, max: 1000000000, step: 1000, defaultValue: 384400 },
      { name: "relativeSpeedKms", label: "상대 속도", type: "number", unit: "km/s", min: 0, max: 1000, step: 0.1, defaultValue: 20 },
      { name: "diameterM", label: "추정 지름", type: "number", unit: "m", min: 0.1, max: 100000, step: 1, defaultValue: 50 }
    ],
    guideTitle: "소행성 접근 거리 계산 기준",
    guide: [
      "접근 거리를 평균 달 거리 384,400km와 지구 반지름 6,371km 단위로 환산합니다.",
      "상대 속도와 거리를 사용해 현재 거리에서 지나가는 데 걸리는 시간을 단순 계산합니다.",
      "궤도 불확실성, 충돌 확률, 중력 초점 효과는 반영하지 않는 거리 비교 도구입니다."
    ],
    checkpoints: ["1LD는 평균 달 거리 1배입니다.", "지름과 속도가 크고 거리가 가까울수록 주의 참고값이 커집니다.", "실제 위험 평가는 NASA/JPL 등 공식 NEO 자료를 확인해야 합니다."],
    faqs: [
      { question: "충돌 확률을 계산하나요?", answer: "아니요. 이 계산기는 접근 거리와 속도를 비교하는 도구이며 충돌 확률은 공식 궤도 자료가 필요합니다." },
      { question: "1LD는 무엇인가요?", answer: "평균 지구-달 거리 384,400km를 1 Lunar Distance로 봅니다." }
    ],
    calculate(values) {
      const distance = Math.max(values.distanceKm, 0);
      const speed = Math.max(values.relativeSpeedKms, 0);
      const diameter = Math.max(values.diameterM, 0.1);
      const lunarDistance = distance / 384400;
      const earthRadii = distance / 6371;
      const hoursToPass = speed > 0 ? distance / speed / 3600 : 0;
      const score = Math.min(100, (diameter / 140) * 35 + Math.max(0, 5 - lunarDistance) * 12 + (speed / 20) * 8);
      const label = lunarDistance < 1 ? "달 궤도 안쪽 접근" : lunarDistance < 5 ? "지구 근접 접근" : "비교적 먼 접근";
      return {
        headline: label,
        subline: `${formatNumber(lunarDistance, 3)}LD · ${formatNumber(earthRadii, 1)}지구반지름 · 참고 점수 ${formatNumber(score, 1)}`,
        rows: [
          { label: "달 거리 환산", value: `${formatNumber(lunarDistance, 3)}LD`, tone: "strong" },
          { label: "지구 반지름 환산", value: `${formatNumber(earthRadii, 1)}R⊕` },
          { label: "접근 거리", value: `${formatNumber(distance, 0)}km` },
          { label: "상대 속도", value: `${formatNumber(speed, 2)}km/s` },
          { label: "현재 거리 통과 시간", value: speed > 0 ? `${formatNumber(hoursToPass, 2)}시간` : "계산 불가" },
          { label: "근접 참고 점수", value: `${formatNumber(score, 1)} / 100`, tone: "strong" }
        ],
        chart: [
          { name: "LD", value: lunarDistance },
          { name: "지구반지름/10", value: earthRadii / 10 },
          { name: "참고점수", value: score }
        ]
      };
    }
  },
  {
    slug: "absolute-magnitude-calculator",
    title: "절대 등급 계산기",
    description: "겉보기 등급과 거리 파섹을 입력해 별의 절대 등급과 태양 대비 광도 참고값을 계산합니다.",
    category: "수학",
    keywords: ["절대 등급 계산기", "별 등급", "apparent magnitude", "absolute magnitude"],
    badge: "항성 등급",
    audience: "별의 밝기를 거리 보정해 비교하려는 사용자",
    fields: [
      { name: "apparentMagnitude", label: "겉보기 등급", type: "number", min: -30, max: 40, step: 0.01, defaultValue: 0 },
      { name: "distanceParsec", label: "거리", type: "number", unit: "pc", min: 0.0001, max: 1000000000, step: 0.01, defaultValue: 10 }
    ],
    guideTitle: "절대 등급 계산 기준",
    guide: [
      "절대 등급은 별을 10파섹 거리에 두었을 때의 겉보기 등급입니다.",
      "공식은 M = m - 5 log10(d/10)입니다.",
      "성간소광과 필터 차이는 반영하지 않습니다."
    ],
    checkpoints: ["거리는 파섹 단위로 입력합니다.", "등급 숫자가 작을수록 더 밝습니다.", "태양의 절대등급은 V밴드 기준 약 4.83으로 참고 계산합니다."],
    faqs: [
      { question: "절대 등급이 낮으면 무슨 뜻인가요?", answer: "절대 등급 숫자가 낮거나 음수일수록 본질적으로 더 밝은 천체입니다." },
      { question: "거리 단위가 광년이면 어떻게 하나요?", answer: "광년 파섹 변환기로 파섹을 먼저 구하거나, 1pc ≈ 3.26156광년으로 나누면 됩니다." }
    ],
    calculate(values) {
      const m = values.apparentMagnitude;
      const distance = Math.max(values.distanceParsec, 0.0001);
      const absolute = m - 5 * Math.log10(distance / 10);
      const solarLuminosity = 10 ** ((4.83 - absolute) / 2.5);
      return {
        headline: `${formatNumber(absolute, 2)}등급`,
        subline: `태양 대비 광도 참고값 ${formatNumber(solarLuminosity, 2)}배`,
        rows: [
          { label: "절대 등급", value: `${formatNumber(absolute, 2)}등급`, tone: "strong" },
          { label: "겉보기 등급", value: `${formatNumber(m, 2)}등급` },
          { label: "거리", value: `${formatNumber(distance, 2)}pc` },
          { label: "태양 대비 광도", value: `${formatNumber(solarLuminosity, 2)}배`, tone: "strong" },
          { label: "거리 계수", value: `${formatNumber(5 * Math.log10(distance / 10), 2)}` }
        ],
        chart: [
          { name: "절대등급", value: Math.abs(absolute) },
          { name: "태양대비", value: Math.min(solarLuminosity, 1000) }
        ]
      };
    }
  },
  {
    slug: "apparent-magnitude-calculator",
    title: "겉보기 등급 계산기",
    description: "절대 등급과 거리 파섹을 입력해 관측자에게 보이는 겉보기 등급을 계산합니다.",
    category: "수학",
    keywords: ["겉보기 등급 계산기", "별 밝기 계산", "거리 계수", "apparent magnitude"],
    badge: "관측 밝기",
    audience: "거리 변화에 따른 별의 관측 밝기를 계산하려는 사용자",
    fields: [
      { name: "absoluteMagnitude", label: "절대 등급", type: "number", min: -30, max: 40, step: 0.01, defaultValue: 4.83 },
      { name: "distanceParsec", label: "거리", type: "number", unit: "pc", min: 0.0001, max: 1000000000, step: 0.01, defaultValue: 10 }
    ],
    guideTitle: "겉보기 등급 계산 기준",
    guide: [
      "겉보기 등급은 관측자에게 보이는 밝기를 등급으로 나타낸 값입니다.",
      "공식은 m = M + 5 log10(d/10)입니다.",
      "성간소광, 대기 감쇠, 관측 필터 차이는 반영하지 않습니다."
    ],
    checkpoints: ["거리는 파섹 단위로 입력합니다.", "등급은 작을수록 밝습니다.", "거리 10pc에서는 겉보기 등급과 절대 등급이 같습니다."],
    faqs: [
      { question: "거리가 멀어지면 등급은 어떻게 되나요?", answer: "등급 숫자가 커져 더 어둡게 보입니다." },
      { question: "태양을 10pc에 두면 어떻게 되나요?", answer: "태양 절대등급 약 4.83을 입력하고 거리 10pc를 넣으면 겉보기 등급도 약 4.83입니다." }
    ],
    calculate(values) {
      const absolute = values.absoluteMagnitude;
      const distance = Math.max(values.distanceParsec, 0.0001);
      const apparent = absolute + 5 * Math.log10(distance / 10);
      const brightnessVsVega = 10 ** (-0.4 * apparent);
      return {
        headline: `${formatNumber(apparent, 2)}등급`,
        subline: `거리 계수 ${formatNumber(5 * Math.log10(distance / 10), 2)} · 10pc 기준 대비 밝기 변화`,
        rows: [
          { label: "겉보기 등급", value: `${formatNumber(apparent, 2)}등급`, tone: "strong" },
          { label: "절대 등급", value: `${formatNumber(absolute, 2)}등급` },
          { label: "거리", value: `${formatNumber(distance, 2)}pc` },
          { label: "거리 계수", value: `${formatNumber(5 * Math.log10(distance / 10), 2)}` },
          { label: "0등급 대비 밝기", value: `${formatNumber(brightnessVsVega, 6)}배` }
        ],
        chart: [
          { name: "겉보기등급", value: Math.abs(apparent) },
          { name: "거리계수", value: Math.abs(5 * Math.log10(distance / 10)) },
          { name: "밝기×1000", value: brightnessVsVega * 1000 }
        ]
      };
    }
  }
];

export const calculators: CalculatorConfig[] = [
  ...sajuCalculators,
  ...astronomyCalculators,
  {
    slug: "alcohol-metabolism-time-calculator",
    title: "알코올 분해 시간 계산기",
    description: "현재 혈중알코올농도(BAC)를 입력해 0.00%에 가까워질 때까지 필요한 예상 분해 시간을 계산합니다.",
    category: "생활",
    keywords: ["알코올 분해 시간", "술 깨는 시간 계산기", "혈중알코올농도", "BAC 계산기", "음주 후 시간"],
    badge: "건강·안전",
    audience: "음주 후 알코올이 분해되는 데 필요한 평균 시간을 참고하려는 사용자",
    fields: [
      { name: "currentBac", label: "현재 혈중알코올농도(BAC)", type: "number", unit: "%", min: 0, max: 0.5, step: 0.001, defaultValue: 0.08, help: "측정기 또는 공식 검사 결과가 있다면 그 값을 입력하세요. 모르는 값을 음주량만으로 정확히 추정하는 계산기가 아닙니다." }
    ],
    actionLabel: "분해 시간 계산하기",
    guideTitle: "알코올 분해 시간 계산 기준",
    guide: [
      "입력한 현재 BAC를 평균 분해율 시간당 0.015%포인트로 나누어 0.00%에 가까워질 때까지의 예상 시간을 계산합니다.",
      "예를 들어 BAC가 0.08%라면 0.08 ÷ 0.015 = 약 5.33시간, 즉 약 5시간 20분으로 계산됩니다.",
      "개인별 분해 속도는 간 기능, 체격, 성별, 음식, 약물과 건강 상태에 따라 달라질 수 있어 실제 시간과 차이가 납니다."
    ],
    checkpoints: [
      "이 계산기는 측정된 BAC를 입력할 때 가장 의미가 있는 평균 추정 도구입니다.",
      "커피, 물, 음식, 샤워가 혈중알코올농도를 빠르게 낮추지는 않으며 시간만이 알코올을 분해합니다.",
      "운전이나 기계 조작 가능 여부를 판단하는 근거로 사용하지 말고, 조금이라도 의심되면 운전하지 마세요."
    ],
    faqs: [
      { question: "BAC를 모르면 음주량만으로 계산할 수 있나요?", answer: "음주량만으로 개인의 BAC를 정확히 알기는 어렵습니다. 체중, 성별, 음식, 음주 속도와 시간에 따라 결과가 크게 달라지므로 측정값 없이 계산한 시간은 신뢰하기 어렵습니다." },
      { question: "커피나 물을 마시면 더 빨리 분해되나요?", answer: "아니요. 커피나 물은 느낌이나 탈수 상태에 영향을 줄 수 있지만 혈중알코올농도를 빠르게 낮추지는 않습니다. 알코올 분해에는 시간이 필요합니다." },
      { question: "계산된 시간이 지나면 운전해도 되나요?", answer: "아니요. 평균값 기반 추정치일 뿐 개인별 실제 BAC를 보장하지 않습니다. 운전 여부 판단에 사용하지 말고 대중교통·대리운전 등 안전한 방법을 이용하세요." }
    ],
    calculate(values) {
      const currentBac = Math.min(Math.max(values.currentBac, 0), 0.5);
      const averageRate = 0.015;
      const estimatedHours = currentBac / averageRate;
      const totalMinutes = Math.max(0, Math.round(estimatedHours * 60));
      const hours = Math.floor(totalMinutes / 60);
      const minutes = totalMinutes % 60;
      const slowHours = currentBac / 0.012;
      const fastHours = currentBac / 0.02;
      const caution = currentBac >= 0.3 ? "높은 BAC 입력값입니다. 즉시 안전한 장소에서 도움을 요청하세요." : currentBac >= 0.08 ? "판단력과 반응 속도가 저하될 수 있는 수준으로 볼 수 있습니다." : "개인차가 있으므로 수치만으로 안전 여부를 판단하지 마세요.";
      return {
        headline: `${hours}시간 ${minutes}분`,
        subline: `현재 BAC ${formatNumber(currentBac, 3)}% · 평균 분해율 시간당 0.015%포인트`,
        rows: [
          { label: "현재 BAC", value: `${formatNumber(currentBac, 3)}%`, tone: "strong" },
          { label: "평균 예상 시간", value: `${formatNumber(estimatedHours, 2)}시간`, tone: "strong" },
          { label: "시간·분 환산", value: `${hours}시간 ${minutes}분` },
          { label: "개인차 반영 참고 범위", value: `${formatNumber(fastHours, 2)}~${formatNumber(slowHours, 2)}시간` },
          { label: "주의", value: caution }
        ],
        chart: [
          { name: "입력 BAC×1000", value: currentBac * 1000 },
          { name: "평균 분해시간", value: estimatedHours },
          { name: "느린 경우", value: slowHours }
        ]
      };
    }
  },
  {
    slug: "graphing-calculator",
    title: "그래핑 계산기",
    description: "여러 개의 x 함수식을 직접 입력하고 좌표축 범위, 각도 단위, 값 추적을 조정해 그래프를 확인합니다.",
    category: "수학",
    keywords: ["그래핑 계산기", "함수 그래프", "그래프 계산기", "수식 그래프", "좌표 그래프"],
    badge: "수식 그래프",
    audience: "수학 학습자, 그래프 시각화 사용자",
    fields: [],
    guideTitle: "그래핑 계산기 사용 기준",
    guide: [
      "수식 입력칸에 x를 변수로 쓰는 함수식을 입력하면 같은 좌표평면에 여러 그래프를 함께 그립니다.",
      "x, y 범위를 직접 조정하고 값 추적 x를 움직여 각 함수의 y 값을 비교할 수 있습니다."
    ],
    checkpoints: [
      "예: x^2, sin(x), 0.5x+1처럼 입력할 수 있습니다.",
      "Rad/Deg 버튼으로 삼각함수 각도 단위를 바꿀 수 있습니다.",
      "정의역 밖의 값이나 계산 불가 구간은 그래프 선이 끊겨 보입니다."
    ],
    faqs: [
      { question: "임의의 수식을 직접 입력할 수 있나요?", answer: "네. x를 변수로 쓰고 사칙연산, 거듭제곱, 삼각함수, 로그, 제곱근 함수를 조합할 수 있습니다." },
      { question: "여러 그래프를 동시에 비교할 수 있나요?", answer: "네. 수식 추가 버튼이나 예시 버튼으로 여러 함수를 같은 좌표평면에 표시할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "수식 그래프",
        subline: "전용 그래프 패널에서 함수식을 입력하세요.",
        rows: [
          { label: "지원", value: "여러 수식, 좌표 범위 조정, 각도 단위, 값 추적", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "scientific-calculator",
    title: "공학용 계산기",
    description: "수식을 직접 입력하거나 버튼으로 조합해 삼각함수, 로그, 제곱근, 거듭제곱, 팩토리얼, 메모리 계산을 처리합니다.",
    category: "수학",
    keywords: ["공학용 계산기", "과학 계산기", "수식 계산기", "삼각함수", "로그", "제곱근"],
    badge: "수식 입력",
    audience: "공학 계산, 수학 과제, 과학 계산 사용자",
    fields: [],
    guideTitle: "공학용 계산기 사용 기준",
    guide: [
      "숫자와 연산자 버튼을 누르거나 키보드로 수식을 직접 입력한 뒤 Enter 또는 = 버튼으로 계산합니다.",
      "삼각함수, 역삼각함수, 로그, 제곱근, 세제곱근, 거듭제곱, 계승, 괄호, Ans, 메모리 값을 함께 사용할 수 있습니다."
    ],
    checkpoints: [
      "삼각함수 계산 전 Deg/Rad 단위를 확인하세요.",
      "예: sin(30)+sqrt(16)*2, log(1000), 2^8처럼 입력할 수 있습니다.",
      "계산 기록과 메모리 값은 이 브라우저에 저장됩니다."
    ],
    faqs: [
      { question: "수식을 통째로 입력할 수 있나요?", answer: "네. 괄호, 함수, 거듭제곱, 계승이 포함된 식을 한 번에 계산할 수 있습니다." },
      { question: "도와 라디안을 모두 지원하나요?", answer: "네. 계산기 상단의 Deg/Rad 버튼으로 삼각함수 각도 단위를 전환할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "수식 입력 계산기",
        subline: "전용 계산기 패널에서 수식을 입력하세요.",
        rows: [
          { label: "지원", value: "삼각함수, 역삼각함수, 로그, 제곱근, 거듭제곱, 계승, 메모리, 기록", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "four-function-calculator",
    title: "사칙 연산 계산기",
    description: "숫자 버튼과 연산자 버튼으로 덧셈, 뺄셈, 곱셈, 나눗셈, 퍼센트, 부호 전환을 처리하는 기본 계산기입니다.",
    category: "수학",
    keywords: ["사칙 연산 계산기", "기본 계산기", "간단 계산", "온라인 계산기", "퍼센트 계산"],
    badge: "버튼 계산",
    audience: "간단 계산, 학습용 기본 연산 사용자",
    fields: [],
    guideTitle: "사칙 연산 계산 기준",
    guide: [
      "숫자와 +, -, ×, ÷ 버튼을 눌러 계산식을 만들고 = 버튼 또는 Enter로 결과를 확인합니다.",
      "소수점, 부호 전환, 퍼센트 변환, 한 글자 지우기, 전체 지우기와 최근 계산 기록을 지원합니다."
    ],
    checkpoints: [
      "키보드 숫자와 +, -, *, /, Enter, Backspace도 사용할 수 있습니다.",
      "% 버튼은 마지막 숫자를 100으로 나눈 값으로 바꿉니다.",
      "0으로 나누면 계산 불가로 표시됩니다."
    ],
    faqs: [
      { question: "버튼으로 바로 계산할 수 있나요?", answer: "네. 숫자와 연산자 버튼을 눌러 식을 만들고 = 버튼으로 결과를 확인할 수 있습니다." },
      { question: "계산 기록이 저장되나요?", answer: "네. 최근 10건의 계산식과 결과가 이 브라우저에 저장됩니다." }
    ],
    calculate() {
      return {
        headline: "버튼식 기본 계산기",
        subline: "전용 계산기 패널에서 숫자와 연산자를 입력하세요.",
        rows: [
          { label: "지원", value: "덧셈, 뺄셈, 곱셈, 나눗셈, 소수점, 퍼센트, 부호 전환, 기록", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "math-notes",
    title: "노트",
    description: "텍스트, 수식, 슬라이더, 그래프, 표, 이미지, 폴더, 실행 버튼을 한 페이지에 쌓아 활동지를 만드는 수학 노트입니다.",
    category: "수학",
    keywords: ["수학 노트", "풀이 노트", "수식 노트", "그래프 노트", "수학 활동지", "Desmos 노트"],
    badge: "인터랙티브 노트",
    audience: "수식, 변수, 그래프, 활동지를 한 화면에 정리하는 학습자와 교사",
    fields: [],
    guideTitle: "수학 노트 사용 기준",
    guide: [
      "텍스트 줄에는 풀이 과정과 조건을 적고 변수 토큰을 넣어 계산값을 문장 안에 표시할 수 있습니다.",
      "수식 줄에는 일반 수식이나 a=5 같은 변수 지정을 입력하고, 그래프 줄에는 여러 식을 줄 단위로 입력해 같은 좌표평면에서 확인합니다.",
      "슬라이더, 좌표표, 이미지, 목차, 폴더, 버튼, 미리보기 모드를 이용해 문서형 수학 활동지를 구성할 수 있습니다.",
      "노트는 브라우저에 자동 저장되며 JSON 파일로 내보내거나 다시 불러올 수 있습니다."
    ],
    checkpoints: [
      "수식 줄에서 만든 변수와 슬라이더 변수는 텍스트 토큰, 수식, 그래프에서 다시 사용할 수 있습니다.",
      "그래프 범위는 x, y 최소·최대값으로 조정할 수 있고 y=식과 x=상수선을 함께 표시할 수 있습니다.",
      "줄 이동, 복제, 폴더 접기, 되돌리기, 다시 실행, 예제 노트, 파일 저장·불러오기를 지원합니다."
    ],
    faqs: [
      { question: "텍스트와 수식을 함께 적을 수 있나요?", answer: "네. 줄마다 텍스트, 계산, 그래프 유형을 바꿔 풀이 흐름을 정리할 수 있습니다." },
      { question: "변수 값을 저장해 다음 줄에서 쓸 수 있나요?", answer: "네. 예를 들어 a=5를 먼저 입력하면 아래 계산 줄에서 a^2처럼 사용할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "수학 노트",
        subline: "전용 노트 패널에서 텍스트, 수식, 슬라이더, 그래프, 표, 이미지, 폴더, 버튼을 추가하세요.",
        rows: [
          { label: "지원", value: "텍스트 토큰, 수식, 변수 지정, 슬라이더, 그래프, x=상수선, 좌표표, 이미지, 목차, 폴더, 버튼, undo/redo, 파일 저장", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "matrix-calculator",
    title: "행렬 계산기",
    description: "A, B, C 행렬을 직접 만들고 행렬식, 역행렬, 전치, RREF, 덧셈, 뺄셈, 곱셈, 스칼라 연산을 식으로 계산합니다.",
    category: "수학",
    keywords: ["행렬 계산기", "행렬 연산", "행렬식", "역행렬", "RREF", "전치행렬"],
    badge: "행렬 작업판",
    audience: "선형대수, 행렬 연산 사용자",
    fields: [],
    guideTitle: "행렬 계산기 사용 기준",
    guide: [
      "A, B, C 세 행렬의 크기를 1x1부터 5x5까지 바꾸고 각 원소를 직접 입력할 수 있습니다.",
      "식 입력칸에서 A+B, A*B, 2*A-B, det(A), inv(A), transpose(B), rref(C)처럼 계산합니다.",
      "결과가 행렬이면 다시 A, B, C 중 하나에 저장해 다음 계산에 이어 사용할 수 있습니다."
    ],
    checkpoints: [
      "덧셈과 뺄셈은 같은 크기의 행렬끼리만 가능합니다.",
      "행렬 곱셈은 왼쪽 열 개수와 오른쪽 행 개수가 같아야 합니다.",
      "det와 inv는 정사각행렬에서만 의미가 있습니다."
    ],
    faqs: [
      { question: "3x3 이상도 계산할 수 있나요?", answer: "네. A, B, C 행렬을 1x1부터 5x5까지 조정해 계산할 수 있습니다." },
      { question: "계산 결과를 다시 행렬로 사용할 수 있나요?", answer: "네. 결과가 행렬이면 A, B, C 중 하나에 저장해 다음 식에서 다시 사용할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "행렬 작업판",
        subline: "전용 행렬 패널에서 행렬을 만들고 식으로 계산하세요.",
        rows: [
          { label: "지원", value: "A/B/C 행렬 편집, 크기 변경, det, inv, transpose, rref, +, -, *, 스칼라 연산, 결과 저장", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "derivative-calculator",
    title: "도함수 계산기",
    description: "함수 f(x)와 x 값을 입력해 해당 지점의 수치 미분값과 접선 기울기를 계산합니다.",
    category: "수학",
    keywords: ["도함수 계산기", "미분 계산기", "접선 기울기", "수치 미분", "함수 미분"],
    badge: "미분·접선",
    audience: "미적분 학습자, 함수 변화율을 확인하는 사용자",
    fields: [],
    guideTitle: "도함수 계산 기준",
    guide: [
      "입력한 함수 f(x)를 중심차분 방식으로 계산해 x 지점의 기울기를 추정합니다.",
      "수식에는 x, pi, e, sin, cos, tan, log, ln, sqrt, abs 같은 기본 함수와 상수를 사용할 수 있습니다.",
      "심볼릭 전개식이 아니라 수치 미분값이므로 불연속점이나 뾰족점에서는 결과가 불안정할 수 있습니다."
    ],
    checkpoints: [
      "x^2, sin(x), log(x), sqrt(x)처럼 x를 포함한 식을 입력하세요.",
      "분모가 0이 되는 지점이나 정의역 밖에서는 계산이 실패할 수 있습니다.",
      "접선식은 계산 지점 근처에서만 근사적으로 의미가 있습니다."
    ],
    faqs: [
      { question: "단계별 풀이도 나오나요?", answer: "현재는 수치 미분값과 접선식을 빠르게 확인하는 계산기입니다." },
      { question: "삼각함수 각도는 어떤 단위인가요?", answer: "기본은 라디안이며 화면에서 도/라디안을 바꿀 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "함수 입력",
        subline: "전용 미분 패널에서 f(x), x 값, 각도 단위를 설정하세요.",
        rows: [{ label: "지원", value: "수치 미분, 접선 기울기, 접선식, 좌우 기울기 비교", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "integral-calculator",
    title: "정적분 계산기",
    description: "함수 f(x)와 구간 [a, b]를 입력해 Simpson 방식으로 정적분 면적을 근사 계산합니다.",
    category: "수학",
    keywords: ["정적분 계산기", "적분 계산기", "면적 계산", "수치 적분", "Simpson 적분"],
    badge: "정적분·면적",
    audience: "미적분 학습자, 함수 아래 면적을 빠르게 추정하는 사용자",
    fields: [],
    guideTitle: "정적분 계산 기준",
    guide: [
      "입력한 함수 f(x)를 구간 [a, b]에서 Simpson 규칙으로 근사 적분합니다.",
      "양의 면적과 음의 면적을 부호 포함 순면적으로 계산하며, 절대면적도 함께 보여줍니다.",
      "불연속점, 급격한 진동, 정의역 오류가 있는 구간에서는 실제 적분값과 차이가 커질 수 있습니다."
    ],
    checkpoints: [
      "구간 안에서 함수가 정의되는지 먼저 확인하세요.",
      "샘플 수가 많을수록 보통 정확도가 좋아지지만 계산이 조금 무거워질 수 있습니다.",
      "면적을 양수로만 보고 싶다면 절대면적 값을 함께 확인하세요."
    ],
    faqs: [
      { question: "부정적분 공식도 보여주나요?", answer: "아니요. 현재는 지정 구간의 수치 정적분 값을 계산합니다." },
      { question: "sin(x)는 라디안 기준인가요?", answer: "기본은 라디안이며 화면에서 도/라디안을 전환할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "구간 입력",
        subline: "전용 적분 패널에서 f(x), 시작값, 끝값, 샘플 수를 설정하세요.",
        rows: [{ label: "지원", value: "정적분, 절대면적, 평균값, Simpson 근사", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "quadratic-formula",
    title: "2차 방정식 계산기",
    description: "ax²+bx+c=0의 계수 a, b, c를 입력해 판별식, 실근 또는 복소근, 꼭짓점과 축을 계산합니다.",
    category: "수학",
    keywords: ["2차 방정식 계산기", "근의 공식", "판별식 계산기", "이차함수 꼭짓점", "quadratic formula"],
    badge: "근의 공식",
    audience: "대수, 방정식, 이차함수 학습자",
    fields: [
      { name: "a", label: "a 계수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: 1 },
      { name: "b", label: "b 계수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: -3 },
      { name: "c", label: "c 계수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: 2 }
    ],
    guideTitle: "2차 방정식 계산 기준",
    guide: [
      "판별식 D=b²-4ac를 계산하고 D의 부호에 따라 서로 다른 두 실근, 중근, 복소근을 구분합니다.",
      "a가 0이면 2차 방정식이 아니므로 bx+c=0의 1차 방정식으로 안내합니다.",
      "꼭짓점은 x=-b/2a, y=f(x) 기준으로 계산합니다."
    ],
    checkpoints: [
      "근의 공식은 a가 0이 아닌 ax²+bx+c=0 형태에서 사용합니다.",
      "D가 0보다 작으면 실수 범위에서 그래프가 x축과 만나지 않습니다.",
      "계수가 소수이면 표시값은 반올림되어 보일 수 있습니다."
    ],
    faqs: [
      { question: "복소근도 계산되나요?", answer: "네. 판별식이 음수일 때 실수부와 허수부 형태로 표시합니다." },
      { question: "이차함수 꼭짓점도 볼 수 있나요?", answer: "네. 축 x=-b/2a와 꼭짓점 좌표를 함께 보여줍니다." }
    ],
    calculate(values) {
      const a = values.a;
      const b = values.b;
      const c = values.c;
      if (Math.abs(a) < 1e-12) {
        if (Math.abs(b) < 1e-12) {
          const message = Math.abs(c) < 1e-12 ? "모든 x가 해" : "해 없음";
          return {
            headline: message,
            subline: "a와 b가 0이라 2차 방정식 또는 1차 방정식이 아닙니다.",
            rows: [
              { label: "방정식", value: `${formatNumber(c, 4)} = 0` },
              { label: "판정", value: message, tone: "strong" }
            ],
            chart: []
          };
        }
        const root = -c / b;
        return {
          headline: `x = ${formatNumber(root, 6)}`,
          subline: "a=0이라 1차 방정식 bx+c=0으로 계산했습니다.",
          rows: [
            { label: "1차 해", value: `x = ${formatNumber(root, 6)}`, tone: "strong" },
            { label: "계수 b", value: formatNumber(b, 4) },
            { label: "계수 c", value: formatNumber(c, 4) }
          ],
          chart: [
            { name: "b", value: Math.abs(b) },
            { name: "c", value: Math.abs(c) }
          ]
        };
      }

      const discriminant = b * b - 4 * a * c;
      const axis = -b / (2 * a);
      const vertexY = a * axis * axis + b * axis + c;
      let roots = "";
      if (discriminant > 0) {
        const sqrtD = Math.sqrt(discriminant);
        roots = `x₁=${formatNumber((-b + sqrtD) / (2 * a), 6)}, x₂=${formatNumber((-b - sqrtD) / (2 * a), 6)}`;
      } else if (Math.abs(discriminant) < 1e-12) {
        roots = `x=${formatNumber(axis, 6)} (중근)`;
      } else {
        const real = -b / (2 * a);
        const imag = Math.sqrt(Math.abs(discriminant)) / Math.abs(2 * a);
        roots = `x=${formatNumber(real, 6)} ± ${formatNumber(imag, 6)}i`;
      }

      return {
        headline: roots,
        subline: `판별식 D=${formatNumber(discriminant, 4)} · 꼭짓점 (${formatNumber(axis, 4)}, ${formatNumber(vertexY, 4)})`,
        rows: [
          { label: "판별식", value: formatNumber(discriminant, 6), tone: "strong" },
          { label: "근", value: roots, tone: "strong" },
          { label: "대칭축", value: `x=${formatNumber(axis, 6)}` },
          { label: "꼭짓점", value: `(${formatNumber(axis, 6)}, ${formatNumber(vertexY, 6)})` },
          { label: "그래프 방향", value: a > 0 ? "위로 열린 포물선" : "아래로 열린 포물선" }
        ],
        chart: [
          { name: "a", value: Math.abs(a) },
          { name: "b", value: Math.abs(b) },
          { name: "c", value: Math.abs(c) },
          { name: "D", value: Math.abs(discriminant) }
        ]
      };
    }
  },
  {
    slug: "factoring-calculator",
    title: "인수분해 계산기",
    description: "2차식 ax²+bx+c의 근과 판별식을 이용해 실수 범위 인수분해 형태를 계산합니다.",
    category: "수학",
    keywords: ["인수분해 계산기", "2차식 인수분해", "다항식 인수분해", "근과 계수", "이차식 분해"],
    badge: "대수 인수분해",
    audience: "대수식 전개와 인수분해를 학습하는 사용자",
    fields: [
      { name: "a", label: "a 계수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: 1 },
      { name: "b", label: "b 계수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: -5 },
      { name: "c", label: "c 계수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: 6 }
    ],
    guideTitle: "인수분해 계산 기준",
    guide: [
      "2차식 ax²+bx+c를 기준으로 판별식과 근을 계산해 a(x-r₁)(x-r₂) 형태로 표시합니다.",
      "판별식이 음수이면 실수 범위에서는 1차식 곱으로 인수분해되지 않는다고 안내합니다.",
      "계수가 소수이거나 근이 무리수이면 결과는 소수 근사값으로 표시됩니다."
    ],
    checkpoints: [
      "정확한 정수 인수분해가 필요한 경우 계수 a, b, c를 정수로 입력하세요.",
      "a가 0이면 2차식이 아니므로 bx+c 형태의 1차식으로 안내합니다.",
      "실수 범위 인수분해와 복소수 범위 인수분해는 결과가 다릅니다."
    ],
    faqs: [
      { question: "x²-5x+6도 계산되나요?", answer: "네. a=1, b=-5, c=6을 입력하면 (x-2)(x-3) 형태로 볼 수 있습니다." },
      { question: "무리수 근도 표시되나요?", answer: "네. 소수 근사값으로 a(x-r₁)(x-r₂) 형태를 보여줍니다." }
    ],
    calculate(values) {
      const a = values.a;
      const b = values.b;
      const c = values.c;
      if (Math.abs(a) < 1e-12) {
        if (Math.abs(b) < 1e-12) {
          return {
            headline: formatNumber(c, 6),
            subline: "상수식입니다. 인수분해할 x 항이 없습니다.",
            rows: [
              { label: "식", value: `${formatNumber(c, 6)}` },
              { label: "판정", value: "상수식", tone: "strong" }
            ],
            chart: []
          };
        }
        const root = -c / b;
        return {
          headline: `${formatNumber(b, 6)}(x ${root >= 0 ? "-" : "+"} ${formatNumber(Math.abs(root), 6)})`,
          subline: "a=0이라 1차식 기준으로 정리했습니다.",
          rows: [
            { label: "인수 형태", value: `${formatNumber(b, 6)}(x ${root >= 0 ? "-" : "+"} ${formatNumber(Math.abs(root), 6)})`, tone: "strong" },
            { label: "근", value: `x=${formatNumber(root, 6)}` }
          ],
          chart: [
            { name: "b", value: Math.abs(b) },
            { name: "c", value: Math.abs(c) }
          ]
        };
      }

      const discriminant = b * b - 4 * a * c;
      if (discriminant < 0) {
        return {
          headline: "실수 인수분해 불가",
          subline: `판별식 D=${formatNumber(discriminant, 6)} < 0`,
          rows: [
            { label: "판별식", value: formatNumber(discriminant, 6), tone: "strong" },
            { label: "실수 범위", value: "1차식 곱으로 분해되지 않음", tone: "strong" },
            { label: "복소근", value: "2차 방정식 계산기에서 확인하세요." }
          ],
          chart: [
            { name: "a", value: Math.abs(a) },
            { name: "b", value: Math.abs(b) },
            { name: "c", value: Math.abs(c) }
          ]
        };
      }

      const sqrtD = Math.sqrt(discriminant);
      const root1 = (-b + sqrtD) / (2 * a);
      const root2 = (-b - sqrtD) / (2 * a);
      const factor = `${formatNumber(a, 6)}(x ${root1 >= 0 ? "-" : "+"} ${formatNumber(Math.abs(root1), 6)})(x ${root2 >= 0 ? "-" : "+"} ${formatNumber(Math.abs(root2), 6)})`;
      return {
        headline: factor,
        subline: `근 x=${formatNumber(root1, 6)}, ${formatNumber(root2, 6)}`,
        rows: [
          { label: "인수분해", value: factor, tone: "strong" },
          { label: "판별식", value: formatNumber(discriminant, 6) },
          { label: "첫 번째 근", value: formatNumber(root1, 6) },
          { label: "두 번째 근", value: formatNumber(root2, 6) }
        ],
        chart: [
          { name: "a", value: Math.abs(a) },
          { name: "D", value: discriminant },
          { name: "r1", value: Math.abs(root1) },
          { name: "r2", value: Math.abs(root2) }
        ]
      };
    }
  },
  {
    slug: "logarithm-calculator",
    title: "로그 계산기",
    description: "진수와 밑을 입력해 logₐ(x), 자연로그, 상용로그, 지수식 검산 값을 계산합니다.",
    category: "수학",
    keywords: ["로그 계산기", "log 계산기", "자연로그", "상용로그", "로그 밑 변환"],
    badge: "로그·지수",
    audience: "로그 값과 밑 변환 공식을 확인하는 학습자",
    fields: [
      { name: "value", label: "진수 x", type: "number", min: 0.000001, max: 1000000000, step: 0.1, defaultValue: 100 },
      { name: "base", label: "밑 a", type: "number", min: 0.000001, max: 1000000, step: 0.1, defaultValue: 10 }
    ],
    guideTitle: "로그 계산 기준",
    guide: [
      "logₐ(x)는 ln(x)/ln(a) 밑 변환 공식으로 계산합니다.",
      "진수 x는 0보다 커야 하며, 밑 a는 0보다 크고 1이 아니어야 합니다.",
      "자연로그 ln(x), 상용로그 log₁₀(x), 지수식 aʸ 검산값을 함께 표시합니다."
    ],
    checkpoints: [
      "밑이 1에 가까우면 값이 매우 커지거나 불안정할 수 있습니다.",
      "로그는 곱셈을 덧셈으로 바꾸는 지수의 역연산입니다.",
      "공학용 계산기의 log는 보통 상용로그, ln은 자연로그입니다."
    ],
    faqs: [
      { question: "ln과 log는 무엇이 다른가요?", answer: "ln은 밑이 e인 자연로그이고, log는 문맥에 따라 보통 밑 10인 상용로그를 뜻합니다." },
      { question: "밑이 2인 로그도 계산되나요?", answer: "네. 밑 a에 2를 입력하면 log₂(x)를 계산합니다." }
    ],
    calculate(values) {
      const x = values.value;
      const base = values.base;
      if (x <= 0 || base <= 0 || Math.abs(base - 1) < 1e-12) {
        return {
          headline: "계산 불가",
          subline: "진수는 0보다 크고, 밑은 0보다 크며 1이 아니어야 합니다.",
          rows: [
            { label: "진수 조건", value: "x > 0" },
            { label: "밑 조건", value: "a > 0, a ≠ 1" }
          ],
          chart: []
        };
      }
      const result = Math.log(x) / Math.log(base);
      const natural = Math.log(x);
      const common = Math.log10(x);
      const check = Math.pow(base, result);
      return {
        headline: formatNumber(result, 8),
        subline: `log_${formatNumber(base, 4)}(${formatNumber(x, 4)}) = ${formatNumber(result, 8)}`,
        rows: [
          { label: "로그값", value: formatNumber(result, 8), tone: "strong" },
          { label: "자연로그 ln(x)", value: formatNumber(natural, 8) },
          { label: "상용로그 log10(x)", value: formatNumber(common, 8) },
          { label: "밑 변환식", value: `ln(${formatNumber(x, 4)}) / ln(${formatNumber(base, 4)})` },
          { label: "검산 a^y", value: formatNumber(check, 8) }
        ],
        chart: [
          { name: "log_a(x)", value: Math.abs(result) },
          { name: "ln(x)", value: Math.abs(natural) },
          { name: "log10(x)", value: Math.abs(common) }
        ]
      };
    }
  },
  {
    slug: "power-calculator",
    title: "거듭제곱 계산기",
    description: "밑수와 지수를 입력해 거듭제곱, 음의 지수, 제곱근과 계산 과정을 확인합니다.",
    category: "수학",
    keywords: ["거듭제곱 계산기", "제곱 계산기", "지수 계산기", "밑수 지수", "power calculator"],
    badge: "밑수 × 지수",
    audience: "거듭제곱과 지수 계산을 빠르게 확인하려는 학습자와 일반 사용자",
    fields: [
      { name: "base", label: "밑수", type: "number", min: -1000000, max: 1000000, step: 0.01, defaultValue: 2 },
      { name: "exponent", label: "지수", type: "number", min: -100, max: 100, step: 0.01, defaultValue: 10 }
    ],
    guideTitle: "거듭제곱 계산 기준",
    guide: [
      "거듭제곱은 같은 수를 지수만큼 반복해서 곱하는 연산으로 xʸ처럼 표시합니다. x는 밑수, y는 지수입니다.",
      "음의 지수는 밑수의 역수를 양의 지수만큼 계산합니다. 예를 들어 2⁻³은 1/2³이므로 0.125입니다.",
      "실수 범위에서 음의 밑수와 소수 지수의 조합은 결과가 정의되지 않을 수 있어 계산 불가로 표시합니다."
    ],
    checkpoints: [
      "밑수와 지수는 숫자로 입력하며 소수와 음수를 사용할 수 있습니다.",
      "0의 음의 지수는 0으로 나누는 형태이므로 계산할 수 없습니다.",
      "매우 큰 지수는 자바스크립트의 안전한 숫자 범위를 넘을 수 있어 결과가 무한대이면 계산 불가로 표시합니다."
    ],
    faqs: [
      { question: "음의 지수도 계산할 수 있나요?", answer: "네. 2와 -3을 입력하면 2⁻³ = 0.125처럼 역수 형태로 계산합니다." },
      { question: "분수 지수도 계산되나요?", answer: "네. 양의 밑수라면 4와 0.5를 입력해 제곱근처럼 계산할 수 있습니다." },
      { question: "음의 밑수에 소수 지수를 넣을 수 있나요?", answer: "실수 범위에서 결과가 정의되지 않는 조합은 계산 불가로 표시합니다."
      }
    ],
    calculate(values) {
      const base = values.base;
      const exponent = values.exponent;
      const result = Math.pow(base, exponent);
      if (!Number.isFinite(result)) {
        return {
          headline: "계산 불가",
          subline: "입력한 조합이 실수 범위에서 정의되지 않거나 결과가 너무 큽니다.",
          rows: [
            { label: "밑수", value: formatNumber(base, 8) },
            { label: "지수", value: formatNumber(exponent, 8) },
            { label: "확인할 조건", value: "0의 음의 지수, 음의 밑수의 소수 지수, 지나치게 큰 결과" }
          ],
          chart: []
        };
      }
      const expression = `${formatNumber(base, 8)}^(${formatNumber(exponent, 8)})`;
      return {
        headline: formatNumber(result, 10),
        subline: `${expression} = ${formatNumber(result, 10)}`,
        rows: [
          { label: "거듭제곱 결과", value: formatNumber(result, 10), tone: "strong" },
          { label: "밑수", value: formatNumber(base, 8) },
          { label: "지수", value: formatNumber(exponent, 8) },
          { label: "계산식", value: expression },
          { label: "해석", value: exponent < 0 ? "밑수의 역수를 지수만큼 계산" : exponent === 0 ? "0이 아닌 밑수의 0제곱은 1" : "밑수를 지수만큼 반복 곱셈" }
        ],
        chart: [
          { name: "밑수", value: Math.abs(base) },
          { name: "지수", value: Math.abs(exponent) },
          { name: "결과", value: Math.min(Math.abs(result), 1000000) }
        ]
      };
    }
  },
  {
    slug: "current-voltage-calculator",
    title: "전류·전압 사용량 계산기",
    description: "전압과 전류, 사용시간, 전기요금을 입력해 소비전력과 전력 사용량, 예상 전기요금을 계산합니다.",
    category: "과학",
    keywords: ["전류 전압 계산기", "전력 계산기", "소비전력 계산", "전기 사용량 계산", "와트 계산기", "킬로와트시 계산"],
    badge: "전기·전력",
    audience: "전압과 전류 측정값으로 기기 소비전력과 사용량을 확인하려는 사용자",
    fields: [
      { name: "voltage", label: "전압", type: "number", unit: "V", min: 0, max: 100000, step: 0.1, defaultValue: 220 },
      { name: "current", label: "전류", type: "number", unit: "A", min: 0, max: 100000, step: 0.01, defaultValue: 1 },
      { name: "hours", label: "사용시간", type: "number", unit: "시간", min: 0, max: 876000, step: 0.1, defaultValue: 8 },
      { name: "rate", label: "전력량 요금", type: "number", unit: "원/kWh", min: 0, max: 10000, step: 1, defaultValue: 150 }
    ],
    guideTitle: "전류·전압 사용량 계산 기준",
    guide: [
      "직류 또는 단순한 저항성 부하를 기준으로 소비전력은 전압(V) × 전류(A)로 계산합니다.",
      "전력 사용량은 소비전력(W)을 1,000으로 나눈 뒤 사용시간을 곱해 kWh로 환산합니다.",
      "실제 교류 기기의 전력은 역률, 대기전력, 효율, 부하 변동에 따라 달라질 수 있어 측정기와 청구서 값이 다를 수 있습니다."
    ],
    checkpoints: [
      "전압과 전류는 같은 기기와 측정 조건에서 확인한 값을 입력합니다.",
      "요금은 입력한 kWh당 단가를 적용한 단순 예상값입니다.",
      "모터·어댑터·인버터 기기는 역률과 효율을 반영하지 않아 실제 사용량과 차이가 날 수 있습니다."
    ],
    faqs: [
      { question: "소비전력은 어떻게 계산하나요?", answer: "기본적으로 전압(V)과 전류(A)를 곱해 와트(W)를 계산합니다." },
      { question: "전기 사용량 단위 kWh는 무엇인가요?", answer: "1kW 기기를 1시간 사용했을 때의 에너지 양입니다. 소비전력(W)을 1,000으로 나누고 사용시간을 곱합니다." },
      { question: "실제 전기요금과 왜 다른가요?", answer: "누진제, 기본요금, 역률, 기기 효율과 실제 부하 변동은 이 간단한 계산에 포함되지 않기 때문입니다." }
    ],
    calculate(values) {
      const voltage = Math.max(values.voltage, 0);
      const current = Math.max(values.current, 0);
      const hours = Math.max(values.hours, 0);
      const rate = Math.max(values.rate, 0);
      const watts = voltage * current;
      const kilowattHours = watts / 1000 * hours;
      const estimatedCost = kilowattHours * rate;
      return {
        headline: `${formatNumber(watts, 2)}W`,
        subline: `${formatNumber(kilowattHours, 3)}kWh · 예상 ${formatNumber(estimatedCost, 0)}원`,
        rows: [
          { label: "소비전력", value: `${formatNumber(watts, 2)}W`, tone: "strong" },
          { label: "전력 사용량", value: `${formatNumber(kilowattHours, 3)}kWh`, tone: "strong" },
          { label: "예상 전기요금", value: `${formatNumber(estimatedCost, 0)}원` },
          { label: "입력 전압", value: `${formatNumber(voltage, 2)}V` },
          { label: "입력 전류", value: `${formatNumber(current, 3)}A` }
        ],
        chart: [
          { name: "전압(V)", value: voltage },
          { name: "전류(A)", value: current },
          { name: "전력(W)", value: Math.min(watts, 1000000) },
          { name: "사용량(kWh)", value: Math.min(kilowattHours, 1000000) }
        ]
      };
    }
  },
  {
    slug: "inequality-calculator",
    title: "부등식 계산기",
    description: "1차 부등식 ax+b ? c를 입력해 이항, 나눗셈, 부등호 방향을 반영한 해 범위를 계산합니다.",
    category: "수학",
    keywords: ["부등식 계산기", "일차부등식", "부등호 계산", "해 범위", "inequality calculator"],
    badge: "1차 부등식",
    audience: "부등식 풀이와 해 범위를 확인하는 학습자",
    fields: [
      { name: "a", label: "a 계수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: 2 },
      { name: "b", label: "b 상수", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: 3 },
      {
        name: "operator",
        label: "부등호",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "<", value: 0 },
          { label: "≤", value: 1 },
          { label: ">", value: 2 },
          { label: "≥", value: 3 }
        ]
      },
      { name: "c", label: "오른쪽 값 c", type: "number", min: -100000, max: 100000, step: 0.1, defaultValue: 11 }
    ],
    guideTitle: "부등식 계산 기준",
    guide: [
      "ax+b ? c 형태의 1차 부등식을 ax ? c-b로 이항한 뒤 a로 나누어 해를 구합니다.",
      "음수로 나눌 때는 부등호 방향이 반대로 바뀝니다.",
      "a가 0이면 x에 관계없는 참/거짓 명제로 판정합니다."
    ],
    checkpoints: [
      "현재 계산기는 1차 부등식 ax+b ? c 형태를 지원합니다.",
      "음수 계수로 나눌 때 부등호가 바뀌는지 확인하는 학습용으로 좋습니다.",
      "연립부등식이나 2차 부등식은 별도 확장이 필요합니다."
    ],
    faqs: [
      { question: "음수로 나누면 자동으로 부등호가 바뀌나요?", answer: "네. a가 음수이면 해 표시에서 부등호 방향을 반대로 바꿉니다." },
      { question: "항이 양쪽에 있는 부등식도 가능한가요?", answer: "현재는 ax+b ? c 형태입니다. 양쪽 x항은 한쪽으로 정리한 뒤 입력하세요." }
    ],
    calculate(values) {
      const labels = ["<", "≤", ">", "≥"];
      const operator = Math.max(0, Math.min(3, Math.round(values.operator)));
      const rhs = values.c - values.b;
      const original = `${formatNumber(values.a, 4)}x + ${formatNumber(values.b, 4)} ${labels[operator]} ${formatNumber(values.c, 4)}`;
      if (Math.abs(values.a) < 1e-12) {
        const left = values.b;
        const truth = operator === 0 ? left < values.c : operator === 1 ? left <= values.c : operator === 2 ? left > values.c : left >= values.c;
        return {
          headline: truth ? "모든 실수" : "해 없음",
          subline: `x항이 없어 ${formatNumber(left, 4)} ${labels[operator]} ${formatNumber(values.c, 4)}를 판정했습니다.`,
          rows: [
            { label: "원래 부등식", value: original },
            { label: "판정", value: truth ? "항상 참" : "항상 거짓", tone: "strong" }
          ],
          chart: []
        };
      }
      const boundary = rhs / values.a;
      const flips = values.a < 0;
      const solvedOperator = flips
        ? operator === 0 ? ">" : operator === 1 ? "≥" : operator === 2 ? "<" : "≤"
        : labels[operator];
      return {
        headline: `x ${solvedOperator} ${formatNumber(boundary, 6)}`,
        subline: flips ? "음수로 나누어 부등호 방향을 바꿨습니다." : "양수로 나누어 부등호 방향을 유지했습니다.",
        rows: [
          { label: "원래 부등식", value: original },
          { label: "이항 후", value: `${formatNumber(values.a, 4)}x ${labels[operator]} ${formatNumber(rhs, 4)}` },
          { label: "계수 a", value: formatNumber(values.a, 4) },
          { label: "부등호 변화", value: flips ? "반전" : "유지" },
          { label: "해", value: `x ${solvedOperator} ${formatNumber(boundary, 6)}`, tone: "strong" }
        ],
        chart: [
          { name: "경계값", value: Math.abs(boundary) },
          { name: "a", value: Math.abs(values.a) },
          { name: "c-b", value: Math.abs(rhs) }
        ]
      };
    }
  },
  {
    slug: "geometry-tool",
    title: "기하학 도구",
    description: "좌표평면 위에서 점, 선분, 직선, 반직선, 다각형, 원, 각도, 중점, 평행선, 수직선을 작도하고 길이와 면적을 측정합니다.",
    category: "수학",
    keywords: ["기하학 도구", "도형 작도", "좌표평면", "거리", "면적", "원 작도", "각도", "중점", "평행선", "수직선"],
    badge: "기하 작도",
    audience: "기하 학습자, 도형 시각화 사용자",
    fields: [],
    guideTitle: "기하학 도구 사용 기준",
    guide: [
      "이동, 점, 선분, 직선, 반직선, 다각형, 원, 각도, 중점, 수직선, 평행선 도구를 전환해 작도합니다.",
      "도구별 안내에 맞춰 점을 선택하면 작도 목록에 추가되고, 이동 도구에서는 점을 드래그해 전체 작도를 조정할 수 있습니다.",
      "격자 맞춤과 이름 표시를 켜고 끌 수 있으며 선분 길이, 다각형 면적, 원 둘레, 각도 값을 함께 확인합니다."
    ],
    checkpoints: [
      "좌표는 -10부터 10까지의 격자 안에서 움직입니다.",
      "다각형 면적은 선택한 점을 연결한 순서대로 계산됩니다.",
      "원은 첫 번째 점을 중심, 두 번째 점을 반지름 기준점으로 사용합니다.",
      "수직선과 평행선은 기준선 두 점과 선이 지나갈 점을 차례로 선택합니다."
    ],
    faqs: [
      { question: "직접 도형을 드래그할 수 있나요?", answer: "네. 좌표평면의 점을 드래그해 선분, 다각형, 원을 조정할 수 있습니다." },
      { question: "점 좌표를 숫자로도 입력할 수 있나요?", answer: "네. 왼쪽 점 목록에서 각 점의 x, y 좌표를 직접 수정할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "인터랙티브 작도판",
        subline: "전용 기하 도구에서 점과 도형을 직접 조정하세요.",
        rows: [
          { label: "지원", value: "점 추가, 드래그, 선분, 직선, 반직선, 다각형, 원, 각도, 중점, 평행선, 수직선, 좌표 입력, 길이·면적 측정", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "three-d-calculator",
    title: "3D 계산기",
    description: "z=f(x,y) 수식을 입력해 회전·확대 가능한 3D 곡면 그래프를 그리고 범위, 해상도, 높이 배율을 조정합니다.",
    category: "수학",
    keywords: ["3D 계산기", "3D 그래프", "공간 그래프", "3차원 함수", "곡면 그래프"],
    badge: "3D 그래프",
    audience: "공간 그래프와 3D 수학 시각화 사용자",
    fields: [],
    guideTitle: "3D 그래프 사용 기준",
    guide: [
      "수식 입력칸에 x, y를 변수로 쓰는 z=f(x,y) 형태의 식을 입력하면 3D 곡면을 그립니다.",
      "마우스나 터치로 그래프를 회전하고 휠로 확대·축소하며 범위, 해상도, 높이 배율을 조정할 수 있습니다."
    ],
    checkpoints: [
      "예: sin(sqrt(x^2+y^2)), cos(x)+sin(y), 0.08*(x^2-y^2)처럼 입력할 수 있습니다.",
      "해상도가 높을수록 곡면은 부드럽지만 렌더링 비용이 커집니다.",
      "정의되지 않는 값은 0으로 처리하고 그래프 범위 안에서 시각화합니다."
    ],
    faqs: [
      { question: "수식을 직접 입력할 수 있나요?", answer: "네. x와 y를 변수로 쓰는 함수식을 입력해 3D 곡면 그래프를 그릴 수 있습니다." },
      { question: "그래프를 회전할 수 있나요?", answer: "네. 그래프 영역을 드래그하면 회전하고, 휠 또는 트랙패드로 확대·축소할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "3D 곡면 그래프",
        subline: "전용 3D 그래프 패널에서 수식을 입력하세요.",
        rows: [
          { label: "지원", value: "z=f(x,y) 수식, 회전, 확대·축소, 범위, 해상도, 높이 배율, 와이어프레임", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "web-calculator",
    title: "웹 계산기",
    description: "긴 수식, 괄호, 삼각함수, 로그, 거듭제곱, 계승, 메모리, 계산 기록을 지원하는 웹 계산기입니다.",
    category: "수학",
    keywords: ["웹 계산기", "온라인 계산기", "공학용 계산기", "수식 계산", "계산 기록", "메모리 계산"],
    badge: "수식 입력",
    audience: "브라우저에서 빠르게 수식과 공학 계산을 처리하는 사용자",
    fields: [],
    guideTitle: "웹 계산기 사용 기준",
    guide: [
      "숫자와 연산자 버튼으로 수식을 만들거나 키보드로 직접 입력한 뒤 Enter 또는 = 버튼으로 계산합니다.",
      "삼각함수, 로그, 제곱근, 거듭제곱, 계승, 괄호, Ans, 메모리, 최근 10건 계산 기록을 브라우저 안에서 처리합니다."
    ],
    checkpoints: [
      "삼각함수 계산 전 Deg/Rad 단위를 확인하세요.",
      "M+, M-, MR로 메모리 값을 저장하고 다시 불러올 수 있습니다.",
      "계산 기록은 이 브라우저에 최근 10건까지 저장됩니다."
    ],
    faqs: [
      { question: "수식을 통째로 입력할 수 있나요?", answer: "네. 괄호, 거듭제곱, 함수가 포함된 식을 입력해 한 번에 계산할 수 있습니다." },
      { question: "입력 내용이 서버로 전송되나요?", answer: "아니요. 계산과 기록 저장은 브라우저 안에서 처리됩니다." }
    ],
    calculate() {
      return {
        headline: "수식 입력 계산기",
        subline: "전용 계산기 패널에서 수식을 입력하세요.",
        rows: [
          { label: "지원", value: "괄호, 삼각함수, 로그, 제곱근, 거듭제곱, 계승, 메모리, 기록", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "minimum-wage",
    title: "최저임금 모의 계산기",
    description: "월 임금과 주 유급시간을 선택한 적용 연도의 최저임금 기준과 비교합니다.",
    category: "노무",
    keywords: ["최저임금 계산기", "최저시급 계산기", "최저임금 모의 계산기", "월급 최저임금", "2027 최저임금"],
    badge: "2026·2027 적용 연도 선택",
    audience: "아르바이트, 근로자, 급여 담당자",
    fields: [
      { name: "applicableYear", label: "적용 연도", type: "select", defaultValue: minimumWageDefaultYear, options: [
        { label: "2026년 (시급 10,320원)", value: 2026 },
        { label: "2027년 (1월 1일부터 · 시급 10,700원)", value: 2027 }
      ] },
      { name: "monthlyComparableWage", label: "월 최저임금 산입 대상 임금", type: "number", unit: "원", min: 0, max: 30000000, step: 100000, defaultValue: getMinimumWageStandard(minimumWageDefaultYear).monthlyEquivalent209 },
      { name: "weeklyHours", label: "주 소정근로시간", type: "number", unit: "시간", min: 1, max: 40, step: 0.5, defaultValue: 40 },
      { name: "weeklyPaidHolidayHours", label: "주 유급주휴시간", type: "number", unit: "시간", min: 0, max: 8, step: 0.5, defaultValue: 8 },
      {
        name: "probationDiscount",
        label: "수습 90% 적용",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "적용 안 함", value: 0 },
          { label: "적용 가능", value: 1 }
        ],
        help: "1년 이상 계약, 수습 3개월 이내 등 요건을 충족할 때만 제한적으로 적용됩니다."
      }
    ],
    guideTitle: "최저임금 판정 기준",
    guide: [
      "2026년 최저임금은 시간급 10,320원이며, 2027년 최저임금은 2027년 1월 1일부터 시간급 10,700원입니다. 주 40시간과 유급주휴 8시간의 월 환산 기준은 각각 2,156,880원(209시간)과 2,236,300원(209시간)입니다.",
      "월급제는 월 지급액 중 최저임금 산입 대상 임금을 월 유급시간으로 나누어 환산 시급을 계산한 뒤 선택한 적용 연도의 최저임금과 비교합니다. 주 40시간·유급주휴 8시간 이외의 시간표는 209시간에 비례한 참고 환산입니다.",
      "수습 감액은 모든 근로자에게 적용되는 것이 아닙니다. 1년 이상 근로계약, 수습 3개월 이내 등 요건과 단순노무직 제외 여부를 함께 확인해야 합니다."
    ],
    checkpoints: [
      "상여금, 식대, 교통비 등은 지급 조건에 따라 최저임금 산입 여부가 달라질 수 있습니다.",
      "주휴수당을 포함해 월 유급시간을 계산해야 월급제 최저임금 판정이 가능합니다.",
      "계산 결과가 부족하면 근로계약서, 급여명세서, 출퇴근 기록을 함께 확인하세요."
    ],
    faqs: [
      { question: "월 209시간은 언제 쓰나요?", answer: "주 40시간 근무와 주휴 8시간을 포함한 통상적인 월 환산 시간입니다. 근무시간이 다르면 월 유급시간도 달라집니다." },
      { question: "세전 월급으로 입력하나요?", answer: "네. 최저임금 판정은 공제 전 임금 중 최저임금 산입 대상 임금을 기준으로 보는 것이 일반적입니다." }
    ],
    calculate(values, context) {
      const applicableYear = values.applicableYear === 2027 ? 2027 : 2026;
      const hourlyMinimum = getMinimumWageStandard(applicableYear).hourlyRate;
      const weeklyPaidHours = values.weeklyHours + values.weeklyPaidHolidayHours;
      const monthlyPaidHours = d(weeklyPaidHours).mul(209).div(48).toNumber();
      const standardHourlyWage = values.probationDiscount === 1 ? hourlyMinimum * 0.9 : hourlyMinimum;
      const requiredMonthlyWage = d(standardHourlyWage).mul(monthlyPaidHours).toNumber();
      const hourlyEquivalent = monthlyPaidHours > 0 ? values.monthlyComparableWage / monthlyPaidHours : 0;
      const shortage = Math.max(requiredMonthlyWage - values.monthlyComparableWage, 0);
      const surplus = Math.max(values.monthlyComparableWage - requiredMonthlyWage, 0);
      const isCompliant = shortage <= 0;

      const locale = context?.locale ?? "ko";
      const localized = (ko: string, en: string, ja: string) => ({ ko, en, ja })[locale];
      const money = (value: number) => {
        const amount = Math.round(value).toLocaleString(locale);
        return localized(formatWon(value), `KRW ${amount}`, `${amount}ウォン`);
      };
      const hourly = money(hourlyEquivalent);
      const standard = money(standardHourlyWage);
      const hours = monthlyPaidHours.toFixed(1);
      return {
        headline: isCompliant
          ? localized("최저임금 충족", "Meets the minimum wage", "最低賃金を満たしています")
          : localized(`월 ${money(shortage)} 부족`, `Monthly shortfall: ${money(shortage)}`, `月額不足分：${money(shortage)}`),
        subline: localized(`${applicableYear}년 기준 · 환산 시급 ${hourly} · 기준 시급 ${standard}`, `${applicableYear} minimum · Equivalent hourly wage: ${hourly} · Hourly minimum: ${standard}`, `${applicableYear}年基準 · 時間給換算額：${hourly} · 適用最低時給：${standard}`),
        rows: [
          { label: "적용 연도", value: localized(`${applicableYear}년`, `${applicableYear}`, `${applicableYear}年`) },
          { label: "월 유급시간", value: localized(`${hours}시간`, `${hours} hours`, `${hours}時間`) },
          { label: "환산 시급", value: hourly, tone: isCompliant ? "strong" : undefined },
          { label: "적용 기준 시급", value: standard },
          { label: "필요 월 임금", value: money(requiredMonthlyWage) },
          { label: isCompliant ? "월 기준 초과액" : "월 기준 부족액", value: money(isCompliant ? surplus : shortage), tone: "strong" },
          { label: "판정", value: isCompliant ? localized("최저임금 이상", "At or above minimum wage", "最低賃金以上") : localized("최저임금 미달 가능성", "Possibly below minimum wage", "最低賃金を下回る可能性あり"), tone: isCompliant ? "strong" : "muted" }
        ],
        chart: [
          { name: "지급액", value: values.monthlyComparableWage },
          { name: "필요액", value: requiredMonthlyWage },
          { name: "차이", value: isCompliant ? surplus : shortage }
        ]
      };
    }
  },
  {
    slug: "unpaid-wage",
    title: "임금체불 계산기",
    description: "미지급 월급, 주휴수당, 연차수당, 퇴직금, 연장·야간·휴일수당을 합산해 임금체불 추정액을 계산합니다.",
    category: "노무",
    keywords: ["임금체불 계산기", "미지급 임금", "노동청 신고", "퇴직금 체불"],
    badge: "체불임금 항목별 합산",
    audience: "급여를 제때 받지 못한 근로자, 퇴직 정산 확인 사용자",
    fields: [
      { name: "monthlyUnpaidWage", label: "미지급 월급", type: "number", unit: "원", min: 0, max: 30000000, step: 100000, defaultValue: 2600000 },
      { name: "unpaidMonths", label: "미지급 개월 수", type: "number", unit: "개월", min: 0, max: 24, step: 0.5, defaultValue: 1 },
      { name: "hourlyWage", label: "통상 시급", type: "number", unit: "원", min: 10320, max: 100000, step: 100, defaultValue: legalStandards.minimumWage },
      { name: "weeklyHours", label: "주 소정근로시간", type: "number", unit: "시간", min: 1, max: 52, step: 0.5, defaultValue: 40 },
      { name: "unpaidWeeks", label: "주휴수당 미지급 주수", type: "number", unit: "주", min: 0, max: 104, step: 1, defaultValue: 4 },
      { name: "dailyHours", label: "1일 소정근로시간", type: "number", unit: "시간", min: 1, max: 12, step: 0.5, defaultValue: 8 },
      { name: "unusedAnnualLeaveDays", label: "미사용 연차일수", type: "number", unit: "일", min: 0, max: 50, step: 0.5, defaultValue: 0 },
      { name: "severanceMonthlyPay", label: "퇴직금 기준 월 평균임금", type: "number", unit: "원", min: 0, max: 30000000, step: 100000, defaultValue: 2600000 },
      { name: "serviceMonths", label: "계속근로기간", type: "number", unit: "개월", min: 0, max: 480, step: 1, defaultValue: 12 },
      { name: "overtimeHours", label: "미지급 연장근로시간", type: "number", unit: "시간", min: 0, max: 1000, step: 0.5, defaultValue: 0 },
      { name: "nightHours", label: "미지급 야간근로시간", type: "number", unit: "시간", min: 0, max: 1000, step: 0.5, defaultValue: 0 },
      { name: "holidayHours", label: "미지급 휴일근로시간", type: "number", unit: "시간", min: 0, max: 1000, step: 0.5, defaultValue: 0 }
    ],
    guideTitle: "임금체불 추정 기준",
    guide: [
      "임금체불은 정해진 지급일에 임금, 퇴직금, 각종 수당이 전부 또는 일부 지급되지 않은 상태를 말합니다. 이 계산기는 미지급 월급, 주휴수당, 연차수당, 퇴직금, 연장·야간·휴일근로수당을 항목별로 합산합니다.",
      "주휴수당은 주 소정근로시간이 15시간 이상인 경우를 전제로 추정하며, 주 40시간 이상은 8시간분을 한도로 계산합니다. 연차수당은 통상시급 × 1일 소정근로시간 × 미사용 연차일수로 계산합니다.",
      "퇴직금은 계속근로기간 1년 이상인 경우 월 평균임금 × 근속연수 방식으로 빠르게 추정합니다. 실제 금액은 퇴직 전 3개월 임금, 상여금, 연차수당 포함 여부, 휴직기간 등에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "급여명세서, 근로계약서, 통장 입금 내역, 출퇴근 기록을 함께 보관하세요.",
      "연장·야간·휴일수당은 이미 기본임금을 받았는지, 가산분만 못 받았는지에 따라 실제 청구액이 달라질 수 있습니다.",
      "노동청 진정 전에는 사업장명, 대표자, 소재지, 근무기간, 미지급 기간과 금액을 표로 정리해 두면 좋습니다."
    ],
    faqs: [
      { question: "계산된 금액을 그대로 청구하면 되나요?", answer: "참고용 추정액입니다. 실제 청구액은 임금명세서, 근로계약, 근무기록, 지급 내역을 기준으로 다시 확인해야 합니다." },
      { question: "퇴직금은 1년 미만도 포함되나요?", answer: "이 계산기는 계속근로기간이 12개월 미만이면 퇴직금 항목을 0원으로 처리합니다. 예외적 상황은 노무 전문가나 고용노동부 상담을 권합니다." }
    ],
    calculate(values) {
      const unpaidBaseWage = d(values.monthlyUnpaidWage).mul(values.unpaidMonths).toNumber();
      const weeklyHolidayHours = values.weeklyHours >= 15 ? Math.min(values.weeklyHours / 40 * 8, 8) : 0;
      const weeklyHolidayPay = d(values.hourlyWage).mul(weeklyHolidayHours).mul(values.unpaidWeeks).toNumber();
      const annualLeavePay = d(values.hourlyWage).mul(values.dailyHours).mul(values.unusedAnnualLeaveDays).toNumber();
      const severancePay = values.serviceMonths >= 12 ? d(values.severanceMonthlyPay).mul(values.serviceMonths).div(12).toNumber() : 0;
      const overtimePay = d(values.hourlyWage).mul(values.overtimeHours).mul(1.5).toNumber();
      const nightPay = d(values.hourlyWage).mul(values.nightHours).mul(0.5).toNumber();
      const holidayPay = d(values.hourlyWage).mul(values.holidayHours).mul(1.5).toNumber();
      const premiumPay = overtimePay + nightPay + holidayPay;
      const total = unpaidBaseWage + weeklyHolidayPay + annualLeavePay + severancePay + premiumPay;

      return {
        headline: formatWon(total),
        subline: `월급·수당·퇴직금 포함 ${formatWon(total)} 추정`,
        rows: [
          { label: "미지급 월급", value: formatWon(unpaidBaseWage), tone: "strong" },
          { label: "주휴수당", value: formatWon(weeklyHolidayPay) },
          { label: "연차수당", value: formatWon(annualLeavePay) },
          { label: "퇴직금", value: formatWon(severancePay), tone: values.serviceMonths >= 12 ? "strong" : "muted" },
          { label: "연장·야간·휴일수당", value: formatWon(premiumPay) },
          { label: "임금체불 추정 합계", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "월급", value: unpaidBaseWage },
          { name: "주휴", value: weeklyHolidayPay },
          { name: "연차", value: annualLeavePay },
          { name: "퇴직금", value: severancePay },
          { name: "가산수당", value: premiumPay }
        ]
      };
    }
  },
  {
    slug: "unemployment",
    title: "실업급여 모의계산기",
    description: "평균임금, 연령, 고용보험 가입기간을 입력해 구직급여 1일액과 예상 총액을 계산합니다.",
    category: "노무",
    keywords: ["실업급여 계산기", "구직급여", "고용보험 지급일수"],
    badge: "고용보험 기준 반영",
    audience: "퇴사 예정자, 이직자",
    fields: [
      { name: "age", label: "나이", type: "number", unit: "세", min: 18, max: 70, step: 1, defaultValue: 38 },
      { name: "months", label: "고용보험 가입기간", type: "number", unit: "개월", min: 1, max: 360, step: 1, defaultValue: 48 },
      { name: "avgDailyWage", label: "퇴직 전 평균 1일 임금", type: "number", unit: "원", min: 30000, max: 300000, step: 1000, defaultValue: 100000 }
    ],
    guideTitle: "실업급여 계산 기준",
    guide: [
      "구직급여는 퇴직 전 평균임금의 일정 비율에 소정급여일수를 곱해 산정합니다. 이 페이지는 2026년 기준 상한액과 최저임금 기반 하한액을 반영한 참고용 계산기입니다.",
      "소정급여일수는 이직일 당시 연령과 고용보험 피보험기간에 따라 달라집니다. 50세 미만은 120~240일, 50세 이상 또는 장애인은 120~270일 범위가 적용됩니다.",
      "자발적 퇴사, 중대한 귀책사유, 구직활동 인정 여부 등 수급자격 요건은 계산 결과와 별개로 심사됩니다. 실제 지급액은 고용센터 판단과 최근 법령 적용일에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "이직 사유와 피보험 단위기간 요건을 함께 확인하세요.",
      "상한액·하한액 적용 때문에 평균임금 대비 체감액이 달라질 수 있습니다.",
      "실제 지급 여부는 수급자격 인정 절차를 통과해야 확정됩니다."
    ],
    faqs: [
      { question: "가입기간이 1년 미만이면 받을 수 없나요?", answer: "일반적으로 이직 전 18개월 동안 피보험 단위기간 180일 이상 등 요건을 충족해야 합니다. 이 계산기는 지급일수 추정용입니다." },
      { question: "상한액과 하한액은 자동 반영되나요?", answer: "네. 평균임금 60%를 계산한 뒤 2026년 기준 상한액 66,000원과 최저임금 기반 하한액을 적용합니다." }
    ],
    calculate(values) {
      const days = unemploymentDays(values.age, values.months);
      const rawDaily = d(values.avgDailyWage).mul(0.6).toNumber();
      const daily = Math.min(Math.max(rawDaily, legalStandards.unemploymentDailyLowerByMinimumWage), legalStandards.unemploymentDailyUpper);
      const total = daily * days;
      return {
        headline: days ? formatWon(total) : "수급 가능 기간 확인 필요",
        subline: `${days.toLocaleString("ko-KR")}일 기준, 1일 구직급여 ${formatWon(daily)}`,
        rows: [
          { label: "소정급여일수", value: `${days}일`, tone: "strong" },
          { label: "평균임금 60%", value: formatWon(rawDaily) },
          { label: "적용 1일액", value: formatWon(daily) },
          { label: "예상 총 지급액", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "1일액", value: daily },
          { name: "상한액", value: legalStandards.unemploymentDailyUpper },
          { name: "하한액", value: legalStandards.unemploymentDailyLowerByMinimumWage }
        ]
      };
    }
  },
  {
    slug: "severance",
    title: "퇴직금 계산기",
    description: "최근 3개월 임금과 계속근로기간으로 법정 퇴직금 예상액을 계산합니다.",
    category: "노무",
    keywords: ["퇴직금 계산기", "평균임금", "퇴직급여"],
    badge: "평균임금 기반 추정",
    audience: "퇴직 예정 근로자, 인사 담당자",
    fields: [
      { name: "monthlyPay", label: "최근 월 평균 임금", type: "number", unit: "원", min: 1000000, max: 20000000, step: 100000, defaultValue: 3500000 },
      { name: "months", label: "계속근로기간", type: "number", unit: "개월", min: 1, max: 480, step: 1, defaultValue: 60 }
    ],
    guideTitle: "퇴직금 산정 공식",
    guide: [
      "퇴직금은 계속근로기간 1년에 대해 30일분 이상의 평균임금을 지급하는 구조입니다. 단순화하면 월 평균 임금에 근속연수를 곱한 값과 유사하지만, 실제로는 퇴직 전 3개월 임금 총액과 총 일수를 기준으로 평균임금을 산정합니다.",
      "1년 미만 근로자는 법정 퇴직금 대상이 아닐 수 있으며, 상여금·연차수당 포함 여부는 지급 성격과 산정 기간에 따라 달라집니다.",
      "이 계산기는 정기 월급 기준의 빠른 추정 도구입니다. 임금 항목이 복잡하거나 중간정산, 휴직 기간이 있는 경우 회사 규정과 근로복지공단 안내를 함께 확인해야 합니다."
    ],
    checkpoints: [
      "1년 미만 근속은 법정 지급 대상이 아닐 수 있습니다.",
      "상여금, 연차수당 포함 여부에 따라 평균임금이 달라질 수 있습니다.",
      "중간정산·휴직·임금변동 이력이 있으면 실제 지급액과 차이 날 수 있습니다."
    ],
    faqs: [
      { question: "세전 금액으로 입력하나요?", answer: "네. 퇴직금 산정은 세전 임금 기준으로 추정하는 것이 일반적입니다." },
      { question: "1년 미만도 계산되나요?", answer: "화면에는 비례액을 보여주지만, 법정 지급 대상 여부는 계속근로기간 1년 이상 등 요건을 확인해야 합니다." }
    ],
    calculate(values) {
      const years = d(values.months).div(12);
      const severance = d(values.monthlyPay).mul(years).toNumber();
      return {
        headline: formatWon(severance),
        subline: `${years.toFixed(2)}년 근속 기준 예상 퇴직금`,
        rows: [
          { label: "월 평균 임금", value: formatWon(values.monthlyPay) },
          { label: "근속연수", value: `${years.toFixed(2)}년` },
          { label: "월 환산 퇴직급여", value: formatWon(values.monthlyPay / 12) },
          { label: "예상 퇴직금", value: formatWon(severance), tone: "strong" }
        ],
        chart: [
          { name: "1년분", value: values.monthlyPay },
          { name: "누적", value: severance }
        ]
      };
    }
  },
  {
    slug: "weekly-holiday",
    title: "주휴수당 계산기",
    description: "주 근무시간과 시급을 입력해 예상 주휴수당과 주급을 계산합니다.",
    category: "노무",
    keywords: ["주휴수당 계산기", "최저시급", "아르바이트 급여"],
    badge: "주 15시간 요건 체크",
    audience: "아르바이트, 단시간 근로자",
    fields: [
      { name: "hourlyWage", label: "시급", type: "number", unit: "원", min: 9860, max: 100000, step: 100, defaultValue: legalStandards.minimumWage },
      { name: "weeklyHours", label: "주 근무시간", type: "number", unit: "시간", min: 1, max: 52, step: 0.5, defaultValue: 40 }
    ],
    guideTitle: "주휴수당 지급 요건",
    guide: [
      "주휴수당은 1주 소정근로시간이 15시간 이상이고 약정한 근로일을 개근한 근로자에게 발생하는 유급휴일 수당입니다.",
      "통상 계산식은 주 40시간 미만 근로자의 경우 시급 × 8시간 × 주 근무시간 ÷ 40입니다. 주 40시간 이상은 통상 8시간분을 한도로 추정합니다.",
      "2026년 최저임금은 시급 10,320원이며, 주 40시간 근무자의 월 환산액은 2,156,880원입니다. 근로계약서상 소정근로시간과 실제 출근 여부를 함께 확인해야 합니다."
    ],
    checkpoints: [
      "주 15시간 이상 근무 여부가 가장 먼저 확인할 기준입니다.",
      "개근 요건을 충족하지 못하면 실제 지급 대상에서 제외될 수 있습니다.",
      "월급제는 주휴분이 기본급에 포함되어 설계되는 경우가 많습니다."
    ],
    faqs: [
      { question: "주 15시간 미만이면 왜 0원인가요?", answer: "주휴수당은 일반적으로 1주 소정근로시간 15시간 이상인 경우를 전제로 합니다." },
      { question: "월급제도 주휴수당이 따로 나오나요?", answer: "월급제는 보통 월급 안에 유급주휴분이 포함되어 설계됩니다. 별도 지급 여부는 임금명세서를 확인하세요." }
    ],
    calculate(values) {
      const eligible = values.weeklyHours >= 15;
      const paidHours = eligible ? Math.min(values.weeklyHours / 40 * 8, 8) : 0;
      const allowance = d(values.hourlyWage).mul(paidHours).toNumber();
      const base = d(values.hourlyWage).mul(values.weeklyHours).toNumber();
      return {
        headline: formatWon(allowance),
        subline: eligible ? `${paidHours.toFixed(1)}시간분 주휴수당` : "주 15시간 미만은 일반적으로 주휴수당 대상이 아닙니다.",
        rows: [
          { label: "기본 주급", value: formatWon(base) },
          { label: "주휴 인정 시간", value: `${paidHours.toFixed(1)}시간` },
          { label: "주휴수당", value: formatWon(allowance), tone: "strong" },
          { label: "예상 주급 합계", value: formatWon(base + allowance), tone: "strong" }
        ],
        chart: [
          { name: "기본급", value: base },
          { name: "주휴", value: allowance }
        ]
      };
    }
  },
  {
    slug: "hourly-wage",
    title: "시급 계산기",
    description: "시급을 기준으로 일급, 주급, 월급, 연봉과 주휴수당·연장수당 포함 예상 급여를 계산합니다.",
    category: "노무",
    keywords: ["시급 계산기", "월급 환산", "연장수당 계산"],
    badge: "시급 환산",
    audience: "아르바이트, 단시간 근로자, 급여 비교 사용자",
    fields: [
      { name: "hourlyWage", label: "시급", type: "number", unit: "원", min: 10320, max: 100000, step: 100, defaultValue: legalStandards.minimumWage },
      { name: "dailyHours", label: "1일 근무시간", type: "number", unit: "시간", min: 1, max: 12, step: 0.5, defaultValue: 8 },
      { name: "weeklyHours", label: "주 근무시간", type: "number", unit: "시간", min: 1, max: 52, step: 0.5, defaultValue: 40 },
      { name: "weeklyOvertimeHours", label: "주 연장근무시간", type: "number", unit: "시간", min: 0, max: 20, step: 0.5, defaultValue: 2 }
    ],
    guideTitle: "시급 환산 기준",
    guide: [
      "시급 계산은 단순히 시간당 금액만 보는 것이 아니라 주 근무시간, 주휴수당, 연장근로수당 반영 여부에 따라 체감 월급이 달라집니다.",
      "연장근로수당은 통상임금의 50%를 가산해 계산하는 방식이 일반적이며, 이 계산기는 주 단위 연장근무시간을 기준으로 가산수당을 추정합니다.",
      "정확한 급여는 근로계약서상 소정근로시간, 휴게시간, 주휴 포함 여부, 야간·휴일근로 여부에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "주휴수당은 일반적으로 주 15시간 이상 근무를 전제로 계산합니다.",
      "연장근무는 통상 시급의 1.5배로 계산하지만 사업장 운영 방식에 따라 차이가 있을 수 있습니다.",
      "월 환산액은 주 기준 급여를 4.345주로 환산한 추정치입니다."
    ],
    faqs: [
      { question: "월급은 왜 정확히 4주가 아닌가요?", answer: "월 환산 시 평균 주수 4.345주를 사용해야 연간 기준과 더 가깝습니다." },
      { question: "주휴수당은 자동 반영되나요?", answer: "네. 주 15시간 이상일 때 인정 시간을 계산해 주급 합계에 포함합니다." }
    ],
    calculate(values) {
      const dailyPay = values.hourlyWage * values.dailyHours;
      const weeklyBase = values.hourlyWage * values.weeklyHours;
      const weeklyHolidayHours = values.weeklyHours >= 15 ? Math.min(values.weeklyHours / 40 * 8, 8) : 0;
      const weeklyHolidayPay = values.hourlyWage * weeklyHolidayHours;
      const weeklyOvertimePay = values.hourlyWage * values.weeklyOvertimeHours * 1.5;
      const weeklyTotal = weeklyBase + weeklyHolidayPay + weeklyOvertimePay;
      const monthlyTotal = weeklyTotal * 4.345;
      const yearlyTotal = monthlyTotal * 12;

      return {
        headline: formatWon(monthlyTotal),
        subline: `예상 연봉 ${formatWon(yearlyTotal)} · 주휴 ${formatWon(weeklyHolidayPay)}`,
        rows: [
          { label: "일급", value: formatWon(dailyPay) },
          { label: "기본 주급", value: formatWon(weeklyBase) },
          { label: "주휴수당", value: formatWon(weeklyHolidayPay) },
          { label: "연장수당", value: formatWon(weeklyOvertimePay) },
          { label: "예상 월급", value: formatWon(monthlyTotal), tone: "strong" }
        ],
        chart: [
          { name: "기본주급", value: weeklyBase },
          { name: "주휴", value: weeklyHolidayPay },
          { name: "연장", value: weeklyOvertimePay }
        ]
      };
    }
  },
  {
    slug: "annual-leave",
    title: "연차수당 계산기",
    description: "통상임금과 1일 근로시간, 미사용 연차일수를 기준으로 연차수당 예상액을 계산합니다.",
    category: "노무",
    keywords: ["연차수당 계산기", "미사용 연차", "통상임금"],
    badge: "미사용 연차수당 추정",
    audience: "퇴직 예정자, 인사 담당자, 급여 확인 사용자",
    fields: [
      { name: "hourlyWage", label: "통상 시급", type: "number", unit: "원", min: 10320, max: 100000, step: 100, defaultValue: 15000 },
      { name: "dailyHours", label: "1일 소정근로시간", type: "number", unit: "시간", min: 1, max: 12, step: 0.5, defaultValue: 8 },
      { name: "unusedDays", label: "미사용 연차일수", type: "number", unit: "일", min: 0, max: 30, step: 0.5, defaultValue: 5 }
    ],
    guideTitle: "연차수당 계산 기준",
    guide: [
      "연차수당은 미사용 연차휴가일수에 1일 통상임금을 곱해 계산하는 방식이 일반적입니다. 이 계산기는 통상 시급과 1일 소정근로시간을 기준으로 추정합니다.",
      "연차 발생일수 자체는 입사일, 출근율, 회계연도 운영 방식, 사업장 규모에 따라 달라질 수 있습니다. 현재 화면은 발생일수 계산이 아니라 미사용분 정산액 계산에 초점을 둡니다.",
      "상시근로자 5인 미만 사업장은 법정 연차유급휴가 제도 적용이 다를 수 있으므로, 취업규칙과 근로계약서를 함께 확인해야 합니다."
    ],
    checkpoints: [
      "연차수당 산정의 핵심은 발생일수보다 미사용 일수와 통상임금 기준입니다.",
      "퇴직 정산 시점에는 사용촉진 여부, 회계연도 운영 방식에 따라 실제 지급액이 달라질 수 있습니다.",
      "정확한 법 적용은 사업장 규모와 취업규칙을 함께 확인해야 합니다."
    ],
    faqs: [
      { question: "평균임금이 아니라 통상임금으로 계산하나요?", answer: "연차수당은 일반적으로 미사용 연차 1일당 통상임금을 기준으로 계산합니다." },
      { question: "미사용 연차일수는 어떻게 확인하나요?", answer: "급여명세서, 인사 시스템, 취업규칙, 회사 연차대장을 기준으로 확인하는 것이 가장 정확합니다." }
    ],
    calculate(values) {
      const dailyOrdinaryWage = values.hourlyWage * values.dailyHours;
      const allowance = dailyOrdinaryWage * values.unusedDays;
      return {
        headline: formatWon(allowance),
        subline: `1일 통상임금 ${formatWon(dailyOrdinaryWage)} × 미사용 ${values.unusedDays.toLocaleString("ko-KR")}일`,
        rows: [
          { label: "통상 시급", value: formatWon(values.hourlyWage) },
          { label: "1일 근로시간", value: `${values.dailyHours.toLocaleString("ko-KR")}시간` },
          { label: "1일 통상임금", value: formatWon(dailyOrdinaryWage) },
          { label: "미사용 연차일수", value: `${values.unusedDays.toLocaleString("ko-KR")}일` },
          { label: "예상 연차수당", value: formatWon(allowance), tone: "strong" }
        ],
        chart: [
          { name: "1일임금", value: dailyOrdinaryWage },
          { name: "미사용일수", value: values.unusedDays },
          { name: "수당", value: allowance }
        ]
      };
    }
  },
  {
    slug: "annual-leave-grant",
    title: "연차 발생일수 계산기",
    description: "근속연수, 출근율, 1년 미만 개근 개월 수를 기준으로 법정 연차 발생일수를 계산합니다.",
    category: "노무",
    keywords: ["연차 발생 계산기", "연차유급휴가", "출근율 80%"],
    badge: "근로기준법 제60조 기준",
    audience: "근로자, 인사 담당자, 휴가 정산 사용자",
    fields: [
      { name: "yearsWorked", label: "계속근로연수", type: "number", unit: "년", min: 0, max: 30, step: 0.5, defaultValue: 1 },
      { name: "attendanceRate", label: "연간 출근율", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 100 },
      { name: "fullMonthAttendanceDays", label: "1년 미만 개근 개월 수", type: "number", unit: "개월", min: 0, max: 11, step: 1, defaultValue: 11 }
    ],
    guideTitle: "연차 발생일수 기준",
    guide: [
      "고용노동부 FAQ와 근로기준법 제60조 기준으로, 1년간 80% 이상 출근한 근로자에게는 15일의 유급휴가가 발생합니다.",
      "계속근로기간이 1년 미만이거나 1년간 출근율이 80% 미만인 경우에는 1개월 개근 시 1일의 유급휴가가 발생하는 구조로 봅니다.",
      "3년 이상 계속 근로한 경우에는 최초 1년을 초과하는 계속근로연수 매 2년에 대해 1일을 가산하며, 총 한도는 25일입니다."
    ],
    checkpoints: [
      "1년 미만과 1년 이상은 발생 구조가 다릅니다.",
      "출근율 80% 이상 여부가 15일 기본 발생의 핵심 기준입니다.",
      "회계연도 기준 운영, 사용촉진제, 취업규칙에 따라 실제 부여 방식은 회사마다 다를 수 있습니다."
    ],
    faqs: [
      { question: "입사 1년차도 15일이 바로 생기나요?", answer: "일반적으로 1년을 채우고 80% 이상 출근한 경우 15일 기준이 적용됩니다. 그 전에는 개근 월수 기준 1일씩 발생 구조를 봅니다." },
      { question: "가산연차는 언제부터 붙나요?", answer: "3년 이상 계속 근로한 경우 최초 1년을 초과하는 계속근로연수 매 2년에 대해 1일씩 가산되며 최대 25일까지입니다." }
    ],
    calculate(values) {
      const days = annualLeaveGrantedDays(values.yearsWorked, values.attendanceRate, values.fullMonthAttendanceDays);
      const extra = values.yearsWorked >= 3 && values.attendanceRate >= 80 ? Math.min(Math.floor((values.yearsWorked - 1) / 2), 10) : 0;
      return {
        headline: `${days.toLocaleString("ko-KR")}일`,
        subline: values.yearsWorked < 1 || values.attendanceRate < 80 ? "개근 월수 기준 발생 구조" : `기본 15일 + 가산 ${extra}일`,
        rows: [
          { label: "계속근로연수", value: `${values.yearsWorked.toLocaleString("ko-KR")}년` },
          { label: "연간 출근율", value: formatPercent(values.attendanceRate, 0) },
          { label: "개근 개월 수", value: `${Math.floor(values.fullMonthAttendanceDays)}개월` },
          { label: "가산 연차", value: `${extra}일` },
          { label: "예상 발생 연차", value: `${days}일`, tone: "strong" }
        ],
        chart: [
          { name: "기본", value: values.yearsWorked < 1 || values.attendanceRate < 80 ? Math.min(Math.floor(values.fullMonthAttendanceDays), 11) : 15 },
          { name: "가산", value: extra },
          { name: "총발생", value: days }
        ]
      };
    }
  },
  {
    slug: "parental-leave",
    title: "육아휴직 급여 계산기",
    description: "월 통상임금과 육아휴직 사용 개월 수를 기준으로 육아휴직 급여 예상액을 계산합니다.",
    category: "노무",
    keywords: ["육아휴직 급여 계산기", "고용보험", "육아휴직 수당"],
    badge: "2025년 이후 일반 육아휴직급여 기준",
    audience: "육아휴직 예정자, 인사 담당자",
    fields: [
      { name: "monthlyWage", label: "월 통상임금", type: "number", unit: "원", min: 700000, max: 8000000, step: 100000, defaultValue: 2800000 },
      { name: "leaveMonths", label: "육아휴직 사용 개월", type: "number", unit: "개월", min: 1, max: 18, step: 1, defaultValue: 12 }
    ],
    guideTitle: "육아휴직 급여 계산 기준",
    guide: [
      "고용노동부 안내 기준으로 2025년 1월 1일 이후 일반 육아휴직급여는 1~3개월은 월 통상임금 100%(상한 250만원), 4~6개월은 월 통상임금 100%(상한 200만원), 7개월 이후는 월 통상임금 80%(상한 160만원) 구조가 적용됩니다.",
      "급여 산정에는 월 하한액 70만원이 적용되며, 실제 지급을 받으려면 육아휴직 30일 이상, 피보험단위기간 180일 이상 등 별도 요건을 충족해야 합니다.",
      "부모 동시·순차 사용 시 적용되는 6+6 부모육아휴직제, 한부모 특례, 장애아동 부모 추가 사용기간 등은 별도 특례가 있으므로 일반 육아휴직급여와 분리해서 봐야 합니다."
    ],
    checkpoints: [
      "이 계산기는 일반 육아휴직급여 기준이며 6+6 부모육아휴직제 특례는 포함하지 않습니다.",
      "개월 수가 길수록 7개월차 이후 80% 구간 영향이 커집니다.",
      "실제 신청은 육아휴직 시작 후 1개월부터 가능하고, 종료 후 12개월 내 신청해야 합니다."
    ],
    faqs: [
      { question: "첫 6개월 모두 100%를 받나요?", answer: "네. 일반 육아휴직급여 기준으로 1~6개월은 월 통상임금 100%가 적용되지만, 1~3개월은 250만원, 4~6개월은 200만원 상한이 있습니다." },
      { question: "7개월차부터는 어떻게 계산하나요?", answer: "7개월차부터는 월 통상임금의 80%를 적용하고, 월 상한 160만원·하한 70만원 기준으로 추정합니다." }
    ],
    calculate(values) {
      const leaveMonths = Math.max(1, Math.floor(values.leaveMonths));
      let total = 0;
      let firstThree = 0;
      let secondThree = 0;
      let laterMonths = 0;

      for (let month = 1; month <= leaveMonths; month += 1) {
        const benefit = parentalLeaveMonthlyBenefit(values.monthlyWage, month);
        total += benefit;
        if (month <= 3) firstThree += benefit;
        else if (month <= 6) secondThree += benefit;
        else laterMonths += benefit;
      }

      const averageMonthly = total / leaveMonths;
      return {
        headline: formatWon(total),
        subline: `${leaveMonths}개월 기준 월평균 ${formatWon(averageMonthly)}`,
        rows: [
          { label: "1~3개월 합계", value: formatWon(firstThree) },
          { label: "4~6개월 합계", value: formatWon(secondThree) },
          { label: "7개월 이후 합계", value: formatWon(laterMonths) },
          { label: "예상 총 육아휴직 급여", value: formatWon(total), tone: "strong" },
          { label: "월평균 급여", value: formatWon(averageMonthly) }
        ],
        chart: [
          { name: "1~3개월", value: firstThree },
          { name: "4~6개월", value: secondThree },
          { name: "7개월+", value: laterMonths }
        ]
      };
    }
  },
  {
    slug: "net-salary",
    title: "연봉 실수령액 계산기",
    description: "연봉 또는 월급에서 비과세, 4대보험, 소득세, 지방소득세를 반영해 월 실수령액과 연간 실수령액을 계산합니다.",
    category: "노무",
    keywords: ["연봉 실수령액 계산기", "월급 실수령액 계산기", "4대보험 계산기", "세후 월급 계산", "급여 공제", "연봉 계산기"],
    badge: "연봉·월급 세후",
    audience: "직장인, 이직·연봉 협상 준비자, 급여 담당자",
    fields: [
      {
        name: "payType",
        label: "입력 기준",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "연봉 기준", value: 0 },
          { label: "월급 기준", value: 1 }
        ]
      },
      { name: "grossPay", label: "세전 금액", type: "number", unit: "원", min: 500000, max: 1000000000, step: 1000000, defaultValue: 40000000, help: "연봉 기준이면 연간 총액, 월급 기준이면 월 세전 급여를 입력하세요." },
      { name: "taxFreeMonthly", label: "월 비과세 금액", type: "number", unit: "원", min: 0, max: 1000000, step: 10000, defaultValue: 200000, help: "식대 등 매월 비과세로 처리되는 금액입니다." },
      { name: "dependents", label: "부양가족 수", type: "number", unit: "명", min: 1, max: 11, step: 1, defaultValue: 1, help: "본인을 포함한 공제대상 가족 수입니다." },
      { name: "children", label: "8~20세 자녀 수", type: "number", unit: "명", min: 0, max: 10, step: 1, defaultValue: 0, help: "부양가족 수에 포함된 자녀 중 해당 연령대만 입력하세요." },
      {
        name: "retirementIncluded",
        label: "퇴직금 포함 여부",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "퇴직금 별도", value: 0 },
          { label: "퇴직금 포함 연봉", value: 1 }
        ],
        help: "퇴직금 포함 연봉은 월 급여를 연봉 ÷ 13으로 추정합니다."
      },
      {
        name: "withholdingRate",
        label: "소득세 원천징수 비율",
        type: "select",
        defaultValue: 100,
        options: [
          { label: "80%", value: 80 },
          { label: "100%", value: 100 },
          { label: "120%", value: 120 }
        ],
        help: "회사에 신청 가능한 간이세액 원천징수 비율 참고값입니다."
      }
    ],
    guideTitle: "2026년 연봉 실수령액 계산 기준",
    guide: [
      "연봉 기준은 퇴직금 별도일 때 연봉을 12로 나누고, 퇴직금 포함 연봉일 때는 월 급여를 연봉의 12/13 구조로 보아 연봉 ÷ 13으로 추정합니다. 월급 기준은 입력한 금액을 그대로 세전 월급으로 봅니다.",
      "2026년 7월부터 국민연금 기준소득월액은 하한 41만원, 상한 659만원이 적용됩니다. 건강보험료율은 7.19%이며 근로자와 사업주가 각각 3.595%씩 부담합니다. 장기요양보험료는 건강보험료에 장기요양보험료율을 곱해 계산합니다.",
      "소득세는 연간 근로소득세 구조를 월 단위로 환산해 추정하고, 지방소득세는 소득세의 10%로 계산합니다. 실제 원천징수는 국세청 근로소득 간이세액표, 회사 급여 설정, 부양가족 자료에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "비과세 식대 등은 월 비과세 금액으로 분리 입력해야 보험료와 세금 기준 급여가 낮아집니다.",
      "부양가족 수와 8~20세 자녀 수는 4대보험이 아니라 소득세 추정액에 영향을 줍니다.",
      "상여금, 성과급, 입퇴사 월 일할 계산, 회사별 공제 항목은 별도로 반영되지 않습니다."
    ],
    faqs: [
      { question: "연봉 4,000만원 실수령액도 계산할 수 있나요?", answer: "네. 입력 기준을 연봉으로 두고 40,000,000원을 입력하면 월 실수령액, 연간 실수령액, 4대보험과 세금 공제액을 나누어 볼 수 있습니다." },
      { question: "간이세액표와 완전히 같나요?", answer: "아니요. 이 계산기는 연간 근로소득세 구조를 월 단위로 환산한 추정값입니다. 실제 급여명세서는 국세청 간이세액표 구간, 회사 자료, 원천징수 비율에 따라 달라질 수 있습니다." },
      { question: "비과세 식대는 어떻게 넣나요?", answer: "식대 등 비과세 항목을 월 비과세 금액에 입력하면 4대보험과 세금 산정 기준 급여에서 제외해 계산합니다." }
    ],
    calculate(values) {
      const payType = Math.floor(values.payType) === 1 ? 1 : 0;
      const retirementIncluded = Math.floor(values.retirementIncluded) === 1;
      const divisor = payType === 0 ? (retirementIncluded ? 13 : 12) : 1;
      const monthlyGross = Math.floor(Math.max(values.grossPay, 0) / divisor);
      const annualGross = payType === 0 ? Math.max(values.grossPay, 0) : monthlyGross * 12;
      const taxFreeMonthly = Math.min(Math.max(values.taxFreeMonthly, 0), monthlyGross);
      const taxable = Math.max(monthlyGross - taxFreeMonthly, 0);
      const annualTaxable = taxable * 12;
      const pensionBaseRaw = Math.floor(taxable / 1000) * 1000;
      const pensionBase = Math.min(Math.max(pensionBaseRaw, legalStandards.nationalPensionMinMonthlyIncome), legalStandards.nationalPensionMaxMonthlyIncome);
      const pension = floorToTen(pensionBase * legalStandards.nationalPensionEmployeeRate);
      const health = floorToTen(taxable * legalStandards.healthEmployeeRate);
      const care = floorToTen(health * legalStandards.longTermCareRateOfHealth);
      const employment = floorToTen(taxable * legalStandards.employmentEmployeeRate);
      const socialInsurance = pension + health + care + employment;
      const dependents = Math.min(Math.max(Math.floor(values.dependents), 1), 11);
      const children = Math.min(Math.max(Math.floor(values.children), 0), dependents);
      const workDeduction = earnedIncomeDeduction(annualTaxable);
      const earnedIncomeAmount = Math.max(annualTaxable - workDeduction, 0);
      const personalDeduction = dependents * 1500000;
      const annualInsuranceDeduction = (pension + health + care + employment) * 12;
      const taxBase = Math.max(earnedIncomeAmount - personalDeduction - annualInsuranceDeduction, 0);
      const calculatedTax = comprehensiveIncomeTax(taxBase);
      const earnedCredit = earnedIncomeTaxCredit(calculatedTax, annualTaxable);
      const annualIncomeTaxBase = Math.max(calculatedTax - earnedCredit, 0);
      const monthlyChildReduction = childWithholdingReductionMonthly(children);
      const withholdingMultiplier = Math.min(Math.max(values.withholdingRate, 80), 120) / 100;
      const incomeTax = floorToTen(Math.max(annualIncomeTaxBase / 12 - monthlyChildReduction, 0) * withholdingMultiplier);
      const localTax = floorToTen(incomeTax * 0.1);
      const taxTotal = incomeTax + localTax;
      const deductions = socialInsurance + taxTotal;
      const monthlyNet = monthlyGross - deductions;
      const annualNet = monthlyNet * 12;
      const deductionRate = monthlyGross > 0 ? deductions / monthlyGross * 100 : 0;
      return {
        headline: formatWon(monthlyNet),
        subline: `세전 월급 ${formatWon(monthlyGross)} · 공제 ${formatWon(deductions)} (${formatPercent(deductionRate, 1)})`,
        rows: [
          { label: "입력 기준", value: payType === 0 ? (retirementIncluded ? "연봉 · 퇴직금 포함" : "연봉 · 퇴직금 별도") : "월급 기준", tone: "strong" },
          { label: "연봉 기준 금액", value: formatWon(annualGross) },
          { label: "세전 월급", value: formatWon(monthlyGross), tone: "strong" },
          { label: "월 비과세 금액", value: formatWon(taxFreeMonthly) },
          { label: "4대보험 산정 월급", value: formatWon(taxable) },
          { label: "국민연금", value: formatWon(pension) },
          { label: "건강보험", value: formatWon(health) },
          { label: "장기요양보험", value: formatWon(care) },
          { label: "고용보험", value: formatWon(employment) },
          { label: "4대보험 합계", value: formatWon(socialInsurance), tone: "strong" },
          { label: "소득세", value: formatWon(incomeTax) },
          { label: "지방소득세", value: formatWon(localTax) },
          { label: "세금 합계", value: formatWon(taxTotal), tone: "strong" },
          { label: "공제 합계", value: formatWon(deductions), tone: "strong" },
          { label: "월 실수령액", value: formatWon(monthlyNet), tone: "strong" },
          { label: "연간 실수령액", value: formatWon(annualNet), tone: "strong" }
        ],
        chart: [
          { name: "국민연금", value: pension },
          { name: "건강보험", value: health },
          { name: "장기요양", value: care },
          { name: "고용보험", value: employment },
          { name: "소득·지방세", value: taxTotal }
        ]
      };
    }
  },
  {
    slug: "samsung-skhynix-bonus",
    title: "삼전닉스 성과급 계산기",
    description: "월 기본급과 삼성전자·SK하이닉스 성과급률을 입력해 세전·공제 가정 후 예상 성과급을 비교합니다.",
    category: "노무",
    keywords: ["삼전닉스 성과급 계산기", "삼성전자 성과급", "SK하이닉스 성과급", "성과급 세후 계산", "성과급률 계산기"],
    badge: "삼성전자·SK하이닉스 비교",
    audience: "삼성전자·SK하이닉스 성과급을 비교하려는 직장인",
    fields: [
      { name: "monthlyBasePay", label: "월 기본급", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 4000000, help: "성과급 산정에 사용할 월 기본급을 입력하세요." },
      { name: "samsungRate", label: "삼성전자 성과급률", type: "number", unit: "%", min: 0, max: 1000, step: 0.1, defaultValue: 50, help: "회사·사업부·직군·연도별 공지 또는 내부 기준의 지급률을 입력하세요." },
      { name: "skhynixRate", label: "SK하이닉스 성과급률", type: "number", unit: "%", min: 0, max: 1000, step: 0.1, defaultValue: 100, help: "회사·사업부·직군·연도별 공지 또는 내부 기준의 지급률을 입력하세요." },
      { name: "capRate", label: "성과급 상한", type: "number", unit: "%", min: 0, max: 1000, step: 0.1, defaultValue: 100, help: "월 기본급 대비 적용할 상한입니다. 상한이 없다면 충분히 큰 값을 입력하세요." },
      { name: "deductionRate", label: "공제 가정", type: "number", unit: "%", min: 0, max: 60, step: 0.1, defaultValue: 20, help: "세후 비교를 위한 단순 공제 가정이며 실제 원천징수와 다를 수 있습니다." }
    ],
    guideTitle: "삼성전자·SK하이닉스 성과급 계산 기준",
    guide: [
      "이 계산기는 회사별로 사용자가 입력한 지급률을 월 기본급에 적용하는 비교용 시뮬레이션입니다. 현재 실제 지급률을 자동으로 가져오거나 특정 회사의 공식 산식을 확정하지 않습니다.",
      "성과급 산정 기준은 회사·사업부·직군·연도와 제도에 따라 달라질 수 있습니다. PS, PI, OPI 등 명칭이나 지급 기준을 혼동하지 말고 사내 공지와 급여 담당자 안내를 먼저 확인하세요.",
      "세후 금액은 입력한 공제 가정만 반영합니다. 실제 원천징수, 4대보험, 연말정산, 지급 시점에 따른 세율은 급여명세서와 다를 수 있습니다."
    ],
    checkpoints: [
      "월 기본급과 성과급 산정 기준이 같은지 사내 공지에서 확인",
      "지급률이 월 기본급 기준인지 연봉 또는 다른 기준인지 확인",
      "성과급 상한과 최소·최대 지급 조건 확인",
      "세후 금액은 실제 급여명세서와 반드시 대조"
    ],
    faqs: [
      { question: "삼성전자와 SK하이닉스의 실제 성과급률이 자동 반영되나요?", answer: "아니요. 사업부·직군·연도별 차이가 크고 공지 시점도 다르므로 실제 지급률을 고정하지 않았습니다. 확인한 지급률을 직접 입력해 비교하세요." },
      { question: "성과급률 100%는 어떤 의미인가요?", answer: "이 계산기의 가정에서는 입력한 월 기본급과 같은 금액을 뜻합니다. 실제 회사의 성과급 제도에서 100%가 의미하는 기준은 다를 수 있습니다." },
      { question: "세후 성과급이 실제 입금액과 다른 이유는 무엇인가요?", answer: "성과급 지급 시점의 원천징수, 4대보험 적용, 다른 급여와의 합산, 연말정산 등이 반영될 수 있기 때문입니다. 세후 값은 입력한 공제율을 적용한 참고값입니다." }
    ],
    calculate(values) {
      const base = Math.max(values.monthlyBasePay, 0);
      const capRate = Math.max(values.capRate, 0);
      const cap = base * capRate / 100;
      const deductionRate = Math.min(Math.max(values.deductionRate, 0), 60);
      const samsungGross = Math.min(base * Math.max(values.samsungRate, 0) / 100, cap);
      const skhynixGross = Math.min(base * Math.max(values.skhynixRate, 0) / 100, cap);
      const samsungNet = samsungGross * (1 - deductionRate / 100);
      const skhynixNet = skhynixGross * (1 - deductionRate / 100);
      return {
        headline: `삼성전자 ${formatWon(samsungGross)}`,
        subline: `SK하이닉스 ${formatWon(skhynixGross)} · 입력한 지급률 시뮬레이션`,
        rows: [
          { label: "월 기본급", value: formatWon(base) },
          { label: "상한 적용 기준액", value: formatWon(cap) },
          { label: "삼성전자 예상 성과급(세전)", value: formatWon(samsungGross), tone: "strong" },
          { label: "삼성전자 예상 성과급(공제 가정 후)", value: formatWon(samsungNet) },
          { label: "SK하이닉스 예상 성과급(세전)", value: formatWon(skhynixGross), tone: "strong" },
          { label: "SK하이닉스 예상 성과급(공제 가정 후)", value: formatWon(skhynixNet) },
          { label: "세전 차이(SK하이닉스 - 삼성전자)", value: formatWon(skhynixGross - samsungGross) },
          { label: "공제 가정 후 차이", value: formatWon(skhynixNet - samsungNet) }
        ],
        chart: [
          { name: "삼성전자 세전", value: samsungGross },
          { name: "삼성전자 공제 후", value: samsungNet },
          { name: "SK하이닉스 세전", value: skhynixGross },
          { name: "SK하이닉스 공제 후", value: skhynixNet }
        ]
      };
    }
  },
  {
    slug: "debt-relief-calculator",
    title: "빚 탕감 계산기",
    description: "총채무, 세후 월소득, 필수지출, 재산과 상환기간을 입력해 예상 월 상환액과 감면 가능 금액을 비교합니다.",
    category: "금융",
    keywords: ["빚 탕감 계산기", "채무 감면 계산기", "개인회생 변제금", "월 변제금 계산", "채무조정 계산"],
    badge: "채무 상환 시뮬레이션",
    audience: "채무 상환 부담과 감면 가능 범위를 가늠하려는 사용자",
    fields: [
      { name: "unsecuredDebt", label: "총 무담보 채무", type: "number", unit: "원", min: 0, max: 10000000000, step: 100000, defaultValue: 30000000, help: "담보로 잡힌 부동산·차량 대출을 제외한 채무를 입력하세요." },
      { name: "monthlyIncome", label: "세후 월소득", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 3000000, help: "세금과 4대보험 등을 뺀 월평균 소득입니다." },
      { name: "necessaryExpenses", label: "월 필수지출", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 2200000, help: "주거비·식비·교통비 등 실제 필수생활비를 입력하세요." },
      { name: "dependents", label: "부양가족 수", type: "number", unit: "명", min: 1, max: 12, step: 1, defaultValue: 1, help: "본인을 포함한 가족 수입니다. 법원 인정 생계비를 자동 확정하지는 않습니다." },
      { name: "assets", label: "차량·부동산 등 재산가치", type: "number", unit: "원", min: 0, max: 100000000000, step: 100000, defaultValue: 0, help: "담보대출 잔액을 제외한 대략적인 재산가치입니다. 자격 판단에는 별도 기준이 적용됩니다." },
      {
        name: "repaymentMonths",
        label: "상환기간 가정",
        type: "select",
        defaultValue: 60,
        options: [
          { label: "36개월", value: 36 },
          { label: "60개월", value: 60 }
        ],
        help: "단순 비교를 위한 상환기간 가정입니다. 실제 절차의 기간을 의미하지 않습니다."
      }
    ],
    guideTitle: "빚 탕감 계산 기준과 주의사항",
    guide: [
      "이 계산기는 세후 월소득에서 사용자가 입력한 필수지출을 뺀 금액을 월 상환 여력으로 보고, 그 금액에 상환기간을 곱해 단순 상환 시나리오를 계산합니다.",
      "예상 감면액은 총 무담보 채무에서 단순 상환액을 뺀 값입니다. 차량·부동산 등 재산가치는 별도 결과로 보여주며, 재산이 있다고 해서 자동으로 감면액에서 차감하거나 개인회생·파산 가능성을 판정하지 않습니다.",
      "실제 개인회생·파산·신용회복 절차는 채무 종류, 소득, 재산, 가족관계, 최근 채무 발생 경위, 법원·신용회복위원회 기준에 따라 달라집니다. 계산 결과는 상담 전 준비용 참고값입니다."
    ],
    checkpoints: [
      "담보채무와 무담보채무를 구분해서 입력",
      "세후 월소득과 실제 필수지출의 평균을 같은 기간으로 맞춤",
      "차량·부동산의 시세가 아닌 순재산 기준이 필요한지 별도 확인",
      "계산 결과만으로 신청 가능성이나 감면 확정액을 판단하지 않음"
    ],
    faqs: [
      { question: "계산 결과가 실제 탕감액인가요?", answer: "아니요. 입력한 채무·소득·지출·기간으로 만든 단순 시뮬레이션입니다. 실제 감면액은 신청 제도와 공식 심사 기준에 따라 달라집니다." },
      { question: "차량과 부동산을 입력하면 감면 가능 여부를 알 수 있나요?", answer: "아니요. 재산가치는 참고 정보로만 표시합니다. 담보대출, 순재산, 소유권, 처분가치 등 여러 요소를 함께 판단해야 하므로 이 계산기가 자격을 판정하지 않습니다." },
      { question: "월 상환 여력이 음수이면 어떻게 되나요?", answer: "필수지출이 월소득보다 크면 단순 모델의 월 상환 여력을 0원으로 처리합니다. 실제 상황에서는 지출 조정, 채무조정 상담 등 별도의 검토가 필요합니다." }
    ],
    calculate(values) {
      const debt = Math.max(values.unsecuredDebt, 0);
      const income = Math.max(values.monthlyIncome, 0);
      const expenses = Math.max(values.necessaryExpenses, 0);
      const months = Math.max(Math.floor(values.repaymentMonths), 1);
      const assets = Math.max(values.assets, 0);
      const monthlyRepayment = Math.max(income - expenses, 0);
      const estimatedRepayment = Math.min(debt, monthlyRepayment * months);
      const estimatedRelief = Math.max(debt - estimatedRepayment, 0);
      const reliefRate = debt > 0 ? estimatedRelief / debt * 100 : 0;
      const debtToIncome = income > 0 ? debt / income : 0;
      return {
        headline: formatWon(estimatedRelief),
        subline: `예상 감면액 · 월 상환 여력 ${formatWon(monthlyRepayment)} 기준`,
        rows: [
          { label: "총 무담보 채무", value: formatWon(debt) },
          { label: "월 상환 여력", value: formatWon(monthlyRepayment), tone: "strong" },
          { label: "상환기간 가정", value: `${months}개월` },
          { label: "단순 예상 상환액", value: formatWon(estimatedRepayment) },
          { label: "단순 예상 감면액", value: formatWon(estimatedRelief), tone: "strong" },
          { label: "단순 감면 비율", value: formatPercent(reliefRate, 1) },
          { label: "입력 재산가치", value: formatWon(assets) },
          { label: "채무 ÷ 세후 월소득", value: `${debtToIncome.toFixed(1)}배` }
        ],
        chart: [
          { name: "예상 상환액", value: estimatedRepayment },
          { name: "예상 감면액", value: estimatedRelief },
          { name: "입력 재산가치", value: assets }
        ]
      };
    }
  },
  {
    slug: "housing-subscription",
    title: "청약 가점 계산기",
    description: "무주택기간, 부양가족 수, 본인·배우자 청약통장 가입기간을 입력해 민영주택 청약 가점 84점 만점 기준 점수를 계산합니다.",
    category: "금융",
    keywords: ["청약 가점 계산기", "주택청약 가점", "무주택기간 점수", "부양가족수 점수", "청약통장 가입기간", "민영주택 청약"],
    badge: "84점 만점",
    audience: "민영주택 일반공급 가점제 청약을 준비하는 무주택자와 예비 청약자",
    fields: [
      {
        name: "hasHomeOrIneligible",
        label: "무주택기간 가점 가능 여부",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "세대원 전원 무주택", value: 0 },
          { label: "주택 보유 등으로 무주택기간 0점", value: 1 }
        ],
        help: "입주자모집공고일 기준 세대원 전원이 무주택이어야 무주택기간 점수를 받을 수 있습니다."
      },
      {
        name: "under30Unmarried",
        label: "만 30세 미만 미혼 여부",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "아니오", value: 0 },
          { label: "예, 무주택기간 0점", value: 1 }
        ],
        help: "만 30세 미만 미혼자는 무주택기간 가점을 0점으로 봅니다."
      },
      { name: "homelessYears", label: "무주택기간", type: "number", unit: "년", min: 0, max: 40, step: 1, defaultValue: 7, help: "만 30세가 된 날 또는 30세 전 혼인신고일 중 해당 기준일부터 계산한 기간입니다." },
      { name: "dependents", label: "부양가족 수", type: "number", unit: "명", min: 0, max: 10, step: 1, defaultValue: 2, help: "신청자 본인은 제외하고, 청약 기준상 인정되는 부양가족만 입력하세요." },
      { name: "ownSubscriptionYears", label: "본인 청약통장 가입기간", type: "number", unit: "년", min: 0, max: 40, step: 1, defaultValue: 6 },
      { name: "ownSubscriptionMonths", label: "본인 추가 가입개월", type: "number", unit: "개월", min: 0, max: 11, step: 1, defaultValue: 0 },
      { name: "spouseSubscriptionYears", label: "배우자 청약통장 가입기간", type: "number", unit: "년", min: 0, max: 40, step: 1, defaultValue: 0, help: "배우자 통장이 없거나 합산하지 않으면 0으로 두세요." },
      { name: "spouseSubscriptionMonths", label: "배우자 추가 가입개월", type: "number", unit: "개월", min: 0, max: 11, step: 1, defaultValue: 0 },
      {
        name: "showSpouseCombined",
        label: "배우자 통장 합산",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "합산 반영", value: 1 },
          { label: "합산하지 않음", value: 0 }
        ],
        help: "배우자 가입기간은 50% 환산 점수를 최대 3점까지 더하고, 통장 점수 합계는 17점을 넘지 않습니다."
      }
    ],
    guideTitle: "청약 가점 계산 기준",
    guide: [
      "민영주택 일반공급 가점제는 무주택기간 32점, 부양가족수 35점, 입주자저축 가입기간 17점을 합산해 총 84점 만점으로 봅니다.",
      "무주택기간은 신청자와 배우자를 기준으로 하며, 일반적으로 만 30세가 된 날부터 계속 무주택인 기간을 봅니다. 30세 전에 혼인한 경우 혼인신고일부터 기산할 수 있습니다.",
      "배우자 청약통장 가입기간을 합산하는 경우 배우자 가입기간의 50%에 해당하는 기간 점수를 최대 3점까지 더하고, 본인 점수와 합쳐도 입주자저축 점수는 17점을 넘지 않습니다."
    ],
    checkpoints: [
      "부양가족 수에는 신청자 본인을 포함하지 않습니다.",
      "실제 청약은 입주자모집공고일 기준 주민등록, 가족관계, 주택 소유 여부, 통장 순위기산일을 확인해야 합니다.",
      "특별공급, 공공분양, 추첨제, 노부모부양 특별공급 등은 별도 기준이 적용될 수 있습니다."
    ],
    faqs: [
      { question: "청약 가점 만점은 몇 점인가요?", answer: "민영주택 일반공급 가점제 기준으로 무주택기간 32점, 부양가족수 35점, 입주자저축 가입기간 17점을 합산해 총 84점입니다." },
      { question: "부양가족 수에 본인도 포함하나요?", answer: "아니요. 청약 가점의 부양가족 수는 신청자 본인을 제외한 인정 부양가족 수를 입력해야 합니다." },
      { question: "배우자 청약통장 점수는 어떻게 반영되나요?", answer: "배우자 가입기간의 50%에 해당하는 기간 점수를 계산해 최대 3점까지 더합니다. 다만 본인과 배우자 점수를 합친 입주자저축 점수는 17점을 넘을 수 없습니다." }
    ],
    calculate(values) {
      const hasHomeOrIneligible = Math.floor(values.hasHomeOrIneligible) === 1;
      const under30Unmarried = Math.floor(values.under30Unmarried) === 1;
      const homelessScore = housingHomelessScore(values.homelessYears, hasHomeOrIneligible || under30Unmarried);
      const dependents = Math.max(Math.floor(values.dependents), 0);
      const dependentScore = housingDependentScore(dependents);
      const ownMonths = Math.max(Math.floor(values.ownSubscriptionYears), 0) * 12 + Math.max(Math.floor(values.ownSubscriptionMonths), 0);
      const spouseMonths = Math.max(Math.floor(values.spouseSubscriptionYears), 0) * 12 + Math.max(Math.floor(values.spouseSubscriptionMonths), 0);
      const ownSubscriptionScore = housingSubscriptionScore(ownMonths);
      const spouseRecognizedMonths = Math.floor(spouseMonths * 0.5);
      const spouseRawScore = spouseMonths > 0 && Math.floor(values.showSpouseCombined) === 1 ? housingSubscriptionScore(spouseRecognizedMonths) : 0;
      const spouseSubscriptionScore = Math.min(spouseRawScore, 3);
      const subscriptionScore = Math.min(ownSubscriptionScore + spouseSubscriptionScore, 17);
      const totalScore = homelessScore + dependentScore + subscriptionScore;
      const scoreRate = totalScore / 84 * 100;
      const bandLabel = totalScore >= 70 ? "고가점권" : totalScore >= 55 ? "중간 이상" : totalScore >= 40 ? "중간권" : "낮은 가점권";

      return {
        headline: `${totalScore.toLocaleString("ko-KR")}점`,
        subline: `84점 만점 중 ${formatPercent(scoreRate, 1)} · ${bandLabel}`,
        rows: [
          { label: "총 청약 가점", value: `${totalScore.toLocaleString("ko-KR")}점 / 84점`, tone: "strong" },
          { label: "무주택기간 점수", value: `${homelessScore.toLocaleString("ko-KR")}점 / 32점`, tone: "strong" },
          { label: "무주택기간 입력", value: hasHomeOrIneligible ? "주택 보유 등 0점" : under30Unmarried ? "만 30세 미만 미혼 0점" : `${Math.max(Math.floor(values.homelessYears), 0).toLocaleString("ko-KR")}년` },
          { label: "부양가족수 점수", value: `${dependentScore.toLocaleString("ko-KR")}점 / 35점`, tone: "strong" },
          { label: "부양가족 수", value: `${Math.min(dependents, 6).toLocaleString("ko-KR")}${dependents >= 6 ? "명 이상" : "명"}` },
          { label: "입주자저축 점수", value: `${subscriptionScore.toLocaleString("ko-KR")}점 / 17점`, tone: "strong" },
          { label: "본인 통장 가입기간", value: `${housingPeriodLabel(ownMonths)} · ${ownSubscriptionScore.toLocaleString("ko-KR")}점` },
          { label: "배우자 인정 가입기간", value: spouseMonths > 0 && Math.floor(values.showSpouseCombined) === 1 ? `${housingPeriodLabel(spouseRecognizedMonths)} · ${spouseSubscriptionScore.toLocaleString("ko-KR")}점 반영` : "미반영" },
          { label: "통장 점수 상한", value: "본인+배우자 합산 최대 17점" }
        ],
        chart: [
          { name: "무주택", value: homelessScore },
          { name: "부양가족", value: dependentScore },
          { name: "통장", value: subscriptionScore },
          { name: "남은점수", value: Math.max(84 - totalScore, 0) }
        ]
      };
    }
  },
  {
    slug: "loan-interest",
    title: "대출 이자 계산기",
    description: "대출금액, 금리, 기간, 상환방식에 따라 월 상환액과 총 이자를 계산합니다.",
    category: "금융",
    keywords: ["대출 이자 계산기", "원리금 균등", "원금 균등"],
    badge: "상환방식 비교",
    audience: "대출 검토자, 주담대·신용대출 사용자",
    fields: [
      { name: "principal", label: "대출금액", type: "number", unit: "원", min: 1000000, max: 3000000000, step: 1000000, defaultValue: 200000000 },
      { name: "rate", label: "연 금리", type: "number", unit: "%", min: 0.1, max: 20, step: 0.1, defaultValue: 4.5 },
      { name: "years", label: "대출 기간", type: "number", unit: "년", min: 1, max: 40, step: 1, defaultValue: 20 },
      {
        name: "repaymentType",
        label: "상환 방식",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "원리금 균등상환", value: 0 },
          { label: "원금 균등상환", value: 1 },
          { label: "만기일시상환", value: 2 }
        ]
      }
    ],
    guideTitle: "대출 이자 계산 기준",
    guide: [
      "대출 이자 계산은 같은 금리라도 상환 방식에 따라 월 상환 부담과 총 이자 규모가 달라집니다. 원리금 균등은 월 납입액이 일정하고, 원금 균등은 초반 부담이 크지만 총 이자가 줄어드는 구조입니다.",
      "만기일시상환은 매월 이자만 납부하고 만기에 원금을 상환하는 구조라 월 부담은 낮지만 총 이자 부담은 크게 늘어날 수 있습니다.",
      "실제 금융기관 상품은 중도상환수수료, 우대금리, 변동금리, 거치기간, 인지세 등이 반영되므로 최종 약정 조건과는 차이가 날 수 있습니다."
    ],
    checkpoints: [
      "총 이자만 보면 원금 균등이 유리한 경우가 많지만 초반 현금흐름 부담이 큽니다.",
      "만기일시상환은 월 납입액이 낮아 보여도 총 이자 부담이 가장 커질 수 있습니다.",
      "변동금리 상품은 금리 변경 시 실제 상환액이 계속 달라질 수 있습니다."
    ],
    faqs: [
      { question: "원리금 균등과 원금 균등 중 무엇이 유리한가요?", answer: "총 이자만 보면 원금 균등이 유리한 경우가 많지만, 월 현금흐름 안정성은 원리금 균등이 더 좋을 수 있습니다." },
      { question: "중도상환수수료도 포함되나요?", answer: "아니요. 현재 계산기는 기본 상환 구조만 계산하며 수수료와 부대비용은 포함하지 않습니다." }
    ],
    calculate(values) {
      const months = values.years * 12;
      const monthlyRate = values.rate / 100 / 12;
      let monthlyPayment = 0;
      let totalInterest = 0;
      let chartRows: ChartPoint[] = [];

      if (values.repaymentType === 1) {
        const firstPayment = equalPrincipalFirstPayment(values.principal, values.rate, values.years);
        const averagePayment = equalPrincipalAveragePayment(values.principal, values.rate, values.years);
        totalInterest = values.principal * monthlyRate * (months + 1) / 2;
        monthlyPayment = firstPayment;
        chartRows = [
          { name: "첫달상환", value: firstPayment },
          { name: "평균상환", value: averagePayment },
          { name: "총이자", value: totalInterest }
        ];
      } else if (values.repaymentType === 2) {
        monthlyPayment = values.principal * monthlyRate;
        totalInterest = monthlyPayment * months;
        chartRows = [
          { name: "월이자", value: monthlyPayment },
          { name: "만기원금", value: values.principal },
          { name: "총이자", value: totalInterest }
        ];
      } else {
        monthlyPayment = monthlyLoanPayment(values.principal, values.rate, values.years);
        totalInterest = monthlyPayment * months - values.principal;
        chartRows = [
          { name: "월상환", value: monthlyPayment },
          { name: "원금", value: values.principal },
          { name: "총이자", value: totalInterest }
        ];
      }

      return {
        headline: formatWon(monthlyPayment),
        subline: `${months.toLocaleString("ko-KR")}개월 기준 총 이자 ${formatWon(totalInterest)}`,
        rows: [
          { label: "대출금액", value: formatWon(values.principal) },
          { label: "상환기간", value: `${values.years}년` },
          { label: "연 금리", value: formatPercent(values.rate, 1) },
          { label: "첫 월 상환액", value: formatWon(monthlyPayment), tone: "strong" },
          { label: "총 이자", value: formatWon(totalInterest), tone: "strong" }
        ],
        chart: chartRows
      };
    }
  },
  {
    slug: "comprehensive-income-tax",
    title: "종합소득세 계산기",
    description: "과세표준을 기준으로 종합소득세 산출세액과 지방소득세를 계산합니다.",
    category: "세금",
    keywords: ["종합소득세 계산기", "종소세 계산기", "종합소득세율", "과세표준", "지방소득세"],
    badge: "소득세법 제55조 세율 반영",
    audience: "프리랜서, 사업자, 종합소득세 신고 전 사용자",
    fields: [
      { name: "taxBase", label: "종합소득 과세표준", type: "number", unit: "원", min: 0, max: 3000000000, step: 100000, defaultValue: 50000000 }
    ],
    guideTitle: "종합소득세 계산 기준",
    guide: [
      "이 계산기는 소득세법 제55조 세율표를 기준으로 종합소득 과세표준에 대한 산출세액을 계산합니다. 2026년 8월 27일 기준 확인한 법령 기준을 반영했습니다.",
      "입력값은 총수입이 아니라 각종 필요경비·소득공제 등을 반영한 뒤의 과세표준입니다. 따라서 실제 신고 직전 단계에서 세율표 적용용으로 사용하는 계산기입니다.",
      "실제 납부세액은 세액공제, 감면, 기납부세액, 가산세, 지방소득세, 중간예납 등 추가 요소에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "총매출이나 총급여가 아니라 과세표준을 넣어야 합니다.",
      "이 계산값은 산출세액 중심이며 결정세액과는 다를 수 있습니다.",
      "지방소득세는 일반적으로 산출세액의 10%를 별도로 봅니다."
    ],
    faqs: [
      { question: "매출만 넣어도 되나요?", answer: "아니요. 종합소득세 세율은 과세표준 기준이므로 필요경비와 공제를 반영한 뒤 금액을 넣어야 합니다." },
      { question: "지방소득세도 같이 계산되나요?", answer: "네. 현재 화면은 참고용으로 종합소득세 산출세액의 10%를 지방소득세로 함께 표시합니다." }
    ],
    calculate(values) {
      const tax = comprehensiveIncomeTax(values.taxBase);
      const localTax = tax * 0.1;
      const total = tax + localTax;
      return {
        headline: formatWon(total),
        subline: `종합소득세 ${formatWon(tax)} + 지방소득세 ${formatWon(localTax)}`,
        rows: [
          { label: "과세표준", value: formatWon(values.taxBase) },
          { label: "종합소득세 산출세액", value: formatWon(tax), tone: "strong" },
          { label: "지방소득세", value: formatWon(localTax) },
          { label: "합계 참고세액", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "국세", value: tax },
          { name: "지방세", value: localTax },
          { name: "합계", value: total }
        ]
      };
    }
  },
  {
    slug: "earned-income-tax",
    title: "근로소득세 계산기",
    description: "연간 총급여, 비과세, 부양가족, 추가 공제액으로 근로소득세와 지방소득세를 추정합니다.",
    category: "세금",
    keywords: ["근로소득세 계산기", "소득세 계산기", "월급 세금", "급여 소득세", "연봉 소득세", "근로소득공제"],
    badge: "근로소득공제·기본세율 반영",
    audience: "직장인, 급여 담당자, 연봉 협상 전 사용자",
    fields: [
      { name: "annualSalary", label: "연간 총 지급액", type: "number", unit: "원", min: 0, max: 1000000000, step: 1000000, defaultValue: 60000000 },
      { name: "taxFreeIncome", label: "연간 비과세 금액", type: "number", unit: "원", min: 0, max: 30000000, step: 100000, defaultValue: 2400000 },
      { name: "dependents", label: "기본공제 인원", type: "number", unit: "명", min: 1, max: 10, step: 1, defaultValue: 1 },
      { name: "pensionInsurance", label: "국민연금 등 공적연금 납입액", type: "number", unit: "원", min: 0, max: 30000000, step: 100000, defaultValue: 3000000 },
      { name: "otherIncomeDeduction", label: "기타 소득공제", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 0 },
      { name: "taxCredits", label: "세액공제·감면 합계", type: "number", unit: "원", min: 0, max: 50000000, step: 100000, defaultValue: 0 }
    ],
    guideTitle: "근로소득세 계산 기준",
    guide: [
      "총 지급액에서 비과세 금액을 뺀 총급여를 기준으로 근로소득공제를 적용하고, 기본공제와 입력한 소득공제를 차감해 과세표준을 계산합니다.",
      "산출세액은 종합소득세 기본세율을 적용하며, 근로소득세액공제와 사용자가 입력한 세액공제·감면을 차감해 결정세액을 추정합니다.",
      "실제 급여 원천징수는 간이세액표, 가족 수, 회사 입력 자료에 따라 월별로 달라질 수 있고 연말정산 때 확정됩니다."
    ],
    checkpoints: [
      "연봉 전체가 아니라 비과세를 제외한 총급여가 세금 계산의 출발점입니다.",
      "기본공제 인원은 본인을 포함해 입력하세요.",
      "이 계산기는 근로소득 중심의 추정치이며 사업·금융·연금소득 합산은 반영하지 않습니다."
    ],
    faqs: [
      { question: "월급명세서의 소득세와 정확히 같나요?", answer: "아니요. 월별 원천징수는 간이세액표로 걷고, 연말정산에서 실제 공제 자료를 반영해 확정됩니다." },
      { question: "기타 소득공제에는 무엇을 넣나요?", answer: "건강보험·고용보험 부담분, 주택자금, 신용카드 소득공제처럼 과세표준 전에 차감되는 항목을 합산해 넣으면 됩니다." }
    ],
    calculate(values) {
      const grossPay = Math.max(values.annualSalary - values.taxFreeIncome, 0);
      const workDeduction = earnedIncomeDeduction(grossPay);
      const earnedIncomeAmount = Math.max(grossPay - workDeduction, 0);
      const personalDeduction = Math.max(Math.floor(values.dependents), 1) * 1500000;
      const incomeDeductions = personalDeduction + values.pensionInsurance + values.otherIncomeDeduction;
      const taxBase = Math.max(earnedIncomeAmount - incomeDeductions, 0);
      const calculatedTax = comprehensiveIncomeTax(taxBase);
      const earnedCredit = earnedIncomeTaxCredit(calculatedTax, grossPay);
      const incomeTax = Math.max(calculatedTax - earnedCredit - values.taxCredits, 0);
      const localTax = incomeTax * 0.1;
      const totalTax = incomeTax + localTax;

      return {
        headline: formatWon(totalTax),
        subline: `결정 소득세 ${formatWon(incomeTax)} + 지방소득세 ${formatWon(localTax)}`,
        rows: [
          { label: "총급여", value: formatWon(grossPay) },
          { label: "근로소득공제", value: formatWon(workDeduction) },
          { label: "근로소득금액", value: formatWon(earnedIncomeAmount) },
          { label: "소득공제 합계", value: formatWon(incomeDeductions), tone: "strong" },
          { label: "과세표준", value: formatWon(taxBase) },
          { label: "산출세액", value: formatWon(calculatedTax) },
          { label: "근로소득세액공제", value: formatWon(earnedCredit) },
          { label: "소득세·지방세 합계", value: formatWon(totalTax), tone: "strong" }
        ],
        chart: [
          { name: "산출세액", value: calculatedTax },
          { name: "세액공제", value: earnedCredit + values.taxCredits },
          { name: "결정세액", value: totalTax }
        ]
      };
    }
  },
  {
    slug: "year-end-tax-settlement",
    title: "연말정산 환급액 계산기",
    description: "총급여, 카드 사용액, 의료·교육·기부·연금계좌, 기납부세액으로 연말정산 환급·추가납부액을 추정합니다.",
    category: "세금",
    keywords: ["연말정산 계산기", "연말정산 환급액 계산기", "연말정산 환급", "연말정산 미리보기", "소득공제", "세액공제", "13월의 월급"],
    badge: "주요 소득·세액공제 반영",
    audience: "직장인, 연말정산 준비 사용자",
    fields: [
      { name: "grossPay", label: "총급여", type: "number", unit: "원", min: 0, max: 1000000000, step: 1000000, defaultValue: 60000000 },
      { name: "dependents", label: "기본공제 인원", type: "number", unit: "명", min: 1, max: 10, step: 1, defaultValue: 1 },
      { name: "pensionInsurance", label: "공적연금 납입액", type: "number", unit: "원", min: 0, max: 30000000, step: 100000, defaultValue: 3000000 },
      { name: "healthEmploymentInsurance", label: "건강·고용보험료", type: "number", unit: "원", min: 0, max: 30000000, step: 100000, defaultValue: 2500000 },
      { name: "creditCard", label: "신용카드 사용액", type: "number", unit: "원", min: 0, max: 300000000, step: 100000, defaultValue: 12000000 },
      { name: "checkCash", label: "체크카드·현금영수증", type: "number", unit: "원", min: 0, max: 300000000, step: 100000, defaultValue: 6000000 },
      { name: "marketTransit", label: "전통시장·대중교통", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 2000000 },
      { name: "medicalExpense", label: "의료비", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 1500000 },
      { name: "educationExpense", label: "교육비", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 0 },
      { name: "donation", label: "기부금", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 0 },
      { name: "pensionSaving", label: "연금저축 납입액", type: "number", unit: "원", min: 0, max: 6000000, step: 100000, defaultValue: 4000000 },
      { name: "irp", label: "IRP 납입액", type: "number", unit: "원", min: 0, max: 9000000, step: 100000, defaultValue: 3000000 },
      { name: "withheldTax", label: "이미 낸 소득세", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 2500000 }
    ],
    guideTitle: "연말정산 추정 기준",
    guide: [
      "연말정산은 총급여에서 근로소득공제와 각종 소득공제를 뺀 과세표준에 기본세율을 적용하고, 다시 세액공제를 차감해 결정세액을 확정하는 절차입니다.",
      "이 계산기는 기본공제, 공적연금·보험료, 신용카드 등 사용액 소득공제, 의료비·교육비·기부금·연금계좌 세액공제처럼 자주 쓰는 항목을 빠르게 반영합니다.",
      "간소화 자료의 세부 한도, 부양가족 요건, 월세·주택자금·자녀세액공제 등은 단순화했으므로 홈택스 최종 결과와 차이가 날 수 있습니다."
    ],
    checkpoints: [
      "총급여의 25%를 넘는 카드 사용액부터 신용카드 등 소득공제가 생깁니다.",
      "세액공제는 결정세액을 넘어서 환급을 만들지는 못합니다.",
      "이미 낸 소득세가 결정세액보다 크면 환급, 작으면 추가납부로 봅니다."
    ],
    faqs: [
      { question: "지방소득세 환급도 포함되나요?", answer: "결과의 환급·추가납부는 소득세 중심이며, 지방소득세는 결정세액 안내에 별도로 표시합니다." },
      { question: "월세 세액공제도 계산되나요?", answer: "현재는 주요 공제 중심입니다. 월세, 주택자금, 자녀세액공제는 기타 세액공제에 해당하는 금액만큼 기납부세액과 비교해 별도로 반영해 보세요." }
    ],
    calculate(values) {
      const workDeduction = earnedIncomeDeduction(values.grossPay);
      const earnedIncomeAmount = Math.max(values.grossPay - workDeduction, 0);
      const personalDeduction = Math.max(Math.floor(values.dependents), 1) * 1500000;
      const cardDeduction = creditCardIncomeDeduction(values.grossPay, values.creditCard, values.checkCash, values.marketTransit);
      const incomeDeductions = personalDeduction + values.pensionInsurance + values.healthEmploymentInsurance + cardDeduction;
      const taxBase = Math.max(earnedIncomeAmount - incomeDeductions, 0);
      const calculatedTax = comprehensiveIncomeTax(taxBase);
      const earnedCredit = earnedIncomeTaxCredit(calculatedTax, values.grossPay);
      const medicalCredit = Math.max(values.medicalExpense - values.grossPay * 0.03, 0) * 0.15;
      const educationCredit = values.educationExpense * 0.15;
      const donationCredit = values.donation * 0.15;
      const pensionApplied = Math.min(Math.min(values.pensionSaving, 6000000) + values.irp, 9000000);
      const pensionCredit = pensionApplied * (values.grossPay <= 55000000 ? 0.165 : 0.132);
      const taxCredits = earnedCredit + medicalCredit + educationCredit + donationCredit + pensionCredit;
      const incomeTax = Math.max(calculatedTax - taxCredits, 0);
      const localTax = incomeTax * 0.1;
      const refund = values.withheldTax - incomeTax;

      return {
        headline: refund >= 0 ? `${formatWon(refund)} 환급 예상` : `${formatWon(Math.abs(refund))} 추가납부 예상`,
        subline: `결정 소득세 ${formatWon(incomeTax)} · 지방소득세 참고 ${formatWon(localTax)}`,
        rows: [
          { label: "근로소득공제", value: formatWon(workDeduction) },
          { label: "신용카드 등 소득공제", value: formatWon(cardDeduction), tone: "strong" },
          { label: "소득공제 합계", value: formatWon(incomeDeductions) },
          { label: "과세표준", value: formatWon(taxBase) },
          { label: "산출세액", value: formatWon(calculatedTax) },
          { label: "세액공제 합계", value: formatWon(taxCredits), tone: "strong" },
          { label: "결정 소득세", value: formatWon(incomeTax), tone: "strong" },
          { label: "환급·추가납부", value: refund >= 0 ? formatWon(refund) : `-${formatWon(Math.abs(refund))}`, tone: "strong" }
        ],
        chart: [
          { name: "산출세액", value: calculatedTax },
          { name: "세액공제", value: taxCredits },
          { name: refund >= 0 ? "환급" : "추가납부", value: Math.abs(refund) }
        ]
      };
    }
  },
  {
    slug: "inheritance-tax",
    title: "상속세 계산기",
    description: "상속재산, 채무·장례비, 사전증여, 일괄공제·배우자공제로 상속세와 신고세액공제를 추정합니다.",
    category: "세금",
    keywords: ["상속세 계산기", "상속세율", "상속공제", "배우자공제", "일괄공제", "상속세 과세표준"],
    badge: "상속세 누진세율 반영",
    audience: "상속 준비 가족, 세무 상담 전 사용자",
    fields: [
      { name: "estateValue", label: "상속재산가액", type: "number", unit: "원", min: 0, max: 100000000000, step: 10000000, defaultValue: 2000000000 },
      { name: "debtsAndExpenses", label: "채무·공과금·장례비", type: "number", unit: "원", min: 0, max: 50000000000, step: 1000000, defaultValue: 200000000 },
      { name: "priorGifts", label: "상속재산 가산 사전증여", type: "number", unit: "원", min: 0, max: 50000000000, step: 1000000, defaultValue: 0 },
      { name: "lumpSumDeduction", label: "일괄공제·기초공제 등", type: "number", unit: "원", min: 0, max: 5000000000, step: 1000000, defaultValue: 500000000 },
      { name: "spouseDeduction", label: "배우자 상속공제", type: "number", unit: "원", min: 0, max: 3000000000, step: 1000000, defaultValue: 500000000 },
      { name: "otherDeduction", label: "금융재산 등 기타 공제", type: "number", unit: "원", min: 0, max: 5000000000, step: 1000000, defaultValue: 0 }
    ],
    guideTitle: "상속세 계산 기준",
    guide: [
      "상속세는 상속재산에서 채무·공과금·장례비 등을 차감하고 사전증여재산을 더한 뒤, 상속공제를 적용해 과세표준을 산정합니다.",
      "상속세율은 과세표준 1억원 이하 10%부터 30억원 초과 50%까지의 초과누진세율이며, 이 계산기는 누진공제 방식으로 산출세액을 계산합니다.",
      "배우자공제, 금융재산공제, 동거주택상속공제, 가업상속공제, 세대생략 할증, 연부연납 등은 요건이 복잡하므로 입력한 공제액 기준의 상담 전 추정치로 활용하세요."
    ],
    checkpoints: [
      "사망일이 속하는 달의 말일부터 일반적으로 6개월 이내 신고해야 합니다.",
      "일괄공제 5억원과 배우자공제는 적용 요건과 실제 상속분을 함께 확인해야 합니다.",
      "신고기한 내 신고하면 산출세액에서 신고세액공제 3%를 적용하는 구조로 추정했습니다."
    ],
    faqs: [
      { question: "상속재산이 10억원이면 무조건 세금이 없나요?", answer: "배우자 유무, 채무, 사전증여, 공제 요건에 따라 달라집니다. 기본 예시는 일괄공제와 배우자공제를 직접 조정하도록 만들었습니다." },
      { question: "배우자공제는 자동으로 계산되나요?", answer: "아니요. 실제 배우자가 상속받은 금액과 법정 한도 판단이 필요해 입력값으로 받습니다." }
    ],
    calculate(values) {
      const taxableEstate = Math.max(values.estateValue - values.debtsAndExpenses + values.priorGifts, 0);
      const deductions = values.lumpSumDeduction + values.spouseDeduction + values.otherDeduction;
      const taxBase = Math.max(taxableEstate - deductions, 0);
      const calculatedTax = inheritanceTax(taxBase);
      const filingCredit = calculatedTax * 0.03;
      const finalTax = Math.max(calculatedTax - filingCredit, 0);

      return {
        headline: formatWon(finalTax),
        subline: `산출세액 ${formatWon(calculatedTax)} - 신고세액공제 ${formatWon(filingCredit)}`,
        rows: [
          { label: "상속세 과세가액", value: formatWon(taxableEstate), tone: "strong" },
          { label: "상속공제 합계", value: formatWon(deductions), tone: "strong" },
          { label: "상속세 과세표준", value: formatWon(taxBase) },
          { label: "상속세 산출세액", value: formatWon(calculatedTax) },
          { label: "신고세액공제 3%", value: formatWon(filingCredit) },
          { label: "예상 납부 상속세", value: formatWon(finalTax), tone: "strong" }
        ],
        chart: [
          { name: "과세가액", value: taxableEstate },
          { name: "공제", value: deductions },
          { name: "납부세액", value: finalTax }
        ]
      };
    }
  },
  {
    slug: "capital-gains-tax",
    title: "양도소득세 계산기",
    description: "양도가액, 취득가액, 필요경비와 공제 항목을 입력해 양도소득세와 지방소득세를 간이 추정합니다.",
    category: "세금",
    keywords: ["양도소득세 계산기", "양도세 계산기", "양도차익 계산", "부동산 양도세", "양도소득세율"],
    badge: "일반 누진세율 간이 추정",
    audience: "부동산·자산 매도 전 예상 세액을 확인하려는 사용자",
    fields: [
      {
        name: "assetType",
        label: "자산 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "부동산 일반 참고", value: 0 },
          { label: "1세대 1주택 검토", value: 1 },
          { label: "다주택·주택 중과 검토", value: 2 },
          { label: "토지·기타자산 참고", value: 3 }
        ],
        help: "자산 유형은 결과 안내용이며 비과세·중과 여부를 자동 판정하지 않습니다."
      },
      { name: "transferPrice", label: "양도가액", type: "number", unit: "원", min: 0, max: 100000000000, step: 1000000, defaultValue: 1000000000 },
      { name: "acquisitionPrice", label: "취득가액", type: "number", unit: "원", min: 0, max: 100000000000, step: 1000000, defaultValue: 600000000 },
      { name: "necessaryExpenses", label: "필요경비", type: "number", unit: "원", min: 0, max: 30000000000, step: 100000, defaultValue: 30000000, help: "취득·양도 관련 수수료, 자본적 지출 등 증빙 가능한 필요경비를 입력합니다." },
      { name: "holdingYears", label: "보유기간", type: "number", unit: "년", min: 0, max: 100, step: 1, defaultValue: 5 },
      { name: "longTermDeductionRate", label: "장기보유특별공제율", type: "number", unit: "%", min: 0, max: 80, step: 1, defaultValue: 0, help: "적용 요건을 확인한 뒤 직접 입력합니다. 자동으로 공제율을 판정하지 않습니다." },
      { name: "nonTaxableGain", label: "비과세·감면 적용 양도차익", type: "number", unit: "원", min: 0, max: 100000000000, step: 1000000, defaultValue: 0, help: "비과세 또는 감면 요건을 확인한 경우에만 해당 금액을 입력합니다." },
      { name: "basicDeduction", label: "양도소득 기본공제", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 2500000, help: "양도소득 기본공제는 자산별·연도별 적용 여부를 확인하세요." }
    ],
    guideTitle: "양도소득세 간이 계산 기준",
    guide: [
      "양도차익은 양도가액에서 취득가액과 증빙 가능한 필요경비를 뺀 금액으로 단순 계산합니다.",
      "양도소득금액은 양도차익에서 사용자가 입력한 장기보유특별공제와 비과세·감면 적용 금액을 차감한 뒤, 기본공제를 빼 과세표준을 추정합니다.",
      "과세표준에는 소득세법상 일반 누진세율을 적용하고 지방소득세는 국세의 10%로 별도 표시합니다. 세율 근거는 국가법령정보센터 소득세법 제104조를 확인하세요.",
      "1세대 1주택 비과세, 다주택 중과, 조정대상지역, 단기보유, 토지·주식 등 자산별 세율과 감면은 요건이 복잡하므로 이 계산기는 해당 여부를 자동 판정하지 않습니다."
    ],
    checkpoints: [
      "양도가액·취득가액이 계약서 기준인지 확인",
      "필요경비에 포함할 수 있는 항목의 증빙 준비",
      "장기보유특별공제율과 비과세·감면 금액을 별도로 확인",
      "1세대1주택·다주택·단기보유 중과 여부를 세무 기준으로 재확인"
    ],
    faqs: [
      { question: "1세대 1주택이면 자동으로 세금이 0원이 되나요?", answer: "아니요. 보유·거주기간, 양도가액, 주택 범위와 시점별 요건을 함께 확인해야 하므로 이 계산기는 비과세 여부를 자동 판정하지 않습니다." },
      { question: "장기보유특별공제율을 자동으로 계산하나요?", answer: "아니요. 자산 유형과 보유·거주 요건에 따라 달라질 수 있어 적용 가능한 공제율을 확인한 뒤 직접 입력하도록 구성했습니다." },
      { question: "실제 신고세액과 같은가요?", answer: "아니요. 기본 누진세율 중심의 간이 추정치입니다. 중과세율, 감면, 예정신고, 다른 양도소득, 세액공제와 가산세는 별도 검토가 필요합니다." }
    ],
    calculate(values) {
      const transferPrice = Math.max(values.transferPrice || 0, 0);
      const acquisitionPrice = Math.max(values.acquisitionPrice || 0, 0);
      const necessaryExpenses = Math.max(values.necessaryExpenses || 0, 0);
      const holdingYears = Math.max(values.holdingYears || 0, 0);
      const longTermRate = Math.min(Math.max(values.longTermDeductionRate || 0, 0), 80);
      const nonTaxableGain = Math.max(values.nonTaxableGain || 0, 0);
      const basicDeduction = Math.max(values.basicDeduction || 0, 0);
      const transferGain = Math.max(transferPrice - acquisitionPrice - necessaryExpenses, 0);
      const longTermDeduction = Math.min(transferGain, transferGain * (longTermRate / 100));
      const taxableGain = Math.max(transferGain - longTermDeduction - nonTaxableGain, 0);
      const taxBase = Math.max(taxableGain - basicDeduction, 0);
      const nationalTax = comprehensiveIncomeTax(taxBase);
      const localTax = nationalTax * 0.1;
      const totalTax = nationalTax + localTax;
      const assetTypeLabels = ["부동산 일반 참고", "1세대 1주택 검토", "다주택·주택 중과 검토", "토지·기타자산 참고"];
      return {
        headline: formatWon(totalTax),
        subline: `${assetTypeLabels[Math.round(values.assetType || 0)] || assetTypeLabels[0]} · 양도소득세 ${formatWon(nationalTax)} + 지방소득세 ${formatWon(localTax)}`,
        rows: [
          { label: "양도차익", value: formatWon(transferGain), tone: "strong" },
          { label: "보유기간", value: `${holdingYears}년` },
          { label: "장기보유특별공제", value: `${formatWon(longTermDeduction)} (${longTermRate}%)` },
          { label: "비과세·감면 적용액", value: formatWon(nonTaxableGain) },
          { label: "양도소득 과세표준", value: formatWon(taxBase) },
          { label: "양도소득세", value: formatWon(nationalTax), tone: "strong" },
          { label: "지방소득세", value: formatWon(localTax) },
          { label: "합계 참고세액", value: formatWon(totalTax), tone: "strong" }
        ],
        chart: [
          { name: "양도차익", value: transferGain },
          { name: "공제·감면", value: longTermDeduction + nonTaxableGain + basicDeduction },
          { name: "국세", value: nationalTax },
          { name: "지방세", value: localTax }
        ]
      };
    }
  },
  {
    slug: "loan-dsr",
    title: "대출 DSR/LTV 계산기",
    description: "연소득, 주택가격, 금리, 만기로 대출 가능성과 원리금 균등상환액을 시뮬레이션합니다.",
    category: "금융",
    keywords: ["DSR 계산기", "LTV 계산기", "주담대 한도"],
    badge: "규제 한도 시뮬레이션",
    audience: "주택 구매 예정자, 대출 상담 전 사용자",
    fields: [
      { name: "income", label: "연소득", type: "number", unit: "원", min: 10000000, max: 500000000, step: 1000000, defaultValue: 70000000 },
      { name: "homePrice", label: "주택가격", type: "number", unit: "원", min: 50000000, max: 3000000000, step: 10000000, defaultValue: 600000000 },
      { name: "loan", label: "희망 대출금", type: "number", unit: "원", min: 10000000, max: 2000000000, step: 10000000, defaultValue: 300000000 },
      { name: "rate", label: "연 금리", type: "number", unit: "%", min: 0.1, max: 15, step: 0.1, defaultValue: 4.2 },
      { name: "years", label: "대출 기간", type: "number", unit: "년", min: 1, max: 40, step: 1, defaultValue: 30 },
      { name: "dsrLimit", label: "DSR 기준", type: "number", unit: "%", min: 20, max: 70, step: 1, defaultValue: 40 },
      { name: "ltvLimit", label: "LTV 기준", type: "number", unit: "%", min: 20, max: 90, step: 1, defaultValue: 70 }
    ],
    guideTitle: "DSR과 LTV 핵심",
    guide: [
      "DSR은 연소득 대비 모든 대출의 연간 원리금 상환액 비율입니다. LTV는 담보가치 대비 대출금 비율입니다. 주택담보대출 심사에서는 두 규제가 동시에 작동하므로 둘 중 더 낮은 한도가 실질적인 제약이 됩니다.",
      "원리금 균등상환은 매월 같은 금액을 갚는 방식입니다. 초기에는 이자 비중이 높고 시간이 지날수록 원금 비중이 커집니다.",
      "실제 대출 가능액은 지역, 주택 보유 수, 차주 단위 DSR, 스트레스 금리, 기존 대출, 금융기관 심사 기준에 따라 달라질 수 있습니다. 이 계산기는 상담 전 빠른 시뮬레이션 용도입니다."
    ],
    checkpoints: [
      "실무에서는 DSR과 LTV 중 더 보수적인 한도가 실제 제약이 됩니다.",
      "기존 대출 원리금이 있으면 DSR 여력이 더 줄어듭니다.",
      "은행 심사 시 스트레스 금리와 담보평가가 추가 반영될 수 있습니다."
    ],
    faqs: [
      { question: "기존 대출은 반영되나요?", answer: "현재 버전은 희망 대출만 기준으로 계산합니다. 기존 대출 연간 원리금이 있으면 DSR 여유 한도에서 빼고 보세요." },
      { question: "LTV 한도만 맞으면 대출이 가능한가요?", answer: "아니요. DSR, DTI, 스트레스 금리, 담보 평가, 은행 내부 심사가 함께 적용됩니다." }
    ],
    calculate(values) {
      const monthly = monthlyLoanPayment(values.loan, values.rate, values.years);
      const yearlyPay = monthly * 12;
      const dsr = yearlyPay / values.income * 100;
      const ltv = values.loan / values.homePrice * 100;
      const ltvCap = values.homePrice * values.ltvLimit / 100;
      const dsrMonthlyCap = values.income * values.dsrLimit / 100 / 12;
      const dsrCap = values.loan * (dsrMonthlyCap / monthly);
      const practicalCap = Math.min(ltvCap, dsrCap);
      return {
        headline: formatWon(monthly),
        subline: `DSR ${formatPercent(dsr, 1)}, LTV ${formatPercent(ltv, 1)}`,
        rows: [
          { label: "월 상환액", value: formatWon(monthly), tone: "strong" },
          { label: "연 상환액", value: formatWon(yearlyPay) },
          { label: "DSR", value: formatPercent(dsr, 1) },
          { label: "LTV", value: formatPercent(ltv, 1) },
          { label: "규제 기준 추정 한도", value: formatWon(practicalCap), tone: "strong" }
        ],
        chart: [
          { name: "희망대출", value: values.loan },
          { name: "LTV한도", value: ltvCap },
          { name: "DSR한도", value: dsrCap }
        ]
      };
    }
  },
  {
    slug: "apr-calculator",
    title: "APR 계산기",
    description: "대출금, 명목금리, 기간, 수수료를 입력해 월 상환액과 실질 연이율(APR)을 추정합니다.",
    category: "금융",
    keywords: ["APR 계산기", "실질 연이율 계산", "대출 수수료 포함 금리", "연간 퍼센트율", "대출 실제 비용"],
    badge: "실질 금리",
    audience: "대출 조건을 비교하는 사용자, 수수료 포함 실제 금리를 확인하려는 사용자",
    fields: [
      { name: "principal", label: "대출금", type: "number", unit: "원", min: 1000000, max: 2000000000, step: 1000000, defaultValue: 50000000 },
      { name: "annualRate", label: "명목 연금리", type: "number", unit: "%", min: 0, max: 30, step: 0.1, defaultValue: 5.5 },
      { name: "years", label: "대출 기간", type: "number", unit: "년", min: 1, max: 40, step: 1, defaultValue: 5 },
      { name: "originationFee", label: "취급·중개 수수료", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 500000 },
      { name: "otherFees", label: "기타 비용", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 100000 }
    ],
    guideTitle: "APR 계산 기준",
    guide: [
      "APR은 명목 이자율뿐 아니라 대출 실행 시 부담하는 수수료와 기타 비용까지 반영한 실질 연이율입니다.",
      "이 계산기는 원리금균등 상환액을 먼저 계산한 뒤, 실제 수령액(대출금에서 수수료를 차감한 금액)을 기준으로 월 내부수익률을 역산해 APR을 추정합니다.",
      "금융기관의 APR 산정 방식은 비용 포함 범위와 일수 계산 방식에 따라 달라질 수 있으므로, 여러 대출 조건을 비교하는 참고값으로 활용하세요."
    ],
    checkpoints: [
      "수수료가 높을수록 명목금리보다 APR이 높게 나옵니다.",
      "대출 기간이 짧으면 같은 수수료도 APR에 더 크게 반영됩니다.",
      "금융기관 공시 APR과는 비용 포함 기준이 다를 수 있습니다."
    ],
    faqs: [
      { question: "APR과 명목금리는 무엇이 다른가요?", answer: "명목금리는 이자율만 보는 값이고, APR은 수수료와 기타 비용까지 포함해 실제 부담률을 연율로 환산한 값입니다." },
      { question: "수수료가 0원이면 APR은 어떻게 되나요?", answer: "수수료가 없고 원리금균등 상환 기준이라면 APR은 명목금리와 거의 비슷하게 계산됩니다." }
    ],
    calculate(values) {
      const months = Math.max(values.years * 12, 1);
      const monthlyPayment = monthlyLoanPayment(values.principal, values.annualRate, values.years);
      const fees = Math.max(values.originationFee + values.otherFees, 0);
      const totalPayment = monthlyPayment * months;
      const totalInterest = totalPayment - values.principal;
      const apr = estimateApr(values.principal, monthlyPayment, months, fees);

      return {
        headline: formatPercent(apr, 2),
        subline: `월 상환액 ${formatWon(monthlyPayment)} · 총 비용 ${formatWon(totalInterest + fees)}`,
        rows: [
          { label: "실질 연이율(APR)", value: formatPercent(apr, 2), tone: "strong" },
          { label: "명목 연금리", value: formatPercent(values.annualRate, 2) },
          { label: "월 상환액", value: formatWon(monthlyPayment), tone: "strong" },
          { label: "총 이자", value: formatWon(totalInterest) },
          { label: "수수료 합계", value: formatWon(fees), tone: "strong" },
          { label: "총 대출 비용", value: formatWon(totalInterest + fees), tone: "strong" }
        ],
        chart: [
          { name: "원금", value: values.principal },
          { name: "이자", value: totalInterest },
          { name: "수수료", value: fees }
        ]
      };
    }
  },
  {
    slug: "inflation-calculator",
    title: "인플레이션 계산기",
    description: "현재 금액, 물가상승률, 기간을 입력해 미래 필요 금액과 구매력 변화를 계산합니다.",
    category: "금융",
    keywords: ["인플레이션 계산기", "물가상승률 계산", "화폐 가치 계산", "구매력 계산", "미래 가격 계산"],
    badge: "구매력 변화",
    audience: "생활비와 목표자금을 장기 계획하는 사용자, 물가 상승 영향을 확인하려는 사용자",
    fields: [
      { name: "currentAmount", label: "현재 금액", type: "number", unit: "원", min: 1000, max: 10000000000, step: 10000, defaultValue: 1000000 },
      { name: "inflationRate", label: "연 물가상승률", type: "number", unit: "%", min: -10, max: 30, step: 0.1, defaultValue: 3 },
      { name: "years", label: "기간", type: "number", unit: "년", min: 1, max: 100, step: 1, defaultValue: 10 }
    ],
    guideTitle: "인플레이션 계산 기준",
    guide: [
      "인플레이션은 시간이 지나며 같은 돈으로 살 수 있는 상품과 서비스의 양이 줄어드는 현상입니다.",
      "이 계산기는 현재 금액에 연 물가상승률을 복리로 적용해 미래에 같은 구매력을 유지하려면 얼마가 필요한지 추정합니다.",
      "실제 물가상승률은 품목, 지역, 기간에 따라 달라지므로 장기 예산과 목표자금 계획의 민감도 분석용으로 활용하세요."
    ],
    checkpoints: [
      "장기 계획에서는 작은 물가상승률 차이도 미래 금액을 크게 바꿉니다.",
      "교육비, 의료비, 주거비처럼 특정 품목은 평균 물가보다 빠르게 오를 수 있습니다.",
      "마이너스 물가상승률을 입력하면 디플레이션 상황도 가정할 수 있습니다."
    ],
    faqs: [
      { question: "현재 100만원이 10년 뒤 얼마의 가치가 되나요?", answer: "물가상승률에 따라 달라집니다. 예를 들어 연 3%라면 10년 뒤 같은 구매력에는 약 134만원이 필요합니다." },
      { question: "미래 구매력은 어떻게 계산하나요?", answer: "현재 금액을 물가상승률로 할인해 미래 시점의 실질 구매력으로 환산합니다." }
    ],
    calculate(values) {
      const factor = (1 + values.inflationRate / 100) ** values.years;
      const futureCost = values.currentAmount * factor;
      const purchasingPower = factor === 0 ? 0 : values.currentAmount / factor;
      const lostPower = values.currentAmount - purchasingPower;

      return {
        headline: formatWon(futureCost),
        subline: `${values.years.toLocaleString("ko-KR")}년 뒤 같은 구매력에 필요한 금액`,
        rows: [
          { label: "현재 금액", value: formatWon(values.currentAmount) },
          { label: "연 물가상승률", value: formatPercent(values.inflationRate, 1), tone: "strong" },
          { label: "미래 필요 금액", value: formatWon(futureCost), tone: "strong" },
          { label: "미래 시점 구매력", value: formatWon(purchasingPower), tone: "strong" },
          { label: "구매력 감소분", value: formatWon(lostPower) }
        ],
        chart: [
          { name: "현재금액", value: values.currentAmount },
          { name: "미래필요", value: futureCost },
          { name: "실질구매력", value: purchasingPower }
        ]
      };
    }
  },
  {
    slug: "money-value-calculator",
    title: "화폐가치 계산기",
    description: "기준 금액, 기준연도, 대상연도, 연 물가상승률을 입력해 과거·현재·미래 화폐가치를 환산합니다.",
    category: "금융",
    keywords: ["화폐가치 계산기", "돈 가치 계산기", "물가상승률 화폐가치", "과거 돈 현재 가치", "현재 돈 미래 가치", "구매력 계산"],
    badge: "돈의 시간가치",
    audience: "과거 가격을 현재 가치로 비교하거나, 현재 목표 금액의 미래 구매력을 확인하려는 사용자",
    fields: [
      { name: "baseAmount", label: "기준 금액", type: "number", unit: "원", min: 100, max: 100000000000, step: 10000, defaultValue: 1000000 },
      { name: "baseYear", label: "기준연도", type: "number", unit: "년", min: 1950, max: 2100, step: 1, defaultValue: 2026 },
      { name: "targetYear", label: "대상연도", type: "number", unit: "년", min: 1950, max: 2100, step: 1, defaultValue: 2036 },
      { name: "inflationRate", label: "연 물가상승률", type: "number", unit: "%", min: -10, max: 30, step: 0.1, defaultValue: 3 }
    ],
    guideTitle: "화폐가치 계산 기준",
    guide: [
      "화폐가치는 물가 변화에 따라 같은 금액으로 살 수 있는 상품과 서비스의 양이 달라지는 개념입니다.",
      "기준연도보다 대상연도가 미래라면 기준 금액에 물가상승률을 복리로 적용해 같은 구매력을 유지하는 데 필요한 금액을 계산합니다.",
      "기준연도보다 대상연도가 과거라면 물가상승률로 할인해 당시 구매력 기준 금액을 추정합니다."
    ],
    checkpoints: [
      "입력한 물가상승률은 사용자가 가정한 평균값입니다. 실제 소비자물가지수와는 다를 수 있습니다.",
      "교육비, 의료비, 주거비처럼 특정 지출 항목은 평균 물가보다 더 빠르게 변할 수 있습니다.",
      "기간이 길수록 작은 물가상승률 차이도 결과 금액을 크게 바꿉니다."
    ],
    faqs: [
      { question: "과거 돈을 현재 가치로 계산할 수 있나요?", answer: "네. 기준연도를 과거 연도, 대상연도를 현재 연도로 입력하면 물가상승률을 반영한 현재 가치 추정액을 볼 수 있습니다." },
      { question: "현재 돈의 미래 가치는 어떻게 보나요?", answer: "기준연도를 현재, 대상연도를 미래로 입력하면 같은 구매력을 유지하기 위해 필요한 미래 금액과 구매력 감소분을 확인할 수 있습니다." }
    ],
    calculate(values) {
      const years = values.targetYear - values.baseYear;
      const factor = (1 + values.inflationRate / 100) ** Math.abs(years);
      const convertedValue = years >= 0
        ? values.baseAmount * factor
        : factor === 0
          ? 0
          : values.baseAmount / factor;
      const purchasingPowerChange = convertedValue - values.baseAmount;
      const direction = years > 0 ? "뒤" : years < 0 ? "전" : "현재";
      const periodText = years === 0 ? "같은 연도" : `${Math.abs(years).toLocaleString("ko-KR")}년 ${direction}`;
      const equivalentLabel = years >= 0 ? "대상연도 필요 금액" : "대상연도 환산 금액";

      return {
        headline: formatWon(convertedValue),
        subline: `${values.baseYear.toLocaleString("ko-KR")}년 ${formatWon(values.baseAmount)}의 ${values.targetYear.toLocaleString("ko-KR")}년 기준 가치`,
        rows: [
          { label: "기준 금액", value: formatWon(values.baseAmount) },
          { label: "계산 기간", value: periodText, tone: "strong" },
          { label: "연 물가상승률", value: formatPercent(values.inflationRate, 1), tone: "strong" },
          { label: equivalentLabel, value: formatWon(convertedValue), tone: "strong" },
          { label: years >= 0 ? "증가한 필요 금액" : "할인된 금액 차이", value: formatWon(purchasingPowerChange) }
        ],
        chart: [
          { name: "기준금액", value: values.baseAmount },
          { name: "환산가치", value: convertedValue },
          { name: "차이", value: Math.abs(purchasingPowerChange) }
        ]
      };
    }
  },
  {
    slug: "roi-calculator",
    title: "ROI 계산기",
    description: "투자금, 회수금, 추가 수익과 비용을 입력해 투자수익률과 연환산 수익률을 계산합니다.",
    category: "금융",
    keywords: ["ROI 계산기", "투자수익률 계산기", "수익률 계산", "연환산 수익률", "투자 성과 분석"],
    badge: "투자수익률",
    audience: "투자 성과를 비교하는 사용자, 프로젝트 수익성을 빠르게 확인하려는 사용자",
    fields: [
      { name: "initialInvestment", label: "초기 투자금", type: "number", unit: "원", min: 0, max: 10000000000, step: 100000, defaultValue: 10000000 },
      { name: "endingValue", label: "최종 평가액", type: "number", unit: "원", min: 0, max: 10000000000, step: 100000, defaultValue: 13000000 },
      { name: "additionalIncome", label: "배당·임대 등 추가 수익", type: "number", unit: "원", min: 0, max: 10000000000, step: 10000, defaultValue: 500000 },
      { name: "totalCosts", label: "수수료·세금·유지비", type: "number", unit: "원", min: 0, max: 10000000000, step: 10000, defaultValue: 200000 },
      { name: "years", label: "투자 기간", type: "number", unit: "년", min: 0.1, max: 50, step: 0.1, defaultValue: 2 }
    ],
    guideTitle: "ROI 계산 기준",
    guide: [
      "ROI는 투자금 대비 순이익 비율을 뜻합니다. 최종 평가액과 추가 수익을 더하고, 초기 투자금과 비용을 뺀 순이익을 초기 투자금으로 나눠 계산합니다.",
      "투자 기간이 서로 다르면 단순 ROI만으로 비교하기 어렵기 때문에, 이 계산기는 연환산 수익률도 함께 보여줍니다.",
      "주식, 부동산, 사업 프로젝트처럼 성격이 다른 투자도 같은 틀로 비교할 수 있지만 위험도와 현금흐름 시점은 별도로 봐야 합니다."
    ],
    checkpoints: [
      "세금과 수수료를 빼야 실제 ROI에 가까워집니다.",
      "기간이 다른 투자는 연환산 수익률을 함께 비교하세요.",
      "ROI가 높아도 변동성·유동성·손실 가능성은 별도 판단이 필요합니다."
    ],
    faqs: [
      { question: "ROI는 어떻게 계산하나요?", answer: "순이익을 초기 투자금으로 나눈 뒤 100을 곱해 계산합니다." },
      { question: "연환산 수익률은 왜 필요한가요?", answer: "투자 기간이 서로 다를 때 1년 기준 성과로 바꿔 비교하기 위해 필요합니다." }
    ],
    calculate(values) {
      const proceeds = values.endingValue + values.additionalIncome;
      const netProfit = proceeds - values.initialInvestment - values.totalCosts;
      const roi = values.initialInvestment > 0 ? netProfit / values.initialInvestment * 100 : 0;
      const finalMultiple = values.initialInvestment > 0 ? (values.initialInvestment + netProfit) / values.initialInvestment : 0;
      const annualized = finalMultiple > 0 ? (finalMultiple ** (1 / values.years) - 1) * 100 : -100;

      return {
        headline: formatPercent(roi, 2),
        subline: `순이익 ${formatWon(netProfit)} · 연환산 ${formatPercent(annualized, 2)}`,
        rows: [
          { label: "투자수익률(ROI)", value: formatPercent(roi, 2), tone: "strong" },
          { label: "연환산 수익률", value: formatPercent(annualized, 2), tone: "strong" },
          { label: "총 회수금", value: formatWon(proceeds) },
          { label: "비용 합계", value: formatWon(values.totalCosts) },
          { label: "순이익", value: formatWon(netProfit), tone: "strong" }
        ],
        chart: [
          { name: "투자금", value: values.initialInvestment },
          { name: "순이익", value: Math.max(netProfit, 0) },
          { name: "비용", value: values.totalCosts }
        ]
      };
    }
  },
  {
    slug: "present-value",
    title: "현재가치 계산기",
    description: "미래 금액과 매년 받을 현금흐름을 할인율로 환산해 현재가치를 계산합니다.",
    category: "금융",
    keywords: ["현재가치 계산기", "PV 계산기", "할인율 계산", "미래 현금흐름 현재가치", "투자 타당성"],
    badge: "PV 할인",
    audience: "미래 현금흐름의 현재 가치를 비교하는 사용자, 투자 타당성을 검토하는 사용자",
    fields: [
      { name: "futureValue", label: "미래 일시금", type: "number", unit: "원", min: 0, max: 10000000000, step: 100000, defaultValue: 100000000 },
      { name: "annualCashFlow", label: "연 현금흐름", type: "number", unit: "원", min: 0, max: 1000000000, step: 10000, defaultValue: 5000000 },
      { name: "discountRate", label: "할인율", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 5 },
      { name: "years", label: "기간", type: "number", unit: "년", min: 1, max: 100, step: 1, defaultValue: 10 }
    ],
    guideTitle: "현재가치 계산 기준",
    guide: [
      "현재가치는 미래에 받을 돈을 오늘의 가치로 환산한 금액입니다. 같은 1억원이라도 10년 뒤의 1억원은 할인율을 적용하면 현재 가치가 더 낮습니다.",
      "이 계산기는 미래 일시금의 현재가치와 매년 동일하게 받는 현금흐름의 현재가치를 합산합니다.",
      "할인율은 요구수익률, 자본비용, 인플레이션 기대 등을 반영해 사용자가 직접 정해야 하며, 할인율이 높을수록 현재가치는 낮아집니다."
    ],
    checkpoints: [
      "할인율은 투자 판단에서 가장 민감한 입력값입니다.",
      "매년 받는 현금흐름은 연말 수령을 가정합니다.",
      "위험이 큰 현금흐름일수록 더 높은 할인율을 적용해 보수적으로 볼 수 있습니다."
    ],
    faqs: [
      { question: "현재가치는 어디에 쓰나요?", answer: "투자안 비교, 임대수익 평가, 미래 수령액의 현재 가치 판단 등에 활용합니다." },
      { question: "할인율은 어떻게 정하나요?", answer: "예상 수익률, 대체 투자 수익률, 자본비용, 위험 수준을 고려해 정합니다." }
    ],
    calculate(values) {
      const rate = values.discountRate / 100;
      const lumpSumPv = rate === 0 ? values.futureValue : values.futureValue / ((1 + rate) ** values.years);
      const annuityPv = rate === 0
        ? values.annualCashFlow * values.years
        : values.annualCashFlow * (1 - (1 + rate) ** -values.years) / rate;
      const totalPv = lumpSumPv + annuityPv;
      const nominalTotal = values.futureValue + values.annualCashFlow * values.years;

      return {
        headline: formatWon(totalPv),
        subline: `명목 합계 ${formatWon(nominalTotal)} · 할인율 ${formatPercent(values.discountRate, 1)}`,
        rows: [
          { label: "현재가치 합계", value: formatWon(totalPv), tone: "strong" },
          { label: "미래 일시금 현재가치", value: formatWon(lumpSumPv), tone: "strong" },
          { label: "연 현금흐름 현재가치", value: formatWon(annuityPv), tone: "strong" },
          { label: "명목 수령 합계", value: formatWon(nominalTotal) },
          { label: "할인 효과", value: formatWon(nominalTotal - totalPv) }
        ],
        chart: [
          { name: "일시금PV", value: lumpSumPv },
          { name: "현금흐름PV", value: annuityPv },
          { name: "할인효과", value: Math.max(nominalTotal - totalPv, 0) }
        ]
      };
    }
  },
  {
    slug: "compound-interest",
    title: "복리 투자 수익 계산기",
    description: "초기 투자금, 월 추가 투자금, 수익률, 투자 기간을 기준으로 복리 수익을 계산합니다.",
    category: "금융",
    keywords: ["복리 계산기", "투자 수익 계산기", "적립식 투자"],
    badge: "장기 투자 시뮬레이션",
    audience: "장기 투자자, 적립식 투자 사용자",
    fields: [
      { name: "initialInvestment", label: "초기 투자금", type: "number", unit: "원", min: 0, max: 1000000000, step: 100000, defaultValue: 10000000 },
      { name: "monthlyContribution", label: "월 추가 투자금", type: "number", unit: "원", min: 0, max: 20000000, step: 10000, defaultValue: 500000 },
      { name: "annualRate", label: "예상 연 수익률", type: "number", unit: "%", min: 0, max: 30, step: 0.1, defaultValue: 7 },
      { name: "years", label: "투자 기간", type: "number", unit: "년", min: 1, max: 50, step: 1, defaultValue: 20 }
    ],
    guideTitle: "복리 수익 계산 기준",
    guide: [
      "복리 계산은 수익에 다시 수익이 붙는 구조를 가정합니다. 장기일수록 동일한 수익률 차이가 미래 자산 규모에 크게 반영됩니다.",
      "이 계산기는 월 적립식 추가 투자와 월 복리 재투자를 가정한 단순 시뮬레이션입니다. 실제 투자 결과는 수익률 변동, 수수료, 세금, 투자 시점에 따라 크게 달라질 수 있습니다.",
      "특히 주식·ETF·펀드처럼 변동성이 있는 상품은 연평균 수익률만으로 실제 경로를 설명할 수 없으므로, 목표 금액 대비 보수적으로 해석하는 편이 안전합니다."
    ],
    checkpoints: [
      "수익률보다 투자 기간과 추가 납입 지속성이 결과 차이를 크게 만듭니다.",
      "실제 투자에는 수수료·세금·변동성이 있어 계산값보다 낮게 나올 수 있습니다.",
      "단기 성과보다 장기 누적 효과를 보는 도구로 쓰는 편이 적합합니다."
    ],
    faqs: [
      { question: "예금 복리와 투자 복리를 같이 봐도 되나요?", answer: "계산 방식은 비슷하지만 투자 상품은 원금 보장이 없고 수익률 변동이 크므로 해석은 다르게 해야 합니다." },
      { question: "월 적립금은 언제 납입한 것으로 보나요?", answer: "현재 계산기는 월말 기준으로 꾸준히 적립한다고 가정한 단순 모델입니다." }
    ],
    calculate(values) {
      const futureValue = compoundFutureValue(values.initialInvestment, values.monthlyContribution, values.annualRate, values.years);
      const totalPrincipal = values.initialInvestment + values.monthlyContribution * values.years * 12;
      const gains = futureValue - totalPrincipal;
      const gainRate = totalPrincipal > 0 ? gains / totalPrincipal * 100 : 0;

      return {
        headline: formatWon(futureValue),
        subline: `총 투자원금 ${formatWon(totalPrincipal)} · 누적 수익 ${formatWon(gains)}`,
        rows: [
          { label: "초기 투자금", value: formatWon(values.initialInvestment) },
          { label: "추가 납입 원금", value: formatWon(values.monthlyContribution * values.years * 12) },
          { label: "총 투자원금", value: formatWon(totalPrincipal) },
          { label: "누적 수익", value: formatWon(gains), tone: "strong" },
          { label: "원금 대비 수익률", value: formatPercent(gainRate, 1) }
        ],
        chart: [
          { name: "초기원금", value: values.initialInvestment },
          { name: "추가원금", value: values.monthlyContribution * values.years * 12 },
          { name: "누적수익", value: gains }
        ]
      };
    }
  },
  {
    slug: "wealth-planning-calculator",
    title: "재테크 계산기",
    description: "초기자금, 월 적립액, 예상 수익률과 기간을 입력해 목표 자산과 누적 수익을 시뮬레이션합니다.",
    category: "금융",
    keywords: ["재테크 계산기", "재테크 수익 계산기", "월 적립식 투자 계산기", "목돈 만들기 계산기", "자산 증식 계산기"],
    badge: "재테크 시뮬레이션",
    audience: "저축·투자 계획을 세우는 직장인과 예비 투자자",
    fields: [
      { name: "initialCapital", label: "초기자금", type: "number", unit: "원", min: 0, max: 10000000000, step: 100000, defaultValue: 10000000 },
      { name: "monthlySaving", label: "월 적립액", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 500000 },
      { name: "annualReturn", label: "예상 연 수익률", type: "number", unit: "%", min: -50, max: 100, step: 0.1, defaultValue: 5 },
      { name: "periodYears", label: "운용 기간", type: "number", unit: "년", min: 1, max: 60, step: 1, defaultValue: 10 },
      { name: "annualFee", label: "연간 수수료 가정", type: "number", unit: "%", min: 0, max: 10, step: 0.01, defaultValue: 0.2 }
    ],
    guideTitle: "재테크 계산 기준",
    guide: [
      "초기자금과 월 적립액을 매월 운용하고, 예상 연 수익률에서 연간 수수료 가정을 뺀 순수익률을 월 단위로 환산해 계산하는 단순 시뮬레이션입니다.",
      "예상 수익률은 사용자가 입력한 가정일 뿐 실제 수익을 보장하지 않습니다. 예금은 금리·세금, 투자상품은 가격 변동·분배금·수수료·세금에 따라 결과가 달라질 수 있습니다.",
      "목돈을 만드는 계획에서는 수익률보다 월 적립액과 지속 기간이 결과에 큰 영향을 줄 수 있습니다. 보수·기준·낙관 시나리오를 나누어 비교해 보세요."
    ],
    checkpoints: [
      "세전 수익률인지 세후 수익률인지 구분",
      "수수료·세금·중도해지 조건을 상품 설명서에서 확인",
      "월 적립액을 실제 현금흐름에서 지속할 수 있는지 점검",
      "계산 결과를 확정 수익이 아닌 시나리오로 해석"
    ],
    faqs: [
      { question: "재테크 계산기 결과가 실제 수익인가요?", answer: "아니요. 입력한 수익률과 수수료 가정을 적용한 예상값입니다. 실제 수익률은 매월 달라질 수 있습니다." },
      { question: "예금과 주식 투자 모두 계산할 수 있나요?", answer: "기본적인 적립 구조 비교는 가능하지만, 상품별 세금·원금보장·변동성은 반영되지 않습니다. 상품별 계산기와 함께 비교하세요." },
      { question: "월 적립액과 수익률 중 무엇이 더 중요한가요?", answer: "기간과 수익률에 따라 달라집니다. 월 적립액을 조금씩 바꾸는 시나리오와 수익률을 보수적으로 낮추는 시나리오를 함께 비교하는 것이 좋습니다." }
    ],
    calculate(values) {
      const initialCapital = Math.max(values.initialCapital, 0);
      const monthlySaving = Math.max(values.monthlySaving, 0);
      const months = Math.max(Math.floor(values.periodYears * 12), 1);
      const monthlyRate = (values.annualReturn - Math.max(values.annualFee, 0)) / 100 / 12;
      const growth = Math.pow(1 + monthlyRate, months);
      const futureInitial = initialCapital * growth;
      const futureMonthly = Math.abs(monthlyRate) < 0.0000000001
        ? monthlySaving * months
        : monthlySaving * ((growth - 1) / monthlyRate) * (1 + monthlyRate);
      const futureValue = Math.max(futureInitial + futureMonthly, 0);
      const totalPrincipal = initialCapital + monthlySaving * months;
      const gain = futureValue - totalPrincipal;
      const gainRate = totalPrincipal > 0 ? gain / totalPrincipal * 100 : 0;
      return {
        headline: formatWon(futureValue),
        subline: `총 납입원금 ${formatWon(totalPrincipal)} · 예상 수익 ${formatWon(gain)}`,
        rows: [
          { label: "초기자금", value: formatWon(initialCapital) },
          { label: "월 적립액", value: formatWon(monthlySaving) },
          { label: "총 납입원금", value: formatWon(totalPrincipal) },
          { label: "예상 최종자산", value: formatWon(futureValue), tone: "strong" },
          { label: "예상 수익", value: formatWon(gain), tone: "strong" },
          { label: "원금 대비 예상 수익률", value: formatPercent(gainRate, 1) }
        ],
        chart: [
          { name: "초기자금", value: initialCapital },
          { name: "월 적립 원금", value: monthlySaving * months },
          { name: "예상 수익", value: Math.max(gain, 0) }
        ]
      };
    }
  },
  {
    slug: "bmi",
    title: "BMI 계산기",
    description: "키와 몸무게를 기준으로 BMI 지수와 비만도 구간을 계산합니다.",
    category: "생활",
    keywords: ["BMI 계산기", "비만도 계산", "체질량지수"],
    badge: "건강 지표",
    audience: "체중 관리 사용자, 건강 정보 확인 사용자",
    fields: [
      { name: "heightCm", label: "키", type: "number", unit: "cm", min: 100, max: 230, step: 1, defaultValue: 170 },
      { name: "weightKg", label: "몸무게", type: "number", unit: "kg", min: 20, max: 200, step: 0.1, defaultValue: 65 }
    ],
    guideTitle: "BMI 계산 기준",
    guide: [
      "BMI는 몸무게를 키의 제곱으로 나눈 값으로, 가장 널리 쓰이는 체중 상태 지표 중 하나입니다.",
      "이 계산기는 성인 기준 참고용이며, 근육량, 체지방률, 나이, 성별, 질환 상태를 반영하지 않습니다.",
      "정확한 건강 상태 평가는 BMI 하나만으로 판단할 수 없으므로 필요하면 체성분 검사나 전문 상담을 병행해야 합니다."
    ],
    checkpoints: [
      "BMI는 스크리닝 지표이지 건강 상태의 최종 판정값이 아닙니다.",
      "근육량이 많은 사람은 BMI가 높아도 실제 체지방 상태와 다를 수 있습니다.",
      "성장기 청소년은 별도 성장 기준표로 보는 것이 맞습니다."
    ],
    faqs: [
      { question: "BMI가 정상이어도 건강 문제가 있을 수 있나요?", answer: "네. 복부비만, 체지방률, 혈압, 혈당 등 다른 지표를 함께 봐야 합니다." },
      { question: "운동선수도 같은 기준을 써도 되나요?", answer: "근육량이 많은 경우 BMI만으로는 과체중처럼 보일 수 있어 해석에 주의가 필요합니다." }
    ],
    calculate(values) {
      const meters = values.heightCm / 100;
      const bmi = meters > 0 ? values.weightKg / (meters * meters) : 0;
      const status = bmi < 18.5 ? "저체중" : bmi < 23 ? "정상" : bmi < 25 ? "과체중" : bmi < 30 ? "비만" : "고도비만";
      const standardWeight = meters * meters * 22;
      return {
        headline: bmi.toFixed(1),
        subline: `판정 ${status} · 표준체중 약 ${standardWeight.toFixed(1)}kg`,
        rows: [
          { label: "BMI", value: bmi.toFixed(1), tone: "strong" },
          { label: "판정", value: status },
          { label: "표준체중(참고)", value: `${standardWeight.toFixed(1)}kg` },
          { label: "현재 몸무게", value: `${values.weightKg.toFixed(1)}kg` }
        ],
        chart: [
          { name: "현재체중", value: values.weightKg },
          { name: "표준체중", value: standardWeight },
          { name: "BMI×2", value: bmi * 2 }
        ]
      };
    }
  },
  {
    slug: "bmr-calculator",
    title: "BMR 기초대사량 계산기",
    description: "성별, 나이, 키, 체중으로 기초대사량(BMR)과 활동 수준별 유지 칼로리를 계산합니다.",
    category: "생활",
    keywords: ["BMR 계산기", "기초대사량 계산기", "유지 칼로리", "활동대사량", "하루 필요 칼로리"],
    badge: "기초대사량",
    audience: "식단 관리 사용자, 운동 계획 사용자, 하루 유지 칼로리가 궁금한 사용자",
    fields: [
      {
        name: "gender",
        label: "성별",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "남성", value: 1 },
          { label: "여성", value: 0 }
        ]
      },
      { name: "age", label: "나이", type: "number", unit: "세", min: 10, max: 100, step: 1, defaultValue: 35 },
      { name: "heightCm", label: "키", type: "number", unit: "cm", min: 100, max: 230, step: 1, defaultValue: 170 },
      { name: "weightKg", label: "체중", type: "number", unit: "kg", min: 25, max: 250, step: 0.1, defaultValue: 70 }
    ],
    guideTitle: "BMR 계산 기준",
    guide: [
      "BMR은 완전한 안정 상태에서 생명 유지에 필요한 최소 에너지입니다.",
      "이 계산기는 Mifflin-St Jeor 공식을 사용해 성별, 나이, 키, 체중 기준의 기초대사량을 추정합니다.",
      "실제 하루 필요 칼로리는 BMR에 활동 수준을 곱해 추정해야 하므로 정주, 가벼운 활동, 보통 활동, 높은 활동 기준의 유지 칼로리를 함께 보여줍니다."
    ],
    checkpoints: [
      "BMR은 하루 섭취 목표가 아니라 최소 필요 에너지에 가까운 참고값입니다.",
      "운동량이 많을수록 유지 칼로리는 BMR보다 크게 높아집니다.",
      "체성분, 질환, 약물, 수면 상태에 따라 실제 에너지 소비는 달라질 수 있습니다."
    ],
    faqs: [
      { question: "BMR과 TDEE는 무엇이 다른가요?", answer: "BMR은 안정 상태의 최소 에너지이고, TDEE는 활동량까지 반영한 하루 유지 칼로리입니다." },
      { question: "다이어트할 때 BMR만큼 먹으면 되나요?", answer: "일반적으로 BMR은 최소 기준에 가깝기 때문에 장기간 BMR 이하로 섭취하는 방식은 권장하기 어렵습니다." }
    ],
    calculate(values) {
      const bmr = values.gender === 1
        ? 10 * values.weightKg + 6.25 * values.heightCm - 5 * values.age + 5
        : 10 * values.weightKg + 6.25 * values.heightCm - 5 * values.age - 161;
      const sedentary = bmr * 1.2;
      const light = bmr * 1.375;
      const moderate = bmr * 1.55;
      const active = bmr * 1.725;

      return {
        headline: formatKcal(bmr),
        subline: `보통 활동 유지 칼로리 ${formatKcal(moderate)}`,
        rows: [
          { label: "기초대사량(BMR)", value: formatKcal(bmr), tone: "strong" },
          { label: "정주 생활 유지 칼로리", value: formatKcal(sedentary) },
          { label: "가벼운 활동 유지 칼로리", value: formatKcal(light) },
          { label: "보통 활동 유지 칼로리", value: formatKcal(moderate), tone: "strong" },
          { label: "높은 활동 유지 칼로리", value: formatKcal(active) }
        ],
        chart: [
          { name: "BMR", value: bmr },
          { name: "가벼운활동", value: light },
          { name: "보통활동", value: moderate },
          { name: "높은활동", value: active }
        ]
      };
    }
  },
  {
    slug: "ideal-weight",
    title: "이상체중 계산기",
    description: "키와 성별을 기준으로 BMI 권장 범위, 표준체중, Hamwi·Devine 방식의 이상체중을 계산합니다.",
    category: "생활",
    keywords: ["이상체중 계산기", "표준체중 계산기", "적정 체중", "건강 체중 범위", "IBW 계산기"],
    badge: "적정 체중 범위",
    audience: "체중 관리 사용자, 건강검진 전후 체중 범위를 확인하려는 사용자",
    fields: [
      {
        name: "gender",
        label: "성별",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "남성", value: 1 },
          { label: "여성", value: 0 }
        ]
      },
      { name: "heightCm", label: "키", type: "number", unit: "cm", min: 120, max: 230, step: 1, defaultValue: 170 },
      { name: "currentWeightKg", label: "현재 체중", type: "number", unit: "kg", min: 25, max: 250, step: 0.1, defaultValue: 70 }
    ],
    guideTitle: "이상체중 계산 기준",
    guide: [
      "이상체중은 하나의 정답이라기보다 키와 성별 기준으로 참고할 수 있는 체중 범위입니다.",
      "이 계산기는 BMI 18.5~23 범위를 건강 체중 참고 범위로 보고, BMI 22 기준 표준체중을 함께 보여줍니다.",
      "Hamwi와 Devine 방식은 성별과 키를 기준으로 한 오래된 이상체중 공식입니다. 근육량, 체지방률, 연령을 반영하지 않으므로 참고값으로 해석하세요."
    ],
    checkpoints: [
      "키가 같아도 근육량과 체지방률에 따라 적정 체중은 달라질 수 있습니다.",
      "BMI 범위와 공식 기반 이상체중을 함께 비교하는 것이 좋습니다.",
      "성장기, 임신, 질환이 있는 경우 일반 공식보다 전문 기준을 우선해야 합니다."
    ],
    faqs: [
      { question: "표준체중과 이상체중은 같은 뜻인가요?", answer: "비슷하게 쓰이지만 표준체중은 보통 BMI 기준, 이상체중은 여러 공식 기반 참고값을 뜻하는 경우가 많습니다." },
      { question: "현재 체중이 범위 밖이면 문제가 있나요?", answer: "반드시 그렇지는 않습니다. 근육량, 체지방률, 건강 상태를 함께 봐야 합니다." }
    ],
    calculate(values) {
      const heightM = values.heightCm / 100;
      const low = heightM * heightM * 18.5;
      const high = heightM * heightM * 23;
      const standard = heightM * heightM * 22;
      const inchesOverFiveFeet = Math.max(values.heightCm / 2.54 - 60, 0);
      const hamwi = values.gender === 1 ? 48 + inchesOverFiveFeet * 2.7 : 45.5 + inchesOverFiveFeet * 2.2;
      const devine = values.gender === 1 ? 50 + inchesOverFiveFeet * 2.3 : 45.5 + inchesOverFiveFeet * 2.3;
      const gap = values.currentWeightKg - standard;

      return {
        headline: `${standard.toFixed(1)}kg`,
        subline: `BMI 권장 범위 ${low.toFixed(1)}kg ~ ${high.toFixed(1)}kg`,
        rows: [
          { label: "BMI 22 표준체중", value: `${standard.toFixed(1)}kg`, tone: "strong" },
          { label: "건강 체중 범위", value: `${low.toFixed(1)}kg ~ ${high.toFixed(1)}kg`, tone: "strong" },
          { label: "Hamwi 이상체중", value: `${hamwi.toFixed(1)}kg` },
          { label: "Devine 이상체중", value: `${devine.toFixed(1)}kg` },
          { label: "현재 체중과 표준체중 차이", value: `${gap >= 0 ? "+" : ""}${gap.toFixed(1)}kg` }
        ],
        chart: [
          { name: "현재", value: values.currentWeightKg },
          { name: "표준", value: standard },
          { name: "하한", value: low },
          { name: "상한", value: high }
        ]
      };
    }
  },
  {
    slug: "pet-age",
    title: "강아지·고양이 나이 계산기",
    description: "반려견과 반려묘의 실제 나이를 사람 나이로 환산하고 성장기, 성견·성묘, 시니어, 노령 단계까지 확인합니다.",
    category: "생활",
    keywords: ["강아지 나이 계산기", "고양이 나이 계산기", "반려동물 나이", "개 나이 사람 나이", "고양이 사람 나이", "반려견 나이 환산"],
    badge: "반려동물 나이 환산",
    audience: "강아지나 고양이의 사람 나이와 생애 단계를 확인하려는 반려인",
    fields: [
      {
        name: "species",
        label: "반려동물",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "강아지", value: 1 },
          { label: "고양이", value: 2 }
        ]
      },
      {
        name: "dogSize",
        label: "강아지 체급",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "소형견", value: 0 },
          { label: "중형견", value: 1 },
          { label: "대형견", value: 2 }
        ],
        help: "고양이를 선택한 경우 체급 값은 계산에 반영하지 않습니다."
      },
      { name: "ageYears", label: "만 나이", type: "number", unit: "년", min: 0, max: 30, step: 1, defaultValue: 3 },
      { name: "ageMonths", label: "추가 개월", type: "number", unit: "개월", min: 0, max: 11, step: 1, defaultValue: 0 }
    ],
    guideTitle: "강아지·고양이 나이 환산 기준",
    guide: [
      "반려동물 나이는 단순히 1년에 7세를 곱하는 방식보다 생애 초반 성장이 빠르다는 점을 반영해 보는 것이 자연스럽습니다.",
      "강아지는 1세를 사람 나이 약 15세, 2세를 약 24세로 보고 이후에는 체급에 따라 소형견은 연 4세, 중형견은 연 5세, 대형견은 연 6세씩 더하는 간이 기준을 사용합니다.",
      "고양이는 1세를 약 15세, 2세를 약 24세로 보고 이후에는 매년 약 4세씩 더하는 간이 기준으로 환산합니다."
    ],
    checkpoints: [
      "품종, 체중, 중성화 여부, 생활환경, 질병 이력에 따라 실제 노화 속도는 달라질 수 있습니다.",
      "7세 전후부터는 건강검진 주기, 치아 관리, 체중 관리, 관절·신장·심장 상태를 더 자주 살피는 것이 좋습니다.",
      "이 계산기는 건강 진단이 아니라 생애 단계 이해를 돕는 참고용입니다."
    ],
    faqs: [
      { question: "강아지 나이는 왜 체급을 나누나요?", answer: "대형견은 성견 이후 노화 속도가 더 빠른 편이라 간이 환산에서 소형견·중형견·대형견을 나누어 계산합니다." },
      { question: "고양이는 품종별 차이를 반영하나요?", answer: "아니요. 현재는 일반적인 반려묘 기준의 간이 환산입니다. 품종과 건강 상태에 따라 실제 생애 단계는 달라질 수 있습니다." },
      { question: "몇 살부터 시니어인가요?", answer: "이 계산기는 강아지는 약 7세, 고양이는 약 7세부터 시니어 단계로 안내합니다. 다만 대형견은 더 이르게 관리가 필요할 수 있습니다." }
    ],
    calculate(values) {
      const ageYears = Math.max(values.ageYears, 0) + Math.max(Math.min(values.ageMonths, 11), 0) / 12;
      const isDog = values.species === 1;
      const humanAge = isDog ? dogHumanAge(ageYears, values.dogSize) : catHumanAge(ageYears);
      const stage = petLifeStage(values.species, ageYears);
      const speciesLabel = isDog ? "강아지" : "고양이";
      const dogSizeLabel = values.dogSize === 0 ? "소형견" : values.dogSize === 1 ? "중형견" : "대형견";
      const nextSeniorAge = isDog ? 7 : 7;
      const seniorGap = Math.max(nextSeniorAge - ageYears, 0);
      const adultEquivalent = isDog ? dogHumanAge(2, values.dogSize) : catHumanAge(2);
      const seniorEquivalent = isDog ? dogHumanAge(7, values.dogSize) : catHumanAge(7);

      return {
        headline: `사람 나이 약 ${Math.round(humanAge)}세`,
        subline: `${speciesLabel}${isDog ? ` · ${dogSizeLabel}` : ""} 기준 · 현재 단계 ${stage}`,
        rows: [
          { label: "실제 나이", value: `${Math.floor(ageYears)}년 ${Math.round((ageYears % 1) * 12)}개월`, tone: "strong" },
          { label: "사람 나이 환산", value: `약 ${Math.round(humanAge)}세`, tone: "strong" },
          { label: "생애 단계", value: stage },
          { label: "2세 환산 기준", value: `약 ${Math.round(adultEquivalent)}세` },
          { label: "7세 환산 기준", value: `약 ${Math.round(seniorEquivalent)}세` },
          { label: "시니어 단계까지", value: seniorGap > 0 ? `약 ${seniorGap.toFixed(1)}년 남음` : "시니어 관리 권장 단계" }
        ],
        chart: [
          { name: "현재", value: humanAge },
          { name: "2세", value: adultEquivalent },
          { name: "7세", value: seniorEquivalent }
        ]
      };
    }
  },
  {
    slug: "one-rep-max",
    title: "1RM 계산기",
    description: "운동 중량과 반복 횟수로 예상 1회 최대 중량과 훈련 강도별 목표 중량을 계산합니다.",
    category: "생활",
    keywords: ["1RM 계산기", "원알엠 계산기", "운동 중량 계산기", "웨이트 반복 횟수", "근력 운동"],
    badge: "근력 운동",
    audience: "벤치프레스, 스쿼트, 데드리프트 등 운동 중량을 계획하려는 사용자",
    fields: [
      { name: "weightKg", label: "사용 중량", type: "number", unit: "kg", min: 1, max: 500, step: 0.5, defaultValue: 80 },
      { name: "reps", label: "반복 횟수", type: "number", unit: "회", min: 1, max: 30, step: 1, defaultValue: 8 },
      {
        name: "formula",
        label: "계산 공식",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "Epley", value: 0 },
          { label: "Brzycki", value: 1 },
          { label: "Lombardi", value: 2 }
        ]
      }
    ],
    guideTitle: "1RM 계산 기준",
    guide: [
      "1RM은 한 번 들어 올릴 수 있는 최대 중량을 뜻합니다. 직접 최대 중량을 시도하지 않아도 반복 가능한 중량과 횟수로 추정할 수 있습니다.",
      "이 계산기는 Epley, Brzycki, Lombardi 공식을 선택해 예상 1RM과 95%, 90%, 85%, 80%, 75%, 70% 훈련 중량을 함께 보여줍니다.",
      "반복 횟수가 많을수록 공식 추정 오차가 커질 수 있으므로 보통 2~10회 반복 기록을 기준으로 보는 편이 좋습니다."
    ],
    checkpoints: [
      "운동 전 충분히 워밍업하고, 무리한 최대 중량 시도는 피하세요.",
      "반복 횟수가 10회를 넘으면 근지구력 요소가 커져 1RM 추정 오차가 커질 수 있습니다.",
      "컨디션, 자세, 운동 종목, 장비에 따라 실제 가능한 중량은 달라집니다."
    ],
    faqs: [
      { question: "어떤 공식이 가장 정확한가요?", answer: "운동 종목과 개인에 따라 다릅니다. Epley는 널리 쓰이는 간단한 추정식이고, Brzycki는 낮은 반복 수에서 자주 사용됩니다." },
      { question: "1RM을 직접 측정해야 하나요?", answer: "초보자나 혼자 운동하는 경우 직접 최대 중량을 시도하기보다 반복 기록으로 추정하는 편이 안전합니다." }
    ],
    calculate(values) {
      const weight = Math.max(values.weightKg, 0);
      const reps = Math.min(Math.max(Math.floor(values.reps), 1), 30);
      const oneRm = values.formula === 1
        ? weight * 36 / (37 - reps)
        : values.formula === 2
          ? weight * reps ** 0.1
          : weight * (1 + reps / 30);
      const formulaLabel = values.formula === 1 ? "Brzycki" : values.formula === 2 ? "Lombardi" : "Epley";
      const roundWeight = (value: number) => Math.round(value * 2) / 2;
      const w95 = roundWeight(oneRm * 0.95);
      const w90 = roundWeight(oneRm * 0.9);
      const w85 = roundWeight(oneRm * 0.85);
      const w80 = roundWeight(oneRm * 0.8);
      const w75 = roundWeight(oneRm * 0.75);
      const w70 = roundWeight(oneRm * 0.7);

      return {
        headline: `${roundWeight(oneRm).toLocaleString("ko-KR")}kg`,
        subline: `${weight.toLocaleString("ko-KR")}kg × ${reps}회 기준 · ${formulaLabel} 공식`,
        rows: [
          { label: "예상 1RM", value: `${roundWeight(oneRm).toLocaleString("ko-KR")}kg`, tone: "strong" },
          { label: "95% 강도", value: `${w95.toLocaleString("ko-KR")}kg` },
          { label: "90% 강도", value: `${w90.toLocaleString("ko-KR")}kg`, tone: "strong" },
          { label: "85% 강도", value: `${w85.toLocaleString("ko-KR")}kg` },
          { label: "80% 강도", value: `${w80.toLocaleString("ko-KR")}kg` },
          { label: "75% 강도", value: `${w75.toLocaleString("ko-KR")}kg` },
          { label: "70% 강도", value: `${w70.toLocaleString("ko-KR")}kg` }
        ],
        chart: [
          { name: "1RM", value: oneRm },
          { name: "90%", value: w90 },
          { name: "80%", value: w80 },
          { name: "70%", value: w70 }
        ]
      };
    }
  },
  {
    slug: "sleep-calculator",
    title: "수면 계산기",
    description: "기상 시간과 잠드는 데 걸리는 시간을 기준으로 90분 수면 주기별 권장 취침 시간을 계산합니다.",
    category: "생활",
    keywords: ["수면 계산기", "취침 시간 계산기", "수면 주기", "몇시에 자야", "기상 시간 계산"],
    badge: "수면 주기",
    audience: "기상 시간에 맞춰 몇 시에 잠들면 좋을지 확인하려는 사용자",
    fields: [
      { name: "wakeHour", label: "기상 시", type: "number", unit: "시", min: 0, max: 23, step: 1, defaultValue: 7 },
      { name: "wakeMinute", label: "기상 분", type: "number", unit: "분", min: 0, max: 59, step: 1, defaultValue: 0 },
      { name: "sleepLatency", label: "잠드는 시간", type: "number", unit: "분", min: 0, max: 120, step: 5, defaultValue: 15 },
      {
        name: "preferredCycles",
        label: "추천 주기",
        type: "select",
        defaultValue: 5,
        options: [
          { label: "4주기 약 6시간", value: 4 },
          { label: "5주기 약 7시간 30분", value: 5 },
          { label: "6주기 약 9시간", value: 6 }
        ]
      }
    ],
    guideTitle: "수면 계산 기준",
    guide: [
      "수면은 보통 약 90분 단위의 주기로 설명합니다. 이 계산기는 원하는 기상 시간에서 90분 주기를 거꾸로 빼 권장 취침 시간을 보여줍니다.",
      "침대에 누운 시간과 실제 잠드는 시간은 다르므로 잠드는 데 걸리는 시간을 별도로 입력해 취침 준비 시간을 보정합니다.",
      "수면 주기는 개인차가 있고 수면의 질, 카페인, 스트레스, 수면 환경에 영향을 받으므로 참고용으로 활용하세요."
    ],
    checkpoints: [
      "권장 수면 시간은 성인 기준 보통 7~9시간 범위가 많이 언급됩니다.",
      "주말과 평일 기상 시간이 크게 달라지면 수면 리듬이 흔들릴 수 있습니다.",
      "불면이나 과도한 주간 졸림이 지속되면 전문 상담을 고려하세요."
    ],
    faqs: [
      { question: "정확히 90분마다 깨야 하나요?", answer: "아니요. 90분은 평균적인 설명 모델입니다. 개인별 수면 주기는 다를 수 있습니다." },
      { question: "취침 시간이 자정을 넘으면 어떻게 보나요?", answer: "계산기는 24시간 기준으로 전날 밤 또는 당일 새벽 시간을 함께 표시합니다." }
    ],
    calculate(values) {
      const wakeHour = Math.min(Math.max(Math.floor(values.wakeHour), 0), 23);
      const wakeMinute = Math.min(Math.max(Math.floor(values.wakeMinute), 0), 59);
      const latency = Math.min(Math.max(Math.floor(values.sleepLatency), 0), 120);
      const preferredCycles = Math.min(Math.max(Math.floor(values.preferredCycles), 4), 6);
      const wakeTotal = wakeHour * 60 + wakeMinute;
      const formatClock = (minutes: number) => {
        const normalized = ((minutes % 1440) + 1440) % 1440;
        const hour = Math.floor(normalized / 60);
        const minute = normalized % 60;
        return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      };
      const bedtimeFor = (cycles: number) => wakeTotal - cycles * 90 - latency;
      const preferredBedtime = bedtimeFor(preferredCycles);
      const sleepMinutes = preferredCycles * 90;
      const sleepHours = `${Math.floor(sleepMinutes / 60)}시간 ${sleepMinutes % 60}분`;

      return {
        headline: formatClock(preferredBedtime),
        subline: `${formatClock(wakeTotal)} 기상 · ${preferredCycles}주기(${sleepHours}) 기준`,
        rows: [
          { label: "추천 취침 준비 시간", value: formatClock(preferredBedtime), tone: "strong" },
          { label: "실제 잠드는 목표", value: formatClock(preferredBedtime + latency), tone: "strong" },
          { label: "4주기 취침 준비", value: formatClock(bedtimeFor(4)) },
          { label: "5주기 취침 준비", value: formatClock(bedtimeFor(5)) },
          { label: "6주기 취침 준비", value: formatClock(bedtimeFor(6)) },
          { label: "잠드는 시간 보정", value: `${latency.toLocaleString("ko-KR")}분` }
        ],
        chart: [
          { name: "4주기", value: 360 },
          { name: "5주기", value: 450 },
          { name: "6주기", value: 540 }
        ]
      };
    }
  },
  {
    slug: "running-pace",
    title: "러닝 페이스 계산기",
    description: "달린 거리와 기록을 입력해 km당 페이스, 평균 속도, 목표 거리 예상 기록을 계산합니다.",
    category: "생활",
    keywords: ["러닝 페이스 계산기", "마라톤 페이스", "km 페이스", "달리기 기록 계산", "평균 속도 계산"],
    badge: "달리기 기록",
    audience: "러닝 기록을 페이스로 바꾸거나 목표 거리 완주 시간을 예측하려는 사용자",
    fields: [
      { name: "distance", label: "달린 거리", type: "number", unit: "km", min: 0.1, max: 300, step: 0.1, defaultValue: 10 },
      { name: "hours", label: "기록 시", type: "number", unit: "시간", min: 0, max: 24, step: 1, defaultValue: 0 },
      { name: "minutes", label: "기록 분", type: "number", unit: "분", min: 0, max: 59, step: 1, defaultValue: 50 },
      { name: "seconds", label: "기록 초", type: "number", unit: "초", min: 0, max: 59, step: 1, defaultValue: 0 },
      {
        name: "targetDistance",
        label: "목표 거리",
        type: "select",
        defaultValue: 21.0975,
        options: [
          { label: "5km", value: 5 },
          { label: "10km", value: 10 },
          { label: "하프마라톤", value: 21.0975 },
          { label: "마라톤", value: 42.195 }
        ]
      }
    ],
    guideTitle: "러닝 페이스 계산 기준",
    guide: [
      "러닝 페이스는 1km를 달리는 데 걸린 시간입니다. 같은 기록이라도 거리 기준 페이스를 보면 훈련 강도와 목표 기록을 비교하기 쉽습니다.",
      "이 계산기는 입력한 거리와 기록으로 km당 페이스, mile당 페이스, 평균 속도, 목표 거리 예상 기록을 계산합니다.",
      "목표 거리 예상 기록은 같은 페이스를 유지한다고 가정한 단순 환산이며, 실제 장거리 기록은 체력, 코스, 날씨, 보급에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "GPS 오차와 신호 끊김이 있으면 거리와 페이스가 다르게 나올 수 있습니다.",
      "마라톤처럼 긴 거리는 후반 페이스 저하를 별도로 고려해야 합니다.",
      "목표 페이스는 훈련 난이도와 회복 상태에 맞춰 조정하세요."
    ],
    faqs: [
      { question: "km 페이스와 평균 속도는 어떻게 다른가요?", answer: "km 페이스는 1km당 걸린 시간이고, 평균 속도는 1시간 동안 갈 수 있는 거리(km/h)입니다." },
      { question: "하프 기록으로 풀코스 기록을 예측해도 되나요?", answer: "단순 환산은 같은 페이스 유지 가정이라 실제 풀코스 기록보다 낙관적일 수 있습니다." }
    ],
    calculate(values) {
      const distance = Math.max(values.distance, 0.1);
      const totalSeconds = Math.max(values.hours * 3600 + values.minutes * 60 + values.seconds, 1);
      const paceSeconds = totalSeconds / distance;
      const paceMileSeconds = paceSeconds * 1.609344;
      const speed = distance / (totalSeconds / 3600);
      const projectedSeconds = paceSeconds * values.targetDistance;
      const formatDuration = (seconds: number) => {
        const rounded = Math.round(seconds);
        const hours = Math.floor(rounded / 3600);
        const minutes = Math.floor((rounded % 3600) / 60);
        const secs = rounded % 60;
        return hours > 0
          ? `${hours}:${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
          : `${minutes}:${String(secs).padStart(2, "0")}`;
      };

      return {
        headline: `${formatDuration(paceSeconds)}/km`,
        subline: `평균 속도 ${speed.toFixed(2)}km/h · ${values.targetDistance.toLocaleString("ko-KR")}km 예상 ${formatDuration(projectedSeconds)}`,
        rows: [
          { label: "km당 페이스", value: `${formatDuration(paceSeconds)}/km`, tone: "strong" },
          { label: "mile당 페이스", value: `${formatDuration(paceMileSeconds)}/mile` },
          { label: "평균 속도", value: `${speed.toFixed(2)}km/h`, tone: "strong" },
          { label: "입력 기록", value: formatDuration(totalSeconds) },
          { label: "목표 거리 예상 기록", value: formatDuration(projectedSeconds), tone: "strong" }
        ],
        chart: [
          { name: "입력거리", value: distance },
          { name: "목표거리", value: values.targetDistance },
          { name: "평균속도", value: speed }
        ]
      };
    }
  },
  {
    slug: "calorie-calculator",
    title: "칼로리 계산기",
    description: "성별, 나이, 키, 체중, 활동 수준, 체중 목표를 입력해 BMR, TDEE, BMI, 목표 칼로리와 매크로 영양소를 계산합니다.",
    category: "생활",
    keywords: ["칼로리 계산기", "다이어트 칼로리 계산기", "TDEE 계산기", "BMR 계산기", "BMI 계산기", "매크로 계산기", "칼로리 적자 계산"],
    badge: "BMR·TDEE·매크로",
    audience: "다이어트 칼로리 목표를 정하려는 사용자, 체중 감량·유지·증량 식단을 기록하는 사용자",
    fields: [
      {
        name: "gender",
        label: "성별",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "남성", value: 1 },
          { label: "여성", value: 0 }
        ]
      },
      { name: "age", label: "나이", type: "number", unit: "세", min: 10, max: 100, step: 1, defaultValue: 35 },
      { name: "heightCm", label: "키", type: "number", unit: "cm", min: 100, max: 230, step: 1, defaultValue: 175 },
      { name: "weightKg", label: "현재 체중", type: "number", unit: "kg", min: 25, max: 250, step: 0.1, defaultValue: 75 },
      { name: "targetWeightKg", label: "목표 체중", type: "number", unit: "kg", min: 25, max: 250, step: 0.1, defaultValue: 70 },
      {
        name: "activityLevel",
        label: "활동 수준",
        type: "select",
        defaultValue: 2,
        options: [
          { label: "비활동적 - 운동 거의 없음", value: 0 },
          { label: "가벼운 활동 - 주 1~3일", value: 1 },
          { label: "보통 활동 - 주 3~5일", value: 2 },
          { label: "높은 활동 - 주 6~7일", value: 3 },
          { label: "매우 높은 활동 - 육체노동·고강도", value: 4 }
        ],
        help: "참고 페이지처럼 활동 계수 1.2~1.9 범위로 TDEE를 계산합니다."
      },
      {
        name: "goal",
        label: "목표",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "체중 감량", value: 0 },
          { label: "체중 유지", value: 1 },
          { label: "체중 증가", value: 2 }
        ]
      },
      {
        name: "macroPlan",
        label: "매크로 비율",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "균형형 40/30/30", value: 0 },
          { label: "고탄수 50/25/25", value: 1 },
          { label: "고단백 35/35/30", value: 2 }
        ],
        help: "탄수화물/단백질/지방 순서입니다."
      }
    ],
    guideTitle: "칼로리 계산기 사용 기준",
    guide: [
      "이 계산기는 참고한 CalZen 페이지처럼 Mifflin-St Jeor 공식으로 기초대사량(BMR)을 추정하고, 활동 계수를 곱해 총 일일 에너지 소비량(TDEE)을 계산합니다.",
      "목표가 체중 감량이면 TDEE에서 기본 500kcal를 뺀 값을 제시하되, 여성 1,200kcal·남성 1,500kcal 아래로 내려가지 않도록 안전 하한을 반영합니다. 체중 증가는 TDEE에 300kcal를 더해 계산합니다.",
      "BMI와 목표 체중 차이, 목표 칼로리의 탄수화물·단백질·지방 g 환산값을 함께 보여주므로 식단 기록 앱이나 식단표를 만들 때 출발점으로 쓸 수 있습니다."
    ],
    checkpoints: [
      "BMR은 안정 시 필요한 최소 에너지, TDEE는 활동량까지 반영한 유지 칼로리입니다.",
      "감량 목표는 하루 500kcal 적자를 기본으로 하며 너무 낮은 섭취량은 피해야 합니다.",
      "계산값은 출발점이므로 2~3주간 체중 변화에 맞춰 조정하는 것이 좋습니다."
    ],
    faqs: [
      { question: "칼로리 계산기는 어떤 공식을 쓰나요?", answer: "Mifflin-St Jeor 공식을 사용해 BMR을 계산하고, 활동 수준별 계수를 곱해 TDEE를 추정합니다." },
      { question: "BMR과 TDEE는 무엇이 다른가요?", answer: "BMR은 완전한 안정 상태에서 필요한 최소 칼로리이고, TDEE는 활동량까지 반영한 하루 유지 칼로리입니다." },
      { question: "감량 칼로리는 어떻게 계산하나요?", answer: "기본적으로 TDEE에서 500kcal를 뺍니다. 단, 여성 1,200kcal·남성 1,500kcal 아래로 내려가지 않도록 하한을 적용합니다." },
      { question: "매크로 영양소도 기록해야 하나요?", answer: "총 칼로리가 체중 변화를 좌우하고, 탄수화물·단백질·지방 비율은 포만감, 운동 회복, 체성분 관리에 도움을 줍니다." }
    ],
    calculate(values) {
      const age = Math.max(values.age, 0);
      const heightCm = Math.max(values.heightCm, 0);
      const weightKg = Math.max(values.weightKg, 0);
      const targetWeightKg = Math.max(values.targetWeightKg, 0);
      const heightM = heightCm / 100;
      const bmr = values.gender === 1
        ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
        : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
      const activityMultipliers = [1.2, 1.375, 1.55, 1.725, 1.9];
      const activityMultiplier = activityMultipliers[Math.min(Math.max(Math.floor(values.activityLevel), 0), activityMultipliers.length - 1)];
      const tdee = Math.max(bmr * activityMultiplier, 0);
      const safeMinimum = values.gender === 1 ? 1500 : 1200;
      const targetCalories = values.goal === 0
        ? Math.max(tdee - 500, safeMinimum)
        : values.goal === 2
          ? tdee + 300
          : tdee;
      const dailyChange = targetCalories - tdee;
      const weeklyChangeKg = dailyChange * 7 / 7700;
      const bmi = heightM > 0 ? weightKg / (heightM * heightM) : 0;
      const targetBmi = heightM > 0 ? targetWeightKg / (heightM * heightM) : 0;
      const macroRatios =
        values.macroPlan === 1 ? { carbs: 0.5, protein: 0.25, fat: 0.25 } :
        values.macroPlan === 2 ? { carbs: 0.35, protein: 0.35, fat: 0.3 } :
        { carbs: 0.4, protein: 0.3, fat: 0.3 };
      const carbsCalories = targetCalories * macroRatios.carbs;
      const proteinCalories = targetCalories * macroRatios.protein;
      const fatCalories = targetCalories * macroRatios.fat;
      const carbsGram = carbsCalories / 4;
      const proteinGram = proteinCalories / 4;
      const fatGram = fatCalories / 9;
      const goalLabel = values.goal === 0 ? "체중 감량" : values.goal === 2 ? "체중 증가" : "체중 유지";

      return {
        headline: formatKcal(targetCalories),
        subline: `${goalLabel} 목표 · TDEE ${formatKcal(tdee)} · BMI ${bmi.toFixed(1)}(${bmiStatus(bmi)})`,
        rows: [
          { label: "목표 칼로리", value: formatKcal(targetCalories), tone: "strong" },
          { label: "유지 칼로리(TDEE)", value: formatKcal(tdee), tone: "strong" },
          { label: "기초대사량(BMR)", value: formatKcal(bmr) },
          { label: "칼로리 조정폭", value: `${dailyChange >= 0 ? "+" : ""}${formatKcal(dailyChange)}` },
          { label: "예상 주간 체중 변화", value: `${weeklyChangeKg >= 0 ? "+" : ""}${weeklyChangeKg.toFixed(2)}kg` },
          { label: "현재 BMI", value: `${bmi.toFixed(1)} · ${bmiStatus(bmi)}`, tone: "strong" },
          { label: "목표 BMI", value: `${targetBmi.toFixed(1)} · ${bmiStatus(targetBmi)}` },
          { label: "탄수화물", value: `${Math.round(carbsGram).toLocaleString("ko-KR")}g (${formatPercent(macroRatios.carbs * 100, 0)})` },
          { label: "단백질", value: `${Math.round(proteinGram).toLocaleString("ko-KR")}g (${formatPercent(macroRatios.protein * 100, 0)})` },
          { label: "지방", value: `${Math.round(fatGram).toLocaleString("ko-KR")}g (${formatPercent(macroRatios.fat * 100, 0)})` }
        ],
        chart: [
          { name: "BMR", value: bmr },
          { name: "TDEE", value: tdee },
          { name: "목표", value: targetCalories }
        ]
      };
    }
  },
  {
    slug: "daily-intake",
    title: "일일 섭취 권장량 계산기",
    description: "나이, 성별, 키, 체중, 활동 수준, 체중 목표를 바탕으로 하루 권장 칼로리와 탄수화물·단백질·지방 섭취량을 계산합니다.",
    category: "생활",
    keywords: ["일일 섭취 권장량 계산기", "일일 권장 칼로리", "RDI 계산기", "하루 칼로리 계산", "기초대사량 계산", "탄단지 계산"],
    badge: "칼로리·탄단지",
    audience: "체중 관리 사용자, 식단 기록 사용자, 하루 칼로리 목표를 정하려는 사용자",
    fields: [
      { name: "age", label: "나이", type: "number", unit: "세", min: 10, max: 100, step: 1, defaultValue: 35 },
      {
        name: "gender",
        label: "성별",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "여성", value: 0 },
          { label: "남성", value: 1 }
        ]
      },
      { name: "heightCm", label: "신장", type: "number", unit: "cm", min: 100, max: 230, step: 1, defaultValue: 170 },
      { name: "weightKg", label: "체중", type: "number", unit: "kg", min: 25, max: 250, step: 0.1, defaultValue: 65 },
      {
        name: "activityLevel",
        label: "활동 수준",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "정주 - 주로 앉아서 생활", value: 0 },
          { label: "낮은 활동 - 가벼운 걷기·가사", value: 1 },
          { label: "활동적 - 규칙적 운동", value: 2 },
          { label: "매우 활동적 - 고강도 활동", value: 3 }
        ],
        help: "FatSecret의 RDI 입력 흐름처럼 활동 수준을 네 단계로 나누어 반영합니다."
      },
      {
        name: "goal",
        label: "목표",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "감량", value: 0 },
          { label: "유지", value: 1 },
          { label: "증량", value: 2 }
        ]
      }
    ],
    guideTitle: "일일 섭취 권장량 계산 기준",
    guide: [
      "이 계산기는 나이, 체중, 신장, 성별, 활동 수준, 체중 목표를 입력해 하루 권장 칼로리를 추정합니다. 참고한 FatSecret의 일일권장 계산 흐름도 같은 핵심 입력값을 사용합니다.",
      "기초대사량은 Mifflin-St Jeor 방식으로 계산하고, 활동 수준별 계수를 곱해 유지 칼로리(TDEE)를 추정합니다. 목표가 감량이면 약 15%를 줄이고, 증량이면 약 10%를 더해 하루 목표 칼로리를 제시합니다.",
      "탄수화물·지방·단백질은 일반적인 식단 기록에 쓰기 쉬운 48%·32%·20% 비율로 나눠 참고량을 보여줍니다. 질환, 임신, 성장기, 운동 목적이 뚜렷한 경우에는 전문가 기준을 우선하세요."
    ],
    checkpoints: [
      "활동 수준을 낮게 잡으면 권장 칼로리가 과소 추정될 수 있습니다.",
      "감량 목표는 무리한 절식 대신 유지 칼로리에서 완만하게 조정하는 편이 안전합니다.",
      "탄단지 비율은 참고값이며 건강 상태와 운동 목적에 따라 달라질 수 있습니다."
    ],
    faqs: [
      { question: "일일 섭취 권장량은 정확한 값인가요?", answer: "아니요. 나이, 체중, 신장, 성별, 활동 수준으로 추정한 참고값입니다. 실제 필요량은 체성분, 수면, 운동량, 질환 여부에 따라 달라질 수 있습니다." },
      { question: "감량 목표는 얼마나 줄여 계산하나요?", answer: "이 계산기는 유지 칼로리에서 약 15%를 줄여 완만한 감량 목표를 보여줍니다." },
      { question: "탄수화물, 단백질, 지방은 어떻게 계산하나요?", answer: "목표 칼로리를 탄수화물 48%, 지방 32%, 단백질 20%로 나눈 뒤 g 단위로 환산합니다. 탄수화물과 단백질은 1g당 4kcal, 지방은 1g당 9kcal로 계산합니다." }
    ],
    calculate(values) {
      const age = Math.max(values.age, 0);
      const heightCm = Math.max(values.heightCm, 0);
      const weightKg = Math.max(values.weightKg, 0);
      const bmr = values.gender === 1
        ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
        : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;
      const activityMultipliers = [1.2, 1.375, 1.55, 1.725];
      const activityMultiplier = activityMultipliers[Math.min(Math.max(Math.floor(values.activityLevel), 0), activityMultipliers.length - 1)];
      const maintenanceCalories = Math.max(bmr * activityMultiplier, 0);
      const goalMultiplier = values.goal === 0 ? 0.85 : values.goal === 2 ? 1.1 : 1;
      const targetCalories = maintenanceCalories * goalMultiplier;
      const carbsCalories = targetCalories * 0.48;
      const fatCalories = targetCalories * 0.32;
      const proteinCalories = targetCalories * 0.2;
      const carbsGram = carbsCalories / 4;
      const fatGram = fatCalories / 9;
      const proteinGram = proteinCalories / 4;
      const goalLabel = values.goal === 0 ? "감량" : values.goal === 2 ? "증량" : "유지";

      return {
        headline: formatKcal(targetCalories),
        subline: `${goalLabel} 목표 · 유지 칼로리 ${formatKcal(maintenanceCalories)}`,
        rows: [
          { label: "목표 일일 권장 칼로리", value: formatKcal(targetCalories), tone: "strong" },
          { label: "유지 칼로리(TDEE)", value: formatKcal(maintenanceCalories), tone: "strong" },
          { label: "기초대사량(BMR)", value: formatKcal(bmr) },
          { label: "활동 계수", value: `${activityMultiplier.toFixed(3)}배` },
          { label: "탄수화물 48%", value: `${Math.round(carbsGram).toLocaleString("ko-KR")}g (${formatKcal(carbsCalories)})` },
          { label: "지방 32%", value: `${Math.round(fatGram).toLocaleString("ko-KR")}g (${formatKcal(fatCalories)})` },
          { label: "단백질 20%", value: `${Math.round(proteinGram).toLocaleString("ko-KR")}g (${formatKcal(proteinCalories)})` }
        ],
        chart: [
          { name: "탄수화물", value: carbsCalories },
          { name: "지방", value: fatCalories },
          { name: "단백질", value: proteinCalories }
        ]
      };
    }
  },
  {
    slug: "ovulation-calculator",
    title: "배란일 계산기",
    description: "마지막 생리 시작일, 평균 생리주기, 황체기 길이를 입력해 예상 배란일, 가임기, 다음 생리 예정일을 계산합니다.",
    category: "생활",
    keywords: ["배란일 계산기", "가임기 계산기", "생리주기 계산기", "임신 가능일 계산", "다음 생리 예정일", "황체기 계산"],
    badge: "배란일·가임기",
    audience: "임신 준비나 생리주기 관리를 위해 예상 배란일과 가임기 참고 기간을 확인하려는 사용자",
    fields: [
      { name: "lastPeriodYear", label: "마지막 생리 시작 연도", type: "number", unit: "년", min: 1990, max: 2100, step: 1, defaultValue: 2026 },
      { name: "lastPeriodMonth", label: "마지막 생리 시작 월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 9 },
      { name: "lastPeriodDay", label: "마지막 생리 시작 일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 24, help: "생리가 끝난 날이 아니라 시작한 첫날을 입력하세요." },
      { name: "cycleLength", label: "평균 생리주기", type: "number", unit: "일", min: 21, max: 45, step: 1, defaultValue: 28, help: "한 생리 시작일부터 다음 생리 시작일까지의 평균 간격입니다." },
      { name: "lutealPhaseLength", label: "황체기 길이", type: "number", unit: "일", min: 10, max: 18, step: 1, defaultValue: 14, help: "모르면 일반적으로 많이 쓰는 14일을 그대로 두세요." },
      { name: "periodLength", label: "평균 생리 기간", type: "number", unit: "일", min: 1, max: 10, step: 1, defaultValue: 5 },
      {
        name: "fertileAfterDays",
        label: "배란 후 가임기 표시",
        type: "select",
        defaultValue: 3,
        options: [
          { label: "배란 후 1일", value: 1 },
          { label: "배란 후 2일", value: 2 },
          { label: "배란 후 3일", value: 3 }
        ],
        help: "공공 가이드에서 안내하는 2~3일 후 범위를 넓게 보려면 3일을 선택하세요."
      }
    ],
    guideTitle: "배란일·가임기 계산 기준",
    guide: [
      "다음 생리 예정일은 마지막 생리 시작일에 평균 생리주기 일수를 더해 계산합니다. 입력한 날짜가 오래전이면 오늘 기준 현재 주기로 자동 보정해 보여줍니다.",
      "예상 배란일은 다음 생리 예정일에서 황체기 길이를 빼서 계산합니다. 황체기 값을 모르면 일반적으로 많이 쓰는 14일을 기준으로 봅니다.",
      "가임기 참고 기간은 예상 배란일 5일 전부터 배란 후 선택한 일수까지 표시합니다. 실제 배란일은 스트레스, 건강 상태, 호르몬 변화에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "이 계산기는 피임 목적이나 의학적 진단 목적으로 사용하면 안 됩니다.",
      "주기가 불규칙하거나 임신 준비 기간이 길어진 경우 배란테스트기, 기초체온, 의료기관 상담을 함께 활용하세요.",
      "생리 시작일은 생리가 끝난 날이 아니라 출혈이 시작된 첫날을 기준으로 입력합니다."
    ],
    faqs: [
      { question: "배란일은 왜 다음 생리 예정일에서 거꾸로 계산하나요?", answer: "배란 후 다음 생리까지의 기간인 황체기가 비교적 일정하다고 보기 때문에, 다음 생리 예정일에서 황체기 길이를 빼 배란일을 추정합니다." },
      { question: "가임기는 며칠로 보나요?", answer: "이 계산기는 예상 배란일 5일 전부터 배란 후 1~3일까지를 참고 가임기로 표시합니다. 정자와 난자의 생존 기간을 반영한 넓은 추정 범위입니다." },
      { question: "피임용으로 써도 되나요?", answer: "아니요. 배란일과 가임기는 매달 달라질 수 있어 달력 계산만으로 피임 여부를 판단하면 안 됩니다." }
    ],
    calculate(values) {
      const today = todayKstDate();
      const firstStart = clampDate(values.lastPeriodYear, values.lastPeriodMonth, values.lastPeriodDay);
      const cycleLength = Math.min(Math.max(Math.floor(values.cycleLength), 21), 45);
      const lutealPhaseLength = Math.min(Math.max(Math.floor(values.lutealPhaseLength), 10), 18);
      const periodLength = Math.min(Math.max(Math.floor(values.periodLength), 1), 10);
      const fertileAfterDays = Math.min(Math.max(Math.floor(values.fertileAfterDays), 1), 3);
      const elapsedDays = Math.max(utcDaysBetween(firstStart, today), 0);
      const currentCycleIndex = Math.floor(elapsedDays / cycleLength);
      const cycleStart = addUtcDays(firstStart, currentCycleIndex * cycleLength);
      const periodEnd = addUtcDays(cycleStart, periodLength - 1);
      const nextPeriod = addUtcDays(cycleStart, cycleLength);
      const ovulationDate = addUtcDays(nextPeriod, -lutealPhaseLength);
      const fertileStart = addUtcDays(ovulationDate, -5);
      const fertileEnd = addUtcDays(ovulationDate, fertileAfterDays);
      const highChanceStart = addUtcDays(ovulationDate, -2);
      const pregnancyTestReference = addUtcDays(nextPeriod, 7);
      const dayOfCycle = utcDaysBetween(cycleStart, today) + 1;
      const phaseLabel = ovulationPhaseLabel(today, fertileStart, ovulationDate, fertileEnd, nextPeriod);
      const nextRows = [0, 1, 2].map((offset) => {
        const start = addUtcDays(cycleStart, offset * cycleLength);
        const next = addUtcDays(start, cycleLength);
        const ovulation = addUtcDays(next, -lutealPhaseLength);
        const fertileFrom = addUtcDays(ovulation, -5);
        const fertileTo = addUtcDays(ovulation, fertileAfterDays);
        return `${formatKoreanDate(ovulation)} · 가임기 ${formatKoreanDate(fertileFrom)}~${formatKoreanDate(fertileTo)} · 다음 생리 ${formatKoreanDate(next)}`;
      });

      return {
        headline: formatKoreanDate(ovulationDate),
        subline: `${phaseLabel} · 가임기 ${formatKoreanDate(fertileStart)}~${formatKoreanDate(fertileEnd)}`,
        rows: [
          { label: "현재 주기 시작일", value: formatKoreanDate(cycleStart), tone: "strong" },
          { label: "오늘 기준 주기일", value: `${Math.max(dayOfCycle, 1).toLocaleString("ko-KR")}일차` },
          { label: "예상 배란일", value: formatKoreanDate(ovulationDate), tone: "strong" },
          { label: "가임기 참고 시작", value: formatKoreanDate(fertileStart), tone: "strong" },
          { label: "가임기 참고 종료", value: formatKoreanDate(fertileEnd), tone: "strong" },
          { label: "임신 가능성 높은 참고 기간", value: `${formatKoreanDate(highChanceStart)}~${formatKoreanDate(ovulationDate)}` },
          { label: "다음 생리 예정일", value: formatKoreanDate(nextPeriod), tone: "strong" },
          { label: "예상 생리 종료일", value: formatKoreanDate(periodEnd) },
          { label: "임신 테스트 참고일", value: formatKoreanDate(pregnancyTestReference) },
          { label: "다음 1주기", value: nextRows[0] },
          { label: "다음 2주기", value: nextRows[1] },
          { label: "다음 3주기", value: nextRows[2] }
        ],
        chart: [
          { name: "생리기간", value: periodLength },
          { name: "배란 전", value: Math.max(cycleLength - lutealPhaseLength, 0) },
          { name: "황체기", value: lutealPhaseLength }
        ]
      };
    }
  },
  {
    slug: "pregnancy-week-calculator",
    title: "임신 주수 계산기",
    description: "마지막 생리 시작일, 수정일, 출산 예정일 중 하나를 기준으로 현재 임신 주수, 출산 예정일, 삼분기와 주요 시점을 계산합니다.",
    category: "생활",
    keywords: ["임신 주수 계산기", "임신주차 계산기", "출산 예정일 계산기", "마지막 생리일 임신 주수", "임신 몇 주", "분만 예정일 계산"],
    badge: "주수·예정일",
    audience: "임신 주수와 출산 예정일을 참고로 확인하려는 임신부와 가족",
    fields: [
      {
        name: "calculationMode",
        label: "계산 기준",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "마지막 생리 시작일 기준", value: 0 },
          { label: "수정일·배란일 기준", value: 1 },
          { label: "출산 예정일 기준", value: 2 }
        ]
      },
      { name: "baseYear", label: "기준 연도", type: "number", unit: "년", min: 1990, max: 2100, step: 1, defaultValue: 2026 },
      { name: "baseMonth", label: "기준 월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 7 },
      { name: "baseDay", label: "기준 일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 1, help: "선택한 계산 기준에 맞는 날짜를 입력하세요." },
      { name: "cycleLength", label: "평균 생리주기", type: "number", unit: "일", min: 21, max: 45, step: 1, defaultValue: 28, help: "마지막 생리일 기준일 때 28일과 다른 주기를 보정합니다." },
      { name: "checkYear", label: "확인할 연도", type: "number", unit: "년", min: 1990, max: 2100, step: 1, defaultValue: 2026 },
      { name: "checkMonth", label: "확인할 월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 10 },
      { name: "checkDay", label: "확인할 일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 7 }
    ],
    guideTitle: "임신 주수·출산 예정일 계산 기준",
    guide: [
      "마지막 생리 시작일 기준은 일반적으로 40주, 즉 280일을 더해 출산 예정일을 추정합니다. 생리주기가 28일과 다르면 주기 차이를 예정일에 보정합니다.",
      "수정일 또는 배란일을 알고 있다면 수정일에 266일을 더해 출산 예정일을 추정합니다. 이는 마지막 생리 시작일 기준 280일에서 약 14일을 제외한 방식입니다.",
      "이미 의료진에게 안내받은 출산 예정일이 있다면 예정일 기준으로 임신 주수를 역산할 수 있습니다. 실제 주수와 예정일은 산부인과 초음파와 진료 결과를 우선해야 합니다."
    ],
    checkpoints: [
      "이 계산기는 참고용이며 의학적 진단을 대신하지 않습니다.",
      "마지막 생리일이 불확실하거나 생리주기가 불규칙하면 초기 초음파 기준 예정일이 더 중요할 수 있습니다.",
      "출혈, 통증, 태동 변화 등 증상이 있으면 계산 결과와 관계없이 의료기관에 상담하세요."
    ],
    faqs: [
      { question: "임신 주수는 수정일부터 세나요?", answer: "일반적으로는 마지막 생리 시작일부터 계산합니다. 그래서 실제 수정 시점에는 이미 임신 2주 전후로 표시될 수 있습니다." },
      { question: "출산 예정일은 정확한가요?", answer: "아니요. 마지막 생리일이나 수정일로 계산한 예정일은 추정값이며 실제 분만일은 개인차가 있습니다. 의료진의 초음파 기준 안내를 우선하세요." },
      { question: "생리주기가 28일이 아니면 어떻게 하나요?", answer: "마지막 생리일 기준 계산에서 평균 생리주기를 입력하면 28일과의 차이를 출산 예정일에 보정합니다." }
    ],
    calculate(values) {
      const baseDate = clampDate(values.baseYear, values.baseMonth, values.baseDay);
      const checkDate = clampDate(values.checkYear, values.checkMonth, values.checkDay);
      const cycleLength = Math.min(Math.max(Math.floor(values.cycleLength), 21), 45);
      const mode = Math.min(Math.max(Math.floor(values.calculationMode), 0), 2);
      const estimatedDueDate = mode === 1
        ? addUtcDays(baseDate, 266)
        : mode === 2
          ? baseDate
          : addUtcDays(baseDate, 280 + (cycleLength - 28));
      const estimatedLmp = addUtcDays(estimatedDueDate, -280);
      const estimatedConception = addUtcDays(estimatedDueDate, -266);
      const gestationalDays = utcDaysBetween(estimatedLmp, checkDate);
      const remainingDays = utcDaysBetween(checkDate, estimatedDueDate);
      const progress = Math.min(Math.max(gestationalDays / 280 * 100, 0), 100);
      const fullTermStart = addUtcDays(estimatedLmp, 37 * 7);
      const trimester = pregnancyTrimester(gestationalDays);
      const monthLabel = pregnancyMonthLabel(gestationalDays);
      const modeLabel = mode === 1 ? "수정일·배란일 기준" : mode === 2 ? "출산 예정일 기준" : "마지막 생리 시작일 기준";

      return {
        headline: pregnancyWeeksLabel(gestationalDays),
        subline: `${trimester} · 출산 예정일 ${formatKoreanDate(estimatedDueDate)} · ${remainingDays >= 0 ? `D-${remainingDays.toLocaleString("ko-KR")}` : `${Math.abs(remainingDays).toLocaleString("ko-KR")}일 경과`}`,
        rows: [
          { label: "계산 기준", value: modeLabel },
          { label: "확인 기준일", value: formatKoreanDate(checkDate) },
          { label: "현재 임신 주수", value: pregnancyWeeksLabel(gestationalDays), tone: "strong" },
          { label: "임신 단계", value: `${trimester} · ${monthLabel}`, tone: "strong" },
          { label: "추정 출산 예정일", value: formatKoreanDate(estimatedDueDate), tone: "strong" },
          { label: "예정일까지 남은 기간", value: remainingDays >= 0 ? `${remainingDays.toLocaleString("ko-KR")}일` : `${Math.abs(remainingDays).toLocaleString("ko-KR")}일 경과` },
          { label: "진행률", value: `${formatNumber(progress, 1)}%` },
          { label: "추정 마지막 생리 시작일", value: formatKoreanDate(estimatedLmp) },
          { label: "추정 수정일·배란일", value: formatKoreanDate(estimatedConception) },
          { label: "만삭 시작 참고일(37주)", value: formatKoreanDate(fullTermStart) },
          { label: "12주 참고일", value: formatKoreanDate(addUtcDays(estimatedLmp, 12 * 7)) },
          { label: "20주 참고일", value: formatKoreanDate(addUtcDays(estimatedLmp, 20 * 7)) },
          { label: "28주 참고일", value: formatKoreanDate(addUtcDays(estimatedLmp, 28 * 7)) }
        ],
        chart: [
          { name: "경과일", value: Math.max(gestationalDays, 0) },
          { name: "남은일", value: Math.max(remainingDays, 0) },
          { name: "만삭", value: 280 }
        ]
      };
    }
  },
  {
    slug: "korean-age",
    title: "만나이 계산기",
    description: "생년월일과 기준일을 입력해 현재 만나이와 다음 생일까지 남은 기간을 계산합니다.",
    category: "금융",
    keywords: ["만나이 계산기", "생일 계산", "연령 계산"],
    badge: "생년월일 기준",
    audience: "연령 확인 사용자, 서류 작성 사용자",
    fields: [
      { name: "birthYear", label: "출생연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 1995 },
      { name: "birthMonth", label: "출생월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 6 },
      { name: "birthDay", label: "출생일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 15 },
      { name: "baseYear", label: "기준연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "baseMonth", label: "기준월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 8 },
      { name: "baseDay", label: "기준일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 27 }
    ],
    guideTitle: "만나이 계산 기준",
    guide: [
      "만나이는 기준일 현재 생일이 지났는지를 기준으로 계산합니다. 출생연도에서 기준연도를 단순 차감하는 방식과는 다를 수 있습니다.",
      "이 계산기는 서류 작성, 가입 가능 연령 확인, 서비스 이용 연령 체크처럼 날짜 기준이 필요한 상황에 맞춘 도구입니다.",
      "실제 행정·법률 판단에서는 주민등록상 생년월일과 해당 제도의 기준일 정의를 같이 확인해야 합니다."
    ],
    checkpoints: [
      "생일이 지나지 않았으면 연도 차이에서 1을 빼야 합니다.",
      "기준일이 오늘이 아닐 수도 있으므로 서류 기준일을 정확히 넣어야 합니다.",
      "날짜 입력 오류가 있으면 결과가 크게 달라질 수 있습니다."
    ],
    faqs: [
      { question: "연나이와 만나이는 무엇이 다른가요?", answer: "연나이는 현재 연도에서 출생연도를 뺀 값이고, 만나이는 생일 경과 여부를 반영합니다." },
      { question: "기준일을 미래 날짜로 넣어도 되나요?", answer: "네. 특정 예정일 기준 연령 확인에도 사용할 수 있습니다." }
    ],
    calculate(values) {
      const birth = new Date(values.birthYear, values.birthMonth - 1, values.birthDay);
      const base = new Date(values.baseYear, values.baseMonth - 1, values.baseDay);
      let age = values.baseYear - values.birthYear;
      const birthdayThisYear = new Date(values.baseYear, values.birthMonth - 1, values.birthDay);
      if (base < birthdayThisYear) age -= 1;

      const nextBirthday = base >= birthdayThisYear
        ? new Date(values.baseYear + 1, values.birthMonth - 1, values.birthDay)
        : birthdayThisYear;
      const diffDays = Math.max(Math.ceil((nextBirthday.getTime() - base.getTime()) / (1000 * 60 * 60 * 24)), 0);
      const daysLived = Math.max(Math.floor((base.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24)), 0);

      return {
        headline: `${age}세`,
        subline: `다음 생일까지 ${diffDays.toLocaleString("ko-KR")}일`,
        rows: [
          { label: "만나이", value: `${age}세`, tone: "strong" },
          { label: "출생일", value: `${values.birthYear}-${String(values.birthMonth).padStart(2, "0")}-${String(values.birthDay).padStart(2, "0")}` },
          { label: "기준일", value: `${values.baseYear}-${String(values.baseMonth).padStart(2, "0")}-${String(values.baseDay).padStart(2, "0")}` },
          { label: "다음 생일까지", value: `${diffDays.toLocaleString("ko-KR")}일` },
          { label: "출생 후 경과일", value: `${daysLived.toLocaleString("ko-KR")}일` }
        ],
        chart: [
          { name: "만나이", value: age },
          { name: "다음생일까지", value: diffDays },
          { name: "경과년수×10", value: age * 10 }
        ]
      };
    }
  },
  {
    slug: "anniversary-calculator",
    title: "기념일 계산기",
    description: "시작일과 날짜 수를 입력해 100일, 1주년, D-day 같은 기념일 날짜와 오늘 기준 남은 기간을 계산합니다.",
    category: "생활",
    keywords: ["기념일 계산기", "100일 계산기", "날짜 계산", "커플 기념일", "디데이 계산"],
    badge: "100일·1주년",
    audience: "기념일을 챙기는 커플, 가족 일정 관리자, 행사 준비자",
    fields: [
      { name: "startYear", label: "시작연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "startMonth", label: "시작월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 1 },
      { name: "startDay", label: "시작일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 1 },
      { name: "daysCount", label: "계산할 날짜 수", type: "number", unit: "일", min: 1, max: 10000, step: 1, defaultValue: 100 },
      {
        name: "countMode",
        label: "계산 방식",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "시작일을 1일로 포함", value: 1 },
          { label: "시작일 다음 날을 1일로 계산", value: 0 }
        ]
      }
    ],
    guideTitle: "기념일 계산 기준",
    guide: [
      "시작일을 1일로 포함하면 만난 날, 출생일, 개업일 같은 첫날을 하루로 세어 100일 날짜를 계산합니다.",
      "시작일 다음 날을 1일로 계산하면 기간 경과 기준의 날짜 계산에 가깝습니다. 계약 기간, 행사 D-day처럼 첫날을 제외할 때 사용하세요.",
      "윤년과 월말 날짜는 실제 달력 기준으로 자동 반영합니다."
    ],
    checkpoints: [
      "커플 100일은 보통 시작일을 1일로 포함해 계산합니다.",
      "계약·납기 계산은 시작일 포함 여부가 다를 수 있어 기준을 먼저 확인하세요.",
      "오늘 기준 남은 기간이 음수이면 이미 지난 기념일입니다."
    ],
    faqs: [
      { question: "100일 계산은 시작일을 포함하나요?", answer: "일반적인 기념일 계산은 시작일을 1일로 포함합니다. 단, 일정 관리나 법정 기간 계산은 시작일을 제외하는 경우가 있어 계산 방식을 선택할 수 있게 했습니다." },
      { question: "1주년 날짜도 볼 수 있나요?", answer: "네. 결과에 100일, 200일, 1주년, 2주년 참고 날짜를 함께 보여줍니다." }
    ],
    calculate(values) {
      const start = clampDate(values.startYear, values.startMonth, values.startDay);
      const days = Math.max(Math.floor(values.daysCount), 1);
      const offset = values.countMode === 1 ? days - 1 : days;
      const target = addUtcDays(start, offset);
      const today = todayKstDate();
      const remaining = utcDaysBetween(today, target);
      const prefix = remaining >= 0 ? "남은 기간" : "지난 기간";
      const included100 = addUtcDays(start, 99);
      const included200 = addUtcDays(start, 199);
      const firstAnniversary = clampDate(start.getUTCFullYear() + 1, start.getUTCMonth() + 1, start.getUTCDate());
      const secondAnniversary = clampDate(start.getUTCFullYear() + 2, start.getUTCMonth() + 1, start.getUTCDate());

      return {
        headline: formatKoreanDate(target),
        subline: `${days.toLocaleString("ko-KR")}일 기념일 · ${prefix} ${Math.abs(remaining).toLocaleString("ko-KR")}일`,
        rows: [
          { label: "시작일", value: formatKoreanDate(start) },
          { label: `${days.toLocaleString("ko-KR")}일 기념일`, value: formatKoreanDate(target), tone: "strong" },
          { label: "오늘 기준", value: `${remaining >= 0 ? "D-" : "D+"}${Math.abs(remaining).toLocaleString("ko-KR")}`, tone: "strong" },
          { label: "100일", value: formatKoreanDate(included100) },
          { label: "200일", value: formatKoreanDate(included200) },
          { label: "1주년", value: formatKoreanDate(firstAnniversary) },
          { label: "2주년", value: formatKoreanDate(secondAnniversary) }
        ],
        chart: [
          { name: "계산일수", value: days },
          { name: "오늘기준 차이", value: Math.abs(remaining) },
          { name: "1주년 기준", value: 365 }
        ]
      };
    }
  },
  {
    slug: "milestone-birthday",
    title: "환갑·칠순·팔순 계산기",
    description: "생년월일을 입력해 환갑, 칠순, 팔순 날짜와 오늘 기준 남은 기간을 계산합니다.",
    category: "생활",
    keywords: ["환갑 계산기", "칠순 계산기", "팔순 계산기", "고희 계산", "생신 계산기"],
    badge: "환갑·칠순·팔순",
    audience: "부모님 생신과 가족 행사를 준비하는 사용자",
    fields: [
      { name: "birthYear", label: "출생연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 1966 },
      { name: "birthMonth", label: "출생월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 5 },
      { name: "birthDay", label: "출생일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 10 }
    ],
    guideTitle: "환갑·칠순·팔순 계산 기준",
    guide: [
      "환갑은 보통 만 60세 생일을 기준으로 계산합니다.",
      "칠순과 팔순은 전통적으로 세는나이 70세, 80세가 되는 해를 말해 각각 만 69세, 만 79세 생일 무렵에 챙기는 경우가 많습니다.",
      "가족 관습에 따라 만 70세, 만 80세 생일에 행사를 잡기도 하므로 전통 기준과 만 나이 기준을 함께 보여줍니다."
    ],
    checkpoints: [
      "환갑은 출생연도 + 60년입니다.",
      "전통 칠순은 출생연도 + 69년, 전통 팔순은 출생연도 + 79년으로 봅니다.",
      "음력 생일로 챙기는 경우에는 음력·양력 변환기로 행사일을 함께 확인하세요."
    ],
    faqs: [
      { question: "칠순은 만 70세인가요?", answer: "전통적으로는 세는나이 70세라서 만 69세 생일 전후를 칠순으로 보는 경우가 많습니다. 다만 요즘은 만 70세 생일에 맞춰 기념하기도 합니다." },
      { question: "음력 생일 기준도 계산하나요?", answer: "이 계산기는 입력한 양력 날짜 기준입니다. 음력 생일은 음력·양력 변환기에서 해당 연도의 양력 날짜를 먼저 확인하세요." }
    ],
    calculate(values) {
      const birth = clampDate(values.birthYear, values.birthMonth, values.birthDay);
      const today = todayKstDate();
      const month = birth.getUTCMonth() + 1;
      const day = birth.getUTCDate();
      const hwangap = clampDate(birth.getUTCFullYear() + 60, month, day);
      const chilsunTraditional = clampDate(birth.getUTCFullYear() + 69, month, day);
      const palsunTraditional = clampDate(birth.getUTCFullYear() + 79, month, day);
      const chilsunFullAge = clampDate(birth.getUTCFullYear() + 70, month, day);
      const palsunFullAge = clampDate(birth.getUTCFullYear() + 80, month, day);
      const milestones = [
        { label: "환갑(만 60세)", date: hwangap },
        { label: "칠순(전통·세는나이 70세)", date: chilsunTraditional },
        { label: "팔순(전통·세는나이 80세)", date: palsunTraditional },
        { label: "만 70세 생일", date: chilsunFullAge },
        { label: "만 80세 생일", date: palsunFullAge }
      ];
      const next = milestones.find((item) => utcDaysBetween(today, item.date) >= 0) || milestones[milestones.length - 1];
      const remaining = utcDaysBetween(today, next.date);

      return {
        headline: formatKoreanDate(next.date),
        subline: `${next.label}까지 ${Math.max(remaining, 0).toLocaleString("ko-KR")}일`,
        rows: [
          { label: "출생일", value: formatKoreanDate(birth) },
          { label: "다음 주요 생신", value: next.label, tone: "strong" },
          { label: "다음 주요 생신 날짜", value: formatKoreanDate(next.date), tone: "strong" },
          { label: "환갑", value: formatKoreanDate(hwangap) },
          { label: "칠순(전통)", value: formatKoreanDate(chilsunTraditional) },
          { label: "팔순(전통)", value: formatKoreanDate(palsunTraditional) },
          { label: "칠순(만 70세 기준)", value: formatKoreanDate(chilsunFullAge) },
          { label: "팔순(만 80세 기준)", value: formatKoreanDate(palsunFullAge) }
        ],
        chart: [
          { name: "환갑", value: 60 },
          { name: "칠순", value: 69 },
          { name: "팔순", value: 79 },
          { name: "만80세", value: 80 }
        ]
      };
    }
  },
  {
    slug: "lunar-solar-converter",
    title: "음력 양력 변환기",
    description: "양력 날짜를 음력으로, 음력 날짜를 양력으로 변환하고 윤달 여부와 간지 정보를 확인합니다.",
    category: "생활",
    keywords: ["음력 양력 변환기", "양력 음력 변환", "음력 생일 계산", "윤달 계산", "음력 날짜"],
    badge: "음력·양력",
    audience: "음력 생일, 제사, 명절 날짜를 확인하는 사용자",
    fields: [
      {
        name: "direction",
        label: "변환 방향",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "양력 → 음력", value: 0 },
          { label: "음력 → 양력", value: 1 }
        ]
      },
      { name: "year", label: "연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "month", label: "월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 2 },
      { name: "day", label: "일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 17 },
      {
        name: "leapMonth",
        label: "음력 윤달 여부",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "평달", value: 0 },
          { label: "윤달", value: 1 }
        ],
        help: "음력에서 양력으로 변환할 때만 사용합니다."
      }
    ],
    guideTitle: "음력·양력 변환 기준",
    guide: [
      "양력에서 음력으로 변환할 때는 입력한 양력 날짜의 음력 연월일과 간지를 보여줍니다.",
      "음력에서 양력으로 변환할 때는 해당 음력 날짜가 나타나는 양력 날짜를 1900~2100년 범위에서 검색합니다.",
      "브라우저와 서버의 국제화 캘린더 데이터를 활용한 참고용 변환입니다. 역사적 날짜, 지역별 관습, 공식 서류는 기관 기준을 확인하세요."
    ],
    checkpoints: [
      "음력 윤달 날짜는 해당 연도에 윤달이 있을 때만 변환됩니다.",
      "음력 생일은 매년 양력 날짜가 달라질 수 있습니다.",
      "1900년 이전이나 2100년 이후 날짜는 입력 범위 밖입니다."
    ],
    faqs: [
      { question: "음력 생일도 매년 계산할 수 있나요?", answer: "네. 음력 생일의 연도, 월, 일을 입력하고 음력 → 양력을 선택하면 해당 연도의 양력 생일을 찾을 수 있습니다." },
      { question: "윤달은 어떻게 입력하나요?", answer: "음력 날짜가 윤달이면 윤달을 선택하세요. 해당 연도에 그 윤달이 없으면 변환 가능한 날짜가 없다고 표시됩니다." }
    ],
    calculate(values) {
      const year = Math.min(Math.max(Math.floor(values.year), 1900), 2100);
      const month = Math.min(Math.max(Math.floor(values.month), 1), 12);
      const day = Math.min(Math.max(Math.floor(values.day), 1), 31);

      if (values.direction === 0) {
        const solar = clampDate(year, month, day);
        const lunar = lunarDateParts(solar);

        return {
          headline: formatLunarDate(lunar),
          subline: `${formatKoreanDate(solar)} 양력 기준`,
          rows: [
            { label: "입력 양력", value: formatKoreanDate(solar), tone: "strong" },
            { label: "변환 음력", value: formatLunarDate(lunar), tone: "strong" },
            { label: "음력 연도 간지", value: lunar.yearName ? `${lunar.yearName}년` : "확인 불가" },
            { label: "윤달 여부", value: lunar.isLeapMonth ? "윤달" : "평달" },
            { label: "ISO 날짜", value: formatIsoDate(solar) }
          ],
          chart: [
            { name: "음력월", value: lunar.month },
            { name: "음력일", value: lunar.day },
            { name: "양력월", value: solar.getUTCMonth() + 1 }
          ]
        };
      }

      const solar = findSolarDateFromLunar(year, month, day, values.leapMonth === 1);
      if (!solar) {
        return {
          headline: "변환 가능한 날짜 없음",
          subline: "해당 연도에 입력한 음력 날짜 또는 윤달이 없을 수 있습니다.",
          rows: [
            { label: "입력 음력", value: `${year}년 ${values.leapMonth === 1 ? "윤" : ""}${month}월 ${day}일`, tone: "strong" },
            { label: "확인 결과", value: "변환 가능한 양력 날짜를 찾지 못했습니다.", tone: "strong" },
            { label: "확인 범위", value: "1900년 1월 1일 ~ 2101년 3월 31일" }
          ],
          chart: [
            { name: "음력월", value: month },
            { name: "음력일", value: day },
            { name: "결과", value: 0 }
          ]
        };
      }

      const lunar = lunarDateParts(solar);
      return {
        headline: formatKoreanDate(solar),
        subline: `${formatLunarDate(lunar)} 음력 기준`,
        rows: [
          { label: "입력 음력", value: `${year}년 ${values.leapMonth === 1 ? "윤" : ""}${month}월 ${day}일`, tone: "strong" },
          { label: "변환 양력", value: formatKoreanDate(solar), tone: "strong" },
          { label: "확인된 음력", value: formatLunarDate(lunar) },
          { label: "윤달 여부", value: lunar.isLeapMonth ? "윤달" : "평달" },
          { label: "ISO 날짜", value: formatIsoDate(solar) }
        ],
        chart: [
          { name: "양력월", value: solar.getUTCMonth() + 1 },
          { name: "양력일", value: solar.getUTCDate() },
          { name: "음력월", value: lunar.month }
        ]
      };
    }
  },
  {
    slug: "zodiac-sign",
    title: "별자리 계산기",
    description: "생월과 생일을 입력해 서양 별자리, 날짜 구간, 월별 탄생석, 다음 별자리까지 남은 기간을 확인합니다.",
    category: "생활",
    keywords: ["별자리 계산기", "생일 별자리", "내 별자리", "서양 별자리", "황도 12궁", "탄생석", "월별 탄생석"],
    badge: "생일·탄생석",
    audience: "생일로 자신의 서양 별자리와 탄생석, 날짜 구간을 빠르게 확인하려는 사용자",
    fields: [
      { name: "birthMonth", label: "생월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 3 },
      { name: "birthDay", label: "생일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 21 }
    ],
    guideTitle: "별자리 계산 기준",
    guide: [
      "이 계산기는 일반적으로 많이 쓰이는 서양 점성술의 태양 별자리 날짜 구간을 기준으로 별자리를 판정합니다.",
      "생월과 생일만 입력하면 양자리부터 물고기자리까지 12개 별자리 중 하나를 보여주고, 해당 별자리의 날짜 구간과 월별 탄생석, 다음 별자리 시작일까지 남은 일수를 함께 계산합니다.",
      "별자리 구간은 연도와 시간대, 점성술 체계에 따라 세부 경계가 달라질 수 있습니다. 이 페이지는 재미와 참고용으로 활용하세요."
    ],
    checkpoints: [
      "월과 일을 정확히 입력하세요.",
      "2월 30일처럼 존재하지 않는 날짜는 해당 월의 마지막 날로 보정합니다.",
      "별자리 경계일에 태어난 경우 점성술 체계별 차이가 있을 수 있습니다."
    ],
    faqs: [
      { question: "별자리는 음력 생일로 계산하나요?", answer: "일반적인 서양 별자리는 양력 생일 기준으로 계산합니다." },
      { question: "탄생석은 어떤 기준인가요?", answer: "탄생석은 월별로 널리 알려진 대표 보석을 기준으로 안내합니다. 국가나 전통에 따라 보조 탄생석이 다르게 소개될 수 있습니다." },
      { question: "경계일에 태어나면 왜 사이트마다 다를 수 있나요?", answer: "태양이 별자리 구간을 지나는 시각은 해마다 조금씩 달라질 수 있어, 정밀 점성술에서는 출생연도와 시간까지 보기도 합니다." },
      { question: "이 결과를 운세로 봐도 되나요?", answer: "이 계산기는 별자리 구간을 알려주는 참고 도구입니다. 운세나 성향 설명은 재미로만 봐주세요." }
    ],
    calculate(values) {
      const signs = [
        { name: "염소자리", start: [12, 22], end: [1, 19], element: "흙", keyword: "책임감과 현실감" },
        { name: "물병자리", start: [1, 20], end: [2, 18], element: "공기", keyword: "독창성과 자유로움" },
        { name: "물고기자리", start: [2, 19], end: [3, 20], element: "물", keyword: "공감과 상상력" },
        { name: "양자리", start: [3, 21], end: [4, 19], element: "불", keyword: "추진력과 시작의 에너지" },
        { name: "황소자리", start: [4, 20], end: [5, 20], element: "흙", keyword: "안정감과 꾸준함" },
        { name: "쌍둥이자리", start: [5, 21], end: [6, 21], element: "공기", keyword: "호기심과 소통" },
        { name: "게자리", start: [6, 22], end: [7, 22], element: "물", keyword: "보호 본능과 감수성" },
        { name: "사자자리", start: [7, 23], end: [8, 22], element: "불", keyword: "표현력과 자신감" },
        { name: "처녀자리", start: [8, 23], end: [9, 23], element: "흙", keyword: "분석력과 섬세함" },
        { name: "천칭자리", start: [9, 24], end: [10, 22], element: "공기", keyword: "균형감과 관계 감각" },
        { name: "전갈자리", start: [10, 23], end: [11, 22], element: "물", keyword: "집중력과 깊이" },
        { name: "사수자리", start: [11, 23], end: [12, 21], element: "불", keyword: "탐험심과 확장성" }
      ];
      const birthstones = [
        { month: 1, name: "가넷", meaning: "진실, 우정, 보호", alternatives: "로즈 쿼츠" },
        { month: 2, name: "자수정", meaning: "평온, 지혜, 성실", alternatives: "오닉스" },
        { month: 3, name: "아쿠아마린", meaning: "용기, 행복, 침착함", alternatives: "블러드스톤" },
        { month: 4, name: "다이아몬드", meaning: "영원한 사랑, 순수, 강인함", alternatives: "수정" },
        { month: 5, name: "에메랄드", meaning: "희망, 행운, 치유", alternatives: "크리소프레이즈" },
        { month: 6, name: "진주", meaning: "순수, 건강, 부드러운 지혜", alternatives: "문스톤, 알렉산드라이트" },
        { month: 7, name: "루비", meaning: "열정, 사랑, 생명력", alternatives: "카넬리안" },
        { month: 8, name: "페리도트", meaning: "부부의 행복, 긍정, 풍요", alternatives: "스피넬" },
        { month: 9, name: "사파이어", meaning: "진실, 지혜, 신뢰", alternatives: "라피스 라줄리" },
        { month: 10, name: "오팔", meaning: "희망, 창의성, 행운", alternatives: "투르말린" },
        { month: 11, name: "토파즈", meaning: "우정, 풍요, 자신감", alternatives: "시트린" },
        { month: 12, name: "터키석", meaning: "성공, 보호, 행운", alternatives: "탄자나이트, 지르콘" }
      ];
      const month = Math.min(Math.max(Math.floor(values.birthMonth), 1), 12);
      const lastDay = new Date(2026, month, 0).getDate();
      const day = Math.min(Math.max(Math.floor(values.birthDay), 1), lastDay);
      const birthstone = birthstones[month - 1];
      const dayOfYear = daysBetweenDates(new Date(2026, 0, 1), new Date(2026, month - 1, day)) + 1;

      const toDayOfYear = (date: number[]) => daysBetweenDates(new Date(2026, 0, 1), new Date(2026, date[0] - 1, date[1])) + 1;
      const selected = signs.find((sign) => {
        const start = toDayOfYear(sign.start);
        const end = toDayOfYear(sign.end);
        return start <= end ? dayOfYear >= start && dayOfYear <= end : dayOfYear >= start || dayOfYear <= end;
      }) || signs[0];
      const selectedIndex = signs.findIndex((sign) => sign.name === selected.name);
      const next = signs[(selectedIndex + 1) % signs.length];
      const nextStart = toDayOfYear(next.start);
      const daysUntilNext = nextStart > dayOfYear ? nextStart - dayOfYear : 365 - dayOfYear + nextStart;
      const dateLabel = `${month}월 ${day}일`;
      const rangeLabel = `${selected.start[0]}월 ${selected.start[1]}일 ~ ${selected.end[0]}월 ${selected.end[1]}일`;

      return {
        headline: `${selected.name} · ${birthstone.name}`,
        subline: `${dateLabel} 기준 · ${rangeLabel} · ${month}월 탄생석`,
        rows: [
          { label: "입력 생일", value: dateLabel },
          { label: "별자리", value: selected.name, tone: "strong" },
          { label: "날짜 구간", value: rangeLabel, tone: "strong" },
          { label: "원소", value: selected.element },
          { label: "키워드", value: selected.keyword },
          { label: `${month}월 탄생석`, value: birthstone.name, tone: "strong" },
          { label: "탄생석 의미", value: birthstone.meaning },
          { label: "함께 보는 보석", value: birthstone.alternatives },
          { label: `다음 별자리(${next.name})까지`, value: `${daysUntilNext.toLocaleString("ko-KR")}일` }
        ],
        chart: [
          { name: "올해 경과일", value: dayOfYear },
          { name: "다음 별자리", value: daysUntilNext },
          { name: "구간 참고", value: selectedIndex + 1 }
        ]
      };
    }
  },
  {
    slug: "unit-converter",
    title: "단위변환 계산기",
    description: "길이, 무게, 면적부터 온도·압력·에너지·전력·연비·데이터까지 한 번에 변환합니다.",
    category: "생활",
    keywords: ["단위변환", "공학 단위 변환", "평수 변환", "온도 변환", "압력 변환", "연비 변환"],
    badge: "생활·공학 단위",
    audience: "생활 계산 사용자, 부동산·쇼핑·해외 단위 확인 사용자",
    fields: [
      {
        name: "conversionType",
        label: "변환 종류",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "㎡ → 평", value: 0 },
          { label: "평 → ㎡", value: 1 },
          { label: "kg → lb", value: 2 },
          { label: "lb → kg", value: 3 },
          { label: "cm → inch", value: 4 },
          { label: "inch → cm", value: 5 },
          { label: "km → mile", value: 6 },
          { label: "mile → km", value: 7 },
          { label: "℃ → ℉", value: 8 },
          { label: "℉ → ℃", value: 9 },
          { label: "kPa → bar", value: 10 },
          { label: "bar → kPa", value: 11 },
          { label: "J → kWh", value: 12 },
          { label: "kWh → J", value: 13 },
          { label: "W → kW", value: 14 },
          { label: "kW → W", value: 15 },
          { label: "m/s → km/h", value: 16 },
          { label: "km/h → m/s", value: 17 },
          { label: "도 → 라디안", value: 18 },
          { label: "라디안 → 도", value: 19 },
          { label: "km/L → L/100km", value: 20 },
          { label: "L/100km → km/L", value: 21 },
          { label: "MB → GB", value: 22 },
          { label: "GB → MB", value: 23 },
          { label: "mL → L", value: 24 },
          { label: "L → mL", value: 25 },
          { label: "분 → 시간", value: 26 },
          { label: "시간 → 분", value: 27 },
          { label: "L/s → L/min", value: 28 },
          { label: "L/min → L/s", value: 29 },
          { label: "V → mV", value: 30 },
          { label: "mV → V", value: 31 },
          { label: "A → mA", value: 32 },
          { label: "mA → A", value: 33 },
          { label: "Ω → kΩ", value: 34 },
          { label: "kΩ → Ω", value: 35 },
          { label: "Gy → mGy", value: 36 },
          { label: "mGy → Gy", value: 37 },
          { label: "Sv → mSv", value: 38 },
          { label: "mSv → Sv", value: 39 },
          { label: "Bq → kBq", value: 40 },
          { label: "kBq → Bq", value: 41 },
          { label: "cd → mcd", value: 42 },
          { label: "mcd → cd", value: 43 },
          { label: "A·turn → kA·turn", value: 44 },
          { label: "kA·turn → A·turn", value: 45 },
          { label: "US cup → L", value: 46 },
          { label: "L → US cup", value: 47 },
          { label: "US gal → L", value: 48 },
          { label: "L → US gal", value: 49 }
        ]
      },
      { name: "inputValue", label: "입력값", type: "number", unit: "", min: 0, max: 1000000, step: 0.01, defaultValue: 84 }
    ],
    guideTitle: "단위변환 기준",
    guide: [
      "이 계산기는 생활에서 자주 쓰는 면적, 무게, 길이뿐 아니라 온도, 압력, 에너지, 전력, 시간, 부피, 유량, 전기, 방사선, 광도, 자기력 단위를 빠르게 바꾸는 용도입니다.",
      "부동산에서는 1평을 약 3.305785㎡로 보고, 공학 데이터에서는 kPa/bar, W/kW, V/mV, Gy/mGy, Sv/mSv 같은 단위 변환이 자주 사용됩니다.",
      "실무 문서에서는 소수점 자릿수 기준이 따로 정해질 수 있으므로 제출용 숫자는 해당 기관이나 계약 문서 기준에 맞춰 반올림해야 합니다."
    ],
    checkpoints: [
      "평수 변환은 소수점 자릿수 기준에 따라 체감값이 조금 달라질 수 있습니다.",
      "온도는 섭씨·화씨의 기준점이 달라 단순 곱셈이 아니라 보정값을 적용합니다.",
      "연비는 km/L와 L/100km가 역수 관계라 값이 커질수록 효율이 항상 같은 방향으로 움직이지 않습니다.",
      "공식 제출용 수치는 별도 반올림 기준이 있을 수 있습니다."
    ],
    faqs: [
      { question: "84㎡는 몇 평인가요?", answer: "대략 25.4평 수준입니다. 소수점 자릿수에 따라 표기값은 조금 달라질 수 있습니다." },
      { question: "파운드는 정확히 몇 kg인가요?", answer: "1lb는 약 0.45359237kg입니다." }
    ],
    calculate(values) {
      const input = values.inputValue;
      const type = values.conversionType;
      if ((type === 20 || type === 21) && input <= 0) {
        throw new Error("연비 변환은 0보다 큰 값을 입력해 주세요.");
      }
      const output =
        type === 0 ? input / 3.305785 :
        type === 1 ? input * 3.305785 :
        type === 2 ? input * 2.2046226218 :
        type === 3 ? input * 0.45359237 :
        type === 4 ? input / 2.54 :
        type === 5 ? input * 2.54 :
        type === 6 ? input * 0.6213711922 :
        type === 7 ? input * 1.609344 :
        type === 8 ? input * 9 / 5 + 32 :
        type === 9 ? (input - 32) * 5 / 9 :
        type === 10 ? input / 100 :
        type === 11 ? input * 100 :
        type === 12 ? input / 3600000 :
        type === 13 ? input * 3600000 :
        type === 14 ? input / 1000 :
        type === 15 ? input * 1000 :
        type === 16 ? input * 3.6 :
        type === 17 ? input / 3.6 :
        type === 18 ? input * Math.PI / 180 :
        type === 19 ? input * 180 / Math.PI :
        type === 20 ? 100 / input :
        type === 21 ? 100 / input :
        type === 22 ? input / 1024 :
        type === 23 ? input * 1024 :
        type === 24 ? input / 1000 :
        type === 25 ? input * 1000 :
        type === 26 ? input / 60 :
        type === 27 ? input * 60 :
        type === 28 ? input * 60 :
        type === 29 ? input / 60 :
        type === 30 ? input * 1000 :
        type === 31 ? input / 1000 :
        type === 32 ? input * 1000 :
        type === 33 ? input / 1000 :
        type === 34 ? input / 1000 :
        type === 35 ? input * 1000 :
        type === 36 ? input * 1000 :
        type === 37 ? input / 1000 :
        type === 38 ? input * 1000 :
        type === 39 ? input / 1000 :
        type === 40 ? input / 1000 :
        type === 41 ? input * 1000 :
        type === 42 ? input * 1000 :
        type === 43 ? input / 1000 :
        type === 44 ? input / 1000 :
        type === 45 ? input * 1000 :
        type === 46 ? input * 0.2365882365 :
        type === 47 ? input / 0.2365882365 :
        type === 48 ? input * 3.785411784 :
        input / 3.785411784;

      const labels = [
        ["㎡", "평"],
        ["평", "㎡"],
        ["kg", "lb"],
        ["lb", "kg"],
        ["cm", "inch"],
        ["inch", "cm"],
        ["km", "mile"],
        ["mile", "km"],
        ["℃", "℉"],
        ["℉", "℃"],
        ["kPa", "bar"],
        ["bar", "kPa"],
        ["J", "kWh"],
        ["kWh", "J"],
        ["W", "kW"],
        ["kW", "W"],
        ["m/s", "km/h"],
        ["km/h", "m/s"],
        ["도", "rad"],
        ["rad", "도"],
        ["km/L", "L/100km"],
        ["L/100km", "km/L"],
        ["MB", "GB"],
        ["GB", "MB"],
        ["mL", "L"],
        ["L", "mL"],
        ["분", "시간"],
        ["시간", "분"],
        ["L/s", "L/min"],
        ["L/min", "L/s"],
        ["V", "mV"],
        ["mV", "V"],
        ["A", "mA"],
        ["mA", "A"],
        ["Ω", "kΩ"],
        ["kΩ", "Ω"],
        ["Gy", "mGy"],
        ["mGy", "Gy"],
        ["Sv", "mSv"],
        ["mSv", "Sv"],
        ["Bq", "kBq"],
        ["kBq", "Bq"],
        ["cd", "mcd"],
        ["mcd", "cd"],
        ["A·turn", "kA·turn"],
        ["kA·turn", "A·turn"],
        ["US cup", "L"],
        ["L", "US cup"],
        ["US gal", "L"],
        ["L", "US gal"]
      ];
      const [from, to] = labels[type] || ["", ""];

      return {
        headline: `${output.toLocaleString("ko-KR", { maximumFractionDigits: 4 })}${to}`,
        subline: `${input.toLocaleString("ko-KR", { maximumFractionDigits: 4 })}${from} → ${to}`,
        rows: [
          { label: "입력 단위", value: from },
          { label: "입력값", value: `${input.toLocaleString("ko-KR", { maximumFractionDigits: 4 })}${from}` },
          { label: "변환 결과", value: `${output.toLocaleString("ko-KR", { maximumFractionDigits: 4 })}${to}`, tone: "strong" }
        ],
        chart: [
          { name: "입력", value: input },
          { name: "출력", value: output },
          { name: "차이", value: Math.abs(output - input) }
        ]
      };
    }
  },
  {
    slug: "real-estate-acquisition-tax",
    title: "부동산 취득세 계산기",
    description: "주택 취득가액을 기준으로 취득세와 지방교육세를 계산합니다.",
    category: "금융",
    keywords: ["취득세 계산기", "부동산 취득세", "주택 취득세"],
    badge: "2026년 지방세법 기준",
    audience: "주택 매수 예정자, 부동산 비용 확인 사용자",
    fields: [
      { name: "homePrice", label: "주택 취득가액", type: "number", unit: "원", min: 10000000, max: 5000000000, step: 1000000, defaultValue: 600000000 }
    ],
    guideTitle: "주택 취득세 계산 기준",
    guide: [
      "2026년 7월 1일 시행 지방세법 제11조 기준으로, 유상거래 주택 취득세는 6억원 이하 1%, 6억원 초과 9억원 이하 구간식, 9억원 초과 3% 구조를 적용합니다.",
      "지방세법 제151조 구조상 주택 유상취득에 대한 지방교육세는 취득세 계산액의 약 10% 수준으로 함께 계산할 수 있습니다. 이 페이지는 그 구조를 단순화해 참고값으로 표시합니다.",
      "실제 납부세액은 주택 수, 조정대상지역 여부, 법인 취득, 생애최초 특례, 농어촌특별세 적용 여부에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "현재 계산기는 일반적인 주택 유상취득 기준입니다.",
      "다주택 중과, 법인 취득, 특례 감면은 포함하지 않았습니다.",
      "지방교육세는 법 조문 구조를 단순화한 참고 계산값입니다."
    ],
    faqs: [
      { question: "6억 초과 9억 이하는 어떻게 계산하나요?", answer: "지방세법 제11조의 구간식에 따라 세율이 1%에서 3% 사이로 올라갑니다." },
      { question: "농어촌특별세도 포함되나요?", answer: "아니요. 현재 화면은 취득세와 지방교육세 중심입니다." }
    ],
    calculate(values) {
      const rate = realEstateAcquisitionRate(values.homePrice);
      const acquisitionTax = values.homePrice * rate;
      const educationTax = acquisitionTax * 0.1;
      const total = acquisitionTax + educationTax;
      return {
        headline: formatWon(total),
        subline: `취득세 ${formatWon(acquisitionTax)} + 지방교육세 ${formatWon(educationTax)}`,
        rows: [
          { label: "주택 취득가액", value: formatWon(values.homePrice) },
          { label: "적용 세율", value: formatPercent(rate * 100, 4) },
          { label: "취득세", value: formatWon(acquisitionTax), tone: "strong" },
          { label: "지방교육세", value: formatWon(educationTax) },
          { label: "합계 참고세액", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "취득세", value: acquisitionTax },
          { name: "지방교육세", value: educationTax },
          { name: "합계", value: total }
        ]
      };
    }
  },
  {
    slug: "car-maintenance",
    title: "자동차 유지비 계산기",
    description: "주행거리, 연비, 유류비, 보험료, 세금, 주차비를 기준으로 월 자동차 유지비를 계산합니다.",
    category: "금융",
    keywords: ["자동차 유지비 계산기", "월 차량비", "유류비 계산"],
    badge: "월 운영비 추정",
    audience: "차량 보유자, 구매 검토자",
    fields: [
      { name: "monthlyDistance", label: "월 주행거리", type: "number", unit: "km", min: 0, max: 10000, step: 10, defaultValue: 1000 },
      { name: "fuelEfficiency", label: "연비", type: "number", unit: "km/L", min: 1, max: 40, step: 0.1, defaultValue: 12 },
      { name: "fuelPrice", label: "유류 단가", type: "number", unit: "원/L", min: 500, max: 4000, step: 10, defaultValue: 1700 },
      { name: "annualInsurance", label: "연 보험료", type: "number", unit: "원", min: 0, max: 5000000, step: 10000, defaultValue: 900000 },
      { name: "annualTax", label: "연 자동차세", type: "number", unit: "원", min: 0, max: 3000000, step: 10000, defaultValue: 400000 },
      { name: "monthlyParking", label: "월 주차/기타비", type: "number", unit: "원", min: 0, max: 1000000, step: 10000, defaultValue: 150000 }
    ],
    guideTitle: "자동차 유지비 계산 기준",
    guide: [
      "자동차 유지비는 유류비뿐 아니라 보험료, 자동차세, 주차비, 소모품, 통행료 등 반복 비용을 같이 봐야 정확해집니다.",
      "이 계산기는 월 주행거리와 연비를 기준으로 유류비를 계산하고, 연간 고정비를 월 기준으로 나눠 합산하는 구조입니다.",
      "정비비, 타이어 교체, 감가상각, 할부이자, 통행료는 운행 패턴과 차량 종류에 따라 크게 달라지므로 필요하면 별도 반영해야 합니다."
    ],
    checkpoints: [
      "연비는 실제 도심 주행 기준으로 입력하는 편이 정확합니다.",
      "보험료와 자동차세는 월이 아니라 연 비용을 월 환산합니다.",
      "할부금은 유지비와 별도 자금 계획 항목으로 보는 것이 좋습니다."
    ],
    faqs: [
      { question: "전기차도 계산할 수 있나요?", answer: "현재는 유류비 기준 구조라 전기차는 연료 단가와 효율을 전비 개념으로 단순 치환해 참고용으로만 쓰는 것이 좋습니다." },
      { question: "정비비는 왜 없나요?", answer: "차종과 주행 습관에 따라 차이가 커서 기본 계산에서는 제외했습니다." }
    ],
    calculate(values) {
      const fuelCost = values.fuelEfficiency > 0 ? values.monthlyDistance / values.fuelEfficiency * values.fuelPrice : 0;
      const insuranceMonthly = values.annualInsurance / 12;
      const taxMonthly = values.annualTax / 12;
      const total = fuelCost + insuranceMonthly + taxMonthly + values.monthlyParking;
      return {
        headline: formatWon(total),
        subline: `월 유류비 ${formatWon(fuelCost)} · 연 고정비 월환산 포함`,
        rows: [
          { label: "유류비", value: formatWon(fuelCost), tone: "strong" },
          { label: "보험료 월환산", value: formatWon(insuranceMonthly) },
          { label: "자동차세 월환산", value: formatWon(taxMonthly) },
          { label: "주차/기타비", value: formatWon(values.monthlyParking) },
          { label: "월 유지비 합계", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "유류비", value: fuelCost },
          { name: "보험료", value: insuranceMonthly },
          { name: "기타", value: taxMonthly + values.monthlyParking }
        ]
      };
    }
  },
  {
    slug: "traffic-fine-penalty",
    title: "자동차 과태료·범칙금 계산기",
    description: "속도위반, 신호위반, 주정차 위반 등 주요 교통법규 위반의 과태료·범칙금·벌점과 자진납부 감경액을 추정합니다.",
    category: "생활",
    keywords: ["자동차 과태료 계산기", "범칙금 계산기", "교통 과태료", "속도위반 과태료", "신호위반 범칙금", "벌점 계산"],
    badge: "과태료·범칙금·벌점 비교",
    audience: "무인단속 고지서나 현장단속 통고처분 금액을 빠르게 비교하려는 운전자",
    fields: [
      {
        name: "violationType",
        label: "위반 항목",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "속도위반 20km/h 이하", value: 0 },
          { label: "속도위반 20~40km/h 초과", value: 1 },
          { label: "속도위반 40~60km/h 초과", value: 2 },
          { label: "속도위반 60km/h 초과", value: 3 },
          { label: "신호·지시 위반", value: 4 },
          { label: "중앙선 침범", value: 5 },
          { label: "버스전용차로 위반", value: 6 },
          { label: "주정차 위반", value: 7 },
          { label: "운전 중 휴대전화 사용", value: 8 },
          { label: "안전띠 미착용", value: 9 }
        ],
        help: "도로교통법 시행령 별표의 대표적인 승용·승합·이륜 기준을 간이 표로 반영합니다."
      },
      {
        name: "vehicleType",
        label: "차종",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "승용차", value: 0 },
          { label: "승합차 등", value: 1 },
          { label: "이륜차 등", value: 2 }
        ]
      },
      {
        name: "enforcementType",
        label: "단속 방식",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "경찰 현장단속(범칙금)", value: 0 },
          { label: "무인카메라·고지서(과태료)", value: 1 }
        ],
        help: "현장단속은 운전자에게 범칙금과 벌점이 부과될 수 있고, 무인단속 과태료는 보통 차량 소유자에게 부과됩니다."
      },
      {
        name: "protectionZone",
        label: "어린이보호구역 등 가중 구역",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "일반 구역", value: 0 },
          { label: "보호구역 가중 적용", value: 1 }
        ],
        help: "속도·신호·주정차 위반은 보호구역 여부에 따라 금액이 커질 수 있어 2배 간이 가중으로 표시합니다."
      },
      {
        name: "earlyPayment",
        label: "의견제출 기한 내 자진납부",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "해당 없음", value: 0 },
          { label: "자진납부 감경 검토", value: 1 }
        ],
        help: "일부 과태료는 의견제출 기한 내 자진납부 시 20% 감경 대상이 될 수 있습니다."
      },
      { name: "overdueMonths", label: "미납 개월 수", type: "number", unit: "개월", min: 0, max: 60, step: 1, defaultValue: 0 }
    ],
    guideTitle: "자동차 과태료·범칙금 계산 기준",
    guide: [
      "무인카메라 단속은 운전자를 특정하기 어려워 차량 소유자에게 과태료가 부과되는 경우가 많고, 현장단속은 실제 운전자에게 범칙금과 벌점이 함께 부과될 수 있습니다.",
      "이 계산기는 속도위반, 신호·지시 위반, 중앙선 침범, 버스전용차로 위반, 주정차 위반, 운전 중 휴대전화 사용, 안전띠 미착용의 대표 금액을 승용차·승합차·이륜차 기준으로 빠르게 비교합니다.",
      "과태료 자진납부 20% 감경은 모든 위반에 자동 적용되는 것이 아니므로 고지서의 감경 표시와 경찰청 교통민원24 또는 관할 기관 안내를 함께 확인해야 합니다."
    ],
    checkpoints: [
      "범칙금은 금액이 과태료보다 낮아 보여도 벌점과 운전경력상 불이익이 생길 수 있습니다.",
      "어린이보호구역, 노인·장애인보호구역, 주정차 특별구역은 일반 기준보다 금액이 커질 수 있습니다.",
      "미납 가산금은 실제 고지서, 체납 기간, 관계 법령에 따라 달라질 수 있으므로 이 계산기는 참고용으로만 사용하세요."
    ],
    faqs: [
      { question: "과태료와 범칙금 중 무엇이 더 유리한가요?", answer: "무인단속 과태료는 보통 벌점이 없지만 금액이 범칙금보다 높을 수 있습니다. 범칙금은 운전자에게 부과되어 벌점과 기록이 생길 수 있으므로 금액만 비교하면 안 됩니다." },
      { question: "자진납부 감경은 항상 20%인가요?", answer: "아니요. 일부 경미한 과태료 항목에서 의견제출 기한 내 납부할 때 적용될 수 있습니다. 실제 감경 여부는 고지서와 교통민원24 안내를 확인해야 합니다." },
      { question: "정확한 미납 내역은 어디서 확인하나요?", answer: "경찰청 교통민원24(eFine)에서 미납 과태료, 미납 범칙금, 최근 무인단속 내역을 확인할 수 있습니다." }
    ],
    calculate(values) {
      const ruleKey = trafficRuleKey(values.violationType);
      const vehicleKey = trafficVehicleKey(values.vehicleType);
      const rule = trafficFineRules[ruleKey];
      const isCamera = values.enforcementType === 1;
      const isProtectionZone = values.protectionZone === 1;
      const basePenalty = applyTrafficProtectionZone(rule.penalty[vehicleKey], isProtectionZone, ruleKey);
      const baseFine = applyTrafficProtectionZone(rule.fine[vehicleKey], isProtectionZone, ruleKey);
      const selectedBase = isCamera ? basePenalty : baseFine;
      const canEarlyDiscount = isCamera && values.earlyPayment === 1 && rule.earlyDiscountable && values.overdueMonths === 0;
      const discount = canEarlyDiscount ? selectedBase * 0.2 : 0;
      const afterDiscount = selectedBase - discount;
      const overdueMonths = Math.max(Math.floor(values.overdueMonths), 0);
      const surchargeRate = overdueMonths > 0 ? Math.min(0.03 + overdueMonths * 0.012, 0.75) : 0;
      const surcharge = isCamera ? afterDiscount * surchargeRate : 0;
      const total = afterDiscount + surcharge;
      const points = isCamera ? 0 : rule.points;
      const compareDiff = Math.abs(basePenalty - baseFine);
      const recommendation = isCamera
        ? points > 0
          ? "과태료는 일반적으로 벌점 없이 차량 소유자에게 부과됩니다."
          : "과태료 납부 전 고지서의 감경 여부를 확인하세요."
        : points > 0
          ? `범칙금은 벌점 ${points}점이 함께 부과될 수 있습니다.`
          : "범칙금은 운전자가 특정되는 현장단속 기준입니다.";

      return {
        headline: formatWon(total),
        subline: `${rule.label} · ${isCamera ? "과태료" : "범칙금"} 기준 · ${recommendation}`,
        rows: [
          { label: "기준 위반 항목", value: rule.label, tone: "strong" },
          { label: "과태료 기준액", value: formatWon(basePenalty) },
          { label: "범칙금 기준액", value: formatWon(baseFine) },
          { label: "선택 기준 금액", value: formatWon(selectedBase), tone: "strong" },
          { label: "자진납부 감경 추정", value: discount > 0 ? `-${formatWon(discount)}` : "적용 안 됨" },
          { label: "미납 가산금 추정", value: surcharge > 0 ? formatWon(surcharge) : "0원" },
          { label: "예상 납부액", value: formatWon(total), tone: "strong" },
          { label: "벌점", value: `${points}점`, tone: points > 0 ? "muted" : undefined },
          { label: "과태료·범칙금 차이", value: formatWon(compareDiff) }
        ],
        chart: [
          { name: "과태료", value: basePenalty },
          { name: "범칙금", value: baseFine },
          { name: "예상납부", value: total }
        ]
      };
    }
  },
  {
    slug: "vehicle-inspection-period",
    title: "자동차 검사 기간 계산기",
    description: "자동차 등록일, 차종, 사업용 여부, 검사 유효기간 만료일을 입력해 정기·종합검사 가능 기간과 다음 만료일을 계산합니다.",
    category: "생활",
    keywords: ["자동차 검사 기간 계산기", "자동차 검사 만료일", "자동차 정기검사 기간", "자동차 종합검사 기간", "자동차 검사 주기", "자동차 검사 과태료"],
    badge: "검사 가능 기간",
    audience: "자동차 정기검사·종합검사 만료일과 실제 검사 가능 기간을 확인하려는 운전자",
    fields: [
      {
        name: "calculationMode",
        label: "계산 기준",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "현재 검사유효기간 만료일 기준", value: 0 },
          { label: "신규등록일 기준 최초 검사", value: 1 }
        ],
        help: "자동차등록증이나 TS 안내에서 확인한 검사유효기간 만료일이 있으면 첫 번째를 선택하세요."
      },
      {
        name: "vehicleType",
        label: "차종·용도",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "비사업용 승용·피견인", value: 0 },
          { label: "사업용 승용", value: 1 },
          { label: "비사업용 경형·소형 승합·화물", value: 2 },
          { label: "사업용 경형·소형 승합", value: 3 },
          { label: "사업용 경형·소형 화물", value: 4 },
          { label: "중형·대형 승합", value: 5 },
          { label: "비사업용 중형·대형 화물", value: 6 },
          { label: "사업용 중형 화물", value: 7 },
          { label: "사업용 대형 화물", value: 8 },
          { label: "특수자동차", value: 9 }
        ],
        help: "자동차등록증의 차종과 용도 기준에 맞춰 선택하세요."
      },
      { name: "registrationYear", label: "신규등록 연도", type: "number", unit: "년", min: 1990, max: 2100, step: 1, defaultValue: 2022 },
      { name: "registrationMonth", label: "신규등록 월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 7 },
      { name: "registrationDay", label: "신규등록 일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 1 },
      { name: "expiryYear", label: "검사유효기간 만료 연도", type: "number", unit: "년", min: 1990, max: 2100, step: 1, defaultValue: 2027 },
      { name: "expiryMonth", label: "검사유효기간 만료 월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 6 },
      { name: "expiryDay", label: "검사유효기간 만료 일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 30 }
    ],
    guideTitle: "자동차 검사 기간 계산 기준",
    guide: [
      "자동차 정기검사·종합검사는 차종과 사업용 여부, 차령에 따라 6개월·1년·2년·5년 주기가 달라집니다. 이 계산기는 자동차관리법 시행규칙의 대표 주기를 입력 선택지로 정리했습니다.",
      "검사 가능 기간은 검사유효기간 만료일 90일 전부터 만료일 후 31일까지로 계산합니다. 이 기간 안에 검사를 받으면 다음 검사유효기간은 기존 만료일을 기준으로 이어집니다.",
      "중형·대형 승합, 화물, 특수자동차처럼 차령에 따라 6개월 주기로 바뀌는 차량은 신규등록일과 기준 만료일을 함께 입력해야 현재 주기를 더 정확히 볼 수 있습니다."
    ],
    checkpoints: [
      "검사유효기간 만료일은 자동차등록증, TS 사이버검사소, 검사 안내문 기준을 우선하세요.",
      "종합검사 대상 지역 여부는 주소지와 차종에 따라 달라질 수 있지만 검사 가능 기간 계산 방식은 만료일 기준으로 확인합니다.",
      "검사 지연 과태료는 실제 지연일수와 부과 고지 기준에 따라 달라질 수 있어 참고액으로만 보세요."
    ],
    faqs: [
      { question: "검사 만료일보다 일찍 받아도 손해인가요?", answer: "만료일 전 90일 이내에 검사를 받으면 다음 검사유효기간은 기존 만료일을 기준으로 이어지므로 보통 기간 손해가 없습니다." },
      { question: "종합검사와 정기검사 기간이 다른가요?", answer: "대상 지역과 검사 항목은 다를 수 있지만, 운전자가 확인해야 하는 검사 가능 기간은 검사유효기간 만료일을 기준으로 계산합니다." },
      { question: "검사유효기간 만료일을 모르면 어떻게 하나요?", answer: "자동차등록증이나 TS 사이버검사소에서 먼저 확인하는 것이 가장 정확합니다. 신차라면 신규등록일 기준 최초 검사 모드로 대략적인 첫 만료일을 확인할 수 있습니다." }
    ],
    calculate(values) {
      const today = todayKstDate();
      const rule = vehicleInspectionRule(values.vehicleType);
      const registrationDate = clampDate(values.registrationYear, values.registrationMonth, values.registrationDay);
      const inputExpiryDate = clampDate(values.expiryYear, values.expiryMonth, values.expiryDay);
      const firstExpiryDate = addUtcDays(addMonthsClampedUtc(registrationDate, rule.firstMonths), -1);
      const currentExpiryDate = values.calculationMode === 1 ? firstExpiryDate : inputExpiryDate;
      const ageYears = vehicleAgeYears(registrationDate, currentExpiryDate);
      const recurringMonths = rule.recurringMonths(ageYears);
      const inspectionStartDate = addUtcDays(currentExpiryDate, -90);
      const inspectionEndDate = addUtcDays(currentExpiryDate, 31);
      const nextExpiryDate = addMonthsClampedUtc(currentExpiryDate, recurringMonths);
      const daysToStart = utcDaysBetween(today, inspectionStartDate);
      const daysToEnd = utcDaysBetween(today, inspectionEndDate);
      const overdueDays = Math.max(utcDaysBetween(inspectionEndDate, today), 0);
      const fineEstimate = vehicleInspectionFineEstimate(overdueDays);
      const periodStatus = today < inspectionStartDate
        ? `검사기간 전 · 시작까지 D-${Math.max(daysToStart, 0).toLocaleString("ko-KR")}`
        : today <= inspectionEndDate
          ? `검사 가능 · 종료까지 D-${Math.max(daysToEnd, 0).toLocaleString("ko-KR")}`
          : `검사기간 경과 · ${overdueDays.toLocaleString("ko-KR")}일 지연`;
      const headline = today <= inspectionEndDate
        ? formatKoreanDate(inspectionEndDate)
        : `${overdueDays.toLocaleString("ko-KR")}일 지연`;

      return {
        headline,
        subline: `${rule.label} · ${formatVehicleInspectionMonths(recurringMonths)} 주기 · ${periodStatus}`,
        rows: [
          { label: "계산 기준일", value: formatKoreanDate(today) },
          { label: "차종·용도", value: rule.label, tone: "strong" },
          { label: "신규등록일", value: formatKoreanDate(registrationDate) },
          { label: "적용 검사 주기", value: formatVehicleInspectionMonths(recurringMonths), tone: "strong" },
          { label: "검사유효기간 만료일", value: formatKoreanDate(currentExpiryDate), tone: "strong" },
          { label: "검사 가능 시작일", value: formatKoreanDate(inspectionStartDate) },
          { label: "정상 검사 마지막 날", value: formatKoreanDate(inspectionEndDate), tone: "strong" },
          { label: "현재 상태", value: periodStatus, tone: today > inspectionEndDate ? "muted" : "strong" },
          { label: "다음 예상 만료일", value: formatKoreanDate(nextExpiryDate) },
          { label: "주기 참고", value: rule.note },
          { label: "지연 과태료 참고액", value: fineEstimate > 0 ? formatWon(fineEstimate) : "지연 없음" }
        ],
        chart: [
          { name: "만료일까지", value: Math.max(utcDaysBetween(today, currentExpiryDate), 0) },
          { name: "검사기간", value: 122 },
          { name: "지연일수", value: overdueDays }
        ]
      };
    }
  },
  {
    slug: "auto-installment",
    title: "자동차 할부 계산기",
    description: "차량 가격, 선수금, 금리, 기간을 입력해 월 할부금과 총 이자, 총 납부액을 계산합니다.",
    category: "금융",
    keywords: ["자동차 할부 계산기", "차 할부 계산", "자동차 대출 계산기", "월 할부금 계산", "차량 할부 이자"],
    badge: "월 할부금",
    audience: "신차·중고차 구매 전 월 납입액과 총 이자를 비교하려는 사용자",
    fields: [
      { name: "vehiclePrice", label: "차량 가격", type: "number", unit: "원", min: 0, max: 500000000, step: 100000, defaultValue: 35000000 },
      { name: "downPayment", label: "선수금", type: "number", unit: "원", min: 0, max: 500000000, step: 100000, defaultValue: 7000000 },
      { name: "annualRate", label: "연 금리", type: "number", unit: "%", min: 0, max: 30, step: 0.1, defaultValue: 5.5 },
      { name: "months", label: "할부 기간", type: "number", unit: "개월", min: 1, max: 120, step: 1, defaultValue: 60 },
      { name: "extraFees", label: "취등록·부대비용", type: "number", unit: "원", min: 0, max: 50000000, step: 10000, defaultValue: 2500000 }
    ],
    guideTitle: "자동차 할부 계산 기준",
    guide: [
      "자동차 할부는 차량 가격에서 선수금을 뺀 금액을 대출 원금으로 보고 원리금 균등상환 방식으로 월 납입액을 계산합니다.",
      "취등록세, 보험료, 탁송료, 번호판 비용 등 부대비용은 실제 견적과 다를 수 있어 별도 입력값으로 더해 총 초기 필요 자금을 확인합니다.",
      "프로모션 금리, 잔가보장, 유예할부, 리스·렌트 구조는 일반 원리금 균등상환과 다르므로 계약서 기준으로 다시 확인해야 합니다."
    ],
    checkpoints: [
      "선수금이 차량 가격보다 크면 할부 원금은 0원으로 계산합니다.",
      "월 할부금 외에도 보험료, 자동차세, 유류비 같은 유지비를 함께 봐야 합니다.",
      "금리 1~2%p 차이도 장기 할부에서는 총 이자 차이가 크게 날 수 있습니다."
    ],
    faqs: [
      { question: "무이자 할부도 계산되나요?", answer: "네. 연 금리를 0%로 입력하면 할부 원금을 기간으로 나눈 월 납입액을 보여줍니다." },
      { question: "리스나 장기렌트도 같은 방식인가요?", answer: "아니요. 리스·렌트는 잔존가치, 보험, 세금 포함 여부가 달라 별도 견적 기준으로 봐야 합니다." }
    ],
    calculate(values) {
      const principal = Math.max(values.vehiclePrice - values.downPayment, 0);
      const months = Math.max(Math.floor(values.months), 1);
      const monthlyRate = values.annualRate / 100 / 12;
      const monthlyPayment = monthlyRate === 0
        ? principal / months
        : principal * monthlyRate * (1 + monthlyRate) ** months / ((1 + monthlyRate) ** months - 1);
      const totalInstallment = monthlyPayment * months;
      const totalInterest = totalInstallment - principal;
      const initialCash = values.downPayment + values.extraFees;
      const totalCost = totalInstallment + initialCash;

      return {
        headline: formatWon(monthlyPayment),
        subline: `할부 원금 ${formatWon(principal)} · 총 이자 ${formatWon(totalInterest)}`,
        rows: [
          { label: "월 할부금", value: formatWon(monthlyPayment), tone: "strong" },
          { label: "할부 원금", value: formatWon(principal), tone: "strong" },
          { label: "총 이자", value: formatWon(totalInterest) },
          { label: "할부 총 납부액", value: formatWon(totalInstallment) },
          { label: "초기 필요 현금", value: formatWon(initialCash), tone: "strong" },
          { label: "총 지출 예상", value: formatWon(totalCost) }
        ],
        chart: [
          { name: "원금", value: principal },
          { name: "이자", value: totalInterest },
          { name: "초기비용", value: initialCash }
        ]
      };
    }
  },
  {
    slug: "fuel-cost",
    title: "유류비 계산기",
    description: "주행거리, 연비, 유류 단가를 입력해 예상 주유량, 유류비, 1인당 부담액을 계산합니다.",
    category: "생활",
    keywords: ["유류비 계산기", "기름값 계산기", "주유비 계산", "연비 계산", "교통비 나누기"],
    badge: "주행 유류비",
    audience: "출퇴근, 여행, 장거리 운전 전 예상 기름값을 계산하려는 사용자",
    fields: [
      { name: "distance", label: "편도 주행거리", type: "number", unit: "km", min: 0, max: 5000, step: 1, defaultValue: 120 },
      {
        name: "tripType",
        label: "왕복 여부",
        type: "select",
        defaultValue: 2,
        options: [
          { label: "편도", value: 1 },
          { label: "왕복", value: 2 }
        ]
      },
      { name: "fuelEfficiency", label: "연비", type: "number", unit: "km/L", min: 1, max: 60, step: 0.1, defaultValue: 12 },
      { name: "fuelPrice", label: "유류 단가", type: "number", unit: "원/L", min: 500, max: 4000, step: 10, defaultValue: 1700 },
      { name: "people", label: "나눌 인원", type: "number", unit: "명", min: 1, max: 20, step: 1, defaultValue: 2 },
      { name: "tollParking", label: "통행료·주차비", type: "number", unit: "원", min: 0, max: 1000000, step: 1000, defaultValue: 0 }
    ],
    guideTitle: "유류비 계산 기준",
    guide: [
      "유류비는 주행거리를 실제 연비로 나눠 필요한 연료량을 구하고, 여기에 유류 단가를 곱해 계산합니다.",
      "왕복을 선택하면 입력한 편도 거리를 두 배로 반영합니다. 통행료와 주차비를 입력하면 총 이동 비용과 1인당 부담액을 함께 볼 수 있습니다.",
      "실제 연비는 도심·고속도로 비율, 정체, 적재량, 에어컨 사용, 타이어 상태에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "공인연비보다 실제 주행 연비를 입력하는 편이 정확합니다.",
      "여행 비용을 나눌 때는 통행료와 주차비까지 함께 넣어야 합니다.",
      "유류 단가는 실시간 자동 연동이 아니므로 직접 확인한 가격을 입력하세요."
    ],
    faqs: [
      { question: "전기차 충전비도 계산할 수 있나요?", answer: "단위를 전비(km/kWh)와 충전 단가(원/kWh)처럼 바꿔 입력하면 참고용으로 활용할 수 있습니다." },
      { question: "오늘 기름값이 자동으로 반영되나요?", answer: "아니요. 현재는 사용자가 확인한 L당 유류 단가를 직접 입력하는 방식입니다." }
    ],
    calculate(values) {
      const totalDistance = Math.max(values.distance, 0) * (values.tripType === 2 ? 2 : 1);
      const liters = values.fuelEfficiency > 0 ? totalDistance / values.fuelEfficiency : 0;
      const fuelCost = liters * values.fuelPrice;
      const totalCost = fuelCost + values.tollParking;
      const people = Math.max(Math.floor(values.people), 1);
      const perPerson = totalCost / people;

      return {
        headline: formatWon(totalCost),
        subline: `${totalDistance.toLocaleString("ko-KR")}km 기준 · 예상 주유량 ${formatNumber(liters, 1)}L`,
        rows: [
          { label: "총 주행거리", value: `${totalDistance.toLocaleString("ko-KR")}km`, tone: "strong" },
          { label: "예상 주유량", value: `${formatNumber(liters, 1)}L` },
          { label: "유류비", value: formatWon(fuelCost), tone: "strong" },
          { label: "통행료·주차비", value: formatWon(values.tollParking) },
          { label: "총 이동 비용", value: formatWon(totalCost), tone: "strong" },
          { label: "1인당 부담액", value: formatWon(perPerson), tone: "strong" }
        ],
        chart: [
          { name: "유류비", value: fuelCost },
          { name: "통행·주차", value: values.tollParking },
          { name: "1인당", value: perPerson }
        ]
      };
    }
  },
  {
    slug: "estimated-mileage-calculator",
    title: "예상주행거리 계산기",
    description: "평일과 주말 하루 평균 주행거리를 입력해 연간 예상주행거리, 월평균·주평균 주행거리를 계산합니다.",
    category: "생활",
    keywords: ["예상주행거리 계산기", "연간 주행거리 계산", "자동차 주행거리 계산", "평일 주말 주행거리", "차량 연간 km"],
    badge: "연간 주행거리",
    audience: "자동차 유지비, 보험 마일리지 특약, 중고차 감가, 유류비를 계산하기 전에 연간 주행거리를 추정하려는 운전자",
    fields: [
      { name: "weekdayDistance", label: "평일 1일 주행거리", type: "number", unit: "km", min: 0, max: 1000, step: 1, defaultValue: 30 },
      { name: "weekendDistance", label: "주말·공휴일 1일 주행거리", type: "number", unit: "km", min: 0, max: 1000, step: 1, defaultValue: 50 },
      { name: "weekdayDays", label: "평일 일수", type: "number", unit: "일/년", min: 0, max: 366, step: 1, defaultValue: 261 },
      { name: "weekendDays", label: "주말·공휴일 일수", type: "number", unit: "일/년", min: 0, max: 366, step: 1, defaultValue: 104 },
      { name: "extraAnnualDistance", label: "명절·여행 등 추가거리", type: "number", unit: "km/년", min: 0, max: 100000, step: 10, defaultValue: 0 }
    ],
    guideTitle: "예상주행거리 계산 기준",
    guide: [
      "참조한 오리터 예상주행거리 계산기처럼 평일 1일 주행거리와 주말 1일 주행거리를 나눠 입력하고, 기본값은 평일 261일·주말 및 공휴일 104일로 계산합니다.",
      "연간 예상주행거리는 평일 1일 주행거리×평일 일수 + 주말 1일 주행거리×주말 일수 + 추가 연간 주행거리로 계산합니다.",
      "계산 결과는 자동차 유지비, 유류비, 보험 마일리지 특약, 중고차 감가를 가늠하기 위한 참고값입니다. 실제 주행거리는 계절, 여행, 출퇴근 변화에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "출퇴근 왕복거리는 하루에 실제 움직이는 총 거리를 입력하세요.",
      "주말 장거리 운전이 잦다면 주말·공휴일 1일 주행거리를 보수적으로 높게 잡는 편이 좋습니다.",
      "명절, 휴가, 출장처럼 반복되지 않는 장거리 이동은 추가거리 항목에 따로 넣으면 계산이 덜 흔들립니다."
    ],
    faqs: [
      { question: "평일 261일, 주말 104일은 어디서 온 값인가요?", answer: "참조 페이지의 기본 계산 방식입니다. 일반적인 1년을 평일 261일, 주말·공휴일 104일로 나눠 간편 추정하는 방식입니다." },
      { question: "보험 마일리지 특약에도 쓸 수 있나요?", answer: "네. 다만 보험사는 실제 계기판 주행거리와 약관 기준을 따르므로, 이 계산기는 가입 전 예상 범위를 잡는 참고용으로 보세요." },
      { question: "유류비 계산과 어떻게 연결되나요?", answer: "여기서 나온 연간 예상주행거리를 월 단위로 나누거나 그대로 사용해 유류비 계산기의 주행거리 입력값으로 활용할 수 있습니다." }
    ],
    calculate(values) {
      const weekdayDays = Math.min(Math.max(Math.floor(values.weekdayDays), 0), 366);
      const weekendDays = Math.min(Math.max(Math.floor(values.weekendDays), 0), 366);
      const weekdayDistance = Math.max(values.weekdayDistance, 0);
      const weekendDistance = Math.max(values.weekendDistance, 0);
      const extraAnnualDistance = Math.max(values.extraAnnualDistance, 0);
      const weekdayTotal = weekdayDistance * weekdayDays;
      const weekendTotal = weekendDistance * weekendDays;
      const annualDistance = weekdayTotal + weekendTotal + extraAnnualDistance;
      const monthlyAverage = annualDistance / 12;
      const weeklyAverage = annualDistance / 52;
      const dailyAverage = annualDistance / 365;
      const activeDays = weekdayDays + weekendDays;
      const activeDayAverage = activeDays > 0 ? (weekdayTotal + weekendTotal) / activeDays : 0;
      const weekendShare = annualDistance > 0 ? weekendTotal / annualDistance * 100 : 0;
      const weekdayShare = annualDistance > 0 ? weekdayTotal / annualDistance * 100 : 0;

      return {
        headline: `${formatNumber(annualDistance, 0)}km`,
        subline: `월평균 ${formatNumber(monthlyAverage, 0)}km · 주평균 ${formatNumber(weeklyAverage, 0)}km · 하루평균 ${formatNumber(dailyAverage, 1)}km`,
        rows: [
          { label: "연간 예상주행거리", value: `${formatNumber(annualDistance, 0)}km`, tone: "strong" },
          { label: "평일 주행거리 합계", value: `${formatNumber(weekdayTotal, 0)}km (${formatPercent(weekdayShare, 1)})`, tone: "strong" },
          { label: "주말·공휴일 주행거리 합계", value: `${formatNumber(weekendTotal, 0)}km (${formatPercent(weekendShare, 1)})`, tone: "strong" },
          { label: "명절·여행 등 추가거리", value: `${formatNumber(extraAnnualDistance, 0)}km` },
          { label: "월평균 주행거리", value: `${formatNumber(monthlyAverage, 0)}km`, tone: "strong" },
          { label: "주평균 주행거리", value: `${formatNumber(weeklyAverage, 0)}km` },
          { label: "연중 하루평균", value: `${formatNumber(dailyAverage, 1)}km` },
          { label: "운행일 기준 하루평균", value: `${formatNumber(activeDayAverage, 1)}km` },
          { label: "계산 일수", value: `평일 ${weekdayDays.toLocaleString("ko-KR")}일 · 주말/공휴일 ${weekendDays.toLocaleString("ko-KR")}일` }
        ],
        chart: [
          { name: "평일", value: weekdayTotal },
          { name: "주말", value: weekendTotal },
          { name: "추가", value: extraAnnualDistance }
        ]
      };
    }
  },
  {
    slug: "moving-cost",
    title: "이사 비용 계산기",
    description: "집 크기, 거리, 엘리베이터 여부, 사다리차 여부를 기준으로 이사 비용을 추정합니다.",
    category: "금융",
    keywords: ["이사 비용 계산기", "포장이사 견적", "사다리차 비용"],
    badge: "견적 전 참고용",
    audience: "이사 예정자, 포장이사 비교 사용자",
    fields: [
      { name: "homeSizePyeong", label: "집 크기", type: "number", unit: "평", min: 5, max: 100, step: 1, defaultValue: 24 },
      { name: "distanceKm", label: "이사 거리", type: "number", unit: "km", min: 1, max: 500, step: 1, defaultValue: 15 },
      {
        name: "elevator",
        label: "엘리베이터 사용",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "사용 가능", value: 1 },
          { label: "사용 불가", value: 0 }
        ]
      },
      {
        name: "ladderTruck",
        label: "사다리차 사용",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "미사용", value: 0 },
          { label: "사용", value: 1 }
        ]
      }
    ],
    guideTitle: "이사 비용 계산 기준",
    guide: [
      "실제 포장이사 견적은 짐의 양, 거리, 층수, 엘리베이터 사용 가능 여부, 사다리차 필요 여부에 따라 크게 달라집니다.",
      "이 계산기는 평형대별 기본 비용에 거리 가산, 엘리베이터 불가 가산, 사다리차 가산을 더해 참고용 금액을 추정합니다.",
      "성수기, 주말, 손 없는 날, 보관이사 여부, 폐기물 처리 비용은 별도 견적 요소라 실제 금액과 차이가 날 수 있습니다."
    ],
    checkpoints: [
      "짐의 실제 양이 평형보다 더 중요할 수 있습니다.",
      "엘리베이터 불가와 사다리차 사용은 비용 차이를 크게 만듭니다.",
      "실제 계약 전에는 최소 2~3곳 비교 견적이 필요합니다."
    ],
    faqs: [
      { question: "원룸도 계산 가능한가요?", answer: "네. 평수를 작게 입력하면 참고용 금액을 볼 수 있습니다." },
      { question: "손 없는 날 비용도 반영되나요?", answer: "아니요. 시즌성과 날짜 프리미엄은 제외했습니다." }
    ],
    calculate(values) {
      const base = values.homeSizePyeong <= 10 ? 250000 : values.homeSizePyeong <= 20 ? 450000 : values.homeSizePyeong <= 30 ? 700000 : 1000000 + Math.max(values.homeSizePyeong - 30, 0) * 25000;
      const distanceCost = values.distanceKm * 5000;
      const elevatorSurcharge = values.elevator === 1 ? 0 : 150000;
      const ladderTruckCost = values.ladderTruck === 1 ? 180000 : 0;
      const total = base + distanceCost + elevatorSurcharge + ladderTruckCost;
      return {
        headline: formatWon(total),
        subline: `기본 ${formatWon(base)} + 거리 ${formatWon(distanceCost)}`,
        rows: [
          { label: "기본 이사비", value: formatWon(base) },
          { label: "거리 가산", value: formatWon(distanceCost) },
          { label: "엘리베이터 가산", value: formatWon(elevatorSurcharge) },
          { label: "사다리차 비용", value: formatWon(ladderTruckCost) },
          { label: "예상 이사비", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "기본", value: base },
          { name: "거리", value: distanceCost },
          { name: "추가비", value: elevatorSurcharge + ladderTruckCost }
        ]
      };
    }
  },
  {
    slug: "mobile-plan",
    title: "휴대폰 요금 계산기",
    description: "기본요금, 데이터 옵션, 선택약정 할인, 가족결합을 반영해 월 통신비를 계산합니다.",
    category: "금융",
    keywords: ["휴대폰 요금 계산기", "선택약정 할인", "통신비 계산"],
    badge: "월 통신비 비교",
    audience: "요금제 변경 사용자, 통신비 절감 사용자",
    fields: [
      { name: "baseFee", label: "기본 요금제", type: "number", unit: "원", min: 0, max: 200000, step: 1000, defaultValue: 69000 },
      { name: "extraOptions", label: "부가서비스", type: "number", unit: "원", min: 0, max: 100000, step: 1000, defaultValue: 5000 },
      {
        name: "contractDiscount",
        label: "선택약정 할인",
        type: "select",
        defaultValue: 25,
        options: [
          { label: "없음", value: 0 },
          { label: "25%", value: 25 }
        ]
      },
      { name: "familyDiscount", label: "가족/결합 할인", type: "number", unit: "원", min: 0, max: 100000, step: 1000, defaultValue: 10000 }
    ],
    guideTitle: "휴대폰 요금 계산 기준",
    guide: [
      "휴대폰 요금은 기본요금, 데이터·부가서비스, 선택약정 할인, 가족결합 할인, 기기할부금으로 나뉘어 보는 것이 가장 명확합니다.",
      "이 계산기는 통신서비스 요금 중심이며, 단말기 할부금과 보험료는 제외한 구조입니다.",
      "실제 청구금액은 부가세, 단말기 할부, 콘텐츠 이용료, 멤버십 조건, 프로모션 할인 종료 여부에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "선택약정 할인은 보통 기본요금에 적용됩니다.",
      "가족결합 할인은 통신사별 조건과 묶는 회선 수에 따라 다릅니다.",
      "단말기 할부금은 통신비와 분리해서 보는 것이 좋습니다."
    ],
    faqs: [
      { question: "공시지원금과 선택약정은 같이 적용되나요?", answer: "일반적으로 중복 적용되지 않습니다. 현재 계산기는 선택약정 중심입니다." },
      { question: "부가세까지 포함되나요?", answer: "현재는 입력한 금액 기준 합산이며, 세부 청구 구조는 통신사 청구서와 다를 수 있습니다." }
    ],
    calculate(values) {
      const discount = values.baseFee * (values.contractDiscount / 100);
      const total = Math.max(values.baseFee + values.extraOptions - discount - values.familyDiscount, 0);
      return {
        headline: formatWon(total),
        subline: `선택약정 할인 ${formatWon(discount)} 반영`,
        rows: [
          { label: "기본요금", value: formatWon(values.baseFee) },
          { label: "부가서비스", value: formatWon(values.extraOptions) },
          { label: "선택약정 할인", value: `-${formatWon(discount)}` },
          { label: "가족/결합 할인", value: `-${formatWon(values.familyDiscount)}` },
          { label: "예상 월 통신비", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "기본+옵션", value: values.baseFee + values.extraOptions },
          { name: "할인", value: discount + values.familyDiscount },
          { name: "최종", value: total }
        ]
      };
    }
  },
  {
    slug: "seller-profit",
    title: "판매자 수익 계산기",
    description: "판매가, 원가, 수수료율, 광고비, 배송비를 기준으로 판매 수익과 마진율을 계산합니다.",
    category: "금융",
    keywords: ["판매자 계산기", "마진율 계산기", "스마트스토어 수익"],
    badge: "판매 수익성 분석",
    audience: "온라인 셀러, 자사몰 운영자, 마켓 판매자",
    fields: [
      { name: "salePrice", label: "판매가", type: "number", unit: "원", min: 0, max: 10000000, step: 1000, defaultValue: 39900 },
      { name: "costPrice", label: "원가", type: "number", unit: "원", min: 0, max: 10000000, step: 1000, defaultValue: 15000 },
      { name: "feeRate", label: "플랫폼 수수료율", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 6 },
      { name: "adCost", label: "건당 광고비", type: "number", unit: "원", min: 0, max: 1000000, step: 100, defaultValue: 3000 },
      { name: "shippingCost", label: "건당 배송비 부담", type: "number", unit: "원", min: 0, max: 1000000, step: 100, defaultValue: 3500 }
    ],
    guideTitle: "판매 수익 계산 기준",
    guide: [
      "판매 수익은 판매가에서 원가만 빼는 것이 아니라 플랫폼 수수료, 광고비, 배송비, 포장비, 반품 비용까지 같이 봐야 정확해집니다.",
      "이 계산기는 주문 1건 기준으로 플랫폼 수수료율을 판매가에 적용하고, 원가·광고비·배송비를 차감해 순이익을 계산합니다.",
      "실제 사업 수익성은 VAT, 카드수수료, CS 비용, 반품률, 쿠폰 분담금 등 추가 요소에 따라 더 낮아질 수 있습니다."
    ],
    checkpoints: [
      "수수료율이 낮아 보여도 광고비와 배송비가 마진을 크게 깎을 수 있습니다.",
      "원가 외에 포장비·반품비도 있으면 더 보수적으로 봐야 합니다.",
      "마진율은 판매가 기준과 원가 기준을 구분해서 봐야 합니다."
    ],
    faqs: [
      { question: "부가세도 포함되나요?", answer: "아니요. 현재는 주문 1건 기준 운영 마진 중심입니다." },
      { question: "무료배송이면 배송비를 어떻게 넣나요?", answer: "판매자가 실제 부담하는 평균 배송비를 입력하면 됩니다." }
    ],
    calculate(values) {
      const fee = values.salePrice * (values.feeRate / 100);
      const profit = values.salePrice - values.costPrice - fee - values.adCost - values.shippingCost;
      const marginRate = values.salePrice > 0 ? profit / values.salePrice * 100 : 0;
      return {
        headline: formatWon(profit),
        subline: `판매가 대비 마진율 ${formatPercent(marginRate, 1)}`,
        rows: [
          { label: "판매가", value: formatWon(values.salePrice) },
          { label: "원가", value: formatWon(values.costPrice) },
          { label: "수수료", value: formatWon(fee) },
          { label: "광고비+배송비", value: formatWon(values.adCost + values.shippingCost) },
          { label: "예상 순이익", value: formatWon(profit), tone: "strong" }
        ],
        chart: [
          { name: "원가", value: values.costPrice },
          { name: "비용", value: fee + values.adCost + values.shippingCost },
          { name: "이익", value: Math.max(profit, 0) }
        ]
      };
    }
  },
  {
    slug: "ad-performance-calculator",
    title: "광고 성과 계산기",
    description: "광고비, 노출수, 클릭수, 전환수, 매출을 입력해 CTR, CPC, CPM, CVR, CPA, ROAS, ROI 등 핵심 광고 성과 지표를 계산합니다.",
    category: "금융",
    keywords: ["광고 성과 계산기", "ROAS 계산기", "CTR 계산기", "CPC 계산기", "CPA 계산기", "마케팅 성과 분석"],
    badge: "마케팅 KPI",
    audience: "퍼포먼스 광고 집행 후 효율성, 전환, 수익성을 한 번에 점검하려는 마케터와 사업자",
    fields: [
      { name: "adCost", label: "총 광고비", type: "number", unit: "원", min: 0, max: 100000000000, step: 1000, defaultValue: 1000000 },
      { name: "impressions", label: "노출수", type: "number", unit: "회", min: 0, max: 100000000000, step: 1000, defaultValue: 500000 },
      { name: "clicks", label: "클릭수", type: "number", unit: "회", min: 0, max: 1000000000, step: 10, defaultValue: 10000 },
      { name: "conversions", label: "전환수", type: "number", unit: "건", min: 0, max: 100000000, step: 1, defaultValue: 200 },
      { name: "revenue", label: "총 매출", type: "number", unit: "원", min: 0, max: 100000000000, step: 10000, defaultValue: 3500000 }
    ],
    guideTitle: "광고 성과 계산 기준",
    guide: [
      "총 광고비, 노출수, 클릭수, 전환수, 총 매출을 기준으로 효율성 지표, 전환 지표, 재무 지표를 함께 계산합니다.",
      "효율성 지표는 CTR, CPC, CPM, RPC, RPM을 보여주고, 전환 지표는 CVR, CPA, AOV를 계산합니다.",
      "재무 지표는 ROAS, ROI, ACOS, 광고 성과 기준 순수익으로 구성해 광고비 대비 매출성과와 손익 구조를 빠르게 비교합니다."
    ],
    checkpoints: [
      "CTR은 소재와 타겟 적합성을 보는 출발점이지만, 전환율과 함께 봐야 실제 성과를 판단할 수 있습니다.",
      "CPC보다 RPC가 높고 CPA보다 AOV가 높을수록 광고비 회수 가능성이 좋아집니다.",
      "ROAS는 매출 기준 효율이고 ROI는 광고비를 뺀 순수익률이므로 두 지표를 구분해서 봐야 합니다.",
      "상품 원가, 배송비, 수수료, 반품비는 제외한 광고 성과 기준 계산입니다."
    ],
    faqs: [
      { question: "ROAS와 ROI는 무엇이 다른가요?", answer: "ROAS는 광고비 대비 매출 비율이고, ROI는 광고비를 뺀 광고 기준 순수익률입니다." },
      { question: "전환수가 0이면 어떻게 계산되나요?", answer: "전환수로 나누는 CPA와 AOV는 0원으로 처리해 화면이 깨지지 않게 했습니다. 실제로는 추적 설정이나 전환 정의를 먼저 확인해야 합니다." },
      { question: "순수익이 실제 영업이익인가요?", answer: "아닙니다. 총 매출에서 광고비만 뺀 값이라 원가, 인건비, 수수료, 배송비 등은 별도로 차감해야 합니다." }
    ],
    calculate(values) {
      const adCost = Math.max(values.adCost, 0);
      const impressions = Math.max(values.impressions, 0);
      const clicks = Math.max(values.clicks, 0);
      const conversions = Math.max(values.conversions, 0);
      const revenue = Math.max(values.revenue, 0);
      const ctr = impressions > 0 ? clicks / impressions * 100 : 0;
      const cpc = clicks > 0 ? adCost / clicks : 0;
      const cpm = impressions > 0 ? adCost / impressions * 1000 : 0;
      const rpc = clicks > 0 ? revenue / clicks : 0;
      const rpm = impressions > 0 ? revenue / impressions * 1000 : 0;
      const cvr = clicks > 0 ? conversions / clicks * 100 : 0;
      const cpa = conversions > 0 ? adCost / conversions : 0;
      const aov = conversions > 0 ? revenue / conversions : 0;
      const roas = adCost > 0 ? revenue / adCost * 100 : 0;
      const roi = adCost > 0 ? (revenue - adCost) / adCost * 100 : 0;
      const acos = revenue > 0 ? adCost / revenue * 100 : 0;
      const profit = revenue - adCost;
      const performanceLabel = roas >= 350 ? "권장 ROAS 이상" : profit >= 0 ? "광고비 회수 구간" : "손실 구간";

      return {
        headline: `${formatPercent(roas, 1)} ROAS`,
        subline: `${performanceLabel} · 순수익 ${formatWon(profit)} · 전환율 ${formatPercent(cvr, 2)}`,
        rows: [
          { label: "광고 성과 상태", value: performanceLabel, tone: "strong" },
          { label: "클릭률(CTR)", value: formatPercent(ctr, 2), tone: "strong" },
          { label: "클릭당 비용(CPC)", value: formatWon(cpc), tone: "strong" },
          { label: "노출당 비용(CPM)", value: formatWon(cpm) },
          { label: "클릭당 수익(RPC)", value: formatWon(rpc) },
          { label: "노출당 수익(RPM)", value: formatWon(rpm) },
          { label: "전환율(CVR)", value: formatPercent(cvr, 2), tone: "strong" },
          { label: "전환당 비용(CPA)", value: formatWon(cpa), tone: "strong" },
          { label: "객단가(AOV)", value: formatWon(aov) },
          { label: "ROAS", value: formatPercent(roas, 1), tone: "strong" },
          { label: "투자 수익률(ROI)", value: formatPercent(roi, 1), tone: "strong" },
          { label: "광고비 비중(ACOS)", value: formatPercent(acos, 2) },
          { label: "총 순수익", value: formatWon(profit), tone: profit >= 0 ? "strong" : "muted" }
        ],
        chart: [
          { name: "광고비", value: adCost },
          { name: "매출", value: revenue },
          { name: "순수익", value: Math.max(profit, 0) },
          { name: "클릭/100", value: clicks / 100 },
          { name: "전환", value: conversions }
        ]
      };
    }
  },
  {
    slug: "marketing-budget-calculator",
    title: "마케팅 예산 계산기",
    description: "월 매출 목표, 예산 비율, 목표 신규 고객, CAC, AOV, 매출총이익률과 채널 가중치를 입력해 추천 마케팅 예산과 채널별 배분액을 계산합니다.",
    category: "금융",
    keywords: ["마케팅 예산 계산기", "광고 예산 계산기", "CAC 예산", "이커머스 마케팅 예산", "채널 예산 배분"],
    badge: "예산 플래닝",
    audience: "이커머스와 온라인 사업에서 월 마케팅 예산, 신규 고객 목표, 채널별 배분을 함께 계획하려는 사용자",
    fields: [
      {
        name: "planningMethod",
        label: "계획 방식",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "매출 대비 비율", value: 0 },
          { label: "목표 고객 × CAC", value: 1 },
          { label: "고정 예산", value: 2 }
        ]
      },
      { name: "monthlyRevenueTarget", label: "월 매출 목표", type: "number", unit: "원", min: 0, max: 100000000000, step: 100000, defaultValue: 50000000 },
      { name: "budgetRate", label: "매출 대비 예산 비율", type: "number", unit: "%", min: 0, max: 100, step: 0.5, defaultValue: 10 },
      { name: "fixedBudget", label: "고정 월 예산", type: "number", unit: "원", min: 0, max: 100000000000, step: 100000, defaultValue: 5000000 },
      { name: "targetNewCustomers", label: "목표 신규 고객", type: "number", unit: "명", min: 0, max: 100000000, step: 1, defaultValue: 500 },
      { name: "targetCac", label: "목표 CAC", type: "number", unit: "원", min: 0, max: 100000000, step: 1000, defaultValue: 10000 },
      { name: "averageOrderValue", label: "평균 주문금액(AOV)", type: "number", unit: "원", min: 0, max: 100000000, step: 1000, defaultValue: 70000 },
      { name: "grossMarginRate", label: "매출총이익률", type: "number", unit: "%", min: 1, max: 100, step: 0.5, defaultValue: 45 },
      { name: "searchWeight", label: "검색 광고 가중치", type: "number", min: 0, max: 100, step: 1, defaultValue: 35 },
      { name: "paidSocialWeight", label: "유료 소셜 가중치", type: "number", min: 0, max: 100, step: 1, defaultValue: 30 },
      { name: "retargetingWeight", label: "리타겟팅 가중치", type: "number", min: 0, max: 100, step: 1, defaultValue: 20 },
      { name: "contentCrmWeight", label: "콘텐츠/CRM 가중치", type: "number", min: 0, max: 100, step: 1, defaultValue: 15 }
    ],
    guideTitle: "마케팅 예산 계산 기준",
    guide: [
      "매출 대비 비율 방식은 월 매출 목표에 예산 비율을 곱해 추천 예산을 계산합니다.",
      "목표 고객 방식은 목표 신규 고객 수에 목표 CAC를 곱해 필요한 예산을 역산합니다.",
      "고정 예산 방식은 이미 승인된 월 예산을 기준으로 고객 수용량, 예상 매출, 채널별 배분을 계산합니다."
    ],
    checkpoints: [
      "고객 목표가 명확하면 목표 고객 × CAC 방식이 예산 협의에 가장 직관적입니다.",
      "현금흐름이 제한되어 있으면 고정 예산 방식으로 시작하고, 고객 수용량과 예상 매출을 확인하세요.",
      "채널 가중치는 확정 규칙이 아니라 초기 배분안입니다. 실제 집행 후 CAC, ROAS, 전환율에 따라 조정해야 합니다.",
      "손익분기 ROAS는 매출총이익률 기준의 단순값이며 고정비, 반품, 수수료, 재고비는 별도 확인이 필요합니다."
    ],
    faqs: [
      { question: "어떤 계획 방식을 선택해야 하나요?", answer: "안정적인 운영 예산은 매출 대비 비율, 공격적인 신규 고객 목표는 목표 고객 × CAC, 승인된 예산 안에서 배분해야 할 때는 고정 예산 방식을 쓰면 됩니다." },
      { question: "채널 가중치 합계가 100이 아니어도 되나요?", answer: "네. 입력한 가중치 합계를 기준으로 자동 정규화해 각 채널 배분액을 계산합니다." },
      { question: "손익분기 ROAS는 어떻게 해석하나요?", answer: "매출총이익률이 40%라면 광고비 1원당 약 2.5원의 매출이 필요하므로 손익분기 ROAS는 약 250%입니다." }
    ],
    calculate(values) {
      const revenueTarget = Math.max(values.monthlyRevenueTarget, 0);
      const budgetRate = Math.max(values.budgetRate, 0) / 100;
      const fixedBudget = Math.max(values.fixedBudget, 0);
      const targetCustomers = Math.max(values.targetNewCustomers, 0);
      const targetCac = Math.max(values.targetCac, 0);
      const aov = Math.max(values.averageOrderValue, 0);
      const grossMarginRate = Math.min(Math.max(values.grossMarginRate, 1), 100);
      const revenueBudget = revenueTarget * budgetRate;
      const customerObjectiveBudget = targetCustomers * targetCac;
      const method = Math.floor(values.planningMethod ?? 0);
      const recommendedBudget = method === 1 ? customerObjectiveBudget : method === 2 ? fixedBudget : revenueBudget;
      const customerCapacity = targetCac > 0 ? recommendedBudget / targetCac : 0;
      const revenueCapacity = customerCapacity * aov;
      const grossProfitCapacity = revenueCapacity * (grossMarginRate / 100);
      const breakEvenRoas = 100 / (grossMarginRate / 100);
      const budgetAsRevenueRate = revenueTarget > 0 ? recommendedBudget / revenueTarget * 100 : 0;
      const contributionAfterAd = grossProfitCapacity - recommendedBudget;
      const weights = [
        { label: "검색 광고", value: Math.max(values.searchWeight, 0) },
        { label: "유료 소셜", value: Math.max(values.paidSocialWeight, 0) },
        { label: "리타겟팅", value: Math.max(values.retargetingWeight, 0) },
        { label: "콘텐츠/CRM", value: Math.max(values.contentCrmWeight, 0) }
      ];
      const totalWeight = weights.reduce((sum, item) => sum + item.value, 0) || 1;
      const allocations = weights.map((item) => ({
        ...item,
        rate: item.value / totalWeight,
        amount: recommendedBudget * item.value / totalWeight
      }));
      const methodLabel = method === 1 ? "목표 고객 × CAC" : method === 2 ? "고정 예산" : "매출 대비 비율";

      return {
        headline: formatWon(recommendedBudget),
        subline: `${methodLabel} 기준 · 고객 수용량 ${formatNumber(customerCapacity, 1)}명 · 손익분기 ROAS ${formatPercent(breakEvenRoas, 1)}`,
        rows: [
          { label: "계획 방식", value: methodLabel, tone: "strong" },
          { label: "추천 월 마케팅 예산", value: formatWon(recommendedBudget), tone: "strong" },
          { label: "목표 CAC 기준 고객 수용량", value: `${formatNumber(customerCapacity, 1)}명`, tone: "strong" },
          { label: "예상 신규 매출", value: formatWon(revenueCapacity), tone: "strong" },
          { label: "예상 매출총이익", value: formatWon(grossProfitCapacity) },
          { label: "광고비 차감 후 기여이익", value: formatWon(contributionAfterAd), tone: contributionAfterAd >= 0 ? "strong" : "muted" },
          { label: "손익분기 ROAS", value: formatPercent(breakEvenRoas, 1), tone: "strong" },
          { label: "매출 목표 대비 예산 비중", value: formatPercent(budgetAsRevenueRate, 2) },
          { label: "검색 광고 배분", value: `${formatWon(allocations[0].amount)} (${formatPercent(allocations[0].rate * 100, 1)})` },
          { label: "유료 소셜 배분", value: `${formatWon(allocations[1].amount)} (${formatPercent(allocations[1].rate * 100, 1)})` },
          { label: "리타겟팅 배분", value: `${formatWon(allocations[2].amount)} (${formatPercent(allocations[2].rate * 100, 1)})` },
          { label: "콘텐츠/CRM 배분", value: `${formatWon(allocations[3].amount)} (${formatPercent(allocations[3].rate * 100, 1)})` }
        ],
        chart: allocations.map((item) => ({ name: item.label, value: item.amount }))
      };
    }
  },
  {
    slug: "revenue-goal-planner",
    title: "월 수익 목표 플래너",
    description: "월 수익 목표를 광고·디지털 상품·B2B로 나누고 필요한 페이지뷰, 판매량, 문의 계약 수를 역산합니다.",
    category: "금융",
    keywords: ["월 수익 목표 계산기", "수익 목표 플래너", "월 500만원 수익", "애드센스 목표 트래픽", "디지털 상품 판매량", "B2B 매출 목표"],
    badge: "수익 목표 시뮬레이션",
    audience: "광고·상품·서비스를 함께 운영하며 월 매출 목표를 수치로 쪼개고 싶은 운영자",
    fields: [
      { name: "monthlyTarget", label: "월 목표 수익", type: "number", unit: "원", min: 0, max: 100000000000, step: 100000, defaultValue: 5000000 },
      { name: "adShare", label: "광고 수익 비중", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 30 },
      { name: "adRpm", label: "광고 페이지 RPM", type: "number", unit: "원", min: 0, max: 1000000, step: 10, defaultValue: 3000, help: "실제 AdSense 보고서의 페이지 RPM을 입력하세요." },
      { name: "digitalShare", label: "디지털 상품 비중", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 30 },
      { name: "digitalPrice", label: "상품 1건 순매출", type: "number", unit: "원", min: 0, max: 100000000, step: 1000, defaultValue: 49000 },
      { name: "digitalConversion", label: "상품 전환율", type: "number", unit: "%", min: 0.01, max: 100, step: 0.1, defaultValue: 1.5, help: "상품 페이지 방문자 중 구매자로 전환되는 비율을 입력하세요." },
      { name: "b2bShare", label: "B2B 수익 비중", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 40 },
      { name: "b2bDealValue", label: "B2B 계약 1건 순매출", type: "number", unit: "원", min: 0, max: 1000000000, step: 10000, defaultValue: 1000000 }
    ],
    guideTitle: "월 수익 목표 플래너 계산 기준",
    guide: [
      "월 목표 수익을 광고, 디지털 상품, B2B 수익의 비중으로 배분한 뒤 각 수익원에 필요한 활동량을 역산합니다.",
      "광고 페이지뷰는 목표 광고 수익 ÷ 페이지 RPM × 1,000으로 계산합니다. RPM은 사이트·국가·기기·주제에 따라 달라지므로 실제 보고서 값을 입력해야 합니다.",
      "디지털 상품 판매량은 목표 상품 수익 ÷ 상품 1건 순매출, 필요한 상품 페이지 방문자는 판매량 ÷ 전환율로 계산합니다. B2B 계약 수는 목표 B2B 수익 ÷ 계약 1건 순매출을 올림합니다."
    ],
    checkpoints: [
      "세 수익 비중의 합이 100%가 아니면 입력한 비율을 자동으로 100% 기준으로 정규화합니다.",
      "광고 RPM·상품 전환율·B2B 계약 단가는 추정치가 아니라 실제 운영 데이터로 교체해야 합니다.",
      "계산 결과는 목표 달성을 보장하는 예측이 아니라 실험 우선순위를 정하는 시나리오입니다.",
      "상품 환불, 결제 수수료, 세금, B2B 영업 기간과 이탈은 별도 운영 지표로 확인해야 합니다."
    ],
    faqs: [
      { question: "월 500만 원 목표를 바로 계산할 수 있나요?", answer: "네. 기본 목표가 500만 원으로 설정되어 있지만, 실제 목표와 측정된 RPM·전환율·계약 단가로 교체해 사용해야 합니다." },
      { question: "광고만으로 필요한 트래픽을 계산할 수 있나요?", answer: "광고 비중을 100%로 입력하면 됩니다. 다만 RPM은 계정과 콘텐츠에 따라 달라지므로 실제 AdSense 페이지 RPM을 사용하세요." },
      { question: "수익 비중 합계가 100%가 아니면 어떻게 되나요?", answer: "입력한 세 비중의 상대적인 크기를 유지하면서 합계가 100%가 되도록 정규화합니다. 비중을 0으로 입력한 수익원은 목표에서 제외됩니다." }
    ],
    calculate(values) {
      const monthlyTarget = Math.max(values.monthlyTarget, 0);
      const rawShares = [Math.max(values.adShare, 0), Math.max(values.digitalShare, 0), Math.max(values.b2bShare, 0)];
      const shareTotal = rawShares.reduce((sum, value) => sum + value, 0);
      const shares = shareTotal > 0 ? rawShares.map((value) => value / shareTotal) : [1, 0, 0];
      const adTarget = monthlyTarget * shares[0];
      const digitalTarget = monthlyTarget * shares[1];
      const b2bTarget = monthlyTarget * shares[2];
      const adRpm = Math.max(values.adRpm, 0);
      const adPageViews = adRpm > 0 ? adTarget / adRpm * 1000 : 0;
      const digitalPrice = Math.max(values.digitalPrice, 0);
      const digitalSales = digitalPrice > 0 ? Math.ceil(digitalTarget / digitalPrice) : 0;
      const conversionRate = Math.min(Math.max(values.digitalConversion, 0), 100) / 100;
      const digitalVisitors = conversionRate > 0 ? Math.ceil(digitalSales / conversionRate) : 0;
      const b2bDealValue = Math.max(values.b2bDealValue, 0);
      const b2bDeals = b2bDealValue > 0 ? Math.ceil(b2bTarget / b2bDealValue) : 0;
      const shareLabel = (value: number) => formatPercent(value * 100, 1);

      return {
        headline: formatWon(monthlyTarget),
        subline: `광고 ${shareLabel(shares[0])} · 상품 ${shareLabel(shares[1])} · B2B ${shareLabel(shares[2])}`,
        rows: [
          { label: "월 목표 수익", value: formatWon(monthlyTarget), tone: "strong" },
          { label: "광고 목표 수익", value: `${formatWon(adTarget)} (${shareLabel(shares[0])})` },
          { label: "필요 광고 페이지뷰", value: `${formatNumber(adPageViews)} PV`, tone: "strong" },
          { label: "디지털 상품 목표 수익", value: `${formatWon(digitalTarget)} (${shareLabel(shares[1])})` },
          { label: "필요 상품 판매량", value: `${formatNumber(digitalSales)}건`, tone: "strong" },
          { label: "필요 상품 페이지 방문자", value: `${formatNumber(digitalVisitors)}명` },
          { label: "B2B 목표 수익", value: `${formatWon(b2bTarget)} (${shareLabel(shares[2])})` },
          { label: "필요 B2B 계약 수", value: `${formatNumber(b2bDeals)}건`, tone: "strong" }
        ],
        chart: [
          { name: "광고", value: adTarget },
          { name: "상품", value: digitalTarget },
          { name: "B2B", value: b2bTarget }
        ]
      };
    }
  },
  {
    slug: "adsense-revenue",
    title: "구글 애드센스 수익 계산기",
    description: "페이지뷰, CTR, CPC, RPM을 입력해 애드센스 예상 클릭수와 일·월·연 수익을 계산합니다.",
    category: "금융",
    keywords: ["애드센스 수익 계산기", "구글 애드센스 계산기", "RPM 계산기", "CPC 계산기", "블로그 수익"],
    badge: "광고 수익 시뮬레이션",
    audience: "블로그 운영자, 콘텐츠 사이트 운영자, 애드센스 수익을 추정하려는 사용자",
    fields: [
      { name: "dailyPageViews", label: "일 페이지뷰", type: "number", unit: "PV", min: 0, max: 100000000, step: 100, defaultValue: 3000 },
      { name: "ctr", label: "광고 CTR", type: "number", unit: "%", min: 0, max: 30, step: 0.1, defaultValue: 1.2 },
      { name: "cpc", label: "평균 CPC", type: "number", unit: "원", min: 0, max: 100000, step: 10, defaultValue: 180 },
      { name: "rpm", label: "페이지 RPM", type: "number", unit: "원", min: 0, max: 1000000, step: 10, defaultValue: 2160 },
      {
        name: "calculationMode",
        label: "계산 기준",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "CTR×CPC 기준", value: 0 },
          { label: "RPM 기준", value: 1 }
        ]
      }
    ],
    guideTitle: "애드센스 수익 계산 기준",
    guide: [
      "애드센스 수익은 보통 페이지뷰, 광고 클릭률(CTR), 클릭당 수익(CPC), 페이지 RPM을 함께 봅니다. CTR×CPC 방식은 예상 클릭수에서 수익을 추정하고, RPM 방식은 1,000 페이지뷰당 수익으로 추정합니다.",
      "CTR×CPC 기준 예상 수익은 페이지뷰×CTR×CPC로 계산합니다. RPM 기준 예상 수익은 페이지뷰÷1,000×RPM으로 계산합니다.",
      "실제 애드센스 수익은 광고 위치, 국가, 기기, 광고 단가, 콘텐츠 주제, 무효 트래픽, 계절성, 정책 제한에 따라 달라집니다. 이 계산기는 수익 보장이 아니라 시나리오 비교용입니다."
    ],
    checkpoints: [
      "CTR이 높아 보여도 무효 클릭이나 정책 위반 가능성을 만들면 안 됩니다.",
      "RPM은 국가와 콘텐츠 주제에 따라 크게 달라집니다.",
      "일 페이지뷰가 같아도 모바일 비중, 체류시간, 광고 배치에 따라 수익이 달라질 수 있습니다.",
      "예상 수익은 세금, 환율, 지급 보류, 무효 트래픽 차감을 반영하지 않습니다."
    ],
    faqs: [
      { question: "CTR과 CPC 기준, RPM 기준 중 무엇을 써야 하나요?", answer: "광고 클릭수와 평균 CPC를 알고 있으면 CTR×CPC 기준을, 애드센스 보고서의 페이지 RPM을 알고 있으면 RPM 기준을 쓰는 편이 편합니다." },
      { question: "월 수익은 어떻게 계산하나요?", answer: "일 예상 수익에 30일을 곱해 단순 추정합니다. 요일, 시즌, 검색 유입 변화는 별도로 감안해야 합니다." },
      { question: "애드센스 승인 전에도 사용할 수 있나요?", answer: "네. 예상 페이지뷰와 보수적인 RPM을 넣어 목표 트래픽과 수익 규모를 가늠하는 용도로 사용할 수 있습니다." }
    ],
    calculate(values) {
      const dailyPageViews = Math.max(values.dailyPageViews, 0);
      const expectedClicks = dailyPageViews * (values.ctr / 100);
      const ctrCpcDailyRevenue = expectedClicks * values.cpc;
      const rpmDailyRevenue = dailyPageViews / 1000 * values.rpm;
      const dailyRevenue = values.calculationMode === 1 ? rpmDailyRevenue : ctrCpcDailyRevenue;
      const monthlyRevenue = dailyRevenue * 30;
      const annualRevenue = dailyRevenue * 365;
      const effectiveRpm = dailyPageViews > 0 ? dailyRevenue / dailyPageViews * 1000 : 0;
      const effectiveCpc = expectedClicks > 0 ? dailyRevenue / expectedClicks : 0;

      return {
        headline: formatWon(monthlyRevenue),
        subline: `일 예상 ${formatWon(dailyRevenue)} · 연 예상 ${formatWon(annualRevenue)}`,
        rows: [
          { label: "일 페이지뷰", value: `${formatNumber(dailyPageViews)} PV` },
          { label: "예상 클릭수", value: `${formatNumber(expectedClicks, 1)}회` },
          { label: "일 예상 수익", value: formatWon(dailyRevenue), tone: "strong" },
          { label: "월 예상 수익", value: formatWon(monthlyRevenue), tone: "strong" },
          { label: "연 예상 수익", value: formatWon(annualRevenue), tone: "strong" },
          { label: "유효 RPM", value: `${formatNumber(effectiveRpm, 0)}원` },
          { label: "유효 CPC", value: `${formatNumber(effectiveCpc, 0)}원` },
          { label: "CTR×CPC 기준 일수익", value: formatWon(ctrCpcDailyRevenue) },
          { label: "RPM 기준 일수익", value: formatWon(rpmDailyRevenue) }
        ],
        chart: [
          { name: "일수익", value: dailyRevenue },
          { name: "월수익", value: monthlyRevenue },
          { name: "연수익", value: annualRevenue / 12 }
        ]
      };
    }
  },
  {
    slug: "youtube-ad-revenue",
    title: "YouTube 광고 수익 계산기",
    description: "조회수, 광고 노출률, RPM, CPM, 수익 배분율을 입력해 유튜브 예상 광고 수익을 계산합니다.",
    category: "금융",
    keywords: ["유튜브 수익 계산기", "YouTube 광고 수익", "유튜브 RPM", "유튜브 CPM", "크리에이터 수익"],
    badge: "유튜브 수익 시뮬레이션",
    audience: "유튜브 채널 운영자, 크리에이터, 영상 수익을 추정하려는 사용자",
    fields: [
      { name: "dailyViews", label: "일 조회수", type: "number", unit: "회", min: 0, max: 1000000000, step: 1000, defaultValue: 50000 },
      { name: "rpm", label: "조회수 RPM", type: "number", unit: "원", min: 0, max: 1000000, step: 10, defaultValue: 2500 },
      { name: "adFillRate", label: "광고 노출률", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 65 },
      { name: "cpm", label: "광고 CPM", type: "number", unit: "원", min: 0, max: 1000000, step: 10, defaultValue: 6000 },
      { name: "creatorShareRate", label: "크리에이터 수익 배분율", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 55 },
      {
        name: "calculationMode",
        label: "계산 기준",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "RPM 기준", value: 0 },
          { label: "광고노출×CPM 기준", value: 1 }
        ]
      }
    ],
    guideTitle: "YouTube 광고 수익 계산 기준",
    guide: [
      "유튜브 광고 수익은 조회수만으로 정해지지 않습니다. 국가, 콘텐츠 주제, 시청 지속시간, 광고 노출률, 광고 단가, 쇼츠와 롱폼 비중에 따라 실제 수익이 달라집니다.",
      "RPM 기준은 조회수 1,000회당 크리에이터가 받는 수익을 직접 입력해 계산합니다. 광고노출×CPM 기준은 조회수 중 광고가 노출되는 비율과 광고 CPM, 수익 배분율을 반영해 추정합니다.",
      "이 계산기는 광고 수익 시나리오를 비교하기 위한 도구입니다. 멤버십, 슈퍼챗, 브랜드 광고, 제휴 수익, 쇼츠 보너스, 세금, 환율, 무효 트래픽 조정은 별도로 확인해야 합니다."
    ],
    checkpoints: [
      "RPM은 크리에이터가 실제로 체감하는 1,000 조회수당 수익에 가깝습니다.",
      "CPM은 광고주가 보는 광고 노출 1,000회당 단가라 크리에이터 수익과 다를 수 있습니다.",
      "광고 노출률이 낮으면 조회수가 높아도 수익이 기대보다 낮을 수 있습니다.",
      "쇼츠, 롱폼, 라이브는 수익 구조가 다르므로 같은 기준으로 섞어 해석하지 않는 편이 좋습니다."
    ],
    faqs: [
      { question: "RPM 기준과 CPM 기준 중 무엇을 써야 하나요?", answer: "유튜브 스튜디오에서 RPM을 알고 있다면 RPM 기준이 간단합니다. 광고 노출률과 CPM을 따로 가정하고 싶다면 광고노출×CPM 기준을 쓰세요." },
      { question: "월 수익은 어떻게 계산하나요?", answer: "일 예상 광고 수익에 30일을 곱해 단순 추정합니다. 실제 월 수익은 업로드 빈도와 영상별 조회수 편차에 따라 달라집니다." },
      { question: "쇼츠 수익도 계산되나요?", answer: "직접 입력한 RPM이나 CPM 가정으로 시뮬레이션할 수는 있지만, 쇼츠는 수익 배분 구조가 다르므로 별도 보정이 필요합니다." }
    ],
    calculate(values) {
      const dailyViews = Math.max(values.dailyViews, 0);
      const monetizedViews = dailyViews * (values.adFillRate / 100);
      const rpmDailyRevenue = dailyViews / 1000 * values.rpm;
      const cpmDailyRevenue = monetizedViews / 1000 * values.cpm * (values.creatorShareRate / 100);
      const dailyRevenue = values.calculationMode === 1 ? cpmDailyRevenue : rpmDailyRevenue;
      const monthlyRevenue = dailyRevenue * 30;
      const annualRevenue = dailyRevenue * 365;
      const effectiveRpm = dailyViews > 0 ? dailyRevenue / dailyViews * 1000 : 0;
      const monthlyViews = dailyViews * 30;

      return {
        headline: formatWon(monthlyRevenue),
        subline: `일 예상 ${formatWon(dailyRevenue)} · 월 조회수 ${formatNumber(monthlyViews)}회 기준`,
        rows: [
          { label: "일 조회수", value: `${formatNumber(dailyViews)}회` },
          { label: "수익화 광고 노출", value: `${formatNumber(monetizedViews)}회` },
          { label: "일 예상 광고 수익", value: formatWon(dailyRevenue), tone: "strong" },
          { label: "월 예상 광고 수익", value: formatWon(monthlyRevenue), tone: "strong" },
          { label: "연 예상 광고 수익", value: formatWon(annualRevenue), tone: "strong" },
          { label: "유효 RPM", value: `${formatNumber(effectiveRpm, 0)}원` },
          { label: "RPM 기준 일수익", value: formatWon(rpmDailyRevenue) },
          { label: "CPM 기준 일수익", value: formatWon(cpmDailyRevenue) }
        ],
        chart: [
          { name: "일수익", value: dailyRevenue },
          { name: "월수익", value: monthlyRevenue },
          { name: "연평균월", value: annualRevenue / 12 }
        ]
      };
    }
  },
  {
    slug: "military-discharge-date",
    title: "전역일 계산기",
    description: "입영일과 복무 형태를 기준으로 전역일, D-day, 복무 진행률, 진급 예정일을 계산합니다.",
    category: "노무",
    keywords: ["전역일 계산기", "군 전역일 계산기", "복무기간 계산", "입대일 계산", "군 복무 D-day", "진급일 계산"],
    badge: "군별 복무기간",
    audience: "입대 예정자, 현역 복무자, 사회복무요원, 가족",
    fields: [
      {
        name: "serviceType",
        label: "복무 형태",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "육군 18개월", value: 0 },
          { label: "해군 20개월", value: 1 },
          { label: "공군 21개월", value: 2 },
          { label: "해병대 18개월", value: 3 },
          { label: "사회복무요원 21개월", value: 4 },
          { label: "직접 입력", value: 5 }
        ]
      },
      { name: "enlistYear", label: "입영연도", type: "number", unit: "년", min: 2000, max: 2100, step: 1, defaultValue: 2026 },
      { name: "enlistMonth", label: "입영월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 10 },
      { name: "enlistDay", label: "입영일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 5 },
      {
        name: "serviceMonths",
        label: "직접 입력 복무기간",
        type: "number",
        unit: "개월",
        min: 1,
        max: 60,
        step: 1,
        defaultValue: 18,
        help: "복무 형태를 직접 입력으로 선택했을 때 적용합니다."
      }
    ],
    guideTitle: "전역일 계산 기준",
    guide: [
      "전역일은 입영일부터 복무 개월 수가 되는 날의 전날로 계산합니다. 예를 들어 2026년 1월 5일 육군 입영이면 18개월 뒤인 2027년 7월 5일의 전날, 2027년 7월 4일이 예상 전역일입니다.",
      "현재 병 복무기간은 육군·해병대 18개월, 해군 20개월, 공군 21개월, 사회복무요원 21개월을 기본값으로 둡니다. 특수 복무나 제도 변경 대상자는 직접 입력을 사용하세요.",
      "형 집행, 복무 이탈, 군기교육처분, 전역 보류, 연장복무, 조기전역 등은 실제 전역일을 바꿀 수 있어 소속 부대와 병무청 안내가 최종 기준입니다."
    ],
    checkpoints: [
      "전역일은 입영일 + 복무기간의 전날로 계산합니다.",
      "말일 입영처럼 끝나는 달에 같은 날짜가 없으면 해당 달의 말일을 기준으로 계산합니다.",
      "진급 예정일은 최저 복무기간 기준의 참고값이며 심사와 부대 사정에 따라 달라질 수 있습니다."
    ],
    faqs: [
      { question: "육군, 해군, 공군 기간이 자동 반영되나요?", answer: "네. 육군·해병대 18개월, 해군 20개월, 공군·사회복무요원 21개월 기본값을 선택할 수 있습니다. 다른 기간은 직접 입력을 선택하세요." },
      { question: "전역일은 복무 만료일과 같은가요?", answer: "계산식은 입영일부터 복무 개월 수가 되는 날의 전날을 전역일로 봅니다. 실제 행정상 전역일은 소속 부대 기준을 확인해야 합니다." },
      { question: "진급일도 정확한가요?", answer: "이병 2개월 뒤 첫 1일, 일병 6개월 뒤, 상병 6개월 뒤를 기준으로 한 가장 빠른 참고일입니다. 진급 심사와 부대 사정에 따라 늦어질 수 있습니다." }
    ],
    calculate(values) {
      const serviceProfiles = [
        { label: "육군", months: 18 },
        { label: "해군", months: 20 },
        { label: "공군", months: 21 },
        { label: "해병대", months: 18 },
        { label: "사회복무요원", months: 21 },
        { label: "직접 입력", months: Math.max(Math.floor(values.serviceMonths), 1) }
      ];
      const profile = serviceProfiles[Math.min(Math.max(Math.floor(values.serviceType), 0), serviceProfiles.length - 1)];
      const serviceMonths = profile.months;
      const enlistDate = clampDate(values.enlistYear, values.enlistMonth, values.enlistDay);
      const serviceEnd = addMonthsClampedUtcWithStatus(enlistDate, serviceMonths);
      const dischargeDate = serviceEnd.clamped ? serviceEnd.date : addUtcDays(serviceEnd.date, -1);
      const today = todayKstDate();
      const totalDays = Math.max(utcDaysBetween(enlistDate, dischargeDate) + 1, 1);
      const elapsedDays = today < enlistDate ? 0 : today > dischargeDate ? totalDays : utcDaysBetween(enlistDate, today) + 1;
      const remainingDays = today > dischargeDate ? 0 : Math.max(utcDaysBetween(today, dischargeDate), 0);
      const progressRate = Math.min(Math.max((elapsedDays / totalDays) * 100, 0), 100);
      const halfDate = addUtcDays(enlistDate, Math.floor(totalDays / 2));
      const d100Date = addUtcDays(dischargeDate, -100);
      const privateDoneDate = addMonthsClampedUtc(enlistDate, 2);
      const privateFirstDate = privateDoneDate.getUTCDate() === 1
        ? privateDoneDate
        : makeUtcDate(privateDoneDate.getUTCFullYear(), privateDoneDate.getUTCMonth() + 2, 1);
      const corporalDate = addMonthsClampedUtc(privateFirstDate, 6);
      const sergeantDate = addMonthsClampedUtc(corporalDate, 6);
      const dDayLabel = today > dischargeDate ? `D+${utcDaysBetween(dischargeDate, today).toLocaleString("ko-KR")}` : `D-${remainingDays.toLocaleString("ko-KR")}`;

      return {
        headline: formatKoreanDate(dischargeDate),
        subline: `${profile.label} ${serviceMonths}개월 기준 · ${dDayLabel} · 진행률 ${formatPercent(progressRate, 1)}`,
        rows: [
          { label: "복무 형태", value: `${profile.label} ${serviceMonths}개월`, tone: "strong" },
          { label: "입영일", value: formatKoreanDate(enlistDate) },
          { label: "예상 전역일", value: formatKoreanDate(dischargeDate), tone: "strong" },
          { label: "D-day", value: dDayLabel, tone: "strong" },
          { label: "전체 복무일수", value: `${totalDays.toLocaleString("ko-KR")}일` },
          { label: "복무한 날", value: `${elapsedDays.toLocaleString("ko-KR")}일` },
          { label: "남은 날", value: `${remainingDays.toLocaleString("ko-KR")}일 (${Math.floor(remainingDays / 7).toLocaleString("ko-KR")}주 ${remainingDays % 7}일)` },
          { label: "복무 진행률", value: formatPercent(progressRate, 1), tone: "strong" },
          { label: "절반 지나는 날", value: formatKoreanDate(halfDate) },
          { label: "전역 100일 전", value: formatKoreanDate(d100Date) },
          { label: "일병 진급 참고일", value: `${formatKoreanDate(privateFirstDate)} (${today <= privateFirstDate ? `D-${utcDaysBetween(today, privateFirstDate).toLocaleString("ko-KR")}` : "경과"})` },
          { label: "상병 진급 참고일", value: `${formatKoreanDate(corporalDate)} (${today <= corporalDate ? `D-${utcDaysBetween(today, corporalDate).toLocaleString("ko-KR")}` : "경과"})` },
          { label: "병장 진급 참고일", value: `${formatKoreanDate(sergeantDate)} (${today <= sergeantDate ? `D-${utcDaysBetween(today, sergeantDate).toLocaleString("ko-KR")}` : "경과"})` }
        ],
        chart: [
          { name: "복무한 날", value: elapsedDays },
          { name: "남은 날", value: remainingDays },
          { name: "전체 복무", value: totalDays }
        ]
      };
    }
  },
  {
    slug: "lump-sum-deposit",
    title: "예금 단리 계산기",
    description: "목돈 예치금, 기간, 금리, 과세 유형을 기준으로 만기 원리금과 세후 이자를 계산합니다.",
    category: "금융",
    keywords: ["예금 계산기", "단리 계산기", "목돈 예치"],
    badge: "목돈 예치 기준",
    audience: "예금 가입 사용자, 자금 운용 비교 사용자",
    fields: [
      { name: "principal", label: "예치금", type: "number", unit: "원", min: 10000, max: 5000000000, step: 10000, defaultValue: 10000000 },
      { name: "months", label: "기간", type: "number", unit: "개월", min: 1, max: 120, step: 1, defaultValue: 12 },
      { name: "rate", label: "연 이율", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 3.5 },
      {
        name: "taxRate",
        label: "과세 유형",
        type: "select",
        defaultValue: 15.4,
        options: [
          { label: "일반과세 15.4%", value: 15.4 },
          { label: "세금우대 9.5%", value: 9.5 },
          { label: "비과세 0%", value: 0 }
        ]
      }
    ],
    guideTitle: "예금 단리 계산 기준",
    guide: [
      "목돈 예금은 예치 원금 전체에 약정 금리를 적용하는 구조라 적금보다 이자 계산이 단순합니다.",
      "이 계산기는 단리를 기준으로 연이율과 예치 개월 수를 반영해 세전 이자와 세후 실수령액을 계산합니다.",
      "실제 상품은 중도해지 금리, 우대금리 조건, 이자 지급 방식에 따라 차이가 날 수 있습니다."
    ],
    checkpoints: [
      "적금과 달리 예금은 처음부터 원금 전체가 예치됩니다.",
      "세후 기준으로 봐야 실제 수익 비교가 가능합니다.",
      "우대금리 미충족 시 실제 이자는 더 낮아질 수 있습니다."
    ],
    faqs: [
      { question: "복리 예금도 계산되나요?", answer: "현재는 단리 기준입니다. 복리형 상품은 별도 계산이 필요합니다." },
      { question: "만기 전 해지 시 같은 금액을 받나요?", answer: "아니요. 중도해지 시 약정금리 대신 중도해지금리가 적용될 수 있습니다." }
    ],
    calculate(values) {
      const grossInterest = values.principal * (values.rate / 100) * (values.months / 12);
      const tax = grossInterest * (values.taxRate / 100);
      const netInterest = grossInterest - tax;
      const maturity = values.principal + netInterest;
      return {
        headline: formatWon(maturity),
        subline: `세후 이자 ${formatWon(netInterest)} · 만기 실수령액`,
        rows: [
          { label: "예치 원금", value: formatWon(values.principal) },
          { label: "세전 이자", value: formatWon(grossInterest) },
          { label: "이자세", value: formatWon(tax) },
          { label: "세후 이자", value: formatWon(netInterest), tone: "strong" },
          { label: "만기 실수령액", value: formatWon(maturity), tone: "strong" }
        ],
        chart: [
          { name: "원금", value: values.principal },
          { name: "세후이자", value: netInterest },
          { name: "세금", value: tax }
        ]
      };
    }
  },
  {
    slug: "break-even",
    title: "원가율·손익분기점 계산기",
    description: "판매가, 원가, 월 고정비를 기준으로 원가율과 손익분기 판매수량을 계산합니다.",
    category: "금융",
    keywords: ["손익분기점 계산기", "원가율 계산기", "판매 수량"],
    badge: "사업 수익 구조 분석",
    audience: "셀러, 자영업자, 소규모 사업 운영자",
    fields: [
      { name: "salePrice", label: "판매가", type: "number", unit: "원", min: 1, max: 10000000, step: 100, defaultValue: 25000 },
      { name: "costPrice", label: "변동원가", type: "number", unit: "원", min: 0, max: 10000000, step: 100, defaultValue: 12000 },
      { name: "monthlyFixedCost", label: "월 고정비", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 3000000 }
    ],
    guideTitle: "손익분기점 계산 기준",
    guide: [
      "손익분기점은 한 건당 남는 공헌이익으로 월 고정비를 몇 건 팔아야 회수하는지 보는 지표입니다.",
      "이 계산기는 판매가에서 변동원가를 뺀 공헌이익을 구하고, 월 고정비를 나누어 손익분기 수량을 계산합니다.",
      "실제 사업에서는 반품률, 할인쿠폰, 광고비, 수수료, 세금 등 추가 변동비가 있어 보수적으로 해석해야 합니다."
    ],
    checkpoints: [
      "원가율만 낮아도 고정비가 크면 손익분기점은 높아질 수 있습니다.",
      "한 건당 공헌이익이 핵심입니다.",
      "광고비와 수수료가 빠져 있으면 실제 손익분기점은 더 높습니다."
    ],
    faqs: [
      { question: "원가율은 어떻게 보나요?", answer: "일반적으로 변동원가를 판매가로 나눈 비율로 봅니다." },
      { question: "고정비는 월 기준만 가능한가요?", answer: "현재는 월 운영 기준입니다. 일/분기 기준은 환산해서 입력하면 됩니다." }
    ],
    calculate(values) {
      const costRate = values.salePrice > 0 ? values.costPrice / values.salePrice * 100 : 0;
      const contribution = values.salePrice - values.costPrice;
      const breakEvenUnits = contribution > 0 ? Math.ceil(values.monthlyFixedCost / contribution) : 0;
      const breakEvenSales = breakEvenUnits * values.salePrice;
      return {
        headline: `${breakEvenUnits.toLocaleString("ko-KR")}개`,
        subline: `손익분기 매출 ${formatWon(breakEvenSales)} · 공헌이익 ${formatWon(contribution)}`,
        rows: [
          { label: "원가율", value: formatPercent(costRate, 1) },
          { label: "건당 공헌이익", value: formatWon(contribution), tone: "strong" },
          { label: "월 고정비", value: formatWon(values.monthlyFixedCost) },
          { label: "손익분기 판매수량", value: `${breakEvenUnits.toLocaleString("ko-KR")}개`, tone: "strong" },
          { label: "손익분기 매출", value: formatWon(breakEvenSales) }
        ],
        chart: [
          { name: "판매가", value: values.salePrice },
          { name: "원가", value: values.costPrice },
          { name: "공헌이익", value: Math.max(contribution, 0) }
        ]
      };
    }
  },
  {
    slug: "jeonse-vs-monthly-rent",
    title: "전세 vs 월세 비교 계산기",
    description: "전세보증금과 월세 조건을 이자 기회비용 기준으로 비교합니다.",
    category: "금융",
    keywords: ["전세 월세 비교", "보증금 기회비용", "주거비 비교"],
    badge: "주거비 의사결정",
    audience: "이사 예정자, 임대차 비교 사용자",
    fields: [
      { name: "jeonseDeposit", label: "전세보증금", type: "number", unit: "원", min: 0, max: 5000000000, step: 1000000, defaultValue: 300000000 },
      { name: "monthlyDeposit", label: "월세 보증금", type: "number", unit: "원", min: 0, max: 1000000000, step: 1000000, defaultValue: 10000000 },
      { name: "monthlyRent", label: "월세", type: "number", unit: "원", min: 0, max: 10000000, step: 10000, defaultValue: 1200000 },
      { name: "opportunityRate", label: "기회비용 금리", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 3.5 }
    ],
    guideTitle: "전세와 월세 비교 기준",
    guide: [
      "전세와 월세 비교의 핵심은 월세만이 아니라 보증금이 묶이는 기회비용까지 함께 보는 것입니다.",
      "이 계산기는 전세보증금과 월세 보증금 차액에 기회비용 금리를 적용해 월 환산비용을 계산하고, 월세와 비교하는 구조입니다.",
      "실제 판단에서는 이사 가능성, 자금 유동성, 대출이자, 관리비, 집값 전망 등도 함께 고려해야 합니다."
    ],
    checkpoints: [
      "보증금 차액이 클수록 금리 환경에 따라 전세 체감비용이 달라집니다.",
      "월세는 현금 유출이 분명하고, 전세는 자금 묶임 비용을 봐야 합니다.",
      "대출 활용 여부에 따라 비교 결과가 크게 바뀔 수 있습니다."
    ],
    faqs: [
      { question: "전세대출 이자도 반영되나요?", answer: "현재는 기회비용 금리 입력형입니다. 전세대출 이자를 금리처럼 넣어 비교하면 참고용으로 활용할 수 있습니다." },
      { question: "관리비는 포함되나요?", answer: "아니요. 순수 임대차 구조만 비교합니다." }
    ],
    calculate(values) {
      const depositGap = Math.max(values.jeonseDeposit - values.monthlyDeposit, 0);
      const monthlyOpportunityCost = depositGap * (values.opportunityRate / 100) / 12;
      const monthlyRentCost = values.monthlyRent;
      const cheaper = monthlyOpportunityCost < monthlyRentCost ? "전세 쪽 부담이 낮음" : monthlyRentCost < monthlyOpportunityCost ? "월세 쪽 부담이 낮음" : "유사";
      return {
        headline: formatWon(Math.min(monthlyOpportunityCost, monthlyRentCost)),
        subline: `${cheaper} · 전세 월환산 ${formatWon(monthlyOpportunityCost)} / 월세 ${formatWon(monthlyRentCost)}`,
        rows: [
          { label: "보증금 차액", value: formatWon(depositGap) },
          { label: "전세 기회비용(월환산)", value: formatWon(monthlyOpportunityCost), tone: "strong" },
          { label: "월세", value: formatWon(monthlyRentCost), tone: "strong" },
          { label: "비교 결과", value: cheaper },
          { label: "연간 비용 차이", value: formatWon(Math.abs(monthlyOpportunityCost - monthlyRentCost) * 12) }
        ],
        chart: [
          { name: "전세월환산", value: monthlyOpportunityCost },
          { name: "월세", value: monthlyRentCost },
          { name: "보증금차액", value: depositGap }
        ]
      };
    }
  },
  {
    slug: "gpa",
    title: "학점 계산기",
    description: "과목별 학점과 성적을 입력해 4.5·4.3·4.0 만점 GPA, 총 이수학점, 백분율 참고값을 계산합니다.",
    category: "생활",
    keywords: ["학점 계산기", "평균평점", "GPA 계산기", "4.5 학점 계산", "4.3 학점 계산", "백분율 환산"],
    badge: "4.5·4.3·4.0",
    audience: "대학생, 성적 관리 사용자",
    fields: [
      {
        name: "scale",
        label: "만점 기준",
        type: "select",
        defaultValue: 4.5,
        options: [
          { label: "4.5 만점", value: 4.5 },
          { label: "4.3 만점", value: 4.3 },
          { label: "4.0 만점", value: 4.0 }
        ]
      },
      {
        name: "passFailCredits",
        label: "P/F 이수학점",
        type: "number",
        unit: "학점",
        min: 0,
        max: 60,
        step: 1,
        defaultValue: 0,
        help: "평점 계산에서는 제외하고 총 이수학점에만 더합니다."
      },
      { name: "course1Credit", label: "과목1 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 3 },
      { name: "course1Grade", label: "과목1 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 4.5 },
      { name: "course2Credit", label: "과목2 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 3 },
      { name: "course2Grade", label: "과목2 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 4 },
      { name: "course3Credit", label: "과목3 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 3 },
      { name: "course3Grade", label: "과목3 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 3.5 },
      { name: "course4Credit", label: "과목4 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 3 },
      { name: "course4Grade", label: "과목4 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 4 },
      { name: "course5Credit", label: "과목5 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 0 },
      { name: "course5Grade", label: "과목5 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 3 },
      { name: "course6Credit", label: "과목6 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 0 },
      { name: "course6Grade", label: "과목6 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 3 },
      { name: "course7Credit", label: "과목7 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 0 },
      { name: "course7Grade", label: "과목7 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 3 },
      { name: "course8Credit", label: "과목8 학점", type: "number", unit: "학점", min: 0, max: 6, step: 1, defaultValue: 0 },
      { name: "course8Grade", label: "과목8 평점", type: "number", unit: "", min: 0, max: 4.5, step: 0.1, defaultValue: 3 }
    ],
    guideTitle: "학점 계산 기준",
    guide: [
      "평균평점은 과목별 평점의 단순 평균이 아니라, 각 과목 학점을 가중치로 적용한 가중평균으로 계산합니다.",
      "4.5·4.3·4.0 만점 기준을 선택할 수 있고, P/F 과목은 평점 계산에서 제외하되 총 이수학점에는 별도로 포함할 수 있습니다.",
      "백분율 환산은 평점 ÷ 만점 × 100의 단순 참고값입니다. 실제 환산표, 재수강 반영, F 처리, 전공 평점 분리 기준은 학교 학칙을 우선해야 합니다."
    ],
    checkpoints: [
      "학점이 큰 과목의 영향이 더 큽니다.",
      "P/F 과목은 보통 평점 계산에서 제외되지만 졸업 이수학점에는 포함될 수 있습니다.",
      "학교별 만점 체계와 백분위 환산 기준이 다르면 실제 성적표와 차이가 날 수 있습니다."
    ],
    faqs: [
      { question: "4.3 만점 학교도 쓸 수 있나요?", answer: "네. 만점 기준에서 4.3을 선택하고 학교 성적표의 평점을 입력하면 됩니다." },
      { question: "P/F 과목은 어떻게 입력하나요?", answer: "P/F 이수학점에 따로 입력하세요. 평점 평균 분자와 분모에서는 제외하고 총 이수학점에만 더합니다." },
      { question: "백분율 환산은 정확한가요?", answer: "아니요. 단순 비례 환산 참고값입니다. 장학금, 편입, 유학 제출용 백분율은 학교 공식 환산표를 확인해야 합니다." }
    ],
    calculate(values) {
      const scale = [4, 4.3, 4.5].includes(values.scale) ? values.scale : 4.5;
      const items = [
        [values.course1Credit, values.course1Grade],
        [values.course2Credit, values.course2Grade],
        [values.course3Credit, values.course3Grade],
        [values.course4Credit, values.course4Grade],
        [values.course5Credit, values.course5Grade],
        [values.course6Credit, values.course6Grade],
        [values.course7Credit, values.course7Grade],
        [values.course8Credit, values.course8Grade]
      ]
        .map(([credit, grade]) => ({
          credit: Math.max(credit, 0),
          grade: Math.min(Math.max(grade, 0), scale)
        }))
        .filter((item) => item.credit > 0);
      const gradedCredits = items.reduce((sum, item) => sum + item.credit, 0);
      const passFailCredits = Math.max(values.passFailCredits, 0);
      const totalCredits = gradedCredits + passFailCredits;
      const totalPoints = items.reduce((sum, item) => sum + item.credit * item.grade, 0);
      const gpa = gradedCredits > 0 ? totalPoints / gradedCredits : 0;
      const percentage = scale > 0 ? (gpa / scale) * 100 : 0;
      const converted45 = scale > 0 ? gpa / scale * 4.5 : 0;
      const converted43 = scale > 0 ? gpa / scale * 4.3 : 0;
      const converted40 = scale > 0 ? gpa / scale * 4 : 0;
      return {
        headline: gpa.toFixed(2),
        subline: `${scale.toFixed(1)} 만점 · 평점 반영 ${gradedCredits.toLocaleString("ko-KR")}학점 · 백분율 ${formatNumber(percentage, 1)}%`,
        rows: [
          { label: "평균평점", value: `${gpa.toFixed(2)} / ${scale.toFixed(1)}`, tone: "strong" },
          { label: "백분율 참고값", value: `${formatNumber(percentage, 1)}%`, tone: "strong" },
          { label: "총 이수학점", value: `${totalCredits.toLocaleString("ko-KR")}학점` },
          { label: "평점 반영 학점", value: `${gradedCredits.toLocaleString("ko-KR")}학점`, tone: "strong" },
          { label: "P/F 이수학점", value: `${passFailCredits.toLocaleString("ko-KR")}학점` },
          { label: "총 평점합", value: totalPoints.toFixed(2) },
          { label: "4.5 만점 환산", value: converted45.toFixed(2) },
          { label: "4.3 만점 환산", value: converted43.toFixed(2) },
          { label: "4.0 만점 환산", value: converted40.toFixed(2) }
        ],
        chart: [
          { name: "평균평점", value: gpa },
          { name: "만점", value: scale },
          { name: "백분율", value: percentage }
        ]
      };
    }
  },
  {
    slug: "csat-score-calculator",
    title: "수능 성적 계산기",
    description: "국어·수학·탐구 표준점수와 영어·한국사 등급을 입력해 표준점수 합계와 평균을 확인합니다.",
    category: "생활",
    keywords: ["수능 성적 계산기", "수능 점수 계산", "수능 표준점수 합산", "수능 등급 계산", "대학 입시 계산기"],
    badge: "수능 성적",
    audience: "수능 성적을 과목별로 정리하고 표준점수 합계와 평균을 확인하려는 수험생",
    fields: [
      { name: "koreanStandard", label: "국어 표준점수", type: "number", unit: "점", min: 0, max: 200, step: 1, defaultValue: 130 },
      { name: "mathStandard", label: "수학 표준점수", type: "number", unit: "점", min: 0, max: 200, step: 1, defaultValue: 130 },
      { name: "inquiry1Standard", label: "탐구 1 표준점수", type: "number", unit: "점", min: 0, max: 100, step: 1, defaultValue: 65 },
      { name: "inquiry2Standard", label: "탐구 2 표준점수", type: "number", unit: "점", min: 0, max: 100, step: 1, defaultValue: 65 },
      { name: "englishGrade", label: "영어 등급", type: "select", options: Array.from({ length: 9 }, (_, index) => ({ label: `${index + 1}등급`, value: index + 1 })), defaultValue: 1 },
      { name: "historyGrade", label: "한국사 등급", type: "select", options: Array.from({ length: 9 }, (_, index) => ({ label: `${index + 1}등급`, value: index + 1 })), defaultValue: 1 }
    ],
    guideTitle: "수능 성적 계산 기준",
    guide: [
      "국어·수학·탐구는 입력한 표준점수를 합산하고 평균을 계산합니다. 영어와 한국사는 절대평가 등급을 별도로 표시합니다.",
      "대학별 환산점수는 반영 영역, 가중치, 탐구 변환표준점수, 영어·한국사 등급 환산 방식에 따라 달라질 수 있습니다.",
      "이 계산기는 성적표를 정리하고 기본 합계를 확인하는 참고용 도구이며 특정 대학의 합격 가능성이나 공식 환산점수를 대신하지 않습니다."
    ],
    checkpoints: [
      "성적표에서 표준점수와 등급을 정확히 옮겨 입력합니다.",
      "탐구 영역을 1과 2에 각각 입력하며 대학별 탐구 반영 방식은 모집요강을 확인해야 합니다.",
      "대학별 점수 계산에는 백분위, 변환표준점수, 가산점, 지정 과목이 추가로 사용될 수 있습니다."
    ],
    faqs: [
      { question: "이 계산기로 대학별 환산점수도 알 수 있나요?", answer: "아니요. 대학과 전형마다 반영 비율과 환산표가 달라 이 계산기는 표준점수 합계·평균과 등급 정리만 제공합니다." },
      { question: "영어와 한국사는 합계에 포함되나요?", answer: "영어와 한국사는 등급으로 별도 표시합니다. 대학별 등급 환산점수는 모집요강 기준이 필요합니다." },
      { question: "탐구 과목은 어떻게 입력하나요?", answer: "탐구 1과 탐구 2의 표준점수를 각각 입력합니다. 대학별로 두 과목 평균이나 상위 1과목만 반영할 수 있습니다." }
    ],
    calculate(values) {
      const korean = Math.max(values.koreanStandard, 0);
      const math = Math.max(values.mathStandard, 0);
      const inquiry1 = Math.max(values.inquiry1Standard, 0);
      const inquiry2 = Math.max(values.inquiry2Standard, 0);
      const standardSum = korean + math + inquiry1 + inquiry2;
      const standardAverage = standardSum / 4;
      const inquiryAverage = (inquiry1 + inquiry2) / 2;
      return {
        headline: `${formatNumber(standardSum, 0)}점`,
        subline: `국어·수학·탐구 표준점수 평균 ${formatNumber(standardAverage, 2)}점`,
        rows: [
          { label: "국어·수학·탐구 표준점수 합계", value: `${formatNumber(standardSum, 0)}점`, tone: "strong" },
          { label: "국어·수학·탐구 평균", value: `${formatNumber(standardAverage, 2)}점`, tone: "strong" },
          { label: "탐구 평균", value: `${formatNumber(inquiryAverage, 2)}점` },
          { label: "영어 등급", value: `${formatNumber(values.englishGrade, 0)}등급` },
          { label: "한국사 등급", value: `${formatNumber(values.historyGrade, 0)}등급` }
        ],
        chart: [
          { name: "국어", value: korean },
          { name: "수학", value: math },
          { name: "탐구1", value: inquiry1 },
          { name: "탐구2", value: inquiry2 }
        ]
      };
    }
  },
  {
    slug: "school-grade",
    title: "내신 등급 계산기",
    description: "고등학교 과목별 석차등급과 단위수를 입력해 5등급제·9등급제 내신 가중평균을 계산하고, 석차 기준 예상 등급도 확인합니다.",
    category: "생활",
    keywords: ["내신 등급 계산기", "고등학교 내신 계산기", "내신 평균 등급", "5등급제 내신", "9등급제 내신", "석차 등급 계산기"],
    badge: "5등급·9등급",
    audience: "고등학교 내신 평균 등급과 석차 기준 등급을 빠르게 확인하려는 학생과 학부모",
    fields: [
      {
        name: "gradeSystem",
        label: "등급 체계",
        type: "select",
        defaultValue: 9,
        options: [
          { label: "9등급제", value: 9 },
          { label: "5등급제", value: 5 }
        ],
        help: "2025학년도 고1부터 5등급제가 순차 적용됩니다. 성적표에 적용된 체계를 선택하세요."
      },
      { name: "subject1Credit", label: "국어 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 4 },
      { name: "subject1Grade", label: "국어 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 2 },
      { name: "subject2Credit", label: "수학 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 4 },
      { name: "subject2Grade", label: "수학 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 3 },
      { name: "subject3Credit", label: "영어 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 4 },
      { name: "subject3Grade", label: "영어 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 2 },
      { name: "subject4Credit", label: "한국사 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 3 },
      { name: "subject4Grade", label: "한국사 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 1 },
      { name: "subject5Credit", label: "사회 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 3 },
      { name: "subject5Grade", label: "사회 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 2 },
      { name: "subject6Credit", label: "과학 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 3 },
      { name: "subject6Grade", label: "과학 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 3 },
      { name: "subject7Credit", label: "추가1 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 0 },
      { name: "subject7Grade", label: "추가1 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 3 },
      { name: "subject8Credit", label: "추가2 단위수", type: "number", unit: "단위", min: 0, max: 20, step: 1, defaultValue: 0 },
      { name: "subject8Grade", label: "추가2 등급", type: "number", unit: "등급", min: 1, max: 9, step: 1, defaultValue: 3 },
      { name: "rank", label: "석차", type: "number", unit: "등", min: 1, max: 10000, step: 1, defaultValue: 12 },
      { name: "enrollment", label: "수강자 수", type: "number", unit: "명", min: 1, max: 10000, step: 1, defaultValue: 200 },
      { name: "sameRankCount", label: "동석차 인원", type: "number", unit: "명", min: 1, max: 10000, step: 1, defaultValue: 1 }
    ],
    guideTitle: "내신 등급 계산 기준",
    guide: [
      "내신 평균 등급은 과목별 등급을 단순 평균하지 않고, 각 과목의 단위수 또는 학점으로 가중평균해 계산합니다.",
      "9등급제는 누적 4%, 11%, 23%, 40%, 60%, 77%, 89%, 96%, 100% 구간을 사용하고, 5등급제는 누적 10%, 34%, 66%, 90%, 100% 구간을 사용합니다.",
      "석차 기준 예상 등급은 동석차가 있을 때 중간석차를 사용합니다. 예를 들어 공동 3등이 4명이면 3 + (4-1)/2 = 4.5등으로 백분율을 계산합니다."
    ],
    checkpoints: [
      "단위수가 0인 과목은 평균 계산에서 제외됩니다.",
      "5등급제를 선택하면 입력 등급은 1~5등급 범위로 자동 제한해 계산합니다.",
      "대학별 내신 반영 방식, 진로선택과목, 성취도 과목, 학년별 반영비율은 학교·대학 기준을 따로 확인해야 합니다."
    ],
    faqs: [
      { question: "2025학년도 이후에는 무조건 5등급제인가요?", answer: "2025학년도 고1부터 5등급제가 순차 적용되는 흐름입니다. 본인의 입학연도와 성적표에 표시된 등급 체계를 기준으로 선택하세요." },
      { question: "단순평균과 가중평균이 왜 다른가요?", answer: "단위수가 큰 과목은 내신 평균에 더 크게 반영됩니다. 그래서 등급만 더해 나누는 단순평균보다 단위수 가중평균이 실제 판단에 가깝습니다." },
      { question: "석차 등급 결과가 실제 성적표와 다를 수 있나요?", answer: "네. 동점자 처리, 과목 성격, 학교 학업성적관리 규정에 따라 실제 산출이 달라질 수 있어 계산 결과는 참고용입니다." }
    ],
    calculate(values) {
      const system = schoolGradeSystem(values.gradeSystem);
      const maxGrade = system;
      const subjects = [
        [values.subject1Credit, values.subject1Grade],
        [values.subject2Credit, values.subject2Grade],
        [values.subject3Credit, values.subject3Grade],
        [values.subject4Credit, values.subject4Grade],
        [values.subject5Credit, values.subject5Grade],
        [values.subject6Credit, values.subject6Grade],
        [values.subject7Credit, values.subject7Grade],
        [values.subject8Credit, values.subject8Grade]
      ]
        .map(([credit, grade]) => ({
          credit: Math.max(credit, 0),
          grade: Math.min(Math.max(Math.round(grade), 1), maxGrade)
        }))
        .filter((subject) => subject.credit > 0);
      const totalCredits = subjects.reduce((sum, subject) => sum + subject.credit, 0);
      const weightedPoints = subjects.reduce((sum, subject) => sum + subject.credit * subject.grade, 0);
      const weightedAverage = totalCredits > 0 ? weightedPoints / totalCredits : 0;
      const simpleAverage = subjects.length > 0
        ? subjects.reduce((sum, subject) => sum + subject.grade, 0) / subjects.length
        : 0;
      const enrollment = Math.max(Math.floor(values.enrollment), 1);
      const rank = Math.min(Math.max(Math.floor(values.rank), 1), enrollment);
      const sameRankCount = Math.min(Math.max(Math.floor(values.sameRankCount), 1), enrollment - rank + 1);
      const middleRank = rank + (sameRankCount - 1) / 2;
      const rankPercentile = middleRank / enrollment * 100;
      const rankGrade = schoolGradeFromPercent(rankPercentile, system);
      const averageGradeBand = Math.min(Math.max(Math.round(weightedAverage), 1), maxGrade);
      const bestSubject = subjects.length ? Math.min(...subjects.map((subject) => subject.grade)) : 0;
      const weakestSubject = subjects.length ? Math.max(...subjects.map((subject) => subject.grade)) : 0;

      return {
        headline: `${formatNumber(weightedAverage, 2)}등급`,
        subline: `${system}등급제 · 총 ${formatNumber(totalCredits)}단위 · 석차 기준 ${rankGrade}등급`,
        rows: [
          { label: "내신 가중평균", value: `${formatNumber(weightedAverage, 2)}등급`, tone: "strong" },
          { label: "단순평균 참고", value: `${formatNumber(simpleAverage, 2)}등급` },
          { label: "반영 과목 수", value: `${subjects.length.toLocaleString("ko-KR")}과목` },
          { label: "총 단위수", value: `${formatNumber(totalCredits)}단위`, tone: "strong" },
          { label: "가중 등급 구간 참고", value: `${averageGradeBand}등급권 (${schoolGradePercentRange(averageGradeBand, system)})` },
          { label: "석차 백분율", value: `${formatNumber(rankPercentile, 2)}%` },
          { label: "석차 기준 예상 등급", value: `${rankGrade}등급`, tone: "strong" },
          { label: "중간석차", value: `${formatNumber(middleRank, 1)}등 / ${enrollment.toLocaleString("ko-KR")}명` },
          { label: "가장 좋은 과목 등급", value: bestSubject > 0 ? `${bestSubject}등급` : "입력 필요" },
          { label: "가장 낮은 과목 등급", value: weakestSubject > 0 ? `${weakestSubject}등급` : "입력 필요" }
        ],
        chart: [
          { name: "가중평균", value: weightedAverage },
          { name: "단순평균", value: simpleAverage },
          { name: "석차등급", value: rankGrade }
        ]
      };
    }
  },
  {
    slug: "kinship-calculator",
    title: "촌수 계산기",
    description: "가족 관계를 선택하거나 공통 조상까지의 세대 수를 입력해 부모·형제·사촌·육촌 같은 친족 관계가 몇 촌인지 계산합니다.",
    category: "생활",
    keywords: ["촌수 계산기", "친척 촌수 계산", "가족 관계 촌수", "사촌 몇촌", "형제 몇촌", "공통 조상 촌수 계산"],
    badge: "관계·직접 계산",
    audience: "가족 관계, 친척 호칭, 상속·증여 관련 친족 거리를 빠르게 확인하려는 사용자",
    fields: [
      {
        name: "calculationMode",
        label: "계산 방식",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "관계 목록에서 선택", value: 0 },
          { label: "직접 계산(공통 조상 기준)", value: 1 }
        ],
        help: "자주 쓰는 관계는 목록에서 고르고, 더 먼 친척은 공통 조상까지 올라가는 세대 수를 직접 입력하세요."
      },
      {
        name: "relationship",
        label: "가족 관계 선택",
        type: "select",
        defaultValue: 3,
        options: [
          { label: "배우자", value: 0 },
          { label: "부모 ↔ 자녀", value: 1 },
          { label: "형제·자매", value: 2 },
          { label: "조부모 ↔ 손자녀", value: 3 },
          { label: "삼촌·이모·고모·외삼촌 ↔ 조카", value: 4 },
          { label: "사촌 형제·자매", value: 5 },
          { label: "종조부모·대고모 ↔ 종손자녀", value: 6 },
          { label: "오촌 조카·오촌 당숙", value: 7 },
          { label: "육촌 형제·자매", value: 8 },
          { label: "팔촌 형제·자매", value: 9 }
        ]
      },
      { name: "personGenerations", label: "나에서 공통 조상까지", type: "number", unit: "세대", min: 0, max: 10, step: 1, defaultValue: 2, help: "사촌이면 나→부모→조부모라서 2세대입니다." },
      { name: "relativeGenerations", label: "상대에서 공통 조상까지", type: "number", unit: "세대", min: 0, max: 10, step: 1, defaultValue: 2, help: "사촌이면 상대도 조부모까지 2세대입니다." }
    ],
    guideTitle: "촌수 계산 기준",
    guide: [
      "촌수는 두 사람이 몇 단계의 부모-자녀 관계를 거쳐 연결되는지 나타내는 숫자입니다. 부모와 자녀는 1촌, 형제·자매는 나-부모-형제 구조라서 2촌입니다.",
      "공통 조상 기준 직접 계산은 내가 공통 조상까지 올라가는 세대 수와 상대가 공통 조상까지 올라가는 세대 수를 더합니다. 사촌은 2세대+2세대라서 4촌입니다.",
      "배우자는 혈연으로 이어진 촌수가 아니므로 혈족 계산과 구분해 0촌 인척으로 표시합니다. 배우자의 가족처럼 혼인으로 맺어진 관계는 법률·제도 판단 시 별도 기준을 확인해야 합니다."
    ],
    checkpoints: [
      "직계혈족은 부모·조부모·자녀·손자녀처럼 위아래로 곧게 이어지는 관계입니다.",
      "방계혈족은 형제·자매, 삼촌·이모·고모, 사촌처럼 공통 조상에서 옆으로 갈라지는 관계입니다.",
      "상속, 혼인 제한, 세금, 가족관계 등록 같은 법률 판단은 실제 가족관계와 법령 기준을 함께 확인해야 합니다."
    ],
    faqs: [
      { question: "사촌은 왜 4촌인가요?", answer: "나와 사촌은 조부모를 공통 조상으로 합니다. 내가 조부모까지 2세대, 사촌도 조부모까지 2세대라서 2+2=4촌입니다." },
      { question: "형제·자매는 왜 2촌인가요?", answer: "나에서 부모까지 1세대, 부모에서 형제·자매까지 1세대이므로 총 2촌입니다." },
      { question: "배우자는 몇 촌인가요?", answer: "배우자는 혈족 촌수 계산과 다르게 혼인으로 맺어진 인척 관계입니다. 일상적으로 0촌처럼 설명하지만 혈족 촌수와는 구분합니다." }
    ],
    calculate(values) {
      const preset = kinshipPreset(values.relationship);
      const isManual = values.calculationMode === 1;
      const personGenerations = isManual ? Math.max(Math.floor(values.personGenerations), 0) : preset.personGenerations;
      const relativeGenerations = isManual ? Math.max(Math.floor(values.relativeGenerations), 0) : preset.relativeGenerations;
      const degree = isManual ? personGenerations + relativeGenerations : preset.degree;
      const category = isManual ? kinshipCategory(personGenerations, relativeGenerations, degree) : preset.category;
      const formula = degree === 0
        ? "혈족 촌수 계산 대상 아님"
        : `${personGenerations.toLocaleString("ko-KR")}세대 + ${relativeGenerations.toLocaleString("ko-KR")}세대 = ${degree.toLocaleString("ko-KR")}촌`;
      const label = isManual ? "직접 입력 관계" : preset.label;
      const explanation = isManual
        ? category === "직계혈족"
          ? "한쪽이 공통 조상 본인이므로 위아래로 이어지는 직계 관계로 볼 수 있습니다."
          : degree === 0
            ? "두 사람이 같은 사람으로 입력된 상태입니다."
            : "두 사람이 공통 조상에서 옆가지로 갈라지는 방계 관계로 볼 수 있습니다."
        : preset.note;

      return {
        headline: degree === 0 ? "0촌" : `${degree.toLocaleString("ko-KR")}촌`,
        subline: `${label} · ${category} · ${formula}`,
        rows: [
          { label: "관계", value: label, tone: "strong" },
          { label: "촌수", value: degree === 0 ? "0촌" : `${degree.toLocaleString("ko-KR")}촌`, tone: "strong" },
          { label: "구분", value: category },
          { label: "계산식", value: formula, tone: "strong" },
          { label: "나에서 공통 조상까지", value: `${personGenerations.toLocaleString("ko-KR")}세대` },
          { label: "상대에서 공통 조상까지", value: `${relativeGenerations.toLocaleString("ko-KR")}세대` },
          { label: "관계 설명", value: explanation },
          { label: "활용 참고", value: "친족 호칭, 가족 행사, 족보, 상속·증여 사전 점검에 참고할 수 있습니다." }
        ],
        chart: [
          { name: "나→공통조상", value: personGenerations },
          { name: "상대→공통조상", value: relativeGenerations },
          { name: "촌수", value: degree }
        ]
      };
    }
  },
  {
    slug: "exchange-rate",
    title: "환율 계산기",
    description: "매매기준율, 환전 스프레드, 환율 우대율, 고정 수수료를 반영해 외화↔원화 환산액과 실제 적용환율을 계산합니다.",
    category: "금융",
    keywords: ["환율 계산기", "달러 원화 변환", "환전 계산", "환율 우대 계산", "환전 수수료 계산", "적용환율 계산"],
    badge: "우대율·수수료",
    audience: "해외결제 사용자, 여행자, 해외구매 사용자",
    fields: [
      {
        name: "transactionType",
        label: "거래 구분",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "외화 살 때(원화→외화)", value: 0 },
          { label: "외화 팔 때(외화→원화)", value: 1 },
          { label: "기준환율 단순 환산", value: 2 }
        ],
        help: "현찰 살 때는 스프레드가 더해지고, 팔 때는 스프레드가 차감됩니다."
      },
      {
        name: "currency",
        label: "통화 참고",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "USD 달러", value: 0 },
          { label: "JPY 엔", value: 1 },
          { label: "EUR 유로", value: 2 },
          { label: "CNY 위안", value: 3 },
          { label: "기타", value: 4 }
        ],
        help: "계산식에는 표시용으로만 사용됩니다. 환율은 직접 입력하세요."
      },
      { name: "amount", label: "계산 금액", type: "number", unit: "", min: 0, max: 100000000000, step: 0.01, defaultValue: 1000 },
      { name: "baseRate", label: "매매기준율", type: "number", unit: "원", min: 0, max: 100000, step: 0.01, defaultValue: 1380 },
      { name: "spreadRate", label: "스프레드율", type: "number", unit: "%", min: 0, max: 20, step: 0.01, defaultValue: 1.75, help: "은행 고시 환율에서 매매기준율에 더하거나 빼는 폭입니다." },
      { name: "preferentialRate", label: "환율 우대율", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 90, help: "환율 자체가 아니라 스프레드를 깎아주는 비율입니다." },
      { name: "fixedFee", label: "고정 수수료", type: "number", unit: "원", min: 0, max: 10000000, step: 100, defaultValue: 0 }
    ],
    guideTitle: "환율 계산 기준",
    guide: [
      "이 계산기는 실시간 환율 API를 붙이지 않은 수동 입력형 구조입니다. 은행 앱이나 고시표의 매매기준율을 직접 입력하면 스프레드와 우대율을 반영한 적용환율을 계산합니다.",
      "환율 우대율은 매매기준율 전체를 할인하는 것이 아니라, 은행이 붙이는 스프레드 일부를 줄여주는 방식으로 계산합니다. 실효 스프레드율은 스프레드율 × (1 - 우대율)입니다.",
      "외화를 살 때는 매매기준율에 실효 스프레드를 더하고, 외화를 팔 때는 실효 스프레드를 뺀 환율을 적용합니다. 카드 결제, 송금, 현찰 환전은 실제 수수료 구조가 다를 수 있습니다."
    ],
    checkpoints: [
      "엔화처럼 100엔 단위로 고시되는 환율은 1엔 기준으로 나눠 입력해야 결과가 맞습니다.",
      "우대율 90%는 전체 환율이 90% 싸지는 것이 아니라 스프레드의 90%가 줄어드는 뜻입니다.",
      "해외 카드 결제는 브랜드 수수료, 카드사 수수료, 전표 매입 시점 환율이 별도로 적용될 수 있습니다."
    ],
    faqs: [
      { question: "실시간 환율이 자동 반영되나요?", answer: "아니요. 현재는 기준 환율을 직접 입력하는 방식입니다." },
      { question: "환율 우대율은 어떻게 반영되나요?", answer: "스프레드율에 (1 - 우대율)을 곱해 실효 스프레드율을 구합니다. 우대율이 높을수록 적용환율이 매매기준율에 가까워집니다." },
      { question: "달러 외 통화도 계산되나요?", answer: "네. 통화 종류와 관계없이 외화 금액과 매매기준율을 직접 넣으면 계산할 수 있습니다." }
    ],
    calculate(values) {
      const currencyLabels = ["USD", "JPY", "EUR", "CNY", "외화"];
      const currencyLabel = currencyLabels[Math.min(Math.max(Math.floor(values.currency), 0), currencyLabels.length - 1)];
      const amount = Math.max(values.amount, 0);
      const baseRate = Math.max(values.baseRate, 0);
      const spreadRate = Math.max(values.spreadRate, 0) / 100;
      const preferentialRate = Math.min(Math.max(values.preferentialRate, 0), 100) / 100;
      const effectiveSpreadRate = spreadRate * (1 - preferentialRate);
      const type = Math.min(Math.max(Math.floor(values.transactionType), 0), 2);
      const appliedRate = type === 0
        ? baseRate * (1 + effectiveSpreadRate)
        : type === 1
          ? baseRate * (1 - effectiveSpreadRate)
          : baseRate;
      const noDiscountBuyRate = baseRate * (1 + spreadRate);
      const noDiscountSellRate = baseRate * (1 - spreadRate);
      const fixedFee = type === 2 ? 0 : Math.max(values.fixedFee, 0);
      const spendableWon = Math.max(amount - (type === 0 ? fixedFee : 0), 0);
      const converted = type === 0
        ? appliedRate > 0 ? spendableWon / appliedRate : 0
        : amount * appliedRate;
      const baseConvertedWon = type === 0 ? spendableWon : amount * baseRate;
      const spreadFee = type === 0
        ? appliedRate > 0 ? spendableWon - spendableWon / noDiscountBuyRate * baseRate : 0
        : type === 1
          ? amount * (baseRate - appliedRate)
          : 0;
      const noDiscountFee = type === 0
        ? noDiscountBuyRate > 0 ? spendableWon - spendableWon / noDiscountBuyRate * baseRate : 0
        : type === 1
          ? amount * (baseRate - noDiscountSellRate)
          : 0;
      const savedByDiscount = Math.max(noDiscountFee - spreadFee, 0);
      const finalWon = type === 0 ? amount + fixedFee : converted - fixedFee;
      const headline = type === 0
        ? `${formatNumber(converted, 2)} ${currencyLabel}`
        : formatWon(finalWon);
      return {
        headline,
        subline: `적용환율 ${formatNumber(appliedRate, 2)}원 · 실효 스프레드 ${formatPercent(effectiveSpreadRate * 100, 2)} · 우대 절감 ${formatWon(savedByDiscount)}`,
        rows: [
          { label: "거래 구분", value: type === 0 ? "외화 살 때" : type === 1 ? "외화 팔 때" : "기준환율 단순 환산", tone: "strong" },
          { label: "입력 금액", value: type === 0 ? formatWon(amount) : `${formatNumber(amount, 2)} ${currencyLabel}` },
          { label: "매매기준율", value: `${formatNumber(baseRate, 2)}원` },
          { label: "적용환율", value: `${formatNumber(appliedRate, 2)}원`, tone: "strong" },
          { label: "스프레드율", value: formatPercent(spreadRate * 100, 2) },
          { label: "환율 우대율", value: formatPercent(preferentialRate * 100, 0) },
          { label: "실효 스프레드율", value: formatPercent(effectiveSpreadRate * 100, 2), tone: "strong" },
          { label: "스프레드 비용", value: formatWon(spreadFee) },
          { label: "우대로 아낀 금액", value: formatWon(savedByDiscount), tone: "strong" },
          { label: type === 0 ? "예상 수령 외화" : "예상 수령 원화", value: type === 0 ? `${formatNumber(converted, 2)} ${currencyLabel}` : formatWon(finalWon), tone: "strong" },
          { label: "고정 수수료", value: formatWon(fixedFee) }
        ],
        chart: [
          { name: "기준환산", value: baseConvertedWon },
          { name: "스프레드비용", value: spreadFee },
          { name: "우대절감", value: savedByDiscount }
        ]
      };
    }
  },
  {
    slug: "vat",
    title: "부가세 계산기",
    description: "공급가액 또는 합계금액을 기준으로 부가세와 총액을 계산합니다.",
    category: "금융",
    keywords: ["부가세 계산기", "공급가액", "VAT 계산"],
    badge: "10% VAT 기준",
    audience: "사업자, 프리랜서, 견적서 작성 사용자",
    fields: [
      { name: "amount", label: "기준 금액", type: "number", unit: "원", min: 0, max: 10000000000, step: 1000, defaultValue: 1000000 },
      {
        name: "mode",
        label: "입력 방식",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "공급가액 입력", value: 0 },
          { label: "합계금액 입력", value: 1 }
        ]
      }
    ],
    guideTitle: "부가세 계산 기준",
    guide: [
      "국내 일반적인 부가가치세는 공급가액의 10% 구조로 계산합니다.",
      "이 계산기는 공급가액 입력형과 부가세 포함 합계금액 입력형 두 가지를 모두 지원합니다.",
      "실제 세무 처리에서는 면세, 영세율, 간이과세, 의제매입세액공제 등 별도 제도가 적용될 수 있습니다."
    ],
    checkpoints: [
      "공급가액 기준인지 합계금액 기준인지 먼저 구분해야 합니다.",
      "간이과세자와 면세사업자는 계산 구조가 다를 수 있습니다.",
      "세금계산서 발행 기준과 실제 입금 금액을 혼동하지 않아야 합니다."
    ],
    faqs: [
      { question: "1,100,000원이 부가세 포함이면 공급가액은 얼마인가요?", answer: "통상 1,000,000원이 공급가액이고 100,000원이 부가세입니다." },
      { question: "부가세 10%가 항상 적용되나요?", answer: "일반 과세 거래는 통상 10%지만 면세·영세율 등 예외가 있습니다." }
    ],
    calculate(values) {
      const supply = values.mode === 0 ? values.amount : values.amount / 1.1;
      const vat = values.mode === 0 ? values.amount * 0.1 : values.amount - supply;
      const total = supply + vat;
      return {
        headline: formatWon(total),
        subline: `공급가액 ${formatWon(supply)} · 부가세 ${formatWon(vat)}`,
        rows: [
          { label: "공급가액", value: formatWon(supply), tone: "strong" },
          { label: "부가세", value: formatWon(vat), tone: "strong" },
          { label: "합계금액", value: formatWon(total) }
        ],
        chart: [
          { name: "공급가액", value: supply },
          { name: "부가세", value: vat },
          { name: "합계", value: total }
        ]
      };
    }
  },
  {
    slug: "discount-rate",
    title: "할인율 계산기",
    description: "정가와 판매가를 기준으로 할인금액과 할인율을 계산합니다.",
    category: "금융",
    keywords: ["할인율 계산기", "정가 판매가", "세일 계산"],
    badge: "가격 비교",
    audience: "쇼핑 사용자, 판매자, 가격 비교 사용자",
    fields: [
      { name: "originalPrice", label: "정가", type: "number", unit: "원", min: 0, max: 1000000000, step: 100, defaultValue: 100000 },
      { name: "salePrice", label: "판매가", type: "number", unit: "원", min: 0, max: 1000000000, step: 100, defaultValue: 79000 }
    ],
    guideTitle: "할인율 계산 기준",
    guide: [
      "할인율은 정가 대비 얼마가 줄었는지를 백분율로 보는 구조입니다.",
      "이 계산기는 정가와 실제 판매가를 비교해 할인금액과 할인율을 계산합니다.",
      "쿠폰 중복, 카드 할인, 적립금 환급 등은 별도 반영이 필요합니다."
    ],
    checkpoints: [
      "정가 기준인지 정상가 기준인지 확인해야 합니다.",
      "체감가는 카드할인과 적립까지 반영해야 달라질 수 있습니다.",
      "판매자 관점에서는 할인 후 마진도 함께 봐야 합니다."
    ],
    faqs: [
      { question: "30% 할인인데 체감이 왜 다른가요?", answer: "할인율은 정가 기준이고, 쿠폰/적립/배송비가 체감가를 바꿀 수 있습니다." },
      { question: "가격이 오히려 올랐으면 어떻게 보이나요?", answer: "판매가가 정가보다 높으면 음수 할인 대신 인상 구조로 해석해야 합니다." }
    ],
    calculate(values) {
      const discount = values.originalPrice - values.salePrice;
      const rate = values.originalPrice > 0 ? discount / values.originalPrice * 100 : 0;
      return {
        headline: formatPercent(rate, 1),
        subline: `할인금액 ${formatWon(discount)}`,
        rows: [
          { label: "정가", value: formatWon(values.originalPrice) },
          { label: "판매가", value: formatWon(values.salePrice) },
          { label: "할인금액", value: formatWon(discount), tone: "strong" },
          { label: "할인율", value: formatPercent(rate, 1), tone: "strong" }
        ],
        chart: [
          { name: "정가", value: values.originalPrice },
          { name: "판매가", value: values.salePrice },
          { name: "할인액", value: Math.max(discount, 0) }
        ]
      };
    }
  },
  {
    slug: "date-diff",
    title: "날짜 차이 계산기",
    description: "시작일과 종료일 기준으로 날짜 차이와 주/개월 환산값을 계산합니다.",
    category: "금융",
    keywords: ["날짜 차이 계산기", "D-day", "기간 계산"],
    badge: "기간 계산",
    audience: "일정 관리 사용자, 계약 기간 확인 사용자",
    fields: [
      { name: "startYear", label: "시작연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "startMonth", label: "시작월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 8 },
      { name: "startDay", label: "시작일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 1 },
      { name: "endYear", label: "종료연도", type: "number", unit: "년", min: 1900, max: 2100, step: 1, defaultValue: 2026 },
      { name: "endMonth", label: "종료월", type: "number", unit: "월", min: 1, max: 12, step: 1, defaultValue: 8 },
      { name: "endDay", label: "종료일", type: "number", unit: "일", min: 1, max: 31, step: 1, defaultValue: 27 }
    ],
    guideTitle: "날짜 차이 계산 기준",
    guide: [
      "날짜 차이 계산은 일정 관리, 계약 기간 확인, D-day 계산에 자주 쓰입니다.",
      "이 계산기는 시작일과 종료일의 달력상 차이를 기준으로 일수, 주수, 개월 환산값을 보여줍니다.",
      "월수는 평균치 환산이므로 계약상 정확한 개월 수 판단과는 다를 수 있습니다."
    ],
    checkpoints: [
      "시작일 포함 여부는 제도별로 다를 수 있습니다.",
      "월수는 평균 환산값이라 참고용으로 봐야 합니다.",
      "잘못된 날짜 입력은 결과를 크게 왜곡합니다."
    ],
    faqs: [
      { question: "같은 날이면 0일인가요?", answer: "현재 계산기는 시작일과 종료일이 같으면 차이를 0일로 봅니다." },
      { question: "음수도 나오나요?", answer: "종료일이 시작일보다 빠르면 음수 일수로 표시될 수 있습니다." }
    ],
    calculate(values) {
      const start = new Date(values.startYear, values.startMonth - 1, values.startDay);
      const end = new Date(values.endYear, values.endMonth - 1, values.endDay);
      const diffDays = daysBetweenDates(start, end);
      const diffWeeks = diffDays / 7;
      const diffMonths = diffDays / 30.4375;
      return {
        headline: `${diffDays.toLocaleString("ko-KR")}일`,
        subline: `약 ${diffWeeks.toFixed(1)}주 · ${diffMonths.toFixed(1)}개월`,
        rows: [
          { label: "날짜 차이", value: `${diffDays.toLocaleString("ko-KR")}일`, tone: "strong" },
          { label: "주 환산", value: `${diffWeeks.toFixed(1)}주` },
          { label: "개월 환산", value: `${diffMonths.toFixed(1)}개월` }
        ],
        chart: [
          { name: "일수", value: Math.abs(diffDays) },
          { name: "주수×7", value: Math.abs(diffWeeks * 7) },
          { name: "개월×30", value: Math.abs(diffMonths * 30) }
        ]
      };
    }
  },
  {
    slug: "dday",
    title: "D-Day 계산기",
    description: "기준일과 목표일 사이의 남은 일수, 지난 일수, 포함 일수를 빠르게 확인합니다.",
    category: "수학",
    keywords: ["D-Day 계산기", "디데이", "날짜 계산", "기념일 계산"],
    badge: "날짜 카운트",
    audience: "시험, 여행, 계약, 기념일을 관리하는 사용자",
    fields: [],
    guideTitle: "D-Day 계산 기준",
    guide: [
      "기준일과 목표일을 선택하면 두 날짜 사이의 차이를 일수로 계산합니다.",
      "오늘을 기준으로 남은 일정, 이미 지난 일정, 시작일 포함 일수를 함께 확인할 수 있습니다."
    ],
    checkpoints: [
      "같은 날짜는 D-Day 0일로 표시합니다.",
      "포함 일수는 시작일과 종료일을 모두 하루로 셉니다.",
      "시간대 차이가 섞이지 않도록 날짜 단위로만 계산합니다."
    ],
    faqs: [
      { question: "D-Day 당일은 어떻게 표시되나요?", answer: "기준일과 목표일이 같으면 D-Day 0일로 표시합니다." },
      { question: "시작일을 포함한 일수도 볼 수 있나요?", answer: "네. 두 날짜를 모두 포함한 일수를 별도로 보여줍니다." }
    ],
    calculate() {
      return {
        headline: "D-Day",
        subline: "전용 날짜 패널에서 기준일과 목표일을 선택하세요.",
        rows: [{ label: "지원", value: "남은 일수, 지난 일수, 포함 일수, 주 환산", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "date-add",
    title: "날짜 더하기 계산기",
    description: "시작일에 일·주·월·년을 더하거나 빼서 도착 날짜와 요일을 계산합니다.",
    category: "수학",
    keywords: ["날짜 더하기", "날짜 빼기", "며칠 후", "개월 후"],
    badge: "일정 계산",
    audience: "업무 마감일, 계약 만료일, 학습 계획을 계산하는 사용자",
    fields: [],
    guideTitle: "날짜 더하기 계산 기준",
    guide: [
      "시작일에 일, 주, 월, 년 단위 값을 더하거나 뺀 날짜를 계산합니다.",
      "월말 날짜는 브라우저 날짜 규칙에 따라 가능한 다음 날짜로 보정됩니다."
    ],
    checkpoints: [
      "주 단위는 7일로 환산합니다.",
      "음수 값을 넣으면 날짜를 거꾸로 계산합니다.",
      "계약 기간 산정처럼 법적 기준이 있는 경우 공식 기준을 함께 확인하세요."
    ],
    faqs: [
      { question: "3개월 후 날짜도 계산되나요?", answer: "네. 월 단위 입력을 사용하면 됩니다." },
      { question: "과거 날짜도 계산할 수 있나요?", answer: "네. 빼기 모드를 선택하거나 음수 값을 입력하면 됩니다." }
    ],
    calculate() {
      return {
        headline: "날짜 이동",
        subline: "전용 날짜 패널에서 시작일과 기간을 입력하세요.",
        rows: [{ label: "지원", value: "일, 주, 월, 년 더하기·빼기, 요일 표시", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "stopwatch",
    title: "스톱워치",
    description: "시작, 일시정지, 랩 기록, 초기화를 지원하는 브라우저 스톱워치입니다.",
    category: "수학",
    keywords: ["스톱워치", "타이머", "랩타임", "시간 측정"],
    badge: "시간 측정",
    audience: "운동, 공부, 업무 시간을 재는 사용자",
    fields: [],
    guideTitle: "스톱워치 사용 기준",
    guide: [
      "시작 버튼으로 시간을 재고, 랩 버튼으로 중간 기록을 남길 수 있습니다.",
      "브라우저 탭이 절전 상태가 되면 표시 갱신 간격은 느려질 수 있지만 경과 시간은 실제 시각 기준으로 보정합니다."
    ],
    checkpoints: [
      "정밀 계측 장비가 필요한 스포츠 공식 기록용은 아닙니다.",
      "랩 기록은 현재 화면에서만 유지됩니다.",
      "모바일에서도 같은 버튼 흐름으로 사용할 수 있습니다."
    ],
    faqs: [
      { question: "랩 기록을 남길 수 있나요?", answer: "네. 실행 중 랩 버튼을 누르면 현재 시간을 목록에 추가합니다." },
      { question: "다른 앱처럼 백그라운드에서도 완벽히 동작하나요?", answer: "브라우저 정책에 따라 화면 갱신은 제한될 수 있지만 경과 시간은 실제 시각 차이로 계산합니다." }
    ],
    calculate() {
      return {
        headline: "스톱워치",
        subline: "전용 시간 측정 패널에서 시작하세요.",
        rows: [{ label: "지원", value: "시작, 일시정지, 랩, 초기화", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "internet-speed-test",
    title: "인터넷 속도 측정기",
    description: "브라우저에서 테스트 파일을 내려받아 다운로드 속도와 지연 시간을 근사 측정합니다.",
    category: "수학",
    keywords: ["인터넷 속도 측정", "다운로드 속도", "핑", "네트워크 테스트"],
    badge: "네트워크 점검",
    audience: "와이파이, 모바일 데이터, 사무실 네트워크를 점검하는 사용자",
    fields: [],
    guideTitle: "속도 측정 기준",
    guide: [
      "테스트 버튼을 누르면 공개 테스트 파일을 내려받은 시간으로 다운로드 속도를 추정합니다.",
      "결과는 현재 브라우저, CDN 위치, 와이파이 상태, 기기 성능에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "측정 중 다른 다운로드나 스트리밍을 멈추면 더 안정적입니다.",
      "VPN, 프록시, 회사 보안망은 결과에 큰 영향을 줄 수 있습니다.",
      "통신사 공식 품질 측정값과는 차이가 날 수 있습니다."
    ],
    faqs: [
      { question: "업로드 속도도 측정하나요?", answer: "현재는 브라우저에서 안전하게 처리하기 쉬운 다운로드 속도와 지연 시간 중심입니다." },
      { question: "결과가 매번 다른 이유는 무엇인가요?", answer: "네트워크 혼잡도, 무선 신호, 테스트 서버 거리, 브라우저 캐시 상태가 계속 변하기 때문입니다." }
    ],
    calculate() {
      return {
        headline: "속도 측정",
        subline: "전용 네트워크 패널에서 테스트를 시작하세요.",
        rows: [{ label: "지원", value: "다운로드 속도, 지연 시간, 테스트 이력", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "pyeong-converter",
    title: "평수 계산기",
    description: "제곱미터와 평을 서로 변환하고 전용면적 기준 주거 규모를 빠르게 확인합니다.",
    category: "수학",
    keywords: ["평수 계산기", "평 제곱미터", "㎡ 변환", "아파트 평수"],
    badge: "면적 변환",
    audience: "부동산 면적을 확인하는 사용자",
    fields: [
      { name: "squareMeter", label: "제곱미터", type: "number", unit: "㎡", min: 0, max: 10000, step: 0.01, defaultValue: 84 },
      { name: "pyeong", label: "평", type: "number", unit: "평", min: 0, max: 3000, step: 0.01, defaultValue: 25.41 }
    ],
    guideTitle: "평수 변환 기준",
    guide: [
      "1평은 약 3.305785㎡ 기준으로 변환합니다.",
      "아파트 광고의 공급면적과 실제 전용면적은 다를 수 있으므로 어떤 면적인지 함께 확인해야 합니다."
    ],
    checkpoints: [
      "㎡→평과 평→㎡ 결과를 동시에 보여줍니다.",
      "소수점 반올림 때문에 등기부나 계약서 수치와 약간 다를 수 있습니다.",
      "전용률은 단지와 주택 유형에 따라 달라집니다."
    ],
    faqs: [
      { question: "84㎡는 몇 평인가요?", answer: "전용면적 기준 약 25.4평입니다." },
      { question: "공급면적 평수와 다른가요?", answer: "네. 공급면적은 공용면적을 포함할 수 있어 전용면적 변환값과 다를 수 있습니다." }
    ],
    calculate(values) {
      const fromSquareMeter = values.squareMeter / 3.305785;
      const fromPyeong = values.pyeong * 3.305785;
      return {
        headline: `${formatNumber(fromSquareMeter, 2)}평`,
        subline: `${formatNumber(values.pyeong, 2)}평은 ${formatNumber(fromPyeong, 2)}㎡`,
        rows: [
          { label: "㎡ → 평", value: `${formatNumber(fromSquareMeter, 2)}평`, tone: "strong" },
          { label: "평 → ㎡", value: `${formatNumber(fromPyeong, 2)}㎡`, tone: "strong" },
          { label: "1평 기준", value: "3.305785㎡" }
        ],
        chart: [
          { name: "입력㎡", value: values.squareMeter },
          { name: "환산평×3.3", value: fromSquareMeter * 3.305785 },
          { name: "입력평㎡", value: fromPyeong }
        ]
      };
    }
  },
  {
    slug: "random-number",
    title: "랜덤 숫자 생성기",
    description: "최소값과 최대값 사이에서 중복 허용 여부를 선택해 임의 숫자를 생성합니다.",
    category: "수학",
    keywords: ["랜덤 숫자", "무작위 번호", "추첨", "난수 생성기"],
    badge: "무작위 추첨",
    audience: "자리 배정, 추첨, 게임, 샘플링이 필요한 사용자",
    fields: [
      { name: "min", label: "최소값", type: "number", min: -1000000, max: 1000000, step: 1, defaultValue: 1 },
      { name: "max", label: "최대값", type: "number", min: -1000000, max: 1000000, step: 1, defaultValue: 45 },
      { name: "count", label: "개수", type: "number", unit: "개", min: 1, max: 100, step: 1, defaultValue: 6 },
      {
        name: "unique",
        label: "중복 허용",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "중복 없이", value: 0 },
          { label: "중복 허용", value: 1 }
        ]
      }
    ],
    actionLabel: "새 숫자 생성",
    guideTitle: "랜덤 숫자 생성 기준",
    guide: [
      "최소값과 최대값을 포함한 범위에서 정수 난수를 생성합니다.",
      "중복 없이 생성할 때 요청 개수가 범위보다 크면 가능한 범위까지만 생성합니다."
    ],
    checkpoints: [
      "보안 추첨이나 암호 생성 용도가 아닌 일반 편의용 난수입니다.",
      "새 숫자 생성 버튼을 누를 때마다 결과가 바뀝니다.",
      "범위가 좁으면 중복 없는 개수는 자동으로 제한됩니다."
    ],
    faqs: [
      { question: "로또 번호처럼 중복 없이 뽑을 수 있나요?", answer: "네. 최소 1, 최대 45, 개수 6, 중복 없이를 선택하면 됩니다." },
      { question: "음수도 가능한가요?", answer: "네. 최소값과 최대값에 음수를 입력할 수 있습니다." }
    ],
    calculate(values, context) {
      const min = Math.floor(Math.min(values.min, values.max));
      const max = Math.floor(Math.max(values.min, values.max));
      const range = max - min + 1;
      const requested = Math.max(1, Math.min(100, Math.floor(values.count)));
      const count = values.unique === 0 ? Math.min(requested, range) : requested;
      const seed = (context?.refreshKey ?? 0) + min * 17 + max * 31 + count * 43;
      const generated = generateRandomIntegers(min, max, count, values.unique === 0, seed);
      return {
        headline: generated.join(", "),
        subline: `${min}부터 ${max}까지 ${count}개 생성`,
        rows: [
          { label: "생성 숫자", value: generated.join(", "), tone: "strong" },
          { label: "범위", value: `${min} ~ ${max}` },
          { label: "중복", value: values.unique === 0 ? "없음" : "허용" }
        ],
        chart: generated.map((value, index) => ({ name: `${index + 1}`, value: Math.abs(value) }))
      };
    }
  },
  {
    slug: "draw-probability",
    title: "뽑기 확률 계산기",
    description: "1회 성공 확률과 뽑기 횟수를 입력해 최소 1회 성공 확률, 목표 개수 이상 성공 확률, 기대 성공 횟수와 예상 비용을 계산합니다.",
    category: "생활",
    keywords: ["뽑기 확률 계산기", "가챠 확률", "랜덤박스 확률", "추첨 확률", "뽑기 기대값", "이항분포 계산기"],
    badge: "가챠·추첨 확률",
    audience: "게임 뽑기, 랜덤박스, 이벤트 추첨 확률을 확인하는 사용자",
    fields: [
      { name: "successRate", label: "1회 성공 확률", type: "number", unit: "%", min: 0, max: 100, step: 0.01, defaultValue: 1 },
      { name: "draws", label: "뽑기 횟수", type: "number", unit: "회", min: 1, max: 10000, step: 1, defaultValue: 100 },
      { name: "targetCount", label: "목표 성공 개수", type: "number", unit: "개", min: 1, max: 1000, step: 1, defaultValue: 1 },
      { name: "costPerDraw", label: "1회 비용", type: "number", unit: "원", min: 0, max: 10000000, step: 100, defaultValue: 3000 }
    ],
    guideTitle: "뽑기 확률 계산 기준",
    guide: [
      "각 뽑기는 서로 독립이고 매번 성공 확률이 같다고 가정해 이항분포로 계산합니다.",
      "최소 1회 성공 확률은 1 - 실패확률^뽑기횟수로 계산합니다.",
      "목표 성공 개수 이상 확률은 0개부터 목표 개수 미만까지의 확률을 뺀 값입니다.",
      "천장, 확률업, 중복 보상, 픽업 실패 후 보정처럼 게임별 특수 규칙은 반영하지 않습니다."
    ],
    checkpoints: [
      "확률 1%를 100번 시도해도 성공 확률은 100%가 아니라 약 63.4%입니다.",
      "기대 성공 횟수는 평균값이므로 실제 결과를 보장하지 않습니다.",
      "비용을 입력하면 총 예상 지출과 성공 1회당 기대 비용을 함께 확인할 수 있습니다."
    ],
    faqs: [
      { question: "가챠 천장도 반영되나요?", answer: "아니요. 이 계산기는 기본 독립 시행 확률을 계산합니다. 천장, 스택, 픽업 보정은 게임마다 규칙이 달라 별도 계산이 필요합니다." },
      { question: "1%를 100번 뽑으면 왜 100%가 아닌가요?", answer: "매번 실패할 가능성이 남아 있기 때문입니다. 100번 모두 실패할 확률은 0.99의 100제곱이고, 이를 1에서 뺀 값이 최소 1회 성공 확률입니다." },
      { question: "목표 성공 개수는 무엇인가요?", answer: "예를 들어 같은 아이템 3개가 필요하면 목표 성공 개수에 3을 입력하면 됩니다. 입력한 횟수 안에 3개 이상 얻을 확률을 계산합니다." }
    ],
    calculate(values) {
      const successRate = Math.min(Math.max(values.successRate, 0), 100);
      const probability = successRate / 100;
      const draws = Math.max(1, Math.min(10000, Math.floor(values.draws)));
      const targetCount = Math.max(1, Math.min(draws, Math.floor(values.targetCount)));
      const costPerDraw = Math.max(0, values.costPerDraw);
      const totalCost = costPerDraw * draws;
      const atLeastOne = binomialAtLeastProbability(draws, 1, probability);
      const targetOrMore = binomialAtLeastProbability(draws, targetCount, probability);
      const expectedSuccesses = draws * probability;
      const noHit = 1 - atLeastOne;
      const expectedCostPerSuccess = probability > 0 ? costPerDraw / probability : 0;
      const drawsFor50 = probability > 0 && probability < 1 ? Math.ceil(Math.log(0.5) / Math.log(1 - probability)) : probability >= 1 ? 1 : 0;
      const drawsFor90 = probability > 0 && probability < 1 ? Math.ceil(Math.log(0.1) / Math.log(1 - probability)) : probability >= 1 ? 1 : 0;
      const chartPoints = Array.from(new Set([
        1,
        Math.max(1, Math.floor(draws * 0.25)),
        Math.max(1, Math.floor(draws * 0.5)),
        Math.max(1, Math.floor(draws * 0.75)),
        draws
      ])).sort((a, b) => a - b);

      return {
        headline: formatPercent(atLeastOne * 100, 2),
        subline: `${draws.toLocaleString("ko-KR")}회 중 최소 1회 성공 확률 · 목표 ${targetCount.toLocaleString("ko-KR")}개 이상 ${formatPercent(targetOrMore * 100, 2)}`,
        rows: [
          { label: "1회 성공 확률", value: formatPercent(successRate, 2) },
          { label: "뽑기 횟수", value: `${draws.toLocaleString("ko-KR")}회` },
          { label: "최소 1회 성공 확률", value: formatPercent(atLeastOne * 100, 2), tone: "strong" },
          { label: "모두 실패할 확률", value: formatPercent(noHit * 100, 2) },
          { label: `목표 ${targetCount.toLocaleString("ko-KR")}개 이상 확률`, value: formatPercent(targetOrMore * 100, 2), tone: "strong" },
          { label: "기대 성공 횟수", value: `${formatNumber(expectedSuccesses, 2)}개`, tone: "strong" },
          { label: "총 예상 지출", value: formatWon(totalCost) },
          { label: "성공 1회당 기대 비용", value: probability > 0 ? formatWon(expectedCostPerSuccess) : "계산 불가" },
          { label: "50% 도달 예상 횟수", value: drawsFor50 > 0 ? `${drawsFor50.toLocaleString("ko-KR")}회` : "계산 불가" },
          { label: "90% 도달 예상 횟수", value: drawsFor90 > 0 ? `${drawsFor90.toLocaleString("ko-KR")}회` : "계산 불가" }
        ],
        chart: chartPoints.map((count) => ({
          name: `${count}회`,
          value: binomialAtLeastProbability(count, 1, probability) * 100
        }))
      };
    }
  },
  {
    slug: "game-item-sale-tax",
    title: "게임 아이템 판매 세금 계산기",
    description: "게임 아이템 판매 매출, 플랫폼 수수료, 취득·제작 원가와 기존 과세표준을 반영해 추가 세금을 간이 추정합니다.",
    category: "게임",
    keywords: ["게임 아이템 판매 세금", "아이템 판매 세금 계산기", "게임 재화 세금", "아이템 거래 세금", "게임 부업 세금"],
    badge: "아이템 판매 수익",
    audience: "게임 아이템·게임머니·재화를 판매하고 수익과 세금 부담을 비교하려는 사용자",
    fields: [
      {
        name: "incomeType",
        label: "판매 활동 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "일회성·비정기 판매 참고", value: 0 },
          { label: "반복적·영리 목적 판매 참고", value: 1 }
        ],
        help: "소득 구분은 거래 횟수·규모·영리성 등 실제 사실관계로 판단되며 자동 확정되지 않습니다."
      },
      { name: "annualRevenue", label: "연간 아이템 판매금액", type: "number", unit: "원", min: 0, max: 10000000000, step: 10000, defaultValue: 3000000 },
      { name: "platformFees", label: "플랫폼 수수료", type: "number", unit: "원", min: 0, max: 10000000000, step: 10000, defaultValue: 300000 },
      { name: "acquisitionCost", label: "아이템 취득·제작 원가", type: "number", unit: "원", min: 0, max: 10000000000, step: 10000, defaultValue: 800000 },
      { name: "withdrawalFees", label: "출금·결제 수수료", type: "number", unit: "원", min: 0, max: 1000000000, step: 10000, defaultValue: 50000 },
      { name: "otherExpenses", label: "기타 증빙 가능 비용", type: "number", unit: "원", min: 0, max: 10000000000, step: 10000, defaultValue: 0 },
      { name: "existingTaxBase", label: "기존 종합소득 과세표준", type: "number", unit: "원", min: 0, max: 3000000000, step: 100000, defaultValue: 0, help: "아이템 판매 전 이미 발생한 종합소득 과세표준을 입력합니다. 신고 전 단계의 참고값입니다." }
    ],
    guideTitle: "게임 아이템 판매 세금 계산 기준",
    guide: [
      "판매금액에서 플랫폼 수수료, 취득·제작 원가, 출금 수수료와 입력한 비용을 차감해 아이템 판매 순수익을 계산합니다.",
      "순수익을 기존 종합소득 과세표준에 더한 뒤, 합산 전후 세액의 차이를 추가 소득세로 표시합니다. 지방소득세는 추가 소득세의 10%로 별도 표시합니다.",
      "일회성인지 반복적·영리 목적 활동인지에 따라 기타소득 또는 사업소득 등 소득 구분 검토가 필요하며, 이 계산기는 소득 구분을 자동 확정하지 않습니다.",
      "게임 운영사 약관, 거래 플랫폼 수수료·정산서, 아이템 취득 원가와 비용 증빙을 실제 신고 전에 함께 확인하세요."
    ],
    checkpoints: ["판매금액과 실제 입금액 구분", "수수료·취득원가·출금비용 증빙 확인", "반복적·영리 목적 활동 여부 검토", "기존 과세표준과 다른 소득의 합산 여부 확인"],
    faqs: [
      { question: "게임 아이템을 팔면 무조건 세금을 내나요?", answer: "아니요. 거래의 반복성·영리성·규모와 소득의 실질, 비용과 증빙 등 사실관계에 따라 소득 구분과 신고 여부를 판단해야 합니다." },
      { question: "아이템 판매금액 전체에 세율을 곱하나요?", answer: "이 계산기는 판매금액에서 입력한 수수료·원가·비용을 차감한 순수익을 기존 과세표준에 더해 추가 세액을 추정합니다. 비용 인정 여부는 실제 증빙과 세법 판단에 따라 달라질 수 있습니다." },
      { question: "사업자 등록을 해야 하나요?", answer: "반복성·영리성·거래 규모 등 구체적인 사실관계에 따라 달라질 수 있습니다. 계산 결과만으로 의무를 확정하지 말고 국세청 또는 세무 전문가에게 확인하세요." }
    ],
    calculate(values) {
      const annualRevenue = Math.max(values.annualRevenue || 0, 0);
      const platformFees = Math.max(values.platformFees || 0, 0);
      const acquisitionCost = Math.max(values.acquisitionCost || 0, 0);
      const withdrawalFees = Math.max(values.withdrawalFees || 0, 0);
      const otherExpenses = Math.max(values.otherExpenses || 0, 0);
      const existingTaxBase = Math.max(values.existingTaxBase || 0, 0);
      const deductibleCosts = platformFees + acquisitionCost + withdrawalFees + otherExpenses;
      const netProfit = Math.max(annualRevenue - deductibleCosts, 0);
      const taxBefore = comprehensiveIncomeTax(existingTaxBase);
      const taxAfter = comprehensiveIncomeTax(existingTaxBase + netProfit);
      const additionalNationalTax = Math.max(taxAfter - taxBefore, 0);
      const localTax = additionalNationalTax * 0.1;
      const totalTax = additionalNationalTax + localTax;
      const incomeType = Math.round(values.incomeType || 0) === 1 ? "반복적·영리 목적 판매 참고" : "일회성·비정기 판매 참고";
      return {
        headline: formatWon(totalTax),
        subline: `${incomeType} · 추가 소득세 ${formatWon(additionalNationalTax)} + 지방소득세 ${formatWon(localTax)}`,
        rows: [
          { label: "연간 판매금액", value: formatWon(annualRevenue) },
          { label: "차감 비용 합계", value: formatWon(deductibleCosts) },
          { label: "아이템 판매 순수익", value: formatWon(netProfit), tone: "strong" },
          { label: "기존 과세표준", value: formatWon(existingTaxBase) },
          { label: "합산 후 과세표준 참고", value: formatWon(existingTaxBase + netProfit) },
          { label: "추가 소득세 참고", value: formatWon(additionalNationalTax), tone: "strong" },
          { label: "지방소득세 참고", value: formatWon(localTax) },
          { label: "예상 추가 세금 합계", value: formatWon(totalTax), tone: "strong" }
        ],
        chart: [
          { name: "판매금액", value: annualRevenue },
          { name: "차감 비용", value: deductibleCosts },
          { name: "순수익", value: netProfit },
          { name: "추가 세금", value: totalTax }
        ]
      };
    }
  },
  {
    slug: "blox-fruits-calculator",
    title: "블록스 프루츠 계산기",
    description: "블록스 프루츠 거래 가치, W/F/L 판정, 스탯 포인트 배분, 마스터리 목표까지 필요한 예상 플레이 시간을 한 번에 계산합니다.",
    category: "게임",
    keywords: ["블록스 프루츠 계산기", "Blox Fruits calculator", "블록스 프루츠 거래", "블록스 프루츠 WFL", "블록스 프루츠 마스터리"],
    badge: "거래·스탯·마스터리",
    audience: "블록스 프루츠 거래 가치와 성장 계획을 빠르게 비교하려는 Roblox 플레이어",
    fields: [
      { name: "yourTradeValue", label: "내 제안 가치", type: "number", unit: "M", min: 0, max: 10000000, step: 1, defaultValue: 100 },
      { name: "theirTradeValue", label: "상대 제안 가치", type: "number", unit: "M", min: 0, max: 10000000, step: 1, defaultValue: 110 },
      { name: "yourDemand", label: "내 제안 수요", type: "number", unit: "/10", min: 0, max: 10, step: 0.5, defaultValue: 6 },
      { name: "theirDemand", label: "상대 제안 수요", type: "number", unit: "/10", min: 0, max: 10, step: 0.5, defaultValue: 7 },
      { name: "currentLevel", label: "현재 레벨", type: "number", unit: "Lv", min: 1, max: 2550, step: 1, defaultValue: 1500 },
      { name: "targetLevel", label: "목표 레벨", type: "number", unit: "Lv", min: 1, max: 2550, step: 1, defaultValue: 2550 },
      { name: "melee", label: "Melee", type: "number", unit: "pt", min: 0, max: 2550, step: 1, defaultValue: 1500 },
      { name: "defense", label: "Defense", type: "number", unit: "pt", min: 0, max: 2550, step: 1, defaultValue: 1500 },
      { name: "sword", label: "Sword", type: "number", unit: "pt", min: 0, max: 2550, step: 1, defaultValue: 0 },
      { name: "gun", label: "Gun", type: "number", unit: "pt", min: 0, max: 2550, step: 1, defaultValue: 0 },
      { name: "bloxFruit", label: "Blox Fruit", type: "number", unit: "pt", min: 0, max: 2550, step: 1, defaultValue: 1500 },
      { name: "currentMastery", label: "현재 마스터리", type: "number", min: 1, max: 600, step: 1, defaultValue: 100 },
      { name: "targetMastery", label: "목표 마스터리", type: "number", min: 1, max: 600, step: 1, defaultValue: 350 },
      {
        name: "grindMethod",
        label: "파밍 속도",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "느림", value: 0 },
          { label: "보통", value: 1 },
          { label: "빠름", value: 2 },
          { label: "레이드/보스 중심", value: 3 }
        ]
      },
      {
        name: "doubleXp",
        label: "2배 경험치",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "미적용", value: 0 },
          { label: "적용", value: 1 }
        ]
      }
    ],
    guideTitle: "블록스 프루츠 계산 기준",
    guide: [
      "거래 계산은 내 제안과 상대 제안의 커뮤니티 가치 입력값을 비교해 Win, Fair, Loss를 판정합니다.",
      "스탯 계산은 블록스 프루츠에서 자주 쓰는 최대 레벨 2550과 레벨당 3포인트 구조를 기준으로 남은 포인트와 과투입 여부를 확인합니다.",
      "마스터리와 레벨업 시간은 입력한 목표와 파밍 속도를 바탕으로 한 추정치입니다. 실제 서버, 부스트, 파티, 보스 루트에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "거래 가치는 실시간 시세가 아니므로 최신 커뮤니티 가격표와 함께 확인하세요.",
      "Permanent 과 Physical 과일은 가치 차이가 매우 크므로 같은 기준으로 입력해야 합니다.",
      "Fair 판정이라도 수요가 낮은 아이템은 실제 거래 체감이 나쁠 수 있습니다.",
      "스탯은 빌드에 따라 정답이 달라지므로 Fruit main, Sword main, Gun main 여부를 먼저 정하세요."
    ],
    faqs: [
      { question: "W/F/L은 무엇인가요?", answer: "Win, Fair, Loss의 약자로 상대 제안 가치가 내 제안보다 충분히 높으면 Win, 비슷하면 Fair, 낮으면 Loss로 표시합니다." },
      { question: "거래 가치는 자동으로 불러오나요?", answer: "아니요. 현재 계산기는 사용자가 입력한 가치와 수요를 기준으로 계산합니다. 실시간 시세는 커뮤니티 가격표와 함께 확인하는 것이 좋습니다." },
      { question: "마스터리 시간은 정확한가요?", answer: "파밍 루트와 부스트 차이가 커서 참고용 추정치입니다. 2배 경험치와 파밍 속도 선택으로 대략적인 목표 시간을 잡는 용도로 사용하세요." }
    ],
    calculate(values) {
      const yourValue = Math.max(0, values.yourTradeValue);
      const theirValue = Math.max(0, values.theirTradeValue);
      const yourDemand = Math.max(0, Math.min(10, values.yourDemand));
      const theirDemand = Math.max(0, Math.min(10, values.theirDemand));
      const demandAdjustedYour = yourValue * (1 + (yourDemand - 5) * 0.025);
      const demandAdjustedTheir = theirValue * (1 + (theirDemand - 5) * 0.025);
      const base = Math.max(demandAdjustedYour, demandAdjustedTheir, 1);
      const difference = demandAdjustedTheir - demandAdjustedYour;
      const differenceRate = difference / base * 100;
      const verdict = differenceRate >= 10 ? "Win" : differenceRate <= -10 ? "Loss" : "Fair";
      const verdictKo = verdict === "Win" ? "이득 거래" : verdict === "Loss" ? "손해 거래" : "비슷한 거래";
      const currentLevel = Math.max(1, Math.min(2550, Math.floor(values.currentLevel)));
      const targetLevel = Math.max(currentLevel, Math.min(2550, Math.floor(values.targetLevel)));
      const totalStatPoints = currentLevel * 3;
      const targetStatPoints = targetLevel * 3;
      const usedStats = ["melee", "defense", "sword", "gun", "bloxFruit"].reduce((sum, key) => sum + Math.max(0, Math.floor(values[key] ?? 0)), 0);
      const remainingStats = totalStatPoints - usedStats;
      const additionalLevelPoints = Math.max(0, targetStatPoints - totalStatPoints);
      const currentMastery = Math.max(1, Math.min(600, Math.floor(values.currentMastery)));
      const targetMastery = Math.max(currentMastery, Math.min(600, Math.floor(values.targetMastery)));
      const speedMap = [850, 1400, 2200, 3200];
      const grindMethod = Math.max(0, Math.min(speedMap.length - 1, Math.floor(values.grindMethod)));
      const xpPerMinute = speedMap[grindMethod] * (values.doubleXp >= 1 ? 2 : 1);
      const masteryXp = Math.max(0, (targetMastery ** 2 - currentMastery ** 2) * 18);
      const masteryMinutes = xpPerMinute > 0 ? masteryXp / xpPerMinute : 0;
      const levelXp = Math.max(0, (targetLevel ** 2 - currentLevel ** 2) * 22);
      const levelMinutes = xpPerMinute > 0 ? levelXp / xpPerMinute : 0;
      const formatMillion = (value: number) => `${formatNumber(value, 1)}M`;
      const formatHours = (minutes: number) => `${formatNumber(minutes / 60, 1)}시간`;

      return {
        headline: `${verdict} · ${verdictKo}`,
        subline: `가치 차이 ${formatMillion(Math.abs(difference))} · 수요 보정 차이 ${formatPercent(differenceRate, 1)} · 남은 스탯 ${formatNumber(remainingStats)}pt`,
        rows: [
          { label: "거래 판정", value: `${verdict} · ${verdictKo}`, tone: "strong" },
          { label: "내 제안 보정 가치", value: formatMillion(demandAdjustedYour), tone: verdict === "Loss" ? "strong" : undefined },
          { label: "상대 제안 보정 가치", value: formatMillion(demandAdjustedTheir), tone: verdict === "Win" ? "strong" : undefined },
          { label: "가치 차이", value: `${difference >= 0 ? "+" : "-"}${formatMillion(Math.abs(difference))} (${formatPercent(differenceRate, 1)})`, tone: "strong" },
          { label: "현재 스탯 포인트", value: `${formatNumber(totalStatPoints)}pt` },
          { label: "사용한 스탯", value: `${formatNumber(usedStats)}pt` },
          { label: "남은/초과 스탯", value: remainingStats >= 0 ? `${formatNumber(remainingStats)}pt 남음` : `${formatNumber(Math.abs(remainingStats))}pt 초과`, tone: remainingStats < 0 ? "strong" : undefined },
          { label: "목표 레벨 추가 포인트", value: `${formatNumber(additionalLevelPoints)}pt` },
          { label: "마스터리 예상 시간", value: `${formatHours(masteryMinutes)} · XP ${formatNumber(masteryXp)}`, tone: "strong" },
          { label: "레벨업 예상 시간", value: `${formatHours(levelMinutes)} · XP ${formatNumber(levelXp)}` }
        ],
        chart: [
          { name: "내 가치", value: demandAdjustedYour },
          { name: "상대 가치", value: demandAdjustedTheir },
          { name: "스탯 사용률", value: totalStatPoints > 0 ? usedStats / totalStatPoints * Math.max(demandAdjustedYour, demandAdjustedTheir, 100) : 0 }
        ]
      };
    }
  },
  {
    slug: "lineage-classic-hunting-efficiency",
    title: "리니지 클래식 사냥 효율 계산기",
    description: "사냥 전후 경험치, 사냥 시간, 획득 아데나, 잡템 판매액, 물약비와 버프 비용을 입력해 시간당 경험치와 순수익, 목표까지 예상 시간을 계산합니다.",
    category: "게임",
    keywords: ["리니지 클래식 사냥 효율 계산기", "리니지 사냥 효율", "리니지 시간당 경험치", "리니지 시간당 아데나", "ATS 효율"],
    badge: "경험치·아데나 효율",
    audience: "리니지 클래식 사냥터별 경험치와 아데나 효율을 직접 기록해 비교하려는 플레이어",
    fields: [
      {
        name: "huntingMode",
        label: "사냥 방식",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "수동", value: 0 },
          { label: "ATS", value: 1 },
          { label: "파티", value: 2 }
        ]
      },
      {
        name: "characterClass",
        label: "직업",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "군주", value: 0 },
          { label: "기사", value: 1 },
          { label: "요정", value: 2 },
          { label: "마법사", value: 3 },
          { label: "기타", value: 4 }
        ]
      },
      { name: "huntingHours", label: "사냥 시간", type: "number", unit: "시간", min: 0, max: 24, step: 1, defaultValue: 1 },
      { name: "huntingMinutes", label: "사냥 분", type: "number", unit: "분", min: 0, max: 59, step: 1, defaultValue: 0 },
      { name: "killCount", label: "처치 수", type: "number", unit: "마리", min: 0, max: 1000000, step: 1, defaultValue: 300 },
      { name: "beforeExp", label: "사냥 전 경험치", type: "number", unit: "%", min: 0, max: 99.999, step: 0.001, defaultValue: 10 },
      { name: "afterExp", label: "사냥 후 경험치", type: "number", unit: "%", min: 0, max: 99.999, step: 0.001, defaultValue: 13 },
      { name: "levelUps", label: "사냥 중 레벨업 횟수", type: "number", unit: "회", min: 0, max: 20, step: 1, defaultValue: 0 },
      { name: "penaltyExp", label: "사망·패널티 손실 경험치", type: "number", unit: "%", min: 0, max: 100, step: 0.001, defaultValue: 0 },
      { name: "adena", label: "획득 아데나", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 120000 },
      { name: "junkSale", label: "잡템 판매액", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 30000 },
      { name: "rareDropValue", label: "득템 환산액", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 0 },
      { name: "potionCost", label: "물약비", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 45000 },
      { name: "buffCost", label: "버프·음식·촐기 비용", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 10000 },
      { name: "scrollCost", label: "주문서·귀환 비용", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 5000 },
      { name: "ammoCost", label: "화살·정령옥 비용", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 0 },
      { name: "repairCost", label: "수리비", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 0 },
      { name: "otherCost", label: "기타 비용", type: "number", unit: "아데나", min: 0, max: 10000000000, step: 100, defaultValue: 0 },
      { name: "targetRemainingExp", label: "목표까지 남은 경험치", type: "number", unit: "%", min: 0, max: 10000, step: 0.001, defaultValue: 50 },
      { name: "dailyHours", label: "하루 사냥 시간", type: "number", unit: "시간", min: 0, max: 24, step: 0.5, defaultValue: 3 }
    ],
    guideTitle: "리니지 클래식 사냥 효율 계산 기준",
    guide: [
      "참고 페이지처럼 사냥 전후 경험치와 레벨업 횟수를 합산해 순진척 경험치를 계산하고, 사망·패널티 손실 경험치를 더해 실제 사냥 획득 경험치도 함께 보여줍니다.",
      "아데나 수익은 획득 아데나, 잡템 판매액, 득템 환산액을 더하고 물약비, 버프비, 주문서, 화살·정령옥, 수리비, 기타 비용을 차감해 순수익을 계산합니다.",
      "ATS 사냥은 참고 페이지 기준에 맞춰 입력한 시간당 효율을 3시간 기준으로 환산해 보여줍니다."
    ],
    checkpoints: [
      "경험치가 98%에서 3%가 된 경우 사냥 전 98, 사냥 후 3, 레벨업 횟수 1로 입력하세요.",
      "목표 레벨까지 걸리는 시간은 사망 패널티를 제외한 순진척 경험치 기준으로 보는 편이 안정적입니다.",
      "득템 환산액은 주문서, 보석, 장비처럼 판매 가능한 아이템을 아데나로 환산해 입력하세요.",
      "사냥터 혼잡도, 물약 소모량, 장비 상태에 따라 같은 사냥터도 효율이 크게 달라질 수 있습니다."
    ],
    faqs: [
      { question: "사망해서 경험치를 잃은 경우 어떻게 입력하나요?", answer: "최종 경험치 변화는 사냥 전후 경험치로 입력하고, 잃은 경험치는 사망·패널티 손실 경험치에 따로 입력하면 순진척과 실제 획득 경험치를 나눠 볼 수 있습니다." },
      { question: "ATS 3시간 환산은 무엇인가요?", answer: "입력한 사냥 기록의 시간당 효율을 기준으로 3시간 동안 같은 효율이 유지된다고 가정한 경험치와 순수익입니다." },
      { question: "처치 수는 꼭 입력해야 하나요?", answer: "필수는 아니지만 입력하면 1마리당 경험치와 아데나를 계산해 사냥터 밀도나 몬스터 효율을 비교하기 좋습니다." }
    ],
    calculate(values) {
      const modes = ["수동", "ATS", "파티"];
      const classes = ["군주", "기사", "요정", "마법사", "기타"];
      const mode = modes[Math.max(0, Math.min(modes.length - 1, Math.floor(values.huntingMode)))] ?? modes[0];
      const characterClass = classes[Math.max(0, Math.min(classes.length - 1, Math.floor(values.characterClass)))] ?? classes[1];
      const minutes = Math.max(1, Math.floor(values.huntingHours) * 60 + Math.max(0, Math.floor(values.huntingMinutes)));
      const hours = minutes / 60;
      const beforeExp = Math.max(0, Math.min(99.999, values.beforeExp));
      const afterExp = Math.max(0, Math.min(99.999, values.afterExp));
      const levelUps = Math.max(0, Math.floor(values.levelUps));
      const penaltyExp = Math.max(0, values.penaltyExp);
      const netExp = Math.max(0, afterExp - beforeExp + levelUps * 100);
      const grossExp = netExp + penaltyExp;
      const expPerHour = netExp / hours;
      const grossExpPerHour = grossExp / hours;
      const revenue = Math.max(0, values.adena) + Math.max(0, values.junkSale) + Math.max(0, values.rareDropValue);
      const costs = Math.max(0, values.potionCost) + Math.max(0, values.buffCost) + Math.max(0, values.scrollCost) + Math.max(0, values.ammoCost) + Math.max(0, values.repairCost) + Math.max(0, values.otherCost);
      const netProfit = revenue - costs;
      const revenuePerHour = revenue / hours;
      const netProfitPerHour = netProfit / hours;
      const costRate = revenue > 0 ? costs / revenue * 100 : 0;
      const killCount = Math.max(0, Math.floor(values.killCount));
      const expPerKill = killCount > 0 ? grossExp / killCount : 0;
      const adenaPerKill = killCount > 0 ? netProfit / killCount : 0;
      const targetRemainingExp = Math.max(0, values.targetRemainingExp);
      const hoursToTarget = expPerHour > 0 ? targetRemainingExp / expPerHour : 0;
      const dailyHours = Math.max(0, values.dailyHours);
      const daysToTarget = dailyHours > 0 && hoursToTarget > 0 ? hoursToTarget / dailyHours : 0;
      const atsHours = 3;
      const atsExp = expPerHour * atsHours;
      const atsProfit = netProfitPerHour * atsHours;
      const profitTone = netProfitPerHour >= 0 ? "strong" : "muted";

      return {
        headline: `${formatPercent(expPerHour, 3)}/시간`,
        subline: `${mode} · ${characterClass} · 시간당 순수익 ${formatWon(Math.round(netProfitPerHour))} · ATS 3시간 ${formatPercent(atsExp, 3)}`,
        rows: [
          { label: "사냥 방식", value: `${mode} · ${characterClass}`, tone: "strong" },
          { label: "순진척 경험치", value: formatPercent(netExp, 3), tone: "strong" },
          { label: "사냥 획득 경험치", value: formatPercent(grossExp, 3) },
          { label: "시간당 순진척 경험치", value: formatPercent(expPerHour, 3), tone: "strong" },
          { label: "시간당 획득 경험치", value: formatPercent(grossExpPerHour, 3) },
          { label: "총 수익", value: formatWon(Math.round(revenue)) },
          { label: "총 비용", value: `${formatWon(Math.round(costs))} · 비용률 ${formatPercent(costRate, 1)}` },
          { label: "순수익", value: formatWon(Math.round(netProfit)), tone: profitTone },
          { label: "시간당 순수익", value: formatWon(Math.round(netProfitPerHour)), tone: profitTone },
          { label: "시간당 매출", value: formatWon(Math.round(revenuePerHour)) },
          { label: "1마리당 경험치", value: killCount > 0 ? formatPercent(expPerKill, 4) : "처치 수 미입력" },
          { label: "1마리당 순수익", value: killCount > 0 ? formatWon(Math.round(adenaPerKill)) : "처치 수 미입력" },
          { label: "목표까지 예상 시간", value: hoursToTarget > 0 ? `${formatNumber(hoursToTarget, 1)}시간 · 약 ${formatNumber(daysToTarget, 1)}일` : "계산 불가", tone: "strong" },
          { label: "ATS 3시간 환산", value: `${formatPercent(atsExp, 3)} · ${formatWon(Math.round(atsProfit))}`, tone: mode === "ATS" ? "strong" : undefined }
        ],
        chart: [
          { name: "시간당 경험치", value: expPerHour },
          { name: "시간당 순수익/10k", value: netProfitPerHour / 10000 },
          { name: "ATS3h 경험치", value: atsExp },
          { name: "비용률", value: costRate }
        ]
      };
    }
  },
  {
    slug: "lineage-classic-lucky-character",
    title: "리니지 클래식 축캐 계산기",
    description: "직업·레벨·현재 CON/WIS와 순수 HP/MP를 입력해 NC 공개 HP·MP 확률표와 스탯 보너스 공식 기준의 이론 분포상 등급을 확인합니다.",
    category: "게임",
    keywords: ["리니지 클래식 축캐 계산기", "리니지 축캐", "리니지 HP 성장", "리니지 MP 성장", "리니지 클래식 스탯"],
    badge: "HP·MP 성장 등급",
    audience: "리니지 클래식 캐릭터의 HP/MP 성장 운을 같은 직업과 스탯 조건에서 확인하려는 플레이어",
    fields: [
      {
        name: "characterClass",
        label: "직업",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "군주", value: 0 },
          { label: "기사", value: 1 },
          { label: "요정", value: 2 },
          { label: "마법사", value: 3 }
        ]
      },
      { name: "level", label: "현재 레벨", type: "number", unit: "Lv", min: 1, max: 99, step: 1, defaultValue: 52 },
      { name: "con", label: "CON (체력)", type: "number", min: 8, max: 25, step: 1, defaultValue: 18, help: "장비·버프를 제외한 캐릭터 기본 CON 기준으로 입력하세요." },
      { name: "wis", label: "WIS (지혜)", type: "number", min: 8, max: 25, step: 1, defaultValue: 12, help: "장비·버프를 제외한 캐릭터 기본 WIS 기준으로 입력하세요." },
      { name: "currentHp", label: "현재 HP", type: "number", unit: "HP", min: 0, max: 5000, step: 1, defaultValue: 520, help: "장비·버프·마법 효과를 제외한 캐릭터 HP를 입력하세요." },
      { name: "currentMp", label: "현재 MP", type: "number", unit: "MP", min: 0, max: 5000, step: 1, defaultValue: 120, help: "장비·버프·마법 효과를 제외한 캐릭터 MP를 입력하세요." }
    ],
    guideTitle: "리니지 클래식 축캐 판정 기준",
    guide: [
      "직업, 레벨, 현재 CON/WIS, 장비를 제외한 HP/MP를 입력해 NC가 공개한 회상의 촛불 성장 확률 분포 안에서 현재 수치가 어느 위치인지 계산합니다.",
      "직업별 HP·MP 증가 확률과 현재 스탯 보너스를 적용하고, 누적 확률 분포의 중간 순위(mid-rank)를 S/A/B/C/F 등급으로 표시합니다.",
      "종합 등급은 HP와 MP의 mid-rank를 단순 평균한 참고값입니다. HP·MP 결과가 독립적이라는 뜻이나 공식 서버 랭킹은 아닙니다.",
      "장비, 버프, 마법, 음식, 혈맹 효과가 포함된 HP/MP를 입력하면 실제 성장보다 높게 판정될 수 있으므로 순수 수치 입력이 중요합니다.",
      "HP 보너스는 CON 15 이하 0, 16~18은 레벨×(CON−15), 19 이상은 레벨×(CON−13)×3/5를 적용해 소수점을 버립니다. MP 보너스는 WIS 10 이상에서 (WIS−7)×(레벨−1)×직업 계수÷1000을 버림 처리합니다.",
      "표시 퍼센트는 공개 확률표를 합성한 이론 분포상 위치이며 전체 캐릭터 이용자 중 순위나 실제 플레이어 백분위가 아닙니다.",
      "공식 확률표·스탯 산정 방식과 실제 서버 설정이 바뀔 수 있으므로 결과는 참고값으로 활용하고 NC 공지를 함께 확인하세요."
    ],
    checkpoints: [
      "등급 구간은 공식 확률표를 합성한 이론 분포의 mid-rank를 기준으로 S 95% 이상, A 85~95%, B 65~85%, C 35~65%, F 35% 미만으로 나눕니다.",
      "표시한 위치는 이론 분포 안의 mid-rank이며 플레이어 전체의 통계적 백분위나 서버 랭킹이 아닙니다.",
      "서버 설정, 패치, 스탯 재분배 방식, 표기 방식에 따라 실제 게임 내 성장값과 차이가 있을 수 있습니다.",
      "기사처럼 HP가 중요한 직업은 HP 등급을, 마법사처럼 MP 의존도가 높은 직업은 MP 등급을 더 비중 있게 보세요.",
      "HP와 MP 중 하나만 알고 싶어도 둘 다 기본값이 들어가므로, 입력값을 현재 캐릭터 수치로 바꾼 뒤 비교하세요."
    ],
    faqs: [
      { question: "축캐는 무슨 뜻인가요?", answer: "레벨업 시 HP나 MP가 확률적으로 높게 성장한 캐릭터를 가리키는 커뮤니티 표현입니다. 이 계산기는 NC 공개 확률표와 현재 CON/WIS 보너스 공식을 적용해 이론 분포상 위치를 보여줍니다." },
      { question: "결과의 퍼센트가 전체 이용자 중 순위인가요?", answer: "아닙니다. NC 확률표로 계산한 이론 분포의 중간 순위(mid-rank)입니다. 실제 이용자 데이터나 서버 전체 캐릭터 순위를 뜻하지 않습니다." },
      { question: "장비 포함 HP/MP를 넣어도 되나요?", answer: "추천하지 않습니다. 장비, 버프, 음식, 마법 효과가 포함되면 축캐 등급이 과대평가될 수 있어 기본 상태의 순수 HP/MP를 입력하는 편이 좋습니다." },
      { question: "결과가 실제 게임과 다를 수 있나요?", answer: "네. 공개 확률표와 안내된 스탯 보너스식을 계산에 적용했지만, 게임 패치·서버 설정·입력한 장비나 버프 수치에 따라 실제 결과와 다를 수 있습니다." }
    ],
    calculate(values) {
      const classes = [
        { name: "군주", baseHp: 14, baseMp: 2, hpOutcomes: [5, 6, 7, 8, 9, 10], hpWeights: [1, 5, 10, 10, 5, 1], mpOutcomes: [1, 2, 3], mpWeights: [1, 1, 1], mpBonusRate: 250, focus: "HP와 MP 균형" },
        { name: "기사", baseHp: 16, baseMp: 1, hpOutcomes: [6, 7, 8, 9, 10, 11, 12], hpWeights: [1, 6, 15, 20, 15, 6, 1], mpOutcomes: [0, 1, 2], mpWeights: [1, 1, 1], mpBonusRate: 185, focus: "HP 성장" },
        { name: "요정", baseHp: 15, baseMp: 4, hpOutcomes: [5, 6, 7, 8, 9, 10], hpWeights: [1, 5, 10, 10, 5, 1], mpOutcomes: [1, 2, 3, 4], mpWeights: [1, 1, 1, 1], mpBonusRate: 400, focus: "HP와 MP 밸런스" },
        { name: "마법사", baseHp: 12, baseMp: 6, hpOutcomes: [3, 4, 5, 6], hpWeights: [1, 3, 3, 1], mpOutcomes: [2, 3, 4, 5, 6], mpWeights: [1, 1, 1, 1, 1], mpBonusRate: 500, focus: "MP 성장" }
      ];
      const characterClass = classes[Math.max(0, Math.min(classes.length - 1, Math.floor(values.characterClass)))] ?? classes[1];
      const level = Math.max(1, Math.min(99, Math.floor(values.level)));
      const con = Math.max(8, Math.min(25, Math.floor(values.con)));
      const wis = Math.max(8, Math.min(25, Math.floor(values.wis)));
      const currentHp = Math.max(0, Math.floor(values.currentHp));
      const currentMp = Math.max(0, Math.floor(values.currentMp));
      const growthLevels = Math.max(level - 1, 0);
      const hpBonus = con <= 15 ? 0 : con <= 18 ? Math.floor(level * (con - 15)) : Math.floor(level * (con - 13) * 3 / 5);
      const mpBonus = wis < 10 ? 0 : Math.floor((wis - 7) * growthLevels * characterClass.mpBonusRate / 1000);
      const makeDistribution = (outcomes: number[], weights: number[]) => {
        const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
        const oneLevel = outcomes.map((value, index) => ({ value, probability: weights[index] / totalWeight }));
        let distribution = new Map<number, number>([[0, 1]]);
        for (let levelIndex = 0; levelIndex < growthLevels; levelIndex += 1) {
          const next = new Map<number, number>();
          for (const [sum, probability] of distribution) {
            for (const outcome of oneLevel) {
              const total = sum + outcome.value;
              next.set(total, (next.get(total) ?? 0) + probability * outcome.probability);
            }
          }
          distribution = next;
        }
        return distribution;
      };
      const getModelPercentile = (observed: number, base: number, bonus: number, distribution: Map<number, number>) => {
        const growthTotal = observed - base - bonus;
        let below = 0;
        let equal = 0;
        for (const [value, probability] of distribution) {
          if (value < growthTotal) below += probability;
          else if (value === growthTotal) equal += probability;
        }
        return Math.max(0, Math.min(1, below + equal / 2));
      };
      const getCutoff = (base: number, bonus: number, distribution: Map<number, number>, percentile: number) => {
        const sorted = [...distribution.entries()].sort(([a], [b]) => a - b);
        let below = 0;
        for (const [value, probability] of sorted) {
          if (below + probability / 2 >= percentile) return base + bonus + value;
          below += probability;
        }
        return base + bonus + (sorted.at(-1)?.[0] ?? 0);
      };
      const gradeFromPercentile = (percentile: number) => {
        if (percentile >= 0.95) return "S급";
        if (percentile >= 0.85) return "A급";
        if (percentile >= 0.65) return "B급";
        if (percentile >= 0.35) return "C급";
        return "F급";
      };
      const hpDistribution = makeDistribution(characterClass.hpOutcomes, characterClass.hpWeights);
      const mpDistribution = makeDistribution(characterClass.mpOutcomes, characterClass.mpWeights);
      const hpMin = characterClass.baseHp + Math.min(...characterClass.hpOutcomes) * growthLevels + hpBonus;
      const hpMax = characterClass.baseHp + Math.max(...characterClass.hpOutcomes) * growthLevels + hpBonus;
      const mpMin = characterClass.baseMp + Math.min(...characterClass.mpOutcomes) * growthLevels + mpBonus;
      const mpMax = characterClass.baseMp + Math.max(...characterClass.mpOutcomes) * growthLevels + mpBonus;
      const hpPercentile = getModelPercentile(currentHp, characterClass.baseHp, hpBonus, hpDistribution);
      const mpPercentile = getModelPercentile(currentMp, characterClass.baseMp, mpBonus, mpDistribution);
      const hpGrade = gradeFromPercentile(hpPercentile);
      const mpGrade = gradeFromPercentile(mpPercentile);
      const totalPercentile = (hpPercentile + mpPercentile) / 2;
      const totalGrade = gradeFromPercentile(totalPercentile);
      return {
        headline: `${characterClass.name} ${totalGrade}`,
        subline: `${level}레벨 · HP ${hpGrade}(모형상 ${formatPercent(hpPercentile * 100, 1)}) · MP ${mpGrade}(모형상 ${formatPercent(mpPercentile * 100, 1)})`,
        rows: [
          { label: "종합 참고 등급", value: `${totalGrade} · HP/MP mid-rank 단순 평균`, tone: "strong" },
          { label: "직업", value: `${characterClass.name} · ${characterClass.focus}`, tone: "strong" },
          { label: "HP 공식 확률 모형 위치", value: `${hpGrade} · ${formatPercent(hpPercentile * 100, 1)}`, tone: "strong" },
          { label: "MP 공식 확률 모형 위치", value: `${mpGrade} · ${formatPercent(mpPercentile * 100, 1)}`, tone: "strong" },
          { label: "HP 기대 범위", value: `${formatNumber(hpMin)} ~ ${formatNumber(hpMax)} HP` },
          { label: "MP 기대 범위", value: `${formatNumber(mpMin)} ~ ${formatNumber(mpMax)} MP` },
          { label: "HP 등급 컷", value: `S ${formatNumber(getCutoff(characterClass.baseHp, hpBonus, hpDistribution, 0.95))} · A ${formatNumber(getCutoff(characterClass.baseHp, hpBonus, hpDistribution, 0.85))} · B ${formatNumber(getCutoff(characterClass.baseHp, hpBonus, hpDistribution, 0.65))} · C ${formatNumber(getCutoff(characterClass.baseHp, hpBonus, hpDistribution, 0.35))}` },
          { label: "MP 등급 컷", value: `S ${formatNumber(getCutoff(characterClass.baseMp, mpBonus, mpDistribution, 0.95))} · A ${formatNumber(getCutoff(characterClass.baseMp, mpBonus, mpDistribution, 0.85))} · B ${formatNumber(getCutoff(characterClass.baseMp, mpBonus, mpDistribution, 0.65))} · C ${formatNumber(getCutoff(characterClass.baseMp, mpBonus, mpDistribution, 0.35))}` },
          { label: "입력 스탯", value: `CON ${con} · WIS ${wis}` },
          { label: "주의", value: "NC 공개 확률표의 이론 분포에서 계산한 mid-rank 위치이며 실제 이용자 순위가 아닙니다. 장비·버프는 제외하세요." }
        ],
        chart: [
          { name: "HP 모형상 위치", value: hpPercentile * 100 },
          { name: "MP 모형상 위치", value: mpPercentile * 100 },
          { name: "HP·MP 평균 참고 점수", value: totalPercentile * 100 }
        ]
      };
    }
  },
  {
    slug: "lol-skill-haste",
    title: "리그 오브 레전드 스킬 가속 계산기",
    description: "스킬 가속을 입력해 최종 쿨타임, 기존 쿨타임 감소율 환산, 분당 사용 가능 횟수, 목표 쿨타임에 필요한 스킬 가속을 계산합니다.",
    category: "게임",
    keywords: ["리그 오브 레전드 스킬 가속 계산기", "롤 스킬 가속", "롤 쿨타임 계산기", "스킬 가속 쿨감", "궁극기 가속 계산"],
    badge: "쿨타임·쿨감 환산",
    audience: "아이템 빌드 변경 전후 실제 스킬 쿨타임과 목표 쿨타임에 필요한 스킬 가속을 확인하려는 LoL 플레이어",
    fields: [
      {
        name: "skillSlot",
        label: "스킬 선택",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "Q", value: 0 },
          { label: "W", value: 1 },
          { label: "E", value: 2 },
          { label: "R 궁극기", value: 3 }
        ]
      },
      { name: "baseCooldown", label: "기본 쿨타임", type: "number", unit: "초", min: 0.1, max: 600, step: 0.1, defaultValue: 10 },
      { name: "skillHaste", label: "스킬 가속", type: "number", min: 0, max: 1000, step: 1, defaultValue: 35 },
      { name: "ultimateHaste", label: "궁극기 가속", type: "number", min: 0, max: 1000, step: 1, defaultValue: 0, help: "R 궁극기를 선택했을 때만 총 스킬 가속에 더해 계산합니다." },
      { name: "flatCooldownReduction", label: "고정 쿨타임 감소", type: "number", unit: "초", min: 0, max: 600, step: 0.1, defaultValue: 0 },
      { name: "targetCooldown", label: "목표 쿨타임", type: "number", unit: "초", min: 0.1, max: 600, step: 0.1, defaultValue: 6 },
      { name: "oldCdr", label: "기존 쿨감률 변환", type: "number", unit: "%", min: 0, max: 95, step: 0.1, defaultValue: 40 },
      { name: "fightDuration", label: "교전 시간", type: "number", unit: "초", min: 1, max: 3600, step: 1, defaultValue: 60 }
    ],
    guideTitle: "스킬 가속 계산 공식",
    guide: [
      "참고 페이지의 공식처럼 최종 쿨타임은 기본 쿨타임 × 100 ÷ (100 + 총 스킬 가속)으로 계산합니다.",
      "R 궁극기를 선택하면 일반 스킬 가속에 궁극기 가속을 더해 같은 공식으로 계산합니다. Q/W/E 선택 시 궁극기 가속은 따로 반영하지 않습니다.",
      "고정 쿨타임 감소는 스킬 가속 적용 후 초 단위로 차감합니다. 스킬 설명의 특수 환급, 적중 시 감소, 모드별 보정은 별도 확인이 필요합니다."
    ],
    checkpoints: [
      "스킬 가속 100은 쿨타임 100% 감소가 아니라 기존 쿨감률 기준 약 50%입니다.",
      "스킬 가속은 스킬을 얼마나 더 자주 사용할 수 있는지에 가까운 수치라 높아질수록 체감 효율이 완만해집니다.",
      "챔피언별 조건부 쿨타임 감소, 궁극기 환급, 아이템 효과는 게임 내 툴팁과 패치 내용을 함께 확인하세요.",
      "목표 쿨타임 역산은 고정 쿨타임 감소를 먼저 고려한 뒤 필요한 총 스킬 가속을 계산합니다."
    ],
    faqs: [
      { question: "스킬 가속 100이면 쿨타임이 0초가 되나요?", answer: "아니요. 스킬 가속 100은 최종 쿨타임을 절반으로 줄이는 값이라 기존 쿨감률로는 약 50%입니다." },
      { question: "궁극기 가속은 언제 반영되나요?", answer: "R 궁극기를 선택했을 때만 일반 스킬 가속과 궁극기 가속을 더해 계산합니다." },
      { question: "기존 쿨감률을 스킬 가속으로 바꾸는 공식은 무엇인가요?", answer: "스킬 가속 = 쿨감률 ÷ (100 - 쿨감률) × 100입니다. 예전 쿨감 40%는 약 66.7 스킬 가속입니다." }
    ],
    calculate(values) {
      const slots = ["Q", "W", "E", "R 궁극기"];
      const slotIndex = Math.max(0, Math.min(slots.length - 1, Math.floor(values.skillSlot)));
      const slot = slots[slotIndex] ?? slots[0];
      const baseCooldown = Math.max(0.1, values.baseCooldown);
      const skillHaste = Math.max(0, values.skillHaste);
      const ultimateHaste = slotIndex === 3 ? Math.max(0, values.ultimateHaste) : 0;
      const totalHaste = skillHaste + ultimateHaste;
      const hasteCooldown = baseCooldown * 100 / (100 + totalHaste);
      const flatReduction = Math.max(0, values.flatCooldownReduction);
      const finalCooldown = Math.max(0.1, hasteCooldown - flatReduction);
      const cdrEquivalent = (1 - finalCooldown / baseCooldown) * 100;
      const usesPerMinute = 60 / finalCooldown;
      const fightDuration = Math.max(1, values.fightDuration);
      const castsInFight = Math.floor(fightDuration / finalCooldown) + 1;
      const targetCooldown = Math.max(0.1, values.targetCooldown);
      const targetAfterFlat = Math.max(0.1, targetCooldown + flatReduction);
      const requiredTotalHaste = Math.max(0, baseCooldown * 100 / targetAfterFlat - 100);
      const additionalHaste = Math.max(0, requiredTotalHaste - totalHaste);
      const oldCdr = Math.max(0, Math.min(95, values.oldCdr));
      const convertedHaste = oldCdr >= 100 ? Number.POSITIVE_INFINITY : oldCdr / (100 - oldCdr) * 100;
      const cooldownAtOldCdr = baseCooldown * (1 - oldCdr / 100);
      const fasterCasts = totalHaste / 100 + 1;

      return {
        headline: `${formatNumber(finalCooldown, 2)}초`,
        subline: `${slot} · 총 스킬 가속 ${formatNumber(totalHaste, 0)} · 기존 쿨감률 환산 ${formatPercent(cdrEquivalent, 1)} · 분당 ${formatNumber(usesPerMinute, 1)}회`,
        rows: [
          { label: "스킬", value: slot, tone: "strong" },
          { label: "총 스킬 가속", value: `${formatNumber(totalHaste, 0)} (${formatNumber(fasterCasts, 2)}배 자주 사용)`, tone: "strong" },
          { label: "최종 쿨타임", value: `${formatNumber(finalCooldown, 2)}초`, tone: "strong" },
          { label: "스킬 가속 적용 후", value: `${formatNumber(hasteCooldown, 2)}초` },
          { label: "기존 쿨감률 환산", value: formatPercent(cdrEquivalent, 1), tone: "strong" },
          { label: "분당 사용 가능 횟수", value: `${formatNumber(usesPerMinute, 1)}회` },
          { label: `${formatNumber(fightDuration, 0)}초 교전 예상`, value: `${formatNumber(castsInFight, 0)}회 시전 가능` },
          { label: "목표 쿨타임", value: `${formatNumber(targetCooldown, 2)}초` },
          { label: "목표 필요 총 스킬 가속", value: `${formatNumber(requiredTotalHaste, 1)}`, tone: "strong" },
          { label: "추가 필요 스킬 가속", value: `${formatNumber(additionalHaste, 1)}`, tone: additionalHaste > 0 ? "strong" : undefined },
          { label: `기존 쿨감 ${formatPercent(oldCdr, 1)} 변환`, value: `스킬 가속 ${formatNumber(convertedHaste, 1)} · 쿨타임 ${formatNumber(cooldownAtOldCdr, 2)}초` },
          { label: "주의", value: "챔피언 특수 환급, 적중 시 감소, 모드별 밸런스는 게임 내 툴팁을 확인하세요." }
        ],
        chart: [
          { name: "최종쿨×10", value: finalCooldown * 10 },
          { name: "쿨감률", value: cdrEquivalent },
          { name: "분당횟수×10", value: usesPerMinute * 10 },
          { name: "필요가속", value: requiredTotalHaste }
        ]
      };
    }
  },
  {
    slug: "clash-of-clans-calculator",
    title: "클래시 오브 클랜즈 계산기",
    description: "클래시 오브 클랜 업그레이드에 필요한 골드, 엘릭서, 다크 엘릭서 부족분과 파밍 기간, 장인 시간, 보석 단축 참고값을 계산합니다.",
    category: "게임",
    keywords: ["클래시 오브 클랜즈 계산기", "클래시 오브 클랜 계산기", "COC 업그레이드 계산기", "COC 보석 계산기", "COC 자원 계산기"],
    badge: "업그레이드 자원·시간",
    audience: "클래시 오브 클랜 업그레이드 전 필요한 자원과 장인 시간을 미리 계산하려는 플레이어",
    fields: [
      {
        name: "upgradeType",
        label: "업그레이드 종류",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "건물", value: 0 },
          { label: "연구소", value: 1 },
          { label: "영웅", value: 2 },
          { label: "벽", value: 3 },
          { label: "장비", value: 4 }
        ]
      },
      { name: "townHall", label: "마을회관 레벨", type: "number", unit: "TH", min: 1, max: 18, step: 1, defaultValue: 13 },
      { name: "goldCost", label: "필요 골드", type: "number", unit: "골드", min: 0, max: 1000000000, step: 1000, defaultValue: 12000000 },
      { name: "elixirCost", label: "필요 엘릭서", type: "number", unit: "엘릭서", min: 0, max: 1000000000, step: 1000, defaultValue: 0 },
      { name: "darkCost", label: "필요 다크 엘릭서", type: "number", unit: "다크", min: 0, max: 10000000, step: 100, defaultValue: 0 },
      { name: "currentGold", label: "현재 골드", type: "number", unit: "골드", min: 0, max: 1000000000, step: 1000, defaultValue: 5000000 },
      { name: "currentElixir", label: "현재 엘릭서", type: "number", unit: "엘릭서", min: 0, max: 1000000000, step: 1000, defaultValue: 0 },
      { name: "currentDark", label: "현재 다크 엘릭서", type: "number", unit: "다크", min: 0, max: 10000000, step: 100, defaultValue: 0 },
      { name: "goldPerDay", label: "하루 골드 수급", type: "number", unit: "골드/일", min: 0, max: 1000000000, step: 1000, defaultValue: 3000000 },
      { name: "elixirPerDay", label: "하루 엘릭서 수급", type: "number", unit: "엘릭서/일", min: 0, max: 1000000000, step: 1000, defaultValue: 3000000 },
      { name: "darkPerDay", label: "하루 다크 수급", type: "number", unit: "다크/일", min: 0, max: 10000000, step: 100, defaultValue: 30000 },
      { name: "upgradeDays", label: "업그레이드 시간", type: "number", unit: "일", min: 0, max: 365, step: 1, defaultValue: 7 },
      { name: "upgradeHours", label: "추가 시간", type: "number", unit: "시간", min: 0, max: 23, step: 1, defaultValue: 0 },
      { name: "availableBuilders", label: "사용 가능 장인", type: "number", unit: "명", min: 1, max: 6, step: 1, defaultValue: 5 },
      { name: "builderPotionCount", label: "장인 포션", type: "number", unit: "개", min: 0, max: 100, step: 1, defaultValue: 0 },
      { name: "goldPassDiscount", label: "골드 패스 할인", type: "number", unit: "%", min: 0, max: 20, step: 1, defaultValue: 0 },
      { name: "wallCount", label: "벽 개수", type: "number", unit: "개", min: 0, max: 500, step: 1, defaultValue: 0 }
    ],
    guideTitle: "클래시 오브 클랜즈 업그레이드 계산 기준",
    guide: [
      "업그레이드 비용과 시간을 직접 입력해 현재 보유 자원 대비 부족분, 하루 수급 기준 파밍 기간, 장인 완료 예상 시간을 계산합니다.",
      "골드 패스 할인은 자원 비용과 업그레이드 시간에 같은 할인율로 반영합니다. 실제 게임 내 이벤트나 시즌 혜택이 다르면 게임 화면의 값을 우선하세요.",
      "장인 포션은 참고용으로 1개당 장인 1명 기준 약 9시간의 대기 시간 절감으로 계산합니다. 여러 장인을 동시에 돌리는 전체 계정 효율도 따로 표시합니다."
    ],
    checkpoints: [
      "클래시 오브 클랜은 밸런스 패치로 비용과 시간이 자주 바뀌므로 게임 내 표시값을 입력하는 방식이 가장 안전합니다.",
      "벽 업그레이드는 여러 개를 한 번에 계산할 수 있도록 벽 개수를 입력하면 비용을 곱해 계산합니다.",
      "장인 포션, 책, 해머, 룬 같은 마법 아이템은 실제 적용 조건이 다르므로 결과를 계획용 참고값으로 보세요.",
      "연구소, 영웅, 장비는 서로 다른 자원과 대기열을 쓰므로 업그레이드 종류를 구분해 메모하는 것이 좋습니다."
    ],
    faqs: [
      { question: "공식 API로 내 마을 정보를 불러오나요?", answer: "아니요. 현재 계산기는 게임 화면에 표시된 비용과 시간을 직접 입력해 계산하는 방식입니다." },
      { question: "장인 포션 계산은 정확한가요?", answer: "장인 포션의 실제 효과는 계정 상황에 따라 달라집니다. 이 계산기는 1개당 약 9시간 절감 기준의 참고값으로 보여줍니다." },
      { question: "벽 업그레이드는 어떻게 계산하나요?", answer: "벽 개수를 입력하면 골드/엘릭서 비용에 벽 개수를 곱해 총 필요 자원과 부족분을 계산합니다." }
    ],
    calculate(values) {
      const types = ["건물", "연구소", "영웅", "벽", "장비"];
      const upgradeType = types[Math.max(0, Math.min(types.length - 1, Math.floor(values.upgradeType)))] ?? types[0];
      const wallCount = Math.max(0, Math.floor(values.wallCount));
      const multiplier = upgradeType === "벽" && wallCount > 0 ? wallCount : 1;
      const discountRate = Math.max(0, Math.min(20, values.goldPassDiscount));
      const discountFactor = 1 - discountRate / 100;
      const goldCost = Math.max(0, values.goldCost) * multiplier * discountFactor;
      const elixirCost = Math.max(0, values.elixirCost) * multiplier * discountFactor;
      const darkCost = Math.max(0, values.darkCost) * multiplier * discountFactor;
      const goldShortage = Math.max(0, goldCost - Math.max(0, values.currentGold));
      const elixirShortage = Math.max(0, elixirCost - Math.max(0, values.currentElixir));
      const darkShortage = Math.max(0, darkCost - Math.max(0, values.currentDark));
      const goldDays = values.goldPerDay > 0 ? goldShortage / values.goldPerDay : 0;
      const elixirDays = values.elixirPerDay > 0 ? elixirShortage / values.elixirPerDay : 0;
      const darkDays = values.darkPerDay > 0 ? darkShortage / values.darkPerDay : 0;
      const farmDays = Math.max(goldDays, elixirDays, darkDays);
      const baseHours = (Math.max(0, values.upgradeDays) * 24 + Math.max(0, values.upgradeHours)) * discountFactor;
      const builders = Math.max(1, Math.min(6, Math.floor(values.availableBuilders)));
      const potionCount = Math.max(0, Math.floor(values.builderPotionCount));
      const singleUpgradeSavedHours = Math.min(baseHours, potionCount * 9);
      const remainingHours = Math.max(0, baseHours - singleUpgradeSavedHours);
      const accountSavedHours = potionCount * builders * 9;
      const gemHours = Math.max(0, remainingHours);
      const estimatedFinishGems = Math.ceil(gemHours * 6);
      const totalResources = goldCost + elixirCost + darkCost;
      const totalShortage = goldShortage + elixirShortage + darkShortage;
      const readyNow = totalShortage <= 0;
      const formatDays = (days: number) => days <= 0 ? "즉시 가능" : `${formatNumber(days, 1)}일`;
      const formatDuration = (hours: number) => hours <= 0 ? "즉시 완료" : `${formatNumber(hours / 24, 1)}일 (${formatNumber(hours, 0)}시간)`;

      return {
        headline: readyNow ? "자원 준비 완료" : `${formatDays(farmDays)} 파밍 필요`,
        subline: `${upgradeType} · TH${Math.max(1, Math.floor(values.townHall))} · 남은 장인 시간 ${formatDuration(remainingHours)} · 보석 단축 약 ${formatNumber(estimatedFinishGems)}개`,
        rows: [
          { label: "업그레이드 종류", value: `${upgradeType}${upgradeType === "벽" && wallCount > 0 ? ` ${formatNumber(wallCount)}개` : ""}`, tone: "strong" },
          { label: "할인 반영 총 자원", value: `${formatWon(Math.round(totalResources)).replace("원", "")} 자원`, tone: "strong" },
          { label: "골드 부족분", value: `${formatNumber(Math.round(goldShortage))} 골드` },
          { label: "엘릭서 부족분", value: `${formatNumber(Math.round(elixirShortage))} 엘릭서` },
          { label: "다크 엘릭서 부족분", value: `${formatNumber(Math.round(darkShortage))} 다크` },
          { label: "총 부족 자원", value: `${formatNumber(Math.round(totalShortage))}`, tone: readyNow ? undefined : "strong" },
          { label: "자원 파밍 예상", value: formatDays(farmDays), tone: readyNow ? undefined : "strong" },
          { label: "기본 업그레이드 시간", value: formatDuration(baseHours) },
          { label: "장인 포션 절감", value: `단일 업그레이드 ${formatNumber(singleUpgradeSavedHours, 0)}시간 · 계정 전체 ${formatNumber(accountSavedHours, 0)}장인시간` },
          { label: "남은 완료 시간", value: formatDuration(remainingHours), tone: "strong" },
          { label: "보석 즉시 완료 참고", value: `약 ${formatNumber(estimatedFinishGems)}개`, tone: "strong" },
          { label: "추천 확인", value: "게임 내 실제 비용·시간과 이벤트 할인 적용 여부를 최종 확인하세요." }
        ],
        chart: [
          { name: "골드부족", value: goldShortage },
          { name: "엘릭서부족", value: elixirShortage },
          { name: "다크부족×100", value: darkShortage * 100 },
          { name: "남은시간×10k", value: remainingHours * 10000 }
        ]
      };
    }
  },
  {
    slug: "robux-calculator",
    title: "로블록스 로벅스 계산기",
    description: "Robux가 한국 돈으로 얼마인지 구매 경로와 패키지 기준으로 환산하고, 목표 Robux 이상을 구매하기 위한 최소 패키지 조합을 계산합니다.",
    category: "게임",
    keywords: ["로벅스 계산기", "로블록스 로벅스 계산기", "Robux 원화", "1 로벅스 가격", "로벅스 가격표"],
    badge: "Robux 원화 환산",
    audience: "로블록스 로벅스 구매 전 원화 환산 금액과 패키지 조합을 확인하려는 사용자",
    fields: [
      {
        name: "purchaseChannel",
        label: "구매 경로",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "웹·PC·기프트카드", value: 0 },
          { label: "모바일 앱·콘솔", value: 1 }
        ]
      },
      {
        name: "packageIndex",
        label: "환산 기준 패키지",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "4,400원 패키지", value: 0 },
          { label: "7,500원 패키지", value: 1 },
          { label: "15,000원 패키지", value: 2 },
          { label: "22,000원 패키지", value: 3 },
          { label: "30,000원 패키지", value: 4 },
          { label: "49,000원 패키지", value: 5 },
          { label: "79,000원 패키지", value: 6 },
          { label: "149,000원 패키지", value: 7 },
          { label: "299,000원 패키지", value: 8 }
        ]
      },
      {
        name: "conversionDirection",
        label: "환산 방향",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "Robux → 원화", value: 0 },
          { label: "원화 → Robux", value: 1 }
        ]
      },
      { name: "robuxAmount", label: "Robux", type: "number", unit: "Robux", min: 0, max: 10000000, step: 1, defaultValue: 1000 },
      { name: "krwAmount", label: "원화", type: "number", unit: "원", min: 0, max: 1000000000, step: 100, defaultValue: 15000 },
      { name: "targetRobux", label: "구매 목표 Robux", type: "number", unit: "Robux", min: 0, max: 10000000, step: 1, defaultValue: 1000 },
      { name: "discountRate", label: "결제 할인율", type: "number", unit: "%", min: 0, max: 100, step: 0.1, defaultValue: 0 }
    ],
    guideTitle: "로벅스 원화 환산 기준",
    guide: [
      "참고 페이지의 한국 원화 패키지 표를 기준으로 웹·PC·기프트카드와 모바일 앱·콘솔 구매 경로를 나누어 계산합니다.",
      "1 Robux당 원화는 선택한 패키지 가격을 해당 경로의 제공 Robux로 나눈 값입니다. Robux에는 고정 환율이 없으므로 패키지에 따라 단가가 달라집니다.",
      "목표 Robux 이상 구매 조합은 같은 경로의 판매 패키지를 조합해 목표 수량 이상을 확보하는 최소 결제금액을 찾습니다."
    ],
    checkpoints: [
      "실제 판매 가격과 Robux 수량은 플랫폼, 계정, 지역, 프로모션에 따라 바뀔 수 있습니다.",
      "원화 → Robux 결과는 선택한 패키지 단가를 적용한 단순 환산값이며, 실제 결제는 패키지 단위로만 가능합니다.",
      "기프트카드 할인, 앱스토어 쿠폰, 결제수단 할인은 할인율에 직접 입력해 참고값으로만 보세요.",
      "최종 결제 전에는 Roblox 공식 구매 화면의 가격과 제공 Robux를 우선 확인하세요."
    ],
    faqs: [
      { question: "1 로벅스는 한국 돈으로 얼마인가요?", answer: "고정 가격은 없습니다. 예를 들어 웹 기준 7,500원에 500 Robux 패키지는 1 Robux가 약 15원입니다." },
      { question: "모바일과 웹 가격이 왜 다른가요?", answer: "구매 경로에 따라 같은 결제금액에서도 제공 Robux 수량이 달라질 수 있어 이 계산기에서는 경로를 분리해 계산합니다." },
      { question: "계산 결과만큼 정확히 구매할 수 있나요?", answer: "환산 결과는 참고값입니다. 실제 구매는 판매 중인 패키지 단위로 이루어지므로 구매 조합 결과를 함께 확인하세요." }
    ],
    calculate(values) {
      const packages = [
        { price: 4400, web: 270, mobile: 240 },
        { price: 7500, web: 500, mobile: 400 },
        { price: 15000, web: 1000, mobile: 800 },
        { price: 22000, web: 1500, mobile: 1200 },
        { price: 30000, web: 2000, mobile: 1700 },
        { price: 49000, web: 3625, mobile: 3150 },
        { price: 79000, web: 5250, mobile: 4500 },
        { price: 149000, web: 11000, mobile: 10000 },
        { price: 299000, web: 24000, mobile: 22500 }
      ];
      const channel = Math.floor(values.purchaseChannel) === 1 ? "mobile" : "web";
      const channelLabel = channel === "web" ? "웹·PC·기프트카드" : "모바일 앱·콘솔";
      const packageIndex = Math.max(0, Math.min(packages.length - 1, Math.floor(values.packageIndex)));
      const selectedPackage = packages[packageIndex] ?? packages[1];
      const selectedRobux = selectedPackage[channel];
      const discountRate = Math.max(0, Math.min(100, values.discountRate));
      const discountedPrice = selectedPackage.price * (1 - discountRate / 100);
      const unitPrice = selectedRobux > 0 ? discountedPrice / selectedRobux : 0;
      const direction = Math.floor(values.conversionDirection) === 1 ? "krwToRobux" : "robuxToKrw";
      const robuxAmount = Math.max(0, Math.floor(values.robuxAmount));
      const krwAmount = Math.max(0, values.krwAmount);
      const convertedKrw = robuxAmount * unitPrice;
      const convertedRobux = unitPrice > 0 ? krwAmount / unitPrice : 0;
      const targetRobux = Math.max(0, Math.floor(values.targetRobux));
      const maxPackageRobux = Math.max(...packages.map((item) => item[channel]));
      const limit = Math.max(targetRobux + maxPackageRobux, maxPackageRobux);
      const dp = Array.from({ length: limit + 1 }, () => Number.POSITIVE_INFINITY);
      const prev = Array.from({ length: limit + 1 }, () => -1);
      dp[0] = 0;
      for (let amount = 0; amount <= limit; amount += 1) {
        if (!Number.isFinite(dp[amount])) continue;
        packages.forEach((item, index) => {
          const nextAmount = Math.min(limit, amount + item[channel]);
          const nextPrice = dp[amount] + item.price * (1 - discountRate / 100);
          if (nextPrice < dp[nextAmount]) {
            dp[nextAmount] = nextPrice;
            prev[nextAmount] = index;
          }
        });
      }
      let bestAmount = targetRobux;
      for (let amount = targetRobux; amount <= limit; amount += 1) {
        if (dp[amount] < dp[bestAmount]) bestAmount = amount;
      }
      const counts = Array(packages.length).fill(0) as number[];
      let cursor = bestAmount;
      while (cursor > 0 && prev[cursor] >= 0) {
        const index = prev[cursor];
        counts[index] += 1;
        cursor = Math.max(0, cursor - packages[index][channel]);
      }
      const bestPrice = Number.isFinite(dp[bestAmount]) ? dp[bestAmount] : 0;
      const extraRobux = Math.max(0, bestAmount - targetRobux);
      const packageSummary = counts
        .map((count, index) => count > 0 ? `${formatWon(packages[index].price)}×${count}` : "")
        .filter(Boolean)
        .join(" + ") || "목표 Robux 없음";
      const quick500 = 500 * unitPrice;
      const quick1000 = 1000 * unitPrice;
      const quick10000 = 10000 * unitPrice;

      return {
        headline: direction === "robuxToKrw" ? formatWon(Math.round(convertedKrw)) : `${formatNumber(Math.floor(convertedRobux))} Robux`,
        subline: `${channelLabel} · 1 Robux 약 ${formatNumber(unitPrice, 2)}원 · 기준 ${formatWon(selectedPackage.price)} / ${formatNumber(selectedRobux)} Robux`,
        rows: [
          { label: "구매 경로", value: channelLabel, tone: "strong" },
          { label: "기준 패키지", value: `${formatWon(selectedPackage.price)} / ${formatNumber(selectedRobux)} Robux`, tone: "strong" },
          { label: "1 Robux 단가", value: `${formatNumber(unitPrice, 2)}원`, tone: "strong" },
          { label: "Robux → 원화", value: `${formatNumber(robuxAmount)} Robux ≈ ${formatWon(Math.round(convertedKrw))}` },
          { label: "원화 → Robux", value: `${formatWon(Math.round(krwAmount))} ≈ ${formatNumber(Math.floor(convertedRobux))} Robux` },
          { label: "목표 구매 Robux", value: `${formatNumber(targetRobux)} Robux`, tone: "strong" },
          { label: "최소 구매 조합", value: packageSummary },
          { label: "조합 결제금액", value: formatWon(Math.round(bestPrice)), tone: "strong" },
          { label: "확보 Robux", value: `${formatNumber(bestAmount)} Robux · 초과 ${formatNumber(extraRobux)} Robux` },
          { label: "빠른 환산 500 Robux", value: formatWon(Math.round(quick500)) },
          { label: "빠른 환산 1,000 Robux", value: formatWon(Math.round(quick1000)) },
          { label: "빠른 환산 10,000 Robux", value: formatWon(Math.round(quick10000)) }
        ],
        chart: [
          { name: "기준패키지", value: selectedPackage.price },
          { name: "환산금액", value: direction === "robuxToKrw" ? convertedKrw : krwAmount },
          { name: "조합금액", value: bestPrice }
        ]
      };
    }
  },
  {
    slug: "diablo2-attack-speed",
    title: "디아블로2 공속 계산기",
    description: "디아블로2 레저렉션 캐릭터와 용병의 WSM, 무기 IAS, 장비 IAS, 스킬 공속을 입력해 EIAS, 공격 프레임, 초당 공격 횟수, 다음 브레이크포인트를 계산합니다.",
    category: "게임",
    keywords: ["디아블로2 공속 계산기", "D2R IAS 계산기", "디아2 공속 프레임", "디아블로2 EIAS", "디아2 브레이크포인트"],
    badge: "IAS·EIAS·프레임",
    audience: "디아블로2 레저렉션에서 무기 베이스와 장비 IAS가 실제 공격 프레임을 줄이는지 확인하려는 플레이어",
    fields: [
      {
        name: "combatant",
        label: "전투원",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "아마존", value: 0 },
          { label: "암살자", value: 1 },
          { label: "강령술사(네크로맨서)", value: 2 },
          { label: "야만용사(바바리안)", value: 3 },
          { label: "성기사(팔라딘)", value: 4 },
          { label: "원소술사(소서리스)", value: 5 },
          { label: "드루이드", value: 6 },
          { label: "액트1 용병", value: 7 },
          { label: "액트2 용병", value: 8 },
          { label: "액트5 용병", value: 9 }
        ]
      },
      {
        name: "attackSkill",
        label: "공격/기술",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "일반 공격", value: 0 },
          { label: "질(Zeal) - 참고용", value: 1 },
          { label: "잽(Jab)", value: 2 },
          { label: "배쉬(Bash)", value: 3 },
          { label: "스턴(Stun)", value: 4 },
          { label: "퓨리(Fury) - 참고용", value: 5 },
          { label: "스트레이프(Strafe) - 참고용", value: 6 },
          { label: "펜드(Fend) - 참고용", value: 7 },
          { label: "스마이트(Smite) - 참고용", value: 8 },
          { label: "프렌지(Frenzy) - 참고용", value: 9 },
          { label: "더블 스윙(Double Swing) - 참고용", value: 10 },
          { label: "휠윈드(Whirlwind) - 참고용", value: 11 },
          { label: "드래곤 탈론(Dragon Talon) - 참고용", value: 12 },
          { label: "드래곤 클로(Dragon Claw) - 참고용", value: 13 },
          { label: "페럴 레이지(Feral Rage) - 참고용", value: 14 },
          { label: "마울(Maul) - 참고용", value: 15 },
          { label: "더블 스로우(Double Throw) - 참고용", value: 16 },
          { label: "임페일(Impale) - 참고용", value: 17 },
          { label: "가이드 애로우(Guided Arrow)", value: 18 },
          { label: "투척 일반 공격", value: 19 }
        ]
      },
      {
        name: "weaponBase",
        label: "무기 베이스",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "페이즈 블레이드 [-30]", value: 0 },
          { label: "쓰레셔 [-10]", value: 1 },
          { label: "자이언트 쓰레셔 [-10]", value: 2 },
          { label: "버서커 액스 [0]", value: 3 },
          { label: "크립틱 액스 [10]", value: 4 },
          { label: "콜로서스 불즈 [10]", value: 5 },
          { label: "워 파이크 [20]", value: 6 },
          { label: "메이트리어컬 자벨린 [-10]", value: 7 },
          { label: "그랜드 메이트런 보우 [10]", value: 8 },
          { label: "메이트리어컬 보우 [-10]", value: 9 },
          { label: "그레이터 탈론 [-30]", value: 10 },
          { label: "루닉 탈론 [-30]", value: 11 },
          { label: "직접 입력", value: 12 }
        ]
      },
      { name: "customWsm", label: "WSM 직접 입력", type: "number", min: -60, max: 60, step: 5, defaultValue: -30, help: "무기 베이스에서 직접 입력을 선택했을 때 사용합니다. 낮을수록 빠릅니다." },
      { name: "weaponIas", label: "무기 IAS", type: "number", unit: "%", min: 0, max: 300, step: 1, defaultValue: 20 },
      { name: "gearIas", label: "기타 장비 IAS", type: "number", unit: "%", min: 0, max: 300, step: 1, defaultValue: 40 },
      { name: "fanaticismLevel", label: "광신 레벨", type: "number", min: 0, max: 40, step: 1, defaultValue: 0 },
      { name: "burstOfSpeedLevel", label: "폭발적인 속도 레벨", type: "number", min: 0, max: 40, step: 1, defaultValue: 0 },
      { name: "extraSias", label: "기타 스킬 공속", type: "number", unit: "EIAS", min: 0, max: 200, step: 1, defaultValue: 0 },
      { name: "holyFreezeLevel", label: "적 신성한 빙결 레벨", type: "number", min: 0, max: 40, step: 1, defaultValue: 0 },
      { name: "otherSlow", label: "기타 감속", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 0 },
      {
        name: "decrepify",
        label: "노화(Decrepify)",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "미적용", value: 0 },
          { label: "적용", value: 1 }
        ]
      },
      {
        name: "chilled",
        label: "빙결(Chilled)",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "미적용", value: 0 },
          { label: "적용", value: 1 }
        ]
      }
    ],
    guideTitle: "디아블로2 공속 계산 기준",
    guide: [
      "참고 페이지의 공식처럼 무기 IAS와 장비 IAS를 합산한 뒤 IEIAS = floor(120 × IAS ÷ (120 + IAS))로 변환합니다.",
      "EIAS는 스킬 공속(SIAS), 무기 베이스 속도(WSM), IEIAS, 감속 효과를 함께 반영해 계산합니다. WSM은 낮을수록 빠른 무기입니다.",
      "디아블로2 레저렉션은 25 FPS 애니메이션 구조라 공격 프레임이 줄어드는 브레이크포인트를 넘겨야 실제 체감 공속이 빨라집니다."
    ],
    checkpoints: [
      "질, 퓨리, 휠윈드, 드래곤 탈론, 프렌지처럼 특수 시퀀스가 있는 기술은 실제 게임 규칙과 차이가 있을 수 있습니다.",
      "액트2 용병 잽은 평균 프레임 기준의 간이 계산으로 보세요. 정확한 세팅은 게임 내 실측과 전용 표를 함께 확인하는 편이 좋습니다.",
      "노화, 빙결, 신성한 빙결 같은 감속 효과는 입력한 전투 상황에서만 반영되는 참고값입니다.",
      "다음 브레이크포인트까지 필요한 추가 IAS가 0이면 이미 더 빠른 구간에 도달했거나 선택한 모델의 최저 프레임에 가까운 상태입니다."
    ],
    faqs: [
      { question: "IAS와 EIAS는 무엇이 다른가요?", answer: "장비에 표시되는 IAS는 그대로 최종 속도에 더해지지 않고 IEIAS로 변환됩니다. 여기에 스킬 공속과 WSM을 반영한 값이 EIAS입니다." },
      { question: "공속 20%를 더 올렸는데 프레임이 그대로인 이유는 무엇인가요?", answer: "디아블로2는 브레이크포인트 방식이라 다음 프레임 기준을 넘지 못하면 IAS가 올라가도 실제 공격 프레임은 유지될 수 있습니다." },
      { question: "용병 공속도 계산할 수 있나요?", answer: "액트1, 액트2, 액트5 용병의 일반적인 단일 무기 기준 공속을 참고용으로 계산할 수 있습니다. 특수 기술은 별도 규칙이 있을 수 있습니다." }
    ],
    calculate(values) {
      const combatants = ["아마존", "암살자", "강령술사", "야만용사", "성기사", "원소술사", "드루이드", "액트1 용병", "액트2 용병", "액트5 용병"];
      const skillModels: Record<number, { name: string; baseFrames: number; minFrames: number; precision?: "reference" }> = {
        0: { name: "일반 공격", baseFrames: 13, minFrames: 7 },
        1: { name: "질(Zeal) - 참고용", baseFrames: 11, minFrames: 4, precision: "reference" },
        2: { name: "잽(Jab)", baseFrames: 13, minFrames: 4 },
        3: { name: "배쉬(Bash)", baseFrames: 14, minFrames: 8 },
        4: { name: "스턴(Stun)", baseFrames: 15, minFrames: 8 },
        5: { name: "퓨리(Fury) - 참고용", baseFrames: 12, minFrames: 4, precision: "reference" },
        6: { name: "스트레이프(Strafe) - 참고용", baseFrames: 13, minFrames: 3, precision: "reference" },
        7: { name: "펜드(Fend) - 참고용", baseFrames: 12, minFrames: 4, precision: "reference" },
        8: { name: "스마이트(Smite) - 참고용", baseFrames: 12, minFrames: 6, precision: "reference" },
        9: { name: "프렌지(Frenzy) - 참고용", baseFrames: 12, minFrames: 5, precision: "reference" },
        10: { name: "더블 스윙(Double Swing) - 참고용", baseFrames: 12, minFrames: 5, precision: "reference" },
        11: { name: "휠윈드(Whirlwind) - 참고용", baseFrames: 12, minFrames: 4, precision: "reference" },
        12: { name: "드래곤 탈론(Dragon Talon) - 참고용", baseFrames: 12, minFrames: 4, precision: "reference" },
        13: { name: "드래곤 클로(Dragon Claw) - 참고용", baseFrames: 12, minFrames: 5, precision: "reference" },
        14: { name: "페럴 레이지(Feral Rage) - 참고용", baseFrames: 12, minFrames: 5, precision: "reference" },
        15: { name: "마울(Maul) - 참고용", baseFrames: 13, minFrames: 6, precision: "reference" },
        16: { name: "더블 스로우(Double Throw) - 참고용", baseFrames: 12, minFrames: 5, precision: "reference" },
        17: { name: "임페일(Impale) - 참고용", baseFrames: 16, minFrames: 9, precision: "reference" },
        18: { name: "가이드 애로우(Guided Arrow)", baseFrames: 13, minFrames: 7 },
        19: { name: "투척 일반 공격", baseFrames: 13, minFrames: 7 }
      };
      const skillOptionsByCombatant: Record<number, number[]> = {
        0: [0, 19, 2, 7, 17, 18, 6],
        1: [0, 12, 13],
        3: [0, 19, 3, 4, 9, 10, 11, 16],
        4: [0, 1, 8],
        6: [0, 5, 14, 15],
        8: [0, 2],
        9: [0, 3, 4]
      };
      const weaponBases = [
        { name: "페이즈 블레이드", wsm: -30 },
        { name: "쓰레셔", wsm: -10 },
        { name: "자이언트 쓰레셔", wsm: -10 },
        { name: "버서커 액스", wsm: 0 },
        { name: "크립틱 액스", wsm: 10 },
        { name: "콜로서스 불즈", wsm: 10 },
        { name: "워 파이크", wsm: 20 },
        { name: "메이트리어컬 자벨린", wsm: -10 },
        { name: "그랜드 메이트런 보우", wsm: 10 },
        { name: "메이트리어컬 보우", wsm: -10 },
        { name: "그레이터 탈론", wsm: -30 },
        { name: "루닉 탈론", wsm: -30 },
        { name: "직접 입력", wsm: Math.max(-60, Math.min(60, values.customWsm)) }
      ];
      const combatantIndex = Math.max(0, Math.min(combatants.length - 1, Math.floor(values.combatant)));
      const combatant = combatants[combatantIndex] ?? combatants[0];
      const allowedSkillIds = skillOptionsByCombatant[combatantIndex] ?? [0];
      const rawSkillId = Math.max(0, Math.floor(values.attackSkill));
      const skillId = allowedSkillIds.includes(rawSkillId) ? rawSkillId : allowedSkillIds[0];
      const skillModel = skillModels[skillId] ?? skillModels[0];
      const skill = combatantIndex === 7 && skillId === 0 ? "활 일반 공격" : skillModel.name;
      const precisionLabel = skillModel.precision === "reference" ? "참고용 특수 기술" : "기본 공속 모델";
      const weaponBase = weaponBases[Math.max(0, Math.min(weaponBases.length - 1, Math.floor(values.weaponBase)))] ?? weaponBases[0];
      const itemIas = Math.max(0, values.weaponIas) + Math.max(0, values.gearIas);
      const ieias = Math.floor(120 * itemIas / (120 + itemIas));
      const fanaticismTable = [0, 14, 18, 20, 23, 25, 26, 27, 28, 29, 30, 31, 31, 32, 33, 33, 34, 34, 34, 35, 35];
      const burstTable = [0, 21, 27, 31, 34, 37, 39, 41, 42, 44, 45, 46, 47, 48, 49, 50, 51, 51, 52, 53, 54];
      const fanaticism = fanaticismTable[Math.min(fanaticismTable.length - 1, Math.max(0, Math.floor(values.fanaticismLevel)))] ?? 35;
      const burst = burstTable[Math.min(burstTable.length - 1, Math.max(0, Math.floor(values.burstOfSpeedLevel)))] ?? 54;
      const holyFreezeSlow = Math.max(0, Math.floor(values.holyFreezeLevel)) > 0 ? Math.min(50, 25 + Math.floor(values.holyFreezeLevel)) : 0;
      const slow = holyFreezeSlow + Math.max(0, values.otherSlow) + (values.decrepify >= 1 ? 50 : 0) + (values.chilled >= 1 ? 50 : 0);
      const sias = fanaticism + burst + Math.max(0, values.extraSias);
      const eias = Math.max(-85, Math.min(175, sias - weaponBase.wsm + ieias - slow));
      const baseFrames = skillModel.baseFrames;
      const minFrames = skillModel.minFrames;
      const frames = Math.max(minFrames, Math.ceil(baseFrames * 100 / (100 + eias)));
      const attacksPerSecond = 25 / frames;
      const attacksPerMinute = attacksPerSecond * 60;
      const currentIas = itemIas;
      let nextIas = currentIas;
      let nextFrames = frames;
      for (let ias = Math.ceil(currentIas); ias <= 600; ias += 1) {
        const candidateIeias = Math.floor(120 * ias / (120 + ias));
        const candidateEias = Math.max(-85, Math.min(175, sias - weaponBase.wsm + candidateIeias - slow));
        const candidateFrames = Math.max(minFrames, Math.ceil(baseFrames * 100 / (100 + candidateEias)));
        if (candidateFrames < frames) {
          nextIas = ias;
          nextFrames = candidateFrames;
          break;
        }
      }
      const additionalIas = nextFrames < frames ? Math.max(0, nextIas - currentIas) : 0;
      const breakpointText = nextFrames < frames
        ? `${nextFrames}프레임까지 추가 IAS ${formatNumber(additionalIas, 0)}% 필요`
        : "현재 모델에서 다음 프레임을 찾지 못했습니다";
      const surrounding = [0, 15, 30, 45, 60, 75, 95, 120, 150, 200].map((ias) => {
        const candidateIeias = Math.floor(120 * ias / (120 + ias));
        const candidateEias = Math.max(-85, Math.min(175, sias - weaponBase.wsm + candidateIeias - slow));
        const candidateFrames = Math.max(minFrames, Math.ceil(baseFrames * 100 / (100 + candidateEias)));
        return `${ias}%:${candidateFrames}F`;
      }).join(" · ");

      return {
        headline: `${frames}프레임`,
        subline: `${combatant} · ${skill} · ${weaponBase.name} WSM ${formatNumber(weaponBase.wsm, 0)} · 초당 ${formatNumber(attacksPerSecond, 2)}회`,
        rows: [
          { label: "현재 공격 프레임", value: `${frames}프레임`, tone: "strong" },
          { label: "초당 공격 횟수", value: `${formatNumber(attacksPerSecond, 2)}회`, tone: "strong" },
          { label: "분당 공격 횟수", value: `${formatNumber(attacksPerMinute, 1)}회` },
          { label: "전투원/기술", value: `${combatant} · ${skill}` },
          { label: "계산 범위", value: precisionLabel, tone: skillModel.precision === "reference" ? "muted" : undefined },
          { label: "무기 베이스", value: `${weaponBase.name} · WSM ${formatNumber(weaponBase.wsm, 0)}`, tone: "strong" },
          { label: "아이템 IAS", value: `${formatNumber(itemIas, 0)}% · IEIAS ${formatNumber(ieias, 0)}` },
          { label: "스킬 공속(SIAS)", value: `${formatNumber(sias, 0)} · 광신 ${formatNumber(fanaticism, 0)} · 폭속 ${formatNumber(burst, 0)}` },
          { label: "감속 합계", value: `${formatNumber(slow, 0)}%` },
          { label: "최종 EIAS", value: `${formatNumber(eias, 0)}`, tone: "strong" },
          { label: "다음 브레이크포인트", value: breakpointText, tone: additionalIas > 0 ? "strong" : undefined },
          { label: "주변 IAS 프레임", value: surrounding },
          { label: "주의", value: "참고용 특수 기술은 첫 타/후속 타, 쌍수, 변신, 발차기 등 전용 시퀀스 규칙과 차이가 있을 수 있습니다." }
        ],
        chart: [
          { name: "현재프레임×10", value: frames * 10 },
          { name: "초당공격×20", value: attacksPerSecond * 20 },
          { name: "EIAS", value: Math.max(0, eias) },
          { name: "추가IAS", value: additionalIas }
        ]
      };
    }
  },
  {
    slug: "diablo3-gem-calculator",
    title: "디아블로3 보석 계산기",
    description: "보유한 등급별 보석과 목표 보석 등급·수량을 입력해 필요한 하위 보석, 골드, 죽음의 숨결, 제작 단계를 계산합니다.",
    category: "게임",
    keywords: ["디아블로3 보석 계산기", "디아3 보석 제작", "디아블로 보석 업그레이드", "죽음의 숨결", "완벽한 왕실 보석"],
    badge: "보석 제작 재료",
    audience: "디아블로3에서 보석 업그레이드에 필요한 재료와 비용을 미리 계산하려는 플레이어",
    fields: [
      {
        name: "gemType",
        label: "보석 종류",
        type: "select",
        defaultValue: 2,
        options: [
          { label: "◆ 루비", value: 0 },
          { label: "◆ 황수정", value: 1 },
          { label: "◆ 에메랄드", value: 2 },
          { label: "◆ 다이아몬드", value: 3 },
          { label: "◆ 자수정", value: 4 }
        ]
      },
      { name: "chipped", label: "조각난", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "flawed", label: "결함이 있는", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "normal", label: "일반", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "flawless", label: "완벽한", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "perfect", label: "완벽", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "radiant", label: "빛나는", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "square", label: "정사각형", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "flawlessSquare", label: "완벽한 정사각형", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "perfectSquare", label: "완벽한 정사각형+", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "radiantSquare", label: "빛나는 정사각형", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "marquise", label: "마퀴즈", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 3 },
      { name: "imperial", label: "제국의", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "flawlessImperial", label: "완벽한 제국의", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "royal", label: "왕실의", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      { name: "flawlessRoyal", label: "완벽한 왕실의", type: "number", unit: "개", min: 0, max: 1000000, step: 1, defaultValue: 0 },
      {
        name: "targetLevel",
        label: "목표 보석",
        type: "select",
        defaultValue: 14,
        options: [
          { label: "조각난", value: 0 },
          { label: "결함이 있는", value: 1 },
          { label: "일반", value: 2 },
          { label: "완벽한", value: 3 },
          { label: "완벽", value: 4 },
          { label: "빛나는", value: 5 },
          { label: "정사각형", value: 6 },
          { label: "완벽한 정사각형", value: 7 },
          { label: "완벽한 정사각형+", value: 8 },
          { label: "빛나는 정사각형", value: 9 },
          { label: "마퀴즈", value: 10 },
          { label: "제국의", value: 11 },
          { label: "완벽한 제국의", value: 12 },
          { label: "왕실의", value: 13 },
          { label: "완벽한 왕실의", value: 14 }
        ]
      },
      { name: "targetQuantity", label: "목표 수량", type: "number", unit: "개", min: 1, max: 100000, step: 1, defaultValue: 1 }
    ],
    guideTitle: "디아블로3 보석 제작 계산 기준",
    guide: [
      "참고 페이지의 보석 등급과 업그레이드 표를 기준으로, 목표 보석을 만들기 위해 필요한 제작 횟수와 골드, 죽음의 숨결을 계산합니다.",
      "하위 등급 대부분은 2개 또는 3개를 합쳐 상위 보석 1개를 만들며, 마퀴즈 이후 제국의 등급부터 죽음의 숨결이 필요합니다.",
      "보유한 상위 보석을 먼저 사용하고 부족한 수량만 아래 등급에서 제작한다고 가정합니다. 부족한 조각난 보석이 있으면 추가 필요 수량으로 표시합니다."
    ],
    checkpoints: [
      "보석 종류는 결과 설명과 능력치 안내에 사용하며 제작 비용 자체는 보석 색상과 무관합니다.",
      "현재 보유한 보석을 등급별로 입력하면 필요 제작 횟수가 줄어듭니다.",
      "완벽한 왕실의 보석은 최고 등급이라 더 높은 목표로 업그레이드할 수 없습니다.",
      "게임 버전이나 시즌 설정에 따라 실제 제작 비용이 다를 수 있습니다."
    ],
    faqs: [
      { question: "죽음의 숨결은 언제 필요하나요?", answer: "참고 표 기준 마퀴즈에서 제국의로 올릴 때부터 필요합니다. 이후 상위 단계일수록 더 많은 죽음의 숨결이 필요합니다." },
      { question: "보유한 상위 보석도 반영되나요?", answer: "네. 목표 등급 이하의 보유 보석을 높은 등급부터 먼저 사용하고 부족한 만큼만 하위 등급에서 제작합니다." },
      { question: "보석 색상에 따라 비용이 달라지나요?", answer: "이 계산기에서는 색상별 제작 비용 차이를 두지 않습니다. 색상은 헬멧, 무기, 갑옷 효과 안내에 사용합니다." }
    ],
    calculate(values) {
      const names = ["조각난", "결함이 있는", "일반", "완벽한", "완벽", "빛나는", "정사각형", "완벽한 정사각형", "완벽한 정사각형+", "빛나는 정사각형", "마퀴즈", "제국의", "완벽한 제국의", "왕실의", "완벽한 왕실의"];
      const fieldNames = ["chipped", "flawed", "normal", "flawless", "perfect", "radiant", "square", "flawlessSquare", "perfectSquare", "radiantSquare", "marquise", "imperial", "flawlessImperial", "royal", "flawlessRoyal"];
      const requiredGems = [2, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 3, 3];
      const goldCosts = [500, 750, 1250, 2000, 3500, 7500, 20000, 30000, 40000, 100000, 200000, 300000, 400000, 500000];
      const deathBreathCosts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4];
      const gemTypes = [
        { name: "◆ 루비", helm: "킬당 생명력", weapon: "무기 피해", armor: "힘" },
        { name: "◆ 황수정", helm: "마법 발견", weapon: "자원 비용 감소", armor: "지능" },
        { name: "◆ 에메랄드", helm: "추가 금", weapon: "치명타 피해", armor: "민첩성" },
        { name: "◆ 다이아몬드", helm: "쿨다운 감소", weapon: "엘리트 피해", armor: "모든 저항력" },
        { name: "◆ 자수정", helm: "생명력 %", weapon: "적중당 생명력", armor: "활력" }
      ];
      const targetLevel = Math.max(0, Math.min(14, Math.floor(values.targetLevel)));
      const targetQuantity = Math.max(1, Math.floor(values.targetQuantity));
      const have = fieldNames.map((fieldName) => Math.max(0, Math.floor(values[fieldName] ?? 0)));
      const need = Array(names.length).fill(0);
      const craftCounts = Array(requiredGems.length).fill(0);
      let totalGold = 0;
      let totalDeathBreaths = 0;

      need[targetLevel] = targetQuantity;
      for (let level = targetLevel; level > 0; level -= 1) {
        const shortage = Math.max(need[level] - have[level], 0);
        craftCounts[level - 1] = shortage;
        need[level - 1] += shortage * requiredGems[level - 1];
        totalGold += shortage * goldCosts[level - 1];
        totalDeathBreaths += shortage * deathBreathCosts[level - 1];
      }

      const missingBase = Math.max(need[0] - have[0], 0);
      const availableTargetEquivalent = have.slice(0, targetLevel + 1).reduce((sum, count, level) => {
        let unit = 1;
        for (let index = 0; index < level; index += 1) unit *= requiredGems[index];
        return sum + count * unit;
      }, 0);
      let targetUnit = 1;
      for (let index = 0; index < targetLevel; index += 1) targetUnit *= requiredGems[index];
      const possibleTargets = targetUnit > 0 ? Math.floor(availableTargetEquivalent / targetUnit) : have[0];
      const selectedGem = gemTypes[Math.max(0, Math.min(gemTypes.length - 1, Math.floor(values.gemType)))] ?? gemTypes[2];
      const steps = craftCounts
        .map((count, index) => ({ count, text: `${names[index]} → ${names[index + 1]}` }))
        .filter((step) => step.count > 0)
        .slice(-5)
        .map((step) => `${step.text} ${formatNumber(step.count)}회`);

      return {
        headline: `${names[targetLevel]} ${formatNumber(targetQuantity)}개`,
        subline: `총 금 ${formatNumber(totalGold)} · 죽음의 숨결 ${formatNumber(totalDeathBreaths)}개 · 조각난 추가 필요 ${formatNumber(missingBase)}개`,
        rows: [
          { label: "보석 종류", value: selectedGem.name, tone: "strong" },
          { label: "목표 보석", value: `${names[targetLevel]} ${formatNumber(targetQuantity)}개`, tone: "strong" },
          { label: "총 금", value: formatNumber(totalGold), tone: "strong" },
          { label: "총 죽음의 숨결", value: `${formatNumber(totalDeathBreaths)}개`, tone: "strong" },
          { label: "추가 필요 조각난 보석", value: `${formatNumber(missingBase)}개`, tone: missingBase > 0 ? "strong" : undefined },
          { label: "현재 보유 기준 제작 가능", value: `${formatNumber(possibleTargets)}개` },
          { label: "헬멧 효과", value: selectedGem.helm },
          { label: "무기 효과", value: selectedGem.weapon },
          { label: "갑옷 효과", value: selectedGem.armor },
          { label: "주요 제작 단계", value: steps.length ? steps.join(" · ") : "추가 제작 없음" }
        ],
        chart: [
          { name: "금", value: totalGold },
          { name: "죽음의숨결×100k", value: totalDeathBreaths * 100000 },
          { name: "부족조각×10k", value: missingBase * 10000 }
        ]
      };
    }
  },
  {
    slug: "fc-transfer-fee",
    title: "피파 수수료 계산기",
    description: "EA Sports FC 이적시장에서 선수 판매 시 적용되는 기본 수수료 40%와 프리미엄 PC방, TOP CLASS, 쿠폰 할인율을 적용해 최종 받는 금액을 계산합니다.",
    category: "게임",
    keywords: ["피파 수수료 계산기", "FC온라인 수수료", "FC 이적시장 수수료", "피파 판매 수수료", "TOP CLASS 수수료"],
    badge: "이적시장 BP 수령액",
    audience: "FC온라인 이적시장에서 선수 판매 전 실제 수령 BP와 할인 효과를 확인하려는 사용자",
    fields: [
      { name: "salePriceEok", label: "판매 예정 금액", type: "number", unit: "억 BP", min: 0, max: 1000000, step: 0.1, defaultValue: 100 },
      { name: "playerCount", label: "판매 인원", type: "number", unit: "명", min: 1, max: 1000, step: 1, defaultValue: 1 },
      { name: "couponDiscountRate", label: "쿠폰 할인율 1", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 30 },
      { name: "couponMaxDiscountEok", label: "최대 할인 1", type: "number", unit: "억 BP", min: 0, max: 1000000, step: 0.1, defaultValue: 10 },
      { name: "couponDiscountRate2", label: "쿠폰 할인율 2", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 0 },
      { name: "couponMaxDiscountEok2", label: "최대 할인 2", type: "number", unit: "억 BP", min: 0, max: 1000000, step: 0.1, defaultValue: 0 },
      { name: "couponDiscountRate3", label: "쿠폰 할인율 3", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 0 },
      { name: "couponMaxDiscountEok3", label: "최대 할인 3", type: "number", unit: "억 BP", min: 0, max: 1000000, step: 0.1, defaultValue: 0 },
      {
        name: "premiumPcRoom",
        label: "프리미엄 PC방",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "적용", value: 1 },
          { label: "미적용", value: 0 }
        ]
      },
      {
        name: "topClass",
        label: "TOP CLASS",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "적용", value: 1 },
          { label: "미적용", value: 0 }
        ]
      }
    ],
    guideTitle: "FC온라인 수수료 계산 기준",
    guide: [
      "이 계산기는 선수 판매 금액에 기본 이적시장 수수료 40%가 적용된다고 보고, 프리미엄 PC방 30%, TOP CLASS 20%, 쿠폰 할인율을 수수료 할인으로 차감합니다.",
      "쿠폰 할인은 각 쿠폰의 할인율로 계산하되, 최대 할인 한도를 넘지 않도록 제한합니다. 참고 페이지의 '추가' 기능처럼 최대 3개의 쿠폰 할인 금액을 함께 더해 계산할 수 있습니다.",
      "여러 명을 판매할 때는 선수 1명 판매가에 인원 수를 곱해 총 판매금액을 계산합니다.",
      "실제 게임 내 이벤트, 멤버십, 쿠폰 종류, 수수료 정책 변경에 따라 결과가 달라질 수 있으므로 최종 판매 전 게임 내 수령 예상액을 함께 확인하세요."
    ],
    checkpoints: [
      "판매 예정 금액은 억 BP 단위로 입력합니다.",
      "PC방·TOP CLASS 할인은 기본 수수료 금액을 기준으로 계산합니다.",
      "쿠폰 최대 할인 한도가 있으면 할인율보다 한도가 먼저 결과를 제한할 수 있습니다.",
      "여러 선수를 한 번에 계산할 때는 같은 판매가로 판매한다고 가정합니다."
    ],
    faqs: [
      { question: "기본 수수료는 몇 퍼센트로 계산하나요?", answer: "기본값은 40%입니다. 프리미엄 PC방, TOP CLASS, 쿠폰은 이 기본 수수료에서 할인되는 구조로 단순 계산합니다." },
      { question: "쿠폰 최대 할인은 어떻게 입력하나요?", answer: "쿠폰에 적힌 최대 할인 금액을 억 BP 단위로 입력하세요. 예를 들어 최대 10억 BP라면 10을 입력합니다. 쿠폰이 여러 개라면 2번, 3번 슬롯도 함께 입력하세요." },
      { question: "여러 명 판매도 계산되나요?", answer: "네. 선수 1명 판매 예정 금액에 판매 인원을 곱해 총 판매금액과 총 수수료를 계산합니다." }
    ],
    calculate(values) {
      const oneEok = 100000000;
      const salePrice = Math.max(values.salePriceEok, 0) * oneEok;
      const playerCount = Math.max(1, Math.floor(values.playerCount));
      const totalSale = salePrice * playerCount;
      const baseFeeRate = 0.4;
      const baseFee = totalSale * baseFeeRate;
      const pcRoomDiscount = values.premiumPcRoom === 1 ? baseFee * 0.3 : 0;
      const topClassDiscount = values.topClass === 1 ? baseFee * 0.2 : 0;
      const couponInputs = [
        { rate: values.couponDiscountRate, maxEok: values.couponMaxDiscountEok },
        { rate: values.couponDiscountRate2, maxEok: values.couponMaxDiscountEok2 },
        { rate: values.couponDiscountRate3, maxEok: values.couponMaxDiscountEok3 }
      ];
      const couponDiscounts = couponInputs.map((coupon) => {
        const rateDiscount = baseFee * (Math.min(Math.max(coupon.rate, 0), 100) / 100);
        const maxDiscount = Math.max(coupon.maxEok, 0) * oneEok;
        return maxDiscount > 0 ? Math.min(rateDiscount, maxDiscount) : rateDiscount;
      });
      const couponDiscount = couponDiscounts.reduce((sum, discount) => sum + discount, 0);
      const rawDiscount = pcRoomDiscount + topClassDiscount + couponDiscount;
      const totalDiscount = Math.min(baseFee, rawDiscount);
      const finalFee = Math.max(baseFee - totalDiscount, 0);
      const netReceived = Math.max(totalSale - finalFee, 0);
      const effectiveFeeRate = totalSale > 0 ? finalFee / totalSale * 100 : 0;
      const receiveRate = totalSale > 0 ? netReceived / totalSale * 100 : 0;

      return {
        headline: `${formatNumber(netReceived / oneEok, 2)}억 BP`,
        subline: `총 판매 ${formatNumber(totalSale / oneEok, 2)}억 BP · 최종 수수료 ${formatPercent(effectiveFeeRate, 2)}`,
        rows: [
          { label: "총 판매 금액", value: `${formatNumber(totalSale / oneEok, 2)}억 BP`, tone: "strong" },
          { label: "기본 수수료 40%", value: `${formatNumber(baseFee / oneEok, 2)}억 BP` },
          { label: "수수료 할인 금액", value: `${formatNumber(rawDiscount / oneEok, 2)}억 BP`, tone: "strong" },
          { label: "프리미엄 PC방 할인", value: `${formatNumber(pcRoomDiscount / oneEok, 2)}억 BP` },
          { label: "TOP CLASS 할인", value: `${formatNumber(topClassDiscount / oneEok, 2)}억 BP` },
          { label: "쿠폰 할인 1", value: `${formatNumber(couponDiscounts[0] / oneEok, 2)}억 BP` },
          { label: "쿠폰 할인 2", value: `${formatNumber(couponDiscounts[1] / oneEok, 2)}억 BP` },
          { label: "쿠폰 할인 3", value: `${formatNumber(couponDiscounts[2] / oneEok, 2)}억 BP` },
          { label: "총 할인 금액", value: `${formatNumber(totalDiscount / oneEok, 2)}억 BP`, tone: "strong" },
          { label: "최종 수수료", value: `${formatNumber(finalFee / oneEok, 2)}억 BP`, tone: "strong" },
          { label: "최종 수령액", value: `${formatNumber(netReceived / oneEok, 2)}억 BP`, tone: "strong" },
          { label: "실효 수수료율", value: formatPercent(effectiveFeeRate, 2) },
          { label: "수령 비율", value: formatPercent(receiveRate, 2) }
        ],
        chart: [
          { name: "수령액", value: netReceived },
          { name: "최종수수료", value: finalFee },
          { name: "할인액", value: totalDiscount }
        ]
      };
    }
  },
  {
    slug: "market-exchange-calculator",
    title: "게임 거래소 계산기",
    description: "거래소 시세와 수수료율을 입력해 게임 재화의 원화 가치, 판매자 실수령액과 원하는 수령액에 필요한 등록가를 계산합니다.",
    category: "게임",
    keywords: ["거래소 계산기", "게임 거래소 계산기", "게임 재화 환산", "거래소 수수료 계산", "게임 아이템 판매가"],
    badge: "시세·수수료·정산",
    audience: "게임 거래소의 현재 시세와 판매 수수료를 반영해 등록가와 실수령액을 비교하려는 사용자",
    fields: [
      { name: "itemPriceWon", label: "기준 상품 가격", type: "number", unit: "원", min: 1, max: 100000000, step: 1, defaultValue: 3713, help: "거래소에서 기준으로 삼을 상품의 원화 가격을 입력합니다." },
      { name: "marketPriceGold", label: "기준 상품 거래소 가격", type: "number", unit: "금전", min: 1, max: 100000000, step: 1, defaultValue: 500, help: "같은 기준 상품의 현재 거래소 가격을 입력합니다." },
      { name: "feeRate", label: "거래소 수수료율", type: "number", unit: "%", min: 0, max: 100, step: 0.1, defaultValue: 10 },
      { name: "goldAmount", label: "환산할 금전", type: "number", unit: "금전", min: 1, max: 1000000000, step: 1, defaultValue: 1000 },
      { name: "wonAmount", label: "환산할 원화", type: "number", unit: "원", min: 1, max: 100000000000, step: 1, defaultValue: 10000 },
      { name: "salePriceGold", label: "판매 등록가", type: "number", unit: "금전", min: 1, max: 1000000000, step: 1, defaultValue: 1000 },
      { name: "desiredNetGold", label: "원하는 실수령액", type: "number", unit: "금전", min: 1, max: 1000000000, step: 1, defaultValue: 900 },
      { name: "minimumListingGold", label: "최소 등록가", type: "number", unit: "금전", min: 1, max: 1000000, step: 1, defaultValue: 10 }
    ],
    actionLabel: "거래소 정산 다시 계산하기",
    guideTitle: "게임 거래소 계산 기준",
    guide: [
      "기준 상품의 원화 가격과 거래소 가격으로 1금전의 원화 환산값을 계산한 뒤, 입력한 금전·원화 금액을 서로 환산합니다.",
      "판매 등록가는 입력한 거래소 수수료율을 차감해 예상 수령액을 계산합니다. 수수료가 소수점으로 나뉘는 게임은 실제 정산의 반올림·올림 규칙에 따라 1금전 정도 차이가 날 수 있습니다.",
      "원하는 실수령액에 필요한 등록가는 수수료를 차감하고도 목표 금액 이상을 받도록 올림한 최소 정수 가격이며, 최소 등록가보다 작으면 최소 등록가를 적용합니다."
    ],
    checkpoints: [
      "서버·시즌·거래소 그룹에 따라 시세가 달라질 수 있으므로 현재 시세를 직접 입력합니다.",
      "거래소 수수료율과 수수료 절사·올림 규칙은 게임 공지를 우선 확인합니다.",
      "기준 상품 가격은 공식 상점가가 아닌 실제 비교하려는 원화 기준값을 입력합니다.",
      "게임 운영사의 약관과 거래 가능 아이템 조건을 확인한 뒤 결과를 활용합니다."
    ],
    faqs: [
      { question: "1금전의 원화 가치는 어떻게 계산하나요?", answer: "기준 상품 가격을 기준 상품의 거래소 가격으로 나눈 뒤 1금전을 곱해 계산합니다. 예를 들어 기준 상품이 3,713원이고 거래소 가격이 500금전이면 1금전은 약 7.43원입니다." },
      { question: "판매 등록가와 실수령액이 다른 이유는 무엇인가요?", answer: "판매 등록가에서 거래소 수수료를 차감하기 때문입니다. 수수료율이 10%이고 1,000금전에 판매하면 예상 실수령액은 약 900금전입니다." },
      { question: "게임마다 같은 계산기를 사용할 수 있나요?", answer: "가능하지만 거래소 수수료율, 최소 등록가, 정산 시 소수점 처리 방식이 게임마다 다릅니다. 게임의 현재 규칙에 맞는 값을 직접 입력해야 합니다." }
    ],
    calculate(values) {
      const itemPriceWon = Math.max(values.itemPriceWon, 1);
      const marketPriceGold = Math.max(Math.floor(values.marketPriceGold), 1);
      const feeRate = Math.min(Math.max(values.feeRate, 0), 100);
      const goldAmount = Math.max(Math.floor(values.goldAmount), 1);
      const wonAmount = Math.max(Math.floor(values.wonAmount), 1);
      const salePriceGold = Math.max(Math.floor(values.salePriceGold), 1);
      const desiredNetGold = Math.max(Math.floor(values.desiredNetGold), 1);
      const minimumListingGold = Math.max(Math.floor(values.minimumListingGold), 1);
      const wonPerGold = itemPriceWon / marketPriceGold;
      const goldPerWon = 1 / wonPerGold;
      const buyerValuePerThousand = wonPerGold * 1000;
      const sellerValuePerThousand = feeRate >= 100 ? 0 : buyerValuePerThousand / (1 - feeRate / 100);
      const goldToWon = goldAmount * wonPerGold;
      const wonToGold = wonAmount * goldPerWon;
      const feeGold = Math.ceil(salePriceGold * feeRate / 100);
      const netGold = Math.max(salePriceGold - feeGold, 0);
      const requiredListing = feeRate >= 100
        ? Number.POSITIVE_INFINITY
        : Math.max(minimumListingGold, Math.ceil(desiredNetGold / (1 - feeRate / 100)));
      const requiredListingText = Number.isFinite(requiredListing) ? `${formatNumber(requiredListing)} 금전` : "계산 불가";

      return {
        headline: `${formatNumber(netGold)} 금전`,
        subline: `판매가 ${formatNumber(salePriceGold)} 금전 · 수수료 ${formatPercent(feeRate, 1)}`,
        rows: [
          { label: "1금전 원화 가치", value: `약 ${formatNumber(wonPerGold, 2)}원`, tone: "strong" },
          { label: "1,000금전 구매자 기준", value: `약 ${formatNumber(buyerValuePerThousand)}원` },
          { label: "1,000금전 판매자 기준", value: `약 ${formatNumber(sellerValuePerThousand)}원` },
          { label: `${formatNumber(goldAmount)}금전 환산`, value: `약 ${formatNumber(goldToWon)}원` },
          { label: `${formatNumber(wonAmount)}원 환산`, value: `약 ${formatNumber(wonToGold)}금전` },
          { label: "판매 수수료", value: `${formatNumber(feeGold)} 금전` },
          { label: "판매자 예상 실수령액", value: `${formatNumber(netGold)} 금전`, tone: "strong" },
          { label: "목표 실수령액 등록가", value: requiredListingText, tone: "strong" }
        ],
        chart: [
          { name: "판매가", value: salePriceGold },
          { name: "실수령", value: netGold },
          { name: "수수료", value: feeGold }
        ]
      };
    }
  },
  {
    slug: "win-rate-calculator",
    title: "게임 승률 계산기",
    description: "승, 무, 패 전적을 입력해 승률, 패배 제외 승률, 승점, 목표 승률까지 필요한 추가 승리 수를 계산합니다.",
    category: "게임",
    keywords: ["승률 계산기", "게임 승률", "전적 승률 계산", "목표 승률", "승점 계산기"],
    badge: "전적·목표 승률",
    audience: "랭크 게임, 팀전, 리그 전적의 승률과 목표 승률을 확인하려는 사용자",
    fields: [
      { name: "wins", label: "승", type: "number", unit: "승", min: 0, max: 100000, step: 1, defaultValue: 48 },
      { name: "draws", label: "무", type: "number", unit: "무", min: 0, max: 100000, step: 1, defaultValue: 4 },
      { name: "losses", label: "패", type: "number", unit: "패", min: 0, max: 100000, step: 1, defaultValue: 38 },
      { name: "targetWinRate", label: "목표 승률", type: "number", unit: "%", min: 0, max: 100, step: 0.1, defaultValue: 55 },
      { name: "winPoint", label: "승리 승점", type: "number", unit: "점", min: 0, max: 10, step: 1, defaultValue: 3 },
      { name: "drawPoint", label: "무승부 승점", type: "number", unit: "점", min: 0, max: 10, step: 1, defaultValue: 1 }
    ],
    guideTitle: "게임 승률 계산 기준",
    guide: [
      "승률은 승리 수를 전체 경기 수로 나누어 계산합니다.",
      "무승부가 있는 게임은 전체 승률과 함께 무승부를 제외한 승패 기준 승률을 별도로 보여줍니다.",
      "목표 승률까지 필요한 추가 승리 수는 앞으로 전부 승리한다고 가정한 단순 계산입니다."
    ],
    checkpoints: [
      "무승부가 많은 게임은 전체 승률과 승패 기준 승률을 함께 봐야 합니다.",
      "목표 승률이 현재보다 낮으면 추가 승리 수는 0으로 표시됩니다.",
      "MMR, 티어 점수, 연승 보너스 같은 게임별 규칙은 반영하지 않습니다."
    ],
    faqs: [
      { question: "무승부는 승률에 포함되나요?", answer: "전체 승률에는 전체 경기 수에 포함하고, 별도로 무승부를 제외한 승패 기준 승률도 보여줍니다." },
      { question: "목표 승률까지 필요한 승리는 어떻게 계산하나요?", answer: "현재 전적 이후 추가 경기를 모두 승리한다고 가정하고 목표 승률 이상이 되는 최소 승리 수를 찾습니다." }
    ],
    calculate(values) {
      const wins = Math.max(0, Math.floor(values.wins));
      const draws = Math.max(0, Math.floor(values.draws));
      const losses = Math.max(0, Math.floor(values.losses));
      const total = wins + draws + losses;
      const decisiveGames = wins + losses;
      const winRate = total > 0 ? wins / total * 100 : 0;
      const decisiveWinRate = decisiveGames > 0 ? wins / decisiveGames * 100 : 0;
      const points = wins * values.winPoint + draws * values.drawPoint;
      const pointsPerGame = total > 0 ? points / total : 0;
      const target = Math.min(Math.max(values.targetWinRate, 0), 100) / 100;
      let neededWins = 0;
      let neededWinsText = "0승";

      if (target >= 1) {
        neededWinsText = losses + draws > 0 ? "도달 불가" : "0승";
      } else {
        while (total + neededWins > 0 && (wins + neededWins) / (total + neededWins) < target && neededWins < 1000000) {
          neededWins += 1;
        }
        neededWinsText = `${neededWins.toLocaleString("ko-KR")}승`;
      }

      return {
        headline: formatPercent(winRate, 2),
        subline: `${wins}승 ${draws}무 ${losses}패 · 목표 ${formatPercent(values.targetWinRate, 1)}까지 ${neededWinsText === "도달 불가" ? "도달 불가" : `${neededWinsText} 추가 필요`}`,
        rows: [
          { label: "전체 경기", value: `${total.toLocaleString("ko-KR")}경기` },
          { label: "전체 승률", value: formatPercent(winRate, 2), tone: "strong" },
          { label: "승패 기준 승률", value: formatPercent(decisiveWinRate, 2) },
          { label: "승점", value: `${points.toLocaleString("ko-KR")}점`, tone: "strong" },
          { label: "경기당 승점", value: `${formatNumber(pointsPerGame, 2)}점` },
          { label: "목표 승률까지 추가 승리", value: neededWinsText, tone: "strong" }
        ],
        chart: [
          { name: "승", value: wins },
          { name: "무", value: draws },
          { name: "패", value: losses }
        ]
      };
    }
  },
  {
    slug: "edpi-calculator",
    title: "eDPI 계산기",
    description: "마우스 DPI와 인게임 감도를 입력해 FPS 게임의 eDPI를 계산하고, DPI 변경 시 같은 감도를 유지할 인게임 감도를 변환합니다.",
    category: "게임",
    keywords: ["eDPI 계산기", "DPI 감도 계산", "FPS 감도", "마우스 감도", "발로란트 감도", "오버워치 감도"],
    badge: "DPI×감도",
    audience: "FPS 게임에서 마우스 감도를 비교하거나 장비 DPI 변경 후 같은 체감을 유지하려는 사용자",
    fields: [
      { name: "dpi", label: "현재 DPI", type: "number", unit: "DPI", min: 1, max: 50000, step: 1, defaultValue: 800 },
      { name: "sensitivity", label: "현재 인게임 감도", type: "number", min: 0, max: 100, step: 0.001, defaultValue: 0.45 },
      { name: "newDpi", label: "변경할 DPI", type: "number", unit: "DPI", min: 1, max: 50000, step: 1, defaultValue: 1600 },
      { name: "targetEdpi", label: "목표 eDPI", type: "number", min: 0, max: 1000000, step: 1, defaultValue: 360 }
    ],
    guideTitle: "eDPI 계산 기준",
    guide: [
      "eDPI는 마우스 DPI에 게임 내 감도를 곱한 값입니다.",
      "DPI를 바꿔도 같은 eDPI를 유지하면 대체로 비슷한 마우스 이동감을 유지할 수 있습니다.",
      "게임마다 감도 스케일과 시야각, 줌 감도 규칙이 다르므로 eDPI는 같은 게임 안에서 비교하는 용도로 보세요."
    ],
    checkpoints: [
      "현재 eDPI = DPI × 인게임 감도입니다.",
      "새 감도 = 현재 eDPI ÷ 변경할 DPI입니다.",
      "패드 크기, 윈도우 포인터 설정, 게임별 raw input 여부도 체감에 영향을 줍니다."
    ],
    faqs: [
      { question: "eDPI가 같으면 모든 게임에서 감도가 같나요?", answer: "아니요. eDPI는 같은 게임 또는 같은 감도 체계 안에서 비교할 때 가장 유용합니다." },
      { question: "DPI를 두 배로 올리면 감도는 어떻게 해야 하나요?", answer: "같은 eDPI를 유지하려면 인게임 감도를 절반으로 낮추면 됩니다." }
    ],
    calculate(values) {
      const dpi = Math.max(values.dpi, 1);
      const sensitivity = Math.max(values.sensitivity, 0);
      const newDpi = Math.max(values.newDpi, 1);
      const edpi = dpi * sensitivity;
      const convertedSensitivity = edpi / newDpi;
      const targetSensitivity = Math.max(values.targetEdpi, 0) / dpi;
      const targetNewDpiSensitivity = Math.max(values.targetEdpi, 0) / newDpi;

      return {
        headline: formatNumber(edpi, 2),
        subline: `${formatNumber(dpi)} DPI × ${formatNumber(sensitivity, 3)} 감도 · ${formatNumber(newDpi)} DPI에서는 ${formatNumber(convertedSensitivity, 4)}`,
        rows: [
          { label: "현재 eDPI", value: formatNumber(edpi, 2), tone: "strong" },
          { label: "변경 DPI에서 같은 감도", value: formatNumber(convertedSensitivity, 4), tone: "strong" },
          { label: "목표 eDPI 현재 DPI 감도", value: formatNumber(targetSensitivity, 4) },
          { label: "목표 eDPI 변경 DPI 감도", value: formatNumber(targetNewDpiSensitivity, 4) },
          { label: "DPI 변경 배율", value: `${formatNumber(newDpi / dpi, 2)}배` }
        ],
        chart: [
          { name: "현재 eDPI", value: edpi },
          { name: "목표 eDPI", value: Math.max(values.targetEdpi, 0) },
          { name: "변경 DPI", value: newDpi * convertedSensitivity }
        ]
      };
    }
  },
  {
    slug: "mouse-sensitivity-converter",
    title: "마우스 감도 변환 계산기",
    description: "현재 cm/360, DPI, 인게임 감도를 기준으로 목표 cm/360에 맞는 새 감도와 eDPI를 계산합니다.",
    category: "게임",
    keywords: ["마우스 감도 변환", "cm 360 계산기", "FPS 감도 변환", "DPI 변환", "게임 감도 계산기"],
    badge: "cm/360 변환",
    audience: "FPS 게임에서 마우스패드 이동 거리와 인게임 감도를 맞추려는 사용자",
    fields: [
      { name: "currentCm360", label: "현재 cm/360", type: "number", unit: "cm", min: 1, max: 300, step: 0.1, defaultValue: 40 },
      { name: "currentSensitivity", label: "현재 인게임 감도", type: "number", min: 0.001, max: 100, step: 0.001, defaultValue: 0.5 },
      { name: "targetCm360", label: "목표 cm/360", type: "number", unit: "cm", min: 1, max: 300, step: 0.1, defaultValue: 32 },
      { name: "dpi", label: "DPI", type: "number", unit: "DPI", min: 1, max: 50000, step: 1, defaultValue: 800 }
    ],
    guideTitle: "마우스 감도 변환 기준",
    guide: [
      "cm/360은 마우스를 몇 cm 움직였을 때 화면이 360도 회전하는지 나타내는 값입니다.",
      "같은 게임 안에서는 감도와 cm/360이 대체로 반비례한다고 보고 새 감도를 계산합니다.",
      "게임 엔진, FOV, 줌 감도, 가속 설정에 따라 실제 체감은 달라질 수 있습니다."
    ],
    checkpoints: [
      "목표 cm/360이 낮을수록 더 빠른 감도입니다.",
      "감도 변환 후에는 훈련장이나 에임 테스트에서 미세 조정하세요.",
      "마우스 가속이나 윈도우 포인터 보정은 끄고 비교하는 것이 좋습니다."
    ],
    faqs: [
      { question: "cm/360이 낮으면 좋은 감도인가요?", answer: "낮을수록 빠른 감도일 뿐 항상 좋은 것은 아닙니다. 손목·팔 사용 방식과 게임 장르에 맞춰야 합니다." },
      { question: "다른 게임으로 완벽 변환되나요?", answer: "게임별 감도 스케일이 달라 완벽 변환은 어렵습니다. 이 계산기는 같은 게임 안에서 기준점을 잡는 용도에 가깝습니다." }
    ],
    calculate(values) {
      const currentCm360 = Math.max(values.currentCm360, 1);
      const currentSensitivity = Math.max(values.currentSensitivity, 0.001);
      const targetCm360 = Math.max(values.targetCm360, 1);
      const dpi = Math.max(values.dpi, 1);
      const newSensitivity = currentSensitivity * (currentCm360 / targetCm360);
      const currentEdpi = dpi * currentSensitivity;
      const newEdpi = dpi * newSensitivity;
      const speedChange = (newSensitivity / currentSensitivity - 1) * 100;

      return {
        headline: formatNumber(newSensitivity, 4),
        subline: `${formatNumber(targetCm360, 1)}cm/360 목표 · 감도 변화 ${speedChange >= 0 ? "+" : ""}${formatPercent(speedChange, 1)}`,
        rows: [
          { label: "새 인게임 감도", value: formatNumber(newSensitivity, 4), tone: "strong" },
          { label: "현재 eDPI", value: formatNumber(currentEdpi, 2) },
          { label: "새 eDPI", value: formatNumber(newEdpi, 2), tone: "strong" },
          { label: "감도 변화율", value: `${speedChange >= 0 ? "+" : ""}${formatPercent(speedChange, 1)}` },
          { label: "현재 cm/360", value: `${formatNumber(currentCm360, 1)}cm` },
          { label: "목표 cm/360", value: `${formatNumber(targetCm360, 1)}cm` }
        ],
        chart: [
          { name: "현재감도", value: currentSensitivity },
          { name: "새감도", value: newSensitivity },
          { name: "현재eDPI", value: currentEdpi },
          { name: "새eDPI", value: newEdpi }
        ]
      };
    }
  },
  {
    slug: "rank-climb-calculator",
    title: "랭크 상승 게임 수 계산기",
    description: "현재 LP, 목표 LP, 승리·패배 LP와 예상 승률을 입력해 목표 랭크까지 필요한 경기 수와 기간을 추정합니다.",
    category: "게임",
    keywords: ["랭크 상승 계산기", "게임 수 계산기", "LP 계산기", "티어 승급 계산", "랭크업 게임 수"],
    badge: "랭크·LP",
    audience: "리그 오브 레전드 등 LP 기반 랭크 게임의 목표 경기 수를 계획하려는 플레이어",
    fields: [
      { name: "currentLp", label: "현재 LP", type: "number", unit: "LP", min: 0, max: 5000, step: 1, defaultValue: 40 },
      { name: "targetLp", label: "목표 LP", type: "number", unit: "LP", min: 1, max: 5000, step: 1, defaultValue: 100 },
      { name: "winLp", label: "승리 시 LP", type: "number", unit: "LP", min: 1, max: 100, step: 1, defaultValue: 25 },
      { name: "lossLp", label: "패배 시 LP", type: "number", unit: "LP", min: 0, max: 100, step: 1, defaultValue: 20 },
      { name: "winRate", label: "예상 승률", type: "number", unit: "%", min: 0, max: 100, step: 0.1, defaultValue: 55 },
      { name: "gamesPerDay", label: "하루 경기 수", type: "number", unit: "경기", min: 1, max: 100, step: 1, defaultValue: 5 }
    ],
    guideTitle: "랭크 상승 게임 수 계산 기준",
    guide: [
      "한 경기의 기대 LP는 승률 × 승리 LP − 패배율 × 패배 LP로 단순 추정합니다.",
      "목표 LP와 현재 LP의 차이를 기대 LP로 나누어 필요한 경기 수를 올림합니다.",
      "실제 LP 변동, 승급전, 보정, 듀오·게임별 MMR 규칙은 반영하지 않습니다."
    ],
    checkpoints: [
      "최근 전적을 기준으로 현실적인 승률을 입력하세요.",
      "기대 LP가 0 이하이면 현재 가정으로는 목표에 도달할 수 없습니다.",
      "목표 LP는 같은 랭크 구간 안에서 비교하는 단순 계획값입니다."
    ],
    faqs: [
      { question: "실제 승급 날짜를 정확히 예측하나요?", answer: "아니요. 승률과 LP 변동을 이용한 계획용 추정치이며 승급전과 매칭 변동은 포함하지 않습니다." },
      { question: "승률이 50%여도 올라갈 수 있나요?", answer: "승리 LP와 패배 LP가 다르면 50% 승률에서도 기대 LP가 양수가 될 수 있습니다." }
    ],
    calculate(values) {
      const currentLp = Math.max(0, values.currentLp);
      const targetLp = Math.max(1, values.targetLp);
      const winLp = Math.max(1, values.winLp);
      const lossLp = Math.max(0, values.lossLp);
      const winRate = Math.min(Math.max(values.winRate, 0), 100) / 100;
      const gamesPerDay = Math.max(1, values.gamesPerDay);
      const gap = Math.max(0, targetLp - currentLp);
      const expectedLpPerGame = winRate * winLp - (1 - winRate) * lossLp;
      const games = gap === 0 ? 0 : expectedLpPerGame > 0 ? Math.ceil(gap / expectedLpPerGame) : 0;
      const days = games > 0 ? Math.ceil(games / gamesPerDay) : 0;
      const impossible = gap > 0 && expectedLpPerGame <= 0;
      return {
        headline: gap === 0 ? "목표 달성" : impossible ? "추정 불가" : `${games.toLocaleString("ko-KR")}경기`,
        subline: impossible ? "현재 승률·LP 가정에서는 기대 LP가 0 이하입니다." : `기대 LP ${formatNumber(expectedLpPerGame, 2)} · 하루 ${gamesPerDay}경기 기준 ${days}일`,
        rows: [
          { label: "LP 차이", value: `${formatNumber(gap, 0)} LP` },
          { label: "경기당 기대 LP", value: `${formatNumber(expectedLpPerGame, 2)} LP`, tone: "strong" },
          { label: "필요 경기 수", value: impossible ? "승률·LP 조건 조정 필요" : `${games.toLocaleString("ko-KR")}경기`, tone: "strong" },
          { label: "예상 소요일", value: impossible ? "계산 불가" : `${days.toLocaleString("ko-KR")}일` },
          { label: "입력 승률", value: formatPercent(winRate * 100, 1) }
        ],
        chart: [
          { name: "현재 LP", value: currentLp },
          { name: "목표 LP", value: targetLp },
          { name: "기대 LP", value: Math.max(expectedLpPerGame, 0) }
        ]
      };
    }
  },
  {
    slug: "game-effective-health-calculator",
    title: "게임 유효체력 계산기",
    description: "체력, 방어력·마법저항, 관통 수치를 입력해 물리·마법 피해 기준 유효체력과 피해 감소율을 계산합니다.",
    category: "게임",
    keywords: ["유효체력 계산기", "방어력 계산기", "마법저항 계산기", "롤 방어력", "EHP 계산기"],
    badge: "방어·EHP",
    audience: "방어력과 마법저항이 실제 생존력에 미치는 영향을 비교하려는 플레이어",
    fields: [
      { name: "health", label: "기본 체력", type: "number", unit: "HP", min: 1, max: 100000, step: 1, defaultValue: 2500 },
      { name: "armor", label: "방어력", type: "number", unit: "방어력", min: -200, max: 10000, step: 1, defaultValue: 100 },
      { name: "magicResist", label: "마법저항", type: "number", unit: "MR", min: -200, max: 10000, step: 1, defaultValue: 80 },
      { name: "armorPen", label: "방어력 관통", type: "number", unit: "관통", min: 0, max: 10000, step: 1, defaultValue: 0 },
      { name: "magicPen", label: "마법 관통", type: "number", unit: "관통", min: 0, max: 10000, step: 1, defaultValue: 0 }
    ],
    guideTitle: "게임 유효체력 계산 기준",
    guide: [
      "양의 저항력은 피해 배율 100 ÷ (100 + 저항력)으로 단순 계산합니다.",
      "유효체력은 같은 피해 유형을 체력 0이 될 때까지 버틸 수 있는 이론상 피해량입니다.",
      "게임마다 관통 순서, 퍼센트 관통, 고정 관통과 특수 피해 규칙이 달라 실제 전투 결과와 다를 수 있습니다."
    ],
    checkpoints: [
      "방어력 관통과 마법 관통은 각각 해당 피해 유형에만 적용합니다.",
      "보호막, 피해 감소 효과, 고정 피해는 계산에 포함하지 않습니다.",
      "같은 게임과 패치의 공식 규칙을 확인한 뒤 빌드 비교용으로 사용하세요."
    ],
    faqs: [
      { question: "유효체력이 높으면 무조건 더 단단한가요?", answer: "같은 피해 유형과 같은 관통 조건에서 비교할 때의 이론값입니다. 보호막과 실제 스킬 효과는 별도로 봐야 합니다." },
      { question: "방어력과 마법저항을 함께 계산하나요?", answer: "물리 피해 기준과 마법 피해 기준을 나누어 각각의 유효체력을 계산합니다." }
    ],
    calculate(values) {
      const health = Math.max(1, values.health);
      const armor = values.armor - Math.max(0, values.armorPen);
      const magicResist = values.magicResist - Math.max(0, values.magicPen);
      const multiplier = (resistance: number) => resistance >= 0 ? 100 / (100 + resistance) : 2 - 100 / (100 - resistance);
      const physicalMultiplier = multiplier(armor);
      const magicMultiplier = multiplier(magicResist);
      const physicalEhp = health / physicalMultiplier;
      const magicEhp = health / magicMultiplier;
      return {
        headline: `${formatNumber(physicalEhp, 0)} 물리 EHP`,
        subline: `마법 EHP ${formatNumber(magicEhp, 0)} · 관통 적용 후 기준`,
        rows: [
          { label: "물리 피해 감소율", value: formatPercent((1 - physicalMultiplier) * 100, 2) },
          { label: "물리 유효체력", value: formatNumber(physicalEhp, 0), tone: "strong" },
          { label: "마법 피해 감소율", value: formatPercent((1 - magicMultiplier) * 100, 2) },
          { label: "마법 유효체력", value: formatNumber(magicEhp, 0), tone: "strong" },
          { label: "적용 방어력", value: formatNumber(armor, 2) },
          { label: "적용 마법저항", value: formatNumber(magicResist, 2) }
        ],
        chart: [
          { name: "기본 체력", value: health },
          { name: "물리 EHP", value: Math.min(physicalEhp, 1000000) },
          { name: "마법 EHP", value: Math.min(magicEhp, 1000000) }
        ]
      };
    }
  },
  {
    slug: "rank-rarity-calculator",
    title: "게임 랭크 희귀도 계산기",
    description: "전체 플레이어 수와 해당 랭크 인원 수를 입력해 랭크 비율과 대략적인 희귀도를 확인합니다.",
    category: "게임",
    keywords: ["랭크 희귀도 계산기", "티어 분포 계산", "랭크 비율", "게임 티어 희귀도", "상위 퍼센트 계산"],
    badge: "티어·분포",
    audience: "특정 랭크가 전체 플레이어 중 어느 정도 비율인지 확인하려는 플레이어",
    fields: [
      { name: "rankPlayers", label: "해당 랭크 인원", type: "number", unit: "명", min: 0, max: 1000000000, step: 1, defaultValue: 15000 },
      { name: "totalPlayers", label: "전체 플레이어", type: "number", unit: "명", min: 1, max: 1000000000, step: 1, defaultValue: 1000000 },
      { name: "higherRankPlayers", label: "더 높은 랭크 인원", type: "number", unit: "명", min: 0, max: 1000000000, step: 1, defaultValue: 5000 },
      {
        name: "rankLevel",
        label: "랭크 단계",
        type: "select",
        defaultValue: 4,
        options: [
          { label: "브론즈", value: 1 },
          { label: "실버", value: 2 },
          { label: "골드", value: 3 },
          { label: "플래티넘", value: 4 },
          { label: "다이아몬드", value: 5 },
          { label: "마스터 이상", value: 6 }
        ]
      }
    ],
    guideTitle: "게임 랭크 희귀도 계산 기준",
    guide: [
      "해당 랭크 비율은 해당 랭크 인원을 전체 플레이어 수로 나누어 계산합니다.",
      "상위 퍼센트는 해당 랭크 인원과 더 높은 랭크 인원을 합산해 계산한 단순 지표입니다.",
      "시즌·지역·게임 모드·표본 집계 시점에 따라 실제 분포가 달라질 수 있습니다."
    ],
    checkpoints: [
      "전체 플레이어와 랭크 인원은 같은 시즌·지역·모드 기준으로 입력하세요.",
      "공식 분포가 없는 경우 임의의 수치를 사실처럼 해석하지 마세요.",
      "랭크 희귀도는 실력의 절대값이 아니라 입력한 표본 안의 비율입니다."
    ],
    faqs: [
      { question: "실시간 랭크 분포를 자동으로 가져오나요?", answer: "아니요. 이 계산기는 사용자가 확인한 동일 기준의 집계 수치를 입력하는 방식입니다." },
      { question: "상위 퍼센트는 어떻게 계산하나요?", answer: "현재 랭크 인원과 더 높은 랭크 인원을 더해 전체 플레이어 수로 나눈 값입니다." }
    ],
    calculate(values) {
      const rankPlayers = Math.max(0, values.rankPlayers);
      const totalPlayers = Math.max(1, values.totalPlayers);
      const higherRankPlayers = Math.max(0, values.higherRankPlayers);
      const share = Math.min(100, rankPlayers / totalPlayers * 100);
      const topPercent = Math.min(100, (rankPlayers + higherRankPlayers) / totalPlayers * 100);
      const oneIn = share > 0 ? Math.max(1, Math.round(100 / share)) : 0;
      const rankLabels = ["", "브론즈", "실버", "골드", "플래티넘", "다이아몬드", "마스터 이상"];
      const rankLabel = rankLabels[Math.round(values.rankLevel)] || "선택 랭크";
      return {
        headline: `${formatPercent(share, 3)}`,
        subline: `${rankLabel} 기준 · 약 ${oneIn > 0 ? `${oneIn}명 중 1명` : "계산 불가"}`,
        rows: [
          { label: "해당 랭크 비율", value: formatPercent(share, 3), tone: "strong" },
          { label: "더 높은 랭크 포함 상위", value: formatPercent(topPercent, 3), tone: "strong" },
          { label: "해당 랭크 희귀도", value: oneIn > 0 ? `약 ${oneIn}명 중 1명` : "계산 불가" },
          { label: "해당 랭크 인원", value: `${rankPlayers.toLocaleString("ko-KR")}명` },
          { label: "전체 플레이어", value: `${totalPlayers.toLocaleString("ko-KR")}명` }
        ],
        chart: [
          { name: "해당 랭크", value: share },
          { name: "상위 랭크 포함", value: topPercent },
          { name: "그 외", value: Math.max(0, 100 - topPercent) }
        ]
      };
    }
  },
  {
    slug: "text-counter",
    title: "글자수 계산기",
    description: "텍스트를 입력해 공백 포함/제외 글자수, 단어 수, 줄 수, UTF-8 바이트, 원고지 매수를 계산합니다.",
    category: "생활",
    keywords: ["글자수 계산기", "문자수 세기", "바이트 계산기", "공백 제외 글자수", "원고지 매수"],
    badge: "문서 분량",
    audience: "자기소개서, 블로그, 과제, 원고 분량을 확인하는 사용자",
    fields: [],
    guideTitle: "글자수 계산 기준",
    guide: [
      "공백 포함 글자수는 줄바꿈과 띄어쓰기를 포함한 전체 문자를 기준으로 계산합니다.",
      "공백 제외 글자수는 띄어쓰기, 탭, 줄바꿈을 제거한 문자 수입니다.",
      "바이트는 UTF-8 인코딩 기준이라 한글, 영문, 숫자, 특수문자에 따라 길이가 달라집니다."
    ],
    checkpoints: [
      "자기소개서나 지원서 제한이 공백 포함인지 제외인지 먼저 확인하세요.",
      "사이트마다 줄바꿈과 특수문자 처리 기준이 다를 수 있습니다.",
      "원고지 매수는 200자 원고지를 기준으로 한 대략값입니다."
    ],
    faqs: [
      { question: "한글은 몇 바이트로 계산되나요?", answer: "UTF-8 기준 한글 한 글자는 보통 3바이트로 계산됩니다." },
      { question: "공백 제외 글자수에는 줄바꿈도 빠지나요?", answer: "네. 띄어쓰기, 탭, 줄바꿈 같은 공백 문자를 제외합니다." }
    ],
    calculate() {
      return {
        headline: "텍스트 입력",
        subline: "전용 입력창에 문장을 붙여 넣으면 즉시 계산합니다.",
        rows: [{ label: "지원", value: "공백 포함/제외, 단어, 줄, 바이트, 원고지", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "tip-calculator",
    title: "팁 계산기",
    description: "결제금액, 팁 비율, 인원 수를 입력해 총 팁, 총 결제액, 1인당 부담액을 계산합니다.",
    category: "생활",
    keywords: ["팁 계산기", "팁 비율 계산", "1인당 계산", "더치페이 계산", "서비스 팁"],
    badge: "팁·더치페이",
    audience: "식당, 여행, 단체 결제 비용을 나누려는 사용자",
    fields: [
      { name: "billAmount", label: "결제금액", type: "number", unit: "원", min: 0, step: 1000, defaultValue: 80000 },
      { name: "tipRate", label: "팁 비율", type: "number", unit: "%", min: 0, max: 50, step: 0.5, defaultValue: 10 },
      { name: "people", label: "인원 수", type: "number", unit: "명", min: 1, max: 50, step: 1, defaultValue: 2 },
      {
        name: "roundUnit",
        label: "1인당 올림 단위",
        type: "select",
        defaultValue: 1000,
        options: [
          { label: "정확히 나누기", value: 0 },
          { label: "100원 단위", value: 100 },
          { label: "500원 단위", value: 500 },
          { label: "1,000원 단위", value: 1000 }
        ]
      }
    ],
    guideTitle: "팁 계산 기준",
    guide: [
      "팁은 결제금액에 입력한 팁 비율을 곱해 계산합니다.",
      "1인당 부담액은 팁 포함 총액을 인원 수로 나눈 뒤 선택한 단위로 올림 처리합니다.",
      "올림 단위를 적용하면 실제 모이는 금액이 팁 포함 총액보다 조금 커질 수 있습니다."
    ],
    checkpoints: [
      "카드 수수료나 세금이 별도인 해외 영수증은 최종 결제금액 기준으로 다시 계산하세요.",
      "인원 수는 최소 1명으로 계산합니다.",
      "올림 차액은 더치페이를 편하게 하기 위한 여유 금액입니다."
    ],
    faqs: [
      { question: "팁 비율은 몇 퍼센트를 넣으면 되나요?", answer: "국가와 상황에 따라 다르지만 10%, 15%, 20%처럼 자주 쓰는 비율을 입력하면 됩니다." },
      { question: "1인당 금액을 천원 단위로 맞출 수 있나요?", answer: "네. 1,000원 단위 올림을 선택하면 각자 내기 쉬운 금액으로 계산합니다." }
    ],
    calculate(values) {
      const billAmount = Math.max(0, values.billAmount);
      const tipRate = Math.max(0, values.tipRate);
      const people = Math.max(1, Math.floor(values.people));
      const roundUnit = Math.max(0, values.roundUnit);
      const tip = billAmount * tipRate / 100;
      const total = billAmount + tip;
      const perPersonRaw = total / people;
      const perPerson = roundUnit > 0 ? Math.ceil(perPersonRaw / roundUnit) * roundUnit : perPersonRaw;
      const roundedTotal = perPerson * people;
      const extraFromRounding = Math.max(0, roundedTotal - total);

      return {
        headline: formatWon(perPerson),
        subline: `총 팁 ${formatWon(tip)} · 총 결제액 ${formatWon(total)}`,
        rows: [
          { label: "결제금액", value: formatWon(billAmount) },
          { label: "팁 금액", value: formatWon(tip), tone: "strong" },
          { label: "팁 포함 총액", value: formatWon(total), tone: "strong" },
          { label: "인원 수", value: `${people.toLocaleString("ko-KR")}명` },
          { label: "1인당 부담액", value: formatWon(perPerson), tone: "strong" },
          { label: "올림 차액", value: formatWon(extraFromRounding) }
        ],
        chart: [
          { name: "결제금액", value: billAmount },
          { name: "팁", value: tip },
          { name: "올림차액", value: extraFromRounding }
        ]
      };
    }
  },
  {
    slug: "poker-equity-calculator",
    title: "포커 승률 계산기",
    description: "텍사스 홀덤 홀카드와 보드 카드를 선택해 플레이어별 승률, 타이율, 에퀴티를 몬테카를로 방식으로 계산합니다.",
    category: "생활",
    keywords: ["포커 승률 계산기", "포커 에퀴티", "텍사스 홀덤 승률", "홀덤 계산기", "포커 핸드 확률"],
    badge: "홀덤 에퀴티",
    audience: "텍사스 홀덤 핸드 승률과 콜 판단용 에퀴티를 확인하는 사용자",
    fields: [],
    guideTitle: "포커 승률 계산 기준",
    guide: [
      "각 플레이어의 홀카드 2장과 선택한 보드 카드를 기준으로 남은 카드를 샘플링해 승률을 추정합니다.",
      "보드는 프리플랍 0장, 플랍 3장, 턴 4장, 리버 5장 형태로 지정하는 것을 권장합니다.",
      "결과는 브라우저에서 계산되며 입력한 카드 정보가 서버로 전송되지 않습니다."
    ],
    checkpoints: [
      "같은 카드는 플레이어 핸드나 보드에 중복으로 사용할 수 없습니다.",
      "샘플 수가 많을수록 결과가 안정적이지만 계산 시간이 늘어납니다.",
      "타이 발생 시 해당 팟을 나눈 값까지 포함해 에퀴티를 계산합니다."
    ],
    faqs: [
      { question: "정확한 전체 조합 계산인가요?", answer: "아니요. 빠른 사용성을 위해 몬테카를로 샘플링으로 근사 계산합니다." },
      { question: "몇 명까지 비교할 수 있나요?", answer: "2명부터 6명까지 플레이어를 추가해 멀티웨이 승률을 비교할 수 있습니다." }
    ],
    calculate() {
      return {
        headline: "카드 선택",
        subline: "전용 포커 패널에서 홀카드와 보드를 선택하세요.",
        rows: [{ label: "지원", value: "2~6명, 보드 0~5장, 중복 카드 방지, 승률·타이율·에퀴티", tone: "strong" }],
        chart: []
      };
    }
  },
  {
    slug: "spending-habit-score",
    title: "소비 습관 점수 계산기",
    description: "월 소득, 고정비, 변동비, 저축, 빚 상환, 충동구매 횟수를 입력해 소비 습관 점수와 유형을 계산합니다.",
    category: "생활",
    keywords: ["소비 습관 점수", "소비 성향 테스트", "지출 점수", "가계부 점검", "저축률 계산"],
    badge: "공유형 점수",
    audience: "내 소비 습관을 점수와 유형으로 가볍게 확인하고 싶은 사용자",
    fields: [
      { name: "monthlyIncome", label: "월 소득", type: "number", unit: "원", min: 0, step: 100000, defaultValue: 3200000 },
      { name: "fixedCost", label: "월 고정비", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 1200000 },
      { name: "variableCost", label: "월 변동비", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 950000 },
      { name: "saving", label: "월 저축·투자", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 700000 },
      { name: "debtPayment", label: "월 빚 상환", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 250000 },
      { name: "impulseCount", label: "월 충동구매 횟수", type: "number", unit: "회", min: 0, max: 100, step: 1, defaultValue: 4 }
    ],
    guideTitle: "소비 습관 점수 계산 기준",
    guide: [
      "월 소득 대비 저축률, 소비율, 빚 상환 부담, 충동구매 횟수를 종합해 0~100점 점수로 환산합니다.",
      "점수는 재미와 자기 점검을 위한 참고값이며, 실제 재무 상담이나 신용평가 기준이 아닙니다.",
      "저축률이 높고 고정비와 충동구매가 낮을수록 점수가 올라가도록 설계했습니다."
    ],
    checkpoints: [
      "고정비에는 주거비, 통신비, 보험료처럼 매달 거의 고정되는 비용을 넣으세요.",
      "변동비에는 식비, 쇼핑, 교통, 취미, 외식비처럼 매달 달라지는 비용을 넣으세요.",
      "소득이 불규칙하면 최근 3개월 평균을 입력하면 더 현실적입니다."
    ],
    faqs: [
      { question: "점수가 낮으면 문제가 있다는 뜻인가요?", answer: "아니요. 재미형 점검 도구입니다. 다만 저축률과 고정비 비중을 확인하는 계기로 활용할 수 있습니다." },
      { question: "저축과 투자는 같이 넣어도 되나요?", answer: "네. 예금, 적금, 연금, 주식, 펀드 등 미래를 위해 남기는 금액을 합산해 입력하세요." }
    ],
    calculate(values) {
      const income = Math.max(values.monthlyIncome, 1);
      const spending = values.fixedCost + values.variableCost;
      const savingRate = values.saving / income;
      const spendingRate = spending / income;
      const debtRate = values.debtPayment / income;
      const impulsePenalty = Math.min(20, values.impulseCount * 1.5);
      const rawScore = 55 + savingRate * 85 - Math.max(0, spendingRate - 0.65) * 70 - debtRate * 35 - impulsePenalty;
      const score = Math.max(0, Math.min(100, Math.round(rawScore)));
      const type = score >= 85 ? "재테크 우등생" : score >= 70 ? "균형 잡힌 절약러" : score >= 50 ? "가끔 새는 지갑" : "월말 생존 모드";
      const remaining = values.monthlyIncome - spending - values.saving - values.debtPayment;
      return {
        headline: `${score}점 · ${type}`,
        subline: `저축률 ${formatPercent(savingRate * 100, 1)} · 월 잔액 ${formatWon(remaining)}`,
        rows: [
          { label: "소비 습관 점수", value: `${score}점`, tone: "strong" },
          { label: "소비 유형", value: type, tone: "strong" },
          { label: "저축률", value: formatPercent(savingRate * 100, 1) },
          { label: "소비율", value: formatPercent(spendingRate * 100, 1) },
          { label: "빚 상환 비율", value: formatPercent(debtRate * 100, 1) },
          { label: "월 잔액", value: formatWon(remaining) }
        ],
        chart: [
          { name: "저축", value: values.saving },
          { name: "고정비", value: values.fixedCost },
          { name: "변동비", value: values.variableCost },
          { name: "빚상환", value: values.debtPayment }
        ]
      };
    }
  },
  {
    slug: "salary-vanish-calculator",
    title: "월급 증발 계산기",
    description: "월급에서 주거비, 대출, 식비, 구독, 쇼핑비를 빼면 월급이 며칠 만에 사라지는지 계산합니다.",
    category: "생활",
    keywords: ["월급 증발 계산기", "월급 순삭", "월급 남는 돈", "생활비 계산", "월급 소비"],
    badge: "월급 순삭 테스트",
    audience: "월급이 어디로 사라지는지 재미있게 확인하고 싶은 사용자",
    fields: [
      { name: "salary", label: "월급 실수령액", type: "number", unit: "원", min: 0, step: 100000, defaultValue: 2800000 },
      { name: "housing", label: "주거비", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 750000 },
      { name: "loan", label: "대출·카드 상환", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 350000 },
      { name: "food", label: "식비·카페", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 650000 },
      { name: "transport", label: "교통·통신", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 220000 },
      { name: "subscriptions", label: "구독·멤버십", type: "number", unit: "원", min: 0, step: 1000, defaultValue: 69000 },
      { name: "shopping", label: "쇼핑·취미", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 300000 }
    ],
    guideTitle: "월급 증발 계산 기준",
    guide: [
      "입력한 월 지출 합계를 월급 실수령액과 비교해 월급이 며칠 치 지출로 소진되는지 계산합니다.",
      "30일을 한 달로 보고 지출 비중이 100%를 넘으면 월급이 한 달을 버티지 못하는 상태로 표시합니다.",
      "결과는 재미형 표현이지만, 고정비와 변동비를 분리해 월급 흐름을 점검하는 데 도움이 됩니다."
    ],
    checkpoints: [
      "월급은 세후 실수령액 기준으로 입력하세요.",
      "카드값은 이미 식비·쇼핑에 포함했다면 중복 입력하지 마세요.",
      "남는 돈이 적다면 주거비, 구독비, 쇼핑비처럼 줄일 수 있는 항목부터 비교하세요."
    ],
    faqs: [
      { question: "월급 증발일은 어떤 의미인가요?", answer: "한 달 지출 비중을 날짜로 바꾼 값입니다. 예를 들어 20일이면 월급의 20일 치가 고정·생활비로 사라진다는 뜻입니다." },
      { question: "저축은 어디에 넣나요?", answer: "이 계산기는 지출 중심입니다. 저축까지 포함해 보고 싶다면 쇼핑·취미 대신 별도 지출로 더해 비교하세요." }
    ],
    calculate(values) {
      const salary = Math.max(values.salary, 1);
      const totalExpense = values.housing + values.loan + values.food + values.transport + values.subscriptions + values.shopping;
      const expenseRate = totalExpense / salary;
      const vanishDay = Math.max(1, Math.min(30, Math.ceil(expenseRate * 30)));
      const remaining = values.salary - totalExpense;
      const dailyBudget = remaining / 30;
      const status = expenseRate >= 1 ? "월급 초과 경보" : expenseRate >= 0.85 ? "월말 긴장 모드" : expenseRate >= 0.65 ? "균형 관리 모드" : "여유 확보 모드";
      return {
        headline: `${vanishDay}일차 · ${status}`,
        subline: `월 지출 ${formatWon(totalExpense)} · 남는 돈 ${formatWon(remaining)}`,
        rows: [
          { label: "월급 증발일", value: `${vanishDay}일차`, tone: "strong" },
          { label: "상태", value: status, tone: "strong" },
          { label: "월 지출 합계", value: formatWon(totalExpense) },
          { label: "지출 비중", value: formatPercent(expenseRate * 100, 1) },
          { label: "월 잔액", value: formatWon(remaining), tone: "strong" },
          { label: "하루 잔여 예산", value: formatWon(dailyBudget) }
        ],
        chart: [
          { name: "주거", value: values.housing },
          { name: "상환", value: values.loan },
          { name: "식비", value: values.food },
          { name: "기타", value: values.transport + values.subscriptions + values.shopping }
        ]
      };
    }
  },
  {
    slug: "fire-retirement-age",
    title: "FIRE 은퇴 가능 나이 계산기",
    description: "현재 자산, 월 저축액, 연 지출, 기대수익률, 인출률을 입력해 경제적 자유 목표 나이를 계산합니다.",
    category: "금융",
    keywords: ["FIRE 계산기", "은퇴 가능 나이", "경제적 자유 계산기", "파이어족 계산", "조기은퇴 계산기"],
    badge: "경제적 자유",
    audience: "조기은퇴와 경제적 자유 목표를 재미있게 시뮬레이션하려는 사용자",
    fields: [
      { name: "currentAge", label: "현재 나이", type: "number", unit: "세", min: 15, max: 90, step: 1, defaultValue: 32 },
      { name: "currentAssets", label: "현재 투자자산", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 50000000 },
      { name: "monthlySaving", label: "월 저축·투자액", type: "number", unit: "원", min: 0, step: 100000, defaultValue: 1500000 },
      { name: "annualSpending", label: "연간 생활비", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 30000000 },
      { name: "annualReturn", label: "연 기대수익률", type: "number", unit: "%", min: 0, max: 30, step: 0.1, defaultValue: 5 },
      { name: "withdrawalRate", label: "목표 인출률", type: "number", unit: "%", min: 1, max: 10, step: 0.1, defaultValue: 4 }
    ],
    guideTitle: "FIRE 은퇴 가능 나이 계산 기준",
    guide: [
      "목표 자산은 연간 생활비를 목표 인출률로 나누어 계산합니다. 예를 들어 연 생활비 3,000만원, 인출률 4%라면 목표 자산은 7억5천만원입니다.",
      "현재 자산과 매년 저축액이 기대수익률로 성장한다고 가정해 목표 자산에 도달하는 나이를 찾습니다.",
      "세금, 물가상승률, 소득 변화, 투자 손실, 은퇴 후 추가소득은 단순화되어 있으므로 재미형 시뮬레이션으로 해석하세요."
    ],
    checkpoints: [
      "생활비를 낮추거나 월 저축액을 높이면 FIRE 나이가 크게 앞당겨질 수 있습니다.",
      "기대수익률은 보수적으로 여러 번 바꿔보는 것이 좋습니다.",
      "인출률이 낮을수록 필요한 목표 자산은 커집니다."
    ],
    faqs: [
      { question: "4% 룰이 정확한 기준인가요?", answer: "아니요. 4%는 자주 쓰는 참고값일 뿐이며 시장 상황, 세금, 물가, 은퇴 기간에 따라 달라질 수 있습니다." },
      { question: "집이나 전세보증금도 자산에 넣나요?", answer: "생활비를 만들어내는 투자자산 중심으로 넣는 것이 보수적입니다. 주거자산은 별도 시나리오로 비교하세요." }
    ],
    calculate(values) {
      const withdrawalRate = Math.max(values.withdrawalRate, 0.1) / 100;
      const targetAssets = values.annualSpending / withdrawalRate;
      const annualSaving = values.monthlySaving * 12;
      const annualReturn = values.annualReturn / 100;
      let assets = values.currentAssets;
      let years = 0;
      while (assets < targetAssets && years < 80) {
        assets = assets * (1 + annualReturn) + annualSaving;
        years += 1;
      }
      const fireAge = values.currentAge + years;
      const gap = Math.max(0, targetAssets - values.currentAssets);
      const status = assets >= targetAssets ? `${fireAge}세 FIRE 가능` : "80년 내 도달 어려움";
      return {
        headline: status,
        subline: `목표 자산 ${formatWon(targetAssets)} · 현재 부족액 ${formatWon(gap)}`,
        rows: [
          { label: "FIRE 목표 나이", value: assets >= targetAssets ? `${fireAge}세` : "도달 어려움", tone: "strong" },
          { label: "남은 기간", value: assets >= targetAssets ? `${years.toLocaleString("ko-KR")}년` : "80년 이상" },
          { label: "목표 자산", value: formatWon(targetAssets), tone: "strong" },
          { label: "현재 투자자산", value: formatWon(values.currentAssets) },
          { label: "연 저축액", value: formatWon(annualSaving) },
          { label: "도달 시 예상자산", value: formatWon(assets) }
        ],
        chart: [
          { name: "현재자산", value: values.currentAssets },
          { name: "부족액", value: gap },
          { name: "목표자산", value: targetAssets }
        ]
      };
    }
  },
  {
    slug: "loan-prepayment",
    title: "중도상환 계산기",
    description: "대출 일부를 먼저 갚을 때 줄어드는 이자와 중도상환수수료를 비교합니다.",
    category: "금융",
    keywords: ["중도상환 계산기", "대출 조기상환", "상환수수료", "이자 절감"],
    badge: "조기상환 비교",
    audience: "대출 상환 계획을 조정하는 사용자",
    fields: [
      { name: "balance", label: "현재 대출잔액", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 200000000 },
      { name: "prepayAmount", label: "중도상환액", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 30000000 },
      { name: "rate", label: "연 금리", type: "number", unit: "%", min: 0, max: 30, step: 0.1, defaultValue: 4.5 },
      { name: "remainingMonths", label: "남은 기간", type: "number", unit: "개월", min: 1, max: 600, step: 1, defaultValue: 120 },
      { name: "feeRate", label: "중도상환수수료율", type: "number", unit: "%", min: 0, max: 5, step: 0.1, defaultValue: 1.0 }
    ],
    guideTitle: "중도상환 계산 기준",
    guide: [
      "중도상환액만큼 원금이 줄어든다고 가정하고 남은 기간 동안의 단순 이자 절감액을 추정합니다.",
      "수수료는 중도상환액에 입력한 수수료율을 곱해 계산합니다."
    ],
    checkpoints: [
      "실제 대출은 상환방식, 금리변동, 수수료 면제기간에 따라 결과가 달라집니다.",
      "상환액이 잔액보다 크면 잔액까지만 반영합니다.",
      "절감액에서 수수료를 뺀 순효과가 양수인지 확인하세요."
    ],
    faqs: [
      { question: "정확한 월별 재계산인가요?", answer: "아니요. 빠른 판단을 위한 단순 추정이며 실제 금융기관 계산과 다를 수 있습니다." },
      { question: "수수료가 없으면 어떻게 입력하나요?", answer: "중도상환수수료율을 0으로 입력하면 됩니다." }
    ],
    calculate(values) {
      const prepay = Math.min(values.balance, values.prepayAmount);
      const interestSaved = prepay * (values.rate / 100) * (values.remainingMonths / 12);
      const fee = prepay * (values.feeRate / 100);
      const net = interestSaved - fee;
      return {
        headline: formatWon(net),
        subline: `이자 절감 ${formatWon(interestSaved)} · 수수료 ${formatWon(fee)}`,
        rows: [
          { label: "반영 상환액", value: formatWon(prepay), tone: "strong" },
          { label: "예상 이자 절감", value: formatWon(interestSaved), tone: "strong" },
          { label: "중도상환수수료", value: formatWon(fee) },
          { label: "순 절감 효과", value: formatWon(net), tone: "strong" }
        ],
        chart: [
          { name: "이자절감", value: interestSaved },
          { name: "수수료", value: fee },
          { name: "순효과", value: Math.max(net, 0) }
        ]
      };
    }
  },
  {
    slug: "refinance-calculator",
    title: "대환대출 비교 계산기",
    description: "기존 대출과 갈아탈 대출의 월 상환액, 총 이자, 수수료 포함 절감 효과를 비교합니다.",
    category: "금융",
    keywords: ["대환대출 계산기", "갈아타기 대출", "금리 비교", "월 상환액 비교"],
    badge: "대출 갈아타기",
    audience: "금리 인하, 대환대출을 검토하는 사용자",
    fields: [
      { name: "balance", label: "대출잔액", type: "number", unit: "원", min: 1000000, step: 1000000, defaultValue: 250000000 },
      { name: "oldRate", label: "기존 연 금리", type: "number", unit: "%", min: 0.1, max: 30, step: 0.1, defaultValue: 5.2 },
      { name: "newRate", label: "신규 연 금리", type: "number", unit: "%", min: 0.1, max: 30, step: 0.1, defaultValue: 3.9 },
      { name: "years", label: "남은/신규 기간", type: "number", unit: "년", min: 1, max: 40, step: 1, defaultValue: 20 },
      { name: "switchingCost", label: "갈아타기 비용", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 800000 }
    ],
    guideTitle: "대환대출 비교 기준",
    guide: [
      "기존 금리와 신규 금리를 같은 원리금균등 기간으로 비교해 월 상환액과 총 비용 차이를 계산합니다.",
      "갈아타기 비용에는 중도상환수수료, 인지세, 설정비, 플랫폼 비용 등을 합산해 입력합니다."
    ],
    checkpoints: [
      "신규 기간이 길어지면 월 부담은 줄어도 총 이자는 늘 수 있습니다.",
      "변동금리 상품은 향후 금리 변동 위험을 함께 봐야 합니다.",
      "우대금리 조건을 충족하지 못하면 실제 절감액이 줄어듭니다."
    ],
    faqs: [
      { question: "기간이 달라도 비교할 수 있나요?", answer: "현재는 같은 기간 기준으로 단순 비교합니다. 기간을 바꿔 여러 시나리오를 확인하세요." },
      { question: "갈아타기 비용은 어디에 넣나요?", answer: "수수료, 세금, 기타 비용을 합산해 갈아타기 비용에 입력하면 순효과에 반영됩니다." }
    ],
    calculate(values) {
      const oldPayment = monthlyLoanPayment(values.balance, values.oldRate, values.years);
      const newPayment = monthlyLoanPayment(values.balance, values.newRate, values.years);
      const months = values.years * 12;
      const oldTotal = oldPayment * months;
      const newTotal = newPayment * months + values.switchingCost;
      const saving = oldTotal - newTotal;
      return {
        headline: formatWon(saving),
        subline: `월 ${formatWon(oldPayment - newPayment)} 절감 · 비용 포함`,
        rows: [
          { label: "기존 월 상환액", value: formatWon(oldPayment) },
          { label: "신규 월 상환액", value: formatWon(newPayment), tone: "strong" },
          { label: "월 절감액", value: formatWon(oldPayment - newPayment), tone: "strong" },
          { label: "갈아타기 비용", value: formatWon(values.switchingCost) },
          { label: "총 절감 효과", value: formatWon(saving), tone: "strong" }
        ],
        chart: [
          { name: "기존총액", value: oldTotal },
          { name: "신규총액", value: newTotal },
          { name: "절감", value: Math.max(saving, 0) }
        ]
      };
    }
  },
  {
    slug: "credit-card-payoff",
    title: "신용카드 상환 계산기",
    description: "카드 잔액, 연 이자율, 월 상환액을 입력해 완납까지 걸리는 기간과 총 이자를 계산합니다.",
    category: "금융",
    keywords: ["신용카드 상환 계산기", "카드 리볼빙 이자", "카드값 갚기", "부채 상환 계획", "월 상환액 계산"],
    badge: "카드 부채 상환",
    audience: "카드 잔액과 리볼빙 상환 계획을 세우는 사용자",
    fields: [
      { name: "balance", label: "현재 카드 잔액", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 3000000 },
      { name: "apr", label: "연 이자율", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 16.5 },
      { name: "monthlyPayment", label: "월 기본 상환액", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 250000 },
      { name: "extraPayment", label: "추가 상환액", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 50000 }
    ],
    guideTitle: "카드 상환 계산 기준",
    guide: [
      "매월 잔액에 월 이자를 더한 뒤 입력한 상환액을 차감하는 방식으로 완납 기간을 추정합니다.",
      "월 상환액은 기본 상환액과 추가 상환액을 합산해 반영합니다.",
      "실제 카드사는 일별 이자, 수수료, 결제일, 최소결제금액 기준이 다를 수 있습니다."
    ],
    checkpoints: [
      "월 상환액이 월 이자보다 작거나 같으면 잔액이 줄지 않을 수 있습니다.",
      "리볼빙은 기간이 길어질수록 총 이자 부담이 커집니다.",
      "추가 상환액을 바꿔 총 이자가 얼마나 줄어드는지 비교하세요."
    ],
    faqs: [
      { question: "리볼빙 수수료도 포함되나요?", answer: "입력한 연 이자율에 리볼빙 수수료율을 넣으면 유사하게 추정할 수 있습니다." },
      { question: "일시불 추가 납부는 어떻게 보나요?", answer: "일시불로 먼저 갚을 금액을 현재 카드 잔액에서 빼고 다시 계산하세요." }
    ],
    calculate(values) {
      let balance = Math.max(0, values.balance);
      const monthlyRate = Math.max(0, values.apr) / 100 / 12;
      const payment = Math.max(0, values.monthlyPayment + values.extraPayment);
      let totalInterest = 0;
      let months = 0;
      const firstInterest = balance * monthlyRate;
      const canPayoff = balance === 0 || payment > firstInterest;

      while (balance > 0 && months < 600 && canPayoff) {
        const interest = balance * monthlyRate;
        totalInterest += interest;
        balance = Math.max(0, balance + interest - payment);
        months += 1;
      }

      const years = Math.floor(months / 12);
      const restMonths = months % 12;
      const payoffLabel = canPayoff ? `${years > 0 ? `${years}년 ` : ""}${restMonths}개월` : "상환액 부족";

      return {
        headline: payoffLabel,
        subline: canPayoff ? `총 이자 ${formatWon(totalInterest)} · 총 납입 ${formatWon(values.balance + totalInterest)}` : "월 상환액이 월 이자보다 커야 잔액이 줄어듭니다.",
        rows: [
          { label: "월 상환액 합계", value: formatWon(payment), tone: "strong" },
          { label: "첫 달 예상 이자", value: formatWon(firstInterest) },
          { label: "완납 예상 기간", value: payoffLabel, tone: "strong" },
          { label: "총 이자", value: canPayoff ? formatWon(totalInterest) : "계산 불가", tone: "strong" },
          { label: "총 납입액", value: canPayoff ? formatWon(values.balance + totalInterest) : "계산 불가" }
        ],
        chart: [
          { name: "원금", value: values.balance },
          { name: "이자", value: canPayoff ? totalInterest : firstInterest },
          { name: "월상환", value: payment }
        ]
      };
    }
  },
  {
    slug: "retirement-savings",
    title: "은퇴자금 계산기",
    description: "현재 나이, 은퇴 시점, 월 저축액, 기대수익률, 물가상승률을 입력해 은퇴 목표자금과 부족액을 계산합니다.",
    category: "금융",
    keywords: ["은퇴자금 계산기", "노후자금 계산", "은퇴 준비", "월 저축액", "노후 생활비"],
    badge: "노후 준비",
    audience: "은퇴 전까지 필요한 저축 규모를 점검하는 사용자",
    fields: [
      { name: "currentAge", label: "현재 나이", type: "number", unit: "세", min: 18, max: 80, step: 1, defaultValue: 35 },
      { name: "retirementAge", label: "은퇴 나이", type: "number", unit: "세", min: 40, max: 90, step: 1, defaultValue: 65 },
      { name: "currentSavings", label: "현재 은퇴자금", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 50000000 },
      { name: "monthlySaving", label: "월 저축액", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 800000 },
      { name: "annualReturn", label: "연 기대수익률", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 5 },
      { name: "inflation", label: "연 물가상승률", type: "number", unit: "%", min: 0, max: 10, step: 0.1, defaultValue: 2.5 },
      { name: "targetMonthlyIncome", label: "현재 가치 월 생활비", type: "number", unit: "원", min: 0, step: 100000, defaultValue: 3000000 },
      { name: "retirementYears", label: "은퇴 후 기간", type: "number", unit: "년", min: 1, max: 50, step: 1, defaultValue: 25 }
    ],
    guideTitle: "은퇴자금 계산 기준",
    guide: [
      "현재 보유 은퇴자금과 매월 저축액이 은퇴 시점까지 복리로 성장한다고 가정합니다.",
      "목표 월 생활비는 현재 가치로 입력하고, 은퇴 시점까지 물가상승률을 반영해 미래 필요 생활비로 환산합니다.",
      "은퇴 후 자금 운용수익, 국민연금, 퇴직연금, 세금은 단순화해 별도 반영하지 않습니다."
    ],
    checkpoints: [
      "물가상승률을 반영하면 필요한 은퇴자금이 크게 늘어날 수 있습니다.",
      "기대수익률은 보수적인 값으로 여러 번 비교하는 것이 좋습니다.",
      "국민연금 등 확정 소득이 있다면 목표 월 생활비에서 차감해 시나리오를 다시 보세요."
    ],
    faqs: [
      { question: "국민연금도 포함되나요?", answer: "아니요. 국민연금 예상 수령액은 목표 월 생활비에서 직접 빼고 계산하면 됩니다." },
      { question: "은퇴 후에도 투자수익이 나면 어떻게 하나요?", answer: "현재 계산은 보수적으로 단순 필요자금을 봅니다. 은퇴 후 운용수익을 넣으면 필요자금은 줄어들 수 있습니다." }
    ],
    calculate(values) {
      const yearsToRetire = Math.max(0, values.retirementAge - values.currentAge);
      const months = yearsToRetire * 12;
      const monthlyReturn = values.annualReturn / 100 / 12;
      let futureSavings = values.currentSavings * Math.pow(1 + monthlyReturn, months);
      if (monthlyReturn > 0) {
        futureSavings += values.monthlySaving * ((Math.pow(1 + monthlyReturn, months) - 1) / monthlyReturn);
      } else {
        futureSavings += values.monthlySaving * months;
      }
      const futureMonthlyNeed = values.targetMonthlyIncome * Math.pow(1 + values.inflation / 100, yearsToRetire);
      const targetFund = futureMonthlyNeed * 12 * values.retirementYears;
      const gap = futureSavings - targetFund;
      return {
        headline: gap >= 0 ? `여유 ${formatWon(gap)}` : `부족 ${formatWon(Math.abs(gap))}`,
        subline: `은퇴 예상자금 ${formatWon(futureSavings)} · 목표 ${formatWon(targetFund)}`,
        rows: [
          { label: "은퇴까지 남은 기간", value: `${yearsToRetire.toLocaleString("ko-KR")}년` },
          { label: "은퇴 시점 월 생활비", value: formatWon(futureMonthlyNeed), tone: "strong" },
          { label: "은퇴 예상자금", value: formatWon(futureSavings), tone: "strong" },
          { label: "목표 은퇴자금", value: formatWon(targetFund), tone: "strong" },
          { label: gap >= 0 ? "예상 여유자금" : "예상 부족자금", value: formatWon(Math.abs(gap)), tone: "strong" }
        ],
        chart: [
          { name: "예상자금", value: futureSavings },
          { name: "목표자금", value: targetFund },
          { name: gap >= 0 ? "여유" : "부족", value: Math.abs(gap) }
        ]
      };
    }
  },
  {
    slug: "rental-property-roi",
    title: "임대수익률 계산기",
    description: "매입가, 보증금, 월세, 공실률, 운영비, 대출이자를 입력해 임대 부동산의 순수익률을 계산합니다.",
    category: "금융",
    keywords: ["임대수익률 계산기", "부동산 수익률", "월세 수익률", "캡레이트", "현금수익률"],
    badge: "임대 투자",
    audience: "월세 부동산 투자 수익성을 점검하는 사용자",
    fields: [
      { name: "purchasePrice", label: "매입가", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 500000000 },
      { name: "acquisitionCosts", label: "취득 부대비용", type: "number", unit: "원", min: 0, step: 100000, defaultValue: 15000000 },
      { name: "deposit", label: "임대보증금", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 50000000 },
      { name: "monthlyRent", label: "월세", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 1800000 },
      { name: "vacancyRate", label: "공실률", type: "number", unit: "%", min: 0, max: 100, step: 1, defaultValue: 5 },
      { name: "annualCosts", label: "연 운영비", type: "number", unit: "원", min: 0, step: 100000, defaultValue: 4000000 },
      { name: "loanAmount", label: "대출금", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 250000000 },
      { name: "loanRate", label: "대출 연 이자율", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 4.5 }
    ],
    guideTitle: "임대수익률 계산 기준",
    guide: [
      "연 임대수입은 월세에 12개월을 곱한 뒤 공실률을 차감해 계산합니다.",
      "순영업수익은 임대수입에서 운영비를 뺀 값이고, 현금흐름은 여기에 대출이자를 추가로 차감합니다.",
      "현금투입액은 매입가와 취득비용에서 보증금과 대출금을 뺀 금액으로 단순 추정합니다."
    ],
    checkpoints: [
      "취득세, 중개보수, 수선비, 재산세, 종합부동산세를 빠뜨리면 수익률이 과대평가될 수 있습니다.",
      "대출 원금상환은 별도 반영하지 않고 이자 비용만 반영합니다.",
      "보증금 운용수익이나 월세 세금은 투자자 상황에 따라 따로 확인하세요."
    ],
    faqs: [
      { question: "캡레이트와 현금수익률은 무엇이 다른가요?", answer: "캡레이트는 부동산 가격 대비 순영업수익이고, 현금수익률은 실제 투입한 현금 대비 이자 차감 후 현금흐름입니다." },
      { question: "대출 원리금 상환도 포함되나요?", answer: "현재는 빠른 비교를 위해 대출 이자만 반영합니다. 원금상환은 자산 이전 성격이 있어 별도 현금흐름 분석이 필요합니다." }
    ],
    calculate(values) {
      const annualRent = values.monthlyRent * 12 * (1 - Math.min(100, Math.max(0, values.vacancyRate)) / 100);
      const netOperatingIncome = annualRent - values.annualCosts;
      const annualInterest = values.loanAmount * values.loanRate / 100;
      const cashFlow = netOperatingIncome - annualInterest;
      const totalPrice = values.purchasePrice + values.acquisitionCosts;
      const cashInvested = Math.max(1, totalPrice - values.deposit - values.loanAmount);
      const grossYield = values.purchasePrice > 0 ? annualRent / values.purchasePrice * 100 : 0;
      const capRate = totalPrice > 0 ? netOperatingIncome / totalPrice * 100 : 0;
      const cashOnCash = cashFlow / cashInvested * 100;
      return {
        headline: formatPercent(cashOnCash),
        subline: `연 현금흐름 ${formatWon(cashFlow)} · 캡레이트 ${formatPercent(capRate)}`,
        rows: [
          { label: "공실 반영 연 임대수입", value: formatWon(annualRent), tone: "strong" },
          { label: "순영업수익", value: formatWon(netOperatingIncome), tone: "strong" },
          { label: "연 대출이자", value: formatWon(annualInterest) },
          { label: "연 현금흐름", value: formatWon(cashFlow), tone: "strong" },
          { label: "현금투입액", value: formatWon(cashInvested) },
          { label: "총수익률", value: formatPercent(grossYield) },
          { label: "캡레이트", value: formatPercent(capRate), tone: "strong" },
          { label: "현금수익률", value: formatPercent(cashOnCash), tone: "strong" }
        ],
        chart: [
          { name: "임대수입", value: annualRent },
          { name: "운영비", value: values.annualCosts },
          { name: "이자", value: annualInterest },
          { name: "현금흐름", value: Math.max(cashFlow, 0) }
        ]
      };
    }
  },
  {
    slug: "password-generator",
    title: "비밀번호 생성기",
    description: "길이와 문자 종류를 선택해 보안에 쓰기 좋은 무작위 비밀번호를 생성합니다.",
    category: "생활",
    keywords: ["비밀번호 생성기", "랜덤 비밀번호", "강력한 비밀번호", "패스워드 생성", "보안 비밀번호"],
    badge: "랜덤 보안 문자열",
    audience: "새 계정 비밀번호가 필요한 사용자, 임시 비밀번호를 빠르게 만들려는 사용자",
    actionLabel: "비밀번호 다시 생성",
    fields: [
      { name: "length", label: "길이", type: "number", unit: "자", min: 8, max: 64, step: 1, defaultValue: 16 },
      {
        name: "includeUpper",
        label: "대문자 포함",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "포함", value: 1 },
          { label: "제외", value: 0 }
        ]
      },
      {
        name: "includeLower",
        label: "소문자 포함",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "포함", value: 1 },
          { label: "제외", value: 0 }
        ]
      },
      {
        name: "includeNumbers",
        label: "숫자 포함",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "포함", value: 1 },
          { label: "제외", value: 0 }
        ]
      },
      {
        name: "includeSymbols",
        label: "특수문자 포함",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "포함", value: 1 },
          { label: "제외", value: 0 }
        ]
      }
    ],
    guideTitle: "비밀번호 생성 기준",
    guide: [
      "이 도구는 선택한 문자 종류를 조합해 무작위 비밀번호를 생성합니다. 혼동하기 쉬운 일부 문자(0, 1, O, l 등)는 기본 문자풀에서 제외했습니다.",
      "길이가 길고 문자 종류가 다양할수록 무차별 대입 공격에 더 강합니다. 일반적인 계정에는 14자 이상, 중요한 계정에는 20자 이상을 권장합니다.",
      "생성된 비밀번호는 서버로 저장하지 않는 클라이언트 계산 결과로 활용되며, 실제 사용 시에는 비밀번호 관리자에 안전하게 보관하세요."
    ],
    checkpoints: [
      "각 사이트마다 서로 다른 비밀번호를 쓰는 것이 가장 중요합니다.",
      "특수문자를 허용하지 않는 서비스라면 특수문자 제외 옵션을 사용하세요.",
      "생성 후 다시 생성 버튼을 누르면 새 조합을 확인할 수 있습니다."
    ],
    faqs: [
      { question: "생성된 비밀번호가 저장되나요?", answer: "이 계산기 결과는 사용자의 브라우저에서 표시되는 값이며, 서버에 비밀번호를 저장하는 기능은 없습니다." },
      { question: "어떤 길이가 안전한가요?", answer: "일반 계정은 14자 이상, 금융·업무 계정은 20자 이상처럼 길게 설정하는 편이 좋습니다." }
    ],
    calculate(values, context) {
      const length = Math.min(Math.max(Math.floor(values.length || 16), 8), 64);
      const seed =
        20260927 +
        length * 131 +
        (values.includeUpper ? 17 : 0) +
        (values.includeLower ? 31 : 0) +
        (values.includeNumbers ? 47 : 0) +
        (values.includeSymbols ? 61 : 0) +
        (context?.refreshKey || 0) * 8191;
      const password = generatePassword(
        length,
        values.includeUpper === 1,
        values.includeLower === 1,
        values.includeNumbers === 1,
        values.includeSymbols === 1,
        seed
      );
      const enabledTypes = [values.includeUpper, values.includeLower, values.includeNumbers, values.includeSymbols].filter((value) => value === 1).length || 3;
      const poolSize =
        (values.includeUpper === 1 ? 24 : 0) +
        (values.includeLower === 1 ? 24 : 0) +
        (values.includeNumbers === 1 ? 8 : 0) +
        (values.includeSymbols === 1 ? 13 : 0);
      const entropy = poolSize > 0 ? Math.log2(poolSize ** length) : 0;

      return {
        headline: password,
        subline: `${length}자 · 문자 종류 ${enabledTypes}개 · 추정 엔트로피 ${entropy.toFixed(0)}bit`,
        rows: [
          { label: "생성된 비밀번호", value: password, tone: "strong" },
          { label: "길이", value: `${length}자` },
          { label: "문자 종류", value: `${enabledTypes}개` },
          { label: "문자풀 크기", value: `${poolSize.toLocaleString("ko-KR")}개` },
          { label: "추정 엔트로피", value: `${entropy.toFixed(0)}bit`, tone: "strong" }
        ],
        chart: [
          { name: "길이", value: length },
          { name: "문자종류", value: enabledTypes },
          { name: "엔트로피", value: entropy }
        ]
      };
    }
  },
  {
    slug: "standard-deviation",
    title: "표준편차 계산기",
    description: "여러 숫자의 평균, 분산, 모집단 표준편차, 표본 표준편차를 계산합니다.",
    category: "수학",
    keywords: ["표준편차 계산기", "분산 계산기", "평균 계산", "통계 계산기", "표본 표준편차"],
    badge: "기초 통계",
    audience: "통계 학습자, 데이터 분포를 빠르게 확인하려는 사용자",
    fields: [
      { name: "x1", label: "값 1", type: "number", step: 0.01, defaultValue: 12 },
      { name: "x2", label: "값 2", type: "number", step: 0.01, defaultValue: 15 },
      { name: "x3", label: "값 3", type: "number", step: 0.01, defaultValue: 18 },
      { name: "x4", label: "값 4", type: "number", step: 0.01, defaultValue: 20 },
      { name: "x5", label: "값 5", type: "number", step: 0.01, defaultValue: 22 },
      { name: "x6", label: "값 6", type: "number", step: 0.01, defaultValue: 25 },
      { name: "x7", label: "값 7", type: "number", step: 0.01, defaultValue: 0, help: "사용하지 않는 값은 0으로 두고 아래 사용 개수에서 제외하세요." },
      { name: "x8", label: "값 8", type: "number", step: 0.01, defaultValue: 0 },
      { name: "count", label: "사용할 값 개수", type: "number", unit: "개", min: 2, max: 8, step: 1, defaultValue: 6 }
    ],
    guideTitle: "표준편차 계산 기준",
    guide: [
      "표준편차는 데이터가 평균에서 얼마나 퍼져 있는지 보여주는 대표적인 통계 지표입니다.",
      "모집단 표준편차는 전체 데이터를 모두 알고 있다고 가정하고 n으로 나누며, 표본 표준편차는 일부 표본으로 전체를 추정하기 위해 n-1로 나눕니다.",
      "값 1부터 사용 개수만큼만 계산에 포함합니다. 여러 데이터를 빠르게 비교할 때 평균과 표준편차를 함께 확인하세요."
    ],
    checkpoints: [
      "표준편차가 클수록 값들이 평균에서 더 넓게 퍼져 있습니다.",
      "전체 데이터라면 모집단 표준편차, 표본 데이터라면 표본 표준편차를 주로 봅니다.",
      "극단값이 있으면 평균과 표준편차가 크게 흔들릴 수 있습니다."
    ],
    faqs: [
      { question: "모집단 표준편차와 표본 표준편차는 무엇이 다른가요?", answer: "모집단은 n으로 나누고, 표본은 n-1로 나누어 전체 집단의 분산을 더 보수적으로 추정합니다." },
      { question: "표준편차가 0이면 무슨 뜻인가요?", answer: "모든 값이 평균과 같아 데이터가 전혀 흩어져 있지 않다는 뜻입니다." }
    ],
    calculate(values) {
      const raw = [values.x1, values.x2, values.x3, values.x4, values.x5, values.x6, values.x7, values.x8];
      const count = Math.min(Math.max(Math.floor(values.count || 2), 2), raw.length);
      const items = raw.slice(0, count).map((value) => Number.isFinite(value) ? value : 0);
      const mean = items.reduce((sum, value) => sum + value, 0) / count;
      const squaredDiffs = items.map((value) => (value - mean) ** 2);
      const populationVariance = squaredDiffs.reduce((sum, value) => sum + value, 0) / count;
      const sampleVariance = count > 1 ? squaredDiffs.reduce((sum, value) => sum + value, 0) / (count - 1) : 0;
      const populationSd = Math.sqrt(populationVariance);
      const sampleSd = Math.sqrt(sampleVariance);
      const min = Math.min(...items);
      const max = Math.max(...items);

      return {
        headline: sampleSd.toFixed(3),
        subline: `평균 ${mean.toFixed(3)} · 표본 표준편차`,
        rows: [
          { label: "사용한 값 개수", value: `${count}개` },
          { label: "평균", value: mean.toFixed(3), tone: "strong" },
          { label: "모집단 분산", value: populationVariance.toFixed(3) },
          { label: "모집단 표준편차", value: populationSd.toFixed(3), tone: "strong" },
          { label: "표본 분산", value: sampleVariance.toFixed(3) },
          { label: "표본 표준편차", value: sampleSd.toFixed(3), tone: "strong" },
          { label: "최솟값~최댓값", value: `${min.toLocaleString("ko-KR")} ~ ${max.toLocaleString("ko-KR")}` }
        ],
        chart: [
          { name: "평균", value: Math.abs(mean) },
          { name: "모집단SD", value: populationSd },
          { name: "표본SD", value: sampleSd },
          { name: "범위", value: max - min }
        ]
      };
    }
  },
  {
    slug: "percent",
    title: "퍼센트 계산기",
    description: "비율, 증가율, 감소율, 일부 값 계산을 한 번에 할 수 있는 퍼센트 계산기입니다.",
    category: "금융",
    keywords: ["퍼센트 계산기", "증가율 계산", "비율 계산"],
    badge: "기초 비율 계산",
    audience: "쇼핑, 업무, 공부, 보고서 작성 사용자",
    fields: [
      { name: "baseValue", label: "기준값", type: "number", unit: "", min: 0, max: 1000000000, step: 0.01, defaultValue: 200 },
      { name: "compareValue", label: "비교값", type: "number", unit: "", min: 0, max: 1000000000, step: 0.01, defaultValue: 250 },
      { name: "percentValue", label: "퍼센트 값", type: "number", unit: "%", min: 0, max: 1000, step: 0.1, defaultValue: 15 }
    ],
    guideTitle: "퍼센트 계산 기준",
    guide: [
      "퍼센트 계산은 전체 중 비율, 증가율, 감소율, 특정 비율의 값 계산 등 여러 상황에서 사용됩니다.",
      "이 계산기는 기준값과 비교값으로 변화율을 계산하고, 기준값의 특정 퍼센트가 얼마인지도 함께 보여줍니다.",
      "보고서나 견적서에서는 기준값이 무엇인지 명확히 두고 해석해야 합니다."
    ],
    checkpoints: [
      "퍼센트는 기준값이 무엇인지에 따라 완전히 달라집니다.",
      "증가율과 비중은 같은 숫자라도 의미가 다릅니다.",
      "0을 기준값으로 두면 변화율 계산이 불가능합니다."
    ],
    faqs: [
      { question: "200에서 250이면 몇 퍼센트 증가인가요?", answer: "기준값 200 대비 50 증가이므로 25% 증가입니다." },
      { question: "15%가 얼마인지도 같이 볼 수 있나요?", answer: "네. 기준값의 15% 금액도 함께 계산합니다." }
    ],
    calculate(values) {
      const change = values.compareValue - values.baseValue;
      const changeRate = values.baseValue !== 0 ? change / values.baseValue * 100 : 0;
      const portion = values.baseValue * (values.percentValue / 100);
      return {
        headline: formatPercent(changeRate, 1),
        subline: `${values.percentValue.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}% 값은 ${portion.toLocaleString("ko-KR", { maximumFractionDigits: 2 })}`,
        rows: [
          { label: "증감값", value: change.toLocaleString("ko-KR", { maximumFractionDigits: 2 }) },
          { label: "증감률", value: formatPercent(changeRate, 1), tone: "strong" },
          { label: `${values.percentValue.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}% 값`, value: portion.toLocaleString("ko-KR", { maximumFractionDigits: 2 }), tone: "strong" }
        ],
        chart: [
          { name: "기준값", value: values.baseValue },
          { name: "비교값", value: values.compareValue },
          { name: "퍼센트값", value: portion }
        ]
      };
    }
  },
  {
    slug: "loan-amortization",
    title: "대출 상환 스케줄 계산기",
    description: "대출금액, 금리, 기간을 기준으로 월 상환액과 총 이자, 초반/후반 상환 구조를 계산합니다.",
    category: "금융",
    keywords: ["대출 상환 스케줄", "원리금 균등", "상환 계획"],
    badge: "월 상환 구조 분석",
    audience: "대출 실행 전 사용자, 상환 계획 검토 사용자",
    fields: [
      { name: "principal", label: "대출금액", type: "number", unit: "원", min: 1000000, max: 5000000000, step: 1000000, defaultValue: 300000000 },
      { name: "rate", label: "연 금리", type: "number", unit: "%", min: 0.1, max: 20, step: 0.1, defaultValue: 4.2 },
      { name: "years", label: "상환 기간", type: "number", unit: "년", min: 1, max: 40, step: 1, defaultValue: 30 }
    ],
    guideTitle: "대출 상환 스케줄 기준",
    guide: [
      "이 계산기는 원리금 균등상환 기준으로 월 상환액과 총 이자 규모를 계산합니다.",
      "전체 월별 표를 노출하는 대신, 첫 달 이자 비중, 마지막 구간 원금 비중, 총 상환액을 요약해 보여주는 구조입니다.",
      "실제 상품은 변동금리, 중도상환, 거치기간, 인지세, 보증료 등에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "초반에는 이자 비중이 높고 후반에는 원금 비중이 커집니다.",
      "같은 금리라도 기간이 길수록 총 이자 부담이 크게 늘어납니다.",
      "실제 실행 전에는 중도상환수수료와 변동금리 조건을 함께 확인해야 합니다."
    ],
    faqs: [
      { question: "상환 스케줄 표도 보여주나요?", answer: "현재는 요약형입니다. 필요하면 월별 테이블 버전으로 확장할 수 있습니다." },
      { question: "원금균등도 가능한가요?", answer: "별도 대출 이자 계산기에서 상환방식 비교를 지원하고 있습니다." }
    ],
    calculate(values) {
      const months = values.years * 12;
      const monthlyPayment = monthlyLoanPayment(values.principal, values.rate, values.years);
      const monthlyRate = values.rate / 100 / 12;
      const firstInterest = values.principal * monthlyRate;
      const firstPrincipal = monthlyPayment - firstInterest;
      const totalPayment = monthlyPayment * months;
      const totalInterest = totalPayment - values.principal;
      const lastMonthPrincipal = monthlyPayment / (1 + monthlyRate);
      return {
        headline: formatWon(monthlyPayment),
        subline: `총 상환액 ${formatWon(totalPayment)} · 총 이자 ${formatWon(totalInterest)}`,
        rows: [
          { label: "월 상환액", value: formatWon(monthlyPayment), tone: "strong" },
          { label: "첫 달 이자", value: formatWon(firstInterest) },
          { label: "첫 달 원금", value: formatWon(firstPrincipal) },
          { label: "총 이자", value: formatWon(totalInterest), tone: "strong" },
          { label: "말기 원금 비중(참고)", value: formatWon(lastMonthPrincipal) }
        ],
        chart: [
          { name: "원금", value: values.principal },
          { name: "총이자", value: totalInterest },
          { name: "총상환", value: totalPayment }
        ]
      };
    }
  },
  {
    slug: "youth-future-savings",
    title: "청년미래적금 계산기",
    description: "월 납입액, 가입 유형, 예상 금리를 입력해 청년미래적금 3년 만기 예상 수령액을 계산합니다.",
    category: "금융",
    keywords: ["청년미래적금 계산기", "청년미래적금", "정부기여금", "청년 적금", "청년 자산형성"],
    badge: "3년 만기·정부기여금",
    audience: "청년미래적금 가입 전 월 납입액과 정부기여금을 미리 비교하려는 사용자",
    fields: [
      { name: "monthlyDeposit", label: "월 납입액", type: "number", unit: "원", min: 1000, max: 500000, step: 1000, defaultValue: 500000 },
      {
        name: "planType",
        label: "가입 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "일반형 6%", value: 6 },
          { label: "우대형 12%", value: 12 }
        ]
      },
      { name: "annualRate", label: "예상 연 이율", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 4 },
      { name: "months", label: "납입 개월 수", type: "number", unit: "개월", min: 1, max: 36, step: 1, defaultValue: 36 }
    ],
    guideTitle: "청년미래적금 계산 기준",
    guide: [
      "청년미래적금은 2026년 신설된 3년 만기 자유적립식 정책 금융상품으로, 월 납입한도 50만원과 이자소득 비과세 구조를 전제로 계산합니다.",
      "정부기여금은 일반형 납입액의 6%, 우대형 납입액의 12%로 단순 추정합니다. 실제 가입 유형은 개인소득, 가구소득, 중소기업 재직, 소상공인 요건 등에 따라 달라질 수 있습니다.",
      "예상 이자는 월말 납입 후 월복리로 적립되는 간이 방식입니다. 은행별 금리, 우대금리, 중도해지, 가입 시점에 따라 실제 만기 수령액은 달라질 수 있습니다."
    ],
    checkpoints: [
      "월 납입한도는 50만원으로 제한해 계산합니다.",
      "정부기여금은 6% 또는 12% 매칭으로 추정합니다.",
      "가입 자격과 기여금 유형은 실제 신청 시 금융기관·서민금융진흥원 기준을 확인해야 합니다."
    ],
    faqs: [
      { question: "청년도약계좌와 같은 상품인가요?", answer: "아니요. 청년미래적금은 2026년 신설된 별도 상품으로, 3년 만기와 월 50만원 한도 구조가 핵심입니다." },
      { question: "우대형은 누구나 받을 수 있나요?", answer: "아니요. 중소기업 재직, 소득, 가구소득 등 별도 요건을 충족해야 할 수 있습니다. 계산기는 금액 비교용입니다." }
    ],
    calculate(values) {
      const months = Math.min(Math.max(Math.floor(values.months), 1), 36);
      const monthlyDeposit = Math.min(Math.max(values.monthlyDeposit, 0), 500000);
      const matchRate = values.planType / 100;
      const monthlyRate = values.annualRate / 100 / 12;
      const principal = monthlyDeposit * months;
      const governmentContribution = principal * matchRate;
      const maturityPrincipal = monthlyRate > 0
        ? monthlyDeposit * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
        : principal;
      const estimatedInterest = Math.max(maturityPrincipal - principal, 0);
      const total = principal + governmentContribution + estimatedInterest;

      return {
        headline: formatWon(total),
        subline: `${months}개월 납입 · 정부기여금 ${formatWon(governmentContribution)} · 예상 이자 ${formatWon(estimatedInterest)}`,
        rows: [
          { label: "월 납입액", value: formatWon(monthlyDeposit), tone: "strong" },
          { label: "납입 원금", value: formatWon(principal), tone: "strong" },
          { label: "정부기여금", value: formatWon(governmentContribution), tone: "strong" },
          { label: "예상 이자", value: formatWon(estimatedInterest) },
          { label: "예상 만기 수령액", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "납입원금", value: principal },
          { name: "정부기여금", value: governmentContribution },
          { name: "예상이자", value: estimatedInterest }
        ]
      };
    }
  },
  {
    slug: "youth-leap-account",
    title: "청년도약계좌 계산기",
    description: "월 납입액과 소득구간을 기준으로 청년도약계좌 정부기여금과 만기 누적 납입액을 계산합니다.",
    category: "금융",
    keywords: ["청년도약계좌 계산기", "정부기여금", "청년 자산형성"],
    badge: "2026-08-27 기준 운영 종료 상품",
    audience: "기존 청년도약계좌 가입자, 정책상품 비교 사용자",
    fields: [
      { name: "monthlyDeposit", label: "월 납입액", type: "number", unit: "원", min: 1000, max: 700000, step: 1000, defaultValue: 700000 },
      {
        name: "incomeBand",
        label: "소득 구간",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "총급여 2,400만원 이하", value: 0 },
          { label: "총급여 3,600만원 이하", value: 1 },
          { label: "총급여 4,800만원 이하", value: 2 },
          { label: "총급여 6,000만원 이하", value: 3 },
          { label: "총급여 7,500만원 이하", value: 4 }
        ]
      }
    ],
    guideTitle: "청년도약계좌 계산 기준",
    guide: [
      "서민금융진흥원 청년도약계좌 안내 기준으로, 2026년 8월 27일 현재 이 상품은 신규 가입이 종료되었지만 기존 가입자는 만기까지 정부기여금과 비과세 혜택을 유지할 수 있습니다.",
      "정부기여금 구조는 2025년 1월 납입분부터 적용된 구간별 지급표를 기준으로 계산했습니다. 총급여 2,400만원 이하 구간은 월 최대 3만3천원, 3,600만원 이하 2만9천원, 4,800만원 이하 2만5,200원, 6,000만원 이하 2만1천원까지 가능합니다.",
      "이 계산기는 은행 이자와 우대금리를 제외한 본인 납입금과 정부기여금 누계만 보여줍니다."
    ],
    checkpoints: [
      "2026년 8월 27일 기준 신규가입 종료 상품입니다.",
      "현재 계산기는 정부기여금과 납입원금 누계 중심입니다.",
      "실제 만기수령액은 은행금리와 우대금리에 따라 더 커질 수 있습니다."
    ],
    faqs: [
      { question: "지금 신규로 가입할 수 있나요?", answer: "아니요. 2026년 8월 27일 기준 청년도약계좌 신규가입은 종료된 상태입니다." },
      { question: "월 70만원을 꼭 넣어야 하나요?", answer: "아니요. 자유 적립이지만, 정부기여금은 소득구간별 지급 구조에 따라 달라집니다." }
    ],
    calculate(values) {
      const monthlyGov = youthLeapMonthlyContribution(values.monthlyDeposit, values.incomeBand);
      const principal60 = values.monthlyDeposit * 60;
      const gov60 = monthlyGov * 60;
      const total = principal60 + gov60;
      return {
        headline: formatWon(total),
        subline: `5년 납입원금 ${formatWon(principal60)} · 정부기여금 ${formatWon(gov60)}`,
        rows: [
          { label: "월 납입액", value: formatWon(values.monthlyDeposit) },
          { label: "월 정부기여금", value: formatWon(monthlyGov), tone: "strong" },
          { label: "5년 납입원금", value: formatWon(principal60) },
          { label: "5년 정부기여금", value: formatWon(gov60), tone: "strong" },
          { label: "원금+기여금 합계", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "납입원금", value: principal60 },
          { name: "정부기여금", value: gov60 },
          { name: "합계", value: total }
        ]
      };
    }
  },
  {
    slug: "earned-income-tax-credit",
    title: "근로장려금 계산기",
    description: "가구 유형과 연간 총소득을 입력해 근로장려금 예상 지급액을 간이 계산합니다.",
    category: "세금",
    keywords: ["근로장려금 계산기", "EITC 계산기", "근로장려금 지급액", "근로장려금 소득요건", "장려금 계산"],
    badge: "가구유형별 간이 산정",
    audience: "근로장려금 신청 전 예상 지급액과 소득 구간을 확인하려는 사용자",
    fields: [
      {
        name: "householdType",
        label: "가구 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "단독가구", value: 0 },
          { label: "홑벌이가구", value: 1 },
          { label: "맞벌이가구", value: 2 }
        ]
      },
      { name: "annualIncome", label: "연간 총소득", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 18000000 },
      { name: "assetReduction", label: "재산요건 감액률", type: "number", unit: "%", min: 0, max: 100, step: 5, defaultValue: 0 }
    ],
    guideTitle: "근로장려금 계산 기준",
    guide: [
      "근로장려금은 가구 유형, 총소득, 재산요건, 근로·사업·종교인 소득 여부 등에 따라 지급액이 달라집니다.",
      "이 계산기는 가구 유형별 최대지급액과 총소득 구간을 단순화한 간이 산식입니다. 재산요건, 부양자녀, 사업소득 업종별 조정률, 반기 신청 정산 등 실제 심사 요소는 모두 반영하지 않습니다.",
      "계산 결과는 신청 가능성을 빠르게 가늠하는 참고값이며, 실제 지급액은 국세청 홈택스 심사 결과를 기준으로 확정됩니다."
    ],
    checkpoints: [
      "총소득 기준을 넘으면 예상 지급액은 0원입니다.",
      "재산요건에 따라 지급액이 감액되거나 제외될 수 있습니다.",
      "반기 신청은 연간 산정액의 일부를 먼저 지급하고 정산하는 구조입니다."
    ],
    faqs: [
      { question: "이 금액이 실제 지급액인가요?", answer: "아니요. 실제 지급액은 국세청이 소득·재산·가구 요건을 심사해 확정합니다." },
      { question: "자녀장려금도 포함되나요?", answer: "아니요. 이 계산기는 근로장려금만 간이 추정합니다." }
    ],
    calculate(values) {
      const configs = [
        { label: "단독가구", maxIncome: 22000000, maxBenefit: 1650000, plateauStart: 4000000, plateauEnd: 9000000 },
        { label: "홑벌이가구", maxIncome: 32000000, maxBenefit: 2850000, plateauStart: 7000000, plateauEnd: 14000000 },
        { label: "맞벌이가구", maxIncome: 44000000, maxBenefit: 3300000, plateauStart: 8000000, plateauEnd: 17000000 }
      ];
      const config = configs[Math.min(Math.max(Math.floor(values.householdType), 0), configs.length - 1)];
      const income = Math.max(values.annualIncome, 0);
      let estimated = 0;
      if (income <= config.plateauStart) {
        estimated = config.plateauStart > 0 ? config.maxBenefit * income / config.plateauStart : 0;
      } else if (income <= config.plateauEnd) {
        estimated = config.maxBenefit;
      } else if (income < config.maxIncome) {
        estimated = config.maxBenefit * (config.maxIncome - income) / (config.maxIncome - config.plateauEnd);
      }
      const reductionRate = Math.min(Math.max(values.assetReduction, 0), 100) / 100;
      const reduced = Math.max(estimated * (1 - reductionRate), 0);

      return {
        headline: formatWon(reduced),
        subline: `${config.label} · 최대지급액 ${formatWon(config.maxBenefit)} · 총소득 ${formatWon(income)}`,
        rows: [
          { label: "가구 유형", value: config.label },
          { label: "연간 총소득", value: formatWon(income), tone: "strong" },
          { label: "소득요건 상한", value: formatWon(config.maxIncome) },
          { label: "감액 전 추정액", value: formatWon(estimated), tone: "strong" },
          { label: "재산요건 감액률", value: formatPercent(values.assetReduction, 0) },
          { label: "예상 근로장려금", value: formatWon(reduced), tone: "strong" }
        ],
        chart: [
          { name: "총소득", value: income },
          { name: "상한", value: config.maxIncome },
          { name: "예상지급", value: reduced }
        ]
      };
    }
  },
  {
    slug: "kpass-refund",
    title: "K-패스 환급 계산기",
    description: "월 대중교통비와 이용 횟수, 이용자 유형을 입력해 K-패스 예상 환급액을 계산합니다.",
    category: "생활",
    keywords: ["K패스 계산기", "K-패스 환급 계산기", "대중교통 환급", "모두의 카드", "교통비 환급"],
    badge: "대중교통비 환급",
    audience: "월 대중교통비에서 K-패스로 얼마나 돌려받을 수 있는지 확인하려는 사용자",
    fields: [
      { name: "monthlyFare", label: "월 대중교통비", type: "number", unit: "원", min: 0, max: 1000000, step: 1000, defaultValue: 80000 },
      { name: "rideCount", label: "월 이용 횟수", type: "number", unit: "회", min: 0, max: 200, step: 1, defaultValue: 40 },
      {
        name: "userType",
        label: "이용자 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "일반 20%", value: 20 },
          { label: "청년·2자녀·어르신 30%", value: 30 },
          { label: "3자녀 이상 50%", value: 50 },
          { label: "저소득층 53.3%", value: 53.3 }
        ]
      },
      {
        name: "firstMonth",
        label: "최초 가입월",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "아니오 - 15회 이상 요건 적용", value: 0 },
          { label: "예 - 15회 미만도 계산", value: 1 }
        ]
      }
    ],
    guideTitle: "K-패스 환급 계산 기준",
    guide: [
      "K-패스는 월 15회 이상 대중교통을 이용하면 이용자 유형별 환급률에 따라 교통비 일부를 다음 달 돌려받는 제도입니다.",
      "기본 환급률은 일반 20%, 청년·2자녀·어르신 30%, 3자녀 이상 50%, 저소득층 53.3% 기준으로 계산합니다.",
      "카드사 실적, 지자체 추가 혜택, 모두의 카드 정액형·플러스형 적용 여부에 따라 실제 환급액은 달라질 수 있습니다."
    ],
    checkpoints: [
      "최초 가입월이 아니면 월 15회 미만 이용 시 기본 환급 대상이 아닐 수 있습니다.",
      "여러 유형에 해당하면 보통 더 높은 환급률을 적용해 비교합니다.",
      "시외버스, KTX 등 일부 교통수단은 환급 대상에서 제외될 수 있습니다."
    ],
    faqs: [
      { question: "15회 미만이면 환급이 없나요?", answer: "일반적으로 월 15회 이상 이용 요건이 있습니다. 최초 가입월은 예외가 적용될 수 있어 선택값으로 반영했습니다." },
      { question: "청년과 다자녀가 중복이면 합산하나요?", answer: "보통 환급률을 합산하지 않고 해당 유형 중 유리한 기준을 적용해 봅니다." }
    ],
    calculate(values) {
      const eligible = values.firstMonth === 1 || values.rideCount >= 15;
      const refundRate = values.userType / 100;
      const refund = eligible ? values.monthlyFare * refundRate : 0;
      const netFare = Math.max(values.monthlyFare - refund, 0);
      const annualRefund = refund * 12;

      return {
        headline: formatWon(refund),
        subline: eligible ? `환급률 ${formatPercent(values.userType, 1)} · 실부담 ${formatWon(netFare)}` : "월 15회 미만으로 기본 환급 요건 확인 필요",
        rows: [
          { label: "월 대중교통비", value: formatWon(values.monthlyFare), tone: "strong" },
          { label: "월 이용 횟수", value: `${Math.floor(values.rideCount).toLocaleString("ko-KR")}회` },
          { label: "적용 환급률", value: formatPercent(values.userType, 1), tone: "strong" },
          { label: "예상 월 환급액", value: formatWon(refund), tone: "strong" },
          { label: "환급 후 실부담", value: formatWon(netFare) },
          { label: "연 환급 환산", value: formatWon(annualRefund) }
        ],
        chart: [
          { name: "실부담", value: netFare },
          { name: "환급액", value: refund },
          { name: "월교통비", value: values.monthlyFare }
        ]
      };
    }
  },
  {
    slug: "childbirth-grant",
    title: "출산 지원금 계산기",
    description: "출생 순위, 현재 개월 수, 지자체 지원금을 입력해 첫만남이용권·부모급여·아동수당 예상액을 계산합니다.",
    category: "생활",
    keywords: ["출산 지원금 계산기", "첫만남이용권", "부모급여", "아동수당", "육아 지원금"],
    badge: "전국 공통 지원금",
    audience: "출산 후 받을 수 있는 전국 공통 양육 지원금을 한 번에 확인하려는 보호자",
    fields: [
      {
        name: "birthOrder",
        label: "출생 순위",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "첫째", value: 1 },
          { label: "둘째 이상", value: 2 }
        ]
      },
      { name: "childAgeMonths", label: "현재 아동 개월 수", type: "number", unit: "개월", min: 0, max: 120, step: 1, defaultValue: 0 },
      { name: "localGrant", label: "지자체 출산지원금", type: "number", unit: "원", min: 0, max: 50000000, step: 100000, defaultValue: 0 },
      {
        name: "includeAlreadyPaid",
        label: "이미 받은 금액 포함",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "남은 기간만 계산", value: 0 },
          { label: "출생부터 누적 계산", value: 1 }
        ]
      }
    ],
    guideTitle: "출산 지원금 계산 기준",
    guide: [
      "전국 공통 지원금인 첫만남이용권, 부모급여, 아동수당을 중심으로 계산합니다. 지자체 출산축하금은 지역마다 달라 직접 입력하도록 했습니다.",
      "첫만남이용권은 첫째 200만원, 둘째 이상 300만원으로 계산합니다. 부모급여는 만 0세 월 100만원, 만 1세 월 50만원으로 계산합니다.",
      "아동수당은 월 10만원으로 계산하며, 현재 화면은 만 8세 미만 96개월 기준의 일반적인 구조를 사용합니다. 제도 변경이나 지역 추가 지급은 별도 확인이 필요합니다."
    ],
    checkpoints: [
      "지자체 지원금은 거주지, 출생순위, 전입 조건에 따라 크게 달라집니다.",
      "어린이집 이용 시 부모급여 일부가 보육료 바우처로 지급될 수 있습니다.",
      "첫만남이용권은 출생 직후 1회성 바우처로 보는 것이 자연스럽습니다."
    ],
    faqs: [
      { question: "지자체 출산지원금도 자동 반영되나요?", answer: "아니요. 지역별 차이가 커서 직접 입력하도록 했습니다." },
      { question: "어린이집에 다니면 부모급여 현금이 줄어드나요?", answer: "어린이집 이용 시 보육료 바우처가 우선 지원되고 차액만 현금으로 지급될 수 있습니다. 이 계산기는 총 지원 가치 기준입니다." }
    ],
    calculate(values) {
      const age = Math.min(Math.max(Math.floor(values.childAgeMonths), 0), 120);
      const firstEncounter = values.birthOrder >= 2 ? 3000000 : 2000000;
      const startMonth = values.includeAlreadyPaid === 1 ? 0 : age;
      const monthsUntil = (limit: number) => Math.max(limit - startMonth, 0);
      const parentBenefitMonths0 = Math.max(12 - startMonth, 0);
      const parentBenefitMonths1 = Math.max(Math.min(24, 24) - Math.max(startMonth, 12), 0);
      const parentBenefit = parentBenefitMonths0 * 1000000 + parentBenefitMonths1 * 500000;
      const childAllowance = monthsUntil(96) * 100000;
      const includeVoucher = values.includeAlreadyPaid === 1 || age === 0;
      const voucher = includeVoucher ? firstEncounter : 0;
      const total = voucher + parentBenefit + childAllowance + values.localGrant;

      return {
        headline: formatWon(total),
        subline: `${values.includeAlreadyPaid === 1 ? "출생부터 누적" : "남은 기간"} · 첫만남 ${formatWon(voucher)} · 부모급여 ${formatWon(parentBenefit)}`,
        rows: [
          { label: "첫만남이용권", value: formatWon(voucher), tone: "strong" },
          { label: "부모급여 예상액", value: formatWon(parentBenefit), tone: "strong" },
          { label: "아동수당 예상액", value: formatWon(childAllowance), tone: "strong" },
          { label: "지자체 지원금", value: formatWon(values.localGrant) },
          { label: "예상 지원금 합계", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "첫만남", value: voucher },
          { name: "부모급여", value: parentBenefit },
          { name: "아동수당", value: childAllowance },
          { name: "지자체", value: values.localGrant }
        ]
      };
    }
  },
  {
    slug: "child-support-calculator",
    title: "자녀 양육비 계산기",
    description: "부모의 세전 월소득, 양육자 지정, 자녀 나이를 입력해 2021년 양육비 산정기준표 기준의 표준양육비와 비양육자 분담액을 계산합니다.",
    category: "생활",
    keywords: ["양육비 계산기", "자녀 양육비", "양육비 산정기준표", "이혼 양육비", "비양육자 양육비"],
    badge: "2021 양육비 산정기준표",
    audience: "이혼·별거 후 자녀 양육비 기준액과 부모별 분담액을 가늠하려는 보호자",
    fields: [
      { name: "parentIncome", label: "본인 월소득", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 2500000 },
      { name: "spouseIncome", label: "상대방 월소득", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 3500000 },
      {
        name: "custodian",
        label: "양육자",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "본인이 양육자", value: 0 },
          { label: "상대방이 양육자", value: 1 }
        ]
      },
      {
        name: "childCount",
        label: "자녀 수",
        type: "select",
        defaultValue: 2,
        options: [
          { label: "1명", value: 1 },
          { label: "2명", value: 2 },
          { label: "3명", value: 3 },
          { label: "4명", value: 4 },
          { label: "5명", value: 5 }
        ]
      },
      { name: "childAge1", label: "자녀 1 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 7 },
      { name: "childAge2", label: "자녀 2 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 12 },
      { name: "childAge3", label: "자녀 3 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 4 },
      { name: "childAge4", label: "자녀 4 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 10 },
      { name: "childAge5", label: "자녀 5 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 15 },
      {
        name: "regionType",
        label: "자녀 거주지역",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "기본 - 지역 보정 없음", value: 0 },
          { label: "도시 지역 가산", value: 1 },
          { label: "농어촌 등 감산", value: 2 }
        ]
      },
      {
        name: "childrenAdjustment",
        label: "자녀 수 가감",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "반영 - 1명 가산, 3명 이상 감산", value: 1 },
          { label: "미반영 - 기준표 금액 그대로", value: 0 }
        ]
      }
    ],
    guideTitle: "양육비 산정 기준",
    guide: [
      "참조 링크의 입력 흐름처럼 본인·상대방 월소득, 양육자, 자녀 수와 자녀 나이를 기준으로 계산합니다. 다만 기준표는 로밴드 페이지의 2017년 표가 아니라 서울가정법원이 2021년 12월 22일 공표하고 2022년 3월 1일부터 시행한 2021년 양육비 산정기준표를 사용합니다.",
      "표준양육비는 부모 합산 월 세전소득과 자녀 만 나이 구간이 만나는 칸의 자녀 1인당 월 평균양육비입니다. 부모 합산소득은 근로소득, 사업소득, 임대소득, 이자수입, 정부보조금, 연금 등을 합산한 세전 월 소득으로 봅니다.",
      "비양육자가 지급할 월 양육비는 조정 후 양육비 총액에 비양육자의 소득비율을 곱해 계산합니다. 양육비 산정기준표는 협의나 법원 판단의 참고자료이며 법적 구속력이 있는 확정액은 아닙니다."
    ],
    checkpoints: [
      "만 19세 미만 자녀만 입력하세요. 만 19세 이상은 일반적으로 이 계산 대상에서 제외합니다.",
      "기준표는 양육자녀 2인인 4인 가구 기준입니다. 자녀가 1명이면 가산, 3명 이상이면 감산 요소를 선택적으로 반영했습니다.",
      "고액의 치료비·교육비, 부모의 재산상황, 개인회생, 실제 거주지 물가 등은 최종 협의·재판에서 달라질 수 있습니다."
    ],
    faqs: [
      { question: "계산 결과가 그대로 법원에서 인정되나요?", answer: "아니요. 양육비 산정기준표는 참고 기준입니다. 실제 양육비는 부모의 합의나 법원의 판단에서 재산, 치료비, 교육비, 자녀 복리 등 개별 사정을 반영해 달라질 수 있습니다." },
      { question: "소득이 없는 부모는 부담액이 0원인가요?", answer: "기준표 비율만 적용하면 0원에 가까워질 수 있지만, 해설서의 기본원칙은 부모가 현재 소득이 없더라도 최소한의 양육비를 분담한다는 것입니다." },
      { question: "자녀가 여러 명이면 어떻게 계산하나요?", answer: "각 자녀 나이 구간별 표준양육비를 더한 뒤 자녀 수 보정과 지역 보정을 적용하고, 그 총액을 비양육자의 소득비율로 나눕니다." }
    ],
    calculate(values) {
      const parentIncome = Math.max(values.parentIncome, 0);
      const spouseIncome = Math.max(values.spouseIncome, 0);
      const totalIncome = parentIncome + spouseIncome;
      const incomeBandIndex = childSupportIncomeBandIndex(totalIncome);
      const incomeBand = CHILD_SUPPORT_INCOME_BANDS[incomeBandIndex];
      const childCount = Math.min(Math.max(Math.floor(values.childCount || 1), 1), 5);
      const ages = [values.childAge1, values.childAge2, values.childAge3, values.childAge4, values.childAge5]
        .slice(0, childCount)
        .map((age) => Math.min(Math.max(Math.floor(age), 0), 18));
      const children = ages.map((age, index) => {
        const ageBand = childSupportAgeBand(age);
        const standardAmount = ageBand.amounts[incomeBandIndex];
        return {
          label: `자녀 ${index + 1}`,
          age,
          ageBand: ageBand.label,
          standardAmount,
          minimum: ageBand.minimum
        };
      });
      const standardTotal = children.reduce((sum, child) => sum + child.standardAmount, 0);
      const childCountFactor = childSupportChildrenFactor(childCount, values.childrenAdjustment === 1);
      const regionFactor = childSupportRegionFactor(values.regionType);
      const adjustedTotal = standardTotal * childCountFactor * regionFactor;
      const nonCustodialIncome = values.custodian === 0 ? spouseIncome : parentIncome;
      const custodialLabel = values.custodian === 0 ? "본인" : "상대방";
      const payerLabel = values.custodian === 0 ? "상대방" : "본인";
      const payerRatio = totalIncome > 0 ? nonCustodialIncome / totalIncome : 0;
      const payerAmount = adjustedTotal * payerRatio;
      const payerRatioText = formatPercent(payerRatio * 100, 1);
      const childRows = children.map((child) => ({
        label: `${child.label} (${child.age}세)`,
        value: `${formatWon(child.standardAmount)} · ${child.ageBand}`,
        tone: "strong" as const
      }));

      return {
        headline: formatWon(payerAmount),
        subline: `${payerLabel} 월 예상 분담액 · 소득비율 ${payerRatioText} · 양육자 ${custodialLabel}`,
        rows: [
          { label: "부모 합산 월소득", value: `${formatWon(totalIncome)} (${incomeBand.label})`, tone: "strong" },
          { label: "양육자", value: custodialLabel },
          { label: "비양육자", value: payerLabel, tone: "strong" },
          { label: "비양육자 소득비율", value: payerRatioText, tone: "strong" },
          ...childRows,
          { label: "표준양육비 합계", value: formatWon(standardTotal), tone: "strong" },
          { label: "자녀 수 보정", value: `× ${formatNumber(childCountFactor, 3)}` },
          { label: "거주지역 보정", value: `× ${formatNumber(regionFactor, 3)}` },
          { label: "조정 후 양육비 총액", value: formatWon(adjustedTotal), tone: "strong" },
          { label: `${payerLabel} 월 지급 추정액`, value: formatWon(payerAmount), tone: "strong" }
        ],
        chart: [
          { name: "표준합계", value: standardTotal },
          { name: "조정총액", value: adjustedTotal },
          { name: "비양육자분담", value: payerAmount },
          { name: "최저합계", value: children.reduce((sum, child) => sum + child.minimum, 0) }
        ]
      };
    }
  },
  {
    slug: "divorce-child-support-calculator",
    title: "이혼 시 양육비 계산기",
    description: "이혼 후 자녀와 함께 지낼 양육자, 부모의 세전 월소득, 자녀 나이와 거주지역을 입력해 예상 이혼 양육비를 계산합니다.",
    category: "생활",
    keywords: ["이혼 양육비 계산기", "이혼 시 양육비", "양육비 계산", "양육비 산정기준표", "서울가정법원 양육비"],
    badge: "이혼 양육비 기준",
    audience: "이혼 협의·조정·소송 전 자녀 양육비 기준액을 미리 확인하려는 보호자",
    fields: [
      {
        name: "selfGender",
        label: "본인 성별",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "남자", value: 0 },
          { label: "여자", value: 1 }
        ]
      },
      { name: "parentIncome", label: "본인 월소득", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 2500000 },
      { name: "spouseIncome", label: "배우자 월소득", type: "number", unit: "원", min: 0, max: 100000000, step: 100000, defaultValue: 3500000 },
      {
        name: "custodian",
        label: "이혼 후 자녀와 함께 지내는 사람",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "본인", value: 0 },
          { label: "배우자", value: 1 }
        ]
      },
      {
        name: "regionType",
        label: "자녀 거주지역",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "도시", value: 1 },
          { label: "농어촌", value: 2 },
          { label: "지역 보정 없음", value: 0 }
        ]
      },
      {
        name: "childCount",
        label: "자녀 수",
        type: "select",
        defaultValue: 2,
        options: [
          { label: "1명", value: 1 },
          { label: "2명", value: 2 },
          { label: "3명", value: 3 },
          { label: "4명", value: 4 },
          { label: "5명", value: 5 }
        ]
      },
      { name: "childAge1", label: "자녀 1 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 7 },
      { name: "childAge2", label: "자녀 2 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 12 },
      { name: "childAge3", label: "자녀 3 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 4 },
      { name: "childAge4", label: "자녀 4 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 10 },
      { name: "childAge5", label: "자녀 5 만 나이", type: "number", unit: "세", min: 0, max: 18, step: 1, defaultValue: 15 },
      {
        name: "childrenAdjustment",
        label: "자녀 수 가감",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "반영", value: 1 },
          { label: "미반영", value: 0 }
        ]
      }
    ],
    guideTitle: "이혼 양육비 계산 기준",
    guide: [
      "참조한 대륜 이혼 양육비 계산기처럼 본인의 성별, 이혼 후 자녀와 함께 지낼 사람, 자녀 거주지역, 자녀 수와 나이를 차례로 입력하도록 구성했습니다.",
      "계산 기준은 2021 서울가정법원 양육비 산정기준표입니다. 부모 합산 세전 월소득과 자녀 만 나이 구간이 만나는 표준양육비를 자녀별로 더합니다.",
      "월 예상 양육비는 조정 후 양육비 총액에 비양육자의 소득비율을 곱해 계산합니다. 실제 협의·조정·재판에서는 재산상황, 특별한 교육비·치료비, 자녀 복리 등이 추가로 반영될 수 있습니다."
    ],
    checkpoints: [
      "소득은 세후 실수령액이 아니라 세전 월소득 기준으로 입력하는 것이 기준표 취지에 가깝습니다.",
      "도시·농어촌 거주지역 선택은 가산·감산 요소로 반영됩니다.",
      "성별은 상담 흐름을 맞추기 위한 입력이며, 현재 금액 산정 자체에는 영향을 주지 않습니다."
    ],
    faqs: [
      { question: "이혼 양육비는 누가 지급하나요?", answer: "일반적으로 자녀와 함께 살지 않는 비양육자가 양육자에게 지급하는 구조로 계산합니다. 이 계산기는 선택한 양육자를 기준으로 비양육자의 소득비율을 적용합니다." },
      { question: "대륜 계산기와 같은 방식인가요?", answer: "입력 흐름은 참조했지만, 현재 페이지는 2021 서울가정법원 양육비 산정기준표의 표준양육비와 소득비율, 거주지역 보정을 적용해 산출합니다." },
      { question: "결과 금액이 법원에서 그대로 확정되나요?", answer: "아니요. 산정기준표는 참고 기준입니다. 실제 금액은 부모의 합의나 법원 판단에서 개별 사정에 따라 달라질 수 있습니다." }
    ],
    calculate(values) {
      const parentIncome = Math.max(values.parentIncome, 0);
      const spouseIncome = Math.max(values.spouseIncome, 0);
      const totalIncome = parentIncome + spouseIncome;
      const incomeBandIndex = childSupportIncomeBandIndex(totalIncome);
      const incomeBand = CHILD_SUPPORT_INCOME_BANDS[incomeBandIndex];
      const childCount = Math.min(Math.max(Math.floor(values.childCount || 1), 1), 5);
      const ages = [values.childAge1, values.childAge2, values.childAge3, values.childAge4, values.childAge5]
        .slice(0, childCount)
        .map((age) => Math.min(Math.max(Math.floor(age), 0), 18));
      const children = ages.map((age, index) => {
        const ageBand = childSupportAgeBand(age);
        const standardAmount = ageBand.amounts[incomeBandIndex];
        return {
          label: `자녀 ${index + 1}`,
          age,
          ageBand: ageBand.label,
          standardAmount,
          minimum: ageBand.minimum
        };
      });
      const standardTotal = children.reduce((sum, child) => sum + child.standardAmount, 0);
      const childCountFactor = childSupportChildrenFactor(childCount, values.childrenAdjustment === 1);
      const regionFactor = childSupportRegionFactor(values.regionType);
      const adjustedTotal = standardTotal * childCountFactor * regionFactor;
      const nonCustodialIncome = values.custodian === 0 ? spouseIncome : parentIncome;
      const custodialLabel = values.custodian === 0 ? "본인" : "배우자";
      const payerLabel = values.custodian === 0 ? "배우자" : "본인";
      const payerRatio = totalIncome > 0 ? nonCustodialIncome / totalIncome : 0;
      const payerAmount = adjustedTotal * payerRatio;
      const payerRatioText = formatPercent(payerRatio * 100, 1);
      const genderLabel = values.selfGender === 1 ? "여자" : "남자";
      const regionLabel = values.regionType === 1 ? "도시" : values.regionType === 2 ? "농어촌" : "지역 보정 없음";
      const childRows = children.map((child) => ({
        label: `${child.label} (${child.age}세)`,
        value: `${formatWon(child.standardAmount)} · ${child.ageBand}`,
        tone: "strong" as const
      }));

      return {
        headline: formatWon(payerAmount),
        subline: `${payerLabel} 월 예상 양육비 · 소득비율 ${payerRatioText} · ${regionLabel}`,
        rows: [
          { label: "본인 성별", value: genderLabel },
          { label: "부모 합산 월소득", value: `${formatWon(totalIncome)} (${incomeBand.label})`, tone: "strong" },
          { label: "이혼 후 양육자", value: custodialLabel, tone: "strong" },
          { label: "양육비 지급 예상자", value: payerLabel, tone: "strong" },
          { label: "비양육자 소득비율", value: payerRatioText, tone: "strong" },
          { label: "자녀 거주지역", value: regionLabel },
          ...childRows,
          { label: "표준양육비 합계", value: formatWon(standardTotal), tone: "strong" },
          { label: "자녀 수 보정", value: `× ${formatNumber(childCountFactor, 3)}` },
          { label: "거주지역 보정", value: `× ${formatNumber(regionFactor, 3)}` },
          { label: "조정 후 양육비 총액", value: formatWon(adjustedTotal), tone: "strong" },
          { label: `${payerLabel} 월 지급 추정액`, value: formatWon(payerAmount), tone: "strong" }
        ],
        chart: [
          { name: "표준합계", value: standardTotal },
          { name: "조정총액", value: adjustedTotal },
          { name: "월예상양육비", value: payerAmount },
          { name: "최저합계", value: children.reduce((sum, child) => sum + child.minimum, 0) }
        ]
      };
    }
  },
  {
    slug: "isa-tax",
    title: "ISA 절세 계산기",
    description: "ISA 계좌 이익과 소득구간에 따라 비과세 한도와 초과분 9% 분리과세 효과를 계산합니다.",
    category: "금융",
    keywords: ["ISA 계산기", "ISA 비과세", "ISA 절세"],
    badge: "2026.01.01 조세특례제한법 기준",
    audience: "투자자, 절세 상품 비교 사용자",
    fields: [
      { name: "profit", label: "계좌 내 이익", type: "number", unit: "원", min: 0, max: 1000000000, step: 10000, defaultValue: 5000000 },
      {
        name: "taxBand",
        label: "비과세 구간",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "총급여 5,000만원 이하 등 400만원 한도", value: 0 },
          { label: "그 외 일반형 200만원 한도", value: 1 }
        ]
      }
    ],
    guideTitle: "ISA 절세 계산 기준",
    guide: [
      "2026년 1월 1일 시행 조세특례제한법 제91조의18 기준으로 ISA에서 발생한 이자·배당소득은 일정 한도까지 비과세되고, 초과분은 9% 분리과세가 적용됩니다.",
      "비과세 한도는 총급여 5천만원 이하 등 일정 요건을 충족하는 경우 400만원, 일반형은 200만원으로 계산했습니다.",
      "이 계산기는 일반 과세 15.4%와 ISA 9% 분리과세를 단순 비교해 절세 차이를 보여줍니다."
    ],
    checkpoints: [
      "현재 계산기는 계좌 내 이익 기준입니다.",
      "비과세 한도 초과분은 9% 분리과세로 계산합니다.",
      "실제 가입 자격과 세부 요건은 계좌 개설 시점 기준 확인이 필요합니다."
    ],
    faqs: [
      { question: "초과분은 완전 비과세인가요?", answer: "아니요. 비과세 한도를 넘는 이익은 9% 분리과세가 적용됩니다." },
      { question: "일반 과세와 비교하면 얼마나 절세되나요?", answer: "현재 계산기는 일반 과세 15.4%와 ISA 적용세액을 비교해 절세 차이를 보여줍니다." }
    ],
    calculate(values) {
      const taxFreeLimit = values.taxBand === 0 ? 4000000 : 2000000;
      const taxableProfit = Math.max(values.profit - taxFreeLimit, 0);
      const isaTax = taxableProfit * 0.09;
      const normalTax = values.profit * 0.154;
      const savedTax = Math.max(normalTax - isaTax, 0);
      return {
        headline: formatWon(savedTax),
        subline: `ISA 세액 ${formatWon(isaTax)} vs 일반과세 ${formatWon(normalTax)}`,
        rows: [
          { label: "계좌 이익", value: formatWon(values.profit) },
          { label: "비과세 한도", value: formatWon(taxFreeLimit) },
          { label: "초과 과세대상", value: formatWon(taxableProfit) },
          { label: "ISA 적용세액", value: formatWon(isaTax), tone: "strong" },
          { label: "예상 절세효과", value: formatWon(savedTax), tone: "strong" }
        ],
        chart: [
          { name: "이익", value: values.profit },
          { name: "ISA세액", value: isaTax },
          { name: "절세", value: savedTax }
        ]
      };
    }
  },
  {
    slug: "card-installment",
    title: "카드 할부 계산기",
    description: "결제금액, 개월 수, 할부 수수료율을 기준으로 월 납부액과 총 수수료를 계산합니다.",
    category: "금융",
    keywords: ["카드 할부 계산기", "할부 수수료", "월 납부액"],
    badge: "할부 비용 추정",
    audience: "고액 결제 사용자, 카드 비용 비교 사용자",
    fields: [
      { name: "purchaseAmount", label: "결제금액", type: "number", unit: "원", min: 0, max: 100000000, step: 1000, defaultValue: 1200000 },
      { name: "months", label: "할부 개월 수", type: "number", unit: "개월", min: 2, max: 36, step: 1, defaultValue: 12 },
      { name: "annualFeeRate", label: "연 할부 수수료율", type: "number", unit: "%", min: 0, max: 30, step: 0.1, defaultValue: 11.5 }
    ],
    guideTitle: "카드 할부 계산 기준",
    guide: [
      "카드 할부는 원금에 할부 수수료가 붙는 구조라 일시불보다 총 부담액이 커질 수 있습니다.",
      "이 계산기는 할부 수수료율을 연 기준으로 보고 월 단위 균등 상환처럼 단순 환산해 월 납부액과 총 수수료를 계산합니다.",
      "실제 카드사별 수수료율, 무이자 행사, 부분무이자 구조는 카드사 정책에 따라 다릅니다."
    ],
    checkpoints: [
      "무이자 행사면 수수료가 0일 수 있습니다.",
      "부분무이자는 카드사 부담/가맹점 부담 구조를 따로 봐야 합니다.",
      "고액 결제는 할부 편의보다 총 비용을 같이 봐야 합니다."
    ],
    faqs: [
      { question: "실제 청구액과 왜 다를 수 있나요?", answer: "카드사별 계산일수, 행사 적용, 수수료율 차이 때문입니다." },
      { question: "무이자 할부도 입력할 수 있나요?", answer: "네. 수수료율을 0으로 넣으면 됩니다." }
    ],
    calculate(values) {
      const monthlyRate = values.annualFeeRate / 100 / 12;
      const totalFee = values.purchaseAmount * monthlyRate * values.months;
      const total = values.purchaseAmount + totalFee;
      const monthly = values.months > 0 ? total / values.months : 0;
      return {
        headline: formatWon(monthly),
        subline: `총 수수료 ${formatWon(totalFee)} · 총 납부액 ${formatWon(total)}`,
        rows: [
          { label: "결제금액", value: formatWon(values.purchaseAmount) },
          { label: "총 수수료", value: formatWon(totalFee), tone: "strong" },
          { label: "총 납부액", value: formatWon(total) },
          { label: "월 납부액", value: formatWon(monthly), tone: "strong" }
        ],
        chart: [
          { name: "원금", value: values.purchaseAmount },
          { name: "수수료", value: totalFee },
          { name: "총액", value: total }
        ]
      };
    }
  },
  {
    slug: "speed-distance-calculator",
    title: "속도 거리 계산기",
    description: "거리, 속도, 시간 중 두 값을 입력해 나머지 값을 계산하고 km/h, m/s, 페이스까지 함께 변환합니다.",
    category: "생활",
    keywords: ["속도 거리 계산기", "속도 계산기", "거리 시간 계산", "평균속도 계산", "이동시간 계산"],
    badge: "속도·거리·시간",
    audience: "운전, 여행, 러닝, 물리 문제에서 속도·거리·시간 관계를 빠르게 계산하려는 사용자",
    fields: [
      {
        name: "mode",
        label: "계산 모드",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "거리 계산 - 속도와 시간 입력", value: 0 },
          { label: "속도 계산 - 거리와 시간 입력", value: 1 },
          { label: "시간 계산 - 거리와 속도 입력", value: 2 }
        ]
      },
      { name: "distance", label: "거리", type: "number", unit: "km", min: 0, max: 1000000, step: 0.1, defaultValue: 100 },
      { name: "speed", label: "속도", type: "number", unit: "km/h", min: 0, max: 3000, step: 0.1, defaultValue: 80 },
      { name: "hours", label: "시간", type: "number", unit: "시간", min: 0, max: 10000, step: 1, defaultValue: 1 },
      { name: "minutes", label: "분", type: "number", unit: "분", min: 0, max: 59, step: 1, defaultValue: 30 }
    ],
    guideTitle: "속도·거리·시간 계산 기준",
    guide: [
      "참조한 속도 거리 계산기처럼 거리, 속도, 시간 중 두 값을 입력하면 나머지 하나를 계산합니다.",
      "기본 공식은 거리 = 속도 × 시간, 속도 = 거리 ÷ 시간, 시간 = 거리 ÷ 속도입니다. 현재 계산기는 거리 km, 속도 km/h, 시간은 시간과 분 입력을 기준으로 합니다.",
      "결과에는 km/h, m/s, km당 페이스, 예상 도착 시간 형태를 함께 보여줍니다. 교통 체증, 휴식, 신호 대기, 고도 변화는 반영하지 않은 평균값입니다."
    ],
    checkpoints: [
      "시간은 시간과 분을 합산해 계산합니다. 예를 들어 1시간 30분은 1.5시간입니다.",
      "평균속도는 전체 이동거리와 전체 소요시간 기준입니다.",
      "러닝이나 자전거처럼 페이스가 중요한 경우 km당 시간을 함께 확인하세요."
    ],
    faqs: [
      { question: "거리, 속도, 시간 중 어떤 값을 비워야 하나요?", answer: "현재 화면에서는 계산 모드를 먼저 선택합니다. 거리 계산은 속도와 시간, 속도 계산은 거리와 시간, 시간 계산은 거리와 속도를 사용합니다." },
      { question: "m/s 변환도 되나요?", answer: "네. km/h 결과를 m/s로 변환해 함께 표시합니다. 1km/h는 약 0.2778m/s입니다." },
      { question: "실제 도착 시간과 같나요?", answer: "아니요. 평균속도만 사용하는 단순 계산이라 신호, 정체, 휴식, 경로 조건에 따라 실제 시간은 달라질 수 있습니다." }
    ],
    calculate(values) {
      const mode = Math.min(Math.max(Math.floor(values.mode), 0), 2);
      const inputDistance = Math.max(values.distance, 0);
      const inputSpeed = Math.max(values.speed, 0);
      const inputHours = Math.max(values.hours, 0) + Math.max(values.minutes, 0) / 60;
      const distance = mode === 0 ? inputSpeed * inputHours : inputDistance;
      const speed = mode === 1 ? (inputHours > 0 ? inputDistance / inputHours : 0) : inputSpeed;
      const timeHours = mode === 2 ? (inputSpeed > 0 ? inputDistance / inputSpeed : 0) : inputHours;
      const timeMinutes = timeHours * 60;
      const speedMps = speed * 1000 / 3600;
      const paceMinutes = speed > 0 ? 60 / speed : 0;
      const modeLabel = mode === 0 ? "거리 계산" : mode === 1 ? "속도 계산" : "시간 계산";
      const headline = mode === 0
        ? `${formatNumber(distance, 2)}km`
        : mode === 1
          ? `${formatNumber(speed, 2)}km/h`
          : formatDayLength(timeMinutes);
      const paceLabel = paceMinutes > 0 ? formatDayLength(paceMinutes) : "계산 불가";

      return {
        headline,
        subline: `${modeLabel} · 거리 ${formatNumber(distance, 2)}km · 속도 ${formatNumber(speed, 2)}km/h · 시간 ${formatDayLength(timeMinutes)}`,
        rows: [
          { label: "계산 모드", value: modeLabel, tone: "strong" },
          { label: "거리", value: `${formatNumber(distance, 2)}km`, tone: mode === 0 ? "strong" : undefined },
          { label: "속도", value: `${formatNumber(speed, 2)}km/h`, tone: mode === 1 ? "strong" : undefined },
          { label: "속도 변환", value: `${formatNumber(speedMps, 2)}m/s` },
          { label: "시간", value: formatDayLength(timeMinutes), tone: mode === 2 ? "strong" : undefined },
          { label: "km당 페이스", value: paceLabel },
          { label: "분당 이동거리", value: `${formatNumber(speed / 60, 3)}km` },
          { label: "초당 이동거리", value: `${formatNumber(speedMps, 2)}m` }
        ],
        chart: [
          { name: "거리(km)", value: distance },
          { name: "속도(km/h)", value: speed },
          { name: "시간(분)", value: timeMinutes }
        ]
      };
    }
  },
  {
    slug: "distance-calculator",
    title: "거리 계산기",
    description: "현재 위치를 기준으로 검색한 장소까지의 직선거리와 방향을 계산합니다.",
    category: "생활",
    keywords: ["거리 계산기", "현재 위치 거리", "장소 거리", "직선거리", "위치 검색", "좌표 거리"],
    badge: "현재 위치 기반",
    audience: "주변 목적지까지의 대략적인 거리를 빠르게 확인하는 사용자",
    fields: [],
    guideTitle: "거리 계산 기준",
    guide: [
      "브라우저 위치 권한을 허용하면 현재 위도·경도를 가져오고, 장소 검색 결과의 좌표와 비교해 직선거리를 계산합니다.",
      "거리 계산에는 지구 반지름을 이용한 하버사인 공식을 사용합니다. 실제 이동거리, 도로 경로, 대중교통 시간과는 다를 수 있습니다.",
      "장소 검색은 OpenStreetMap Nominatim 검색 API를 사용하며, 자동완성처럼 매 글자마다 요청하지 않고 검색 버튼을 눌렀을 때만 요청합니다."
    ],
    checkpoints: [
      "현재 위치 권한을 허용해야 내 위치 기준 계산이 가능합니다.",
      "검색 결과가 여러 개이면 주소를 확인하고 원하는 장소를 선택하세요.",
      "결과는 직선거리 기준이므로 실제 길찾기 거리보다 짧게 나올 수 있습니다."
    ],
    faqs: [
      { question: "실제 도로 이동거리인가요?", answer: "아니요. 현재 버전은 두 좌표 사이의 직선거리입니다. 도보·자동차 경로 거리는 도로망과 교통 정보를 별도로 반영해야 합니다." },
      { question: "내 위치 정보가 서버에 저장되나요?", answer: "아니요. 현재 위치 좌표는 브라우저 화면 안에서 거리 계산에만 사용합니다. 장소 검색어는 검색 API 요청에 사용됩니다." }
    ],
    calculate() {
      return {
        headline: "현재 위치 기준 거리",
        subline: "전용 거리 계산기에서 위치를 설정하고 장소를 검색하세요.",
        rows: [
          { label: "지원", value: "현재 위치 가져오기, 장소 검색, 좌표 직접 입력, 직선거리, 방향각", tone: "strong" }
        ],
        chart: []
      };
    }
  },
  {
    slug: "retirement-income-tax",
    title: "퇴직소득세 계산기",
    description: "퇴직급여액과 근속연수를 기준으로 퇴직소득세 산출세액을 계산합니다.",
    category: "금융",
    keywords: ["퇴직소득세 계산기", "퇴직세금", "퇴직금 세금"],
    badge: "국세청 2026 계산 구조 반영",
    audience: "퇴직 예정자, 인사 담당자",
    fields: [
      { name: "retirementPay", label: "퇴직급여액", type: "number", unit: "원", min: 0, max: 5000000000, step: 100000, defaultValue: 100000000 },
      { name: "serviceYears", label: "근속연수", type: "number", unit: "년", min: 1, max: 50, step: 1, defaultValue: 20 }
    ],
    guideTitle: "퇴직소득세 계산 기준",
    guide: [
      "국세청 퇴직소득 계산안내와 2026년 소득세법 제48조 기준을 반영했습니다. 퇴직급여액에서 근속연수공제를 뺀 뒤 환산급여를 계산하고, 환산급여공제와 기본세율을 적용해 산출세액을 계산합니다.",
      "근속연수공제는 5년 이하 연 100만원, 5년 초과 10년 이하 구간은 500만원 + 초과연수×200만원, 10년 초과 20년 이하 구간은 1,500만원 + 초과연수×250만원, 20년 초과는 4,000만원 + 초과연수×300만원 구조입니다.",
      "이 계산기는 지방소득세, 퇴직연금 이연과세, 명예퇴직 특례, 중간정산 이력은 반영하지 않은 단순 산출세액 계산기입니다."
    ],
    checkpoints: [
      "퇴직소득세는 일반 근로소득세와 계산 구조가 다릅니다.",
      "근속연수공제와 환산급여공제가 핵심입니다.",
      "실제 원천징수세액은 이연과세, 기납부세액 등에 따라 달라질 수 있습니다."
    ],
    faqs: [
      { question: "퇴직금 1억원이면 세금이 어느 정도인가요?", answer: "근속연수에 따라 많이 달라집니다. 현재 계산기는 근속연수를 함께 넣어 산출세액을 계산합니다." },
      { question: "지방소득세도 포함되나요?", answer: "아니요. 현재는 퇴직소득세 산출세액 중심입니다." }
    ],
    calculate(values) {
      const years = Math.max(Math.floor(values.serviceYears), 1);
      const serviceDeduction = retirementServiceDeduction(years);
      const convertedSalary = Math.max((values.retirementPay - serviceDeduction) * 12 / years, 0);
      const convertedDeduction = retirementConvertedSalaryDeduction(convertedSalary);
      const taxBase = Math.max(convertedSalary - convertedDeduction, 0);
      const convertedTax = comprehensiveIncomeTax(taxBase);
      const retirementTax = convertedTax / 12 * years;
      return {
        headline: formatWon(retirementTax),
        subline: `환산급여 ${formatWon(convertedSalary)} · 과세표준 ${formatWon(taxBase)}`,
        rows: [
          { label: "근속연수공제", value: formatWon(serviceDeduction) },
          { label: "환산급여", value: formatWon(convertedSalary) },
          { label: "환산급여공제", value: formatWon(convertedDeduction) },
          { label: "과세표준", value: formatWon(taxBase) },
          { label: "퇴직소득세 산출세액", value: formatWon(retirementTax), tone: "strong" }
        ],
        chart: [
          { name: "퇴직급여", value: values.retirementPay },
          { name: "공제합계", value: serviceDeduction + convertedDeduction },
          { name: "세액", value: retirementTax }
        ]
      };
    }
  },
  {
    slug: "savings",
    title: "예금·적금 실수령액 계산기",
    description: "납입액, 기간, 금리, 과세 유형을 입력해 만기 원리금과 세후 이자를 계산합니다.",
    category: "금융",
    keywords: ["적금 계산기", "예금 계산기", "복리 계산기"],
    badge: "세후 수익 중심",
    audience: "저축 계획 사용자, 금융상품 비교 사용자",
    fields: [
      { name: "monthlyDeposit", label: "월 납입액", type: "number", unit: "원", min: 10000, max: 10000000, step: 10000, defaultValue: 500000 },
      { name: "months", label: "기간", type: "number", unit: "개월", min: 1, max: 120, step: 1, defaultValue: 24 },
      { name: "rate", label: "연 이율", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 4.5 },
      {
        name: "taxRate",
        label: "과세 유형",
        type: "select",
        unit: "%",
        defaultValue: 15.4,
        options: [
          { label: "일반과세 15.4%", value: 15.4 },
          { label: "세금우대 9.5%", value: 9.5 },
          { label: "비과세 0%", value: 0 }
        ]
      }
    ],
    guideTitle: "저축상품 세후 수익 계산",
    guide: [
      "예금과 적금은 표시 금리만으로 실수령액을 판단하기 어렵습니다. 적금은 매월 납입한 돈의 예치 기간이 서로 달라 실제 이자가 단순히 총 납입액 × 연이율이 되지 않습니다.",
      "일반 금융상품의 이자소득세는 통상 15.4%가 적용됩니다. ISA, 청년도약계좌, 비과세종합저축 등은 상품 요건과 한도에 따라 비과세 또는 분리과세 혜택이 달라집니다.",
      "이 계산기는 월 납입식 적금을 기준으로 복리 효과를 단순 반영합니다. 은행별 이자 계산 방식, 우대금리 충족 여부, 중도해지 여부에 따라 실제 지급액은 달라질 수 있습니다."
    ],
    checkpoints: [
      "표시 금리보다 과세 후 이자를 봐야 실제 수익이 보입니다.",
      "우대금리 충족 여부에 따라 만기 금액 차이가 크게 날 수 있습니다.",
      "예금과 적금은 자금 투입 시점이 달라 동일 금리여도 결과가 다릅니다."
    ],
    faqs: [
      { question: "예금 계산도 가능한가요?", answer: "목돈 예금은 월 납입액 대신 총액을 1회 납입하는 별도 모드가 필요합니다. 현재 화면은 정기적금 중심입니다." },
      { question: "청년도약계좌 정부기여금도 포함되나요?", answer: "아니요. 현재는 납입액과 이자 과세만 계산합니다. 정부기여금은 소득 구간별로 달라 별도 확장이 필요합니다." }
    ],
    calculate(values) {
      const monthlyRate = values.rate / 100 / 12;
      let balance = new Decimal(0);
      let principal = new Decimal(0);
      for (let i = 0; i < values.months; i += 1) {
        balance = balance.plus(values.monthlyDeposit).mul(1 + monthlyRate);
        principal = principal.plus(values.monthlyDeposit);
      }
      const grossInterest = balance.minus(principal);
      const tax = grossInterest.mul(values.taxRate / 100);
      const afterTax = balance.minus(tax).toNumber();
      return {
        headline: formatWon(afterTax),
        subline: `세후 이자 ${formatWon(grossInterest.minus(tax).toNumber())}`,
        rows: [
          { label: "원금 합계", value: formatWon(principal.toNumber()) },
          { label: "세전 이자", value: formatWon(grossInterest.toNumber()) },
          { label: "이자세", value: formatWon(tax.toNumber()) },
          { label: "만기 실수령액", value: formatWon(afterTax), tone: "strong" }
        ],
        chart: [
          { name: "원금", value: principal.toNumber() },
          { name: "세후이자", value: grossInterest.minus(tax).toNumber() },
          { name: "세금", value: tax.toNumber() }
        ]
      };
    }
  },
  {
    slug: "lightning-strike-probability",
    title: "번개 맞을 확률 계산기",
    description: "기준 연간 피격 확률과 계산 기간, 야외 노출 보정을 입력해 길을 걷다 번개에 맞을 확률을 참고로 계산합니다.",
    category: "생활",
    keywords: ["번개 맞을 확률 계산기", "번개 피격 확률", "길가다 번개 맞을 확률", "번개 확률 계산", "벼락 맞을 확률"],
    badge: "번개 피격 확률",
    audience: "길을 걷거나 야외 활동 중 번개에 맞을 확률을 참고로 확인하려는 사용자",
    fields: [
      {
        name: "annualOddsDenominator",
        label: "기준 연간 확률 분모",
        type: "number",
        unit: "분의 1",
        min: 1,
        max: 1000000000,
        step: 1000,
        defaultValue: 1222000,
        help: "지역·기간별 통계에 맞춰 수정할 수 있습니다. 기본값은 미국 NWS의 과거 추정치입니다."
      },
      {
        name: "years",
        label: "계산 기간",
        type: "number",
        unit: "년",
        min: 1,
        max: 100,
        step: 1,
        defaultValue: 1
      },
      {
        name: "riskMultiplier",
        label: "야외 노출 보정",
        type: "number",
        unit: "배",
        min: 0.1,
        max: 10,
        step: 0.1,
        defaultValue: 1,
        help: "야외 체류·뇌우 노출이 평균보다 적거나 많다고 판단할 때 참고로 조정합니다."
      }
    ],
    guideTitle: "번개 피격 확률 계산 기준",
    guide: [
      "번개 피격 확률은 국가·지역의 뇌우 빈도, 야외 체류 시간, 지형과 행동에 따라 크게 달라집니다. 따라서 이 계산기는 특정 지역의 확정 위험도가 아니라 입력한 기준값을 기간별 확률로 환산하는 참고 도구입니다.",
      "기본 기준값은 미국 국립기상청(NWS)이 2009~2018년 미국 평균 자료로 제시한 연간 약 1/1,222,000 추정치입니다. 한국이나 다른 지역에 그대로 적용할 수 없으므로 지역 통계가 있으면 기준 분모를 바꿔 입력하세요.",
      "계산은 1 - (1 - 연간확률 × 야외노출보정)^기간으로 계산합니다. 실제 뇌우가 발생한 상황에서는 일반적인 연간 평균보다 위험이 훨씬 커질 수 있습니다."
    ],
    checkpoints: [
      "천둥이 들리면 계산 결과와 관계없이 즉시 안전한 건물이나 지붕이 있는 차량으로 이동하세요.",
      "야외에서 나무 아래, 높은 곳, 개방된 공간에 머무르는 행동은 위험을 줄이는 방법이 아닙니다.",
      "이 계산기는 기상 경보나 실시간 위치별 위험도를 제공하지 않습니다."
    ],
    faqs: [
      { question: "길을 걷다가 번개에 맞을 확률은 정확히 계산할 수 있나요?", answer: "개인의 정확한 확률은 지역, 뇌우 빈도, 야외 체류 시간과 행동에 따라 달라 단일 숫자로 확정하기 어렵습니다. 기준값과 노출 보정을 바꿔 참고용으로 확인하세요." },
      { question: "기본값은 어느 지역 기준인가요?", answer: "미국 국립기상청이 2009~2018년 미국 평균 사망·부상 추정치를 바탕으로 제시한 연간 약 1/1,222,000 값입니다. 한국의 공식 지역 통계와는 다를 수 있습니다." },
      { question: "천둥이 들리면 어떻게 해야 하나요?", answer: "즉시 실내의 큰 건물이나 지붕이 있는 차량으로 이동하세요. 미국 국립기상청은 천둥이 들리면 실내로 들어가고, 마지막 천둥 후 30분을 기다리라고 안내합니다." }
    ],
    calculate(values) {
      const denominator = Math.max(1, Math.floor(values.annualOddsDenominator || 1222000));
      const years = Math.max(1, Math.min(100, Math.floor(values.years || 1)));
      const multiplier = Math.max(0.1, Math.min(10, values.riskMultiplier || 1));
      const annualProbability = Math.min(1, multiplier / denominator);
      const periodProbability = 1 - Math.pow(1 - annualProbability, years);
      const remainingProbability = 1 - periodProbability;
      return {
        headline: formatLotteryProbability(periodProbability),
        subline: `${years}년 기준 · 야외 노출 보정 ${multiplier.toFixed(1)}배`,
        rows: [
          { label: "입력 기준 연간 확률", value: `1/${denominator.toLocaleString("ko-KR")}`, tone: "strong" },
          { label: "계산 기간", value: `${years}년` },
          { label: "야외 노출 보정", value: `${multiplier.toFixed(1)}배` },
          { label: "기간 내 피격 확률", value: formatLotteryProbability(periodProbability), tone: "strong" },
          { label: "기간 내 피격되지 않을 확률", value: formatLotteryProbability(remainingProbability) },
          { label: "단순 환산", value: periodProbability > 0 ? `약 ${Math.round(1 / periodProbability).toLocaleString("ko-KR")}분의 1` : "계산 불가" }
        ],
        chart: [
          { name: "피격 확률", value: periodProbability * 100 },
          { name: "피격되지 않을 확률", value: remainingProbability * 100 }
        ]
      };
    }
  },
  {
    slug: "lotto-probability",
    title: "복권 당첨 확률 계산기",
    description: "로또 6/45 게임 수를 입력해 1등부터 5등까지 등수별 당첨 확률과 5등 이상 당첨 확률을 계산합니다.",
    category: "생활",
    keywords: ["복권 당첨 확률 계산기", "로또 당첨 확률", "로또 1등 확률", "로또 2등 확률", "로또 6/45 확률", "복권 확률 계산"],
    badge: "로또 6/45 확률",
    audience: "로또 게임 수에 따른 등수별 당첨 확률과 1등 확률을 확인하려는 사용자",
    fields: [
      {
        name: "games",
        label: "구매 게임 수",
        type: "number",
        unit: "게임",
        min: 1,
        max: 10000,
        step: 1,
        defaultValue: 1,
        help: "로또 6/45 게임을 몇 게임 구매하는지 입력하세요."
      }
    ],
    guideTitle: "로또 6/45 당첨 확률 계산 기준",
    guide: [
      "로또 6/45는 45개 숫자 중 6개를 고르는 조합을 기준으로 계산합니다. 전체 가능한 조합은 8,145,060가지입니다.",
      "1게임 기준으로 1등은 6개 일치, 2등은 5개와 보너스 숫자 일치, 3등은 5개 일치, 4등은 4개 일치, 5등은 3개 일치 조건을 사용합니다.",
      "여러 게임의 확률은 각 게임이 독립적으로 추첨된다고 가정해 ‘한 번 이상 당첨될 확률’로 계산합니다. 같은 조합을 중복 구매하거나 실제 구매 조합이 겹치면 해석이 달라질 수 있습니다."
    ],
    checkpoints: [
      "1등 확률은 1게임 기준 약 814만분의 1입니다.",
      "구매 게임 수가 늘어도 1등 확률이 게임 수만큼 단순히 보장되는 것은 아닙니다.",
      "당첨 확률은 과거 당첨 번호나 번호 패턴으로 높아지지 않습니다."
    ],
    faqs: [
      { question: "로또 1등 확률은 얼마인가요?", answer: "로또 6/45 1게임의 1등 확률은 8,145,060분의 1입니다. 구매 게임 수를 입력하면 한 번 이상 1등에 당첨될 확률로 환산합니다." },
      { question: "10게임을 사면 1등 확률이 10배인가요?", answer: "서로 다른 조합을 구매한다는 단순 가정에서는 1게임보다 높아지지만, 정확한 값은 1-(1-1등확률)^게임수로 계산합니다." },
      { question: "번호를 분석하면 당첨 확률이 올라가나요?", answer: "아니요. 모든 6개 조합은 추첨 전 동일한 확률을 가지므로 특정 번호 패턴이 당첨 확률을 높인다고 볼 수 없습니다." }
    ],
    calculate(values) {
      const games = Math.max(1, Math.min(10000, Math.floor(values.games || 1)));
      const totalCombinations = combination(45, 6);
      const rankCombinations = {
        first: combination(6, 6) * combination(39, 0),
        second: combination(6, 5) * combination(1, 1),
        third: combination(6, 5) * combination(39, 1),
        fourth: combination(6, 4) * combination(39, 2),
        fifth: combination(6, 3) * combination(39, 3)
      };
      const rankProbability = (count: number) => count / totalCombinations;
      const atLeastOnce = (count: number) => 1 - Math.pow(1 - rankProbability(count), games);
      const fifthOrBetter = Object.values(rankCombinations).reduce((sum, count) => sum + count, 0);
      const firstChance = rankProbability(rankCombinations.first);
      return {
        headline: formatLotteryProbability(atLeastOnce(rankCombinations.first)),
        subline: `${games.toLocaleString("ko-KR")}게임 기준 1등 당첨 확률 · 단순 독립 시행 가정`,
        rows: [
          { label: "구매 게임 수", value: `${games.toLocaleString("ko-KR")}게임`, tone: "strong" },
          { label: "1등 당첨 확률", value: `${formatLotteryProbability(atLeastOnce(rankCombinations.first))} (약 ${Math.round(1 / atLeastOnce(rankCombinations.first)).toLocaleString("ko-KR")}분의 1)`, tone: "strong" },
          { label: "2등 당첨 확률", value: formatLotteryProbability(atLeastOnce(rankCombinations.second)) },
          { label: "3등 당첨 확률", value: formatLotteryProbability(atLeastOnce(rankCombinations.third)) },
          { label: "4등 당첨 확률", value: formatLotteryProbability(atLeastOnce(rankCombinations.fourth)) },
          { label: "5등 당첨 확률", value: formatLotteryProbability(atLeastOnce(rankCombinations.fifth)) },
          { label: "5등 이상 당첨 확률", value: formatLotteryProbability(atLeastOnce(fifthOrBetter)), tone: "strong" },
          { label: "1게임 기준 1등 확률", value: `${formatLotteryProbability(firstChance)} (1/${totalCombinations.toLocaleString("ko-KR")})` }
        ],
        chart: [
          { name: "1등", value: atLeastOnce(rankCombinations.first) * 100 },
          { name: "2등", value: atLeastOnce(rankCombinations.second) * 100 },
          { name: "3등", value: atLeastOnce(rankCombinations.third) * 100 },
          { name: "4등", value: atLeastOnce(rankCombinations.fourth) * 100 },
          { name: "5등", value: atLeastOnce(rankCombinations.fifth) * 100 }
        ]
      };
    }
  },
  {
    slug: "lotto-generator",
    title: "로또 세금 계산기",
    description: "로또 당첨금의 기타소득세와 지방소득세를 계산해 예상 실수령액을 확인합니다.",
    category: "세금",
    keywords: ["로또 세금 계산기", "로또 실수령액", "로또 당첨금 세금", "로또 1등 세금", "복권 당첨금 세금"],
    badge: "당첨금 세금",
    audience: "로또 당첨금 실수령액이 궁금한 사용자, 고액 당첨금 세후 금액을 확인하려는 사용자",
    fields: [
      {
        name: "prizeAmount",
        label: "당첨금",
        type: "number",
        unit: "원",
        min: 0,
        step: 10000,
        defaultValue: 1000000000,
        help: "로또 6/45 당첨금 총액을 입력하세요. 5만원 이하는 비과세로 계산합니다."
      }
    ],
    guideTitle: "로또 당첨금 세금 계산 기준",
    guide: [
      "로또 당첨금은 기타소득으로 보며, 5만원 이하는 비과세로 계산합니다. 5만원을 초과하면 3억원 이하 구간은 기타소득세 20%와 지방소득세 2%, 3억원 초과분은 기타소득세 30%와 지방소득세 3%를 적용해 실수령액을 추정합니다.",
      "예를 들어 10억원 당첨금은 3억원까지 22%, 초과 7억원은 33%를 적용하는 방식으로 세금을 나누어 계산합니다. 실제 원천징수와 지급 조건은 회차, 지급 기관, 법령 해석에 따라 달라질 수 있습니다.",
      "실제 지급 단계에서는 당첨금 수령 방식, 관련 법령, 원천징수 처리 기준에 따라 최종 금액이 달라질 수 있으므로 계산 결과는 참고값으로 활용하세요."
    ],
    checkpoints: [
      "5만원 이하는 비과세, 5만원 초과 당첨금은 기타소득세와 지방소득세를 함께 봅니다.",
      "3억원 초과분은 더 높은 세율이 적용되므로 고액 당첨금은 구간별 계산이 중요합니다.",
      "세후 실수령액은 입력한 당첨금에서 예상 세금 합계를 차감해 계산합니다."
    ],
    faqs: [
      { question: "로또 당첨금 세금은 어떻게 계산하나요?", answer: "5만원 초과 당첨금에 대해 3억원 이하 구간은 기타소득세 20%와 지방소득세 2%, 3억원 초과 구간은 기타소득세 30%와 지방소득세 3%를 적용해 추정합니다." },
      { question: "로또 5만원 당첨도 세금이 있나요?", answer: "5만원 이하는 비과세로 보아 세금을 0원으로 계산합니다. 5만원을 초과하면 당첨금 전체를 기준으로 원천징수 세액을 추정합니다." },
      { question: "로또 1등 실수령액도 계산할 수 있나요?", answer: "네. 발표된 당첨금 총액을 입력하면 구간별 세금과 예상 실수령액을 계산할 수 있습니다." },
      { question: "실제 수령액과 차이가 날 수 있나요?", answer: "네. 지급 기관의 원천징수 처리, 법령 변경, 개별 상황에 따라 실제 수령액은 달라질 수 있으므로 참고용으로 확인하세요." }
    ],
    calculate(values) {
      const tax = lotteryTax(values.prizeAmount || 0);
      return {
        headline: formatWon(tax.netPrize),
        subline: `입력 당첨금 ${formatWon(values.prizeAmount || 0)} · 예상 세금 ${formatWon(tax.totalTax)}`,
        rows: [
          { label: "입력 당첨금", value: formatWon(values.prizeAmount || 0), tone: "strong" },
          { label: "과세 대상 금액", value: formatWon(tax.taxable) },
          { label: "3억원 이하 과세 구간", value: formatWon(tax.lowBase) },
          { label: "3억원 초과 과세 구간", value: formatWon(tax.highBase) },
          { label: "기타소득세", value: formatWon(tax.incomeTax), tone: "strong" },
          { label: "지방소득세", value: formatWon(tax.localTax) },
          { label: "예상 세금 합계", value: formatWon(tax.totalTax), tone: "strong" },
          { label: "예상 실수령액", value: formatWon(tax.netPrize), tone: "strong" }
        ],
        chart: [
          { name: "실수령", value: tax.netPrize },
          { name: "기타소득세", value: tax.incomeTax },
          { name: "지방소득세", value: tax.localTax }
        ]
      };
    }
  },
  {
    slug: "cbm-freight",
    title: "CBM 화물 계산기",
    description: "박스 규격과 수량을 입력해 총 CBM, 컨테이너 적재비율, 부피중량을 계산합니다.",
    category: "금융",
    keywords: ["CBM 계산기", "화물 부피 계산", "컨테이너 적재"],
    badge: "물류 부피 산정",
    audience: "수출입 담당자, 이커머스 물류 사용자, 포워더 상담 전 사용자",
    fields: [
      { name: "lengthCm", label: "가로", type: "number", unit: "cm", min: 1, step: 1, defaultValue: 60 },
      { name: "widthCm", label: "세로", type: "number", unit: "cm", min: 1, step: 1, defaultValue: 45 },
      { name: "heightCm", label: "높이", type: "number", unit: "cm", min: 1, step: 1, defaultValue: 40 },
      { name: "quantity", label: "수량", type: "number", unit: "박스", min: 1, step: 1, defaultValue: 120 },
      {
        name: "containerType",
        label: "비교 컨테이너",
        type: "select",
        unit: "CBM",
        defaultValue: 33,
        options: [
          { label: "20ft 컨테이너 (33 CBM)", value: 33 },
          { label: "40ft 컨테이너 (67 CBM)", value: 67 },
          { label: "40ft HQ 컨테이너 (76 CBM)", value: 76 }
        ]
      }
    ],
    guideTitle: "CBM 계산 기준",
    guide: [
      "CBM은 가로×세로×높이를 미터 단위로 환산한 뒤 곱해 구하는 화물 부피입니다. 해상운송과 창고 보관, 컨테이너 적재 계획에서 기본 기준으로 쓰입니다.",
      "이 계산기는 박스 기준 총 CBM과 선택한 컨테이너 용적 대비 점유율, 항공운송에서 자주 쓰는 167kg/CBM 기준 부피중량을 함께 보여줍니다.",
      "실제 적재 가능 수량은 포장 방식, 팔레트 적재, 여유 공간, 통관 서류 조건에 따라 달라질 수 있으므로 포워더 견적 전 1차 추정용으로 쓰는 편이 적합합니다."
    ],
    checkpoints: [
      "입력 단위는 cm이며 결과는 m³ 기준으로 계산됩니다.",
      "부피는 같아도 실제 적재 가능 수량은 팔레트 구조에 따라 달라질 수 있습니다.",
      "항공 부피중량 기준은 운송사마다 다를 수 있으므로 계약 단가를 다시 확인하세요."
    ],
    faqs: [
      { question: "CBM만 맞으면 컨테이너에 다 들어가나요?", answer: "아니요. 실제 적재는 박스 배치, 팔레트, 하중 분산, 컨테이너 내 빈 공간에 따라 차이가 납니다." },
      { question: "항공 부피중량도 같이 보나요?", answer: "네. 참고용으로 167kg/CBM 기준 부피중량을 같이 계산합니다." }
    ],
    calculate(values) {
      const eachCbm = (values.lengthCm / 100) * (values.widthCm / 100) * (values.heightCm / 100);
      const totalCbm = eachCbm * values.quantity;
      const occupancy = values.containerType > 0 ? totalCbm / values.containerType * 100 : 0;
      const remaining = Math.max(values.containerType - totalCbm, 0);
      const volumetricWeight = totalCbm * 167;
      return {
        headline: `${formatNumber(totalCbm, 3)} CBM`,
        subline: `선택 컨테이너 용적의 ${formatPercent(occupancy, 1)} 수준`,
        rows: [
          { label: "박스 1개 CBM", value: `${formatNumber(eachCbm, 3)} m³` },
          { label: "총 수량", value: `${formatNumber(values.quantity)}박스` },
          { label: "총 CBM", value: `${formatNumber(totalCbm, 3)} m³`, tone: "strong" },
          { label: "남은 용적", value: `${formatNumber(remaining, 3)} m³` },
          { label: "부피중량(참고)", value: `${formatNumber(volumetricWeight, 1)}kg` },
          { label: "컨테이너 점유율", value: formatPercent(occupancy, 1), tone: "strong" }
        ],
        chart: [
          { name: "적재부피", value: totalCbm },
          { name: "잔여용적", value: remaining },
          { name: "부피중량", value: volumetricWeight }
        ]
      };
    }
  },
  {
    slug: "subscription-revenue",
    title: "구독/멤버십 수익 계산기",
    description: "구독자 수, 월 구독료, 이탈률, 고정비를 기준으로 MRR, ARR, CLV를 계산합니다.",
    category: "금융",
    keywords: ["MRR 계산기", "ARR 계산기", "구독 수익 계산기"],
    badge: "구독 비즈니스 지표",
    audience: "구독 서비스 운영자, 멤버십 기획자, SaaS 수익성 검토 사용자",
    fields: [
      { name: "subscribers", label: "유료 구독자 수", type: "number", unit: "명", min: 1, step: 1, defaultValue: 850 },
      { name: "monthlyFee", label: "월 구독료", type: "number", unit: "원", min: 0, step: 100, defaultValue: 12900 },
      { name: "churnRate", label: "월 이탈률", type: "number", unit: "%", min: 0.1, max: 50, step: 0.1, defaultValue: 4.5 },
      { name: "grossMarginRate", label: "매출총이익률", type: "number", unit: "%", min: 1, max: 100, step: 0.1, defaultValue: 78 },
      { name: "cac", label: "가입자 1인당 CAC", type: "number", unit: "원", min: 0, step: 1000, defaultValue: 28000 },
      { name: "fixedCost", label: "월 고정비", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 4200000 }
    ],
    guideTitle: "구독 수익 계산 기준",
    guide: [
      "구독형 비즈니스는 단일 월 매출보다 반복매출(MRR), 연환산 반복매출(ARR), 이탈률, 고객생애가치(CLV)를 함께 봐야 구조가 보입니다.",
      "이 계산기는 월 구독자 수와 구독료를 기준으로 MRR과 ARR을 계산하고, 월 이탈률을 이용해 예상 해지 인원과 단순 CLV를 추정합니다.",
      "CLV는 1인당 월 매출×매출총이익률÷월 이탈률로 단순 계산한 값입니다. 실제 사업에서는 환불, 할인, 세금, 결제수수료, 업셀/다운셀, 연간 플랜 비중이 더해집니다."
    ],
    checkpoints: [
      "이탈률이 낮을수록 CLV는 크게 늘어나므로 가정값을 보수적으로 잡는 편이 안전합니다.",
      "MRR이 커도 고정비와 CAC 회수기간이 길면 현금흐름은 나빠질 수 있습니다.",
      "연간 플랜, 기업계약, 무료체험 전환은 별도로 보정해야 실제에 가까워집니다."
    ],
    faqs: [
      { question: "CLV가 왜 크게 나오나요?", answer: "월 이탈률이 낮을수록 고객이 오래 남는다고 가정하기 때문에 1인당 누적 이익 추정치가 크게 보일 수 있습니다." },
      { question: "CAC 회수기간도 보나요?", answer: "네. 1인당 월 매출총이익을 기준으로 CAC를 회수하는 데 걸리는 개월 수를 함께 표시합니다." }
    ],
    calculate(values) {
      const mrr = values.subscribers * values.monthlyFee;
      const arr = mrr * 12;
      const grossProfit = mrr * (values.grossMarginRate / 100);
      const churnedUsers = values.subscribers * (values.churnRate / 100);
      const contributionPerSubscriber = values.monthlyFee * (values.grossMarginRate / 100);
      const clv = values.churnRate > 0 ? contributionPerSubscriber / (values.churnRate / 100) : 0;
      const cacPayback = contributionPerSubscriber > 0 ? values.cac / contributionPerSubscriber : 0;
      const operatingProfit = grossProfit - values.fixedCost;
      return {
        headline: formatWon(mrr),
        subline: `ARR ${formatWon(arr)} · 월 예상 이탈 ${formatNumber(churnedUsers, 1)}명`,
        rows: [
          { label: "월 반복매출 MRR", value: formatWon(mrr), tone: "strong" },
          { label: "연 반복매출 ARR", value: formatWon(arr) },
          { label: "월 예상 이탈 인원", value: `${formatNumber(churnedUsers, 1)}명` },
          { label: "월 매출총이익", value: formatWon(grossProfit) },
          { label: "1인당 추정 CLV", value: formatWon(clv), tone: "strong" },
          { label: "CAC 회수기간", value: `${formatNumber(cacPayback, 1)}개월` },
          { label: "고정비 차감 손익", value: formatWon(operatingProfit), tone: "strong" }
        ],
        chart: [
          { name: "MRR", value: mrr },
          { name: "총이익", value: grossProfit },
          { name: "고정비", value: values.fixedCost }
        ]
      };
    }
  },
  {
    slug: "real-estate-brokerage-fee",
    title: "부동산 중개보수 계산기",
    description: "주택 매매·임대차 거래금액을 기준으로 중개보수 상한요율과 예상 보수를 계산합니다.",
    category: "금융",
    keywords: ["중개보수 계산기", "복비 계산기", "부동산 수수료"],
    badge: "주택 거래 상한요율 기준",
    audience: "주택 매수자, 임차인, 공인중개사 상담 전 사용자",
    fields: [
      {
        name: "transactionType",
        label: "거래 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "주택 매매", value: 0 },
          { label: "주택 임대차", value: 1 }
        ]
      },
      { name: "salePrice", label: "매매가", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 850000000, help: "매매 선택 시 사용합니다." },
      { name: "deposit", label: "보증금", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 300000000, help: "임대차 선택 시 사용합니다." },
      { name: "monthlyRent", label: "월 차임", type: "number", unit: "원", min: 0, step: 10000, defaultValue: 1500000, help: "임대차 선택 시 거래금액 환산에 사용합니다." }
    ],
    guideTitle: "중개보수 계산 기준",
    guide: [
      "국토교통부 부동산거래 전자계약시스템의 2026년 8월 28일 확인 기준을 바탕으로, 주택 매매와 임대차의 상한요율 구간을 적용했습니다.",
      "임대차 거래금액은 전세는 보증금, 월세는 보증금+(월 차임×100)으로 보되 계산값이 5천만원 미만이면 보증금+(월 차임×70) 기준을 적용했습니다.",
      "9억원 이상 매매, 6억원 이상 임대차는 상한요율 범위 안에서 중개의뢰인과 중개업자가 협의해 실제 보수가 달라질 수 있습니다. 이 계산기는 상한 기준 추정용입니다."
    ],
    checkpoints: [
      "현재 계산기는 주택 기준입니다. 상가·토지·오피스텔은 별도 규정이 적용될 수 있습니다.",
      "고가 주택 구간은 실제 협의요율이 상한보다 낮게 정해질 수 있습니다.",
      "부가세 별도 청구 여부와 지역 조례 세부사항은 계약 전에 다시 확인해야 합니다."
    ],
    faqs: [
      { question: "월세 거래금액은 어떻게 계산하나요?", answer: "보증금+(월세×100)을 기본으로 보되, 그 금액이 5천만원 미만이면 보증금+(월세×70)으로 계산합니다." },
      { question: "표시된 금액이 확정 복비인가요?", answer: "아니요. 상한요율 기준 추정치이며 실제 보수는 중개사무소와 협의 결과에 따라 달라질 수 있습니다." }
    ],
    calculate(values) {
      const tradeValue = values.transactionType === 0 ? values.salePrice : rentalTradeValue(values.deposit, values.monthlyRent);
      const terms = housingBrokerageTerms(values.transactionType, tradeValue);
      const rawFee = tradeValue * terms.rate;
      const fee = terms.cap ? Math.min(rawFee, terms.cap) : rawFee;
      return {
        headline: formatWon(fee),
        subline: `${terms.label} · 거래금액 ${formatWon(tradeValue)}`,
        rows: [
          { label: "거래금액", value: formatWon(tradeValue), tone: "strong" },
          { label: "적용 상한요율", value: formatPercent(terms.rate * 100, 2) },
          { label: "요율 계산액", value: formatWon(rawFee) },
          { label: "구간 한도액", value: terms.cap ? formatWon(terms.cap) : "별도 한도 없음" },
          { label: "예상 중개보수", value: formatWon(fee), tone: "strong" }
        ],
        chart: [
          { name: "거래금액", value: tradeValue },
          { name: "중개보수", value: fee },
          { name: "한도기준", value: terms.cap ?? fee }
        ]
      };
    }
  },
  {
    slug: "monthly-home-cost",
    title: "월 주거비 계산기",
    description: "주택 대출 상환액, 연간 보유세, 월 보험료와 관리비를 합산해 예상 월 주거비를 계산합니다.",
    category: "금융",
    keywords: ["월 주거비 계산기", "주택 보유 비용", "집 유지비", "모기지 월 비용"],
    badge: "월 주택 유지비 합산",
    audience: "주택 구입 전 월 고정비를 가늠하려는 예비 구매자와 주택 보유자",
    fields: [
      { name: "monthlyMortgage", label: "월 대출 상환액", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 1500000 },
      { name: "annualHoldingTax", label: "연간 재산세·보유세", type: "number", unit: "원", min: 0, max: 100000000, step: 10000, defaultValue: 1200000 },
      { name: "monthlyInsurance", label: "월 주택 보험료", type: "number", unit: "원", min: 0, max: 10000000, step: 1000, defaultValue: 30000 },
      { name: "monthlyMaintenance", label: "월 관리비", type: "number", unit: "원", min: 0, max: 10000000, step: 1000, defaultValue: 250000 }
    ],
    guideTitle: "월 주거비 계산 기준",
    guide: ["월 대출 상환액과 월 보험료·관리비에 연간 보유세의 12분의 1을 더합니다.", "세금은 직접 입력하거나 재산세·보유세 계산기의 연간 추정 결과를 참고해 입력하세요.", "공과금, 수선비, 취득 비용, 금리 변경은 포함하지 않습니다. 실제 지출은 계약과 주택 상태에 따라 달라질 수 있습니다."],
    checkpoints: ["연간 보유세를 12개월로 나눠 월 비용에 반영합니다.", "관리비와 보험료는 실제 고지서 또는 견적을 기준으로 입력합니다.", "수선비와 공과금은 별도 예산으로 고려하세요."],
    faqs: [
      { question: "연간 보유세는 어떻게 월 비용에 반영하나요?", answer: "입력한 연간 보유세를 12로 나눠 월 주거비에 더합니다." },
      { question: "재산세를 자동으로 불러오나요?", answer: "자동 연동하지 않습니다. 재산세·보유세 계산 결과나 고지서의 연간 금액을 직접 입력하세요." }
    ],
    calculate(values) {
      const taxPerMonth = values.annualHoldingTax / 12;
      const total = values.monthlyMortgage + taxPerMonth + values.monthlyInsurance + values.monthlyMaintenance;
      return {
        headline: formatWon(total),
        subline: "대출 상환액, 월 보험료·관리비와 연간 보유세 월 환산액의 합계입니다.",
        rows: [
          { label: "월 대출 상환액", value: formatWon(values.monthlyMortgage) },
          { label: "월 환산 보유세", value: formatWon(taxPerMonth) },
          { label: "월 주택 보험료", value: formatWon(values.monthlyInsurance) },
          { label: "월 관리비", value: formatWon(values.monthlyMaintenance) },
          { label: "예상 월 주거비", value: formatWon(total), tone: "strong" }
        ],
        chart: [
          { name: "대출 상환", value: values.monthlyMortgage },
          { name: "보유세", value: taxPerMonth },
          { name: "보험료", value: values.monthlyInsurance },
          { name: "관리비", value: values.monthlyMaintenance }
        ]
      };
    }
  },
  {
    slug: "property-tax",
    title: "재산세·보유세 계산기",
    description: "주택 공시가격과 주택 수를 기준으로 재산세와 종합부동산세를 단순 추정합니다.",
    category: "금융",
    keywords: ["재산세 계산기", "보유세 계산기", "종부세 계산기"],
    badge: "2026-08-28 기준 단순 추정",
    audience: "주택 보유자, 세금 점검 사용자, 부동산 비용 검토 사용자",
    fields: [
      { name: "publicPrice", label: "주택 공시가격", type: "number", unit: "원", min: 0, step: 1000000, defaultValue: 1350000000 },
      {
        name: "oneHome",
        label: "1세대 1주택 여부",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "예", value: 1 },
          { label: "아니오", value: 0 }
        ]
      },
      {
        name: "homeCount",
        label: "보유 주택 수",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "1주택", value: 1 },
          { label: "2주택", value: 2 },
          { label: "3주택 이상", value: 3 }
        ]
      }
    ],
    guideTitle: "재산세·보유세 계산 기준",
    guide: [
      "이 계산기는 국세청 종합부동산세 안내와 2026년 8월 28일 기준 공개 세율표를 바탕으로 주택분 재산세와 종합부동산세를 단순 추정합니다.",
      "재산세는 공시가격의 60%를 과세표준으로 보고 주택분 지방세율을 적용했습니다. 종합부동산세는 1세대 1주택 12억원, 그 외 9억원 공제 후 60% 공정시장가액비율을 반영했습니다.",
      "실제 종부세는 공제할 재산세액, 세액공제, 세부담상한, 공동명의 특례, 연령·보유기간 공제에 따라 달라집니다. 따라서 현재 결과는 보수적인 1차 점검용으로 보세요."
    ],
    checkpoints: [
      "현재는 주택분 기준 단순 추정이며 토지·상가·공동명의 특례는 반영하지 않습니다.",
      "종부세는 재산세 상당액 공제 전 추정이라 실제 납부세액보다 높게 보일 수 있습니다.",
      "공시가격과 주택 수가 바뀌면 보유세 추정치도 크게 달라질 수 있습니다."
    ],
    faqs: [
      { question: "종부세가 실제보다 높게 보이는 이유는 무엇인가요?", answer: "현재 계산기는 공제할 재산세액과 각종 세액공제를 차감하기 전 단순 추정치를 보여주기 때문입니다." },
      { question: "1세대 1주택 공제는 반영되나요?", answer: "네. 1세대 1주택 선택 시 종부세 공제금액 12억원 기준을 적용합니다." }
    ],
    calculate(values) {
      const propertyTaxBase = values.publicPrice * 0.6;
      const propertyTax = Math.max(calculateHousingPropertyTax(propertyTaxBase).tax, 0);
      const localEducationTax = propertyTax * 0.2;
      const compDeduction = values.oneHome === 1 ? 1200000000 : 900000000;
      const compTaxBase = Math.max((values.publicPrice - compDeduction) * 0.6, 0);
      const compTax = calculateComprehensiveRealEstateTax(compTaxBase, values.homeCount);
      const totalHoldingTax = propertyTax + localEducationTax + compTax;
      return {
        headline: formatWon(totalHoldingTax),
        subline: `재산세 ${formatWon(propertyTax)} · 종부세 추정 ${formatWon(compTax)}`,
        rows: [
          { label: "재산세 과세표준", value: formatWon(propertyTaxBase) },
          { label: "재산세", value: formatWon(propertyTax), tone: "strong" },
          { label: "지방교육세", value: formatWon(localEducationTax) },
          { label: "종부세 과세표준", value: formatWon(compTaxBase) },
          { label: "종부세 단순 추정", value: formatWon(compTax), tone: "strong" },
          { label: "연간 보유세 합계", value: formatWon(totalHoldingTax), tone: "strong" }
        ],
        chart: [
          { name: "재산세", value: propertyTax },
          { name: "교육세", value: localEducationTax },
          { name: "종부세", value: compTax }
        ]
      };
    }
  },
  {
    slug: "kr-etf",
    title: "국내 ETF 장기투자 계산기",
    description: "초기 투자금, 월 적립금, 기대수익률, 분배금, 총보수와 ETF 세금 유형을 반영해 국내 ETF 장기투자 예상 자산을 계산합니다.",
    category: "금융",
    keywords: ["국내 ETF 계산기", "ETF 장기투자 계산기", "ETF 적립식 투자", "ETF 분배금 세금", "국내상장 ETF 세금"],
    badge: "분배금·세금 반영",
    audience: "국내상장 ETF를 장기 적립식으로 투자할 때 세후 예상 자산과 분배금 영향을 확인하려는 투자자",
    fields: [
      { name: "initialInvestment", label: "초기 투자금", type: "number", unit: "원", min: 0, max: 10000000000, step: 100000, defaultValue: 10000000 },
      { name: "monthlyContribution", label: "월 적립금", type: "number", unit: "원", min: 0, max: 1000000000, step: 10000, defaultValue: 500000 },
      { name: "years", label: "투자 기간", type: "number", unit: "년", min: 1, max: 50, step: 1, defaultValue: 20 },
      { name: "annualReturnRate", label: "연 기대수익률", type: "number", unit: "%", min: -80, max: 80, step: 0.1, defaultValue: 6 },
      { name: "distributionYield", label: "연 분배금 수익률", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 2 },
      { name: "expenseRatio", label: "총보수·기타비용", type: "number", unit: "%", min: 0, max: 5, step: 0.01, defaultValue: 0.2 },
      {
        name: "distributionReinvest",
        label: "분배금 처리",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "세후 분배금 재투자", value: 1 },
          { label: "세후 분배금 현금 수령", value: 0 }
        ]
      },
      {
        name: "etfTaxType",
        label: "ETF 세금 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "국내주식형 ETF", value: 0 },
          { label: "기타 국내상장 ETF", value: 1 }
        ]
      },
      { name: "distributionTaxRate", label: "분배금 배당소득세율", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 15.4 },
      { name: "capitalGainsTaxRate", label: "기타 ETF 매매차익 과세율", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 15.4 },
      { name: "annualStepUpRate", label: "월 적립금 연 증가율", type: "number", unit: "%", min: 0, max: 30, step: 0.5, defaultValue: 0 }
    ],
    guideTitle: "국내 ETF 장기투자 계산 기준",
    guide: [
      "초기 투자금과 매월 말 적립금을 기준으로 ETF 가격 상승, 분배금, 총보수·기타비용을 월 단위로 단순 시뮬레이션합니다.",
      "국내주식형 ETF는 매매차익 과세를 0원으로 보고, 기타 국내상장 ETF는 최종 평가차익에 입력한 과세율을 적용해 단순 추정합니다. 분배금은 ETF 유형과 관계없이 입력한 배당소득세율을 적용합니다.",
      "연금저축, IRP, ISA, 해외 ETF, 금융소득 종합과세, 과표기준가 변동, 실제 분배락과 거래 수수료는 반영하지 않습니다. 투자 판단 전에는 상품 설명서와 최신 세법을 함께 확인하세요."
    ],
    checkpoints: [
      "연 기대수익률은 가격 상승률과 분배금 수익률을 합친 총수익률 가정으로 입력하세요.",
      "분배금을 재투자하면 평가금액이 커지지만, 분배금 세금은 매월 먼저 차감한다고 가정합니다.",
      "국내주식형 ETF와 채권·해외·원자재형 ETF는 매매차익 과세 방식이 달라질 수 있습니다.",
      "장기투자는 수익률보다 납입 지속 가능성과 비용률 차이를 함께 보는 것이 중요합니다."
    ],
    faqs: [
      { question: "국내주식형 ETF도 세금이 없나요?", answer: "매매차익은 일반적으로 비과세로 보지만, 분배금은 배당소득세가 과세될 수 있습니다. 계좌 유형과 상품 구조에 따라 달라질 수 있습니다." },
      { question: "기타 국내상장 ETF는 어떻게 계산하나요?", answer: "이 계산기는 최종 평가차익에서 재투자된 세후 분배금을 제외한 금액을 과세 대상 차익으로 보고 입력한 세율을 적용합니다. 실제 과세표준 기준과는 차이가 날 수 있습니다." },
      { question: "연 기대수익률에는 분배금도 포함하나요?", answer: "네. 총수익률 가정으로 입력하고, 분배금 수익률은 그중 현금으로 발생하는 비중으로 입력하면 가격 상승분과 분배금 효과를 나누어 계산합니다." }
    ],
    calculate(values) {
      const years = Math.max(Math.floor(values.years), 1);
      const months = years * 12;
      const initialInvestment = Math.max(values.initialInvestment, 0);
      const baseMonthlyContribution = Math.max(values.monthlyContribution, 0);
      const totalAnnualReturnRate = values.annualReturnRate / 100;
      const distributionYield = Math.max(values.distributionYield, 0) / 100;
      const priceAnnualReturn = Math.max(totalAnnualReturnRate - distributionYield, -0.95);
      const monthlyPriceReturn = Math.pow(1 + priceAnnualReturn, 1 / 12) - 1;
      const monthlyExpenseRate = Math.max(values.expenseRatio, 0) / 100 / 12;
      const monthlyDistributionRate = distributionYield / 12;
      const distributionTaxRate = Math.max(values.distributionTaxRate, 0) / 100;
      const capitalGainsTaxRate = Math.max(values.capitalGainsTaxRate, 0) / 100;
      const stepUpRate = Math.max(values.annualStepUpRate, 0) / 100;

      let balance = initialInvestment;
      let totalContributions = initialInvestment;
      let grossDistributions = 0;
      let distributionTax = 0;
      let reinvestedDistributions = 0;
      let cashDistributions = 0;
      let expenseCost = 0;
      let currentMonthlyContribution = baseMonthlyContribution;

      for (let month = 1; month <= months; month += 1) {
        if (month > 1 && (month - 1) % 12 === 0) {
          currentMonthlyContribution *= 1 + stepUpRate;
        }

        balance += currentMonthlyContribution;
        totalContributions += currentMonthlyContribution;
        balance *= 1 + monthlyPriceReturn;

        const monthlyExpense = Math.max(balance * monthlyExpenseRate, 0);
        expenseCost += monthlyExpense;
        balance = Math.max(balance - monthlyExpense, 0);

        const grossDistribution = Math.max(balance * monthlyDistributionRate, 0);
        const tax = grossDistribution * distributionTaxRate;
        const netDistribution = grossDistribution - tax;
        grossDistributions += grossDistribution;
        distributionTax += tax;

        if (values.distributionReinvest === 1) {
          balance += netDistribution;
          reinvestedDistributions += netDistribution;
        } else {
          cashDistributions += netDistribution;
        }
      }

      const taxableGainBase = Math.max(balance - totalContributions - reinvestedDistributions, 0);
      const capitalGainsTax = values.etfTaxType === 1 ? taxableGainBase * capitalGainsTaxRate : 0;
      const finalInvestmentValue = Math.max(balance - capitalGainsTax, 0);
      const finalAfterTaxAssets = finalInvestmentValue + cashDistributions;
      const totalProfit = finalAfterTaxAssets - totalContributions;
      const totalReturnRate = totalContributions > 0 ? (totalProfit / totalContributions) * 100 : 0;
      const simpleAnnualizedReturn = totalContributions > 0 && finalAfterTaxAssets > 0
        ? (Math.pow(finalAfterTaxAssets / totalContributions, 1 / years) - 1) * 100
        : 0;

      return {
        headline: `${formatWon(finalAfterTaxAssets)} (${formatPercent(totalReturnRate, 1)})`,
        subline: `총 납입 ${formatWon(totalContributions)} · 세후 손익 ${totalProfit >= 0 ? "+" : ""}${formatWon(totalProfit)}`,
        rows: [
          { label: "세후 총자산", value: formatWon(finalAfterTaxAssets), tone: "strong" },
          { label: "ETF 평가금액", value: formatWon(balance), tone: "strong" },
          { label: "총 투자원금", value: formatWon(totalContributions) },
          { label: "세후 투자손익", value: `${totalProfit >= 0 ? "+" : ""}${formatWon(totalProfit)}`, tone: "strong" },
          { label: "누적 수익률", value: formatPercent(totalReturnRate, 1), tone: "strong" },
          { label: "연환산 참고수익률", value: formatPercent(simpleAnnualizedReturn, 2) },
          { label: "세전 분배금 합계", value: formatWon(grossDistributions) },
          { label: "분배금 세금", value: formatWon(distributionTax) },
          { label: values.distributionReinvest === 1 ? "세후 분배금 재투자" : "세후 분배금 현금", value: formatWon(values.distributionReinvest === 1 ? reinvestedDistributions : cashDistributions), tone: "strong" },
          { label: "총보수·기타비용 추정", value: formatWon(expenseCost) },
          { label: "매매차익 과세 추정", value: formatWon(capitalGainsTax) },
          { label: "마지막 월 적립금", value: formatWon(currentMonthlyContribution) }
        ],
        chart: [
          { name: "투자원금", value: totalContributions },
          { name: "세후손익", value: Math.abs(totalProfit) },
          { name: "분배금세금", value: distributionTax },
          { name: "매매차익세", value: capitalGainsTax }
        ]
      };
    }
  },
  {
    slug: "stock-return",
    title: "주식 수익률 계산기",
    description: "매수단가, 매도단가, 수량, 수수료와 거래세를 반영해 주식 투자 수익금과 수익률을 계산합니다.",
    category: "금융",
    keywords: ["주식 수익률 계산기", "주식 수익 계산", "매도 수익", "주식 수익금", "거래세"],
    badge: "수수료·거래세 반영",
    audience: "국내주식 매매 전후 손익을 빠르게 확인하려는 투자자",
    fields: [
      { name: "buyPrice", label: "매수단가", type: "number", unit: "원", min: 0, max: 10000000, step: 10, defaultValue: 50000 },
      { name: "sellPrice", label: "매도단가", type: "number", unit: "원", min: 0, max: 10000000, step: 10, defaultValue: 58000 },
      { name: "quantity", label: "수량", type: "number", unit: "주", min: 1, max: 1000000, step: 1, defaultValue: 100 },
      { name: "buyFeeRate", label: "매수 수수료율", type: "number", unit: "%", min: 0, max: 1, step: 0.001, defaultValue: 0.015 },
      { name: "sellFeeRate", label: "매도 수수료율", type: "number", unit: "%", min: 0, max: 1, step: 0.001, defaultValue: 0.015 },
      { name: "taxRate", label: "거래세율", type: "number", unit: "%", min: 0, max: 1, step: 0.001, defaultValue: 0.18 }
    ],
    guideTitle: "주식 수익률 계산 기준",
    guide: [
      "주식 수익률은 매도금액에서 매수금액, 수수료, 거래세를 뺀 실제 손익을 매수 총비용으로 나누어 계산합니다.",
      "국내주식은 매도 시 증권거래세 등 매도 관련 비용이 붙을 수 있고, 증권사별 수수료율도 다릅니다. 이 계산기는 입력한 수수료율과 거래세율을 기준으로 단순 추정합니다.",
      "배당금, 환율, 양도소득세, 금융투자소득 과세 여부, 해외주식 세금은 반영하지 않습니다. 실제 세금은 계좌 유형과 종목, 거래시장, 투자자 상황에 따라 달라질 수 있습니다."
    ],
    checkpoints: [
      "수익률은 매수금액이 아니라 매수 수수료까지 포함한 총비용 기준으로 계산합니다.",
      "거래세는 일반적으로 매도금액 기준으로 입력합니다.",
      "해외주식은 환율과 양도소득세를 별도로 고려해야 합니다."
    ],
    faqs: [
      { question: "수수료율은 어디서 확인하나요?", answer: "사용 중인 증권사 앱의 국내주식 수수료 안내나 거래 내역에서 확인할 수 있습니다." },
      { question: "배당금도 포함되나요?", answer: "아니요. 이 계산기는 매수·매도 차익 중심입니다. 배당 수익은 별도로 더해 총수익률을 판단하세요." }
    ],
    calculate(values) {
      const quantity = Math.max(Math.floor(values.quantity), 0);
      const buyAmount = values.buyPrice * quantity;
      const sellAmount = values.sellPrice * quantity;
      const buyFee = buyAmount * (values.buyFeeRate / 100);
      const sellFee = sellAmount * (values.sellFeeRate / 100);
      const transactionTax = sellAmount * (values.taxRate / 100);
      const totalCost = buyAmount + buyFee;
      const netProceeds = sellAmount - sellFee - transactionTax;
      const profit = netProceeds - totalCost;
      const returnRate = totalCost > 0 ? (profit / totalCost) * 100 : 0;

      return {
        headline: `${formatWon(profit)} (${formatPercent(returnRate, 2)})`,
        subline: `매수 총비용 ${formatWon(totalCost)} · 매도 실수령 ${formatWon(netProceeds)}`,
        rows: [
          { label: "매수금액", value: formatWon(buyAmount) },
          { label: "매도금액", value: formatWon(sellAmount) },
          { label: "매수 수수료", value: formatWon(buyFee) },
          { label: "매도 수수료", value: formatWon(sellFee) },
          { label: "거래세", value: formatWon(transactionTax) },
          { label: "순손익", value: formatWon(profit), tone: "strong" },
          { label: "수익률", value: formatPercent(returnRate, 2), tone: "strong" }
        ],
        chart: [
          { name: "매수비용", value: totalCost },
          { name: "매도실수령", value: netProceeds },
          { name: profit >= 0 ? "수익" : "손실", value: Math.abs(profit) }
        ]
      };
    }
  },
  {
    slug: "coin-profit-calculator",
    title: "코인 수익률 계산기",
    description: "코인 매수가, 매도가, 보유 수량, 거래소 수수료를 입력해 순손익과 실제 수익률을 계산합니다.",
    category: "금융",
    keywords: ["코인 수익률 계산기", "비트코인 수익률 계산", "암호화폐 손익 계산기", "코인 수익 계산", "코인 수수료 계산", "가상자산 수익률"],
    badge: "수수료 반영 손익",
    audience: "비트코인·이더리움·알트코인 매매 전후 실제 손익과 손익분기 가격을 확인하려는 투자자",
    fields: [
      { name: "buyPrice", label: "매수단가", type: "number", unit: "원", min: 0, max: 10000000000, step: 1, defaultValue: 50000000 },
      { name: "sellPrice", label: "매도단가", type: "number", unit: "원", min: 0, max: 10000000000, step: 1, defaultValue: 58000000 },
      { name: "quantity", label: "보유 수량", type: "number", unit: "개", min: 0, max: 100000000, step: 0.0001, defaultValue: 0.1 },
      { name: "buyFeeRate", label: "매수 수수료율", type: "number", unit: "%", min: 0, max: 5, step: 0.001, defaultValue: 0.05 },
      { name: "sellFeeRate", label: "매도 수수료율", type: "number", unit: "%", min: 0, max: 5, step: 0.001, defaultValue: 0.05 },
      { name: "taxRate", label: "기타 세금·비용률", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 0 }
    ],
    guideTitle: "코인 수익률 계산 기준",
    guide: [
      "코인 수익률은 매도 평가금액에서 매수 총비용, 매수 수수료, 매도 수수료, 기타 세금·비용을 차감한 순손익을 기준으로 계산합니다.",
      "거래소 앱에서 보이는 수익률은 단가 변동만 반영하는 경우가 있어, 실제 매매 전에는 수수료와 출금·환전 비용을 함께 확인하는 것이 좋습니다.",
      "이 계산기는 원화 기준 단순 손익 계산기입니다. 해외 거래소 이용 시 환율, 스프레드, 입출금 수수료, 세금 적용 여부는 별도로 확인해야 합니다."
    ],
    checkpoints: [
      "수익률은 매수금액과 매수 수수료를 합친 총 투입금 기준으로 계산합니다.",
      "손익분기 매도단가는 매도 수수료와 기타 비용률을 반영해 순손익이 0원이 되는 가격입니다.",
      "선물·마진 거래의 레버리지, 펀딩비, 청산가는 반영하지 않습니다.",
      "가상자산 과세 기준은 시행 시점과 개인 상황에 따라 달라질 수 있으므로 실제 신고 전에는 최신 기준을 확인하세요."
    ],
    faqs: [
      { question: "거래소 수수료는 어떻게 입력하나요?", answer: "사용 중인 거래소의 현물 거래 수수료율을 입력하세요. 예를 들어 0.05%라면 0.05를 입력합니다." },
      { question: "부분 수량도 계산할 수 있나요?", answer: "네. 비트코인처럼 0.1개, 0.005개 단위로 보유한 코인도 보유 수량에 소수로 입력하면 됩니다." },
      { question: "세금이 자동 반영되나요?", answer: "기본값은 0%입니다. 세금이나 기타 비용을 반영하고 싶으면 기타 세금·비용률에 직접 입력하세요." }
    ],
    calculate(values) {
      const quantity = Math.max(values.quantity, 0);
      const buyAmount = values.buyPrice * quantity;
      const sellAmount = values.sellPrice * quantity;
      const buyFee = buyAmount * (values.buyFeeRate / 100);
      const sellFee = sellAmount * (values.sellFeeRate / 100);
      const extraCost = sellAmount * (values.taxRate / 100);
      const totalCost = buyAmount + buyFee;
      const netProceeds = sellAmount - sellFee - extraCost;
      const profit = netProceeds - totalCost;
      const returnRate = totalCost > 0 ? (profit / totalCost) * 100 : 0;
      const priceChangeRate = values.buyPrice > 0 ? ((values.sellPrice - values.buyPrice) / values.buyPrice) * 100 : 0;
      const sellCostRate = (values.sellFeeRate + values.taxRate) / 100;
      const breakEvenSellPrice = quantity > 0 && sellCostRate < 1
        ? (totalCost / quantity) / (1 - sellCostRate)
        : 0;

      return {
        headline: `${formatWon(profit)} (${formatPercent(returnRate, 2)})`,
        subline: `매수 총비용 ${formatWon(totalCost)} · 매도 실수령 ${formatWon(netProceeds)}`,
        rows: [
          { label: "보유 수량", value: `${formatNumber(quantity, 8)}개` },
          { label: "매수금액", value: formatWon(buyAmount) },
          { label: "매도 평가금액", value: formatWon(sellAmount) },
          { label: "매수 수수료", value: formatWon(buyFee) },
          { label: "매도 수수료", value: formatWon(sellFee) },
          { label: "기타 세금·비용", value: formatWon(extraCost) },
          { label: "순손익", value: `${profit >= 0 ? "+" : ""}${formatWon(profit)}`, tone: "strong" },
          { label: "실제 수익률", value: formatPercent(returnRate, 2), tone: "strong" },
          { label: "단가 변동률", value: formatPercent(priceChangeRate, 2) },
          { label: "손익분기 매도단가", value: formatWon(breakEvenSellPrice), tone: "strong" }
        ],
        chart: [
          { name: "매수총비용", value: totalCost },
          { name: "매도실수령", value: netProceeds },
          { name: profit >= 0 ? "수익" : "손실", value: Math.abs(profit) }
        ]
      };
    }
  },
  {
    slug: "stock-average-price",
    title: "주식 물타기 계산기",
    description: "현재 보유 수량과 평균단가에 추가 매수 수량·가격을 더해 새로운 평균 매입단가를 계산합니다.",
    category: "금융",
    keywords: ["주식 물타기 계산기", "평단가 계산기", "평균 매입단가", "추가매수", "주식 평단"],
    badge: "평균단가 재계산",
    audience: "추가 매수 전 평균단가와 손익분기 가격을 확인하려는 투자자",
    fields: [
      { name: "currentShares", label: "현재 보유 수량", type: "number", unit: "주", min: 0, max: 1000000, step: 1, defaultValue: 100 },
      { name: "currentAveragePrice", label: "현재 평균단가", type: "number", unit: "원", min: 0, max: 10000000, step: 10, defaultValue: 50000 },
      { name: "addShares", label: "추가 매수 수량", type: "number", unit: "주", min: 0, max: 1000000, step: 1, defaultValue: 50 },
      { name: "addPrice", label: "추가 매수 단가", type: "number", unit: "원", min: 0, max: 10000000, step: 10, defaultValue: 42000 },
      { name: "feeRate", label: "매수 수수료율", type: "number", unit: "%", min: 0, max: 1, step: 0.001, defaultValue: 0.015 }
    ],
    guideTitle: "물타기 평균단가 계산 기준",
    guide: [
      "물타기 평균단가는 기존 보유금액과 추가 매수금액을 합산한 뒤 총 보유 수량으로 나누어 계산합니다.",
      "추가 매수 단가가 현재 평균단가보다 낮으면 평균단가는 내려가고, 높으면 올라갑니다. 평균단가가 내려가도 투자 위험 자체가 줄어드는 것은 아닙니다.",
      "이 계산기는 매수 수수료를 추가 매수 비용에 반영합니다. 세금, 배당, 환율, 신용융자 이자, 예탁금 이용료 등은 포함하지 않습니다."
    ],
    checkpoints: [
      "평균단가 하락보다 총 투자금 증가를 함께 봐야 합니다.",
      "추가 매수 후 손익분기 가격은 새 평균단가와 수수료 구조에 따라 달라집니다.",
      "하락 이유가 기업가치 훼손이라면 단순 물타기는 손실을 키울 수 있습니다."
    ],
    faqs: [
      { question: "물타기와 분할매수는 같은가요?", answer: "계산식은 비슷하지만 목적이 다릅니다. 분할매수는 계획된 진입이고, 물타기는 하락 후 평균단가를 낮추는 경우가 많습니다." },
      { question: "평단이 낮아지면 좋은 건가요?", answer: "평균단가만 보면 좋아 보일 수 있지만 총 투자금과 종목 리스크가 같이 커질 수 있습니다." }
    ],
    calculate(values) {
      const currentShares = Math.max(Math.floor(values.currentShares), 0);
      const addShares = Math.max(Math.floor(values.addShares), 0);
      const currentAmount = currentShares * values.currentAveragePrice;
      const addAmount = addShares * values.addPrice;
      const buyFee = addAmount * (values.feeRate / 100);
      const totalShares = currentShares + addShares;
      const totalCost = currentAmount + addAmount + buyFee;
      const newAverage = totalShares > 0 ? totalCost / totalShares : 0;
      const averageChange = newAverage - values.currentAveragePrice;
      const breakEvenRise = newAverage > 0 ? ((newAverage - values.addPrice) / newAverage) * 100 : 0;

      return {
        headline: `${formatWon(newAverage)} / 주`,
        subline: `총 ${formatNumber(totalShares)}주 · 총 투자금 ${formatWon(totalCost)}`,
        rows: [
          { label: "기존 투자금", value: formatWon(currentAmount) },
          { label: "추가 매수금", value: formatWon(addAmount) },
          { label: "추가 매수 수수료", value: formatWon(buyFee) },
          { label: "총 보유 수량", value: `${formatNumber(totalShares)}주` },
          { label: "새 평균단가", value: formatWon(newAverage), tone: "strong" },
          { label: "평균단가 변화", value: `${averageChange >= 0 ? "+" : ""}${formatWon(averageChange)}`, tone: "strong" },
          { label: "추가 매수가 대비 회복률", value: formatPercent(breakEvenRise, 2) }
        ],
        chart: [
          { name: "기존금액", value: currentAmount },
          { name: "추가금액", value: addAmount + buyFee },
          { name: "평균단가", value: newAverage * totalShares }
        ]
      };
    }
  },
  {
    slug: "stock-valuation",
    title: "PER/PBR 주식 가치평가 계산기",
    description: "현재 주가, EPS, BPS와 비교 PER·PBR을 입력해 현재 배수와 적정주가 범위를 추정합니다.",
    category: "금융",
    keywords: ["PER 계산기", "PBR 계산기", "주식 가치평가", "적정주가 계산기", "EPS BPS"],
    badge: "PER·PBR 배수 비교",
    audience: "종목의 현재 주가가 이익·순자산 대비 어느 정도인지 비교하려는 투자자",
    fields: [
      { name: "currentPrice", label: "현재 주가", type: "number", unit: "원", min: 0, max: 10000000, step: 10, defaultValue: 70000 },
      { name: "eps", label: "EPS", type: "number", unit: "원", min: -1000000, max: 1000000, step: 10, defaultValue: 5000 },
      { name: "bps", label: "BPS", type: "number", unit: "원", min: 0, max: 10000000, step: 10, defaultValue: 50000 },
      { name: "targetPer", label: "비교 PER", type: "number", unit: "배", min: 0, max: 200, step: 0.1, defaultValue: 12 },
      { name: "targetPbr", label: "비교 PBR", type: "number", unit: "배", min: 0, max: 20, step: 0.1, defaultValue: 1.4 }
    ],
    guideTitle: "PER/PBR 가치평가 기준",
    guide: [
      "PER은 주가를 주당순이익(EPS)으로 나눈 값이고, PBR은 주가를 주당순자산(BPS)으로 나눈 값입니다. 각각 이익과 순자산 대비 현재 주가 수준을 보는 배수입니다.",
      "비교 PER과 비교 PBR은 같은 업종, 비슷한 성장률·수익성·재무구조를 가진 기업의 평균이나 본인이 가정한 목표 배수를 입력합니다.",
      "적정주가는 EPS에 비교 PER을 곱한 값, BPS에 비교 PBR을 곱한 값을 각각 계산하고 단순 평균으로 참고 범위를 보여줍니다. 성장률, 부채, 일회성 이익, 경기 사이클은 별도로 판단해야 합니다."
    ],
    checkpoints: [
      "EPS가 0 이하이면 PER 기반 평가는 의미가 제한됩니다.",
      "PBR은 자산가치가 중요한 금융·제조·지주사 분석에 더 유용할 수 있습니다.",
      "업종 평균 배수를 그대로 적용하면 성장률과 재무위험 차이를 놓칠 수 있습니다."
    ],
    faqs: [
      { question: "PER이 낮으면 무조건 저평가인가요?", answer: "아니요. 이익이 일시적으로 높거나 성장성이 낮거나 리스크가 큰 기업은 낮은 PER이 정당화될 수 있습니다." },
      { question: "적정주가는 목표가인가요?", answer: "아니요. 입력한 가정으로 계산한 참고값입니다. 실제 투자 판단은 실적, 산업, 금리, 리스크를 함께 봐야 합니다." }
    ],
    calculate(values) {
      const per = values.eps > 0 ? values.currentPrice / values.eps : 0;
      const pbr = values.bps > 0 ? values.currentPrice / values.bps : 0;
      const fairByPer = values.eps > 0 ? values.eps * values.targetPer : 0;
      const fairByPbr = values.bps > 0 ? values.bps * values.targetPbr : 0;
      const fairValues = [fairByPer, fairByPbr].filter((value) => value > 0);
      const blendedFair = fairValues.length ? fairValues.reduce((sum, value) => sum + value, 0) / fairValues.length : 0;
      const upside = values.currentPrice > 0 ? ((blendedFair - values.currentPrice) / values.currentPrice) * 100 : 0;

      return {
        headline: `${formatWon(blendedFair)} (${formatPercent(upside, 1)})`,
        subline: `현재 PER ${per > 0 ? `${formatNumber(per, 2)}배` : "산정 제한"} · 현재 PBR ${pbr > 0 ? `${formatNumber(pbr, 2)}배` : "산정 제한"}`,
        rows: [
          { label: "현재 PER", value: per > 0 ? `${formatNumber(per, 2)}배` : "EPS 0 이하로 산정 제한" },
          { label: "현재 PBR", value: pbr > 0 ? `${formatNumber(pbr, 2)}배` : "BPS 0 이하로 산정 제한" },
          { label: "PER 기준 적정주가", value: fairByPer > 0 ? formatWon(fairByPer) : "산정 제한", tone: "strong" },
          { label: "PBR 기준 적정주가", value: fairByPbr > 0 ? formatWon(fairByPbr) : "산정 제한", tone: "strong" },
          { label: "단순 평균 적정주가", value: formatWon(blendedFair), tone: "strong" },
          { label: "현재가 대비 차이", value: formatPercent(upside, 1), tone: "strong" }
        ],
        chart: [
          { name: "현재가", value: values.currentPrice },
          { name: "PER기준", value: fairByPer },
          { name: "PBR기준", value: fairByPbr }
        ]
      };
    }
  },
  {
    slug: "crypto-investment-growth",
    title: "암호화폐 투자 성장 계산기",
    description: "초기 투자금, 월 추가 투자금, 투자 기간, 예상 수익률을 입력해 암호화폐 포트폴리오의 성장 시나리오를 계산합니다.",
    category: "금융",
    keywords: ["암호화폐 투자 계산기", "코인 투자 계산기", "비트코인 투자 계산기", "적립식 코인 투자", "암호화폐 수익률"],
    badge: "적립식·시나리오 비교",
    audience: "비트코인·이더리움 등 암호화폐 장기 투자 계획을 점검하려는 투자자",
    fields: [
      { name: "initialInvestment", label: "초기 투자금", type: "number", unit: "원", min: 0, max: 10000000000, step: 100000, defaultValue: 5000000 },
      { name: "monthlyContribution", label: "월 추가 투자금", type: "number", unit: "원", min: 0, max: 1000000000, step: 10000, defaultValue: 300000 },
      { name: "years", label: "투자 기간", type: "number", unit: "년", min: 1, max: 30, step: 1, defaultValue: 5 },
      { name: "expectedAnnualReturn", label: "기준 연수익률", type: "number", unit: "%", min: -95, max: 300, step: 0.5, defaultValue: 12 },
      { name: "conservativeAnnualReturn", label: "보수 시나리오", type: "number", unit: "%", min: -95, max: 300, step: 0.5, defaultValue: -10 },
      { name: "optimisticAnnualReturn", label: "낙관 시나리오", type: "number", unit: "%", min: -95, max: 300, step: 0.5, defaultValue: 35 },
      { name: "annualFeeRate", label: "연간 비용률", type: "number", unit: "%", min: 0, max: 20, step: 0.1, defaultValue: 0.5 }
    ],
    guideTitle: "암호화폐 투자 성장 계산 기준",
    guide: [
      "이 계산기는 초기 투자금과 매월 말 추가 투자금을 기준으로, 입력한 연수익률이 월복리로 적용된다고 가정해 미래 평가액을 추정합니다.",
      "참조한 투자 성장 계산기처럼 한 가지 평균값만 보지 않도록 보수·기준·낙관 시나리오를 함께 보여줍니다. 다만 특정 서비스나 전략의 과거 성과를 사용하지 않고 사용자가 직접 입력한 가정을 계산합니다.",
      "암호화폐는 변동성과 낙폭이 매우 큰 자산입니다. 거래 수수료, 슬리피지, 세금, 환율, 스테이킹 보상, 디파이·거래소 리스크는 별도로 확인해야 합니다."
    ],
    checkpoints: [
      "월 추가 투자금은 매월 말에 납입한다고 가정합니다.",
      "연간 비용률은 예상 연수익률에서 차감해 단순 반영합니다.",
      "과거 수익률이나 목표 수익률은 미래 수익을 보장하지 않습니다.",
      "손실 시나리오에서 얼마나 오래 버틸 수 있는지 투자금 규모를 함께 보세요."
    ],
    faqs: [
      { question: "비트코인과 알트코인 모두 계산할 수 있나요?", answer: "네. 계산식은 특정 코인 가격을 직접 가져오지 않고 투자금과 수익률 가정을 사용하므로 비트코인, 이더리움, 알트코인 포트폴리오 모두에 적용할 수 있습니다." },
      { question: "연수익률은 어떻게 입력해야 하나요?", answer: "본인이 가정하는 연평균 수익률을 입력하세요. 변동성이 큰 자산이므로 기준 수익률만 보지 말고 보수 시나리오를 반드시 함께 확인하는 것이 좋습니다." },
      { question: "실제 세금도 반영되나요?", answer: "아니요. 이 계산기는 투자 성장 시뮬레이션이며 세금, 거래 수수료, 환율, 출금 수수료는 별도로 반영해야 합니다." }
    ],
    calculate(values) {
      const years = Math.max(Math.floor(values.years), 1);
      const months = years * 12;
      const initialInvestment = Math.max(values.initialInvestment, 0);
      const monthlyContribution = Math.max(values.monthlyContribution, 0);
      const totalContributions = initialInvestment + monthlyContribution * months;

      const futureValue = (annualReturn: number) => {
        const netAnnualRate = annualReturn - values.annualFeeRate;
        return compoundFutureValue(initialInvestment, monthlyContribution, netAnnualRate, years);
      };

      const conservativeValue = futureValue(values.conservativeAnnualReturn);
      const expectedValue = futureValue(values.expectedAnnualReturn);
      const optimisticValue = futureValue(values.optimisticAnnualReturn);
      const profit = expectedValue - totalContributions;
      const returnRate = totalContributions > 0 ? (profit / totalContributions) * 100 : 0;
      const conservativeProfit = conservativeValue - totalContributions;
      const optimisticProfit = optimisticValue - totalContributions;

      return {
        headline: `${formatWon(expectedValue)} (${formatPercent(returnRate, 1)})`,
        subline: `총 납입 ${formatWon(totalContributions)} · 예상 수익 ${formatWon(profit)}`,
        rows: [
          { label: "총 납입액", value: formatWon(totalContributions), tone: "strong" },
          { label: "초기 투자금", value: formatWon(initialInvestment) },
          { label: "월 추가 투자금 합계", value: formatWon(monthlyContribution * months) },
          { label: "순 기준 연수익률", value: formatPercent(values.expectedAnnualReturn - values.annualFeeRate, 1) },
          { label: "기준 예상 평가액", value: formatWon(expectedValue), tone: "strong" },
          { label: "기준 예상 수익", value: `${profit >= 0 ? "+" : ""}${formatWon(profit)}`, tone: "strong" },
          { label: "기준 수익률", value: formatPercent(returnRate, 1), tone: "strong" },
          { label: "보수 시나리오 손익", value: `${conservativeProfit >= 0 ? "+" : ""}${formatWon(conservativeProfit)}` },
          { label: "낙관 시나리오 손익", value: `${optimisticProfit >= 0 ? "+" : ""}${formatWon(optimisticProfit)}` }
        ],
        chart: [
          { name: "총납입", value: totalContributions },
          { name: "보수", value: conservativeValue },
          { name: "기준", value: expectedValue },
          { name: "낙관", value: optimisticValue }
        ]
      };
    }
  },
  {
    slug: "pension-tax",
    title: "IRP·연금저축 절세액 계산기",
    description: "연금계좌 납입액과 총급여 구간에 따라 세액공제 예상액을 계산합니다.",
    category: "금융",
    keywords: ["IRP 계산기", "연금저축 세액공제", "절세 계산기"],
    badge: "세액공제 한도 반영",
    audience: "직장인, 연말정산 준비 사용자",
    fields: [
      { name: "income", label: "총급여", type: "number", unit: "원", min: 10000000, max: 300000000, step: 1000000, defaultValue: 55000000 },
      { name: "pensionSaving", label: "연금저축 납입액", type: "number", unit: "원", min: 0, max: 6000000, step: 100000, defaultValue: 4000000 },
      { name: "irp", label: "IRP 납입액", type: "number", unit: "원", min: 0, max: 9000000, step: 100000, defaultValue: 3000000 }
    ],
    guideTitle: "연금계좌 세액공제 구조",
    guide: [
      "연금저축과 IRP는 노후자금 마련과 세액공제를 동시에 노리는 대표 상품입니다. 납입액 전체가 무제한 공제되는 것은 아니며, 연금저축 한도와 IRP 포함 통합 한도가 함께 적용됩니다.",
      "총급여 5,500만원 이하 구간은 통상 더 높은 세액공제율이 적용되고, 이를 초과하면 낮은 공제율이 적용됩니다. 실제 적용은 종합소득금액, 나이, 세법 개정, 다른 공제 항목에 따라 달라질 수 있습니다.",
      "중도해지하거나 연금 외 방식으로 수령하면 기타소득세 등 불이익이 생길 수 있습니다. 절세액만 보고 가입하기보다 운용 수수료, 투자 위험, 수령 계획을 함께 봐야 합니다."
    ],
    checkpoints: [
      "연금저축 한도와 IRP 통합 한도를 같이 봐야 합니다.",
      "세액공제율은 급여 구간에 따라 달라집니다.",
      "실제 환급액은 결정세액 크기에 따라 계산값보다 작을 수 있습니다."
    ],
    faqs: [
      { question: "연금저축과 IRP를 합쳐 얼마까지 계산하나요?", answer: "일반적인 통합 세액공제 한도 900만원을 기준으로 추정합니다. 연금저축은 먼저 600만원 한도를 적용합니다." },
      { question: "환급액과 절세액은 같은가요?", answer: "세액공제는 낼 세금을 줄이는 효과입니다. 이미 납부한 세금과 결정세액이 적으면 실제 환급액은 계산값보다 작을 수 있습니다." }
    ],
    calculate(values) {
      const pensionApplied = Math.min(values.pensionSaving, 6000000);
      const totalApplied = Math.min(pensionApplied + values.irp, 9000000);
      const creditRate = values.income <= 55000000 ? 0.165 : 0.132;
      const credit = totalApplied * creditRate;
      return {
        headline: formatWon(credit),
        subline: `공제 대상 ${formatWon(totalApplied)}, 적용률 ${formatPercent(creditRate * 100, 1)}`,
        rows: [
          { label: "연금저축 인정액", value: formatWon(pensionApplied) },
          { label: "IRP 포함 인정액", value: formatWon(totalApplied) },
          { label: "세액공제율", value: formatPercent(creditRate * 100, 1) },
          { label: "예상 절세액", value: formatWon(credit), tone: "strong" }
        ],
        chart: [
          { name: "연금저축", value: pensionApplied },
          { name: "IRP", value: totalApplied - pensionApplied },
          { name: "한도잔여", value: Math.max(9000000 - totalApplied, 0) }
        ]
      };
    }
  },
  {
    slug: "survivor-pension",
    title: "유족연금 계산기",
    description: "사망자의 국민연금 기본연금 월액과 가입기간을 기준으로 유족연금 예상액, 부양가족연금 가산액, 본인 노령연금 중복 조정액을 계산합니다.",
    category: "금융",
    keywords: ["유족연금 계산기", "국민연금 유족연금", "유족연금 수령액", "배우자 유족연금", "노령연금 유족연금 중복", "부양가족연금"],
    badge: "40·50·60% 지급률",
    audience: "배우자나 가족 사망 시 국민연금 유족연금 예상액과 본인 노령연금 중복 선택을 확인하려는 사용자",
    fields: [
      { name: "basicPensionMonthly", label: "사망자 기본연금 월액", type: "number", unit: "원", min: 0, max: 10000000, step: 10000, defaultValue: 1000000, help: "국민연금공단 예상연금의 기본연금액 또는 노령연금 월액을 참고해 입력하세요." },
      { name: "subscriptionYears", label: "사망자 가입기간", type: "number", unit: "년", min: 1, max: 60, step: 1, defaultValue: 20 },
      {
        name: "spouseAllowance",
        label: "배우자 부양가족연금",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "해당", value: 1 },
          { label: "미해당", value: 0 }
        ]
      },
      { name: "childParentCount", label: "자녀·부모 가산 대상", type: "number", unit: "명", min: 0, max: 10, step: 1, defaultValue: 0 },
      { name: "ownOldAgePension", label: "본인 노령연금 월액", type: "number", unit: "원", min: 0, max: 10000000, step: 10000, defaultValue: 0, help: "본인 노령연금이 없으면 0원으로 두세요." }
    ],
    guideTitle: "국민연금 유족연금 계산 기준",
    guide: [
      "국민연금 유족연금은 사망자의 기본연금액에 가입기간별 지급률을 곱해 계산합니다. 가입기간 10년 미만은 40%, 10년 이상 20년 미만은 50%, 20년 이상은 60%를 적용합니다.",
      "2026년 기준 부양가족연금액은 배우자 월 25,550원, 자녀·부모 1명당 월 17,030원을 가산하는 방식으로 반영했습니다.",
      "유족이 본인 노령연금도 받을 수 있다면 유족연금 전액과 본인 노령연금 전액+유족연금 30% 중 유리한 금액을 비교합니다."
    ],
    checkpoints: [
      "실제 유족연금은 사망자의 가입 이력, 소득 재평가, 수급권자 순위와 생계유지 요건에 따라 달라질 수 있습니다.",
      "부양가족연금 가산 대상은 배우자, 일정 요건의 자녀·부모 등 자격 요건을 충족해야 합니다.",
      "본인 노령연금과 유족연금이 함께 발생하면 중복급여 조정이 적용됩니다.",
      "정확한 수급권과 금액은 국민연금공단 또는 국번없이 1355 상담으로 확인해야 합니다."
    ],
    faqs: [
      { question: "사망자가 받던 노령연금 전액을 받나요?", answer: "대체로 전액이 아니라 사망자의 기본연금액에 가입기간별 지급률 40%, 50%, 60%를 적용해 계산합니다." },
      { question: "내 노령연금이 있으면 유족연금도 같이 받을 수 있나요?", answer: "둘을 단순 합산하지 않고, 유족연금 전액 또는 본인 노령연금 전액+유족연금 30% 중 유리한 쪽을 비교하는 방식으로 봅니다." },
      { question: "부양가족연금은 누구에게 붙나요?", answer: "수급권자에 의해 생계를 유지하는 배우자, 자녀, 부모 등 일정 요건을 충족하는 가족이 있을 때 가산됩니다." }
    ],
    calculate(values) {
      const subscriptionYears = Math.max(values.subscriptionYears, 0);
      const survivorRate = subscriptionYears < 10 ? 0.4 : subscriptionYears < 20 ? 0.5 : 0.6;
      const spouseFamilyPension = values.spouseAllowance === 1 ? 25550 : 0;
      const childParentCount = Math.max(Math.floor(values.childParentCount), 0);
      const childParentFamilyPension = childParentCount * 17030;
      const familyPension = spouseFamilyPension + childParentFamilyPension;
      const baseSurvivorPension = Math.max(values.basicPensionMonthly, 0) * survivorRate;
      const survivorPension = baseSurvivorPension + familyPension;
      const ownOldAgePension = Math.max(values.ownOldAgePension, 0);
      const ownPlusPartialSurvivor = ownOldAgePension + survivorPension * 0.3;
      const recommendedMonthly = ownOldAgePension > 0 ? Math.max(survivorPension, ownPlusPartialSurvivor) : survivorPension;
      const recommendedLabel = ownOldAgePension > 0 && ownPlusPartialSurvivor > survivorPension
        ? "본인 노령연금+유족연금 30%"
        : "유족연금 전액";

      return {
        headline: formatWon(recommendedMonthly),
        subline: `${recommendedLabel} 기준 · 가입기간 지급률 ${formatPercent(survivorRate * 100, 0)}`,
        rows: [
          { label: "가입기간 지급률", value: formatPercent(survivorRate * 100, 0), tone: "strong" },
          { label: "유족연금 기본액", value: formatWon(baseSurvivorPension), tone: "strong" },
          { label: "배우자 부양가족연금", value: formatWon(spouseFamilyPension) },
          { label: "자녀·부모 부양가족연금", value: formatWon(childParentFamilyPension) },
          { label: "유족연금 월 예상액", value: formatWon(survivorPension), tone: "strong" },
          { label: "본인 노령연금 월액", value: formatWon(ownOldAgePension) },
          { label: "본인연금+유족연금 30%", value: formatWon(ownPlusPartialSurvivor) },
          { label: "유리한 선택", value: recommendedLabel, tone: "strong" },
          { label: "예상 월 수령액", value: formatWon(recommendedMonthly), tone: "strong" },
          { label: "예상 연 수령액", value: formatWon(recommendedMonthly * 12), tone: "strong" }
        ],
        chart: [
          { name: "유족연금", value: survivorPension },
          { name: "본인+30%", value: ownPlusPartialSurvivor },
          { name: "부양가족", value: familyPension }
        ]
      };
    }
  },
  {
    slug: "gold-price-calculator",
    title: "금 시세 계산기",
    description: "1g 금 시세, 중량, 순도, 수수료를 입력해 순금 환산 중량과 예상 매입·매도 금액을 계산합니다.",
    category: "금융",
    keywords: ["금 시세 계산기", "금값 계산기", "순금 계산기", "금 매입가 계산", "14K 18K 금값"],
    badge: "순도·수수료 반영",
    audience: "보유한 금 제품의 순금 환산 가치와 매입·매도 예상 금액을 확인하려는 사용자",
    fields: [
      { name: "goldPricePerGram", label: "순금 1g 시세", type: "number", unit: "원", min: 0, max: 1000000, step: 100, defaultValue: 145000 },
      { name: "weight", label: "중량", type: "number", unit: "g", min: 0, max: 100000, step: 0.01, defaultValue: 3.75 },
      {
        name: "purity",
        label: "순도",
        type: "select",
        defaultValue: 99.99,
        options: [
          { label: "24K 순금 99.99%", value: 99.99 },
          { label: "22K 91.7%", value: 91.7 },
          { label: "18K 75%", value: 75 },
          { label: "14K 58.5%", value: 58.5 },
          { label: "10K 41.7%", value: 41.7 }
        ]
      },
      {
        name: "weightUnit",
        label: "중량 단위",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "g", value: 1 },
          { label: "돈(3.75g)", value: 3.75 },
          { label: "트로이온스(31.1035g)", value: 31.1035 }
        ]
      },
      { name: "buySpreadRate", label: "구매 프리미엄", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 3 },
      { name: "sellDiscountRate", label: "매도 차감률", type: "number", unit: "%", min: 0, max: 50, step: 0.1, defaultValue: 4 },
      { name: "fixedFee", label: "고정 수수료", type: "number", unit: "원", min: 0, max: 10000000, step: 100, defaultValue: 0 }
    ],
    guideTitle: "금 시세 계산 기준",
    guide: [
      "금 시세 계산기는 사용자가 입력한 순금 1g 기준 시세를 바탕으로 중량과 순도를 반영해 순금 환산 중량을 계산합니다.",
      "18K, 14K 같은 합금 제품은 전체 중량에 순도 비율을 곱해 순금 기준 가치로 환산합니다. 실제 매입가는 보석, 세공, 브랜드, 훼손 상태, 감정 결과에 따라 달라질 수 있습니다.",
      "구매 프리미엄은 시세보다 비싸게 사는 비용, 매도 차감률은 매입처가 시세에서 차감하는 비용으로 입력합니다. 실시간 시세 API는 연결하지 않으므로 거래 전 실제 고시가를 확인하세요."
    ],
    checkpoints: [
      "금 시세는 순금 1g 기준으로 입력합니다.",
      "돈 단위는 1돈=3.75g으로 계산합니다.",
      "14K·18K 제품은 순금 중량이 제품 중량보다 작습니다.",
      "실제 매입가는 감정비, 세공비, 부가세, 업체별 스프레드에 따라 달라질 수 있습니다."
    ],
    faqs: [
      { question: "실시간 금 시세가 자동으로 들어오나요?", answer: "아니요. 현재 버전은 사용자가 확인한 순금 1g 시세를 직접 입력하는 방식입니다. 거래 전에는 거래소나 판매처의 최신 고시가를 확인하세요." },
      { question: "1돈 금값도 계산할 수 있나요?", answer: "네. 중량 단위에서 돈(3.75g)을 선택하면 입력한 중량을 돈 단위로 보고 g으로 환산합니다." },
      { question: "18K 금반지는 어떻게 계산하나요?", answer: "중량을 입력하고 순도를 18K 75%로 선택하면 순금 환산 중량과 예상 매도 금액을 계산합니다." }
    ],
    calculate(values) {
      const inputWeight = Math.max(values.weight, 0);
      const gramWeight = inputWeight * values.weightUnit;
      const pureGoldWeight = gramWeight * (values.purity / 100);
      const spotValue = pureGoldWeight * values.goldPricePerGram;
      const estimatedBuyPrice = spotValue * (1 + values.buySpreadRate / 100) + values.fixedFee;
      const estimatedSellPrice = Math.max(spotValue * (1 - values.sellDiscountRate / 100) - values.fixedFee, 0);
      const perDonPrice = values.goldPricePerGram * 3.75;
      const spreadGap = estimatedBuyPrice - estimatedSellPrice;

      return {
        headline: formatWon(estimatedSellPrice),
        subline: `순금 환산 ${formatNumber(pureGoldWeight, 2)}g · 순금 1돈 ${formatWon(perDonPrice)}`,
        rows: [
          { label: "입력 중량", value: `${formatNumber(inputWeight, 2)}${values.weightUnit === 1 ? "g" : values.weightUnit === 3.75 ? "돈" : "oz"}` },
          { label: "g 환산 중량", value: `${formatNumber(gramWeight, 2)}g` },
          { label: "순도", value: formatPercent(values.purity, values.purity % 1 === 0 ? 0 : 2) },
          { label: "순금 환산 중량", value: `${formatNumber(pureGoldWeight, 2)}g`, tone: "strong" },
          { label: "시세 기준 가치", value: formatWon(spotValue), tone: "strong" },
          { label: "예상 구매 금액", value: formatWon(estimatedBuyPrice) },
          { label: "예상 매도 수령액", value: formatWon(estimatedSellPrice), tone: "strong" },
          { label: "매수·매도 차이", value: formatWon(spreadGap) }
        ],
        chart: [
          { name: "시세가치", value: spotValue },
          { name: "구매예상", value: estimatedBuyPrice },
          { name: "매도예상", value: estimatedSellPrice }
        ]
      };
    }
  },
  {
    slug: "silver-price-calculator",
    title: "은 시세 계산기",
    description: "1g 은 시세, 중량, 순도, 수수료를 입력해 순은 환산 중량과 예상 매입·매도 금액을 계산합니다.",
    category: "금융",
    keywords: ["은 시세 계산기", "은값 계산기", "순은 계산기", "실버바 계산기", "은 매입가 계산"],
    badge: "순은·트로이온스 반영",
    audience: "실버바, 은화, 은 제품의 순은 환산 가치와 예상 거래 금액을 확인하려는 사용자",
    fields: [
      { name: "silverPricePerGram", label: "순은 1g 시세", type: "number", unit: "원", min: 0, max: 100000, step: 10, defaultValue: 1800 },
      { name: "weight", label: "중량", type: "number", unit: "g", min: 0, max: 1000000, step: 0.01, defaultValue: 31.1035 },
      {
        name: "purity",
        label: "순도",
        type: "select",
        defaultValue: 99.99,
        options: [
          { label: "순은 99.99%", value: 99.99 },
          { label: "순은 99.9%", value: 99.9 },
          { label: "Sterling 92.5%", value: 92.5 },
          { label: "Coin Silver 90%", value: 90 },
          { label: "800 Silver 80%", value: 80 }
        ]
      },
      {
        name: "weightUnit",
        label: "중량 단위",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "g", value: 1 },
          { label: "kg", value: 1000 },
          { label: "트로이온스(31.1035g)", value: 31.1035 }
        ]
      },
      { name: "buySpreadRate", label: "구매 프리미엄", type: "number", unit: "%", min: 0, max: 100, step: 0.1, defaultValue: 8 },
      { name: "sellDiscountRate", label: "매도 차감률", type: "number", unit: "%", min: 0, max: 100, step: 0.1, defaultValue: 8 },
      { name: "fixedFee", label: "고정 수수료", type: "number", unit: "원", min: 0, max: 10000000, step: 100, defaultValue: 0 }
    ],
    guideTitle: "은 시세 계산 기준",
    guide: [
      "은 시세 계산기는 사용자가 입력한 순은 1g 기준 시세를 바탕으로 중량과 순도를 반영해 순은 환산 중량을 계산합니다.",
      "실버바나 은화는 트로이온스 기준으로 표시되는 경우가 많습니다. 1트로이온스는 31.1035g으로 환산합니다.",
      "은 제품은 금보다 부가세, 프리미엄, 매입 차감률의 영향이 크게 느껴질 수 있습니다. 실제 거래 전에는 판매처의 최신 고시가와 매입 조건을 확인하세요."
    ],
    checkpoints: [
      "은 시세는 순은 1g 기준으로 입력합니다.",
      "트로이온스 단위는 31.1035g으로 계산합니다.",
      "Sterling Silver는 보통 92.5% 순도로 환산합니다.",
      "실제 매입가는 제품 상태, 브랜드, 감정비, 업체별 스프레드에 따라 달라질 수 있습니다."
    ],
    faqs: [
      { question: "실시간 은 시세가 자동으로 들어오나요?", answer: "아니요. 현재 버전은 사용자가 확인한 순은 1g 시세를 직접 입력하는 방식입니다. 거래 전에는 거래소나 판매처의 최신 고시가를 확인하세요." },
      { question: "1트로이온스 은값도 계산할 수 있나요?", answer: "네. 중량 단위에서 트로이온스(31.1035g)를 선택하면 입력한 중량을 트로이온스 단위로 보고 g으로 환산합니다." },
      { question: "Sterling Silver 제품은 어떻게 계산하나요?", answer: "중량을 입력하고 순도를 Sterling 92.5%로 선택하면 순은 환산 중량과 예상 매도 금액을 계산합니다." }
    ],
    calculate(values) {
      const inputWeight = Math.max(values.weight, 0);
      const gramWeight = inputWeight * values.weightUnit;
      const pureSilverWeight = gramWeight * (values.purity / 100);
      const spotValue = pureSilverWeight * values.silverPricePerGram;
      const estimatedBuyPrice = spotValue * (1 + values.buySpreadRate / 100) + values.fixedFee;
      const estimatedSellPrice = Math.max(spotValue * (1 - values.sellDiscountRate / 100) - values.fixedFee, 0);
      const perTroyOuncePrice = values.silverPricePerGram * 31.1035;
      const spreadGap = estimatedBuyPrice - estimatedSellPrice;

      return {
        headline: formatWon(estimatedSellPrice),
        subline: `순은 환산 ${formatNumber(pureSilverWeight, 2)}g · 1트로이온스 ${formatWon(perTroyOuncePrice)}`,
        rows: [
          { label: "입력 중량", value: `${formatNumber(inputWeight, 2)}${values.weightUnit === 1 ? "g" : values.weightUnit === 1000 ? "kg" : "oz t"}` },
          { label: "g 환산 중량", value: `${formatNumber(gramWeight, 2)}g` },
          { label: "순도", value: formatPercent(values.purity, values.purity % 1 === 0 ? 0 : 2) },
          { label: "순은 환산 중량", value: `${formatNumber(pureSilverWeight, 2)}g`, tone: "strong" },
          { label: "시세 기준 가치", value: formatWon(spotValue), tone: "strong" },
          { label: "예상 구매 금액", value: formatWon(estimatedBuyPrice) },
          { label: "예상 매도 수령액", value: formatWon(estimatedSellPrice), tone: "strong" },
          { label: "매수·매도 차이", value: formatWon(spreadGap) }
        ],
        chart: [
          { name: "시세가치", value: spotValue },
          { name: "구매예상", value: estimatedBuyPrice },
          { name: "매도예상", value: estimatedSellPrice }
        ]
      };
    }
  },
  {
    slug: "si-outsourcing-price",
    title: "SI 외주 개발 단가 계산기",
    description: "소프트웨어 외주 유형과 규모, 연동·추가 화면·납기 조건을 반영해 예상 개발비 범위를 계산합니다.",
    category: "금융",
    keywords: ["SI 외주 단가 계산기", "외주 개발 비용 계산기", "소프트웨어 외주 단가", "개발 견적 계산기", "SI 개발 비용"],
    badge: "2026 참고 단가",
    audience: "소프트웨어 외주를 발주하거나 개발 견적을 비교하려는 사용자",
    fields: [
      {
        name: "projectType",
        label: "개발 유형",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "웹 데이터 수집", value: 0 },
          { label: "업무 자동화(RPA)", value: 1 },
          { label: "GUI·데스크톱 프로그램", value: 2 },
          { label: "API 연동", value: 3 },
          { label: "API 서버·백엔드", value: 4 },
          { label: "분석·대시보드", value: 5 },
          { label: "웹사이트·웹앱", value: 6 },
          { label: "챗봇·AI 기능", value: 7 }
        ]
      },
      {
        name: "projectScale",
        label: "프로젝트 규모",
        type: "select",
        defaultValue: 1,
        options: [
          { label: "소규모", value: 0 },
          { label: "중간 규모", value: 1 },
          { label: "대규모", value: 2 }
        ]
      },
      { name: "extraScreens", label: "추가 화면 수", type: "number", unit: "장", min: 0, max: 50, step: 1, defaultValue: 0, help: "기본 범위를 넘어 추가되는 화면 수입니다." },
      { name: "integrations", label: "외부 연동 수", type: "number", unit: "개", min: 0, max: 20, step: 1, defaultValue: 0, help: "결제·로그인·공공데이터·AI API 등 별도 연동 개수입니다." },
      {
        name: "schedule",
        label: "납기 조건",
        type: "select",
        defaultValue: 0,
        options: [
          { label: "일반 일정", value: 0 },
          { label: "빠른 납기(약 20% 가산)", value: 1 },
          { label: "긴급 납기(약 40% 가산)", value: 2 }
        ]
      },
      {
        name: "vatRate",
        label: "부가세 표시",
        type: "select",
        defaultValue: 10,
        options: [
          { label: "부가세 별도", value: 0 },
          { label: "부가세 10% 포함", value: 10 }
        ]
      }
    ],
    guideTitle: "SI 외주 개발 단가 계산 기준",
    guide: [
      "이 계산기는 프리시(Freesi)의 2026년 소프트웨어 외주 개발 단가표에 공개된 유형별 범위를 참고해 발주 전 예산 범위를 잡는 용도로 계산합니다.",
      "기본 단가에 추가 화면당 60만 원, 외부 연동당 100만 원을 가정해 더합니다. 이 가산값은 일반적인 예산 시뮬레이션을 위한 가정이며 실제 업체 견적을 대신하지 않습니다.",
      "대기업 SI의 인력 월 단위 계약 단가와 소규모 외주 프로젝트 단가는 시장과 산정 방식이 다릅니다. 보안, 권한, 데이터 이관, 배포, 운영·유지보수 범위는 별도 협의가 필요합니다."
    ],
    checkpoints: [
      "화면 수만으로 견적이 정해지지 않고 데이터 복잡도와 예외 처리 범위가 큰 영향을 줍니다.",
      "결제·로그인·공공데이터·AI API 같은 외부 연동은 대상별 인증·오류 처리 범위를 확인하세요.",
      "배포·클라우드 비용, 소스코드 이관, 유지보수와 검수 기준이 견적서에 포함됐는지 확인하세요.",
      "계산 결과는 참고용 범위이며 실제 계약 전 요구사항과 산출물을 문서로 확정해야 합니다."
    ],
    faqs: [
      { question: "이 계산기는 대기업 SI 인월 단가도 계산하나요?", answer: "아니요. 참고 페이지의 소규모 소프트웨어 외주 프로젝트 단가 범위를 기반으로 한 예산 계산기입니다. 대기업 SI 인력 월 단위 계약은 역할·등급·투입률·기간을 별도로 산정해야 합니다." },
      { question: "계산 결과에 서버·운영비가 포함되나요?", answer: "아니요. 개발비 범위만 계산하며 클라우드, 도메인, 외부 API 사용료와 유지보수 비용은 포함하지 않습니다." },
      { question: "실제 견적과 차이가 나는 이유는 무엇인가요?", answer: "요구사항의 복잡도, 예외 처리, 권한·보안, 연동 개수, 납기, 검수·배포 범위에 따라 실제 견적은 달라질 수 있습니다. 계산 결과는 업체에 문의하기 전 기준점으로 활용하세요." }
    ],
    calculate(values) {
      const ranges = [
        [[30, 55], [50, 200], [200, 500]],
        [[30, 50], [80, 150], [200, 500]],
        [[100, 300], [300, 1000], [1000, 1500]],
        [[50, 200], [100, 500], [200, 700]],
        [[150, 400], [400, 1500], [1500, 3000]],
        [[100, 300], [300, 1000], [1000, 2000]],
        [[100, 200], [200, 500], [500, 1500]],
        [[100, 300], [300, 700], [700, 1500]]
      ] as const;
      const typeIndex = Math.max(0, Math.min(7, Math.round(values.projectType)));
      const scaleIndex = Math.max(0, Math.min(2, Math.round(values.projectScale)));
      const base = ranges[typeIndex][scaleIndex];
      const scheduleFactor = values.schedule === 2 ? 1.4 : values.schedule === 1 ? 1.2 : 1;
      const additions = Math.max(0, values.extraScreens) * 60 + Math.max(0, values.integrations) * 100;
      const beforeTaxMin = (base[0] + additions) * scheduleFactor;
      const beforeTaxMax = (base[1] + additions) * scheduleFactor;
      const taxFactor = values.vatRate === 10 ? 1.1 : 1;
      const totalMin = beforeTaxMin * taxFactor;
      const totalMax = beforeTaxMax * taxFactor;
      const typeLabels = ["웹 데이터 수집", "업무 자동화", "GUI·데스크톱", "API 연동", "API 서버·백엔드", "분석·대시보드", "웹사이트·웹앱", "챗봇·AI"];
      const scaleLabels = ["소규모", "중간 규모", "대규모"];
      const duration = scaleIndex === 0 ? "약 1~3주" : scaleIndex === 1 ? "약 4~8주" : "약 2개월 이상";
      return {
        headline: `${formatWon(totalMin * 10000)}~${formatWon(totalMax * 10000)}`,
        subline: `${typeLabels[typeIndex]} · ${scaleLabels[scaleIndex]} · ${duration}`,
        rows: [
          { label: "기본 단가 범위", value: `${formatWon(base[0] * 10000)}~${formatWon(base[1] * 10000)}` },
          { label: "추가 화면·연동 가산", value: formatWon(additions * scheduleFactor * 10000) },
          { label: "납기 가산 적용 후(공급가액)", value: `${formatWon(beforeTaxMin * 10000)}~${formatWon(beforeTaxMax * 10000)}`, tone: "strong" },
          { label: "예상 계약 범위", value: `${formatWon(totalMin * 10000)}~${formatWon(totalMax * 10000)}`, tone: "strong" },
          { label: "예상 개발 기간", value: duration },
          { label: "운영비·유지보수", value: "별도 협의" }
        ],
        chart: [
          { name: "하한", value: totalMin * 10000 },
          { name: "중간값", value: ((totalMin + totalMax) / 2) * 10000 },
          { name: "상한", value: totalMax * 10000 }
        ]
      };
    }
  },
  ...planningCalculators
];

export function getCalculator(slug: string) {
  return calculators.find((calculator) => calculator.slug === slug);
}

export function getCalculatorBySlug(slug: CalculatorSlug) {
  return calculators.find((calculator) => calculator.slug === slug)!;
}
