import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { MEDICAL_CLASS_GRADES } from "@/lib/medical-class";
import { SUSI_2028 } from "@/lib/susi-2028";
import { CONSULTING_2028_SESSIONS } from "@/lib/consulting-2028";

/** =========================================================================
 *  메인의 수업 그림들 (2027-01-01 메인 재제작)
 *
 *  사용자: "통념적인 말은 안 썼으면 좋겠다. 실질적인 걸 보여 주면 좋겠다."
 *  → 구호 대신 반에서 쓰는 화면, 상담 회차마다 정해지는 것, 실제 전형 숫자를 그린다.
 *  ⚠️ 정원·수강료·개강일은 미정이라 적지 않는다. 학생 비교 화면은 '예시'라고 적는다.
 *  ========================================================================= */

/** 반 화면 예시 — 오늘 끝낸 학습량 비교. 비교 단위는 반 편성 때 정하므로 숫자를 적지 않는다 */
const BOARD = [
  { who: "학생 A", goal: "의대", pct: 96 },
  { who: "학생 B", goal: "약대", pct: 88 },
  { who: "나", goal: "의대", pct: 71, me: true },
  { who: "학생 C", goal: "치대", pct: 64 },
  { who: "학생 D", goal: "수의대", pct: 42 },
];

export function ClassBoard() {
  return (
    <figure className="border border-hair-strong bg-white">
      <div className="flex items-baseline justify-between border-b border-hair px-6 py-4">
        <p className="text-[15px] font-semibold text-ink-900">오늘 끝낸 학습량</p>
        <p className="text-[12.5px] text-ink-500">반 화면 예시</p>
      </div>
      <ol className="px-6 py-2">
        {BOARD.map((b, i) => (
          <li key={b.who} className={`grid grid-cols-[1.5rem_5.5rem_1fr] items-center gap-3 py-3.5 ${i > 0 ? "border-t border-hair" : ""}`}>
            <span className="tnum text-[13px] text-ink-500">{i + 1}</span>
            <span className={`text-[14px] leading-tight ${b.me ? "font-semibold text-ink-900" : "text-ink-700"}`}>
              {b.who}
              <span className="block text-[12px] font-normal text-ink-500">{b.goal} 목표</span>
            </span>
            <span className="h-3 bg-paper-200" aria-hidden="true">
              <span className={`block h-full ${b.me ? "bg-jade-600" : "bg-ink-300"}`} style={{ width: `${b.pct}%` }} />
            </span>
          </li>
        ))}
      </ol>
      <figcaption className="border-t border-hair bg-paper-100 px-6 py-4 text-[13.5px] leading-[1.75] text-ink-700">
        플래너에 오늘 분량을 확정하고 끝내면 반 안에서 바로 비교됩니다. 방학이 끝날 때가 아니라 매일 결과가 나옵니다.
      </figcaption>
    </figure>
  );
}

/** 방학 전체 칸을 과목에 나눈 예시 — 겨울방학 플래너(/winter-planner)의 용량 점검 예시와 같은 숫자 */
const SLOTS = [
  { name: "수학 선행", n: 22, per: "한 칸 약 15쪽", c: "bg-jade-700" },
  { name: "영어 구문", n: 22, per: "한 칸 약 3강", c: "bg-jade-600" },
  { name: "수학 복습", n: 15, per: "한 칸 30문제", c: "bg-jade-400", warn: true },
  { name: "국어 문학", n: 15, per: "한 칸 16쪽", c: "bg-brass-600" },
  { name: "과학 선행", n: 8, per: "한 칸 15쪽", c: "bg-brass-400" },
  { name: "독서", n: 7, per: "범위 없음", c: "bg-ink-300" },
];
const SLOT_TOTAL = SLOTS.reduce((s, x) => s + x.n, 0);

