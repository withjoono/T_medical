import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { Snowflake, Sprout, FileCheck2, MessagesSquare, Flag, CalendarRange } from "lucide-react";

/** =========================================================================
 *  1년 관리 로드맵 — 2028 의대반을 겨울방학부터 면접까지 어떻게 끌고 가는지 (2026-12-01 사용자 요청)
 *
 *  메시지: "1년 동안 입시 컨설팅으로 끌고 간다". 다섯 시기 × 그 시기의 프로그램.
 *  ⚠️ 시기(월)는 통상 대입 일정 기준의 구분이다. 날짜·가격·횟수는 적지 않는다 — 확정되면 SSOT 에서 가져온다.
 *  ⚠️ 과기원은 '옵션'으로만 표시한다(주력 아님 — docs/context/business-decisions.md 2028 의대준비반 절).
 *  ========================================================================= */

type Program = { label: string; href?: string; option?: boolean };
type Stage = { icon: LucideIcon; when: string; months: string; title: string; body: string; programs: Program[] };

export const ROADMAP_STAGES: Stage[] = [
  {
    icon: Snowflake,
    when: "겨울방학",
    months: "12 – 2월",
    title: "방향을 잡습니다",
    body: "남은 학기에 무엇을 할지, 어느 전형으로 갈지를 먼저 정하고 방학 학습량을 채웁니다.",
    programs: [
      { label: "생기부 컨설팅", href: "/uidae-consulting" },
      { label: "수시 입시 컨설팅" },
      { label: "겨울방학 플래너", href: "/winter-planner" },
    ],
  },
  {
    icon: Sprout,
    when: "3학년 1학기",
    months: "3 – 7월",
    title: "기록을 완성합니다",
    body: "수시에 반영되는 마지막 학기입니다. 설계한 활동이 실제로 진행되는지 점검하고 내신·모의고사를 함께 봅니다.",
    programs: [
      { label: "생기부 활동 점검", href: "/uidae-consulting" },
      { label: "내신 · 모의고사 관리" },
      { label: "과기원 입증자료 준비", option: true },
    ],
  },
  {
    icon: FileCheck2,
    when: "수시 원서",
    months: "8 – 9월",
    title: "여섯 장을 정합니다",
    body: "성적과 학생부를 놓고 의대 수시 지원 조합을 정합니다. 과학기술원은 여섯 장과 별도로 걸쳐 둡니다.",
    programs: [
      { label: "수시 의대 컨설팅", href: "/susi" },
      { label: "과기원 지원", option: true },
    ],
  },
  {
    icon: MessagesSquare,
    when: "수시 기간",
    months: "10 – 11월",
    title: "면접을 준비합니다",
    body: "지원한 대학의 면접 방식에 맞춰 선생님과 수업하고, 수업 사이에는 AI 모의면접으로 혼자 연습합니다.",
    programs: [
      { label: "선생님 면접 수업", href: "/interview/uidae" },
      { label: "AI 모의면접", href: "/interview/ai" },
    ],
  },
  {
    icon: Flag,
    when: "수능 이후",
    months: "11 – 12월",
    title: "끝까지 갑니다",
    body: "수능 뒤에 남은 의대 면접을 마무리하고, 수능 성적으로 정시 지원을 설계합니다.",
    programs: [
      { label: "남은 의대 면접 대비", href: "/interview/uidae" },
      { label: "정시 컨설팅", href: "/jungsi/consulting" },
    ],
  },
];

function Chip({ p }: { p: Program }) {
  const cls = p.option
    ? "border border-dashed border-brass-400 bg-brass-50 text-ink-700"
    : "border border-hair-strong bg-white text-ink-900";
  const inner = (
    <>
      {p.option && <span className="mr-1.5 text-[11px] font-medium text-brass-600">옵션</span>}
      {p.label}
    </>
  );
  const base = `inline-flex items-center px-3 py-1.5 text-[13px] leading-snug ${cls}`;
  return p.href ? (
    <Link href={p.href} className={`${base} transition-colors hover:border-jade-600 hover:text-jade-700`}>
      {inner}
    </Link>
  ) : (
    <span className={base}>{inner}</span>
  );
}

export function YearRoadmap() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* 1년 내내 이어지는 관리 — 다섯 시기를 가로지르는 띠 */}
      <div className="flex flex-col gap-2 bg-ink px-6 py-4 text-paper sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2.5 text-[14px] font-medium">
          <CalendarRange className="h-4 w-4 shrink-0 text-brass-300" strokeWidth={1.5} />
          1년 내내 — 입시 컨설팅 · 플래너 학습 관리 · 선생님 상담
        </p>
        <p className="text-[12px] font-light text-ink-300">겨울방학부터 마지막 면접까지 같은 선생님과</p>
      </div>

      <ol className="grid border-l border-hair-strong bg-paper-50 lg:grid-cols-5">
        {ROADMAP_STAGES.map((s, i) => {
          const Icon = s.icon;
          return (
            <li key={s.when} className="relative border-b border-r border-hair-strong px-6 pb-7 pt-6">
              {/* 시기 머리 — 번호 · 월 */}
              <div className="flex items-baseline justify-between">
                <span className="display tnum text-sm text-brass-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="tnum text-[12px] font-light text-ink-500">{s.months}</span>
              </div>
              {/* 레일 — 점과 다음 시기로 이어지는 선 */}
              <div className="relative mt-4 hidden h-3 lg:block" aria-hidden="true">
                <span className="absolute -left-6 -right-6 top-1/2 h-px bg-jade-200" />
                <span className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-jade-600 bg-white" />
              </div>
              <div className="mt-4 flex items-center gap-2.5">
                <Icon className="h-5 w-5 shrink-0 text-jade-600" strokeWidth={1.5} />
                <p className="display text-[1.0625rem] leading-snug text-ink-900">{s.when}</p>
              </div>
              <p className="mt-3 text-[14px] font-medium leading-snug text-ink-900">{s.title}</p>
              <p className="mt-2 text-[13px] font-light leading-[1.8] text-ink-600">{s.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                {s.programs.map((p) => (
                  <li key={p.label}>
                    <Chip p={p} />
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-center text-[12px] font-light leading-relaxed text-ink-500">
        시기는 통상적인 대입 일정 기준입니다. 점선 항목은 선택 사항입니다 — 의대가 목표이고, 과학기술원은 가는 김에
        걸쳐 두는 합격증입니다.
      </p>
    </div>
  );
}
