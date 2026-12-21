/** =========================================================================
 *  해외고 · 재외국민 특례 의치한약수 — /teukrye 프로모 페이지 데이터 (2026-12-21)
 *
 *  ⚠️ 특례 의치한약수는 자매 사이트 T특례(teukrye.kr)가 다룬다(사용자 결정 2026-12-21).
 *     이 페이지는 T메디로 들어온 해외 학부모를 T특례로 보내는 프로모다. 모든 '자세히' 링크는 T특례로 간다.
 *
 *  ⚠️ 여기 있는 숫자는 T특례 리포(withjoono/Overseas_Korean_Students)의 실측 데이터를 옮겨 온 사본이다.
 *     원본(SSOT)은 그쪽이다 — 값을 바꿀 일이 생기면 T특례 쪽이 먼저 바뀌었는지 확인하고 따라 고친다.
 *       · 전형일    src/data/medical/schedule-2027.ts      (2027 재외국민 특별전형 모집요강 원문, 2026-09-25 대조)
 *       · 2028 변경 src/data/medical/interview-profiles.ts (2028 대입전형 시행계획 등, 2026-09-28 대조)
 *       · 해외고    src/data/foreign-hs-universities.ts    (2027 수시 모집요강)
 *       · 자격 요건 src/data/tracks.ts
 *     추정으로 채운 값은 없다. 숫자(대학 수·달별 분포)는 아래 배열에서 계산한다 — 페이지에 숫자를 박지 말 것.
 *  ========================================================================= */

export const TEUKRYE_HOST = "https://teukrye.kr";
/** T특례 경로 → 절대 주소 */
export const tk = (path: string) => `${TEUKRYE_HOST}${path}`;

export const YEAR = 2027;
/** 전형일 데이터를 T특례가 모집요강 원문과 대조한 날 */
export const SCHEDULE_CHECKED = "2026-09-25";
/** 2028 변경점을 T특례가 시행계획과 대조한 날 */
export const CHANGE_CHECKED = "2026-09-28";
/** 이 페이지 데이터를 T특례에서 옮겨 온 날 */
export const AS_OF = "2026-12-21";

export type Field = "의예" | "치의예" | "한의예" | "약학" | "수의예";
export const FIELDS: Field[] = ["의예", "치의예", "한의예", "약학", "수의예"];

/** 선발 방식 — 고사 기준으로 세 갈래 */
export type ExamKind = "면접" | "지필+면접" | "고사 없음";

export type Change2028 = "changed" | "same" | "unknown";

export type TeukryeUniv = {
  univ: string;
  fields: Field[];
  exam: ExamKind;
  /** T특례 표의 고사 일정 문구 그대로 */
  examLabel: string;
  /** 첫 고사일(ISO). 고사가 없으면 null */
  examDate: string | null;
  /** 날짜가 하루로 정해진 고사일 전부(필기·면접). '7/27~7/28', '8/19~8/21 중 지정일'처럼 기간인 곳은 비운다 */
  days: string[];
  apply: string;
  result: string;
  /** 12년 특례(전 교육과정 해외 이수자)만 선발 */
  only12?: boolean;
  /** 수능 최저학력기준 적용 */
  csatMin?: boolean;
  /** 2028 시행계획(또는 요강의 2028 예고) 대비. 덕성여대는 T특례 대학별 분석이 없어 undefined */
  change2028?: Change2028;
  /** T특례 상세 페이지 경로 */
  path: string;
};

const med = (slug: string) => `/university/medical/${slug}`;

