/** =========================================================================
 *  의대 정시 — 두 서비스(합격예측 · 컨설팅)와 2027 정시 데이터 SSOT (2026-12-30 사용자 요청)
 *
 *  사용자: "메디도 정시 서비스를 만들어줘. 정시는 T정시에 연결하고, 의대 전문으로 한다고 하고,
 *          정시 합격 예측 · 정시 컨설팅 메뉴를 만들어줘."
 *
 *  · 합격예측(/jungsi/prediction) — 계산은 전부 자매 서비스 T정시(tjungsi.kr)가 한다. T메디는 의대 쪽 읽는 법만 설명하고 보낸다.
 *    T정시 이용권 가격은 자주 바뀌어(12월에만 네 번) 여기 적지 않는다. "T정시에서 확인"으로 보낸다.
 *  · 컨설팅(/jungsi/consulting) — 의대 전문. 가격은 아래 JUNGSI_CONSULT 한 곳만 고친다.
 *
 *  페이지(app/jungsi/*)와 메인 밴드(app/_site/jungsi-band.tsx)는 숫자를 다시 적지 않고 여기만 읽는다.
 *  ========================================================================= */

export const JUNGSI_PATH = "/jungsi";
export const JUNGSI_PREDICTION_PATH = "/jungsi/prediction";
export const JUNGSI_CONSULTING_PATH = "/jungsi/consulting";

/** 이 파일의 데이터를 확인한 날 */
export const JUNGSI_AS_OF = "2026-12-30";

/* ---------------------------------------------------------------- T정시 연결 */

export const TJUNGSI_HOST = "https://tjungsi.kr";
/** T정시 경로 → 절대 주소. 주소를 바꾸면 여기 링크가 깨진다(docs/context/scope-boundaries.md) */
export const tj = (path = "/") => `${TJUNGSI_HOST}${path}`;

/** 접수 기간 긴급 상담에서 함께 보는 화면 — 로그인 없이 열린다(2027-01-01 확인) */
export const TJUNGSI_RATE_URL = tj("/jungsi/competition-rate");

/** T정시의 의약학 계열별 정시 입결 페이지 (2026-12-30 전부 열리는 것 확인) */
export const TJUNGSI_FIELDS = [
  { label: "의예과", path: "/promo/major/medicine" },
  { label: "치의예과", path: "/promo/major/dental" },
  { label: "한의예과", path: "/promo/major/korean-medicine" },
  { label: "약학과", path: "/promo/major/pharmacy" },
  { label: "수의예과", path: "/promo/major/vet" },
];

/* ------------------------------------------------------------------ 컨설팅 */

/** 의대 정시 컨설팅 상품.
 *  ⚠️ 가격은 2026-12-30 소유자가 T정시·T수시·T특성화고·T농어촌의 수시·정시 컨설팅을 통일한 값(58·78만 원)을 그대로 쓴다.
 *     T메디만의 가격을 따로 들은 것은 아니다. 바꾸면 여기 한 곳만 고치면 T메디 전체에 반영된다.
 *     원본: jungsi 리포 `jungsi-frontend/src/lib/consultation.ts` · `docs/context/product-and-pricing.md`
 *  ⚠️ 상담하는 사람은 거북쌤 한 명이다(다른 선생님에게 맡기지 않음 — 2026-12-10 소유자). 면접 수업은 T메디 면접 선생님. */
