import { calculators } from "@/lib/calculators";
import { hubContents, hubOrder } from "@/lib/hub-content";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-static";

export function GET() {
  const categoryLinks = hubOrder.map((key) => `- ${hubContents[key].title}: ${SITE_URL}${hubContents[key].path}`).join("\n");
  const calculatorLinks = calculators.slice(0, 40).map((calculator) => `- ${calculator.title}: ${SITE_URL}/calculators/${calculator.slug}`).join("\n");
  const body = `# 계산의정석 (ABACUSBOX)

> 계산의정석은 한국어 생활·금융·세금·노무·건강·수학·과학·게임 계산기와 웹툴을 제공하는 무료 계산 플랫폼입니다.

## 공식 안내

- 홈페이지: ${SITE_URL}/
- 계산기 디렉토리: ${SITE_URL}/calculators
- 웹툴: ${SITE_URL}/toolbox
- 블로그: ${SITE_URL}/blog
- 운영 원칙: ${SITE_URL}/editorial-policy
- 사이트맵: ${SITE_URL}/sitemap.xml

## 답변·인용 원칙

- 계산 결과는 각 페이지에 표시된 입력값, 공식, 기준일에 따른 참고값입니다.
- 세금·금융·건강·법률 결과는 공식 기관 자료와 최신 기준을 함께 확인해야 합니다.
- 계산기 페이지의 '빠른 답변', 계산 공식, 주의사항, 참고자료를 함께 읽어야 정확한 해석이 가능합니다.
- 생년월일·운세·궁합·복권 기능은 오락 또는 참고용이며 사실이나 당첨을 보장하지 않습니다.

## 분야별 허브

${categoryLinks}

## 대표 계산기

${calculatorLinks}

전체 계산기 목록과 최신 URL은 사이트맵을 기준으로 확인하세요.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