/** 2027학년도 재외국민 특례로 의치한약수를 뽑은 26개 대학 — 첫 고사일 순 (T특례 schedule-2027.ts 순서) */
export const UNIVS: TeukryeUniv[] = [
  { univ: "건국대", fields: ["수의예"], exam: "지필+면접", examLabel: "필기 7/16(3특) · 면접 8/4", examDate: "2026-07-16", days: ["2026-07-16", "2026-08-04"], apply: "7/7~7/9", result: "9/7", change2028: "changed", path: med("konkuk") },
  { univ: "숙명여대", fields: ["약학"], exam: "지필+면접", examLabel: "필답+면접 7/22", examDate: "2026-07-22", days: ["2026-07-22"], apply: "7/7~7/9", result: "8/31", only12: true, change2028: "same", path: med("sookmyung") },
  { univ: "인하대", fields: ["의예"], exam: "지필+면접", examLabel: "필답 7/23 · 면접 8/6", examDate: "2026-07-23", days: ["2026-07-23", "2026-08-06"], apply: "7/6~7/10", result: "9/3", change2028: "unknown", path: med("inha") },
  { univ: "아주대", fields: ["의예", "약학"], exam: "지필+면접", examLabel: "수강능력시험 7/25 · 면접 8/9", examDate: "2026-07-25", days: ["2026-07-25", "2026-08-09"], apply: "7/6~7/10", result: "8/28", change2028: "same", path: med("ajou") },
  { univ: "가천대", fields: ["의예", "약학"], exam: "면접", examLabel: "면접 7/27~7/28", examDate: "2026-07-27", days: [], apply: "7/6~7/10", result: "8/13", change2028: "unknown", path: med("gachon") },
  { univ: "대전대", fields: ["한의예"], exam: "지필+면접", examLabel: "필기(국·수·과)+면접 8/6", examDate: "2026-08-06", days: ["2026-08-06"], apply: "7/7~7/10", result: "8/21", change2028: "same", path: med("dju") },
  { univ: "경희대", fields: ["한의예"], exam: "면접", examLabel: "대면 면접 8/8", examDate: "2026-08-08", days: ["2026-08-08"], apply: "7/6~7/9", result: "9/4", only12: true, change2028: "changed", path: med("khu") },
  { univ: "건양대", fields: ["의예"], exam: "면접", examLabel: "면접 8/8", examDate: "2026-08-08", days: ["2026-08-08"], apply: "7/6~7/10", result: "8/14", change2028: "changed", path: med("konyang") },
  { univ: "한림대", fields: ["의예"], exam: "면접", examLabel: "면접 8/13", examDate: "2026-08-13", days: ["2026-08-13"], apply: "7/6~7/10", result: "8/20", change2028: "same", path: med("hallym") },
  { univ: "건국대(글로컬)", fields: ["의예"], exam: "면접", examLabel: "면접 8/13", examDate: "2026-08-13", days: ["2026-08-13"], apply: "7/6~7/10", result: "8/26", change2028: "same", path: med("konkuk-glocal") },
  { univ: "고려대", fields: ["의예"], exam: "면접", examLabel: "면접 8/14", examDate: "2026-08-14", days: ["2026-08-14"], apply: "7/6~7/8", result: "9/4", change2028: "changed", path: med("korea") },
  { univ: "순천향대", fields: ["의예"], exam: "면접", examLabel: "면접 8/17", examDate: "2026-08-17", days: ["2026-08-17"], apply: "7/6~7/8", result: "8/26", change2028: "same", path: med("sch") },
  { univ: "고려대(세종)", fields: ["약학"], exam: "면접", examLabel: "면접 8/19", examDate: "2026-08-19", days: ["2026-08-19"], apply: "7/6~", result: "9/4", change2028: "changed", path: med("korea-sejong") },
  { univ: "대구가톨릭대", fields: ["약학"], exam: "면접", examLabel: "면접 8/19", examDate: "2026-08-19", days: ["2026-08-19"], apply: "7/6~7/10", result: "12/17", csatMin: true, change2028: "unknown", path: med("dcu") },
  { univ: "차의과학대", fields: ["약학"], exam: "면접", examLabel: "면접 8/19~8/21 중 지정일", examDate: "2026-08-19", days: [], apply: "7/6~7/10", result: "12/18", csatMin: true, change2028: "unknown", path: med("cha") },
  { univ: "계명대", fields: ["약학"], exam: "면접", examLabel: "대면 면접 8/20", examDate: "2026-08-20", days: ["2026-08-20"], apply: "7/6~7/10", result: "8/27 이전", change2028: "unknown", path: med("kmu") },
  { univ: "성균관대", fields: ["의예", "약학"], exam: "면접", examLabel: "면접 8/21 (의예 · 약학은 서류 100%)", examDate: "2026-08-21", days: ["2026-08-21"], apply: "7/6~7/8", result: "9/11", change2028: "same", path: med("skku") },
  { univ: "중앙대", fields: ["의예", "약학"], exam: "면접", examLabel: "심층면접 8/22", examDate: "2026-08-22", days: ["2026-08-22"], apply: "7/6~7/8", result: "9/4", change2028: "same", path: med("cau") },
  { univ: "이화여대", fields: ["의예", "약학"], exam: "면접", examLabel: "면접 8/22", examDate: "2026-08-22", days: ["2026-08-22"], apply: "7/7~7/9", result: "9/4", change2028: "changed", path: med("ewha") },
  { univ: "가톨릭대", fields: ["의예"], exam: "면접", examLabel: "면접 8/22 (성의교정)", examDate: "2026-08-22", days: ["2026-08-22"], apply: "7/7~7/10", result: "8/28", change2028: "changed", path: med("catholic") },
  { univ: "연세대(미래)", fields: ["의예"], exam: "면접", examLabel: "면접 8/28", examDate: "2026-08-28", days: ["2026-08-28"], apply: "7/6~7/13", result: "9/4", change2028: "changed", path: med("yonsei-mirae") },
  { univ: "연세대", fields: ["의예", "치의예", "약학"], exam: "면접", examLabel: "면접 8/29 (3특 · 12특은 서류 100%)", examDate: "2026-08-29", days: ["2026-08-29"], apply: "7/6~7/8", result: "9/7", change2028: "changed", path: med("yonsei") },
  { univ: "서울대", fields: ["의예", "약학", "수의예"], exam: "면접", examLabel: "화상면접 9/18", examDate: "2026-09-18", days: ["2026-09-18"], apply: "7/6~7/9", result: "11/20", only12: true, change2028: "unknown", path: med("snu") },
  { univ: "인제대", fields: ["의예", "약학"], exam: "면접", examLabel: "면접 11/14", examDate: "2026-11-14", days: ["2026-11-14"], apply: "9/7~9/11", result: "12/18", only12: true, change2028: "unknown", path: med("inje") },
  { univ: "동국대(WISE)", fields: ["한의예", "의예"], exam: "고사 없음", examLabel: "고사 없음 (교과 100%)", examDate: null, days: [], apply: "9/7~9/11", result: "12/18", csatMin: true, change2028: "changed", path: med("dongguk-wise") },
  { univ: "덕성여대", fields: ["약학"], exam: "고사 없음", examLabel: "고사 없음 (서류 100%)", examDate: null, days: [], apply: "7/7~7/9", result: "8/28", path: "/university/medical#schedule" },
];

