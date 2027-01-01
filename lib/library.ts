import { FIELDS, fieldTotals } from "@/lib/ipkyul";
import { UNIV_TOTALS } from "@/lib/univ";
import { GICHUL_TOTALS } from "@/lib/univ-gichul";

/** =========================================================================
 *  입시 자료실(/jaryosil) — 정보 페이지 목록 SSOT (2027-01-01)
 *
 *  사용자: "T메디가 정보가 많고 수업을 어떻게 하겠다는 내용이 적다" → 메인은 수업만, 정보는 한곳에 모은다.
 *  숫자는 전부 데이터에서 센다. 여기에 직접 적지 않는다.
 *  ========================================================================= */
export const LIBRARY_PATH = "/jaryosil";

const ipkyulUnivs = FIELDS.reduce((s, f) => s + fieldTotals(f).univs, 0);
const ipkyulMeasured = FIELDS.reduce((s, f) => s + fieldTotals(f).measured, 0);

export const LIBRARY_TOTALS = [
  { label: "의대 대학별 전형", value: UNIV_TOTALS.univs, unit: "곳" },
  { label: "의·치·한·약·수 입시결과", value: ipkyulUnivs, unit: "개 학과" },
  { label: "입결이 공시된 전형", value: ipkyulMeasured, unit: "개" },
  { label: "정리해 둔 면접 기출", value: GICHUL_TOTALS.questions, unit: "문항" },
];

export type LibraryItem = { href: string; title: string; body: string; year?: string };
export type LibraryGroup = { key: string; title: string; lesson: string; lessonHref: string; lessonLabel: string; items: LibraryItem[] };

export const LIBRARY_GROUPS: LibraryGroup[] = [
  {
    key: "susi",
    title: "수시 전형",
    lesson: "수시 컨설팅 첫 상담에서 이 자료를 펴 놓고, 내 성적이 어느 전형에서 유리한지부터 봅니다.",
    lessonHref: "/consulting-2028",
    lessonLabel: "의대 수시 컨설팅",
    items: [
      { href: "/susi/2028", title: "2028 대학별 수시 전형", body: "현 고2가 치르는 해. 28개 대학의 전형별 인원, 수능 최저, 지원 자격을 시행계획 원문으로.", year: "2028" },
      { href: "/susi/jonghap/2028", title: "2028 의대 학종 변화", body: "최저 없는 전형, 서울대 지역균형, 내신 5등급제.", year: "2028" },
      { href: "/susi", title: "의대 수시 전형 총정리", body: "교과 · 종합 · 논술 세 전형의 모집 규모와 수능 최저.", year: "2027" },
      { href: "/susi/gyogwa", title: "학생부교과전형", body: "환산 등급, 1단계 배수, 면접이 있는 교과전형.", year: "2027" },
      { href: "/susi/jonghap", title: "학생부종합전형", body: "대학이 보는 평가 요소와 일정.", year: "2027" },
      { href: "/susi/nonsul", title: "논술전형", body: "모집 대학, 출제 범위, 최저.", year: "2027" },
      { href: "/jiyeok-uisa", title: "지역의사 선발전형", body: "지원 자격, 10년 의무복무, 대학별 인원." },
    ],
  },
  {
    key: "univ",
    title: "대학별 · 입시결과",
    lesson: "세 번째 상담에서 대학별 입결과 내 환산 등급을 나란히 놓고 원서 여섯 장을 정합니다.",
    lessonHref: "/consulting-2028",
    lessonLabel: "의대 수시 컨설팅",
    items: [
      { href: "/univ", title: "대학별 의대 전형", body: "39개 의대의 전형별 모집인원, 수능 최저, 선발 방법.", year: "2027" },
      { href: "/ipkyul/uiye", title: "의예과 입시결과", body: "대학이 공시한 등급 컷만 실었습니다." },
      { href: "/ipkyul/chiuiye", title: "치의예과 입시결과", body: "치대 전형별 공시 컷." },
      { href: "/ipkyul/hanuiye", title: "한의예과 입시결과", body: "한의대 전형별 공시 컷." },
      { href: "/ipkyul/suuiye", title: "수의예과 입시결과", body: "수의대 전형별 공시 컷." },
      { href: "/ipkyul/yakhak", title: "약학과 입시결과", body: "약대 전형별 공시 컷." },
    ],
  },
  {
    key: "interview",
    title: "면접 기출 · 방식",
    lesson: "지원한 대학의 기출로 AI 모의면접을 먼저 보고, 그 기록으로 선생님과 수업합니다.",
    lessonHref: "/interview",
    lessonLabel: "면접 1:1 수업",
    items: [
      { href: "/interview/uidae", title: "의대 면접 대학별", body: "대학별 면접 방식, 공개 기출, 평가 요소.", year: "2027" },
      { href: "/interview/mmi", title: "MMI 면접", body: "MMI를 보는 의대와 방 구성.", year: "2027" },
      { href: "/interview/chidae", title: "치대 면접", body: "대학별 방식과 공개 문항.", year: "2027" },
      { href: "/interview/hanuidae", title: "한의대 면접", body: "대학별 방식과 공개 문항.", year: "2027" },
      { href: "/interview/yakdae", title: "약대 면접", body: "대학별 방식과 공개 문항.", year: "2027" },
      { href: "/interview/suuidae", title: "수의대 면접", body: "대학별 방식과 공개 문항.", year: "2027" },
    ],
  },
  {
    key: "jungsi",
    title: "정시 · 해외",
    lesson: "국내 수시와 정시, 해외 경로를 한자리에 놓고 견주는 상담은 전화로 먼저 안내합니다.",
    lessonHref: "#contact",
    lessonLabel: "상담 문의",
    items: [
      { href: "/jungsi", title: "의대 정시 군별 지도", body: "가 · 나 · 다군 모집인원과 일정.", year: "2027" },
      { href: "/jungsi/prediction", title: "정시 합격예측 읽는 법", body: "환산점수와 실질 경쟁률. 계산은 T정시에서 합니다.", year: "2027" },
      { href: "/overseas", title: "해외 의대 경유 루트", body: "인정 외국 의대와 예비시험, 국내 면허까지." },
      { href: "/teukrye", title: "재외국민 · 해외고 특례", body: "특례로 의치한약수를 뽑는 대학과 고사일.", year: "2027" },
    ],
  },
];
