/** =========================================================================
 *  2028학년도 의대 수시 전형 — 대학별 데이터 SSOT (2027-01-01 작성)
 *
 *  쓰는 곳: /susi/2028(전체), /univ/[slug] 의 '현 고2가 치르는 2028 수시' 블록.
 *  2027학년도 전형(lib/ipkyul/uiye.ts)과 섞지 않는다 — 학년도가 다르면 전형 이름이 같아도 다른 전형이다.
 *
 *  ⚠️ 원칙 (docs/context/data-rules.md §7)
 *   · 각 대학 「2028학년도 대학입학전형시행계획」(2026년 4월 발표) PDF 원문에서 읽은 값만 싣는다.
 *   · 원문에 없거나 확인하지 못한 값은 null. 2027 값이나 보도로 메우지 않는다.
 *   · '없음'(최저를 적용하지 않는다고 원문에 적힘)과 null(확인 못 함)은 다르다.
 *   · pages 는 **PDF 파일의 쪽 번호**다(표지가 1쪽). 종이에 인쇄된 쪽 번호와 다를 수 있다.
 *   · 지역의사전형은 진료권 · 광역권마다 따로 뽑지만 방법 · 최저가 같으면 한 전형으로 묶고 areas 에 나눠 적는다.
 *   · 재외국민 · 외국인 · 북한이탈주민 전형은 싣지 않는다. 정원 외 농어촌 · 저소득 전형은 outside: true 로 싣고 합계에서 뺀다.
 *   · 모집요강(2027년 상반기)이 나오면 전부 다시 확인하고 AS_OF 를 올린다.
 *  ========================================================================= */

export const YEAR_2028 = "2028학년도";
/** 원문을 읽은 날 — 각주 · JSON-LD dateModified 에 나간다. */
export const SUSI_2028_AS_OF = "2027-01-01";
export const SUSI_2028_PLAN = "2028학년도 대학입학전형시행계획(2026년 4월 발표)";

export type Kind2028 = "교과" | "종합" | "논술";
/** 누가 지원하나 — 추천은 학교장 · 사제 추천, 배려는 기회균형 · 저소득 · 농어촌 · 다문화 · 서해5도 */
export type Group2028 = "일반" | "추천" | "지역인재" | "지역의사" | "배려";

export type Min2028 = {
  label: string;
  /** '몇 개 영역 합 몇'으로 떨어지는 기준만. 개별 조건(1등급 2개 등)은 비운다. */
  areas?: 2 | 3 | 4;
  sum?: number;
};

export type Area2028 = { name: AreaName2028; seats: number | null };

export type Track2028 = {
  name: string;
  kind: Kind2028;
  group: Group2028;
  /** 모집 인원. null = 시행계획에 의예과 인원이 따로 없다. */
  seats: number | null;
  /** 정원 외 */
  outside?: boolean;
  /** 1단계 — 무엇으로 몇 배수. null = 단계 없이 한 번에 뽑는다. */
  stage1: string | null;
  /** 최종 반영 */
  mix: string;
  /** 면접 반영 비율(%). 면접이 없으면 0 */
  interviewPct: number;
  /** 수능최저. "없음" = 적용하지 않는다고 원문에 적힘, null = 확인 못 함 */
  min: Min2028 | "없음" | null;
  /** 지원 자격 핵심 */
  who: string;
  pages: number[];
  areas?: Area2028[];
};

export type Univ2028 = {
  slug: string;
  univ: string;
  /** 모집단위 이름 — 대학마다 의예과 / 의학과 / 의학부 */
  unit: string;
  source: string;
  /** 정원 내 정시 인원(수시 이월 전). null = 확인 못 함 */
  jungsi: number | null;
  tracks: Track2028[];
  note?: string;
};

/* --------------------------------------------------- 지역의사 진료권 */

/** 「지역의사의 양성 및 지원 등에 관한 법률 시행령」 별표2 의 진료권 — 시행계획에 적힌 시 · 군 그대로 */
export const AREAS_2028 = [
  { block: "경기 · 인천", name: "의정부권", places: "의정부 · 동두천 · 양주 · 연천" },
  { block: "경기 · 인천", name: "남양주권", places: "구리 · 남양주 · 가평 · 양평" },
  { block: "경기 · 인천", name: "이천권", places: "이천 · 여주" },
  { block: "경기 · 인천", name: "포천권", places: "포천" },
  { block: "경기 · 인천", name: "인천서북권", places: "인천 서구 · 강화" },
  { block: "경기 · 인천", name: "인천중부권", places: "인천 중구 · 동구 · 미추홀구 · 옹진" },
  { block: "강원", name: "춘천권", places: "춘천 · 홍천 · 철원 · 양구 · 화천" },
  { block: "강원", name: "원주권", places: "원주 · 횡성" },
  { block: "강원", name: "영월권", places: "영월 · 평창 · 정선" },
  { block: "강원", name: "강릉권", places: "강릉" },
  { block: "강원", name: "동해권", places: "동해 · 태백 · 삼척" },
  { block: "강원", name: "속초권", places: "속초 · 인제 · 고성 · 양양" },
  { block: "강원", name: "강원 광역", places: "강원 전체" },
  { block: "충북", name: "청주권", places: "청주 · 보은 · 옥천 · 영동 · 증평 · 진천" },
  { block: "충북", name: "충주권", places: "충주 · 괴산 · 음성" },
  { block: "충북", name: "제천권", places: "제천 · 단양" },
  { block: "충북", name: "충북 광역", places: "충북 · 충남 · 대전 · 세종 (복무는 충북)" },
  { block: "충남", name: "천안권", places: "천안 · 아산" },
  { block: "충남", name: "공주권", places: "공주 · 계룡" },
  { block: "충남", name: "서산권", places: "서산 · 당진 · 태안" },
  { block: "충남", name: "논산권", places: "논산 · 금산 · 부여 · 서천" },
  { block: "충남", name: "홍성권", places: "보령 · 청양 · 홍성 · 예산" },
  { block: "충남", name: "충남 광역", places: "충남 · 충북 · 대전 · 세종 (복무는 충남)" },
  { block: "전북", name: "전주권", places: "전주 · 김제 · 완주 · 진안 · 무주" },
  { block: "전북", name: "군산권", places: "군산" },
  { block: "전북", name: "익산권", places: "익산" },
  { block: "전북", name: "정읍권", places: "정읍 · 고창 · 부안" },
  { block: "전북", name: "남원권", places: "남원 · 장수 · 임실 · 순창" },
  { block: "전북", name: "전북 광역", places: "전북 · 광주 · 전남 (복무는 전북)" },
  { block: "전남", name: "목포권", places: "시 · 군은 시행계획에 없음" },
  { block: "전남", name: "여수권", places: "시 · 군은 시행계획에 없음" },
  { block: "전남", name: "순천권", places: "시 · 군은 시행계획에 없음" },
  { block: "전남", name: "나주권", places: "시 · 군은 시행계획에 없음" },
  { block: "전남", name: "해남권", places: "시 · 군은 시행계획에 없음" },
  { block: "전남", name: "영광권", places: "시 · 군은 시행계획에 없음" },
  { block: "대구 · 경북", name: "포항권", places: "포항 · 영덕 · 울진 · 울릉" },
  { block: "대구 · 경북", name: "경주권", places: "경주 · 영천 · 경산 · 청도" },
  { block: "대구 · 경북", name: "안동권", places: "안동 · 의성 · 청송 · 영양" },
  { block: "대구 · 경북", name: "구미권", places: "김천 · 구미 · 고령 · 성주 · 칠곡" },
  { block: "대구 · 경북", name: "영주권", places: "영주 · 예천 · 봉화" },
  { block: "대구 · 경북", name: "상주권", places: "상주 · 문경" },
  { block: "대구 · 경북", name: "경북 광역", places: "대구 · 경북 (복무는 경북)" },
  { block: "부산 · 울산 · 경남", name: "창원권", places: "창원 · 의령 · 함안 · 창녕" },
  { block: "부산 · 울산 · 경남", name: "진주권", places: "진주 · 사천 · 남해 · 하동 · 산청" },
  { block: "부산 · 울산 · 경남", name: "통영권", places: "통영 · 거제 · 고성" },
  { block: "부산 · 울산 · 경남", name: "김해권", places: "김해 · 밀양 · 양산" },
  { block: "부산 · 울산 · 경남", name: "거창권", places: "함양 · 거창 · 합천" },
  { block: "부산 · 울산 · 경남", name: "경남 광역", places: "부산 · 울산 · 경남 (복무는 경남)" },
  { block: "제주", name: "제주시", places: "제주시" },
  { block: "제주", name: "서귀포시", places: "서귀포시" },
  { block: "제주", name: "제주 광역", places: "제주 전체" },
] as const;

