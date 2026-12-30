export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: "노무 가이드" | "금융 가이드" | "세금 가이드" | "건강 가이드" | "생활 가이드" | "게임 가이드" | "사업 가이드" | "수학 도구" | "운영";
  publishedAt: string;
  updatedAt?: string;
  includeInFeed?: boolean;
  readTime: string;
  tags: string[];
  content: string[];
  calculatorSlug?: string;
  references?: { label: string; url: string }[];
  visual?: BlogVisual;
};

export type BlogVisual = {
  headline: string;
  subhead: string;
  cards: { label: string; value: string; caption: string }[];
  table: { title: string; columns: string[]; rows: string[][] };
  flow: { title: string; steps: { label: string; detail: string }[] };
};

export type CommunityPost = {
  slug: string;
  title: string;
  excerpt: string;
  board: "질문답변" | "사례공유" | "공지";
  author: string;
  publishedAt: string;
  comments: number;
  likes: number;
  content: string[];
};

type AutoBlogMeta = {
  title: string;
  category: BlogPost["category"];
  audience: string;
  description: string;
  tags: string[];
  hubLabel?: string;
  relatedTitles?: string[];
};

const hourlyAutoBlogMeta: Record<string, AutoBlogMeta> = {
  "break-even": {
    title: "원가율·손익분기점 계산기",
    category: "사업 가이드",
    audience: "셀러, 자영업자, 소규모 사업 운영자",
    description: "판매가, 원가, 월 고정비를 기준으로 원가율과 손익분기 판매수량을 계산합니다.",
    tags: ["손익분기점", "원가율", "판매수익"]
  },
  "car-maintenance": {
    title: "자동차 유지비 계산기",
    category: "생활 가이드",
    audience: "차량 보유자, 구매 검토자",
    description: "주행거리, 연비, 유류비, 보험료, 세금, 주차비를 기준으로 월 자동차 유지비를 계산합니다.",
    tags: ["자동차유지비", "생활비", "월예산"]
  },
  "traffic-fine-penalty": {
    title: "자동차 과태료·범칙금 계산기",
    category: "생활 가이드",
    audience: "교통법규 위반 고지서나 단속 내역을 확인하는 운전자",
    description: "속도위반, 신호위반, 주정차 위반 등 주요 교통법규 위반의 과태료·범칙금·벌점과 감경 가능성을 추정합니다.",
    tags: ["교통과태료", "범칙금", "벌점"]
  },
  "vehicle-inspection-period": {
    title: "자동차 검사 기간 계산기",
    category: "생활 가이드",
    audience: "정기검사·종합검사 일정을 확인하는 운전자",
    description: "차종, 사업용 여부, 신규등록일, 검사유효기간 만료일을 기준으로 자동차 검사 가능 기간과 다음 만료일을 계산합니다.",
    tags: ["자동차검사", "정기검사", "검사만료일"],
    hubLabel: "생활 도구 계산기",
    relatedTitles: ["자동차 과태료·범칙금 계산기", "유류비 계산기"]
  },
  "draw-probability": {
    title: "뽑기 확률 계산기",
    category: "게임 가이드",
    audience: "게임 가챠, 랜덤박스, 이벤트 추첨 확률을 확인하는 사용자",
    description: "1회 성공 확률과 뽑기 횟수를 기준으로 최소 1회 성공 확률, 목표 개수 이상 확률, 기대 성공 횟수와 예상 비용을 계산합니다.",
    tags: ["뽑기확률", "가챠확률", "랜덤박스"]
  },
  "diablo3-gem-calculator": {
    title: "디아블로3 보석 계산기",
    category: "게임 가이드",
    audience: "디아블로3 보석 제작 재료와 골드를 미리 계산하는 플레이어",
    description: "보유한 등급별 보석과 목표 보석 등급·수량을 입력해 필요한 하위 보석, 골드, 죽음의 숨결, 제작 단계를 계산합니다.",
    tags: ["디아블로3", "보석제작", "죽음의숨결"],
    hubLabel: "게임 계산기",
    relatedTitles: ["피파 수수료 계산기", "뽑기 확률 계산기"]
  },
  "lineage-classic-lucky-character": {
    title: "리니지 클래식 축캐 계산기",
    category: "게임 가이드",
    audience: "리니지 클래식 캐릭터의 HP/MP 성장 등급을 확인하는 플레이어",
    description: "직업, 레벨, CON/WIS, 현재 HP/MP를 입력해 HP 성장과 MP 성장 기준으로 축캐 등급과 S/A/B/C 컷을 계산합니다.",
    tags: ["리니지클래식", "축캐", "HP성장"],
    hubLabel: "게임 계산기",
    relatedTitles: ["디아블로3 보석 계산기", "뽑기 확률 계산기"]
  },
  "lineage-classic-hunting-efficiency": {
    title: "리니지 클래식 사냥 효율 계산기",
    category: "게임 가이드",
    audience: "리니지 클래식 사냥터별 경험치와 아데나 효율을 비교하는 플레이어",
    description: "사냥 전후 경험치, 사냥 시간, 획득 아데나, 잡템 판매액, 물약비·버프비를 입력해 시간당 경험치와 순수익, ATS 3시간 효율을 계산합니다.",
    tags: ["리니지클래식", "사냥효율", "ATS"],
    hubLabel: "게임 계산기",
    relatedTitles: ["리니지 클래식 축캐 계산기", "블록스 프루츠 계산기"]
  },
  "blox-fruits-calculator": {
    title: "블록스 프루츠 계산기",
    category: "게임 가이드",
    audience: "블록스 프루츠 거래 가치와 성장 계획을 비교하는 Roblox 플레이어",
    description: "내 제안과 상대 제안의 가치·수요를 비교해 W/F/L 거래 판정을 보고, 레벨별 스탯 포인트와 마스터리 예상 시간을 계산합니다.",
    tags: ["블록스프루츠", "BloxFruits", "WFL"],
    hubLabel: "게임 계산기",
    relatedTitles: ["리니지 클래식 축캐 계산기", "뽑기 확률 계산기"]
  },
  "robux-calculator": {
    title: "로블록스 로벅스 계산기",
    category: "게임 가이드",
    audience: "Robux 구매 전 원화 환산과 패키지 조합을 확인하려는 Roblox 사용자",
    description: "구매 경로와 패키지별 1 Robux 원화 단가를 계산하고, Robux ↔ 원화 환산과 목표 Robux 이상 최소 구매 조합을 확인합니다.",
    tags: ["로벅스", "Robux", "로블록스"],
    hubLabel: "게임 계산기",
    relatedTitles: ["블록스 프루츠 계산기", "뽑기 확률 계산기"]
  },
  "clash-of-clans-calculator": {
    title: "클래시 오브 클랜즈 계산기",
    category: "게임 가이드",
    audience: "클래시 오브 클랜 업그레이드 자원과 장인 시간을 미리 계산하는 플레이어",
    description: "업그레이드 비용, 보유 자원, 하루 수급량, 장인 시간, 장인 포션, 골드 패스 할인을 입력해 부족 자원과 파밍 기간, 보석 단축 참고값을 계산합니다.",
    tags: ["클래시오브클랜", "COC", "업그레이드"],
    hubLabel: "게임 계산기",
    relatedTitles: ["로블록스 로벅스 계산기", "리니지 클래식 사냥 효율 계산기"]
  },
  "lol-skill-haste": {
    title: "리그 오브 레전드 스킬 가속 계산기",
    category: "게임 가이드",
    audience: "롤 아이템 빌드별 실제 쿨타임과 목표 스킬 가속을 확인하는 플레이어",
    description: "기본 쿨타임, 스킬 가속, 궁극기 가속, 고정 쿨타임 감소를 입력해 최종 쿨타임과 기존 쿨감률 환산, 목표 쿨타임 필요 가속을 계산합니다.",
    tags: ["리그오브레전드", "스킬가속", "쿨타임"],
    hubLabel: "게임 계산기",
    relatedTitles: ["게임 승률 계산기", "eDPI 계산기"]
  },
  "diablo2-attack-speed": {
    title: "디아블로2 공속 계산기",
    category: "게임 가이드",
    audience: "디아블로2 레저렉션에서 IAS와 WSM 기준 공격 프레임을 확인하는 플레이어",
    description: "무기 베이스 WSM, 무기 IAS, 장비 IAS, 광신·폭발적인 속도, 감속 효과를 입력해 EIAS, 공격 프레임, 초당 공격 횟수와 다음 브레이크포인트를 계산합니다.",
    tags: ["디아블로2", "공속", "IAS"],
    hubLabel: "게임 계산기",
    relatedTitles: ["디아블로3 보석 계산기", "리그 오브 레전드 스킬 가속 계산기"]
  },
  "fc-transfer-fee": {
    title: "피파 수수료 계산기",
    category: "게임 가이드",
    audience: "FC온라인 선수 판매 전 최종 수령 BP를 확인하는 사용자",
    description: "판매 예정 금액, 판매 인원, 기본 수수료 40%, 프리미엄 PC방, TOP CLASS, 쿠폰 할인율과 최대 할인 한도를 반영해 최종 수령 BP를 계산합니다.",
    tags: ["FC온라인", "피파수수료", "이적시장"],
    hubLabel: "게임 계산기",
    relatedTitles: ["게임 승률 계산기", "뽑기 확률 계산기"]
  },
  "win-rate-calculator": {
    title: "게임 승률 계산기",
    category: "게임 가이드",
    audience: "랭크 게임, 팀전, 리그 전적을 관리하는 사용자",
    description: "승, 무, 패 전적을 기준으로 전체 승률, 승패 기준 승률, 승점, 목표 승률까지 필요한 추가 승리 수를 계산합니다.",
    tags: ["게임승률", "전적관리", "목표승률"],
    hubLabel: "게임 계산기",
    relatedTitles: ["포커 승률 계산기", "뽑기 확률 계산기"]
  },
  "edpi-calculator": {
    title: "eDPI 계산기",
    category: "게임 가이드",
    audience: "FPS 게임에서 DPI와 인게임 감도를 맞추려는 사용자",
    description: "마우스 DPI와 인게임 감도로 eDPI를 계산하고 DPI 변경 시 같은 감도를 유지할 새 감도를 계산합니다.",
    tags: ["eDPI", "FPS감도", "마우스DPI"],
    hubLabel: "게임 계산기",
    relatedTitles: ["마우스 감도 변환 계산기", "에임 테스트"]
  },
  "mouse-sensitivity-converter": {
    title: "마우스 감도 변환 계산기",
    category: "게임 가이드",
    audience: "FPS 게임에서 cm/360 기준으로 감도를 조정하는 사용자",
    description: "현재 cm/360, DPI, 인게임 감도를 기준으로 목표 cm/360에 맞는 새 감도와 eDPI를 계산합니다.",
    tags: ["마우스감도", "cm360", "FPS"],
    hubLabel: "게임 계산기",
    relatedTitles: ["eDPI 계산기", "게임 승률 계산기"]
  },
  "poker-equity-calculator": {
    title: "포커 승률 계산기",
    category: "게임 가이드",
    audience: "텍사스 홀덤 핸드와 보드 상황의 승률을 확인하는 사용자",
    description: "플레이어의 핸드와 보드 카드를 기준으로 텍사스 홀덤 승률과 에쿼티를 시뮬레이션합니다.",
    tags: ["포커", "홀덤", "승률"],
    hubLabel: "게임 계산기",
    relatedTitles: ["게임 승률 계산기", "뽑기 확률 계산기"]
  },
  "random-number": {
    title: "랜덤 숫자 생성기",
    category: "게임 가이드",
    audience: "게임, 추첨, 자리 배정에 무작위 숫자가 필요한 사용자",
    description: "최소값과 최대값 사이에서 중복 허용 여부를 선택해 임의 숫자를 생성합니다.",
    tags: ["랜덤", "추첨", "무작위"],
    hubLabel: "게임 계산기",
    relatedTitles: ["뽑기 확률 계산기", "게임 승률 계산기"]
  },
  "moving-cost": {
    title: "이사 비용 계산기",
    category: "생활 가이드",
    audience: "이사 예정자, 포장이사 비교 사용자",
    description: "집 크기, 거리, 엘리베이터 여부, 사다리차 여부를 기준으로 이사 비용을 추정합니다.",
    tags: ["이사비용", "포장이사", "견적비교"]
  },
  "mobile-plan": {
    title: "휴대폰 요금 계산기",
    category: "생활 가이드",
    audience: "요금제 변경 사용자, 통신비 절감 사용자",
    description: "기본요금, 데이터 옵션, 선택약정 할인, 가족결합을 반영해 월 통신비를 계산합니다.",
    tags: ["휴대폰요금", "통신비", "요금제"]
  },
  bmi: {
    title: "BMI 계산기",
    category: "건강 가이드",
    audience: "체중 관리 사용자, 건강 정보 확인 사용자",
    description: "키와 몸무게를 기준으로 BMI 지수와 비만도 구간을 계산합니다.",
    tags: ["BMI", "건강", "체중관리"],
    hubLabel: "건강 계산기",
    relatedTitles: ["칼로리 계산기", "표준체중 계산기"]
  },
  "bmr-calculator": {
    title: "BMR 기초대사량 계산기",
    category: "건강 가이드",
    audience: "운동 목표와 식단 기준을 잡는 사용자",
    description: "성별, 나이, 키, 체중, 활동량을 기준으로 기초대사량과 유지 칼로리를 계산합니다.",
    tags: ["BMR", "기초대사량", "유지칼로리"],
    hubLabel: "건강 계산기",
    relatedTitles: ["칼로리 계산기", "일일 섭취 권장량 계산기"]
  },
  "ideal-weight": {
    title: "이상체중 계산기",
    category: "건강 가이드",
    audience: "건강검진 전후 체중 범위를 확인하는 사용자",
    description: "키를 기준으로 BMI 22 표준체중과 건강 체중 범위를 계산합니다.",
    tags: ["표준체중", "적정체중", "건강체중"],
    hubLabel: "건강 계산기",
    relatedTitles: ["BMI 계산기", "칼로리 계산기"]
  },
  "calorie-calculator": {
    title: "칼로리 계산기",
    category: "건강 가이드",
    audience: "감량, 유지, 증량 목표를 세우는 사용자",
    description: "BMR, TDEE, BMI, 목표 칼로리와 매크로 영양소를 한 번에 계산합니다.",
    tags: ["칼로리", "다이어트", "TDEE"],
    hubLabel: "건강 계산기",
    relatedTitles: ["BMR 기초대사량 계산기", "일일 섭취 권장량 계산기"]
  },
  "daily-intake": {
    title: "일일 섭취 권장량 계산기",
    category: "건강 가이드",
    audience: "하루 권장 칼로리와 탄단지 기준을 확인하는 사용자",
    description: "나이, 성별, 키, 체중, 활동 수준, 목표를 입력해 하루 권장 칼로리와 탄단지 참고량을 계산합니다.",
    tags: ["RDI", "권장섭취량", "탄단지"],
    hubLabel: "건강 계산기",
    relatedTitles: ["칼로리 계산기", "BMI 계산기"]
  },
  "ovulation-calculator": {
    title: "배란일 계산기",
    category: "건강 가이드",
    audience: "배란일과 가임기 참고 기간을 확인하려는 사용자",
    description: "마지막 생리 시작일, 평균 생리주기, 황체기 길이를 기준으로 예상 배란일, 가임기, 다음 생리 예정일을 계산합니다.",
    tags: ["배란일", "가임기", "생리주기"],
    hubLabel: "건강 계산기",
    relatedTitles: ["임신 주수 계산기", "만나이 계산기"]
  },
  "pregnancy-week-calculator": {
    title: "임신 주수 계산기",
    category: "건강 가이드",
    audience: "임신 주수와 출산 예정일을 참고로 확인하려는 사용자",
    description: "마지막 생리 시작일, 수정일, 출산 예정일 기준으로 현재 임신 주수, 삼분기, 주요 시점을 계산합니다.",
    tags: ["임신주수", "출산예정일", "임신계산"],
    hubLabel: "건강 계산기",
    relatedTitles: ["배란일 계산기", "기념일 계산기"]
  },
  "one-rep-max": {
    title: "1RM 계산기",
    category: "건강 가이드",
    audience: "근력 운동 중량을 계획하는 사용자",
    description: "운동 중량과 반복 횟수로 예상 1회 최대 중량과 강도별 훈련 중량을 계산합니다.",
    tags: ["1RM", "근력운동", "운동중량"],
    hubLabel: "건강 계산기",
    relatedTitles: ["BMR 기초대사량 계산기", "러닝 페이스 계산기"]
  },
  "sleep-calculator": {
    title: "수면 계산기",
    category: "건강 가이드",
    audience: "기상 시간에 맞춰 취침 시간을 계획하는 사용자",
    description: "기상 시간과 잠드는 데 걸리는 시간을 기준으로 권장 취침 시간을 계산합니다.",
    tags: ["수면", "취침시간", "수면주기"],
    hubLabel: "건강 계산기",
    relatedTitles: ["러닝 페이스 계산기", "스톱워치"]
  },
  "running-pace": {
    title: "러닝 페이스 계산기",
    category: "건강 가이드",
    audience: "달리기 기록과 목표 페이스를 관리하는 사용자",
    description: "거리와 기록을 입력해 km당 페이스, 평균 속도, 목표 거리 예상 기록을 계산합니다.",
    tags: ["러닝", "페이스", "마라톤"],
    hubLabel: "건강 계산기",
    relatedTitles: ["1RM 계산기", "칼로리 계산기"]
  },
  "korean-age": {
    title: "만나이 계산기",
    category: "생활 가이드",
    audience: "연령 확인 사용자, 서류 작성 사용자",
    description: "생년월일과 기준일을 입력해 현재 만나이와 다음 생일까지 남은 기간을 계산합니다.",
    tags: ["만나이", "생년월일", "기준일"]
  },
  "pet-age": {
    title: "강아지·고양이 나이 계산기",
    category: "생활 가이드",
    audience: "반려동물의 사람 나이와 생애 단계를 확인하려는 반려인",
    description: "강아지와 고양이의 실제 나이를 사람 나이로 환산하고 성장기, 성견·성묘, 시니어, 노령 단계를 확인합니다.",
    tags: ["강아지나이", "고양이나이", "반려동물"]
  },
  "date-diff": {
    title: "날짜 차이 계산기",
    category: "생활 가이드",
    audience: "일정 관리 사용자, 계약 기간 확인 사용자",
    description: "시작일과 종료일 기준으로 날짜 차이와 주·개월 환산값을 계산합니다.",
    tags: ["날짜계산", "기간계산", "일정관리"]
  },
  "unit-converter": {
    title: "단위변환 계산기",
    category: "생활 가이드",
    audience: "생활 계산 사용자, 부동산·쇼핑·해외 단위 확인 사용자",
    description: "길이, 무게, 면적부터 온도·압력·에너지·전력·연비·데이터까지 한 번에 변환합니다.",
    tags: ["단위변환", "공학 단위", "온도변환", "압력변환", "생활계산"]
  },
  percent: {
    title: "퍼센트 계산기",
    category: "생활 가이드",
    audience: "쇼핑, 업무, 공부, 보고서 작성 사용자",
    description: "비율, 증가율, 감소율, 일부 값 계산을 한 번에 할 수 있는 퍼센트 계산기입니다.",
    tags: ["퍼센트", "비율", "증가율"]
  },
  "discount-rate": {
    title: "할인율 계산기",
    category: "생활 가이드",
    audience: "쇼핑 사용자, 판매자, 가격 비교 사용자",
    description: "정가와 판매가를 기준으로 할인금액과 할인율을 계산합니다.",
    tags: ["할인율", "쇼핑", "가격비교"]
  },
  gpa: {
    title: "학점 계산기",
    category: "생활 가이드",
    audience: "대학생, 성적 관리 사용자",
    description: "과목별 학점과 평점, 만점 기준, P/F 이수학점을 반영해 GPA와 백분율 참고값을 계산합니다.",
    tags: ["학점", "성적", "GPA", "백분율"]
  },
  "school-grade": {
    title: "내신 등급 계산기",
    category: "생활 가이드",
    audience: "고등학생, 학부모, 내신 성적을 관리하는 사용자",
    description: "과목별 석차등급과 단위수를 기준으로 5등급제·9등급제 내신 가중평균과 석차 기준 예상 등급을 계산합니다.",
    tags: ["내신등급", "고등학교내신", "성적관리"],
    hubLabel: "일상 도구 계산기",
    relatedTitles: ["학점 계산기", "퍼센트 계산기"]
  },
  "kinship-calculator": {
    title: "촌수 계산기",
    category: "생활 가이드",
    audience: "친척 관계, 가족 호칭, 족보를 정리하는 사용자",
    description: "가족 관계를 선택하거나 공통 조상까지의 세대 수를 입력해 부모, 형제, 사촌, 육촌 같은 친족 촌수를 계산합니다.",
    tags: ["촌수", "가족관계", "친척호칭"],
    hubLabel: "일상 도구 계산기",
    relatedTitles: ["만나이 계산기", "기념일 계산기"]
  },
  "minimum-wage": {
    title: "최저임금 모의 계산기",
    category: "노무 가이드",
    audience: "아르바이트, 근로자, 급여 담당자",
    description: "월 지급액과 주 유급시간을 입력해 2026년 또는 2027년 적용 최저임금 기준으로 환산 시급을 비교합니다.",
    tags: ["최저임금", "최저시급", "월급", "2027 최저임금"]
  },
  "unpaid-wage": {
    title: "임금체불 계산기",
    category: "노무 가이드",
    audience: "급여를 제때 받지 못한 근로자, 퇴직 정산 확인 사용자",
    description: "미지급 월급, 주휴수당, 연차수당, 퇴직금, 연장·야간·휴일수당을 합산해 임금체불 추정액을 계산합니다.",
    tags: ["임금체불", "미지급임금", "노동청신고"]
  },
  unemployment: {
    title: "실업급여 모의계산기",
    category: "노무 가이드",
    audience: "퇴사 예정자, 이직자",
    description: "평균임금, 연령, 고용보험 가입기간을 입력해 구직급여 1일액과 예상 총액을 계산합니다.",
    tags: ["실업급여", "고용보험", "퇴사"]
  },
  severance: {
    title: "퇴직금 계산기",
    category: "노무 가이드",
    audience: "퇴직 예정 근로자, 인사 담당자",
    description: "최근 3개월 임금과 계속근로기간으로 법정 퇴직금 예상액을 계산합니다.",
    tags: ["퇴직금", "평균임금", "근속기간"]
  },
  "weekly-holiday": {
    title: "주휴수당 계산기",
    category: "노무 가이드",
    audience: "아르바이트, 단시간 근로자",
    description: "주 근무시간과 시급을 입력해 예상 주휴수당과 주급을 계산합니다.",
    tags: ["주휴수당", "아르바이트", "근로시간"]
  },
  "hourly-wage": {
    title: "시급 계산기",
    category: "노무 가이드",
    audience: "아르바이트, 단시간 근로자, 급여 비교 사용자",
    description: "시급을 기준으로 일급, 주급, 월급, 연봉과 수당 포함 예상 급여를 계산합니다.",
    tags: ["시급", "월급", "급여계산"]
  },
  "annual-leave": {
    title: "연차수당 계산기",
    category: "노무 가이드",
    audience: "퇴직 예정자, 인사 담당자, 급여 확인 사용자",
    description: "통상임금과 1일 근로시간, 미사용 연차일수를 기준으로 연차수당 예상액을 계산합니다.",
    tags: ["연차수당", "통상임금", "휴가"]
  },
  "annual-leave-grant": {
    title: "연차 발생일수 계산기",
    category: "노무 가이드",
    audience: "근로자, 인사 담당자, 휴가 정산 사용자",
    description: "근속연수, 출근율, 개근 개월 수를 기준으로 법정 연차 발생일수를 계산합니다.",
    tags: ["연차", "휴가", "근속연수"]
  },
  "parental-leave": {
    title: "육아휴직 급여 계산기",
    category: "노무 가이드",
    audience: "육아휴직 예정자, 인사 담당자",
    description: "월 통상임금과 육아휴직 사용 개월 수를 기준으로 육아휴직 급여 예상액을 계산합니다.",
    tags: ["육아휴직", "급여", "고용보험"]
  },
  "net-salary": {
    title: "연봉 실수령액 계산기",
    category: "노무 가이드",
    audience: "직장인, 이직·연봉 협상 준비자, 급여 담당자",
    description: "연봉 또는 월급에서 비과세, 4대보험, 소득세, 지방소득세를 반영해 월 실수령액과 연간 실수령액을 계산합니다.",
    tags: ["연봉", "실수령액", "4대보험", "급여명세서"]
  },
  "samsung-skhynix-bonus": {
    title: "삼전닉스 성과급 계산기",
    category: "노무 가이드",
    audience: "삼성전자·SK하이닉스 성과급 비교 사용자",
    description: "월 기본급과 직접 입력한 성과급률·상한·공제 가정으로 삼성전자와 SK하이닉스 성과급을 비교합니다.",
    tags: ["삼성전자 성과급", "SK하이닉스 성과급", "성과급 계산", "성과급 세후"]
  },
  "debt-relief-calculator": {
    title: "빚 탕감 계산기",
    category: "금융 가이드",
    audience: "채무 상환 부담과 감면 가능 범위를 가늠하려는 사용자",
    description: "총채무, 세후 월소득, 필수지출, 재산과 상환기간으로 단순 예상 상환액과 감면액을 비교합니다.",
    tags: ["빚 탕감", "채무조정", "개인회생", "월 변제금"]
  },
  "military-discharge-date": {
    title: "전역일 계산기",
    category: "생활 가이드",
    audience: "입대 예정자, 현역 복무자, 사회복무요원, 가족",
    description: "입영일과 복무 형태를 기준으로 전역일, D-day, 복무 진행률, 진급 예정일을 계산합니다.",
    tags: ["전역일", "군복무", "D-day", "진급일"]
  },
  "loan-interest": {
    title: "대출 이자 계산기",
    category: "금융 가이드",
    audience: "대출 검토자, 주담대·신용대출 사용자",
    description: "대출금액, 금리, 기간, 상환방식에 따라 월 상환액과 총 이자를 계산합니다.",
    tags: ["대출이자", "금리", "상환"]
  },
  "loan-dsr": {
    title: "대출 DSR/LTV 계산기",
    category: "금융 가이드",
    audience: "주택 구매 예정자, 대출 상담 전 사용자",
    description: "연소득, 주택가격, 금리, 만기로 대출 가능성과 원리금 균등상환액을 시뮬레이션합니다.",
    tags: ["DSR", "LTV", "대출한도"]
  },
  "loan-amortization": {
    title: "대출 상환 스케줄 계산기",
    category: "금융 가이드",
    audience: "대출 실행 전 사용자, 상환 계획 검토 사용자",
    description: "대출금액, 금리, 기간을 기준으로 월 상환액과 총 이자, 초반·후반 상환 구조를 계산합니다.",
    tags: ["대출상환", "상환스케줄", "총이자"]
  },
  "housing-subscription": {
    title: "청약 가점 계산기",
    category: "금융 가이드",
    audience: "민영주택 일반공급 가점제 청약을 준비하는 사용자",
    description: "무주택기간, 부양가족 수, 본인·배우자 청약통장 가입기간을 기준으로 청약 가점 84점 만점 점수를 계산합니다.",
    tags: ["청약", "청약가점", "무주택기간", "부양가족"],
    hubLabel: "대출·부동산 계산기",
    relatedTitles: ["부동산 취득세 계산기", "DSR 계산기"]
  },
  "real-estate-acquisition-tax": {
    title: "부동산 취득세 계산기",
    category: "세금 가이드",
    audience: "주택 매수 예정자, 부동산 비용 확인 사용자",
    description: "주택 취득가액을 기준으로 취득세와 지방교육세를 계산합니다.",
    tags: ["취득세", "부동산", "주택"]
  },
  "jeonse-vs-monthly-rent": {
    title: "전세 vs 월세 비교 계산기",
    category: "생활 가이드",
    audience: "이사 예정자, 임대차 비교 사용자",
    description: "전세보증금과 월세 조건을 이자 기회비용 기준으로 비교합니다.",
    tags: ["전월세", "주거비", "이사"]
  },
  "card-installment": {
    title: "카드 할부 계산기",
    category: "금융 가이드",
    audience: "고액 결제 사용자, 카드 비용 비교 사용자",
    description: "결제금액, 개월 수, 할부 수수료율을 기준으로 월 납부액과 총 수수료를 계산합니다.",
    tags: ["카드할부", "수수료", "결제"]
  },
  "exchange-rate": {
    title: "환율 계산기",
    category: "금융 가이드",
    audience: "해외결제 사용자, 여행자, 해외구매 사용자",
    description: "매매기준율, 스프레드, 환율 우대율, 고정 수수료를 반영해 적용환율과 환산 금액을 계산합니다.",
    tags: ["환율", "환율우대", "환전수수료", "여행"]
  },
  savings: {
    title: "예금·적금 실수령액 계산기",
    category: "금융 가이드",
    audience: "저축 계획 사용자, 금융상품 비교 사용자",
    description: "납입액, 기간, 금리, 과세 유형을 입력해 만기 원리금과 세후 이자를 계산합니다.",
    tags: ["예금", "적금", "세후이자"]
  },
  "lump-sum-deposit": {
    title: "예금 단리 계산기",
    category: "금융 가이드",
    audience: "예금 가입 사용자, 자금 운용 비교 사용자",
    description: "목돈 예치금, 기간, 금리, 과세 유형을 기준으로 만기 원리금과 세후 이자를 계산합니다.",
    tags: ["예금", "단리", "만기수령액"]
  },
  "compound-interest": {
    title: "복리 투자 수익 계산기",
    category: "금융 가이드",
    audience: "장기 투자자, 적립식 투자 사용자",
    description: "초기 투자금, 월 추가 투자금, 수익률, 투자 기간을 기준으로 복리 수익을 계산합니다.",
    tags: ["복리", "투자", "장기수익률"]
  },
  "wealth-planning-calculator": {
    title: "재테크 계산기",
    category: "금융 가이드",
    audience: "저축·투자 계획을 세우는 직장인과 예비 투자자",
    description: "초기자금, 월 적립액, 예상 수익률과 기간으로 목표 자산과 누적 수익을 시뮬레이션합니다.",
    tags: ["재테크", "목돈 만들기", "적립식 투자", "자산 증식"]
  },
  "pension-tax": {
    title: "IRP·연금저축 절세액 계산기",
    category: "세금 가이드",
    audience: "직장인, 연말정산 준비 사용자",
    description: "연금계좌 납입액과 총급여 구간에 따라 세액공제 예상액을 계산합니다.",
    tags: ["IRP", "연금저축", "세액공제"]
  },
  "isa-tax": {
    title: "ISA 절세 계산기",
    category: "세금 가이드",
    audience: "투자자, 절세 상품 비교 사용자",
    description: "ISA 계좌 이익과 소득구간에 따라 비과세 한도와 분리과세 효과를 계산합니다.",
    tags: ["ISA", "절세", "비과세"]
  },
  "youth-leap-account": {
    title: "청년도약계좌 계산기",
    category: "금융 가이드",
    audience: "기존 청년도약계좌 가입자, 정책상품 비교 사용자",
    description: "월 납입액과 소득구간을 기준으로 정부기여금과 만기 누적 납입액을 계산합니다.",
    tags: ["청년도약계좌", "정책금융", "정부기여금"]
  },
  "comprehensive-income-tax": {
    title: "종합소득세 계산기",
    category: "세금 가이드",
    audience: "프리랜서, 사업자, 종합소득세 신고 전 사용자",
    description: "과세표준을 기준으로 종합소득세 산출세액과 지방소득세를 계산합니다.",
    tags: ["종합소득세", "과세표준", "신고"]
  },
  "retirement-income-tax": {
    title: "퇴직소득세 계산기",
    category: "세금 가이드",
    audience: "퇴직 예정자, 인사 담당자",
    description: "퇴직급여액과 근속연수를 기준으로 퇴직소득세 산출세액을 계산합니다.",
    tags: ["퇴직소득세", "퇴직급여", "근속연수"]
  },
  vat: {
    title: "부가세 계산기",
    category: "세금 가이드",
    audience: "사업자, 프리랜서, 견적서 작성 사용자",
    description: "공급가액 또는 합계금액을 기준으로 부가세와 총액을 계산합니다.",
    tags: ["부가세", "공급가액", "사업자"]
  },
  "seller-profit": {
    title: "판매자 수익 계산기",
    category: "사업 가이드",
    audience: "온라인 셀러, 자사몰 운영자, 마켓 판매자",
    description: "판매가, 원가, 수수료율, 광고비, 배송비를 기준으로 판매 수익과 마진율을 계산합니다.",
    tags: ["판매수익", "마진율", "온라인셀러"]
  },
  "earned-income-tax": {
    title: "근로소득세 계산기",
    category: "세금 가이드",
    audience: "연봉과 월급의 소득세 구조를 확인하는 직장인",
    description: "총급여, 공제, 세액공제 조건을 입력해 근로소득세와 지방소득세를 계산합니다.",
    tags: ["근로소득세", "월급세금", "연봉"],
    hubLabel: "세금 계산기",
    relatedTitles: ["연말정산 환급액 계산기", "실수령액 계산기"]
  },
  "year-end-tax-settlement": {
    title: "연말정산 환급액 계산기",
    category: "세금 가이드",
    audience: "연말정산 환급액과 추가 납부 가능성을 미리 보는 근로자",
    description: "총급여, 카드 사용액, 의료비, 교육비, 기부금, 기납부세액을 입력해 환급 또는 추가납부 예상액을 계산합니다.",
    tags: ["연말정산", "환급액", "소득공제"],
    hubLabel: "세금 계산기",
    relatedTitles: ["근로소득세 계산기", "IRP·연금저축 절세액 계산기"]
  },
  "inheritance-tax": {
    title: "상속세 계산기",
    category: "세금 가이드",
    audience: "상속 재산과 공제 구조를 미리 점검하는 가족",
    description: "상속재산, 채무, 공제액, 사전증여를 입력해 상속세 과세표준과 예상 세액을 계산합니다.",
    tags: ["상속세", "상속공제", "사전증여"],
    hubLabel: "세금 계산기",
    relatedTitles: ["취득세 계산기", "유족연금 계산기"]
  },
  "survivor-pension": {
    title: "유족연금 계산기",
    category: "세금 가이드",
    audience: "국민연금 유족연금 예상액과 본인 노령연금 중복 조정을 확인하는 사용자",
    description: "사망자의 기본연금 월액과 가입기간을 기준으로 유족연금 예상액, 부양가족연금, 중복급여 조정액을 계산합니다.",
    tags: ["유족연금", "국민연금", "노령연금"],
    hubLabel: "세금 계산기",
    relatedTitles: ["퇴직소득세 계산기", "상속세 계산기"]
  },
  "earned-income-tax-credit": {
    title: "근로장려금 계산기",
    category: "세금 가이드",
    audience: "근로장려금 신청 가능성과 예상액을 확인하는 가구",
    description: "가구 유형, 총소득, 재산 조건을 입력해 근로장려금 예상액을 계산합니다.",
    tags: ["근로장려금", "장려금", "지원금"],
    hubLabel: "세금 계산기",
    relatedTitles: ["근로소득세 계산기", "연말정산 환급액 계산기"]
  },
  "youth-future-savings": {
    title: "청년미래적금 계산기",
    category: "금융 가이드",
    audience: "청년 정책 저축 상품의 만기 수령액을 비교하는 사용자",
    description: "월 납입액, 기간, 금리, 정부 지원 조건을 입력해 만기 예상액을 계산합니다.",
    tags: ["청년미래적금", "정책금융", "저축"],
    hubLabel: "금융 계산기",
    relatedTitles: ["청년도약계좌 계산기", "예금·적금 실수령액 계산기"]
  },
  "stock-return": {
    title: "주식 수익률 계산기",
    category: "금융 가이드",
    audience: "주식 매매 전후 실제 손익을 확인하는 투자자",
    description: "매수단가, 매도단가, 수량, 수수료와 거래세를 반영해 순손익과 수익률을 계산합니다.",
    tags: ["주식수익률", "투자손익", "거래세"],
    hubLabel: "투자 계산기",
    relatedTitles: ["주식 물타기 계산기", "코인 수익률 계산기"]
  },
  "kr-etf": {
    title: "국내 ETF 장기투자 계산기",
    category: "금융 가이드",
    audience: "국내상장 ETF를 장기 적립식으로 모아가는 투자자",
    description: "초기 투자금, 월 적립금, 기대수익률, 분배금, 총보수와 ETF 세금 유형으로 세후 예상 자산을 계산합니다.",
    tags: ["국내ETF", "장기투자", "분배금"],
    hubLabel: "투자 계산기",
    relatedTitles: ["복리 투자 수익 계산기", "주식 수익률 계산기"]
  },
  "coin-profit-calculator": {
    title: "코인 수익률 계산기",
    category: "금융 가이드",
    audience: "비트코인·알트코인 매매 손익을 확인하는 투자자",
    description: "매수가, 매도가, 보유 수량, 거래소 수수료를 입력해 코인 순손익과 실제 수익률을 계산합니다.",
    tags: ["코인수익률", "암호화폐", "거래소수수료"],
    hubLabel: "투자 계산기",
    relatedTitles: ["암호화폐 투자 성장 계산기", "주식 수익률 계산기"]
  },
  "crypto-investment-growth": {
    title: "암호화폐 투자 성장 계산기",
    category: "금융 가이드",
    audience: "암호화폐 장기 투자 시나리오를 비교하는 투자자",
    description: "초기 투자금, 월 추가 투자금, 투자 기간, 예상 수익률로 코인 포트폴리오 성장 시나리오를 계산합니다.",
    tags: ["암호화폐", "비트코인", "적립식투자"],
    hubLabel: "투자 계산기",
    relatedTitles: ["코인 수익률 계산기", "복리 투자 수익 계산기"]
  },
  "stock-average-price": {
    title: "주식 물타기 계산기",
    category: "금융 가이드",
    audience: "추가 매수 후 평균단가를 확인하는 투자자",
    description: "현재 보유 수량과 평균단가에 추가 매수 조건을 더해 새로운 평균 매입단가를 계산합니다.",
    tags: ["물타기", "평단가", "추가매수"],
    hubLabel: "투자 계산기",
    relatedTitles: ["주식 수익률 계산기", "PER/PBR 주식 가치평가 계산기"]
  },
  "gold-price-calculator": {
    title: "금 시세 계산기",
    category: "금융 가이드",
    audience: "보유 금 제품의 시세 기준 가치를 확인하는 사용자",
    description: "금 시세, 중량, 순도, 수수료를 입력해 순금 환산 가치와 예상 매입·매도 금액을 계산합니다.",
    tags: ["금시세", "순금", "귀금속"],
    hubLabel: "투자 계산기",
    relatedTitles: ["은 시세 계산기", "환율 계산기"]
  },
  "money-value-calculator": {
    title: "화폐가치 계산기",
    category: "금융 가이드",
    audience: "과거·현재·미래 돈의 가치를 비교하는 사용자",
    description: "기준 금액, 기준연도, 대상연도, 물가상승률로 화폐가치를 환산합니다.",
    tags: ["화폐가치", "물가상승률", "구매력"],
    hubLabel: "투자 계산기",
    relatedTitles: ["인플레이션 계산기", "현재가치 계산기"]
  },
  "adsense-revenue": {
    title: "구글 애드센스 수익 계산기",
    category: "사업 가이드",
    audience: "블로그와 웹사이트 광고 수익을 추정하는 운영자",
    description: "페이지뷰, 클릭률, CPC, RPM을 입력해 일·월·연간 애드센스 예상 수익을 계산합니다.",
    tags: ["애드센스", "광고수익", "RPM"],
    hubLabel: "사업 계산기",
    relatedTitles: ["YouTube 광고 수익 계산기", "손익분기점 계산기"]
  },
  "youtube-ad-revenue": {
    title: "YouTube 광고 수익 계산기",
    category: "사업 가이드",
    audience: "유튜브 채널 수익을 추정하는 크리에이터",
    description: "조회수, 수익화 비율, RPM을 기준으로 YouTube 광고 수익을 계산합니다.",
    tags: ["유튜브수익", "광고수익", "크리에이터"],
    hubLabel: "사업 계산기",
    relatedTitles: ["구글 애드센스 수익 계산기", "구독 매출 계산기"]
  },
  "subscription-revenue": {
    title: "구독 매출 계산기",
    category: "사업 가이드",
    audience: "구독형 서비스의 반복 매출을 점검하는 운영자",
    description: "구독자 수, 월 구독료, 이탈률, CAC를 입력해 MRR, ARR, 이탈 영향, 회수기간을 계산합니다.",
    tags: ["구독매출", "MRR", "SaaS"],
    hubLabel: "사업 계산기",
    relatedTitles: ["손익분기점 계산기", "판매자 수익 계산기"]
  },
  "math-notes": {
    title: "수학 노트",
    category: "수학 도구",
    audience: "수업, 과외, 자기주도학습에서 풀이 과정을 정리하는 사용자",
    description: "식, 설명, 표, 그래프를 한 노트에 정리해 수학 풀이 과정을 남길 수 있습니다.",
    tags: ["수학노트", "풀이정리", "학습도구"],
    hubLabel: "수학 도구",
    relatedTitles: ["그래핑 계산기", "공학용 계산기"]
  },
  "graphing-calculator": {
    title: "그래핑 계산기",
    category: "수학 도구",
    audience: "함수 그래프와 표를 함께 확인하는 학생과 교사",
    description: "함수식을 입력해 그래프를 그리고 값의 변화를 시각적으로 확인합니다.",
    tags: ["그래프", "함수", "수학"],
    hubLabel: "수학 도구",
    relatedTitles: ["수학 노트", "공학용 계산기"]
  },
  "scientific-calculator": {
    title: "공학용 계산기",
    category: "수학 도구",
    audience: "삼각함수, 로그, 지수 계산이 필요한 학습자",
    description: "일반 사칙연산보다 복잡한 과학·공학 계산을 브라우저에서 처리합니다.",
    tags: ["공학용계산기", "삼각함수", "로그"],
    hubLabel: "수학 도구",
    relatedTitles: ["그래핑 계산기", "행렬 계산기"]
  },
  "derivative-calculator": {
    title: "미분 계산기",
    category: "수학 도구",
    audience: "미분 결과와 식 변화를 확인하는 학습자",
    description: "입력한 함수의 미분 결과와 기본 풀이 흐름을 확인합니다.",
    tags: ["미분", "함수", "수학"],
    hubLabel: "수학 도구",
    relatedTitles: ["적분 계산기", "그래핑 계산기"]
  }
};