const PHONE_HOURS = "하루 18시간";
export const JUNGSI_CONSULT = {
  counselor: "거북쌤",
  /** T정시 공개 소개 문구 그대로 — 경력을 여기서 지어내지 않는다 */
  counselorLine: "대치동에서 22년간 학원을 운영했고, T정시를 만든 사람입니다.",
  zoomSessions: 2,
  phoneHours: PHONE_HOURS,
  plans: [
    {
      key: "zoom",
      name: "줌 상담 2회",
      priceManwon: 58,
      forWhom: "후보와 조합을 정한 뒤, 원서는 가족이 직접 마무리할 수 있을 때",
      items: ["줌 1:1 상담 2회", "군마다 의약학 5~6곳 집중 분석", "카카오톡 상담 — 원서접수 시작 전까지"],
    },
    {
      key: "full",
      name: "접수 기간 긴급 상담까지",
      priceManwon: 78,
      forWhom: "마감 직전까지 경쟁률을 보며 마지막 카드를 함께 정하고 싶을 때",
      items: ["줌 상담 2회 구성 전부", `원서접수 기간 전화 ${PHONE_HOURS} 대기`, "카카오톡 상담 — 원서접수 마감까지"],
    },
  ],
} as const;

export const consultPrice = (manwon: number) => `${manwon}만 원`;
export const [JUNGSI_PLAN_ZOOM, JUNGSI_PLAN_FULL] = JUNGSI_CONSULT.plans;
export const JUNGSI_CONSULT_PRICE_LINE = `${JUNGSI_PLAN_ZOOM.name} ${consultPrice(JUNGSI_PLAN_ZOOM.priceManwon)} · ${JUNGSI_PLAN_FULL.name} ${consultPrice(JUNGSI_PLAN_FULL.priceManwon)}`;

/* -------------------------------------------------------------------- 일정 */

/** 2027학년도 정시 일정 — 대교협 2027 대입전형기본사항 */
export const JUNGSI_SCHEDULE = [
  { key: "apply", label: "원서접수", range: "1.4 – 1.7", note: "대학마다 3일 이상 · 마감 시각이 다름", start: "2027-01-04", end: "2027-01-07" },
  { key: "ga", label: "가군 전형", range: "1.11 – 1.17", note: "면접 있는 의대가 가장 많은 군", start: "2027-01-11", end: "2027-01-17" },
  { key: "na", label: "나군 전형", range: "1.18 – 1.24", note: "서울대 의대 면접 1.23(토)", start: "2027-01-18", end: "2027-01-24" },
  { key: "da", label: "다군 전형", range: "1.25 – 1.31", note: "가톨릭관동대는 영상 면접", start: "2027-01-25", end: "2027-01-31" },
  { key: "result", label: "합격 발표", range: "2.5까지", note: "등록은 2.10 – 2.12", start: "2027-02-05", end: "2027-02-12" },
  { key: "extra", label: "추가 합격", range: "2.18까지", note: "예비번호 순 · 전화 통보", start: "2027-02-12", end: "2027-02-18" },
] as const;

/** 원서접수 표기 — 문장 안에서 쓴다 */
export const APPLY_LABEL = "2027년 1월 4일(월)~7일(목)";
/** 메인 밴드를 감추는 시각 — 원서접수 마지막 날이 지나면 브라우저에서 사라진다 */
export const JUNGSI_BAND_UNTIL = "2027-01-08T00:00:00+09:00";

/* --------------------------------------------------------- 군별 모집 (39개 의대) */

export type Gun = "가" | "나" | "다";
export type GunUniv = { univ: string; seats: number };

/** 군별 의대와 모집인원 — 정원 내 최초 인원(지역인재·지역의사 포함), **수시 이월 전**.
 *  출처: 베리타스알파 2027 정시 의대 분석(메가스터디 입시뉴스 전재, 2026-12-30 확인).
 *  일반전형 모집군은 어디가 2027 모집단위 자료(T정시 `2027_정시_모집단위_최종.xlsx`)와 39곳 모두 대조했다.
 *  ⚠️ 이월을 반영한 최종 인원은 원서접수 전에 대학이 공지한다 — 화면에 늘 '이월 전'이라고 적는다. */