/** 2027학년도에 의치한약수를 특례로 뽑지 않는 것으로 T특례가 확인한 곳 (schedule-2027.ts medNotSelecting2027) */
export const NOT_SELECTING: string[] = [
  "경희대 의예·치의예·약학",
  "단국대(천안) 의예·치의예·약학",
  "한양대 의예",
  "한양대 ERICA 약학",
  "가톨릭대 약학",
  "동덕여대 약학",
  "고신대 의예",
  "부산대·경북대·충남대·전북대·제주대·경상국립대 의치약수",
];

/** 2028에 바뀌는 점 — 예시 세 곳 (T특례 interview-profiles.ts 그대로, 확정 요강이 아님) */
export const CHANGE_EXAMPLES: { univ: string; what: string; from: string; to: string; basis: string; path: string }[] = [
  {
    univ: "연세대",
    what: "3년 특례 면접",
    from: "인성 면접 · 2단계 서류 70 + 면접 30",
    to: "제시문 기반 면접 · 서류 60 + 면접 40",
    basis: "2028 입학전형 시행계획",
    path: med("yonsei"),
  },
  {
    univ: "경희대",
    what: "약학과 12년 특례",
    from: "미선발",
    to: "2명 이내 선발 예고",
    basis: "2027 요강의 2028 변경 사전 예고",
    path: med("khu"),
  },
  {
    univ: "동국대(WISE)",
    what: "의예과 수능 최저",
    from: "3개 영역 합 4 이내",
    to: "국수영탐 중 3개 합 6 이내",
    basis: "2028 입학전형 시행계획(안)",
    path: med("dongguk-wise"),
  },
];

/* ------------------------------------------------------------- 계산 값 */

export const fieldCount = (f: Field) => UNIVS.filter((u) => u.fields.includes(f)).length;
export const examCount = (k: ExamKind) => UNIVS.filter((u) => u.exam === k).length;
export const only12Count = UNIVS.filter((u) => u.only12).length;
export const csatMinCount = UNIVS.filter((u) => u.csatMin).length;
export const changeCount = (c: Change2028) => UNIVS.filter((u) => u.change2028 === c).length;
/** 2028 변경 여부를 T특례가 대학별로 분석한 곳 수 */
export const changeAnalyzed = UNIVS.filter((u) => u.change2028).length;

/** 첫 고사가 있는 달별 대학 수 (고사 없음은 따로) */
export function examMonths(): { month: number; count: number; univs: string[] }[] {
  const m = new Map<number, string[]>();
  for (const u of UNIVS) {
    if (!u.examDate) continue;
    const k = Number(u.examDate.slice(5, 7));
    m.set(k, [...(m.get(k) ?? []), u.univ]);
  }
  return [...m.entries()].sort((a, b) => a[0] - b[0]).map(([month, univs]) => ({ month, count: univs.length, univs }));
}

/** 같은 날 고사(필기·면접)가 겹치는 날 — 지원 조합을 짤 때 먼저 보는 것 */
export function crowdedDays(min = 2): { date: string; univs: string[] }[] {
  const m = new Map<string, string[]>();
  for (const u of UNIVS) for (const d of u.days) m.set(d, [...(m.get(d) ?? []), u.univ]);
  return [...m.entries()]
    .filter(([, v]) => v.length >= min)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([date, univs]) => ({ date, univs }));
}
/** 고사일이 기간으로만 나온 곳 — 겹치는 날 계산에서 빠진다 */
export const RANGED = UNIVS.filter((u) => u.examDate && u.days.length === 0).map((u) => u.univ);