const hourlyTemplateMeta = {
  guide: { suffix: "핵심 정리", focus: "기준 구조와 입력 흐름" },
  checklist: { suffix: "입력 전 체크리스트", focus: "계산 전에 확인할 항목" },
  mistakes: { suffix: "자주 틀리는 포인트", focus: "반복되는 입력 실수와 해석 오류" },
  comparison: { suffix: "비교할 때 봐야 할 기준", focus: "여러 조건을 비교하는 기준" },
  scenario: { suffix: "상황별 활용 방법", focus: "실제 상황별 계산 흐름" }
} as const;

// Keep a small, curated set of auto-generated guides. Generating dozens of near-duplicate
// posts per day creates a large low-value crawl surface and dilutes the pages that should
// earn search traffic and display ads.
const hourlyAutoBlogSlugs = [
  "loan-interest-checklist-20260901-00-hourly",
  "year-end-tax-settlement-mistakes-20260901-01-hourly",
  "stock-return-comparison-20260901-02-hourly",
  "draw-probability-checklist-20260901-15-hourly",
  "poker-equity-calculator-scenario-20260902-18-hourly",
  "lunar-solar-converter-checklist-20260902-21-hourly",
  "random-number-guide-20260904-05-hourly",
  "zodiac-sign-guide-20260901-17-hourly",
  "loan-interest-checklist-20260930-16-hourly",
  "loan-interest-scenario-20261108-01-hourly",
  "annual-leave-grant-mistakes-20260930-12-hourly",
  "break-even-checklist-20260926-00-hourly",
  "car-maintenance-mistakes-20260926-01-hourly",
  "moving-cost-comparison-20260926-02-hourly",
  "mobile-plan-scenario-20260926-03-hourly",
  "minimum-wage-guide-20260920-00-hourly",
  "unemployment-guide-20260920-01-hourly",
  "severance-checklist-20260920-02-hourly",
  "loan-dsr-guide-20260921-00-hourly",
  "exchange-rate-comparison-20260921-01-hourly",
  "vat-guide-20260922-00-hourly",
  "seller-profit-scenario-20260922-01-hourly",
  "bmi-guide-20260923-00-hourly",
  "calorie-calculator-checklist-20260923-01-hourly",
  "unit-converter-comparison-20260924-00-hourly"
];