export function SlotPlan() {
  return (
    <figure>
      <div className="flex items-baseline justify-between">
        <p className="text-[15px] font-semibold text-ink-900">방학에 쓸 수 있는 칸 {SLOT_TOTAL}개를 먼저 셉니다</p>
        <p className="text-[12.5px] text-ink-500">배분 예시</p>
      </div>
      <div className="mt-4 flex h-12 w-full gap-px" aria-hidden="true">
        {SLOTS.map((s) => (
          <span key={s.name} className={`${s.c} flex items-center justify-center text-[13px] font-semibold text-white`} style={{ width: `${(s.n / SLOT_TOTAL) * 100}%` }}>
            {s.n}
          </span>
        ))}
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
        {SLOTS.map((s) => (
          <li key={s.name} className="flex items-start gap-2.5">
            <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 ${s.c}`} aria-hidden="true" />
            <span className="text-[14px] leading-snug text-ink-900">
              {s.name} {s.n}칸
              <span className={`block text-[12.5px] ${s.warn ? "font-semibold text-[#a4442b]" : "text-ink-500"}`}>
                {s.per}
                {s.warn ? " — 많음, 줄이기" : ""}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** 학년별 반 — 남은 학기와 이번 겨울에 정하는 것 */
const WINTER: Record<string, string[]> = {
  "2028반": ["3학년 1학기에 이어 갈 탐구와 활동", "교과 · 종합 · 논술 가운데 무게를 둘 전형", "수능 최저를 어디까지 맞출지"],
  "2029반": ["2학년 두 학기에 이어 갈 탐구 주제", "과목별 학습 계획과 시험 · 수행평가가 겹치는 주", "2학년 모의고사 기록을 쌓는 방법"],
};
const SEMS = ["고1-1", "고1-2", "고2-1", "고2-2", "고3-1"];

export function GradeClasses() {
  return (
    <div className="grid border border-hair-strong bg-white lg:grid-cols-2">
      {MEDICAL_CLASS_GRADES.map((g, gi) => (
        <div key={g.href} className={`flex flex-col px-6 py-8 sm:px-9 ${gi > 0 ? "border-t border-hair-strong lg:border-l lg:border-t-0" : ""}`}>
          <div className="flex items-baseline justify-between">
            <h3 className="display text-[1.5rem] text-ink-900">{g.year}</h3>
            <p className="text-[14px] text-ink-600">{g.grade}</p>
          </div>
          <ol className="mt-6 grid grid-cols-5 gap-1" aria-label={`수시에 들어가는 다섯 학기 가운데 ${5 - g.done}학기 남음`}>
            {SEMS.map((s, i) => (
              <li key={s} className={`py-2.5 text-center text-[12px] ${i < g.done ? "bg-paper-200 text-ink-500" : "bg-jade-600 font-semibold text-white"}`}>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[14px] text-ink-700">
            수시에 들어가는 학기가 <b className="text-jade-700">{5 - g.done}개</b> 남았습니다
          </p>
          <p className="mt-7 text-[14px] font-semibold text-ink-900">이번 겨울방학에 정하는 것</p>
          <ul className="mt-3 space-y-2.5">
            {WINTER[g.year].map((w) => (
              <li key={w} className="flex gap-2.5 text-[14.5px] leading-[1.65] text-ink-700">
                <Check className="mt-1 h-4 w-4 shrink-0 text-jade-600" strokeWidth={2} aria-hidden="true" />
                {w}
              </li>
            ))}
          </ul>
          <Link href={g.href} className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-7 text-[14.5px] font-semibold text-jade-700 hover:underline">
            {g.year} 자세히
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      ))}
    </div>
  );
}

/** 수시 컨설팅 — 회차마다 가져오는 것 · 같이 보는 것 · 끝나면 정해지는 것 */
const SESSION_DETAIL = [
  {
    bring: "지금까지의 내신 · 모의고사 성적",
    look: "목표 대학의 전형별 모집인원과 수능 최저. 내 성적이 어느 전형에서 유리한지.",
    decide: "무게를 둘 전형 한두 개와 다음 상담까지 올릴 과목",
  },
  {
    bring: "3학년 1학기 중간고사 성적",
    look: "처음 정한 전형이 여전히 맞는지. 기말고사로 바꿀 수 있는 폭이 얼마인지.",
    decide: "그대로 갈지 바꿀지, 그리고 지원 후보 대학 목록",
  },
  {
    bring: "확정된 3학년 1학기 성적",
    look: "대학별 환산 등급과 지난 입시결과, 면접일이 겹치는 대학.",
    decide: "수시 원서 여섯 장",
  },
];

export function SusiSessions() {
  return (
    <ol className="grid gap-4 lg:grid-cols-3 lg:gap-0">
      {SESSION_DETAIL.map((s, i) => (
        <li key={s.decide} className="relative flex flex-col border border-hair-strong bg-white lg:-ml-px lg:first:ml-0">
          {i > 0 && (
            <span className="absolute -left-3.5 top-10 z-10 hidden h-7 w-7 items-center justify-center rounded-full border border-hair-strong bg-white lg:flex" aria-hidden="true">
              <ArrowRight className="h-4 w-4 text-jade-600" strokeWidth={2} />
            </span>
          )}
          <div className="border-b border-hair bg-jade-50 px-6 py-5 sm:px-7">
            <p className="text-[13px] text-jade-700">상담 {i + 1}회</p>
            <p className="display mt-1 text-[1.125rem] leading-snug text-ink-900">{CONSULTING_2028_SESSIONS.susi[i]}</p>
          </div>
          <dl className="flex flex-1 flex-col px-6 py-6 text-[14.5px] leading-[1.7] sm:px-7">
            <dt className="text-[13px] text-ink-500">가져오세요</dt>
            <dd className="mt-1 text-ink-900">{s.bring}</dd>
            <dt className="mt-5 text-[13px] text-ink-500">같이 봅니다</dt>
            <dd className="mb-6 mt-1 text-ink-700">{s.look}</dd>
            <dt className="mt-auto border-t border-hair pt-5 text-[13px] text-ink-500">끝나면 정해지는 것</dt>
            <dd className="mt-1 font-semibold text-ink-900">{s.decide}</dd>
          </dl>
        </li>
      ))}
    </ol>
  );
}

/** 상담에서 펴 놓는 자료의 실물 — 2028 의대 학종 가운데 수능최저가 없고 출신 지역을 따지지 않는 전형.
 *  동점에서 자르면 같은 인원의 대학이 빠지므로 개수가 아니라 인원(minSeats)으로 자른다. */
export function TrackSample({ minSeats = 16 }: { minSeats?: number }) {
  const rows = SUSI_2028.flatMap((u) =>
    u.tracks
      .filter((t) => t.kind === "종합" && t.min === "없음" && !t.outside && (t.group === "일반" || t.group === "추천"))
      .map((t) => ({ univ: u.univ, track: t.name, seats: t.seats ?? 0, interviewPct: t.interviewPct })),
  )
    .filter((r) => r.seats >= minSeats)
    .sort((a, b) => b.seats - a.seats);
  const max = rows[0].seats;
  return (
    <figure className="border border-hair-strong bg-white">
      <figcaption className="border-b border-hair px-6 py-4 text-[15px] font-semibold text-ink-900">
        2028 의대 학종, 수능최저가 없는 전형 <span className="text-[13px] font-normal text-ink-600">{minSeats}명 이상</span>
      </figcaption>
      <ul className="px-6 py-2">
        {rows.map((r, i) => (
          <li key={r.univ + r.track} className={`grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-3.5 sm:grid-cols-[11.5rem_1fr_6.5rem] ${i > 0 ? "border-t border-hair" : ""}`}>
            <span className="text-[14px] leading-snug text-ink-900">
              <b>{r.univ}</b> {r.track}
            </span>
            <span className="order-3 col-span-2 flex items-center gap-3 sm:order-none sm:col-span-1">
              <span className="h-2.5 flex-1 bg-paper-200" aria-hidden="true">
                <span className="block h-full bg-jade-600" style={{ width: `${(r.seats / max) * 100}%` }} />
              </span>
              <span className="tnum w-10 text-right text-[14px] font-semibold text-ink-900">{r.seats}명</span>
            </span>
            <span className="text-right text-[13px] text-ink-600">{r.interviewPct ? `면접 ${r.interviewPct}%` : "면접 없음"}</span>
          </li>
        ))}
      </ul>
      <p className="border-t border-hair bg-paper-100 px-6 py-3.5 text-[12.5px] leading-[1.7] text-ink-600">
        각 대학 2028학년도 대학입학전형시행계획 기준, 지역 제한이 있는 전형은 뺐습니다. 최종 인원은 모집요강에서 확정됩니다.
      </p>
    </figure>
  );
}