/** 원서 접수가 9월인 곳 */
export const SEPTEMBER_APPLY = UNIVS.filter((u) => u.apply.startsWith("9/")).map((u) => u.univ);
/** 12월에 발표하는 곳(수능 최저 또는 9월 원서) */
export const DECEMBER_RESULT = UNIVS.filter((u) => u.result.startsWith("12/")).map((u) => u.univ);

/* ------------------------------------------------------------- 세 갈래 */

export type Track = {
  key: "3year" | "12year" | "foreign-hs";
  label: string;
  who: string;
  conditions: string[];
  medical: string;
  path: string;
  cta: string;
};

/** T특례 tracks.ts · foreign-hs-universities.ts 문구 기준 */
export const TRACKS: Track[] = [
  {
    key: "3year",
    label: "3년 특례",
    who: "부모님 해외 근무로 중·고교를 해외에서 다닌 학생",
    conditions: [
      "해외 학교에서 고교 1개 학년 이상을 포함해 중·고교 과정 3개 학년 이상 수료",
      "부 또는 모가 국외 근무·사업으로 통산 3년(1,095일) 이상",
      "학생 체류 3/4 · 부모 체류 2/3 이상 — 학년도마다, 대학마다 세는 법이 다름",
    ],
    medical: "의치한약수 인원은 대학당 1~3명 수준. 대부분의 대학에서 수시 6회 제한에 들어갑니다.",
    path: "/guide/3year",
    cta: "3년 특례 한눈에",
  },
  {
    key: "12year",
    label: "12년 특례",
    who: "초·중·고 전 과정을 해외에서 마친 학생",
    conditions: [
      "우리나라 초·중등교육에 상응하는 교육과정을 외국에서 전부 이수",
      "부모의 재직·체류 요건 없음",
      "국내 학교 재학·검정고시 이력이 있으면 자격이 흔들릴 수 있음 — 개별 확인",
    ],
    medical: `서울대처럼 12년 특례로만 뽑는 곳이 있고(${YEAR} ${only12Count}곳), 수시 6회 제한에서 빠집니다.`,
    path: "/guide/12year",
    cta: "12년 특례 한눈에",
  },
  {
    key: "foreign-hs",
    label: "해외고 졸업",
    who: "특례 자격은 없지만 해외 고교를 졸업(예정)한 학생",
    conditions: [
      "국내 수시 학생부종합 가운데 외국 고교 졸업(예정)자가 지원할 수 있는 전형으로 지원",
      "교과·학교장 추천 전형은 국내고만 — 해외고는 지원 불가",
      "활동 증빙은 졸업 전에 학교장 직인까지 받아 두어야 함",
    ],
    medical: "의약학 모집단위에는 수능 최저가 붙는 곳이 있습니다. 예) 경희대 네오르네상스는 의예·한의예·치의예·약학만 최저 적용.",
    path: "/foreign-hs",
    cta: "해외고 지원 가이드",
  },
];

/* ------------------------------------------------------------- FAQ */

export const FAQ: { q: string; a: string }[] = [
  {
    q: "재외국민 특례로 의대에 몇 명이나 뽑나요?",
    a: `${YEAR}학년도에 의치한약수를 재외국민 특례로 뽑은 대학은 ${UNIVS.length}곳이고, 그중 의예(의학)과는 ${fieldCount("의예")}곳입니다. 3년 특례 인원은 대학당 1~3명 수준이고, 12년 특례는 인원을 정하지 않고 '약간 명'으로 적는 대학이 많습니다.`,
  },
  {
    q: "3년 특례로 의대에 지원하면 수시 6회에 들어가나요?",
    a: "대부분의 대학에서 3년 특례(재외국민 2% 이내) 지원은 수시 6회 제한에 포함되고, 12년 특례는 제외됩니다. 국내 수시와 함께 쓸 계획이라면 카드 배분을 미리 정해야 합니다.",
  },
  {
    q: "특례 의대 시험은 언제 보나요?",
    a: `${YEAR}학년도 기준 원서는 대부분 7월 초에 받고, 고사가 있는 대학의 대부분이 7~8월에 시험을 봤습니다. ${SEPTEMBER_APPLY.join("·")}는 9월에 원서를 받았고, 수능 최저가 있거나 9월에 원서를 받은 대학은 12월에 발표했습니다.`,
  },
  {
    q: "특례 자격이 없는 해외고 졸업생은 의대에 지원할 수 없나요?",
    a: "국내 수시 학생부종합전형 가운데 외국 고교 졸업(예정)자가 지원할 수 있는 전형이 있습니다. 다만 의약학 모집단위에는 수능 최저가 붙는 곳이 있어(예: 경희대 네오르네상스) 수능 응시 여부를 먼저 정해야 하고, 활동 증빙은 졸업 전에 받아 두어야 합니다.",
  },
];