const legacyHourlyBlogSlugMap = Object.fromEntries(
  hourlyAutoBlogSlugs.map((slug) => [slug, slug.replace(/-hourly$/, "")])
);

export function getCanonicalBlogSlug(slug: string) {
  return legacyHourlyBlogSlugMap[slug] || slug;
}

export function getLegacyHourlyBlogSlugs() {
  return Object.keys(legacyHourlyBlogSlugMap);
}

function buildHourlyAutoBlogPost(slug: string): BlogPost {
  const canonicalSlug = getCanonicalBlogSlug(slug);
  const match = canonicalSlug.match(/^(.+)-(guide|checklist|mistakes|comparison|scenario)-(\d{8})-(\d{2})$/);
  const calculatorSlug = match?.[1] || "";
  const templateKey = (match?.[2] || "guide") as keyof typeof hourlyTemplateMeta;
  const dateCode = match?.[3] || "20260926";
  const meta = hourlyAutoBlogMeta[calculatorSlug] || hourlyAutoBlogMeta.percent;
  const template = hourlyTemplateMeta[templateKey];
  const publishedAt = `${dateCode.slice(0, 4)}-${dateCode.slice(4, 6)}-${dateCode.slice(6, 8)}`;
  const plainTitle = meta.title.replace(" 계산기", "");
  const isGameGuide = meta.category === "게임 가이드";
  const relatedText = meta.relatedTitles?.length
    ? isGameGuide
      ? `함께 보면 좋은 게임 계산기는 ${meta.relatedTitles.join(", ")}입니다. 하나의 결과만 보는 것보다 관련 계산기를 이어서 사용하면 승률, 재화, 세팅, 확률처럼 서로 영향을 주는 항목을 더 입체적으로 볼 수 있습니다.`
      : `함께 보면 좋은 계산기는 ${meta.relatedTitles.join(", ")}입니다. 하나의 결과만 보는 것보다 관련 계산기를 이어서 사용하면 비용, 기간, 세금, 건강 지표처럼 서로 영향을 주는 항목을 더 입체적으로 볼 수 있습니다.`
    : isGameGuide
      ? "계산 결과를 더 잘 해석하려면 같은 게임·세팅 분야의 다른 계산기도 함께 확인하는 것이 좋습니다. 확률, 재화, 프레임, 쿨타임을 나눠서 보면 결과가 달라지는 이유가 더 선명해집니다."
      : "계산 결과를 더 잘 해석하려면 같은 분야의 다른 계산기도 함께 확인하는 것이 좋습니다. 금액, 기간, 비율, 조건을 나눠서 보면 결과가 달라지는 이유가 더 선명해집니다.";
  const hubText = meta.hubLabel
    ? `${meta.hubLabel} 안에서 비슷한 목적의 계산기를 함께 찾아보면 입력 기준을 맞추기 쉽습니다.`
    : "계산기 목록에서 같은 주제의 도구를 함께 찾아보면 입력 기준을 맞추기 쉽습니다.";
  const content = isGameGuide
    ? [
        `${meta.title}는 ${meta.audience}가 패치, 세팅, 비용, 확률을 숫자로 비교할 때 유용한 도구입니다. ${meta.description}`,
        "게임 계산은 공식 툴팁, 패치노트, 서버·시즌 조건을 먼저 맞춰야 합니다. 같은 수치라도 버전, 이벤트, 장비, 버프 적용 여부가 달라지면 결과가 크게 바뀔 수 있습니다.",
        `${template.focus}을 볼 때는 기준 세팅 하나만 보지 말고 현재 세팅, 목표 세팅, 보수적인 세팅을 함께 비교하는 편이 좋습니다. 작은 옵션 차이가 프레임, 쿨타임, 수익, 확률에서는 크게 체감될 수 있습니다.`,
        relatedText,
        hubText,
        "계산 결과는 플레이 판단을 돕는 참고값입니다. 실제 적용 전에는 게임 내 툴팁, 패치노트, 이벤트 공지, 거래 시세처럼 최신 원자료를 함께 확인해야 합니다.",
        `계산의정석의 ${meta.title}는 복잡한 표나 커뮤니티 글을 보기 전에 대략적인 범위를 잡는 데 맞춰져 있습니다. 결과가 예상과 다르면 입력 단위, 패치 버전, 버프 적용 여부를 다시 점검해 보세요.`,
        "마지막으로 결과값 하나보다 항목별 구조를 보는 습관이 중요합니다. 어떤 옵션이 결과를 크게 움직이는지 알면 파밍, 세팅 변경, 구매, 거래 판단의 우선순위를 더 쉽게 정할 수 있습니다."
      ]
    : [
        `${meta.title}는 ${meta.audience}가 빠르게 기준값을 확인할 때 유용한 도구입니다. ${meta.description}`,
        `계산 전에는 입력값의 기준을 먼저 맞춰야 합니다. 세전과 세후, 월 단위와 연 단위, 총액과 일부 금액이 섞이면 같은 계산기라도 결과 해석이 달라질 수 있습니다.`,
        `${template.focus}을 볼 때는 기준 시나리오 하나만 두지 말고 보수적인 경우와 여유 있는 경우를 함께 비교하는 편이 좋습니다. 작은 입력 차이가 월 비용이나 예상 금액에서는 크게 벌어질 수 있습니다.`,
        relatedText,
        hubText,
        `계산 결과는 의사결정을 돕는 참고값입니다. 실제 계약, 신고, 구매, 급여 정산, 비용 집행 전에는 견적서, 명세서, 약정서, 공식 안내문처럼 원자료를 함께 확인해야 합니다.`,
        `계산의정석의 ${meta.title}는 복잡한 표를 보기 전에 대략적인 범위를 잡는 데 맞춰져 있습니다. 결과가 예상과 다르면 입력 단위, 기간, 포함 항목을 다시 점검해 보세요.`,
        `마지막으로 결과값 하나보다 항목별 구조를 보는 습관이 중요합니다. 어떤 항목이 결과를 크게 움직이는지 알면 절감, 협상, 계획 수정의 우선순위를 더 쉽게 정할 수 있습니다.`
      ];
  const visual = buildHourlyAutoBlogVisual(meta, template);

  return {
    slug: canonicalSlug,
    title: `${plainTitle} ${template.suffix}`,
    excerpt: `${meta.title}를 쓰기 전에 ${template.focus}을 정리해 실제 판단에 필요한 숫자를 놓치지 않도록 돕습니다.`,
    category: meta.category,
    publishedAt,
    readTime: "5분",
    tags: meta.tags,
    calculatorSlug,
    visual,
    content: fitAutoBlogContent(content, meta)
  };
}

