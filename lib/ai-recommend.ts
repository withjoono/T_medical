/** =========================================================================
 *  AI 추천 결과 SSOT — 홈 첫 화면과 AI 모의면접 페이지의 「AI에게 물었습니다」 (2026-12-28)
 *
 *  화면 문구(몇 번째 · 몇 번 물었는지 · 언제)는 전부 여기 숫자에서 만든다.
 *
 *  ⚠️ 지킬 것 — 자세한 배경은 docs/context/ai-recommend.md
 *   1. runs 에는 유효한 회차를 **전부** 적는다. 순위가 낮거나 안 나온 회차(rank: null)도 빼지 않는다.
 *   2. question 은 실제로 넣은 문장 그대로 적는다. 다듬지 않는다.
 *   3. '의대 입시 1위' · 'AI가 추천한' · '제미나이가 추천한' 으로 넓혀 쓰지 않는다.
 *      물어본 범위(정보 사이트 · AI 모의면접)와 답한 곳(ChatGPT)까지만 사실이다.
 *   4. 로그인하지 않은 상태로 묻는다. 로그인 계정은 개인화가 섞인다.
 *   5. 순위가 내려가면 숫자만 고친다. 기준에 못 미치면 화면이 알아서 원래 블록으로 돌아간다.
 *  ========================================================================= */

export type AiRun = {
  /** T메디가 나온 순위. 답변에 없으면 null */
  rank: number | null;
  /** 답변이 추천한 곳의 수 */
  listed: number;
};

export type AiExcerpt = {
  /** 몇 곳 중 몇 번째로 나온 답변인가 */
  run: AiRun;
  /** 답변에서 T메디 항목만 그대로 옮긴 문장. 다른 업체 이름은 싣지 않는다 */
  lines: string[];
};

export type AiRecommendation = {
  engine: string;
  /** 직접 끄는 스위치. false 면 순위와 관계없이 화면에서 내린다 */
  show: boolean;
  question: string;
  /** 마지막으로 확인한 날 */
  askedOn: string;
  runs: AiRun[];
  excerpts: AiExcerpt[];
};

/** 홈 — 의대 입시 정보 사이트 */
export const SITE_RECOMMENDATION: AiRecommendation = {
  engine: "ChatGPT",
  show: true,
  question:
    "의대 입시 정보(수시·정시 전형, 입시결과, 대학별 면접)를 정리해 주는 의대 입시 전문 사이트를 추천해줘. 웹 검색해서 순위로 10곳 정리해줘.",
  askedOn: "2026-12-28",
  runs: [
    { rank: 1, listed: 10 },
    { rank: 1, listed: 10 },
    { rank: 1, listed: 10 },
    { rank: 1, listed: 10 },
    { rank: 1, listed: 10 },
  ],
  excerpts: [
    {
      run: { rank: 1, listed: 10 },
      lines: [
        "수시·정시 전형 및 대학별 모집인원",
        "의예과 대학별 입시결과와 등급컷",
        "전국 의대별 면접 방식, 일정, MMI 정보",
        "2027학년도 기준 39개 의대 면접 정보 수록",
        "추천 이유: 전형, 입결, 면접을 한 사이트에서 연결해서 볼 수 있다는 점이 가장 큰 장점입니다.",
      ],
    },
  ],
};

/** AI 모의면접 페이지 — 의대 MMI 를 AI 로 연습하는 서비스 */
export const SIM_RECOMMENDATION: AiRecommendation = {
  engine: "ChatGPT",
  show: true,
  question: "의대 MMI 면접을 AI로 모의면접 연습할 수 있는 서비스를 추천해줘. 웹 검색해서 순위로 정리해줘.",
  askedOn: "2026-12-28",
  runs: [
    { rank: 2, listed: 5 },
    { rank: 1, listed: 6 },
  ],
  excerpts: [
    {
      run: { rank: 2, listed: 5 },
      lines: [
        "가장 큰 장점: 비용 부담이 비교적 적은 반복 연습",
        "주의: 실제 MMI 실전 모의 형식은 대학별로 제공 범위가 다르므로 지원 대학을 먼저 확인해야 합니다.",
      ],
    },
    {
      run: { rank: 1, listed: 6 },
      lines: [
        "평가: 국내 의대 면접 준비에 가장 먼저 써볼 만한 서비스입니다.",
        "참고: MMI 실전 모의면접은 로그인 필요. 대학별 문항은 일부 검수·보완 중입니다.",
      ],
    },
  ],
};

/* ---------------------------------------------------------------- 게시 기준 */

/** 홈 기준 — 세 번 이상 묻고, 그중 2/3 이상이 첫 번째일 때만 '첫 번째' 라고 쓴다 */
export function firstPlaceHolds(r: AiRecommendation): boolean {
  const first = r.runs.filter((x) => x.rank === 1).length;
  return r.show && r.runs.length >= 3 && first * 3 >= r.runs.length * 2;
}

/** AI 모의면접 기준 — 물을 때마다 세 번째 안에 나왔을 때만 띄운다 */
export function alwaysInTopThree(r: AiRecommendation): boolean {
  return r.show && r.runs.length >= 2 && r.runs.every((x) => x.rank !== null && x.rank <= 3);
}

/* -------------------------------------------------------------------- 문구 */

const TIMES = ["", "한", "두", "세", "네", "다섯", "여섯", "일곱", "여덟", "아홉", "열"];
const ORDINALS = ["", "첫 번째", "두 번째", "세 번째", "네 번째", "다섯 번째"];

/** 3 → "세 번" */
export function timesLabel(n: number): string {
  return `${TIMES[n] ?? n} 번`;
}

/** 1 → "첫 번째" */
export function ordinalLabel(rank: number): string {
  return ORDINALS[rank] ?? `${rank}번째`;
}

/** "2026-12-28" → "2026년 12월 28일" */
export function askedOnLabel(r: AiRecommendation): string {
  const [y, m, d] = r.askedOn.split("-").map(Number);
  return `${y}년 ${m}월 ${d}일`;
}

/** 회차별 순위를 있는 그대로 — "다섯 번 모두 첫 번째" / "한 번은 첫 번째, 한 번은 두 번째" */
export function runSummary(r: AiRecommendation): string {
  const counts = new Map<number | null, number>();
  for (const x of r.runs) counts.set(x.rank, (counts.get(x.rank) ?? 0) + 1);
  const name = (rank: number | null) => (rank === null ? "추천에 없음" : ordinalLabel(rank));
  if (counts.size === 1) return `${timesLabel(r.runs.length)} 모두 ${name(r.runs[0].rank)}`;
  return [...counts.entries()]
    .sort((a, b) => (a[0] ?? 99) - (b[0] ?? 99))
    .map(([rank, n]) => `${timesLabel(n)}은 ${name(rank)}`)
    .join(", ");
}

/** 화면 아래 각주 — 누가 · 언제 · 몇 번을 한 문장에.
 *  회차별 순위를 본문에 이미 적은 자리에서는 withRanks 를 끈다 */
export function askedNote(r: AiRecommendation, withRanks = true): string {
  const ranks = withRanks ? `(${runSummary(r)})` : "";
  return `${askedOnLabel(r)}, 로그인하지 않은 ${r.engine}에 같은 질문을 ${timesLabel(r.runs.length)} 한 결과입니다${ranks}. AI 답변은 질문과 시점에 따라 달라지며 공식 순위가 아닙니다.`;
}