export type AreaName2028 = (typeof AREAS_2028)[number]["name"];

/* ------------------------------------------------------------- 도우미 */

const BASE = "https://cdn013.negagea.net/dgsmidc/omr/seoul/web/univ_info2026";
/** 시행계획 PDF 모음(negagea)의 주소 규칙 — 대학 입학처가 올린 파일의 사본이다. */
const pdf = (name: string) => encodeURI(`${BASE}/${name}/${name}_2028학년도_대학입학전형계획.pdf`);

const sum = (areas: 2 | 3 | 4, total: number, tail = ""): Min2028 => ({
  label: `${areas}개 영역 합 ${total}${tail}`,
  areas,
  sum: total,
});
const mathSum = (total: number, tail = ""): Min2028 => ({
  label: `수학 포함 3개 영역 합 ${total}${tail}`,
  areas: 3,
  sum: total,
});

const ANY = "고교 졸업(예정)자";
const HOME = {
  gangwon: "비수도권 중학교 + 강원 고교 (재학 중 거주)",
  chungcheong: "비수도권 중학교 + 충청권 고교 (재학 중 거주)",
  honam: "비수도권 중학교 + 호남권 고교 (재학 중 거주)",
  jeonbuk: "비수도권 중학교 + 전북 고교 (재학 중 거주)",
  daegyeong: "비수도권 중학교 + 대구 · 경북 고교 (재학 중 거주)",
  buulgyeong: "비수도권 중학교 + 부산 · 울산 · 경남 고교 (재학 중 거주)",
  jeju: "비수도권 중학교 + 제주 고교 (재학 중 거주)",
} as const;
const POOR = "기초생활수급자 · 차상위 · 한부모가족";
const RURAL = "농어촌 중 · 고 6년 또는 초 · 중 · 고 12년";

/* ------------------------------------------------------------- 대학별 */