function autoBlogContentCharacterCount(items: string[]) {
  return items.join("").replace(/\s/g, "").length;
}

function fitAutoBlogContent(content: string[], meta: AutoBlogMeta) {
  const additions = [
    `${meta.title} 결과를 나중에 다시 비교하려면 계산일, 기준 단위, 포함한 항목과 제외한 항목을 함께 기록해 두는 것이 좋습니다. 입력 기준이 달라지면 같은 계산기에서도 숫자의 의미가 달라질 수 있습니다.`,
    `결과를 실제 판단에 활용하기 전에는 공식 안내, 계약서, 명세서, 패치노트 등 원자료를 다시 대조하세요. 계산기는 빠른 비교를 돕지만 개인 조건과 최신 기준까지 대신 판단하지는 않습니다.`,
    "한 줄로 정리하면, 결과값만 저장하기보다 입력 조건과 적용 기준을 함께 남겨야 다음 판단에서도 계산 결과를 정확하게 재사용할 수 있습니다."
  ];
  const result = [...content];
  for (const addition of additions) {
    if (autoBlogContentCharacterCount(result) >= 1500) break;
    result.push(addition);
  }
  if (autoBlogContentCharacterCount(result) > 2000) {
    const current = autoBlogContentCharacterCount(result);
    const overflow = current - 2000;
    const lastIndex = result.length - 1;
    result[lastIndex] = result[lastIndex].slice(0, Math.max(0, result[lastIndex].length - overflow)).trim();
  }
  return result.filter(Boolean);
}

