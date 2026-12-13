/** =========================================================================
 *  의대반 모집 — 학년별 반 · 남은 면접 데이터 SSOT (2026-12-13)
 *
 *  메인(app/_site/season-band.tsx)과 의대반 모집(app/uidae-class/page.tsx)이 같이 쓴다.
 *  해가 바뀌면 여기만 고친다(연도 · 학년 · done).
 *  ========================================================================= */
import { UNIV_PAGES } from "@/lib/univ";
import { formatKo, toISO } from "@/lib/mmi-schedule";

/** 학년별 반 — done = 수시 반영 다섯 학기(고1-1 ~ 고3-1) 중 이미 지나간 학기 수 */
export const MEDICAL_CLASS_GRADES = [
  {
    href: "/uidae-class/2028",
    year: "2028반",
    grade: "현 고2 · 예비 고3",
    done: 4,
    line: "마지막 겨울방학부터 면접까지 1년",
    points: ["생기부 · 수시 방향 확정", "매일 학습량 경쟁", "옵션 · 과학기술원 지원"],
  },
  {
    href: "/uidae-class/2029",
    year: "2029반",
    grade: "현 고1 · 예비 고2",
    done: 2,
    line: "학기가 셋 남았을 때 설계부터, 2년",
    points: ["고2 한 해 탐구 · 내신 설계", "모의고사 흐름 쌓기", "3학년은 1년 로드맵대로"],
  },
] as const;

export type InterviewRow = {
  /** 면접일 ISO(YYYY-MM-DD) */
  date: string;
  /** "12월 5일(토)" */
  dateLabel: string;
  slug: string;
  short: string;
  /** 그날 면접이 있는 전형 이름들 */
  tracks: string[];
};

/** 의대 면접 — 대학·날짜별 한 줄, 날짜순. 날짜는 lib/mmi-schedule.ts 가 SSOT.
 *  지난 면접을 거르는 일은 RemainingInterviews(클라이언트)가 오늘 날짜로 한다. */
export const INTERVIEW_ROWS: InterviewRow[] = UNIV_PAGES.flatMap((u) => {
  const byDate = new Map<string, string[]>();
  for (const t of u.interview?.tracks ?? []) {
    if (!t.interview) continue;
    byDate.set(t.interview, [...(byDate.get(t.interview) ?? []), t.name]);
  }
  return Array.from(byDate, ([date, tracks]) => ({ date, dateLabel: formatKo(date), slug: u.slug, short: u.short, tracks }));
}).sort((a, b) => a.date.localeCompare(b.date) || a.short.localeCompare(b.short, "ko"));

/** 빌드한 날(한국 시간) — 정적 HTML 의 첫 화면은 이 날짜 기준으로 그린다 */
export const BUILT_ON_KST = toISO(new Date(Date.now() + 9 * 3600 * 1000));
