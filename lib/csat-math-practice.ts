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

export const maxPracticeScore = practiceQuestions.reduce((sum, q) => sum + q.points, 0);

export function isPracticeAnswerCorrect(question: PracticeQuestion, input: string) {
  if (question.choices) return input === question.answer;
  return /^\d{1,3}$/.test(input) && Number(input) === Number(question.answer);
}

export function scorePractice(answers: readonly string[]) {
  return practiceQuestions.reduce((sum, q, index) =>
    sum + (isPracticeAnswerCorrect(q, answers[index] ?? "") ? q.points : 0), 0);
}