function buildHourlyAutoBlogVisual(meta: AutoBlogMeta, template: (typeof hourlyTemplateMeta)[keyof typeof hourlyTemplateMeta]): BlogVisual {
  const related = meta.relatedTitles?.[0] || "관련 계산기";
  const shortTitle = meta.title.replace(" 계산기", "");
  const isGameGuide = meta.category === "게임 가이드";

  return {
    headline: `${shortTitle} 한눈에 보기`,
    subhead: `${template.focus}을 표와 흐름도로 정리했습니다.`,
    cards: [
      { label: "사용자", value: meta.audience.split(",")[0], caption: "먼저 맞출 기준" },
      { label: "핵심", value: template.suffix, caption: "이번 글의 관점" },
      { label: "다음 단계", value: related, caption: "결과 확인 후 이어볼 계산" }
    ],
    table: {
      title: "입력값 점검표",
      columns: ["확인 항목", "왜 중요한가", "체크 방법"],
      rows: isGameGuide
        ? [
            ["패치/시즌 기준", "버전이 달라지면 수치가 바뀔 수 있습니다.", "게임 내 툴팁과 패치노트를 먼저 맞춥니다."],
            ["세팅 조건", "장비·버프·수요·확률 조건이 결과를 크게 바꿉니다.", "현재 세팅과 목표 세팅을 나눠 입력합니다."],
            ["비교 시나리오", "한 가지 값만 보면 체감 차이를 놓치기 쉽습니다.", "현재·목표·보수 3가지 값을 비교합니다."]
          ]
        : [
            ["기준 단위", "월·연, 세전·세후가 섞이면 결과가 흔들립니다.", "입력 전에 단위를 하나로 맞춥니다."],
            ["포함 범위", "수수료, 세금, 부대비용 누락이 자주 생깁니다.", "결과에 들어간 항목과 빠진 항목을 나눕니다."],
            ["비교 시나리오", "한 가지 가정만 보면 의사결정이 좁아집니다.", "보수·기준·여유 3가지 값을 비교합니다."]
          ]
    },
    flow: {
      title: "계산 후 행동 흐름",
      steps: isGameGuide
        ? [
            { label: "조건", detail: "캐릭터, 장비, 패치 기준을 맞춥니다." },
            { label: "계산", detail: "현재 값과 목표 값을 입력합니다." },
            { label: "비교", detail: "세팅을 바꿔 차이를 봅니다." },
            { label: "확인", detail: "게임 내 툴팁과 공지를 최종 확인합니다." }
          ]
        : [
            { label: "입력", detail: "현재 조건과 기준값을 넣습니다." },
            { label: "비교", detail: "조건을 2~3개로 바꿔 차이를 봅니다." },
            { label: "저장", detail: "결과 카드나 링크로 다시 볼 수 있게 남깁니다." },
            { label: "실행", detail: "계약서, 고지서, 공식 안내문으로 최종 확인합니다." }
          ]
    }
  };
}

const hourlyAutoBlogPosts = hourlyAutoBlogSlugs.map(buildHourlyAutoBlogPost);

