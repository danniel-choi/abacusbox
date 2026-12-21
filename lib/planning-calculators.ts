import Decimal from "decimal.js";
import type { CalculatorConfig, InputField } from "./calculators";

function numberField(name: string, label: string, unit: string, defaultValue: number, min: number, max: number, step: number): InputField {
  return { name, label, unit, defaultValue, min, max, step, type: "number" };
}

function display(value: Decimal, places: number) {
  return value.toDecimalPlaces(places).toString();
}

export const planningCalculators: CalculatorConfig[] = [
  {
    slug: "final-exam-target", title: "목표 성적 기말고사 점수 계산기", category: "생활",
    description: "현재 평균과 기말고사 반영 비율로 목표 총점을 받는 데 필요한 기말 점수를 구합니다.",
    keywords: ["성적", "시험", "가중평균", "목표 점수", "기말고사"], badge: "학업",
    audience: "100점 만점 과목의 기말고사를 준비하는 학생",
    fields: [
      numberField("courseAverage", "기말 제외 현재 평균", "점", 80, 0, 100, 0.01),
      numberField("targetGrade", "목표 총점", "점", 85, 0, 100, 0.01),
      numberField("examWeight", "기말고사 반영 비율", "%", 40, 0, 100, 0.01)
    ],
    guideTitle: "목표 총점에서 필요한 시험 점수 역산하기",
    guide: ["현재 평균은 기말고사를 제외한 평가 항목의 가중평균입니다.", "기말 비중을 w(0~1)라 하면 필요 점수는 [목표 총점 − 현재 평균 × (1 − w)] ÷ w입니다.", "현재 80점이고 기말 비중이 40%라면 기말에서 92.5점을 받아야 총점 85점이 됩니다."],
    checkpoints: ["추가 점수와 학교별 성적 반올림 규정은 포함하지 않습니다.", "달성 가능한 최소 필요 점수는 소수 둘째 자리로 올림합니다."],
    faqs: [{ question: "필요 점수가 100점을 넘으면 어떻게 되나요?", answer: "기말 만점으로 얻을 수 있는 최고 총점과 함께 목표 달성 불가를 표시합니다." }],
    calculate({ courseAverage, targetGrade, examWeight }) {
      const weight = new Decimal(examWeight).div(100);
      const base = new Decimal(courseAverage).mul(new Decimal(1).minus(weight));
      const maximum = base.plus(examWeight);
      const headline = base.gte(targetGrade) ? "목표 확보" : maximum.lt(targetGrade) ? "목표 달성 불가"
        : base.negated().plus(targetGrade).div(weight).toDecimalPlaces(2, Decimal.ROUND_CEIL).toString() + "점";
      return { headline, subline: weight.isZero() ? "기말고사 미반영" : "기말고사 최소 필요 점수",
        rows: [{ label: "기말 0점일 때 총점", value: base.toString() + "점" }, { label: "기말 만점일 때 총점", value: maximum.toString() + "점" }], chart: [] };
    }
  },
  {
    slug: "floor-area-square-feet", title: "평방피트·바닥재 수량 계산기", category: "생활",
    description: "직사각형 방의 가로·세로로 제곱미터와 평방피트를 구하고 여유분을 포함한 바닥재 상자 수를 계산합니다.",
    keywords: ["면적", "평방피트", "스퀘어피트", "바닥재", "마루", "sq ft"], badge: "공간 측정", audience: "방 크기를 재고 바닥재 구매량을 계획하는 사용자",
    fields: [
      numberField("roomLength", "방 길이", "m", 5, 0.01, 1000, 0.01),
      numberField("roomWidth", "방 너비", "m", 4, 0.01, 1000, 0.01),
      numberField("floorAllowance", "재단 여유분", "%", 10, 0, 100, 0.1),
      numberField("boxCoverage", "상자당 시공 면적", "m²", 2, 0.01, 100, 0.01)
    ],
    guideTitle: "실측 면적을 바닥재 상자 수로 바꾸기",
    guide: ["방의 가로와 세로를 미터로 입력하고 제품에 적힌 상자당 시공 면적을 확인하세요.", "면적(m²)을 0.3048²으로 나누면 평방피트입니다. 필요 상자 수는 여유분 포함 면적을 상자당 면적으로 나눈 뒤 올림합니다.", "5m × 4m 방에 여유분 10%를 두면 22m²가 필요하며, 상자당 2m² 제품은 11상자입니다."],
    checkpoints: ["직사각형 방 한 곳을 기준으로 계산합니다.", "여유분은 제품 규격과 시공 패턴에 맞춰 조정하세요."],
    faqs: [{ question: "여유분을 바꾸면 방 면적도 바뀌나요?", answer: "실측 면적은 그대로이며 주문 면적과 상자 수만 달라집니다." }],
    calculate({ roomLength, roomWidth, floorAllowance, boxCoverage }) {
      const area = new Decimal(roomLength).mul(roomWidth);
      const order = area.mul(new Decimal(floorAllowance).div(100).plus(1));
      return { headline: display(area.div(new Decimal("0.3048").pow(2)), 2) + " ft²", subline: "여유분을 제외한 방 면적",
        rows: [{ label: "실측 면적", value: area + " m²" }, { label: "주문 면적", value: order + " m²" }, { label: "필요 상자 수", value: order.div(boxCoverage).ceil() + "상자" }], chart: [] };
    }
  },
  {
    slug: "concrete-slab-volume", title: "콘크리트 슬래브 물량 계산기", category: "생활",
    description: "슬래브의 길이·너비·두께에서 콘크리트 부피를 구하고, 제품의 포대당 배합 후 용량으로 필요 포대 수를 추산합니다.",
    keywords: ["콘크리트", "슬래브", "루베", "레미콘", "포대"], badge: "자재 물량", audience: "직사각형 타설 구간의 자재 수량을 산정하는 사용자",
    fields: [
      numberField("slabLength", "슬래브 길이", "m", 4, 0.01, 1000, 0.01),
      numberField("slabWidth", "슬래브 너비", "m", 3, 0.01, 1000, 0.01),
      numberField("slabThickness", "슬래브 두께", "cm", 10, 0.1, 500, 0.1),
      numberField("concreteAllowance", "주문 여유분", "%", 5, 0, 100, 0.1),
      numberField("bagYield", "포대당 배합 후 부피", "L", 15, 0.1, 1000, 0.1)
    ],
    guideTitle: "타설 부피와 포대 수 계산",
    guide: ["길이와 너비는 m, 두께는 cm로 입력합니다. 길이 × 너비 × (두께 ÷ 100)이 타설 부피(m³)입니다.", "4m × 3m × 10cm는 1.2m³입니다. 여유분 5%를 더한 1,260L를 포대당 15L로 나누면 84포대입니다."],
    checkpoints: ["일정한 두께의 직사각형 구간을 가정합니다.", "포대당 부피는 제품 설명의 배합 후 산출량을 사용하세요. 입력 예시는 두께나 강도에 대한 설계 권장값이 아닙니다."],
    faqs: [{ question: "포대 중량을 그대로 입력해도 되나요?", answer: "이 항목은 질량(kg)이 아닌 완성된 배합물의 부피(L)를 사용합니다. 제품 사양에서 해당 값을 확인하세요." }],
    calculate({ slabLength, slabWidth, slabThickness, concreteAllowance, bagYield }) {
      const volume = new Decimal(slabLength).mul(slabWidth).mul(slabThickness).div(100);
      const order = volume.mul(new Decimal(concreteAllowance).div(100).plus(1));
      const liters = order.mul(1000);
      return { headline: order + " m³", subline: "여유분을 포함한 주문 부피",
        rows: [{ label: "설계 치수 기준 부피", value: volume + " m³" }, { label: "리터 환산", value: liters + " L" }, { label: "필요 포대 수", value: liters.div(bagYield).ceil() + "포대" }], chart: [] };
    }
  }
];