export const SUSI_2028: Univ2028[] = [
  /* ---------------------------------------------------------- 서울 */
  {
    slug: "snu",
    univ: "서울대",
    unit: "의학과",
    source: pdf("서울대학교"),
    jungsi: 30,
    tracks: [
      { name: "지역균형전형", kind: "종합", group: "추천", seats: 43, stage1: "서류 3배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: "학교장 추천(고교별 3명 이내). 자사고 · 외고 · 국제고 · 과학고 · 영재학교 지원 불가", pages: [5, 8] },
      { name: "일반전형", kind: "종합", group: "일반", seats: 55, stage1: "서류 2배수", mix: "1단계 50 + 면접 50", interviewPct: 50, min: "없음", who: ANY, pages: [5, 9, 12] },
      { name: "기회균형특별전형(사회통합)", kind: "종합", group: "배려", seats: 7, stage1: "서류 2배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: "농어촌 · 저소득 · 국가보훈 · 서해5도 · 자립지원 대상자", pages: [5, 14, 15, 16] },
    ],
  },
  {
    slug: "yonsei",
    univ: "연세대",
    unit: "의예과",
    source: pdf("연세대학교"),
    jungsi: 34,
    tracks: [
      { name: "추천형", kind: "교과", group: "추천", seats: 18, stage1: "교과 5배수", mix: "교과 80 + 서류 20", interviewPct: 0, min: { label: "국어 · 수학 · 탐구 중 1등급 2개(수학 포함) · 영어 3 · 한국사 4" }, who: "학교장 추천(고교별 10명 이내), 2028년 2월 졸업예정자", pages: [11, 15, 16] },
      { name: "종합인재형", kind: "종합", group: "일반", seats: 33, stage1: "서류 4배수", mix: "1단계 70 + 제시문 면접 30", interviewPct: 30, min: { label: "국어 · 수학 · 탐구 중 1등급 2개(수학 포함) · 영어 3 · 한국사 4" }, who: ANY, pages: [11, 17] },
      { name: "탐구인재형(일반)", kind: "종합", group: "일반", seats: 22, stage1: "서류 4배수", mix: "1단계 60 + 제시문 면접 40", interviewPct: 40, min: "없음", who: ANY, pages: [11, 18] },
      { name: "기회균형", kind: "종합", group: "배려", seats: 3, stage1: "서류 3배수", mix: "1단계 60 + 제시문 면접 40", interviewPct: 40, min: "없음", who: "국가보훈 · 기초생활 · 차상위 · 한부모 · 농어촌", pages: [11, 19] },
    ],
  },
  {
    slug: "korea",
    univ: "고려대",
    unit: "의학과",
    source: pdf("고려대학교"),
    jungsi: 39,
    note: "2028학년도부터 의예과 2년 + 의학과 4년이 의학과 6년으로 합쳐집니다.",
    tracks: [
      { name: "학교추천전형", kind: "교과", group: "추천", seats: 20, stage1: null, mix: "교과 80 + 서류 20", interviewPct: 0, min: sum(4, 5, " · 한국사 4"), who: "학교장 추천(고교별 12명 이내), 졸업예정자", pages: [5, 11, 12] },
      { name: "학업우수전형", kind: "종합", group: "일반", seats: 25, stage1: "서류 5배수", mix: "1단계 80 + 면접 20", interviewPct: 20, min: sum(4, 5, " · 한국사 4"), who: "정규 고교 졸업(예정)자. 의학과는 적성 · 인성면접 추가", pages: [5, 13] },
      { name: "계열적합전형", kind: "종합", group: "일반", seats: 16, stage1: null, mix: "서류 100", interviewPct: 0, min: "없음", who: "정규 고교 졸업(예정)자", pages: [5, 14] },
      { name: "고른기회전형", kind: "종합", group: "배려", seats: 5, stage1: "서류 3배수", mix: "1단계 80 + 제시문 면접 20", interviewPct: 20, min: "없음", who: "국가보훈 · 농어촌 · 사회배려 · 자립지원 대상자", pages: [5, 15, 16] },
      { name: "다문화전형", kind: "종합", group: "배려", seats: 1, stage1: "서류 3배수", mix: "1단계 80 + 제시문 면접 20", interviewPct: 20, min: "없음", who: "다문화가족의 자녀", pages: [5, 17] },
    ],
  },
  {
    slug: "catholic",
    univ: "가톨릭대",
    unit: "의예과",
    source: pdf("가톨릭대학교"),
    jungsi: 35,
    tracks: [
      { name: "학교장추천전형", kind: "종합", group: "추천", seats: 35, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(3, 4, "(탐구는 통합과학) · 한국사 4"), who: "학교장 추천(의예과는 고교별 2명)", pages: [7, 16, 25] },
      { name: "논술전형", kind: "논술", group: "일반", seats: 21, stage1: null, mix: "논술 100", interviewPct: 0, min: sum(3, 4, "(탐구는 통합과학) · 한국사 4"), who: ANY, pages: [7, 21, 25] },
      { name: "가톨릭지도자추천전형", kind: "종합", group: "추천", seats: 2, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: "사제 · 수도회 장상 · 가톨릭계 고교장 추천 (신앙과 무관)", pages: [7, 14, 15] },
    ],
  },
  {
    slug: "cau",
    univ: "중앙대",
    unit: "의학부",
    source: pdf("중앙대학교"),
    jungsi: 37,
    tracks: [
      { name: "탐구하는 학종(Core)", kind: "종합", group: "일반", seats: 16, stage1: "서류 5배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: "없음", who: `${ANY} (검정고시 불가)`, pages: [12, 16] },
      { name: "모두의 학종(All)", kind: "종합", group: "일반", seats: 12, stage1: "서류 5배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: "없음", who: ANY, pages: [12, 17] },
      { name: "최저 있는 학종(Up)", kind: "종합", group: "일반", seats: 4, stage1: "서류 5배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: sum(4, 5, "(탐구 평균) · 한국사 4"), who: ANY, pages: [12, 18] },
      { name: "모두의 논술", kind: "논술", group: "일반", seats: 13, stage1: null, mix: "논술 80 + 교과 10 + 출결 10", interviewPct: 0, min: sum(4, 5, "(탐구 평균) · 한국사 4"), who: ANY, pages: [12, 22] },
      { name: "재학생 논술", kind: "논술", group: "일반", seats: 4, stage1: null, mix: "논술 80 + 교과 10 + 출결 10", interviewPct: 0, min: "없음", who: "2028년 졸업예정자만", pages: [12, 23] },
    ],
  },
  {
    slug: "hanyang",
    univ: "한양대",
    unit: "의예과",
    source: pdf("한양대학교"),
    jungsi: 44,
    tracks: [
      { name: "학업형", kind: "종합", group: "일반", seats: 40, stage1: null, mix: "서류 100", interviewPct: 0, min: sum(3, 4, "(탐구 2과목 평균)"), who: "정규 고교 졸업(예정)자", pages: [5, 14] },
      { name: "면접형", kind: "종합", group: "일반", seats: 16, stage1: "서류 3~5배수", mix: "1단계 70 + 제시문 면접 30", interviewPct: 30, min: "없음", who: "정규 고교 졸업(예정)자", pages: [5, 15] },
      { name: "논술", kind: "논술", group: "일반", seats: 10, stage1: null, mix: "논술 90 + 출결 10", interviewPct: 0, min: sum(3, 4, "(탐구 2과목 평균)"), who: "정규 고교 졸업(예정)자", pages: [5, 21] },
    ],
  },
  {
    slug: "khu",
    univ: "경희대",
    unit: "의예과",
    source: pdf("경희대학교"),
    jungsi: 55,
    tracks: [
      { name: "논술우수자전형", kind: "논술", group: "일반", seats: 19, stage1: null, mix: "논술 100", interviewPct: 0, min: sum(3, 4, "(탐구 상위 1) · 한국사 5"), who: ANY, pages: [15, 36] },
      { name: "네오르네상스(면접형)", kind: "종합", group: "일반", seats: 13, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: ANY, pages: [15, 26, 27] },
      { name: "네오르네상스(서류형)", kind: "종합", group: "일반", seats: 12, stage1: null, mix: "서류 100", interviewPct: 0, min: sum(3, 4, "(탐구 상위 1) · 한국사 5"), who: ANY, pages: [15, 28, 29] },
      { name: "지역균형전형", kind: "교과", group: "추천", seats: 11, stage1: null, mix: "교과 · 출결 · 봉사 70 + 교과종합평가 30", interviewPct: 0, min: sum(3, 4, "(탐구 상위 1) · 한국사 5"), who: "학교장 추천(인원 제한 없음), 졸업예정자", pages: [15, 22, 23] },
    ],
  },
  {
    slug: "ewha",
    univ: "이화여대",
    unit: "의예과",
    source: pdf("이화여자대학교"),
    jungsi: 53,
    tracks: [
      { name: "미래인재전형(서류형)", kind: "종합", group: "일반", seats: 9, stage1: null, mix: "서류 100", interviewPct: 0, min: sum(4, 5, "(탐구 상위 1)"), who: ANY, pages: [6, 11] },
      { name: "미래인재전형(면접형)", kind: "종합", group: "일반", seats: 9, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: ANY, pages: [6, 11] },
      { name: "논술전형", kind: "논술", group: "일반", seats: 5, stage1: null, mix: "논술 100", interviewPct: 0, min: sum(4, 5, "(탐구 상위 1)"), who: ANY, pages: [6, 12] },
    ],
  },

  /* ------------------------------------------------------ 경기 · 인천 */
  {
    slug: "skku",
    univ: "성균관대",
    unit: "의예과",
    source: pdf("성균관대학교"),
    jungsi: 15,
    tracks: [
      { name: "성균인재", kind: "종합", group: "일반", seats: 20, stage1: "서류 6배수", mix: "1단계 70 + 인 · 적성 면접 30", interviewPct: 30, min: "없음", who: ANY, pages: [6, 19] },
      { name: "논술위주(수리형)", kind: "논술", group: "일반", seats: 5, stage1: null, mix: "논술 100", interviewPct: 0, min: sum(4, 5, "(탐구 2과목 평균)"), who: ANY, pages: [6, 16, 25] },
      {
        name: "성균인재(지역인재)", kind: "종합", group: "지역의사", seats: 4, stage1: "서류 6배수", mix: "1단계 70 + 인 · 적성 면접 30", interviewPct: 30, min: "없음",
        who: "같은 권역 안 중학교와 고교 졸업(예정), 재학 중 거주",
        pages: [6, 20],
        areas: [{ name: "의정부권", seats: 1 }, { name: "남양주권", seats: 1 }, { name: "이천권", seats: 1 }, { name: "포천권", seats: 1 }],
      },
    ],
  },
  {
    slug: "gachon",
    univ: "가천대",
    unit: "의예과",
    source: pdf("가천대학교"),
    jungsi: 14,
    tracks: [
      { name: "가천의약학", kind: "종합", group: "일반", seats: 16, stage1: "서류 4배수", mix: "1단계 50 + 면접 50", interviewPct: 50, min: { label: "3개 영역 각 1등급(탐구는 과학)", areas: 3, sum: 3 }, who: "국내 고교 졸업(예정)자", pages: [5, 15] },
      {
        name: "지역의사선발", kind: "교과", group: "지역의사", seats: 9, stage1: null, mix: "교과 100", interviewPct: 0, min: { label: "3개 영역 각 1등급", areas: 3, sum: 3 },
        who: "경기 · 인천 해당 권역 중학교와 고교 졸업(예정), 재학 중 거주",
        pages: [5, 11],
        areas: [
          { name: "의정부권", seats: null }, { name: "남양주권", seats: null }, { name: "이천권", seats: null },
          { name: "포천권", seats: null }, { name: "인천서북권", seats: null }, { name: "인천중부권", seats: null },
        ],
      },
      { name: "논술", kind: "논술", group: "일반", seats: 6, stage1: null, mix: "논술 100", interviewPct: 0, min: { label: "3개 영역 각 1등급(탐구는 과학)", areas: 3, sum: 3 }, who: ANY, pages: [5, 8] },
      { name: "학생부우수자", kind: "교과", group: "일반", seats: 4, stage1: null, mix: "교과 100", interviewPct: 0, min: { label: "3개 영역 각 1등급(탐구는 과학)", areas: 3, sum: 3 }, who: "국내 고교 졸업(예정)자", pages: [5, 9] },
    ],
  },
  {
    slug: "ajou",
    univ: "아주대",
    unit: "의학과",
    source: pdf("아주대학교"),
    jungsi: 10,
    tracks: [
      { name: "ACE전형(면접형)", kind: "종합", group: "일반", seats: 20, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(4, 6, "(탐구 평균)"), who: ANY, pages: [3, 4, 7, 11] },
      { name: "논술우수자전형", kind: "논술", group: "일반", seats: 10, stage1: null, mix: "논술 90 + 교과 10", interviewPct: 0, min: sum(4, 6, "(탐구 평균)"), who: ANY, pages: [3, 4, 7] },
      {
        name: "지역의사선발전형", kind: "종합", group: "지역의사", seats: 7, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(4, 6, "(탐구 평균)"),
        who: "같은 진료권 안 중학교와 고교 졸업(예정), 재학 중 거주",
        pages: [3, 4, 7, 13],
        areas: [
          { name: "의정부권", seats: null }, { name: "남양주권", seats: null }, { name: "이천권", seats: null },
          { name: "포천권", seats: null }, { name: "인천서북권", seats: null }, { name: "인천중부권", seats: null },
        ],
      },
    ],
  },
  {
    slug: "inha",
    univ: "인하대",
    unit: "의예과",
    source: pdf("인하대학교"),
    jungsi: 16,
    tracks: [
      { name: "인하미래인재(면접형)", kind: "종합", group: "일반", seats: 25, stage1: "서류 3.5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(3, 4, "(탐구 2과목 평균)"), who: ANY, pages: [7, 11] },
      { name: "논술우수자", kind: "논술", group: "일반", seats: 8, stage1: null, mix: "논술 90 + 교과 10", interviewPct: 0, min: sum(3, 3, "(탐구 2과목 평균)"), who: ANY, pages: [7, 18] },
      {
        name: "지역의사선발", kind: "종합", group: "지역의사", seats: 7, stage1: "서류 3.5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(3, 5, "(탐구는 통합과학)"),
        who: "같은 진료권 안 중학교와 고교 졸업(예정), 재학 중 거주",
        pages: [7, 13],
        areas: [
          { name: "의정부권", seats: 1 }, { name: "남양주권", seats: 2 }, { name: "이천권", seats: 1 },
          { name: "포천권", seats: 1 }, { name: "인천서북권", seats: 1 }, { name: "인천중부권", seats: 1 },
        ],
      },
      { name: "농어촌학생", kind: "종합", group: "배려", seats: 2, outside: true, stage1: null, mix: "서류 100", interviewPct: 0, min: sum(3, 5, "(탐구는 통합과학)"), who: RURAL, pages: [7, 15] },
      { name: "서해5도지역출신자", kind: "종합", group: "배려", seats: 1, outside: true, stage1: null, mix: "서류 100", interviewPct: 0, min: sum(2, 5, "(탐구 2과목 평균)"), who: "서해5도 고교 졸업(예정) · 학교장 추천", pages: [7, 16] },
    ],
  },

  /* ---------------------------------------------------------- 강원 */
  {
    slug: "kangwon",
    univ: "강원대",
    unit: "의예과",
    source: pdf("강원대학교"),
    jungsi: null,
    note: "모집단위별 인원표가 '붙임'으로 빠져 있어, 본문에 의예과가 적힌 전형만 실었습니다. 미래인재면접전형으로 의예과를 뽑는지와 그 인원은 확인하지 못했습니다.",
    tracks: [
      {
        name: "지역의사선발-정성평가전형", kind: "교과", group: "지역의사", seats: 49, stage1: "교과 4배수", mix: "교과 80 + 정성평가 20", interviewPct: 0, min: mathSum(6, "(탐구는 과학)"),
        who: "강원 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [19, 35],
        areas: [
          { name: "강원 광역", seats: 15 }, { name: "춘천권", seats: 10 }, { name: "원주권", seats: 9 }, { name: "영월권", seats: 2 },
          { name: "강릉권", seats: 5 }, { name: "동해권", seats: 4 }, { name: "속초권", seats: 4 },
        ],
      },
      { name: "저소득-강원인재전형", kind: "교과", group: "배려", seats: null, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(8, "(탐구는 과학)"), who: `${HOME.gangwon} — ${POOR}`, pages: [16, 35] },
    ],
  },
  {
    slug: "yonsei-mirae",
    univ: "연세대 미래",
    unit: "의예과",
    source: pdf("연세대학교(미래)"),
    jungsi: 19,
    tracks: [
      { name: "강원인재(일반)전형", kind: "종합", group: "지역인재", seats: 25, stage1: null, mix: "서류 80 + 면접 20", interviewPct: 20, min: { label: "국어 · 수학 · 통합과학 중 2개 합 3 · 영어 2 · 한국사 4" }, who: HOME.gangwon, pages: [7, 17] },
      { name: "학교생활우수자(면접형)전형", kind: "종합", group: "일반", seats: 20, stage1: "서류 6배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: { label: "국어 · 수학 · 통합과학 중 1등급 2개 · 영어 2 · 한국사 4" }, who: "국내 정규 고교, 2024년 2월 이후 졸업(예정)자", pages: [7, 16] },
      {
        name: "강원인재(지역의사)전형", kind: "종합", group: "지역의사", seats: 14, stage1: null, mix: "서류 80 + 면접 20", interviewPct: 20, min: { label: "국어 · 수학 · 통합과학 중 2개 합 3 · 영어 2 · 한국사 4" },
        who: "강원 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [7, 18],
        areas: [
          { name: "강원 광역", seats: 4 }, { name: "춘천권", seats: 3 }, { name: "원주권", seats: 3 }, { name: "영월권", seats: 1 },
          { name: "강릉권", seats: 1 }, { name: "동해권", seats: 1 }, { name: "속초권", seats: 1 },
        ],
      },
      { name: "교과우수자(추천형)전형", kind: "교과", group: "추천", seats: 10, stage1: null, mix: "교과 80 + 출결 10 + 면접 10", interviewPct: 10, min: { label: "국어 · 수학 · 통합과학 중 1등급 2개 · 영어 2 · 한국사 4" }, who: "학교장 추천(인원 제한 없음), 졸업예정자. 미적분Ⅱ · 과학 4과목 이수", pages: [7, 10] },
      { name: "교과우수자(일반형)전형", kind: "교과", group: "일반", seats: 10, stage1: null, mix: "교과 80 + 출결 10 + 면접 10", interviewPct: 10, min: { label: "국어 · 수학 · 통합과학 중 1등급 2개 · 영어 2 · 한국사 4" }, who: "2024년 2월 이후 졸업(예정)자. 미적분Ⅱ · 과학 4과목 이수", pages: [7, 11, 12, 15] },
      { name: "사회통합전형", kind: "종합", group: "배려", seats: 4, stage1: null, mix: "서류 80 + 면접 20", interviewPct: 20, min: { label: "국어 · 수학 · 통합과학 중 1등급 2개 · 영어 2 · 한국사 4" }, who: "민주화운동 · 직업군인 · 소방 · 장애인 부모 · 조손 · 다문화 · 다자녀 등", pages: [7, 20] },
      { name: "강원인재(한마음)전형", kind: "종합", group: "배려", seats: 3, stage1: null, mix: "서류 80 + 면접 20", interviewPct: 20, min: { label: "국어 · 수학 · 통합과학 중 2개 합 4 · 영어 2 · 한국사 4" }, who: `${HOME.gangwon} — ${POOR}`, pages: [7, 19] },
      { name: "기회균형전형", kind: "교과", group: "배려", seats: 2, stage1: null, mix: "교과 80 + 출결 10 + 면접 10", interviewPct: 10, min: { label: "국어 · 수학 · 통합과학 중 1등급 2개 · 영어 2 · 한국사 4" }, who: `국가보훈 · ${POOR} · 농어촌`, pages: [7, 13, 14, 15] },
      { name: "농어촌학생전형", kind: "종합", group: "배려", seats: 3, outside: true, stage1: null, mix: "서류 80 + 면접 20", interviewPct: 20, min: { label: "국어 · 수학 · 통합과학 중 1등급 2개 · 영어 2 · 한국사 4" }, who: RURAL, pages: [7, 25] },
      { name: "기초생활연세한마음전형", kind: "종합", group: "배려", seats: 2, outside: true, stage1: null, mix: "서류 80 + 면접 20", interviewPct: 20, min: { label: "국어 · 수학 · 통합과학 중 1등급 2개 · 영어 2 · 한국사 4" }, who: "기초생활수급자(차상위 제외)", pages: [7, 24] },
    ],
  },
  {
    slug: "hallym",
    univ: "한림대",
    unit: "의학과",
    source: pdf("한림대학교"),
    jungsi: 25,
    tracks: [
      { name: "학교생활우수자전형", kind: "종합", group: "일반", seats: 28, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(3, 4, "(탐구는 과학, 영어를 넣으면 1등급)"), who: ANY, pages: [10, 11] },
      { name: "지역인재전형", kind: "종합", group: "지역인재", seats: 21, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(3, 5, "(탐구는 과학, 영어를 넣으면 2등급 이내)"), who: HOME.gangwon, pages: [4, 10, 11] },
      {
        name: "지역의사전형", kind: "종합", group: "지역의사", seats: 8, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(3, 5, "(탐구는 과학, 영어를 넣으면 2등급 이내)"),
        who: "강원 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [5, 10, 11],
        areas: [
          { name: "강원 광역", seats: 2 }, { name: "춘천권", seats: 1 }, { name: "원주권", seats: 1 }, { name: "영월권", seats: 1 },
          { name: "강릉권", seats: 1 }, { name: "동해권", seats: 1 }, { name: "속초권", seats: 1 },
        ],
      },
      { name: "지역인재_기초생활수급자및차상위", kind: "종합", group: "배려", seats: 2, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: `${HOME.gangwon} — 기초생활 · 차상위`, pages: [4, 10, 11] },
      { name: "농어촌학생전형", kind: "종합", group: "배려", seats: 2, outside: true, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: "농어촌학생", pages: [10, 11] },
    ],
  },

  /* ---------------------------------------------------------- 충청 */
  {
    slug: "cnu",
    univ: "충남대",
    unit: "의예과",
    source: pdf("충남대학교"),
    jungsi: 32,
    tracks: [
      {
        name: "종합Ⅱ 지역의사선발", kind: "종합", group: "지역의사", seats: 33, stage1: null, mix: "서류 100", interviewPct: 0, min: mathSum(6, "(탐구 2과목 평균)"),
        who: "충청권 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [2, 16],
        areas: [
          { name: "충남 광역", seats: 10 }, { name: "천안권", seats: 7 }, { name: "공주권", seats: 2 }, { name: "서산권", seats: 6 },
          { name: "논산권", seats: 4 }, { name: "홍성권", seats: 4 },
        ],
      },
      { name: "교과 지역인재", kind: "교과", group: "지역인재", seats: 22, stage1: null, mix: "교과 80 + 정성평가 20", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: HOME.chungcheong, pages: [2, 8] },
      { name: "종합Ⅱ 지역인재", kind: "종합", group: "지역인재", seats: 15, stage1: "서류 3배수", mix: "서류 66.7 + 면접 33.3", interviewPct: 33.3, min: mathSum(5, "(탐구 2과목 평균)"), who: HOME.chungcheong, pages: [2, 15] },
      { name: "종합Ⅰ 면접", kind: "종합", group: "일반", seats: 14, stage1: "서류 3배수", mix: "서류 66.7 + 면접 33.3", interviewPct: 33.3, min: mathSum(5, "(탐구 2과목 평균)"), who: ANY, pages: [2, 11] },
      { name: "교과 일반", kind: "교과", group: "일반", seats: 12, stage1: null, mix: "교과 80 + 정성평가 20", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: ANY, pages: [2, 7] },
      { name: "종합Ⅰ 서류", kind: "종합", group: "일반", seats: 12, stage1: null, mix: "서류 100", interviewPct: 0, min: mathSum(5, "(탐구 2과목 평균)"), who: ANY, pages: [2, 12] },
      { name: "교과 지역인재 저소득층학생", kind: "교과", group: "배려", seats: 3, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(6, "(탐구 2과목 평균)"), who: `${HOME.chungcheong} — ${POOR}`, pages: [2, 9] },
      { name: "종합Ⅲ 농어촌학생", kind: "종합", group: "배려", seats: 2, outside: true, stage1: "서류 3배수", mix: "서류 66.7 + 면접 33.3", interviewPct: 33.3, min: "없음", who: `${RURAL} (특목고 · 자사고 불가)`, pages: [2, 19, 20] },
      { name: "종합Ⅲ 저소득층학생", kind: "종합", group: "배려", seats: 1, outside: true, stage1: "서류 3배수", mix: "서류 66.7 + 면접 33.3", interviewPct: 33.3, min: "없음", who: POOR, pages: [2, 19, 20] },
    ],
  },
  {
    slug: "cbnu",
    univ: "충북대",
    unit: "의예과",
    source: pdf("충북대학교"),
    jungsi: null,
    note: "시행계획에 모집단위별 인원표가 없어, 지역의사 말고는 의예과 인원을 확인하지 못했습니다. 학생부종합Ⅰ(최저 없음)로 의예과를 뽑는지도 본문에서 확인되지 않아 뺐습니다.",
    tracks: [
      {
        name: "지역의사(진료권 · 광역권)전형", kind: "교과", group: "지역의사", seats: 33, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(6, "(탐구는 과학)"),
        who: "충청권 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [3, 10, 11, 12],
        areas: [{ name: "충북 광역", seats: 10 }, { name: "청주권", seats: 16 }, { name: "충주권", seats: 5 }, { name: "제천권", seats: 2 }],
      },
      { name: "학생부교과전형", kind: "교과", group: "일반", seats: null, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(4, "(탐구는 과학)"), who: ANY, pages: [9, 11, 12] },
      { name: "지역인재전형", kind: "교과", group: "지역인재", seats: null, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(5, "(탐구는 과학)"), who: HOME.chungcheong, pages: [9, 11, 12] },
      { name: "학생부종합Ⅱ전형", kind: "종합", group: "일반", seats: null, stage1: null, mix: "서류 100", interviewPct: 0, min: mathSum(5, "(탐구는 과학)"), who: ANY, pages: [6, 7] },
      { name: "지역경제배려대상자전형", kind: "교과", group: "배려", seats: null, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(6, "(탐구는 과학)"), who: `${HOME.chungcheong} — ${POOR}`, pages: [9, 11, 12] },
    ],
  },
  {
    slug: "sch",
    univ: "순천향대",
    unit: "의예과",
    source: pdf("순천향대학교"),
    jungsi: 14,
    tracks: [
      {
        name: "지역의사선발전형", kind: "교과", group: "지역의사", seats: 23, stage1: "교과 3배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: sum(3, 5, "(탐구 2과목 평균)"),
        who: "충청권 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [8, 17, 34],
        areas: [
          { name: "충남 광역", seats: 7 }, { name: "천안권", seats: 5 }, { name: "공주권", seats: 1 }, { name: "서산권", seats: 4 },
          { name: "논산권", seats: 3 }, { name: "홍성권", seats: 3 },
        ],
      },
      { name: "교과 지역인재전형", kind: "교과", group: "지역인재", seats: 21, stage1: null, mix: "교과 100", interviewPct: 0, min: sum(3, 4, "(탐구 2과목 평균)"), who: HOME.chungcheong, pages: [8, 16, 34] },
      { name: "종합 지역인재전형", kind: "종합", group: "지역인재", seats: 16, stage1: null, mix: "서류 100", interviewPct: 0, min: "없음", who: HOME.chungcheong, pages: [8, 19] },
      { name: "교과우수자전형", kind: "교과", group: "일반", seats: 15, stage1: null, mix: "교과 100", interviewPct: 0, min: sum(3, 4, "(탐구 2과목 평균)"), who: `${ANY} · 검정고시`, pages: [8, 16, 34] },
      { name: "일반학생전형", kind: "종합", group: "일반", seats: 13, stage1: null, mix: "서류 100", interviewPct: 0, min: "없음", who: ANY, pages: [8, 19] },
      { name: "지역인재-기초생활수급자및차상위계층", kind: "종합", group: "배려", seats: 3, stage1: null, mix: "서류 100", interviewPct: 0, min: "없음", who: `${HOME.chungcheong} — ${POOR}`, pages: [8, 20] },
      { name: "기초생활수급자및차상위계층전형", kind: "종합", group: "배려", seats: 2, outside: true, stage1: null, mix: "서류 100", interviewPct: 0, min: "없음", who: POOR, pages: [10, 24] },
      { name: "농어촌학생전형", kind: "종합", group: "배려", seats: 2, outside: true, stage1: null, mix: "서류 100", interviewPct: 0, min: "없음", who: `${RURAL} (특목고 불가)`, pages: [10, 24] },
    ],
  },
  {
    slug: "dankook",
    univ: "단국대",
    unit: "의예과",
    source: pdf("단국대학교(천안)"),
    jungsi: 16,
    tracks: [
      { name: "지역메디바이오인재", kind: "교과", group: "지역인재", seats: 12, stage1: null, mix: "교과 95 + 출결 5", interviewPct: 0, min: mathSum(4, "(탐구는 통합과학)"), who: "충청권 고교 졸업(예정)자 (입학부터 졸업까지)", pages: [11, 21] },
      { name: "DKU인재(면접형)", kind: "종합", group: "일반", seats: 12, stage1: "서류 3배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: mathSum(4, "(탐구는 통합과학)"), who: ANY, pages: [6, 11, 12] },
      {
        name: "지역의료인재(진료권)", kind: "종합", group: "지역의사", seats: 12, stage1: "서류 5배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: mathSum(6, "(탐구는 통합과학)"),
        who: "충청권 중학교와 진료권 고교 졸업(예정), 재학 중 거주",
        pages: [11, 13],
        areas: [{ name: "천안권", seats: 4 }, { name: "공주권", seats: 1 }, { name: "서산권", seats: 3 }, { name: "논산권", seats: 2 }, { name: "홍성권", seats: 2 }],
      },
      {
        name: "지역의료인재(광역권)", kind: "종합", group: "지역의사", seats: 6, stage1: "서류 5배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: mathSum(5, "(탐구는 통합과학)"),
        who: "충청권 중학교와 고교 졸업(예정), 재학 중 거주",
        pages: [11, 14],
        areas: [{ name: "충남 광역", seats: 6 }],
      },
      { name: "농어촌학생", kind: "종합", group: "배려", seats: 2, outside: true, stage1: "서류 5배수", mix: "1단계 60 + 면접 40", interviewPct: 40, min: mathSum(4, "(탐구는 통합과학)"), who: `${RURAL} (특목고 불가)`, pages: [11, 19] },
    ],
  },
  {
    slug: "eulji",
    univ: "을지대",
    unit: "의예과",
    source: pdf("을지대학교"),
    jungsi: 9,
    tracks: [
      { name: "지역의료인재(일반형)", kind: "교과", group: "지역인재", seats: 25, stage1: "교과 4배수", mix: "1단계 70 + 서류 5 + 면접 25", interviewPct: 25, min: { label: "탐구 포함 3개 영역 합 6(탐구 평균)", areas: 3, sum: 6 }, who: HOME.chungcheong, pages: [6, 17, 23] },
      {
        name: "지역의사선발", kind: "종합", group: "지역의사", seats: 8, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: { label: "탐구 포함 3개 영역 합 6(탐구 평균)", areas: 3, sum: 6 },
        who: "충청권 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [6, 9, 10, 23],
        areas: [
          { name: "충남 광역", seats: 2 }, { name: "천안권", seats: 2 }, { name: "공주권", seats: 1 }, { name: "서산권", seats: 1 },
          { name: "논산권", seats: 1 }, { name: "홍성권", seats: 1 },
        ],
      },
      { name: "학교장추천", kind: "교과", group: "추천", seats: 6, stage1: null, mix: "교과 70 + 면접 30", interviewPct: 30, min: { label: "탐구 포함 3개 영역 합 6(탐구 평균)", areas: 3, sum: 6 }, who: "학교장 추천", pages: [6, 14, 23] },
      { name: "기회균형(정원외)", kind: "교과", group: "배려", seats: 2, outside: true, stage1: null, mix: "교과 70 + 면접 30", interviewPct: 30, min: { label: "탐구 포함 3개 영역 합 6(탐구 평균)", areas: 3, sum: 6 }, who: POOR, pages: [6, 15, 23] },
      { name: "농어촌학생(정원외)", kind: "교과", group: "배려", seats: 2, outside: true, stage1: null, mix: "교과 70 + 면접 30", interviewPct: 30, min: { label: "탐구 포함 3개 영역 합 6(탐구 평균)", areas: 3, sum: 6 }, who: "농어촌학생", pages: [6, 16, 23] },
    ],
  },
  {
    slug: "konkuk-glocal",
    univ: "건국대 글로컬",
    unit: "의예과",
    source: pdf("건국대학교(글로컬)"),
    jungsi: 26,
    tracks: [
      {
        name: "지역의사제전형", kind: "교과", group: "지역의사", seats: 9, stage1: "교과 10배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(4, 7, " · 한국사 4"),
        who: "충청권 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [5, 12, 13, 14, 15, 41],
        areas: [{ name: "충북 광역", seats: 3 }, { name: "청주권", seats: 4 }, { name: "충주권", seats: 1 }, { name: "제천권", seats: 1 }],
      },
      { name: "지역인재전형", kind: "종합", group: "지역인재", seats: 8, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(4, 6, " · 한국사 4"), who: HOME.chungcheong, pages: [5, 9, 41] },
      { name: "Cogito자기추천전형(면접형)", kind: "종합", group: "일반", seats: 4, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(4, 5, " · 한국사 4"), who: ANY, pages: [5, 7, 41] },
      { name: "지역인재-기초생활및차상위전형", kind: "교과", group: "배려", seats: 2, stage1: "교과 10배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(4, 7, " · 한국사 4"), who: `${HOME.chungcheong} — ${POOR}`, pages: [5, 16, 41] },
      { name: "농어촌학생전형", kind: "교과", group: "배려", seats: 2, outside: true, stage1: "교과 10배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: sum(4, 7, " · 한국사 4"), who: `${RURAL} (특목고 불가)`, pages: [5, 19, 41] },
    ],
  },

  /* ---------------------------------------------------------- 호남 */
  {
    slug: "jnu",
    univ: "전남대",
    unit: "의학과",
    source: pdf("전남대학교"),
    jungsi: null,
    note: "시행계획에 모집단위별 인원표가 없어, 지역의사(권역) 말고는 인원을 확인하지 못했습니다. 지역균형 · 사회배려대상자 · 농어촌학생은 의과대학 수능최저(합 6)만 적혀 있어 뺐습니다.",
    tracks: [
      {
        name: "지역의사-권역", kind: "종합", group: "지역의사", seats: 26, stage1: "서류 6배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: { label: "수학 · 탐구(2과목 평균) 포함 3개 영역 합 6", areas: 3, sum: 6 },
        who: "호남권 중학교와 진료권 고교 졸업(예정), 재학 중 거주",
        pages: [5, 9, 17, 21],
        areas: [
          { name: "목포권", seats: 7 }, { name: "여수권", seats: 2 }, { name: "순천권", seats: 9 },
          { name: "나주권", seats: 3 }, { name: "해남권", seats: 3 }, { name: "영광권", seats: 2 },
        ],
      },
      { name: "교과 지역인재", kind: "교과", group: "지역인재", seats: null, stage1: null, mix: "교과 100", interviewPct: 0, min: { label: "수학 · 탐구(2과목 평균) 포함 3개 영역 합 5", areas: 3, sum: 5 }, who: HOME.honam, pages: [6, 11, 21] },
      { name: "고교생활우수자Ⅰ", kind: "종합", group: "일반", seats: null, stage1: "서류 6배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: { label: "수학 · 탐구(2과목 평균) 포함 3개 영역 합 5", areas: 3, sum: 5 }, who: "석차등급이 나오는 학생부가 있는 고교 졸업(예정)자 · 검정고시", pages: [9, 17, 21] },
    ],
  },
  {
    slug: "jbnu",
    univ: "전북대",
    unit: "의예과",
    source: pdf("전북대학교"),
    jungsi: 47,
    tracks: [
      { name: "교과 지역인재2유형(전북)", kind: "교과", group: "지역인재", seats: 42, stage1: null, mix: "교과 100", interviewPct: 0, min: sum(4, 6, "(탐구는 과학)"), who: HOME.jeonbuk, pages: [8, 29, 47] },
      {
        name: "지역의사선발전형", kind: "교과", group: "지역의사", seats: 27, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(6, "(탐구는 과학)"),
        who: "호남권 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [8, 13, 33, 47],
        areas: [
          { name: "전북 광역", seats: 8 }, { name: "전주권", seats: 11 }, { name: "군산권", seats: 2 }, { name: "익산권", seats: 2 },
          { name: "정읍권", seats: 2 }, { name: "남원권", seats: 2 },
        ],
      },
      { name: "일반학생전형", kind: "교과", group: "일반", seats: 26, stage1: null, mix: "교과 100", interviewPct: 0, min: sum(4, 5, "(탐구는 과학)"), who: ANY, pages: [8, 27, 47] },
      { name: "교과 지역인재1유형(호남)", kind: "교과", group: "지역인재", seats: 14, stage1: null, mix: "교과 100", interviewPct: 0, min: sum(4, 6, "(탐구는 과학)"), who: HOME.honam, pages: [8, 28, 47] },
      { name: "큰사람전형", kind: "종합", group: "일반", seats: 5, stage1: "서류 3배수", mix: "서류 80 + 면접 20", interviewPct: 20, min: sum(4, 6, "(탐구는 과학)"), who: ANY, pages: [8, 14, 46] },
      { name: "지역인재기회균형전형", kind: "교과", group: "배려", seats: 4, stage1: null, mix: "교과 100", interviewPct: 0, min: sum(4, 6, "(탐구는 과학)"), who: `${HOME.honam} — ${POOR}`, pages: [8, 30, 47] },
      { name: "종합 지역인재1유형(호남)", kind: "종합", group: "지역인재", seats: 2, stage1: "서류 3배수", mix: "서류 80 + 면접 20", interviewPct: 20, min: sum(4, 6, "(탐구는 과학)"), who: HOME.honam, pages: [8, 15, 46] },
      { name: "종합 지역인재2유형(전북)", kind: "종합", group: "지역인재", seats: 2, stage1: "서류 3배수", mix: "서류 80 + 면접 20", interviewPct: 20, min: sum(4, 6, "(탐구는 과학)"), who: HOME.jeonbuk, pages: [8, 16, 46] },
    ],
  },

  /* ---------------------------------------------------------- 영남 */
  {
    slug: "knu",
    univ: "경북대",
    unit: "의예과",
    source: pdf("경북대학교"),
    jungsi: 23,
    tracks: [
      { name: "종합 지역인재전형", kind: "종합", group: "지역인재", seats: 34, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: mathSum(4, "(탐구 2과목 평균)"), who: HOME.daegyeong, pages: [6, 20, 50] },
      {
        name: "지역의사선발전형", kind: "종합", group: "지역의사", seats: 33, stage1: "서류 5배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: mathSum(5, "(탐구 2과목 평균)"),
        who: "대구 · 경북 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [6, 22, 23, 50],
        areas: [
          { name: "경북 광역", seats: 10 }, { name: "포항권", seats: 5 }, { name: "경주권", seats: 6 }, { name: "안동권", seats: 2 },
          { name: "구미권", seats: 7 }, { name: "영주권", seats: 2 }, { name: "상주권", seats: 1 },
        ],
      },
      { name: "일반학생전형", kind: "종합", group: "일반", seats: 25, stage1: null, mix: "서류 100", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: ANY, pages: [6, 19, 50] },
      { name: "교과 지역인재전형", kind: "교과", group: "지역인재", seats: 17, stage1: null, mix: "교과 80 + 서류 20", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: HOME.daegyeong, pages: [6, 14, 50] },
      { name: "논술(AAT)전형", kind: "논술", group: "일반", seats: 8, stage1: null, mix: "논술 70 + 교과 30", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: ANY, pages: [6, 31, 50] },
      { name: "지역인재 기초생활수급자등대상자전형", kind: "교과", group: "배려", seats: 3, stage1: null, mix: "교과 80 + 서류 20", interviewPct: 0, min: mathSum(5, "(탐구 2과목 평균)"), who: `${HOME.daegyeong} — ${POOR}`, pages: [6, 15, 50] },
    ],
  },
  {
    slug: "pusan",
    univ: "부산대",
    unit: "의예과",
    source: pdf("부산대학교"),
    jungsi: 48,
    tracks: [
      {
        name: "지역의사선발전형", kind: "종합", group: "지역의사", seats: 38, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: mathSum(4, "(탐구 상위 1)"),
        who: "부산 · 울산 · 경남 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [9, 20],
        areas: [
          { name: "경남 광역", seats: 12 }, { name: "창원권", seats: 9 }, { name: "진주권", seats: 5 }, { name: "통영권", seats: 3 },
          { name: "김해권", seats: 8 }, { name: "거창권", seats: 1 },
        ],
      },
      { name: "면접지역전형", kind: "종합", group: "지역인재", seats: 35, stage1: "서류 4배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: mathSum(4, "(탐구 2과목 평균)"), who: HOME.buulgyeong, pages: [9, 19] },
      { name: "교과지역전형", kind: "교과", group: "지역인재", seats: 23, stage1: null, mix: "교과 80 + 학업역량평가 20", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: HOME.buulgyeong, pages: [9, 12] },
      { name: "교과우수전형", kind: "교과", group: "일반", seats: 15, stage1: null, mix: "교과 80 + 학업역량평가 20", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: "2022년 이후 국내 정규 고교 졸업(예정)자", pages: [9, 11] },
      { name: "지역저소득층학생전형", kind: "교과", group: "배려", seats: 4, stage1: null, mix: "교과 80 + 학업역량평가 20", interviewPct: 0, min: mathSum(5, "(탐구 2과목 평균)"), who: `${HOME.buulgyeong} — ${POOR}`, pages: [9, 14] },
    ],
  },
  {
    slug: "gnu",
    univ: "경상국립대",
    unit: "의예과",
    source: pdf("경상국립대학교"),
    jungsi: 23,
    tracks: [
      {
        name: "지역의사선발전형", kind: "종합", group: "지역의사", seats: 28, stage1: "서류 5배수", mix: "1단계 80 + 면접 20", interviewPct: 20, min: mathSum(6, "(탐구 2과목)"),
        who: "부산 · 울산 · 경남 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [7, 13, 15, 22, 23],
        areas: [
          { name: "경남 광역", seats: 8 }, { name: "창원권", seats: 7 }, { name: "김해권", seats: 6 }, { name: "진주권", seats: 4 },
          { name: "통영권", seats: 2 }, { name: "거창권", seats: 1 },
        ],
      },
      { name: "교과 지역인재전형", kind: "교과", group: "지역인재", seats: 24, stage1: null, mix: "교과 80 + 정성평가 20", interviewPct: 0, min: mathSum(6, "(탐구 2과목 평균)"), who: HOME.buulgyeong, pages: [8, 9, 10, 22] },
      { name: "교과 일반전형", kind: "교과", group: "일반", seats: 10, stage1: null, mix: "교과 80 + 정성평가 20", interviewPct: 0, min: mathSum(4, "(탐구 2과목 평균)"), who: ANY, pages: [8, 9, 10, 22] },
      { name: "종합 지역인재전형", kind: "종합", group: "지역인재", seats: 8, stage1: "서류 5배수", mix: "1단계 80 + 면접 20", interviewPct: 20, min: mathSum(6, "(탐구 2과목)"), who: HOME.buulgyeong, pages: [7, 13, 15, 22] },
      { name: "종합 일반전형(면접)", kind: "종합", group: "일반", seats: 6, stage1: "서류 5배수", mix: "1단계 80 + 면접 20", interviewPct: 20, min: mathSum(6, "(탐구 2과목)"), who: ANY, pages: [7, 13, 15, 22] },
      { name: "지역인재 기초생활수급자등전형", kind: "종합", group: "배려", seats: 3, stage1: "서류 5배수", mix: "1단계 80 + 면접 20", interviewPct: 20, min: mathSum(6, "(탐구 2과목)"), who: `${HOME.buulgyeong} — ${POOR}`, pages: [7, 13, 15, 22] },
      { name: "교과 기초생활수급자등전형", kind: "교과", group: "배려", seats: 2, stage1: null, mix: "교과 80 + 정성평가 20", interviewPct: 0, min: mathSum(6, "(탐구 2과목 평균)"), who: POOR, pages: [8, 9, 10, 22] },
      { name: "농어촌학생전형", kind: "종합", group: "배려", seats: 4, outside: true, stage1: "서류 5배수", mix: "1단계 80 + 면접 20", interviewPct: 20, min: mathSum(6, "(탐구 2과목)"), who: `${RURAL} (특목고 불가)`, pages: [7, 13, 14, 15, 22] },
    ],
  },
  {
    slug: "ulsan",
    univ: "울산대",
    unit: "의예과",
    source: "https://iphak.ulsan.ac.kr/upload/board/2026/04/30/6f0e0191-3030-4a2e-855f-4c11dc598e76.pdf",
    jungsi: 6,
    tracks: [
      { name: "지역인재 특별전형", kind: "종합", group: "지역인재", seats: 22, stage1: "서류 4배수", mix: "1단계 50 + 면접 50", interviewPct: 50, min: sum(4, 5, "(탐구 2과목 평균) · 한국사 4"), who: HOME.buulgyeong, pages: [4, 14] },
      { name: "잠재역량 특별전형", kind: "종합", group: "일반", seats: 10, stage1: "서류 5배수", mix: "1단계 50 + 면접 50", interviewPct: 50, min: sum(4, 5, "(탐구 2과목 평균) · 한국사 4"), who: "학생부가 있는 국내 고교 졸업(예정)자", pages: [4, 13] },
      {
        name: "지역의사제 특별전형", kind: "종합", group: "지역의사", seats: 6, stage1: "서류 4배수", mix: "1단계 50 + 면접 50", interviewPct: 50, min: sum(3, 5, "(탐구 2과목 평균) · 한국사 4"),
        who: "부산 · 울산 · 경남 권역별 중 · 고등학교 졸업(예정), 재학 중 거주",
        pages: [4, 16],
        areas: [
          { name: "경남 광역", seats: 1 }, { name: "창원권", seats: 1 }, { name: "진주권", seats: 1 }, { name: "통영권", seats: 1 },
          { name: "김해권", seats: 1 }, { name: "거창권", seats: 1 },
        ],
      },
      { name: "지역인재(기초생활수급자 및 차상위계층)", kind: "종합", group: "배려", seats: 1, stage1: "서류 4배수", mix: "1단계 50 + 면접 50", interviewPct: 50, min: sum(4, 5, "(탐구 2과목 평균) · 한국사 4"), who: `${HOME.buulgyeong} — ${POOR}`, pages: [4, 15] },
    ],
  },

  /* ---------------------------------------------------------- 제주 */
  {
    slug: "jeju",
    univ: "제주대",
    unit: "의예과",
    source: pdf("제주대학교"),
    jungsi: 28,
    tracks: [
      {
        name: "교과 지역의사(진료권 · 광역권)", kind: "교과", group: "지역의사", seats: 22, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(6, "(탐구는 과학)"),
        who: "제주 중학교와 권역 고교 졸업(예정), 재학 중 거주",
        pages: [7, 15, 16, 17, 48],
        areas: [{ name: "제주시", seats: 9 }, { name: "서귀포시", seats: 7 }, { name: "제주 광역", seats: 6 }],
      },
      { name: "교과 일반학생", kind: "교과", group: "일반", seats: 11, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(6, "(탐구는 과학)"), who: ANY, pages: [7, 10, 48] },
      { name: "교과 지역인재", kind: "교과", group: "지역인재", seats: 7, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(6, "(탐구는 과학)"), who: HOME.jeju, pages: [7, 12, 48] },
      { name: "종합 지역인재", kind: "종합", group: "지역인재", seats: 3, stage1: "서류 3배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음", who: HOME.jeju, pages: [7, 20, 21, 48] },
      {
        name: "종합 지역의사(광역권)", kind: "종합", group: "지역의사", seats: 2, stage1: "서류 3배수", mix: "1단계 70 + 면접 30", interviewPct: 30, min: "없음",
        who: "제주 중학교와 고교 졸업(예정), 재학 중 거주",
        pages: [7, 22, 23, 48],
        areas: [{ name: "제주 광역", seats: 2 }],
      },
      { name: "지역인재고른기회", kind: "교과", group: "배려", seats: 2, stage1: null, mix: "교과 100", interviewPct: 0, min: mathSum(7, "(탐구는 과학)"), who: `${HOME.jeju} — ${POOR}`, pages: [7, 14, 48] },
    ],
  },
];

/* ------------------------------------------------- 원문을 못 구한 대학 */

/** 시행계획 원문을 확보하지 못한 의대 — 값을 지어내지 않고 이름만 적는다. */
export const PENDING_2028: { slug: string; univ: string }[] = [
  { slug: "catholic-kwandong", univ: "가톨릭관동대" },
  { slug: "konyang", univ: "건양대" },
  { slug: "wonkwang", univ: "원광대" },
  { slug: "chosun", univ: "조선대" },
  { slug: "keimyung", univ: "계명대" },
  { slug: "yeungnam", univ: "영남대" },
  { slug: "daegu-catholic", univ: "대구가톨릭대" },
  { slug: "dongguk-wise", univ: "동국대 WISE" },
  { slug: "donga", univ: "동아대" },
  { slug: "kosin", univ: "고신대" },
  { slug: "inje", univ: "인제대" },
];

/* ------------------------------------------------------------- 계산 */

export const getSusi2028 = (slug: string): Univ2028 | undefined => SUSI_2028.find((u) => u.slug === slug);

/** 화면에 놓는 순서 — 정원 내에서 인원이 많은 것부터, 인원을 모르는 전형, 정원 외 순 */
export const sortedTracks = (u: Univ2028) =>
  [...u.tracks].sort((a, b) => Number(Boolean(a.outside)) - Number(Boolean(b.outside)) || (b.seats ?? -1) - (a.seats ?? -1));

/** 정원 내 전형만 */
export const insideTracks = (u: Univ2028) => u.tracks.filter((t) => !t.outside);
/** 정원 내 인원 합 — 인원을 확인한 전형만 더한다. */
export const seatsOf = (tracks: Track2028[]) => tracks.reduce((s, t) => s + (t.seats ?? 0), 0);
export const insideSeats = (u: Univ2028) => seatsOf(insideTracks(u));
/** 정원 내 전형 가운데 인원을 모르는 것이 있나 */
export const isPartial = (u: Univ2028) => insideTracks(u).some((t) => t.seats === null);

const ALL_INSIDE = SUSI_2028.flatMap((u) => insideTracks(u));
export const TOTALS_2028 = {
  univs: SUSI_2028.length,
  /** 정원 내 전형 수(진료권은 한 전형으로 셈) */
  tracks: ALL_INSIDE.length,
  outsideTracks: SUSI_2028.flatMap((u) => u.tracks).filter((t) => t.outside).length,
  seats: seatsOf(ALL_INSIDE),
  partialUnivs: SUSI_2028.filter(isPartial).map((u) => u.univ),
  noMin: seatsOf(ALL_INSIDE.filter((t) => t.min === "없음")),
};

export const byKind = (["교과", "종합", "논술"] as const).map((k) => ({
  key: k,
  seats: seatsOf(ALL_INSIDE.filter((t) => t.kind === k)),
  tracks: ALL_INSIDE.filter((t) => t.kind === k).length,
}));

export const byGroup = (["일반", "추천", "지역인재", "지역의사", "배려"] as const).map((g) => ({
  key: g,
  seats: seatsOf(ALL_INSIDE.filter((t) => t.group === g)),
  univs: SUSI_2028.filter((u) => insideTracks(u).some((t) => t.group === g)).length,
}));

/** 수능최저 기준별 인원 — '몇 개 영역 합 몇'으로 떨어지는 것만 묶고 나머지는 개별 조건 */
export const byMinimum = (() => {
  const m = new Map<string, { areas: number; sum: number; seats: number; univs: Set<string> }>();
  let other = 0;
  const otherUnivs = new Set<string>();
  for (const u of SUSI_2028) {
    for (const t of insideTracks(u)) {
      if (!t.seats || t.min === "없음" || t.min === null) continue;
      if (t.min.areas && t.min.sum) {
        const k = `${t.min.areas}-${t.min.sum}`;
        const e = m.get(k) ?? { areas: t.min.areas, sum: t.min.sum, seats: 0, univs: new Set<string>() };
        e.seats += t.seats;
        e.univs.add(u.univ);
        m.set(k, e);
      } else {
        other += t.seats;
        otherUnivs.add(u.univ);
      }
    }
  }
  const rows = [...m.values()].map((e) => ({ ...e, univs: [...e.univs] })).sort((a, b) => b.areas - a.areas || a.sum - b.sum);
  return { rows, other: { seats: other, univs: [...otherUnivs] } };
})();

/** 진료권 × 대학 — 내 고등학교가 있는 곳에서 낼 수 있는 지역의사 전형 */
export const areaRows = AREAS_2028.map((a) => ({
  ...a,
  univs: SUSI_2028.flatMap((u) => {
    const hits = insideTracks(u).flatMap((t) => (t.areas ?? []).filter((x) => x.name === a.name));
    if (hits.length === 0) return [];
    const seats = hits.some((h) => h.seats === null) ? null : hits.reduce((s, h) => s + (h.seats ?? 0), 0);
    return [{ slug: u.slug, univ: u.univ, seats }];
  }),
}));

/* ------------------------------------------------------------- 출처 */

export const SUSI_2028_SOURCES: string[] = [
  `각 대학 ${SUSI_2028_PLAN} 원문 PDF ${SUSI_2028.length}개 대학. 쪽 번호는 PDF 파일 기준이며, 종이에 인쇄된 번호와 다를 수 있습니다.`,
  `원문을 구하지 못한 ${PENDING_2028.length}개 대학(${PENDING_2028.map((p) => p.univ).join(" · ")})은 싣지 않았습니다.`,
  "인원은 시행계획 발표 시점의 숫자입니다. 지역의사 배정과 정원 조정에 따라 모집요강에서 바뀔 수 있다고 대학들이 함께 밝혔습니다.",
  `확인일 ${SUSI_2028_AS_OF}. 지원 판단은 2027년 상반기에 나오는 각 대학 2028학년도 수시 모집요강으로 하십시오.`,
];
