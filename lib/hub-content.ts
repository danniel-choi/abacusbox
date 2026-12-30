import type { CalculatorGroup } from "@/lib/calculator-directory";
import { getFeaturedFortuneYear } from "@/lib/fortune-year";

const featuredFortuneYear = getFeaturedFortuneYear();

export type HubKey = "tax" | "labor" | "loan" | "real-estate" | "stock" | "health" | "daily" | "life" | "game" | "saju" | "business" | "math" | "science";

export type HubContent = {
  key: HubKey;
  group: CalculatorGroup;
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  sections: { title: string; body: string }[];
  checklist: string[];
  featuredSlugs: string[];
  blogSlugs: string[];
};

export const hubContents: Record<HubKey, HubContent> = {
  tax: {
    key: "tax",
    group: "tax",
    path: "/tax",
    eyebrow: "세금·절세 허브",
    title: "연말정산·소득세·상속세 세금 계산기",
    description: "연말정산 환급액, 근로소득세, 종합소득세, 상속세, 연금 세액공제처럼 자주 찾는 세금 계산기를 한곳에 모았습니다.",
    featuredSlugs: ["year-end-tax-settlement", "earned-income-tax", "comprehensive-income-tax", "inheritance-tax", "pension-tax", "retirement-income-tax"],
    blogSlugs: ["year-end-tax-refund-checklist-2026", "earned-income-tax-vs-net-salary", "inheritance-tax-basic-deductions", "property-tax-holding-cost-guide"],
    sections: [
      {
        title: "연말정산과 소득세는 결정세액 흐름을 함께 봐야 합니다.",
        body: "연말정산 환급액은 이미 낸 세금과 최종 결정세액의 차이로 정해집니다. 근로소득세, 종합소득세, 연말정산 계산기를 이어서 보면 총급여, 과세표준, 산출세액, 세액공제가 어떤 순서로 작동하는지 이해하기 쉽습니다."
      },
      {
        title: "세금 계산기는 검색 전환용이 아니라 신고 전 점검 도구입니다.",
        body: "계산기는 빠른 판단을 돕는 추정 도구입니다. 공제 요건, 한도, 가족관계, 사전증여, 회사 제출자료, 국세청 간소화 자료 같은 세부 조건은 실제 신고 과정에서 다시 확인해야 합니다."
      },
      {
        title: "상속세와 연금 절세까지 함께 비교할 수 있습니다.",
        body: "상속세는 상속재산가액보다 공제 구조가 결과를 크게 바꿉니다. 연금저축·IRP 세액공제는 연말정산 환급 가능성에 영향을 줄 수 있어 세금 계산기 모음에서 함께 확인하는 것이 좋습니다."
      }
    ],
    checklist: ["총액과 과세대상 금액을 분리했는지 확인", "공제 항목의 적용 요건과 한도 확인", "월별 원천징수와 연간 정산의 차이 이해", "결과가 크거나 복잡하면 전문가 상담 병행"]
  },
  labor: {
    key: "labor",
    group: "labor",
    path: "/labor",
    eyebrow: "급여·노무 허브",
    title: "급여, 퇴직, 휴가 계산기",
    description: "최저임금, 임금체불, 실수령액, 퇴직금, 주휴수당, 연차수당, 실업급여처럼 근로자가 자주 확인하는 계산을 기준별로 묶었습니다.",
    featuredSlugs: ["minimum-wage", "unpaid-wage", "net-salary", "samsung-skhynix-bonus", "severance", "weekly-holiday", "annual-leave"],
    blogSlugs: ["net-salary-actual-take-home-guide-20261109", "weekly-holiday-pay-eligibility-guide-20261109", "minimum-wage-monthly-pay-guide-20261109", "severance-average-wage-guide-20261109", "samsung-skhynix-performance-bonus-guide", "weekly-holiday-pay-part-time-guide", "unemployment-guide-2026", "severance-common-mistakes-2026", "net-salary-payslip-checklist"],
    sections: [
      {
        title: "노무 계산은 기간과 기준임금이 핵심입니다.",
        body: "최저임금, 임금체불, 퇴직금, 연차수당, 주휴수당은 모두 근무기간과 임금 기준을 어떻게 잡느냐에 따라 결과가 달라집니다. 입사일, 퇴사일, 소정근로시간, 평균임금, 통상임금을 분리해서 입력해야 합니다."
      },
      {
        title: "급여명세서와 계산기 결과를 함께 봐야 합니다.",
        body: "실제 지급액은 4대 보험, 소득세, 비과세 항목, 수당 구조가 함께 반영됩니다. 계산 결과가 급여명세서와 다르면 총지급액과 과세급여, 공제 항목을 순서대로 비교해 보세요."
      },
      {
        title: "제도 요건을 함께 확인해야 합니다.",
        body: "실업급여, 육아휴직, 연차는 계산액만으로 판단하기 어렵습니다. 수급자격, 근속기간, 출근율, 신청 시기 같은 요건을 함께 확인해야 실제 받을 수 있는 금액에 가까워집니다."
      }
    ],
    checklist: ["입사일과 퇴사일을 정확히 입력", "소정근로시간과 실제 근무시간 구분", "평균임금과 통상임금의 차이 확인", "급여명세서의 비과세 항목 확인"]
  },
  loan: {
    key: "loan",
    group: "loan",
    path: "/loan",
    eyebrow: "대출·부동산 허브",
    title: "대출 상환과 부동산 비용 계산기",
    description: "대출이자, DSR, 원리금 상환, 청약 가점, 대환대출, 중도상환수수료, 취득세와 보유비용을 비교할 수 있습니다.",
    featuredSlugs: ["loan-interest", "debt-relief-calculator", "loan-dsr", "housing-subscription", "loan-amortization", "refinance-calculator", "real-estate-acquisition-tax"],
    blogSlugs: ["loan-interest-monthly-payment-guide-20261109", "loan-interest-scenario-20261108-01-hourly", "dsr-ltv-practical-difference", "loan-prepayment-before-refinance", "property-tax-holding-cost-guide"],
    sections: [
      {
        title: "대출은 월 납입액과 총비용을 같이 봐야 합니다.",
        body: "금리가 낮아도 기간이 길어지면 총이자가 늘 수 있습니다. 원리금균등, 원금균등, 만기일시 방식은 월 부담과 총비용이 서로 다르므로 같은 금액이라도 상환방식별 비교가 필요합니다."
      },
      {
        title: "한도 계산과 상환 계산은 목적이 다릅니다.",
        body: "DSR은 소득 대비 상환능력을 보는 지표이고, LTV는 담보가치 대비 대출비율을 보는 지표입니다. 대출 실행 전에는 한도, 월 납입액, 중도상환 비용을 따로 계산해야 합니다."
      },
      {
        title: "부동산 비용은 세금과 유지비까지 포함해야 합니다.",
        body: "취득세, 재산세, 중개보수, 관리비, 수선비를 제외하면 실제 보유 부담을 과소평가하기 쉽습니다. 매수 전에는 초기비용과 보유비용을 분리해 월 단위 현금흐름으로 환산해 보세요."
      }
    ],
    checklist: ["상환방식별 총이자 비교", "DSR과 LTV를 분리해 확인", "중도상환수수료와 대환 비용 반영", "취득세와 보유세를 함께 점검"]
  },
  "real-estate": {
    key: "real-estate",
    group: "loan",
    path: "/real-estate",
    eyebrow: "부동산 의사결정 허브",
    title: "집을 사고·팔고·보유할 때 필요한 부동산 계산기",
    description: "매수·매도·보유·대출·전월세 단계별로 필요한 세금, 자금, 대출, 임대 비용 계산기를 한곳에서 비교하세요.",
    featuredSlugs: ["real-estate-acquisition-tax", "capital-gains-tax", "property-tax", "monthly-home-cost", "loan-dsr", "jeonse-vs-monthly-rent", "real-estate-brokerage-fee"],
    blogSlugs: ["loan-interest-scenario-20261108-01", "dsr-ltv-practical-difference", "loan-prepayment-before-refinance", "property-tax-holding-cost-guide"],
    sections: [
      {
        title: "부동산 계산은 거래 단계부터 나누어야 합니다.",
        body: "집을 살 때는 취득세·중개보수·대출 한도, 팔 때는 양도차익·세금·대출 상환, 보유할 때는 재산세·관리비·임대 현금흐름을 따로 계산해야 실제 필요한 자금이 보입니다."
      },
      {
        title: "매매가격 외의 비용까지 한 번에 비교하세요.",
        body: "취득·양도 비용, 보증금, 이자, 수리비, 공실과 같은 부대비용을 놓치면 매수·매도·임대 판단이 달라질 수 있습니다. 각 계산기의 입력 기준과 제외 항목을 함께 확인하세요."
      },
      {
        title: "공식 기준과 개인 조건을 마지막에 재확인하세요.",
        body: "세금과 대출 규정은 기준일·지역·주택 수·보유·거주 요건에 따라 달라집니다. 결과는 신고·계약·대출 실행 전 검토용 참고값으로 활용하세요."
      }
    ],
    checklist: ["매수·매도·보유 단계 구분", "세금과 금융비용을 분리해 입력", "보증금·중개보수·수리비 포함 여부 확인", "계약 전 공식 기관과 전문가에게 재확인"]
  },
  stock: {
    key: "stock",
    group: "investment",
    path: "/stock",
    eyebrow: "투자·주식 허브",
    title: "주식·ETF·암호화폐 투자 계산기",
    description: "국내 ETF 장기투자, 주식 매매 손익, 추가 매수 후 평균단가, PER/PBR 가치평가, 암호화폐 적립식 투자 성장 시나리오를 한곳에서 비교할 수 있습니다.",
    featuredSlugs: ["wealth-planning-calculator", "kr-etf", "stock-return", "crypto-investment-growth", "stock-average-price", "stock-valuation", "compound-interest"],
    blogSlugs: ["stock-calculator-before-trading", "irp-tax-credit-strategy-2026", "dsr-ltv-practical-difference"],
    sections: [
      {
        title: "투자 계산은 수익률보다 실제 손익이 먼저입니다.",
        body: "수익률은 보기 쉬운 숫자지만, 실제 판단에는 매수 총비용, 매도 실수령액, 수수료, 거래세, 환율, 투자 기간이 함께 필요합니다. 특히 단기 매매와 변동성이 큰 자산은 작은 비용 차이도 누적 손익에 영향을 줍니다."
      },
      {
        title: "ETF 장기투자는 분배금과 비용을 함께 봐야 합니다.",
        body: "국내상장 ETF는 같은 수익률 가정이라도 분배금 재투자 여부, 총보수·기타비용, 국내주식형인지 기타 ETF인지에 따라 세후 결과가 달라집니다. 장기 적립식 투자는 매월 넣을 수 있는 금액과 비용률을 함께 점검하는 것이 좋습니다."
      },
      {
        title: "암호화폐 적립식 투자는 여러 시나리오를 함께 봐야 합니다.",
        body: "비트코인과 알트코인은 장기 성장 기대가 있어도 중간 낙폭이 클 수 있습니다. 기준 수익률만 보지 말고 보수·낙관 시나리오를 함께 비교해 투자금 규모와 기간을 조정하는 것이 좋습니다."
      },
      {
        title: "PER/PBR은 참고 배수이지 정답이 아닙니다.",
        body: "PER과 PBR은 종목을 빠르게 비교하는 데 유용하지만 성장률, 이익 안정성, 부채, 업종 사이클을 모두 설명하지는 못합니다. 계산값은 후보를 좁히는 출발점으로 쓰는 것이 좋습니다."
      }
    ],
    checklist: ["수수료와 거래세를 함께 반영", "평균단가보다 총 투자금 변화 확인", "암호화폐는 손실 시나리오도 함께 확인", "업종 평균 배수와 성장률 차이 비교"]
  },
  health: {
    key: "health",
    group: "health",
    path: "/health",
    eyebrow: "건강·운동 허브",
    title: "BMI, 칼로리, 임신·배란, 운동 계산기",
    description: "BMI, 기초대사량, 칼로리, 일일 섭취 권장량, 배란일, 임신 주수, 1RM, 러닝 페이스를 건강·운동 목적별로 모았습니다.",
    featuredSlugs: ["bmi", "calorie-calculator", "ovulation-calculator", "pregnancy-week-calculator", "daily-intake", "bmr-calculator"],
    blogSlugs: ["bmi-calculator-health-check", "daily-intake-rdi-guide", "calorie-goal-planning-guide"],
    sections: [
      {
        title: "건강 계산은 하나의 숫자로 판단하지 않습니다.",
        body: "BMI, 표준체중, 기초대사량, 칼로리는 각각 보는 기준이 다릅니다. 체중 상태를 볼 때는 BMI와 표준체중을 함께 보고, 식단 목표를 잡을 때는 BMR과 활동량, 목표 칼로리를 이어서 확인하는 것이 좋습니다."
      },
      {
        title: "운동 목표는 페이스와 강도를 분리해 봅니다.",
        body: "러닝 페이스는 거리와 시간을 기준으로 훈련 강도를 점검하고, 1RM 계산기는 근력 운동 중량 계획을 돕습니다. 무리한 목표보다 현재 기록에서 조금씩 조정하는 방식이 안전합니다."
      },
      {
        title: "수면과 섭취량은 생활 리듬에 맞춰 조정해야 합니다.",
        body: "수면 주기, 권장 섭취량, 배란일, 임신 주수 계산은 참고값입니다. 나이, 성별, 활동량, 건강 상태, 생리주기, 진료 결과에 따라 필요한 판단이 달라질 수 있으므로 결과를 출발점으로 삼아 조정하세요."
      }
    ],
    checklist: ["BMI와 체중 범위를 함께 확인", "BMR과 활동량을 구분", "배란·임신 계산은 의료 판단으로 쓰지 않기", "운동 중량과 러닝 페이스는 현재 기록 기준으로 조정"]
  },
  daily: {
    key: "daily",
    group: "daily",
    path: "/daily",
    eyebrow: "일상 도구 허브",
    title: "날짜, 단위, 내신, 촌수 계산기",
    description: "날짜 차이, D-Day, 기념일, 만 나이, 내신 등급, 촌수, 단위변환, 퍼센트처럼 자주 쓰는 빠른 도구를 모았습니다.",
    featuredSlugs: ["date-diff", "dday", "school-grade", "kinship-calculator", "anniversary-calculator", "unit-converter"],
    blogSlugs: ["distance-calculator-how-to-use", "unit-converter-comparison-20260924-00-hourly", "math-notes-classroom-guide"],
    sections: [
      {
        title: "일상 도구는 빠르게 꺼내 쓰는 계산입니다.",
        body: "D-day, 날짜 차이, 단위 변환, 퍼센트 계산처럼 반복해서 쓰는 계산은 깊은 설명보다 입력과 결과가 빠르게 이어지는 것이 중요합니다. 자주 쓰는 유틸을 한곳에 모아 검색 시간을 줄였습니다."
      },
      {
        title: "기준일과 단위를 먼저 맞추면 실수가 줄어듭니다.",
        body: "날짜 계산은 시작일 포함 여부, 단위 변환은 원본 단위, 퍼센트 계산은 기준값을 먼저 확인해야 합니다. 작은 기준 차이가 결과를 완전히 바꿀 수 있습니다."
      },
      {
        title: "업무와 공부에도 함께 쓸 수 있습니다.",
        body: "텍스트 세기, 비밀번호 생성, 스톱워치, 학점·내신 등급·촌수 계산 같은 도구는 일상뿐 아니라 문서 작성, 공부, 가족관계 정리, 일정 관리에 바로 사용할 수 있습니다."
      }
    ],
    checklist: ["기준일과 종료일 확인", "원본 단위 확인", "퍼센트 기준값 확인", "텍스트·비밀번호는 목적에 맞춰 다시 점검"]
  },
  life: {
    key: "life",
    group: "life",
    path: "/life",
    eyebrow: "생활 계산 허브",
    title: "교통, 반려동물, 지원금, 생활비 계산기",
    description: "반려동물 나이, 자동차 검사 기간, 교통 과태료, 유류비, K패스 환급, 출산 지원금처럼 실제 생활 판단에 필요한 계산을 모았습니다.",
    featuredSlugs: ["pet-age", "vehicle-inspection-period", "traffic-fine-penalty", "fuel-cost", "kpass-refund", "childbirth-grant"],
    blogSlugs: ["moving-cost-comparison-20260926-02-hourly", "distance-calculator-how-to-use", "car-maintenance-mistakes-20260926-01-hourly"],
    sections: [
      {
        title: "생활 계산기는 실제 선택을 돕는 도구입니다.",
        body: "교통비, 차량비, 자동차 검사 기간, 지원금, 반려동물 나이처럼 생활 속 계산은 단순 숫자보다 다음 행동과 연결됩니다. 예상 금액과 조건을 먼저 확인하면 신청, 납부, 비교의 우선순위를 잡기 쉽습니다."
      },
      {
        title: "제도형 계산은 조건을 함께 봐야 합니다.",
        body: "K패스 환급, 출산 지원금, 과태료 감경처럼 제도와 연결된 계산은 지역, 기간, 신청 요건에 따라 달라질 수 있습니다. 계산 결과와 함께 공식 안내를 다시 확인하는 흐름이 필요합니다."
      },
      {
        title: "생활비와 이동비는 함께 비교하면 좋습니다.",
        body: "유류비, 대중교통 환급, 차량 유지비, 이동 거리처럼 생활비에 영향을 주는 항목은 서로 연결되어 있습니다. 한 가지 비용만 보지 말고 월 단위 부담으로 환산해 비교해 보세요."
      }
    ],
    checklist: ["신청·납부 요건 확인", "월 단위 비용으로 환산", "지역별 기준 확인", "공식 안내와 계산 결과 함께 비교"]
  },
  game: {
    key: "game",
    group: "game",
    path: "/game",
    eyebrow: "게임 계산 허브",
    title: "랭크 상승, 전투 방어, 감도와 확률 게임 계산기",
    description: "랭크 상승에 필요한 경기 수, 방어력·마법저항 유효체력, 리니지 클래식 성장 등급, 뽑기 확률, 디아블로2 공속, 롤 스킬 가속, FPS 감도처럼 게임 플레이 판단에 필요한 도구를 모았습니다.",
    featuredSlugs: ["market-exchange-calculator", "lineage-classic-lucky-character", "lineage-classic-hunting-efficiency", "rank-climb-calculator", "game-effective-health-calculator", "rank-rarity-calculator", "diablo2-attack-speed", "lol-skill-haste", "edpi-calculator"],
    blogSlugs: ["draw-probability-checklist-20260901-15-hourly", "poker-equity-calculator-scenario-20260902-18-hourly", "random-number-guide-20260904-05-hourly"],
    sections: [
      {
        title: "게임 계산은 확률과 체감값을 빠르게 확인하는 데 유용합니다.",
        body: "가챠 확률, 포커 에쿼티, 블록스 프루츠 거래 가치, 롤 스킬 가속처럼 확률과 체감값이 들어간 게임은 직감만으로 판단하기 어렵습니다. 같은 비용과 횟수라도 성공 확률과 기대값을 숫자로 보면 무리한 지출이나 과한 기대를 줄일 수 있습니다."
      },
      {
        title: "전투 체감은 실제 쿨타임으로 바꿔 봐야 합니다.",
        body: "리그 오브 레전드의 스킬 가속이나 디아블로2의 IAS는 표시 수치가 그대로 체감 속도로 이어지지 않습니다. 최종 쿨타임, 공격 프레임, 분당 사용 가능 횟수, 다음 브레이크포인트를 같이 보면 아이템 빌드 선택이 쉬워집니다."
      },
      {
        title: "게임 재화는 실제 결제 단가를 먼저 확인해야 합니다.",
        body: "로블록스 로벅스처럼 패키지 단위로 판매되는 재화는 1개당 가격이 고정되어 있지 않습니다. 구매 경로와 패키지를 나누어 보면 같은 Robux라도 실제 원화 단가와 최소 결제금액이 달라질 수 있습니다."
      },
      {
        title: "업그레이드형 게임은 자원과 시간을 따로 봐야 합니다.",
        body: "클래시 오브 클랜즈처럼 장인 시간이 병목인 게임은 자원이 준비되어도 대기열 때문에 완료가 늦어질 수 있습니다. 부족 자원, 파밍 기간, 장인 시간, 포션 절감 시간을 나눠 보면 다음 업그레이드 순서를 정하기 쉽습니다."
      },
      {
        title: "사냥 효율은 경험치와 순수익을 같이 봐야 합니다.",
        body: "리니지 클래식 사냥터는 시간당 경험치가 높아도 물약비와 버프 비용이 커지면 실제 순수익이 낮아질 수 있습니다. 사냥 전후 기록을 남기면 내 캐릭터 기준으로 효율 좋은 사냥터를 더 정확히 고를 수 있습니다."
      },
      {
        title: "이적시장 판매는 수수료 할인 구조를 먼저 봐야 합니다.",
        body: "FC온라인 이적시장처럼 기본 수수료와 PC방, TOP CLASS, 쿠폰 할인이 함께 적용되는 구조는 판매가만 봐서는 실제 수령 BP를 알기 어렵습니다. 최종 수령액과 실효 수수료율을 함께 확인하면 매도 타이밍을 판단하기 쉽습니다."
      },
      {
        title: "제작형 게임은 재료를 역산하면 파밍 목표가 선명해집니다.",
        body: "리니지 클래식 축캐 판정처럼 성장 수치가 중요한 게임은 직업과 스탯 조건을 같이 봐야 하고, 디아블로3 보석처럼 하위 재료를 여러 단계로 조합하는 콘텐츠는 목표 등급만 보고는 필요한 골드와 재료가 잘 보이지 않습니다."
      },
      {
        title: "FPS 감도는 eDPI와 cm/360을 함께 봐야 합니다.",
        body: "DPI와 인게임 감도만 보면 장비 변경 후 체감이 흔들릴 수 있습니다. eDPI와 cm/360을 같이 확인하면 같은 게임 안에서 감도 기준을 유지하거나 목표 감도로 이동하기 쉽습니다."
      },
      {
        title: "전적 계산은 목표를 현실적으로 잡는 기준이 됩니다.",
        body: "승률, 무승부, 패배 수를 나누어 보면 목표 승률까지 필요한 추가 승리 수가 보입니다. 랭크 게임이나 팀전에서는 현재 전적을 기준으로 무리한 목표인지 먼저 확인하는 것이 좋습니다."
      }
    ],
    checklist: ["성공 확률과 횟수 분리", "게임별 특수 규칙 확인", "DPI와 인게임 감도 함께 기록", "목표 승률까지 필요한 경기 수 확인"]
  },
  saju: {
    key: "saju",
    group: "saju",
    path: "/saju",
    eyebrow: "사주 계산 허브",
    title: `${featuredFortuneYear} 신년운세·토정비결·띠별 운세 계산기`,
    description: `${featuredFortuneYear}년 새해 운세를 생년월일로 확인하세요. 신년운세와 토정비결, 삼재·띠별 운세부터 만세력과 오행까지 무료 계산기를 한곳에 모았습니다.`,
    featuredSlugs: ["new-year-fortune", "tojeong-bigyeol", "yearly-fortune-keyword", "samjae-calculator", "korean-zodiac", "manse-ryeok", "saju-five-elements", "tarot-birth-card-calculator", "mbti-compatibility", "zodiac-compatibility"],
    blogSlugs: ["samjae-calculator-solar-lunar-guide-20261109", "one-in-eight-billion-life-calculator", "calcrule-content-hub-launch", "zodiac-sign-guide-20260901-17-hourly", "lunar-solar-converter-checklist-20260902-21-hourly"],
    sections: [
      {
        title: "사주 계산은 기준 날짜와 시간이 먼저입니다.",
        body: "띠와 육십갑자는 태어난 해를 기준으로 빠르게 확인할 수 있지만, 만세력과 오행, 일간, 시주는 생년월일시가 함께 필요합니다. 출생시각을 모를 때는 정오 기준으로 먼저 보고, 결과가 중요한 경우에는 정확한 출생시각으로 다시 계산하는 것이 좋습니다."
      },
      {
        title: "입춘과 절기 경계는 결과를 바꿀 수 있습니다.",
        body: "사주에서는 양력 1월 1일보다 입춘을 기준으로 연도를 나누는 경우가 많습니다. 입춘 전후 출생자는 띠, 연주, 삼재, 만세력 결과가 달라질 수 있으므로 간이 계산 결과와 전문 만세력을 함께 비교해 보세요."
      },
      {
        title: "신살과 귀인은 위치 확인용으로 가볍게 봅니다.",
        body: "화개살, 역마살, 천을귀인, 문창귀인 같은 항목은 해석 체계가 다양합니다. 계산의정석에서는 위치와 간단한 판정을 보여주는 참고 도구로 제공하며, 운세 판단은 재미와 기록용으로 활용하는 편이 좋습니다."
      },
      {
        title: "타로 탄생 카드는 양력 생일 기준으로 봅니다.",
        body: "타로 탄생 카드 계산기는 생년월일을 메이저 아르카나 번호로 줄여 성격 카드와 영혼 카드 조합을 보여줍니다. 음력 생일은 먼저 양력으로 변환한 뒤 입력하면 같은 기준으로 비교할 수 있습니다."
      }
    ],
    checklist: ["양력·음력 기준 확인", "출생시각 입력 여부 확인", "입춘 경계일은 전문 만세력과 비교", "타로 탄생 카드는 양력 날짜로 입력", "신살·귀인은 위치 확인용으로 보기"]
  },
  business: {
    key: "business",
    group: "business",
    path: "/business",
    eyebrow: "사업·판매 허브",
    title: "판매 수익과 사업 비용 계산기",
    description: "부가세, 판매수익, 애드센스·유튜브 광고 수익, 손익분기점, 구독 매출, 물류비처럼 소규모 사업자가 자주 보는 숫자를 정리했습니다.",
    featuredSlugs: ["vat", "seller-profit", "adsense-revenue", "youtube-ad-revenue", "break-even", "subscription-revenue"],
    blogSlugs: ["break-even-checklist-20260926-00-hourly", "moving-cost-comparison-20260926-02-hourly", "mobile-plan-scenario-20260926-03-hourly", "calcrule-content-hub-launch"],
    sections: [
      {
        title: "사업 계산은 매출보다 마진 구조가 먼저입니다.",
        body: "판매가만 보고 수익을 판단하면 플랫폼 수수료, 결제 수수료, 부가세, 배송비, 반품비를 놓치기 쉽습니다. 원가와 고정비, 변동비를 분리해야 실제 남는 금액이 보입니다."
      },
      {
        title: "손익분기점은 가격 결정의 기준이 됩니다.",
        body: "몇 개를 팔아야 고정비를 회수할 수 있는지 알면 광고비와 할인 정책을 더 현실적으로 정할 수 있습니다. 매출 목표보다 먼저 최소 판매량과 안전마진을 계산해 보세요."
      },
      {
        title: "반복 매출은 이탈률과 비용을 함께 봐야 합니다.",
        body: "구독형 상품은 월 반복 매출이 안정적으로 보여도 해지율, 고객 획득비용, 결제 실패율에 따라 실제 수익성이 달라집니다. 단기 매출과 장기 유지비를 함께 비교해야 합니다."
      }
    ],
    checklist: ["판매가와 원가를 분리", "플랫폼·결제·배송 수수료 반영", "고정비와 변동비 구분", "부가세 포함가와 별도가 확인"]
  },
  math: {
    key: "math",
    group: "math",
    path: "/math",
    eyebrow: "수학 도구 허브",
    title: "그래프, 공학용, 수학 노트 도구",
    description: "그래핑 계산기, 공학용 계산기, 행렬 계산기, 수학 노트처럼 학습과 풀이에 필요한 도구를 모았습니다.",
    featuredSlugs: ["math-notes", "graphing-calculator", "scientific-calculator", "matrix-calculator", "geometry-tool", "three-d-calculator"],
    blogSlugs: ["math-notes-classroom-guide"],
    sections: [
      {
        title: "수학 도구는 풀이 과정을 보존해야 합니다.",
        body: "정답만 확인하는 계산기보다 조건, 식, 표, 그래프를 함께 남길 수 있는 도구가 학습에 더 유리합니다. 풀이 과정이 남아야 오답 원인을 찾고 같은 유형을 다시 풀 수 있습니다."
      },
      {
        title: "그래프와 표를 함께 보면 개념이 선명해집니다.",
        body: "함수식만 보면 변화율이나 교점이 잘 보이지 않을 수 있습니다. 그래프와 표를 나란히 확인하면 식의 의미와 값의 변화를 한 번에 이해할 수 있습니다."
      },
      {
        title: "수업, 과외, 자기주도학습에 맞춰 쓸 수 있습니다.",
        body: "수학 노트는 설명 행, 식 행, 그래프 행, 이미지 행을 조합해 풀이 자료를 구성할 수 있습니다. 교사는 예시 노트를 만들고, 학생은 풀이 과정을 단계별로 정리할 수 있습니다."
      }
    ],
    checklist: ["문제 조건을 먼저 글로 정리", "식과 그래프를 같은 화면에서 비교", "표로 값의 변화를 확인", "풀이 과정을 저장하거나 다시 불러오기"]
  },
  science: {
    key: "science",
    group: "science",
    path: "/science",
    eyebrow: "과학 도구 허브",
    title: "전기·물리·천문 과학 계산기",
    description: "전류·전압 사용량, 탈출속도, 궤도주기, 달의 위상, 천체 밝기와 일출·일몰처럼 과학 개념을 직접 계산하는 도구를 모았습니다.",
    featuredSlugs: ["current-voltage-calculator", "escape-velocity-calculator", "orbital-period-calculator", "moon-phase-calculator", "sunrise-sunset-calculator", "light-year-parsec-converter"],
    blogSlugs: [],
    sections: [
      {
        title: "과학 계산은 단위와 가정을 먼저 확인해야 합니다.",
        body: "전압·전류·전력, 거리·시간·속도, 천체의 밝기와 궤도 계산은 입력 단위와 기준값이 결과에 직접 영향을 줍니다. 입력 전에 단위와 적용한 공식을 확인하세요."
      },
      {
        title: "물리와 천문 개념을 결과와 함께 확인하세요.",
        body: "탈출속도, 궤도주기, 광년·파섹, 달의 위상과 천체 밝기 계산기는 공식을 숫자로 확인하는 학습 도구입니다. 실제 관측이나 정밀 설계에는 별도의 조건과 전문 자료가 필요합니다."
      },
      {
        title: "전기 사용량은 단순 예상값으로 활용하세요.",
        body: "전압과 전류로 계산한 소비전력·kWh는 비교용 예상값입니다. 역률, 전원 효율, 대기전력, 누진제와 기본요금이 실제 측정값과 청구액에 추가로 영향을 줄 수 있습니다."
      }
    ],
    checklist: ["입력값의 단위 확인", "공식과 계산 가정 확인", "관측·설계에는 실제 조건 추가", "전기요금은 공식 고지서와 비교"]
  }
};

export const hubOrder: HubKey[] = ["tax", "labor", "loan", "stock", "health", "daily", "life", "game", "saju", "business", "math", "science"];
