export type PracticeQuestion = {
  topic: string;
  points: number;
  prompt: string;
  choices?: readonly string[];
  answer: string;
  solution: string;
  pitfall: string;
};

export const practiceQuestions: readonly PracticeQuestion[] = [
  {
    topic: "등차수열", points: 2,
    prompt: "등차수열의 제3항은 8이고 제7항은 20이다. 제10항은?",
    choices: ["23", "26", "29", "32", "35"], answer: "29",
    solution: "제3항에서 제7항까지 공차를 네 번 더한다. 따라서 공차는 (20 − 8) ÷ 4 = 3이다. 제10항은 제7항보다 세 항 뒤이므로 20 + 3 × 3 = 29이다.",
    pitfall: "제7항부터 제10항까지 항은 네 개지만, 두 항 사이의 간격은 세 개다."
  },
  {
    topic: "로그방정식", points: 3,
    prompt: "방정식 log₂(x − 1) + log₂(x − 3) = 3을 만족하는 실수 x의 값은?",
    choices: ["−1", "2", "3", "4", "5"], answer: "5",
    solution: "두 진수가 모두 양수여야 하므로 x > 3이다. 로그를 합치면 (x − 1)(x − 3) = 8이다. 전개하면 (x − 5)(x + 1) = 0이고, 정의역에 속하는 해는 5뿐이다.",
    pitfall: "−1도 전개한 이차방정식의 근이지만 원래 식에서는 두 로그의 진수가 모두 음수다."
  },
  {
    topic: "삼각함수", points: 3,
    prompt: "각 θ가 제2사분면의 각이고 sin θ = 3/5일 때, sin θ × cos θ의 값은?",
    choices: ["−12/25", "−4/5", "9/25", "12/25", "4/5"], answer: "−12/25",
    solution: "cos² θ = 1 − (3/5)² = 16/25이다. 제2사분면에서 코사인은 음수이므로 cos θ = −4/5이고, 두 값의 곱은 −12/25이다.",
    pitfall: "12/25는 코사인의 크기만 사용한 결과다. 제곱근의 부호를 정할 때 사분면을 확인한다."
  },
  {
    topic: "정적분과 넓이", points: 4,
    prompt: "0 ≤ x ≤ 3에서 곡선 y = x² − 4와 x축 사이의 넓이를 S라 하자. 3S의 값을 구하시오.",
    answer: "23",
    solution: "곡선은 x = 2에서 x축을 지난다. 0부터 2까지는 4 − x²를 적분하여 16/3, 2부터 3까지는 x² − 4를 적분하여 7/3을 얻는다. S = 23/3이므로 3S = 23이다.",
    pitfall: "구간을 나누지 않고 정적분 하나만 구하면 x축 아래쪽 넓이가 음수로 더해진다."
  },
  {
    topic: "도함수와 실근", points: 4,
    prompt: "방정식 x³ − 12x + 7 = k가 서로 다른 세 실근을 갖도록 하는 양의 정수 k의 개수를 구하시오.",
    answer: "22",
    solution: "f(x) = x³ − 12x + 7의 도함수는 3(x − 2)(x + 2)이다. 함수는 x = −2에서 극댓값 23, x = 2에서 극솟값 −9를 갖는다. 수평선 y = k가 세 점에서 만나려면 −9 < k < 23이어야 한다. 양의 정수는 1부터 22까지 총 22개다.",
    pitfall: "k = 23일 때는 수평선이 극대점에서 접한다. 중근을 두 번 세면 서로 다른 실근의 개수를 잘못 판단한다."
  }
];

export const practiceSets = {
  "01": practiceQuestions,
  "02": [
    {
      topic: "등비수열", points: 2,
      prompt: "공비가 양수인 등비수열의 제2항은 6이고 제4항은 24이다. 제5항은?",
      choices: ["30", "36", "42", "48", "54"], answer: "48",
      solution: "제2항에서 제4항까지 공비를 두 번 곱한다. 공비의 제곱이 24 ÷ 6 = 4이고 공비는 양수이므로 2이다. 제5항은 24 × 2 = 48이다.",
      pitfall: "두 항의 비 4는 공비 자체가 아니라 공비의 제곱이다."
    },
    {
      topic: "함수의 연속", points: 3,
      prompt: "x ≠ 3에서 f(x) = (x² − 9)/(x − 3)이고 f(3) = a이다. f가 x = 3에서 연속일 때 a의 값은?",
      choices: ["0", "3", "6", "9", "12"], answer: "6",
      solution: "x ≠ 3이면 분자를 (x − 3)(x + 3)으로 인수분해하여 f(x) = x + 3을 얻는다. x가 3으로 갈 때의 극한값은 6이므로 연속이 되려면 f(3)도 6이어야 한다.",
      pitfall: "원래 분수에 3을 대입해 얻는 0/0은 함수의 극한값이 아니다."
    },
    {
      topic: "코사인법칙", points: 3,
      prompt: "삼각형에서 길이가 3과 5인 두 변의 끼인각은 60°이다. 나머지 한 변의 길이의 제곱은?",
      choices: ["4", "16", "19", "34", "49"], answer: "19",
      solution: "코사인법칙으로 나머지 변의 길이의 제곱은 3² + 5² − 2 × 3 × 5 × cos 60°이다. cos 60° = 1/2이므로 34 − 15 = 19이다.",
      pitfall: "두 변이 수직일 때만 끼인각에 따른 보정항이 0이 된다."
    },
    {
      topic: "속도와 이동 거리", points: 4,
      prompt: "수직선 위를 움직이는 점의 시각 t에서의 속도는 v(t) = 2t − 4이다. t = 0부터 t = 5까지 이 점이 이동한 거리를 구하시오.",
      answer: "13",
      solution: "속도의 부호가 t = 2에서 바뀐다. 0부터 2까지 속력 그래프 아래의 넓이는 2 × 4 ÷ 2 = 4이고, 2부터 5까지는 3 × 6 ÷ 2 = 9이다. 이동 거리는 4 + 9 = 13이다.",
      pitfall: "부호를 유지해 속도를 적분한 값 5는 변위다. 이동 거리에는 두 구간에서 움직인 거리를 모두 더한다."
    },
    {
      topic: "곡선의 접선", points: 4,
      prompt: "곡선 y = x³ 위의 점 (a, a³)에서 그은 접선이 점 (0, 16)을 지난다. 이 접선의 기울기를 구하시오.",
      answer: "12",
      solution: "접선의 기울기는 3a²이고 접선의 식은 y = 3a²(x − a) + a³이다. x = 0에서 y = −2a³ = 16이므로 a = −2이다. 기울기는 3 × (−2)² = 12이다.",
      pitfall: "(0, 16)은 접선이 지나는 점이고 접점은 아니다. 도함수에는 접점의 x좌표를 대입한다."
    }
  ]
} satisfies Record<string, readonly PracticeQuestion[]>;

export type PracticeSetId = keyof typeof practiceSets;

export const maxPracticeScore = practiceQuestions.reduce((sum, q) => sum + q.points, 0);

export function isPracticeAnswerCorrect(question: PracticeQuestion, input: string) {
  if (question.choices) return input === question.answer;
  return /^\d{1,3}$/.test(input) && Number(input) === Number(question.answer);
}

export function scorePractice(answers: readonly string[], questions = practiceQuestions) {
  return questions.reduce((sum, q, index) =>
    sum + (isPracticeAnswerCorrect(q, answers[index] ?? "") ? q.points : 0), 0);
}