export const blogPosts: BlogPost[] = [
  ...hourlyAutoBlogPosts,
  {
    slug: "high-oil-fuel-budget-check-2026",
    title: "고유가 지원 정보를 찾기 전, 내 월 주유비부터 계산하는 법",
    excerpt: "고유가 지원 검색이 늘어난 가운데, 월 주행거리와 실제 연비로 현재 부담을 먼저 확인하는 방법을 정리했습니다. 정책 대상과 신청 조건은 공식 공고에서 확인하세요.",
    category: "생활 가이드",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    includeInFeed: true,
    readTime: "4분",
    tags: ["고유가", "주유비", "유류비 계산", "가계 예산", "2026 검색 트렌드"],
    calculatorSlug: "fuel-cost",
    references: [{ label: "Google 검색: 2026년 올해의 검색어 — 대한민국", url: "https://blog.google/intl/ko-kr/products/explore-get-answers/year-in-search-2026-kr/" }],
    content: [
      "Google이 공개한 2026년 한국 검색 트렌드에는 ‘고유가 피해 지원금’이 포함됐습니다. 이 목록은 전체 검색량 순위가 아니라 전년보다 관심이 크게 증가한 검색어를 보여줍니다. 지원 정책을 찾을 때는 검색어만으로 대상이나 지급액을 판단하지 말고 관계 기관의 최신 공고를 확인해야 합니다.",
      "가계 부담을 먼저 파악하려면 한 달 주행거리, 차량의 실제 연비, 주유 단가를 준비하세요. 월 주행거리를 연비로 나누면 예상 연료 사용량을 구할 수 있고, 여기에 리터당 가격을 곱하면 월 유류비를 추정할 수 있습니다.",
      "공인 연비 대신 최근 주행에서 확인한 실제 연비를 쓰면 도심 정체, 고속도로 비중, 계절에 따른 차이를 더 잘 반영할 수 있습니다. 출퇴근과 주말 이동을 나눠 기록해 두면 주유비가 늘어난 이유도 구분하기 쉽습니다.",
      "이번 달과 비교할 때는 주행거리를 고정하고 유류 단가만 바꾼 시나리오도 계산해 보세요. 가격 변화로 늘어나는 비용을 확인할 수 있지만, 보험료나 정비비 같은 차량 유지비까지 포함한 값은 아닙니다.",
      "월 주행거리와 실제 연비를 입력해 예상 주유비를 보려면 유류비 계산기를 이용하세요. 지원 대상·신청 기간·지급 방식은 공식 안내가 게시된 뒤 별도로 확인해야 합니다."
    ]
  },
  {
    slug: "2027-household-budget-policy-check",
    title: "2027 경제정책방향을 가계 예산에 반영하기 전 확인할 3가지",
    excerpt: "정부가 발표한 일자리·서민금융·주거 대책의 큰 방향과 개인 예산에서 지금 확인할 수 있는 비용을 구분합니다. 지원 대상과 세부 조건은 공식 공고에서 다시 확인하세요.",
    category: "금융 가이드",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    includeInFeed: true,
    readTime: "5분",
    tags: ["2027 경제정책", "가계 예산", "서민금융", "주거비", "대출"],
    calculatorSlug: "monthly-home-cost",
    references: [{ label: "대한민국 정책브리핑 2027년 경제정책방향 상세브리핑", url: "https://www.korea.kr/briefing/policyBriefingView.do?newsId=156794974" }],
    content: [
      "정부의 2027년 경제정책방향은 일자리·서민금융·주거를 3대 민생 프로젝트로 제시했습니다. 연말에는 정책 이름만 보고 가계 예산에 지원금을 미리 넣기보다, 이미 확정된 지출과 앞으로 발표될 세부 조건을 나눠 보는 편이 안전합니다.",
      "주거 계획이 있다면 대출 원리금만 보지 말고 관리비, 보험료, 연간 보유세와 같은 반복 비용도 월 단위로 정리하세요. 이번 정책 발표에 포함된 주거 지원의 구체적인 신청 자격과 시행 일정은 개인별로 다를 수 있으므로 확정 공고 전에는 받을 금액으로 계산하지 않는 것이 좋습니다.",
      "대출이나 채무 조정을 검토한다면 현재 원리금과 월 소득, 필수 지출을 먼저 기록하세요. 정부 브리핑은 가계부채 관리 방안을 연초에 마련하겠다고 밝혔으므로, 새 기준이 확정되기 전에 특정 대출 한도나 금리 혜택을 단정하지 마세요.",
      "예산표에는 현재 확정된 월 수입과 지출을 기본 시나리오로 두고, 정책 지원은 별도 시나리오로 분리해 발표 후 반영할 수 있습니다. 이렇게 하면 미확정 지원에 기대어 고정 지출을 늘리는 일을 줄이고, 실제 가계 부담이 어느 항목에서 발생하는지 확인할 수 있습니다.",
      "월 대출 상환액, 연간 보유세, 보험료와 관리비를 입력해 주택 유지비를 살펴보려면 월 주거비 계산기를 이용하세요. 정책 혜택은 관계 기관의 최종 공고와 자격 확인을 기준으로 반영해야 합니다."
    ]
  },
  {
    slug: "pension-retirement-savings-check-2026",
    title: "연금 관심이 커진 2026년, 월 저축액으로 은퇴 준비를 점검하는 법",
    excerpt: "검색 관심이 높아진 연금과 노후 준비를 실제 월 저축 계획으로 바꿔 봅니다. 목표자금, 기간, 기대수익률을 나눠 가정하고 계산기 결과를 해석하는 방법을 정리했습니다.",
    category: "금융 가이드",
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    includeInFeed: true,
    readTime: "5분",
    tags: ["연금", "은퇴 준비", "노후자금", "월 저축액", "2026 검색 트렌드"],
    calculatorSlug: "retirement-savings",
    references: [{ label: "Google 검색: 2026년 올해의 검색어 — 대한민국", url: "https://blog.google/intl/ko-kr/products/explore-get-answers/year-in-search-2026-kr/" }],
    content: [
      "구글코리아가 공개한 2026년 올해의 검색어에서 ‘연금’은 종합 인기 검색어 상위권에 포함됐습니다. 이 목록은 전체 검색량 순위가 아니라 전년보다 검색 관심이 크게 증가한 항목을 보여줍니다. 노후 준비를 막연히 고민하는 단계에서 월 저축액과 목표 금액을 구체적으로 비교해 볼 만한 시점입니다.",
      "먼저 은퇴 후 필요한 생활비를 현재 가치로 가늠하고, 국민연금이나 퇴직연금처럼 예상 가능한 수입을 구분하세요. 그 차액이 개인 저축과 투자로 준비할 목표입니다. 연금 수령액과 시점은 개인의 가입 이력과 제도 조건에 따라 달라지므로 공식 조회 결과를 기준으로 잡아야 합니다.",
      "다음으로 준비 기간, 현재 모아 둔 금액, 매월 추가할 수 있는 금액, 기대수익률을 따로 적어 봅니다. 기대수익률은 확정 수익이 아닌 가정이므로 낮은 경우와 높은 경우를 모두 계산하고, 물가상승률과 수수료를 반영하지 않은 결과는 실제 구매력보다 크게 보일 수 있습니다.",
      "계산 결과가 목표에 못 미치면 저축액을 무리하게 올리기 전에 은퇴 시점, 목표 생활비, 현재 자산을 차례로 바꿔 영향을 비교하세요. 한 번의 추정치는 상품 가입이나 투자 결정을 대신하지 않으며, 장기 계획의 민감한 변수를 찾는 데 활용할 수 있습니다.",
      "계산의정석 은퇴자금 계산기에 현재 자산과 월 저축액, 기간과 수익률 가정을 넣어 시나리오를 비교해 보세요. 국민연금 예상연금액과 퇴직연금 내역은 국민연금공단과 금융기관의 공식 조회 자료로 별도 확인하는 것이 좋습니다."
    ]
  },
  {
    slug: "one-in-eight-billion-life-calculator",
    title: "80억분의 1 인생 계산기",
    excerpt: "생년월일 하나로 내가 얼마나 희귀한 조합인지, 타로 탄생 카드와 인생 키워드로 가볍게 확인하는 공유용 가이드입니다.",
    category: "생활 가이드",
    publishedAt: "2026-10-14",
    readTime: "4분",
    tags: ["80억분의1", "인생계산기", "타로카드", "생년월일", "공유"],
    calculatorSlug: "tarot-birth-card-calculator",
    visual: {
      headline: "나는 80억분의 1",
      subhead: "생년월일을 숫자로 줄이면 나만의 카드와 키워드가 보입니다.",
      cards: [
        { label: "입력", value: "생년월일", caption: "가장 간단한 나의 시작점" },
        { label: "결과", value: "성격 카드 + 영혼 카드", caption: "공유하기 좋은 한 줄 해석" },
        { label: "재미 포인트", value: "80억 명 중 나 하나", caption: "친구와 결과를 비교해 보기" }
      ],
      table: {
        title: "공유 전에 보면 좋은 포인트",
        columns: ["질문", "볼 것", "공유 멘트"],
        rows: [
          ["나는 어떤 카드인가", "성격 카드", "내 첫인상은 이 카드래"],
          ["반복되는 인생 키워드는?", "영혼 카드", "이 키워드는 좀 맞는 듯"],
          ["친구와 뭐가 다른가", "카드 조합", "우리 조합 완전 반대야"]
        ]
      },
      flow: {
        title: "바이럴 공유 흐름",
        steps: [
          { label: "생일 입력", detail: "태어난 연월일을 한 번에 선택합니다." },
          { label: "카드 확인", detail: "성격 카드와 영혼 카드 조합을 봅니다." },
          { label: "한 줄 저장", detail: "결과에서 가장 닮은 키워드를 고릅니다." },
          { label: "비교", detail: "친구, 연인, 가족과 결과를 나눠 봅니다." }
        ]
      }
    },
    content: [
      "세상에는 약 80억 명이 살고 있지만, 내 생년월일과 살아온 선택의 조합은 단 하나뿐입니다. 그래서 ‘80억분의 1 인생 계산기’는 정답을 맞히는 도구라기보다, 나를 설명하는 재미있는 첫 문장을 찾는 놀이에 가깝습니다.",
      "가장 쉬운 시작점은 생년월일입니다. 생일은 누구나 알고 있고, 결과를 친구와 비교하기도 쉽습니다. 같은 달에 태어났어도 날짜가 다르면 카드 조합이 달라지고, 같은 카드가 나와도 받아들이는 키워드는 사람마다 달라집니다.",
      "계산의정석 타로 탄생 카드 계산기는 생년월일을 메이저 아르카나 번호로 줄여 성격 카드와 영혼 카드 조합을 보여줍니다. 결과가 ‘나를 완전히 설명한다’고 보기보다, 내가 어떤 단어에 반응하는지 확인하는 심리 테스트처럼 보면 좋습니다.",
      "바이럴로 공유할 때는 긴 해석보다 한 줄이 더 강합니다. 예를 들어 ‘나는 시작을 밀어붙이는 카드’, ‘나는 관계에서 균형을 찾는 카드’, ‘나는 계속 방향을 바꾸며 성장하는 카드’처럼 결과에서 마음에 남는 표현 하나를 고르면 됩니다.",
      "친구와 비교하면 더 재미있습니다. 같은 카드가 나오면 닮은 점을 찾고, 완전히 다른 카드가 나오면 서로의 선택 방식이 어떻게 다른지 이야기해 보세요. 운세처럼 확정적으로 말하기보다, 대화를 여는 가벼운 질문으로 쓰면 공유 반응이 좋아집니다.",
      "결국 80억분의 1이라는 말은 거창한 운명을 뜻하지 않습니다. 오늘의 나를 설명하는 작은 단서를 발견하고, 그 단서를 누군가와 나누는 순간에 의미가 생깁니다. 생일 하나로 시작해서 내 인생 키워드를 뽑아 보고 싶다면, 아래 계산기에서 바로 확인해 보세요."
    ]
  },
  {
    slug: "irp-tax-credit-strategy-2026",
    title: "IRP와 연금저축, 세액공제 한도를 어떻게 나눠 넣는 게 유리할까",
    excerpt: "총급여 구간과 납입 여력에 따라 IRP와 연금저축의 배분 전략을 실무적으로 정리했습니다.",
    category: "금융 가이드",
    publishedAt: "2026-08-20",
    readTime: "5분",
    tags: ["IRP", "연금저축", "세액공제"],
    content: [
      "연금계좌 절세는 단순히 한도만 채운다고 끝나지 않습니다. 총급여 구간, 기존 연금저축 납입액, 연말 현금흐름을 같이 봐야 실제 체감 효과가 달라집니다.",
      "보통은 연금저축을 먼저 채우고, 추가 납입 여력이 있으면 IRP로 확장하는 흐름이 단순합니다. 다만 회사 DC형 퇴직연금이나 다른 장기 저축과 함께 운영할 때는 현금 유동성이 더 중요할 수 있습니다.",
      "계산의정석의 연금 절세 계산기는 예상 공제액을 빠르게 확인하는 용도에 맞고, 실제 납입 결정 전에는 올해 총급여와 이미 납입한 금액을 기준으로 최종 점검하는 편이 안전합니다."
    ]
  },
  {
    slug: "weekly-holiday-pay-part-time-guide",
    title: "아르바이트 주휴수당, 실제로 어디까지 받을 수 있나",
    excerpt: "근무일수와 소정근로시간이 애매한 아르바이트 사례를 기준으로 주휴수당 판단 흐름을 정리했습니다.",
    category: "노무 가이드",
    publishedAt: "2026-08-20",
    readTime: "4분",
    tags: ["주휴수당", "아르바이트", "근로시간"],
    content: [
      "주휴수당은 주 15시간 이상이라는 한 줄 기준으로만 이해하면 놓치는 부분이 많습니다. 소정근로일 개근 여부와 주간 스케줄 변동도 같이 봐야 합니다.",
      "특히 아르바이트는 주별 스케줄이 달라지는 경우가 많아서, 계약서상 근로시간과 실제 출근기록이 다르면 체감 결과가 달라질 수 있습니다.",
      "계산기로 대략적인 주휴수당 규모를 확인한 뒤에는, 급여 산정 단위가 주 기준인지 월 기준인지와 근무표 변경 이력을 같이 확인하는 편이 실무적으로 맞습니다."
    ]
  },
  {
    slug: "unemployment-guide-2026",
    title: "2026 실업급여 계산 전에 먼저 확인해야 할 5가지",
    excerpt: "평균임금, 가입기간, 이직 사유처럼 계산 결과보다 먼저 봐야 할 기준을 정리했습니다.",
    category: "노무 가이드",
    publishedAt: "2026-08-18",
    readTime: "4분",
    tags: ["실업급여", "고용보험", "퇴사"],
    content: [
      "실업급여는 단순히 평균임금만 넣어서 끝나는 계산이 아닙니다. 이직 사유, 피보험 단위기간, 연령, 구직활동 인정 여부가 함께 작동합니다.",
      "실무에서는 사용자가 총액만 보다가 수급자격 요건을 놓치는 경우가 많습니다. 그래서 계산 전 체크리스트를 먼저 보는 흐름이 중요합니다.",
      "계산의정석의 실업급여 계산기는 상한액과 하한액을 반영하지만, 실제 지급 여부는 고용센터 심사와 최신 기준 적용일에 따라 달라질 수 있습니다."
    ]
  },
  {
    slug: "severance-common-mistakes-2026",
    title: "퇴직금 계산할 때 가장 자주 틀리는 4가지",
    excerpt: "평균임금, 계속근로기간, 상여 반영 방식처럼 퇴직금 계산에서 반복적으로 틀리는 지점을 정리했습니다.",
    category: "노무 가이드",
    publishedAt: "2026-08-19",
    readTime: "5분",
    tags: ["퇴직금", "평균임금", "상여금"],
    content: [
      "퇴직금 계산에서 가장 흔한 오해는 월급 한 달치를 그대로 기준으로 잡는 것입니다. 실제로는 평균임금과 계속근로기간이 함께 작동합니다.",
      "상여금이나 각종 수당이 매달 일정하지 않으면 포함 여부가 더 복잡해집니다. 그래서 급여명세서를 몇 달치만 보지 말고 산정기간 전체 구조를 봐야 합니다.",
      "계산기로 추정한 뒤에는 입사일·퇴사일, 무급휴직 여부, 정기 상여 지급 규칙을 다시 점검해야 실제 지급액과 오차를 줄일 수 있습니다."
    ]
  },
  {
    slug: "dsr-ltv-practical-difference",
    title: "DSR과 LTV, 실제 대출 한도에서는 무엇이 더 먼저 막을까",
    excerpt: "같은 집값과 소득이어도 어떤 규제가 먼저 한도를 막는지 실전 관점에서 설명합니다.",
    category: "금융 가이드",
    publishedAt: "2026-08-15",
    readTime: "5분",
    tags: ["DSR", "LTV", "주택담보대출"],
    content: [
      "LTV는 담보가치 기준이고, DSR은 상환능력 기준입니다. 둘은 같은 듯 보이지만 실제로는 완전히 다른 제약입니다.",
      "소득이 충분하지 않으면 집값이 낮아도 DSR이 먼저 막습니다. 반대로 소득은 충분한데 담보 인정비율이 낮으면 LTV가 먼저 한도를 제한합니다.",
      "상담 전에는 희망 대출금만 보지 말고, 월 상환액과 연 상환액이 소득 대비 어떤 압박을 만드는지 같이 보는 편이 맞습니다."
    ]
  },
  {
    slug: "net-salary-payslip-checklist",
    title: "실수령액 계산기와 급여명세서를 같이 볼 때 체크할 항목",
    excerpt: "4대 보험, 소득세, 비과세 항목까지 급여명세서 비교에서 꼭 봐야 할 항목을 묶어 정리했습니다.",
    category: "노무 가이드",
    publishedAt: "2026-08-16",
    readTime: "4분",
    tags: ["실수령액", "급여명세서", "4대보험"],
    content: [
      "실수령액 계산기는 빠르게 감을 잡기 좋지만, 실제 급여명세서와 1원 단위까지 맞추는 도구는 아닙니다. 반영 항목 범위가 다르기 때문입니다.",
      "소득세, 지방소득세, 비과세 식대, 부양가족 수, 국민연금 상한 적용 여부처럼 작은 차이가 체감 실수령액을 크게 바꿀 수 있습니다.",
      "비교할 때는 총지급액과 공제총액만 보지 말고, 과세 대상 급여와 비과세 항목이 어떻게 분리됐는지까지 봐야 원인을 정확히 찾을 수 있습니다."
    ]
  },
  {
    slug: "samsung-skhynix-performance-bonus-guide",
    title: "삼전닉스 성과급 계산 방법과 세전·세후 금액 비교",
    excerpt: "삼성전자와 SK하이닉스 성과급을 비교할 때 필요한 기본급, 지급률, 상한, 공제 가정과 확인 절차를 정리했습니다.",
    category: "노무 가이드",
    publishedAt: "2026-11-09",
    readTime: "6분",
    tags: ["삼전닉스", "삼성전자 성과급", "SK하이닉스 성과급", "성과급 계산", "성과급 세후"],
    calculatorSlug: "samsung-skhynix-bonus",
    content: [
      "삼성전자와 SK하이닉스 성과급을 비교할 때는 인터넷에 공개된 단일 비율만 보고 계산하기보다, 본인에게 적용되는 사업부·직군·연도·지급 제도를 먼저 확인해야 합니다. 같은 회사 안에서도 기준이 다를 수 있기 때문입니다.",
      "계산의정석 삼전닉스 성과급 계산기는 월 기본급, 삼성전자 성과급률, SK하이닉스 성과급률, 성과급 상한을 입력해 두 회사를 같은 화면에서 비교합니다. 현재 회사별 실제 지급률을 자동으로 고정하지 않고, 사용자가 사내 공지나 급여 안내에서 확인한 수치를 입력하는 방식입니다.",
      "기본 계산은 월 기본급에 성과급률을 곱하는 구조입니다. 예를 들어 월 기본급이 400만원이고 입력한 성과급률이 50%라면 단순 계산상 세전 성과급은 200만원입니다. 다만 실제 지급 기준이 연봉, 기준급, 고정급 또는 별도 산정액이라면 결과가 달라질 수 있으므로 산정 기준 단위를 반드시 맞춰야 합니다.",
      "성과급 상한이 있는 경우에는 계산된 금액이 상한을 넘지 않도록 제한됩니다. 상한은 월 기본급 대비 비율로 입력하지만, 회사 규정에서 다른 기준을 사용한다면 계산기에 입력하기 전에 월 기본급 기준으로 환산 가능한지 확인해야 합니다.",
      "세후 금액은 실제 입금액과 같지 않을 수 있습니다. 성과급 지급월의 원천징수, 4대보험 적용 여부, 같은 달의 월급과 합산되는 방식, 연말정산 결과에 따라 공제액이 달라질 수 있습니다. 계산기의 공제 가정 후 금액은 여러 시나리오를 비교하기 위한 참고값으로 보는 것이 안전합니다.",
      "성과급을 비교할 때는 세전 금액만 보지 말고 지급 시점과 현금흐름도 함께 봐야 합니다. 월급과 성과급이 같은 달에 들어오는지, 분할 지급인지, 최소·최대 조건이 있는지에 따라 실제 체감 금액과 세금이 달라질 수 있습니다.",
      "최종적으로는 사내 공지, 취업규칙, 급여명세서, 인사·급여 담당자의 안내를 기준으로 확인하세요. 계산기는 이직·연봉 협상 전 예상 범위를 비교하거나, 성과급 지급 후 명세서를 검토할 때 빠르게 가정을 바꿔 보는 도구로 활용하면 좋습니다."
    ]
  },
  {
    slug: "calcrule-content-hub-launch",
    title: "계산의정석 콘텐츠 허브 오픈: 계산기에서 정보 플랫폼으로 확장합니다",
    excerpt: "계산 결과만 제공하던 구조에서, 가이드와 커뮤니티까지 연결하는 이유를 정리했습니다.",
    category: "운영",
    publishedAt: "2026-08-20",
    readTime: "3분",
    tags: ["업데이트", "블로그", "커뮤니티"],
    content: [
      "계산기는 빠른 판단에 유용하지만, 실제 의사결정에는 설명과 사례가 함께 필요합니다. 그래서 계산의정석은 콘텐츠 허브 구조를 추가했습니다.",
      "블로그에서는 제도 가이드와 비교 글을 제공하고, 커뮤니티에서는 질문과 사례를 축적하는 방향으로 확장합니다.",
      "다음 단계에서는 계산기 결과와 관련 글을 더 촘촘하게 연결해 사용자가 계산에서 해석까지 바로 이동할 수 있게 만들 예정입니다."
    ]
  },
  {
    slug: "year-end-tax-refund-checklist-2026",
    title: "연말정산 환급액을 계산하기 전에 정리해야 할 항목",
    excerpt: "총급여, 결정세액, 기납부세액, 소득공제와 세액공제를 분리해 환급 가능성을 점검하는 방법입니다.",
    category: "세금 가이드",
    publishedAt: "2026-09-22",
    readTime: "7분",
    tags: ["연말정산", "환급액", "세액공제"],
    content: [
      "연말정산 환급액은 공제액을 많이 입력한다고 자동으로 커지는 구조가 아닙니다. 이미 낸 세금인 기납부세액과 최종적으로 부담해야 할 결정세액의 차이가 핵심입니다.",
      "먼저 총급여와 비과세 항목을 분리해야 합니다. 같은 연봉이라도 비과세 식대, 자가운전보조금, 출산·보육수당처럼 과세표준에 들어가지 않는 항목이 있으면 계산 출발점이 달라집니다.",
      "소득공제와 세액공제도 역할이 다릅니다. 소득공제는 세금을 매기는 기준 금액을 줄이고, 세액공제는 계산된 세금에서 직접 차감됩니다. 카드 사용액, 보험료, 의료비, 교육비, 기부금은 적용 방식이 서로 다릅니다.",
      "환급 여부를 빠르게 보려면 지난해 원천징수영수증과 올해 급여명세서 누계를 나란히 놓고 비교하는 것이 좋습니다. 총급여가 늘었는데 공제 구조가 그대로라면 환급액이 줄거나 추가 납부가 생길 수 있습니다.",
      "계산의정석 연말정산 환급액 계산기는 예상 결정세액과 기납부세액 차이를 중심으로 빠른 시뮬레이션을 제공합니다. 다만 실제 신고에서는 회사 제출 자료, 국세청 간소화 자료, 공제 한도별 세부 요건을 함께 확인해야 합니다.",
      "특히 맞벌이 부부는 부양가족, 의료비, 신용카드 공제 배분이 결과에 영향을 줍니다. 한 사람에게 몰아넣는 방식이 항상 유리하지 않으므로, 큰 공제 항목은 배우자별로 나눠 계산해 보는 편이 안전합니다."
    ]
  },
  {
    slug: "earned-income-tax-vs-net-salary",
    title: "근로소득세와 실수령액이 다르게 느껴지는 이유",
    excerpt: "간이세액, 4대 보험, 지방소득세, 비과세 항목이 월급 실수령액에 미치는 영향을 정리했습니다.",
    category: "세금 가이드",
    publishedAt: "2026-09-21",
    readTime: "6분",
    tags: ["근로소득세", "실수령액", "급여명세서"],
    content: [
      "월급에서 빠지는 세금은 근로소득세 하나로 끝나지 않습니다. 지방소득세가 함께 붙고, 국민연금·건강보험·고용보험 같은 사회보험료도 공제됩니다. 그래서 근로소득세만 계산한 값과 실수령액 차이는 자연스럽게 벌어집니다.",
      "근로소득세는 매월 확정세액을 내는 방식이라기보다 간이세액표 기준으로 미리 떼는 성격이 강합니다. 부양가족 수, 자녀 수, 월 급여 수준에 따라 원천징수액이 달라지고, 연말정산 때 실제 부담세액과 맞춰집니다.",
      "비과세 항목도 중요합니다. 식대처럼 비과세로 처리되는 금액은 과세 대상 급여에서 빠질 수 있어 같은 총지급액이라도 세금과 보험료 산정 기준이 달라집니다.",
      "급여명세서를 볼 때는 총지급액, 과세급여, 비과세급여, 공제합계, 차인지급액을 순서대로 확인하면 원인을 찾기 쉽습니다. 계산기 결과와 다르다면 대부분 입력 기준이 총지급액인지 과세급여인지에서 차이가 납니다.",
      "계산의정석 근로소득세 계산기는 월 급여 기준의 세금 부담을 빠르게 확인하는 도구입니다. 실수령액까지 보려면 4대 보험과 비과세 항목을 함께 확인하고, 연말에는 연말정산 계산기로 최종 차이를 점검하는 흐름이 좋습니다.",
      "성과급, 상여금, 수당이 있는 달은 평소 월급과 다르게 보일 수 있습니다. 일시적으로 세금이 많이 빠졌다고 해서 연간 세금이 그대로 확정되는 것은 아니므로, 누적 기준으로 보는 습관이 필요합니다."
    ]
  },
  {
    slug: "inheritance-tax-basic-deductions",
    title: "상속세 계산에서 공제 항목을 먼저 봐야 하는 이유",
    excerpt: "상속재산가액보다 먼저 점검해야 할 채무, 장례비, 배우자공제, 일괄공제의 계산 흐름입니다.",
    category: "세금 가이드",
    publishedAt: "2026-09-20",
    readTime: "7분",
    tags: ["상속세", "상속공제", "세금"],
    content: [
      "상속세는 상속재산 전체에 세율을 바로 곱하는 방식이 아닙니다. 재산가액에서 채무, 장례비, 공과금, 각종 공제를 차감한 뒤 과세표준을 계산합니다.",
      "가장 먼저 해야 할 일은 재산과 부채를 나누어 목록화하는 것입니다. 부동산, 예금, 보험금, 주식, 차량 같은 자산과 함께 금융채무, 임대보증금, 미납 세금 등을 따로 정리해야 합니다.",
      "상속공제는 가족관계와 상속 구조에 따라 달라집니다. 배우자공제, 일괄공제, 기초공제, 인적공제 등은 이름은 익숙해도 적용 요건과 한도가 다르기 때문에 단순 비교가 어렵습니다.",
      "상속세 계산기에서 예상세액이 나오더라도 실제 신고에서는 재산 평가일, 부동산 평가 방식, 사전증여 여부가 큰 영향을 줍니다. 특히 사전증여가 있으면 상속재산에 합산되는 기간과 대상 여부를 확인해야 합니다.",
      "계산의정석 상속세 계산기는 대략적인 과세표준과 예상세액을 이해하기 위한 출발점입니다. 결과가 0원으로 나오더라도 신고 의무나 자료 보관 필요성이 사라지는 것은 아니므로 상황별 확인이 필요합니다.",
      "상속은 세금뿐 아니라 분할 협의, 등기, 금융기관 절차가 함께 이어집니다. 계산 결과는 가족 간 의사결정을 준비하는 참고값으로 활용하고, 금액이 크거나 이해관계가 복잡하면 전문가 상담을 병행하는 편이 안전합니다."
    ]
  },
  {
    slug: "distance-calculator-how-to-use",
    title: "현재 위치에서 목적지까지 거리 계산을 정확하게 쓰는 방법",
    excerpt: "브라우저 위치 권한, 검색어 입력, 직선거리와 실제 이동거리 차이를 이해하는 생활 가이드입니다.",
    category: "생활 가이드",
    publishedAt: "2026-09-19",
    readTime: "5분",
    tags: ["거리계산기", "현재위치", "지도"],
    content: [
      "거리 계산은 생각보다 기준점이 중요합니다. 현재 위치를 브라우저 권한으로 가져오는지, 직접 주소를 입력하는지에 따라 출발점 좌표가 달라질 수 있습니다.",
      "현재 위치 권한을 허용하면 기기와 브라우저가 제공하는 좌표를 기준으로 계산합니다. 실내, 지하, Wi-Fi 환경에서는 위치 오차가 커질 수 있으므로 결과가 이상하면 출발지를 직접 입력해 보는 것이 좋습니다.",
      "직선거리는 두 좌표 사이를 곧게 이은 거리입니다. 실제 자동차 이동거리나 도보 경로와는 다릅니다. 산, 강, 도로망, 일방통행, 대중교통 경로가 반영되지 않기 때문입니다.",
      "계산의정석 거리계산기는 현재 위치에서 찾는 위치까지의 대략적인 거리감을 빠르게 확인하는 용도에 맞습니다. 약속 장소, 생활권, 배송 가능 범위, 출장 반경을 미리 보는 데 유용합니다.",
      "정확한 이동시간이나 경로 안내가 필요하다면 지도 앱의 길찾기 기능을 함께 사용해야 합니다. 거리계산기는 의사결정 초기에 후보지를 좁히는 도구로 쓰는 것이 가장 실용적입니다."
    ]
  },
  {
    slug: "math-notes-classroom-guide",
    title: "수학 노트 도구로 식, 그래프, 표를 함께 정리하는 법",
    excerpt: "Desmos 노트북처럼 여러 줄의 계산과 설명을 한 화면에서 관리하는 수학 학습 흐름입니다.",
    category: "수학 도구",
    publishedAt: "2026-09-18",
    readTime: "6분",
    tags: ["수학노트", "그래프", "학습도구"],
    content: [
      "수학 문제를 풀 때 식만 따로 쓰고 그래프를 따로 그리면 풀이 흐름이 끊깁니다. 수학 노트 도구는 설명, 수식, 표, 그래프를 한 화면에 쌓아가며 사고 과정을 보존하는 데 목적이 있습니다.",
      "예를 들어 일차함수 문제를 풀 때는 첫 줄에 조건을 글로 정리하고, 다음 줄에 식을 입력한 뒤, 그래프 줄에서 기울기와 절편을 확인할 수 있습니다. 표를 추가하면 x값 변화에 따른 y값도 함께 비교할 수 있습니다.",
      "그래프는 정답 확인용만이 아니라 가설을 세우는 도구입니다. 식을 조금 바꾸었을 때 기울기, 교점, 대칭성이 어떻게 변하는지 바로 보면 개념이 훨씬 선명해집니다.",
      "계산의정석 수학 노트는 여러 행을 이동, 복제, 삭제하면서 풀이 과정을 정리할 수 있게 구성했습니다. 예시 노트를 불러와 수업 자료나 개인 학습 템플릿으로 바꿔 쓰는 것도 가능합니다.",
      "이미지 행은 손글씨 문제, 칠판 사진, 참고 도표를 함께 붙일 때 유용합니다. 단순 계산기보다 노트에 가까운 구조라서 풀이 기록을 남기고 다시 검토하기 좋습니다.",
      "수업이나 과외에서는 한 문제의 풀이를 완성본으로만 보여주기보다, 조건 정리, 식 세우기, 그래프 확인, 결론 작성 순서로 나누어 작성해 보세요. 학생이 어디에서 막히는지 훨씬 쉽게 확인할 수 있습니다."
    ]
  },
  {
    slug: "loan-prepayment-before-refinance",
    title: "대환대출 전에 중도상환수수료를 먼저 계산해야 하는 이유",
    excerpt: "낮은 금리만 보고 갈아타기 전에 남은 기간, 수수료, 부대비용을 함께 비교하는 방법입니다.",
    category: "금융 가이드",
    publishedAt: "2026-09-17",
    readTime: "6분",
    tags: ["대환대출", "중도상환수수료", "대출비교"],
    content: [
      "대환대출은 금리가 낮아졌다는 이유만으로 바로 유리해지지 않습니다. 기존 대출을 갚을 때 발생하는 중도상환수수료와 새 대출의 부대비용을 함께 계산해야 실제 절감액이 보입니다.",
      "먼저 기존 대출의 잔액, 남은 기간, 현재 금리, 중도상환수수료율을 정리합니다. 수수료 면제 기간이 가까워졌다면 조금 기다리는 선택이 더 유리할 수도 있습니다.",
      "새 대출은 금리뿐 아니라 상환방식도 비교해야 합니다. 원리금균등, 원금균등, 만기일시 방식은 월 부담과 총이자가 다르게 움직입니다. 월 납입액이 줄어도 총비용이 늘어나는 경우가 있습니다.",
      "계산의정석 중도상환수수료 계산기와 대환대출 계산기를 함께 쓰면, 갈아타기 비용과 이자 절감액을 나눠 볼 수 있습니다. 두 값을 같은 기간 기준으로 비교해야 판단이 쉬워집니다.",
      "주택담보대출은 근저당 설정비, 인지세, 보증료, 감정 관련 비용이 붙을 수 있습니다. 신용대출도 플랫폼 수수료나 우대금리 조건 변경을 확인해야 합니다.",
      "실무적으로는 최소 두 가지 시나리오를 놓고 보는 것이 좋습니다. 지금 바로 갈아타는 경우와 수수료가 줄어드는 시점까지 기다리는 경우를 비교하면, 낮은 금리라는 한 숫자에만 끌려가는 실수를 줄일 수 있습니다."
    ]
  },
  {
    slug: "property-tax-holding-cost-guide",
    title: "재산세와 보유비용을 함께 봐야 하는 부동산 계산법",
    excerpt: "재산세, 종부세 가능성, 관리비, 대출이자를 묶어 보유 부담을 현실적으로 점검합니다.",
    category: "세금 가이드",
    publishedAt: "2026-09-16",
    readTime: "6분",
    tags: ["재산세", "부동산", "보유비용"],
    content: [
      "부동산을 보유할 때 드는 비용은 대출이자만이 아닙니다. 재산세, 지방교육세, 도시지역분, 관리비, 수선비, 보험료까지 합치면 매월 체감 부담이 달라집니다.",
      "재산세는 공시가격과 과세표준, 세율 구조를 기준으로 계산됩니다. 실제 거래가격과 공시가격이 다르기 때문에 매매가만 보고 세금을 추정하면 오차가 커질 수 있습니다.",
      "보유세 부담은 주택 수, 공시가격 변동, 세법 변경에 따라 달라질 수 있습니다. 특히 고가 주택이나 다주택 상황에서는 종합부동산세 가능성도 함께 점검해야 합니다.",
      "계산의정석 재산세 계산기는 보유세 규모를 빠르게 가늠하는 용도입니다. 대출이자 계산기, 원리금 상환 계산기와 함께 보면 매월 현금흐름에 가까운 숫자를 만들 수 있습니다.",
      "실거주 목적이라면 세금과 관리비를 월 단위로 환산해 소득 대비 부담률을 보세요. 투자 목적이라면 임대수입, 공실 가능성, 수선비까지 반영해야 실제 수익률이 보입니다.",
      "부동산 계산은 하나의 결과값보다 시나리오 비교가 중요합니다. 금리 0.5%p 상승, 공시가격 상승, 임대료 하락 같은 조건을 나눠 입력해 보면 감당 가능한 범위를 더 현실적으로 판단할 수 있습니다."
    ]
  },
  {
    slug: "stock-calculator-before-trading",
    title: "주식 매매 전에 수익률, 평단가, PER/PBR을 함께 봐야 하는 이유",
    excerpt: "주식 수익률 계산, 물타기 평균단가, PER/PBR 가치평가를 매매 전 체크리스트로 활용하는 방법입니다.",
    category: "금융 가이드",
    publishedAt: "2026-09-24",
    readTime: "7분",
    tags: ["주식", "수익률", "평단가", "PER", "PBR"],
    content: [
      "주식 매매 판단에서 가장 먼저 보이는 숫자는 수익률입니다. 하지만 수익률만 보면 실제 계좌에 남는 금액을 놓치기 쉽습니다. 매수 수수료, 매도 수수료, 거래세가 반영되면 같은 매도가라도 순손익은 달라질 수 있습니다.",
      "단기 매매를 자주 한다면 비용의 영향은 더 커집니다. 한 번의 거래에서는 작아 보이는 수수료와 세금도 여러 번 반복되면 수익률을 갉아먹습니다. 그래서 매수 전 목표 매도가를 정할 때는 세후·비용 반영 수익률을 같이 계산하는 편이 좋습니다.",
      "물타기 계산은 평균단가를 낮추는 데 도움이 되지만, 언제나 좋은 선택은 아닙니다. 추가 매수 후 평균단가가 얼마나 내려가는지와 동시에 총 투자금이 얼마나 늘어나는지, 종목 비중이 감당 가능한 수준인지 확인해야 합니다.",
      "PER과 PBR은 종목의 가격 수준을 빠르게 비교하는 도구입니다. PER은 이익 대비 주가, PBR은 순자산 대비 주가를 보는 지표입니다. 다만 업종마다 적정 배수가 다르고, 성장률과 이익 안정성이 다르면 같은 배수도 다르게 해석해야 합니다.",
      "계산의정석 주식 수익률 계산기는 매수·매도 가격과 비용을 반영해 실제 손익을 보여주고, 주식 물타기 계산기는 추가 매수 후 평균단가와 총 투자금을 확인하게 해줍니다. PER/PBR 계산기는 현재 배수와 사용자가 입력한 비교 배수 기준의 참고 적정가를 보여줍니다.",
      "실전에서는 세 계산기를 함께 쓰는 흐름이 좋습니다. 먼저 가치평가로 관심 가격대를 잡고, 매수 후에는 평균단가와 비중을 관리하며, 매도 전에는 비용 반영 수익률을 확인하는 방식입니다.",
      "이 계산 결과는 투자 권유가 아니라 입력값에 따른 단순 계산입니다. 실적 발표, 금리, 환율, 산업 사이클, 기업별 리스크는 계산기 밖에서 따로 검토해야 합니다."
    ]
  },
  {
    slug: "calculator-answer-viral-guide-20261111",
    title: "계산기 뚜드리면 답 나온다? 오늘 바로 숫자로 확인해봤습니다",
    excerpt: "감으로만 고민하던 월급, 대출, 빚, 확률을 계산기에 넣어보면 어떤 답이 나오는지 직접 비교해봤습니다.",
    category: "생활 가이드",
    publishedAt: "2026-11-11",
    readTime: "4분",
    tags: ["계산기", "숫자로확인", "생활꿀팁", "계산의정석", "공유"],
    calculatorSlug: "percent",
    content: [
      "‘계산기 뚜드리면 답 나온다’는 말이 괜히 나온 게 아닙니다. 감으로는 비슷해 보이던 두 선택지가 숫자로 바뀌는 순간, 무엇이 더 부담스럽고 무엇을 먼저 확인해야 하는지 보이기 시작합니다.",
      "예를 들어 월급이 올랐는데 통장에 남는 돈은 왜 비슷한지 궁금하다면 연봉 실수령액 계산기에 세전 금액과 비과세 금액을 넣어보세요. 연봉이라는 큰 숫자가 4대보험과 세금을 거친 뒤 얼마로 바뀌는지 한 번에 확인할 수 있습니다.",
      "대출은 더 직관적입니다. 같은 금액이라도 금리와 기간, 상환방식을 바꾸면 월 납입액과 총이자가 달라집니다. ‘월 10만원 차이’가 별것 아닌 것 같아도 5년 전체로 보면 꽤 큰 금액이 될 수 있어 대출 이자 계산기로 먼저 비교하는 편이 안전합니다.",
      "빚 때문에 막막할 때도 감면액을 미리 확정할 수는 없지만, 세후 월소득과 필수지출을 넣어 상환 여력을 가늠해볼 수 있습니다. 빚 탕감 계산기는 상담 전에 내 채무·소득·지출 자료를 정리하는 출발점으로 활용하면 좋습니다.",
      "재미로 시작해도 숫자는 의외로 대화를 만듭니다. 친구와 할인율을 비교하고, 연인과 여행 예산을 나누고, 동료와 성과급 세전·세후 금액을 비교할 수 있습니다. 계산 결과 화면을 캡처해 ‘너라면 어떻게 할래?’라고 물어보면 공유하기도 쉽습니다.",
      "다만 계산기 결과가 현실의 모든 조건을 대신하는 것은 아닙니다. 세금·대출·채무·노무 결과는 입력 기준과 공식 제도에 따라 달라질 수 있으니, 계산기로 범위를 확인한 뒤 계약서·급여명세서·공식 안내를 최종 기준으로 보세요.",
      "오늘 고민하는 숫자가 있다면 머릿속으로만 굴리지 말고 직접 입력해보세요. 답을 대신 결정해주지는 않아도, 다음 질문을 더 정확하게 만들어주는 것만으로 계산기는 충분히 쓸모가 있습니다."
    ]
  }
];