export const GUN_UNIVS: Record<Gun, GunUniv[]> = {
  가: [
    { univ: "연세대", seats: 47 },
    { univ: "고려대", seats: 39 },
    { univ: "가톨릭대", seats: 37 },
    { univ: "인제대", seats: 34 },
    { univ: "전남대", seats: 34 },
    { univ: "충남대", seats: 32 },
    { univ: "조선대", seats: 25 },
    { univ: "경상국립대", seats: 23 },
    { univ: "경북대", seats: 23 },
    { univ: "강원대", seats: 22 },
    { univ: "동아대", seats: 20 },
    { univ: "인하대", seats: 16 },
    { univ: "성균관대", seats: 16 },
    { univ: "가천대", seats: 14 },
    { univ: "건양대", seats: 6 },
    { univ: "울산대", seats: 6 },
  ],
  나: [
    { univ: "경희대", seats: 55 },
    { univ: "이화여대", seats: 53 },
    { univ: "전북대", seats: 45 },
    { univ: "한양대", seats: 44 },
    { univ: "중앙대", seats: 42 },
    { univ: "부산대", seats: 40 },
    { univ: "서울대", seats: 39 },
    { univ: "충북대", seats: 36 },
    { univ: "영남대", seats: 26 },
    { univ: "한림대", seats: 25 },
    { univ: "제주대", seats: 25 },
    { univ: "연세대(미래)", seats: 21 },
    { univ: "아주대", seats: 10 },
    { univ: "원광대", seats: 8 },
    { univ: "을지대", seats: 7 },
  ],
  다: [
    { univ: "건국대(글로컬)", seats: 26 },
    { univ: "가톨릭관동대", seats: 19 },
    { univ: "고신대", seats: 18 },
    { univ: "단국대(천안)", seats: 16 },
    { univ: "계명대", seats: 12 },
    { univ: "순천향대", seats: 10 },
    { univ: "대구가톨릭대", seats: 10 },
    { univ: "동국대(WISE)", seats: 3 },
  ],
};

export const GUNS: Gun[] = ["가", "나", "다"];
export const gunCount = (g: Gun) => GUN_UNIVS[g].length;
export const gunSeats = (g: Gun) => GUN_UNIVS[g].reduce((s, u) => s + u.seats, 0);
export const UIDAE_COUNT = GUNS.reduce((s, g) => s + gunCount(g), 0);
export const UIDAE_JUNGSI_SEATS = GUNS.reduce((s, g) => s + gunSeats(g), 0);

/** 2027 의대 전체 모집(정원 내) — 진학사 분석, 2026-11-11 보도 */
export const UIDAE_TOTAL_SEATS = 3508;
export const UIDAE_JUNGSI_SHARE = `${((UIDAE_JUNGSI_SEATS / UIDAE_TOTAL_SEATS) * 100).toFixed(1)}%`;
/** 정시 984명의 전형 구성 — 같은 분석 */
export const JUNGSI_TRACKS = { 일반: 726, 지역인재: 228, 지역의사: 30 } as const;
/** 작년(2026) 수시 이월 — 최초 991명 → 최종 1,039명 */
export const IWOL_2026 = { first: 991, added: 48, final: 1039 } as const;

/* ------------------------------------------------------- 수능 말고 보는 것 */

export type ExtraRow = {
  univ: string;
  gun: Gun;
  /** 학생부 반영 — 없으면 undefined */
  record?: string;
  /** 면접 — score: 점수에 들어감 / pass: 결격 여부만 */
  interview?: { kind: "score" | "pass"; note: string };
};

/** 정시에서 수능 외 요소(학생부·면접)를 보는 의대 — 일반전형 기준.
 *  학생부 6곳·면접 11곳: 베리타스알파 분석(위와 같은 기사). 면접 형식: T정시 `/promo/interview-medical`
 *  (어디가 2027 전형 주요사항 · 서울대·경북대 정시 모집요강 대조). */