export const communityPosts: CommunityPost[] = [
  {
    slug: "severance-includes-bonus",
    title: "퇴직금 계산에 상여금이 포함되는지 헷갈릴 때",
    excerpt: "정기 상여와 비정기 상여의 처리 차이를 실제 질문 형태로 정리한 글입니다.",
    board: "질문답변",
    author: "운영팀",
    publishedAt: "2026-08-19",
    comments: 12,
    likes: 18,
    content: [
      "퇴직금 계산에서 상여금 포함 여부는 지급 주기와 정기성, 평균임금 산정기간 반영 방식에 따라 달라집니다.",
      "사용자 입장에서는 상여금이 '받은 돈'이기 때문에 무조건 포함된다고 보기 쉽지만, 실제 판단은 그보다 더 세부적입니다.",
      "복잡한 임금구조라면 단순 월급 기준 계산기 결과만 보지 말고, 임금명세서와 지급 규정을 같이 확인하는 편이 안전합니다."
    ]
  },
  {
    slug: "net-salary-tax-gap-case",
    title: "실수령액 계산기 결과와 급여명세서가 다른 사례",
    excerpt: "4대 보험만 반영한 계산과 실제 급여명세서가 달라지는 대표 원인을 정리했습니다.",
    board: "사례공유",
    author: "관리자",
    publishedAt: "2026-08-17",
    comments: 9,
    likes: 14,
    content: [
      "가장 흔한 원인은 소득세와 지방소득세입니다. 4대 보험만 계산하면 실제 명세서보다 실수령액이 높게 보입니다.",
      "비과세 식대, 연장근로수당, 부양가족 수에 따른 세액 차이도 결과 오차를 크게 만듭니다.",
      "따라서 급여명세서 비교용 기능을 확장하려면 세금과 비과세 항목 구조를 함께 반영해야 합니다."
    ]
  },
  {
    slug: "content-community-open",
    title: "블로그·커뮤니티 섹션을 새로 열었습니다",
    excerpt: "운영 공지와 함께 앞으로 어떤 글과 사례를 쌓아갈지 안내합니다.",
    board: "공지",
    author: "계산의정석",
    publishedAt: "2026-08-20",
    comments: 3,
    likes: 21,
    content: [
      "계산의정석은 계산 결과에 더해 설명, 사례, 질문을 연결하는 구조로 확장하고 있습니다.",
      "초기에는 운영팀이 정리한 글 중심으로 시작하고, 이후에는 자주 묻는 질문과 사례를 더 체계적으로 분류할 예정입니다.",
      "콘텐츠 허브가 자리 잡으면 계산기별 관련 글 추천도 함께 붙일 계획입니다."
    ]
  }
];

export function getBlogPost(slug: string) {
  const canonicalSlug = getCanonicalBlogSlug(slug);
  return blogPosts.find((post) => post.slug === canonicalSlug);
}

export function getCommunityPost(slug: string) {
  return communityPosts.find((post) => post.slug === slug);
}

export function getLatestBlogPosts(limit?: number) {
  const sorted = [...blogPosts].sort((left, right) => {
    const timeDiff = new Date(right.publishedAt).getTime() - new Date(left.publishedAt).getTime();
    if (timeDiff !== 0) return timeDiff;
    return right.slug.localeCompare(left.slug);
  });

  return typeof limit === "number" ? sorted.slice(0, limit) : sorted;
}