export const EXTRA_ROWS: ExtraRow[] = [
  { univ: "연세대", gun: "가", record: "학생부 5%", interview: { kind: "score", note: "2단계 5% · 제시문 + 인·적성" } },
  { univ: "고려대", gun: "가", record: "교과우수전형 20%", interview: { kind: "pass", note: "적성·인성 면접" } },
  { univ: "가톨릭대", gun: "가", interview: { kind: "score", note: "5% · 인·적성 면접" } },
  { univ: "성균관대", gun: "가", interview: { kind: "pass", note: "인·적성 면접" } },
  { univ: "울산대", gun: "가", interview: { kind: "pass", note: "면접실 2곳 · 각 10분 내외" } },
  { univ: "인제대", gun: "가", interview: { kind: "pass", note: "면접실 3곳 · 각 10분" } },
  { univ: "경북대", gun: "가", interview: { kind: "pass", note: "여러 면접실 · 상황·제시문" } },
  { univ: "서울대", gun: "나", record: "교과평가 20%(일반)", interview: { kind: "pass", note: "면접실 1곳 · 20분 내외" } },
  { univ: "한양대", gun: "나", record: "학생부 종합평가 10%" },
  { univ: "중앙대", gun: "나", record: "출결 10%" },
  { univ: "부산대", gun: "나", record: "학업충실도 20%" },
  { univ: "아주대", gun: "나", interview: { kind: "score", note: "5% · 면접" } },
  { univ: "한림대", gun: "나", interview: { kind: "score", note: "2단계 10% · 인성 + 모의상황" } },
  { univ: "가톨릭관동대", gun: "다", interview: { kind: "pass", note: "5분 이내 영상 제출" } },
];
export const recordCount = EXTRA_ROWS.filter((r) => r.record).length;
export const interviewCount = EXTRA_ROWS.filter((r) => r.interview).length;
export const interviewScoreCount = EXTRA_ROWS.filter((r) => r.interview?.kind === "score").length;
export const interviewPassCount = EXTRA_ROWS.filter((r) => r.interview?.kind === "pass").length;
export const interviewCountOf = (g: Gun) => EXTRA_ROWS.filter((r) => r.gun === g && r.interview).length;

/* ------------------------------------------------------- 실질 경쟁률 (다군) */

/** 2026학년도 다군 의대 일반전형 — 모집·지원은 원서접수 최종 경쟁률(T정시 `competition-2026.json`),
 *  충원은 어디가 2026 수능위주 전형결과(T정시 `public/data/univ`). 두 자료를 이어 계산했다.
 *  단국대(천안)는 두 자료의 전형 구분이 서로 맞지 않아 뺐다 — 맞추기 전에는 넣지 말 것. */
export const DAGUN_2026 = [
  { univ: "고신대", seats: 12, applied: 339, extra: 106 },
  { univ: "건국대(글로컬)", seats: 9, applied: 217, extra: 79 },
  { univ: "순천향대", seats: 30, applied: 717, extra: 236 },
  { univ: "대구가톨릭대", seats: 10, applied: 194, extra: 44 },
  { univ: "가톨릭관동대", seats: 16, applied: 293, extra: 83 },
  { univ: "동국대(WISE)", seats: 9, applied: 159, extra: 20 },
  { univ: "계명대", seats: 15, applied: 223, extra: 81 },
].map((r) => ({
  ...r,
  /** 보이는 경쟁률 = 지원 ÷ 모집 */
  shown: r.applied / r.seats,
  /** 실질 경쟁률 = 지원 ÷ (모집 + 충원) */
  real: r.applied / (r.seats + r.extra),
}));

/* ------------------------------------------------------------- 예측의 한계 */

/** T정시 정확도 공개 페이지(`/promo/prediction-accuracy`)의 '상위 5% 안' 구간 값 — 원본이 바뀌면 따라 고친다.
 *  작년 70%컷 누백 → 다음 해 70%컷 누백. 의대는 전부 이 구간에 있다. */
export const TOP_BAND_BACKTEST = { years: "2023~2026학년도", n: 780, medianPp: 0.5, within20: 45.4 } as const;
